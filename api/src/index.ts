import 'dotenv/config';
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { Server as SocketServer } from 'socket.io';
import { createServer } from 'http';
import { httpLogger, logger } from './core/logger';
import { connectDatabase } from './core/database';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';

// Import routes
import authRoutes from './modules/auth/auth.routes';
import tenantRoutes from './modules/tenants/tenant.routes';
import userRoutes from './modules/users/user.routes';
import crmRoutes from './modules/crm/crm.routes';
import dealRoutes from './modules/deals/deal.routes';
import propertyRoutes from './modules/properties/property.routes';
import documentRoutes from './modules/documents/document.routes';
import communicationRoutes from './modules/communication/communication.routes';
import aiRoutes from './modules/ai/ai.routes';
import integrationRoutes from './modules/integrations/integration.routes';

const app: Application = express();
const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
});

const PORT = process.env.PORT || 3001;

// ============================================================================
// Middleware
// ============================================================================

// Security
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
});

app.use('/api', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression
app.use(compression());

// Logging
app.use(httpLogger);

// ============================================================================
// Health Check
// ============================================================================

app.get('/health', async (req, res) => {
  try {
    const dbHealthy = await checkDatabaseHealth();
    res.json({
      ok: true,
      db: dbHealthy,
      ai: 'ready',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      ok: false,
      error: 'Service unhealthy',
    });
  }
});

// ============================================================================
// API Routes
// ============================================================================

const API_PREFIX = '/api/v1';

app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(`${API_PREFIX}/tenants`, tenantRoutes);
app.use(`${API_PREFIX}/users`, userRoutes);
app.use(`${API_PREFIX}/crm`, crmRoutes);
app.use(`${API_PREFIX}/deals`, dealRoutes);
app.use(`${API_PREFIX}/properties`, propertyRoutes);
app.use(`${API_PREFIX}/documents`, documentRoutes);
app.use(`${API_PREFIX}/communication`, communicationRoutes);
app.use(`${API_PREFIX}/ai`, aiRoutes);
app.use(`${API_PREFIX}/integrations`, integrationRoutes);

// ============================================================================
// Socket.IO
// ============================================================================

io.on('connection', (socket) => {
  logger.info({ socketId: socket.id }, 'Client connected to WebSocket');

  socket.on('join:tenant', (tenantId: string) => {
    socket.join(`tenant:${tenantId}`);
    logger.debug({ socketId: socket.id, tenantId }, 'Client joined tenant room');
  });

  socket.on('join:user', (userId: string) => {
    socket.join(`user:${userId}`);
    logger.debug({ socketId: socket.id, userId }, 'Client joined user room');
  });

  socket.on('disconnect', () => {
    logger.info({ socketId: socket.id }, 'Client disconnected from WebSocket');
  });
});

// Export io for use in other modules
export { io };

// ============================================================================
// Error Handling
// ============================================================================

app.use(notFoundHandler);
app.use(errorHandler);

// ============================================================================
// Server Startup
// ============================================================================

const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();

    // Start server
    httpServer.listen(PORT, () => {
      logger.info(
        {
          port: PORT,
          env: process.env.NODE_ENV || 'development',
          nodeVersion: process.version,
        },
        'Aeris API server started'
      );
    });
  } catch (error) {
    logger.error({ error }, 'Failed to start server');
    process.exit(1);
  }
};

// Graceful shutdown
const gracefulShutdown = async (signal: string) => {
  logger.info({ signal }, 'Received shutdown signal');

  httpServer.close(async () => {
    logger.info('HTTP server closed');
    const { disconnectDatabase } = await import('./core/database');
    await disconnectDatabase();
    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle unhandled rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error({ reason, promise }, 'Unhandled Rejection');
});

process.on('uncaughtException', (error) => {
  logger.error({ error }, 'Uncaught Exception');
  process.exit(1);
});

// Database health check
async function checkDatabaseHealth(): Promise<boolean> {
  try {
    const { prisma } = await import('./core/database');
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

// Start the server
if (require.main === module) {
  startServer();
}

export default app;
