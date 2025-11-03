import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { UserRole } from '@shared/types';
import { prisma } from '../../core/database';
import { encryptObject, decryptObject } from '../../core/encryption';
import { AppError } from '../../middleware/error.middleware';
import { AuthRequest } from '../../middleware/auth.middleware';

const router = Router();

// Get all integrations
router.get('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;

    const integrations = await prisma.integration.findMany({
      where: { tenantId },
      select: {
        id: true,
        type: true,
        name: true,
        status: true,
        config: true,
        lastSyncAt: true,
        isActive: true,
        createdAt: true,
        // Don't return credentials
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: integrations });
  } catch (error) {
    next(error);
  }
});

// Get integration by ID
router.get('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const integration = await prisma.integration.findFirst({
      where: {
        id: req.params.id,
        tenantId: req.user!.tenantId,
      },
      select: {
        id: true,
        type: true,
        name: true,
        status: true,
        config: true,
        lastSyncAt: true,
        syncFrequency: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!integration) {
      throw new AppError(404, 'Integration not found');
    }

    res.json({ success: true, data: integration });
  } catch (error) {
    next(error);
  }
});

// Create integration
router.post('/', authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.BROKER_ADMIN), async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { type, name, config, credentials } = req.body;

    // Encrypt credentials
    const encryptedCredentials = encryptObject(credentials);

    const integration = await prisma.integration.create({
      data: {
        tenantId,
        type,
        name,
        config: config || {},
        credentials: encryptedCredentials,
      },
      select: {
        id: true,
        type: true,
        name: true,
        status: true,
        config: true,
        isActive: true,
        createdAt: true,
      },
    });

    res.status(201).json({ success: true, data: integration });
  } catch (error) {
    next(error);
  }
});

// Update integration
router.patch('/:id', authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.BROKER_ADMIN), async (req: AuthRequest, res, next) => {
  try {
    const { name, status, config, credentials, isActive } = req.body;

    const updateData: any = {
      name,
      status,
      config,
      isActive,
    };

    if (credentials) {
      updateData.credentials = encryptObject(credentials);
    }

    const integration = await prisma.integration.update({
      where: { id: req.params.id },
      data: updateData,
      select: {
        id: true,
        type: true,
        name: true,
        status: true,
        config: true,
        isActive: true,
        updatedAt: true,
      },
    });

    res.json({ success: true, data: integration });
  } catch (error) {
    next(error);
  }
});

// Trigger sync
router.post('/:id/sync', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const integration = await prisma.integration.findFirst({
      where: {
        id: req.params.id,
        tenantId: req.user!.tenantId,
      },
    });

    if (!integration) {
      throw new AppError(404, 'Integration not found');
    }

    // Update status to syncing
    await prisma.integration.update({
      where: { id: req.params.id },
      data: { status: 'SYNCING' },
    });

    // Trigger background sync based on integration type
    // This would be handled by a background job queue
    // For now, just return success

    res.json({
      success: true,
      message: 'Sync initiated',
      data: { integrationId: integration.id, type: integration.type },
    });
  } catch (error) {
    next(error);
  }
});

// Get webhook events
router.get('/:id/events', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const events = await prisma.webhookEvent.findMany({
      where: { integrationId: req.params.id },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    res.json({ success: true, data: events });
  } catch (error) {
    next(error);
  }
});

// Webhook receiver
router.post('/webhook/:integrationId', async (req, res, next) => {
  try {
    const { integrationId } = req.params;

    // Log webhook event
    await prisma.webhookEvent.create({
      data: {
        tenantId: req.body.tenantId || 'system',
        integrationId,
        event: req.body.event || 'unknown',
        payload: req.body,
        status: 'pending',
      },
    });

    res.json({ success: true, message: 'Webhook received' });
  } catch (error) {
    next(error);
  }
});

export default router;
