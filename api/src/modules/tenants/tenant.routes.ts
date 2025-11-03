import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { UserRole } from '@shared/types';
import { prisma } from '../../core/database';
import { AppError } from '../../middleware/error.middleware';

const router = Router();

// Get all tenants (Super Admin only)
router.get('/', authenticate, authorize(UserRole.SUPER_ADMIN), async (req, res, next) => {
  try {
    const tenants = await prisma.tenant.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        domain: true,
        logo: true,
        isActive: true,
        createdAt: true,
        _count: {
          select: { users: true, properties: true, deals: true },
        },
      },
    });

    res.json({ success: true, data: tenants });
  } catch (error) {
    next(error);
  }
});

// Get tenant by ID
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const tenant = await prisma.tenant.findUnique({
      where: { id: req.params.id },
      include: {
        _count: {
          select: { users: true, properties: true, deals: true },
        },
      },
    });

    if (!tenant) {
      throw new AppError(404, 'Tenant not found');
    }

    res.json({ success: true, data: tenant });
  } catch (error) {
    next(error);
  }
});

// Create tenant (Super Admin only)
router.post('/', authenticate, authorize(UserRole.SUPER_ADMIN), async (req, res, next) => {
  try {
    const { name, slug, domain, settings } = req.body;

    const tenant = await prisma.tenant.create({
      data: { name, slug, domain, settings: settings || {} },
    });

    res.status(201).json({ success: true, data: tenant });
  } catch (error) {
    next(error);
  }
});

// Update tenant
router.patch('/:id', authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.BROKER_ADMIN), async (req, res, next) => {
  try {
    const { name, domain, logo, isActive, settings } = req.body;

    const tenant = await prisma.tenant.update({
      where: { id: req.params.id },
      data: { name, domain, logo, isActive, settings },
    });

    res.json({ success: true, data: tenant });
  } catch (error) {
    next(error);
  }
});

export default router;
