import { PrismaClient } from '@prisma/client';
import { logger } from './logger';

const prismaClientSingleton = () => {
  return new PrismaClient({
    log: [
      { emit: 'event', level: 'query' },
      { emit: 'event', level: 'error' },
      { emit: 'event', level: 'warn' },
    ],
  });
};

declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
}

export const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

if (process.env.NODE_ENV !== 'production') {
  globalThis.prismaGlobal = prisma;
}

// Log database queries in development
prisma.$on('query', (e: any) => {
  if (process.env.NODE_ENV !== 'production') {
    logger.debug({ query: e.query, params: e.params, duration: e.duration }, 'Database query');
  }
});

prisma.$on('error', (e: any) => {
  logger.error({ error: e }, 'Database error');
});

prisma.$on('warn', (e: any) => {
  logger.warn({ warning: e }, 'Database warning');
});

export const connectDatabase = async () => {
  try {
    await prisma.$connect();
    logger.info('Database connected successfully');
  } catch (error) {
    logger.error({ error }, 'Failed to connect to database');
    throw error;
  }
};

export const disconnectDatabase = async () => {
  await prisma.$disconnect();
  logger.info('Database disconnected');
};
