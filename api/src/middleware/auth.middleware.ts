import { Request, Response, NextFunction } from 'express';
import { verifyToken, TokenPayload } from '../core/auth';
import { prisma } from '../core/database';
import { UserRole } from '@shared/types';

export interface AuthRequest extends Request {
  user?: TokenPayload & { id: string };
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ success: false, error: 'No token provided' });
      return;
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);

    // Verify user still exists and is active
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, isActive: true, tenantId: true },
    });

    if (!user || !user.isActive) {
      res.status(401).json({ success: false, error: 'User not found or inactive' });
      return;
    }

    req.user = { ...payload, id: payload.userId };
    next();
  } catch (error) {
    res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
};

export const authorize = (...allowedRoles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ success: false, error: 'Not authenticated' });
      return;
    }

    if (!allowedRoles.includes(req.user.role as UserRole)) {
      res.status(403).json({ success: false, error: 'Access forbidden' });
      return;
    }

    next();
  };
};

export const requireTenant = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const tenantId = req.headers['x-tenant-id'] as string;

  if (!tenantId) {
    res.status(400).json({ success: false, error: 'Tenant ID required' });
    return;
  }

  // Verify user belongs to this tenant
  if (req.user && req.user.tenantId !== tenantId) {
    res.status(403).json({ success: false, error: 'Access to this tenant forbidden' });
    return;
  }

  next();
};
