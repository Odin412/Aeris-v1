import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';
import { prisma } from '../../core/database';
import { AppError } from '../../middleware/error.middleware';
import { AuthRequest } from '../../middleware/auth.middleware';

const router = Router();

// Search properties (public and authenticated)
router.get('/search', async (req, res, next) => {
  try {
    const {
      purpose,
      type,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      city,
      state,
      zip,
      keyword,
    } = req.query;

    const where: any = { status: 'ACTIVE' };

    if (purpose) where.purpose = purpose;
    if (type) where.type = type;

    // Price range
    if (minPrice || maxPrice) {
      where.pricing = {
        path: ['listPrice'],
        gte: minPrice ? Number(minPrice) : undefined,
        lte: maxPrice ? Number(maxPrice) : undefined,
      };
    }

    // Location filters
    if (city || state || zip) {
      where.address = {
        path: city ? ['city'] : state ? ['state'] : ['zip'],
        equals: city || state || zip,
      };
    }

    // Details filters
    if (bedrooms) {
      where.details = {
        path: ['bedrooms'],
        gte: Number(bedrooms),
      };
    }

    const properties = await prisma.property.findMany({
      where,
      include: {
        listingAgent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
            avatar: true,
          },
        },
      },
      take: 50,
      orderBy: { publishedAt: 'desc' },
    });

    res.json({ success: true, data: properties });
  } catch (error) {
    next(error);
  }
});

// Get property by ID (public)
router.get('/:id', async (req, res, next) => {
  try {
    const property = await prisma.property.findUnique({
      where: { id: req.params.id },
      include: {
        listingAgent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
            avatar: true,
            profile: true,
          },
        },
      },
    });

    if (!property) {
      throw new AppError(404, 'Property not found');
    }

    // Increment views
    await prisma.property.update({
      where: { id: req.params.id },
      data: { views: { increment: 1 } },
    });

    res.json({ success: true, data: property });
  } catch (error) {
    next(error);
  }
});

// Get all properties in tenant
router.get('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { status, type, listingAgentId } = req.query;

    const where: any = { tenantId };
    if (status) where.status = status;
    if (type) where.type = type;
    if (listingAgentId) where.listingAgentId = listingAgentId;

    const properties = await prisma.property.findMany({
      where,
      include: {
        listingAgent: {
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

    res.json({ success: true, data: properties });
  } catch (error) {
    next(error);
  }
});

// Create property
router.post('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const listingAgentId = req.user!.id;
    const { type, purpose, address, details, pricing, description, features, media } = req.body;

    const property = await prisma.property.create({
      data: {
        tenantId,
        listingAgentId,
        type,
        purpose,
        address,
        details,
        pricing,
        description,
        features: features || {},
        media: media || {},
      },
      include: {
        listingAgent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    res.status(201).json({ success: true, data: property });
  } catch (error) {
    next(error);
  }
});

// Update property
router.patch('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { status, details, pricing, description, features, media } = req.body;

    const property = await prisma.property.update({
      where: { id: req.params.id },
      data: {
        status,
        details,
        pricing,
        description,
        features,
        media,
        publishedAt: status === 'ACTIVE' ? new Date() : undefined,
      },
    });

    res.json({ success: true, data: property });
  } catch (error) {
    next(error);
  }
});

// Delete property
router.delete('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    await prisma.property.update({
      where: { id: req.params.id },
      data: { status: 'OFF_MARKET' },
    });

    res.json({ success: true, message: 'Property removed from market' });
  } catch (error) {
    next(error);
  }
});

export default router;
