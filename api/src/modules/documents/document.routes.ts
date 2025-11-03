import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';
import { prisma } from '../../core/database';
import { AppError } from '../../middleware/error.middleware';
import { AuthRequest } from '../../middleware/auth.middleware';

const router = Router();

// Get all documents
router.get('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { type, status, relatedTo } = req.query;

    const where: any = { tenantId };
    if (type) where.type = type;
    if (status) where.status = status;

    const documents = await prisma.document.findMany({
      where,
      include: {
        uploader: {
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

    res.json({ success: true, data: documents });
  } catch (error) {
    next(error);
  }
});

// Get document by ID
router.get('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const document = await prisma.document.findFirst({
      where: {
        id: req.params.id,
        tenantId: req.user!.tenantId,
      },
      include: {
        uploader: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    if (!document) {
      throw new AppError(404, 'Document not found');
    }

    res.json({ success: true, data: document });
  } catch (error) {
    next(error);
  }
});

// Create document
router.post('/', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const uploadedBy = req.user!.id;
    const { name, type, category, fileUrl, fileSize, mimeType, relatedTo, tags } = req.body;

    const document = await prisma.document.create({
      data: {
        tenantId,
        name,
        type,
        category,
        fileUrl,
        fileSize,
        mimeType,
        uploadedBy,
        relatedTo: relatedTo || {},
        tags: tags || [],
      },
      include: {
        uploader: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    res.status(201).json({ success: true, data: document });
  } catch (error) {
    next(error);
  }
});

// Update document
router.patch('/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { name, category, status, tags, metadata } = req.body;

    const document = await prisma.document.update({
      where: { id: req.params.id },
      data: { name, category, status, tags, metadata },
    });

    res.json({ success: true, data: document });
  } catch (error) {
    next(error);
  }
});

// Request signatures
router.post('/:id/request-signature', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { signers, message, expiresAt } = req.body;

    // This would integrate with DocuSign API
    // For now, update document with signature request
    const document = await prisma.document.update({
      where: { id: req.params.id },
      data: {
        status: 'PENDING_SIGNATURE',
        signatures: signers.map((s: any) => ({
          signerId: s.id || '',
          signerName: s.name,
          signerEmail: s.email,
          status: 'pending',
        })),
      },
    });

    res.json({
      success: true,
      message: 'Signature request sent',
      data: document,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
