import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { UserRole } from '@shared/types';
import { prisma } from '../../core/database';
import { AppError } from '../../middleware/error.middleware';
import { AuthRequest } from '../../middleware/auth.middleware';

const router = Router();

// Get all users in tenant
router.get('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { role, isActive, search } = req.query;

    const where: any = { tenantId };
    if (role) where.role = role;
    if (isActive !== undefined) where.isActive = isActive === 'true';
    if (search) {
      where.OR = [
        { firstName: { contains: search as string, mode: 'insensitive' } },
        { lastName: { contains: search as string, mode: 'insensitive' } },
        { email: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        avatar: true,
        role: true,
        isActive: true,
        onboardingCompleted: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
});

// Get user by ID
router.get('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const user = await prisma.user.findFirst({
      where: {
        id: req.params.id,
        tenantId: req.user!.tenantId,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        avatar: true,
        role: true,
        isActive: true,
        emailVerified: true,
        onboardingCompleted: true,
        profile: true,
        lastLoginAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});

// Update user
router.patch('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.params.id;
    const { firstName, lastName, phone, avatar, profile } = req.body;

    // Users can only update their own profile unless they're admin
    if (userId !== req.user!.id && ![UserRole.SUPER_ADMIN, UserRole.BROKER_ADMIN].includes(req.user!.role as UserRole)) {
      throw new AppError(403, 'Access forbidden');
    }

    const user = await prisma.user.update({
      where: {
        id: userId,
        tenantId: req.user!.tenantId,
      },
      data: { firstName, lastName, phone, avatar, profile },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        avatar: true,
        role: true,
        profile: true,
        updatedAt: true,
      },
    });

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
});

// Deactivate user
router.delete('/:id', authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.BROKER_ADMIN), async (req: AuthRequest, res, next) => {
  try {
    const user = await prisma.user.update({
      where: {
        id: req.params.id,
        tenantId: req.user!.tenantId,
      },
      data: { isActive: false },
    });

    res.json({ success: true, message: 'User deactivated' });
  } catch (error) {
    next(error);
  }
});

export default router;
