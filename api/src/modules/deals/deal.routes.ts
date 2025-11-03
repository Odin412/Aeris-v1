import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';
import { prisma } from '../../core/database';
import { AppError } from '../../middleware/error.middleware';
import { AuthRequest } from '../../middleware/auth.middleware';

const router = Router();

// Get all deals
router.get('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { stage, status, agentId } = req.query;

    const where: any = { tenantId };
    if (stage) where.stage = stage;
    if (status) where.status = status;
    if (agentId) where.agentId = agentId;

    const deals = await prisma.deal.findMany({
      where,
      include: {
        property: {
          select: {
            id: true,
            address: true,
            type: true,
            media: true,
          },
        },
        client: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        agent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: deals });
  } catch (error) {
    next(error);
  }
});

// Get deal by ID
router.get('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const deal = await prisma.deal.findFirst({
      where: {
        id: req.params.id,
        tenantId: req.user!.tenantId,
      },
      include: {
        property: true,
        client: true,
        agent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
            email: true,
            phone: true,
          },
        },
        financials: true,
      },
    });

    if (!deal) {
      throw new AppError(404, 'Deal not found');
    }

    res.json({ success: true, data: deal });
  } catch (error) {
    next(error);
  }
});

// Create deal
router.post('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const agentId = req.user!.id;
    const { propertyId, clientId, type, price, commission, timeline } = req.body;

    const deal = await prisma.deal.create({
      data: {
        tenantId,
        propertyId,
        clientId,
        agentId,
        type,
        price,
        commission,
        timeline: timeline || {},
      },
      include: {
        property: true,
        client: true,
        agent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    res.status(201).json({ success: true, data: deal });
  } catch (error) {
    next(error);
  }
});

// Update deal
router.patch('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { stage, status, price, commission, commissionSplit, timeline, metadata } = req.body;

    const deal = await prisma.deal.update({
      where: { id: req.params.id },
      data: {
        stage,
        status,
        price,
        commission,
        commissionSplit,
        timeline,
        metadata,
        closedAt: status === 'WON' || status === 'LOST' ? new Date() : undefined,
      },
      include: {
        property: true,
        client: true,
        agent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    res.json({ success: true, data: deal });
  } catch (error) {
    next(error);
  }
});

// Get deal financials
router.get('/:id/financials', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const financials = await prisma.financial.findMany({
      where: {
        dealId: req.params.id,
        tenantId: req.user!.tenantId,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: { date: 'desc' },
    });

    res.json({ success: true, data: financials });
  } catch (error) {
    next(error);
  }
});

export default router;
