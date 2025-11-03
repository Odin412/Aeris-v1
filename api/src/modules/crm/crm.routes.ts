import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';
import { prisma } from '../../core/database';
import { AppError } from '../../middleware/error.middleware';
import { AuthRequest } from '../../middleware/auth.middleware';

const router = Router();

// ============================================================================
// CONTACTS
// ============================================================================

// Get all contacts
router.get('/contacts', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { type, stage, assignedTo, search } = req.query;

    const where: any = { tenantId };
    if (type) where.type = type;
    if (stage) where.stage = stage;
    if (assignedTo) where.assignedTo = assignedTo;
    if (search) {
      where.OR = [
        { firstName: { contains: search as string, mode: 'insensitive' } },
        { lastName: { contains: search as string, mode: 'insensitive' } },
        { email: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const contacts = await prisma.contact.findMany({
      where,
      include: {
        assignedUser: {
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

    res.json({ success: true, data: contacts });
  } catch (error) {
    next(error);
  }
});

// Get contact by ID
router.get('/contacts/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const contact = await prisma.contact.findFirst({
      where: {
        id: req.params.id,
        tenantId: req.user!.tenantId,
      },
      include: {
        assignedUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
        activities: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!contact) {
      throw new AppError(404, 'Contact not found');
    }

    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
});

// Create contact
router.post('/contacts', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { type, firstName, lastName, email, phone, address, source, assignedTo, tags, customFields } = req.body;

    const contact = await prisma.contact.create({
      data: {
        tenantId,
        type,
        firstName,
        lastName,
        email,
        phone,
        address: address || {},
        source,
        assignedTo: assignedTo || req.user!.id,
        tags: tags || [],
        customFields: customFields || {},
      },
      include: {
        assignedUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    res.status(201).json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
});

// Update contact
router.patch('/contacts/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { firstName, lastName, email, phone, address, stage, assignedTo, tags, customFields, nextFollowUpAt } = req.body;

    const contact = await prisma.contact.update({
      where: {
        id: req.params.id,
      },
      data: {
        firstName,
        lastName,
        email,
        phone,
        address,
        stage,
        assignedTo,
        tags,
        customFields,
        nextFollowUpAt: nextFollowUpAt ? new Date(nextFollowUpAt) : undefined,
      },
      include: {
        assignedUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// ACTIVITIES
// ============================================================================

// Create activity
router.post('/activities', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const userId = req.user!.id;
    const { contactId, type, subject, description, duration, scheduledAt } = req.body;

    const activity = await prisma.activity.create({
      data: {
        tenantId,
        contactId,
        userId,
        type,
        subject,
        description,
        duration,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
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
    });

    // Update last contacted
    await prisma.contact.update({
      where: { id: contactId },
      data: { lastContactedAt: new Date() },
    });

    res.status(201).json({ success: true, data: activity });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// TASKS
// ============================================================================

// Get all tasks
router.get('/tasks', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { status, priority, assignedTo } = req.query;

    const where: any = { tenantId };
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (assignedTo) where.assignedTo = assignedTo;

    const tasks = await prisma.task.findMany({
      where,
      include: {
        assignedUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
      orderBy: { dueDate: 'asc' },
    });

    res.json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
});

// Create task
router.post('/tasks', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const createdBy = req.user!.id;
    const { title, description, assignedTo, relatedTo, priority, dueDate } = req.body;

    const task = await prisma.task.create({
      data: {
        tenantId,
        title,
        description,
        assignedTo,
        createdBy,
        relatedTo: relatedTo || {},
        priority,
        dueDate: dueDate ? new Date(dueDate) : undefined,
      },
      include: {
        assignedUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// Update task
router.patch('/tasks/:id', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    const task = await prisma.task.update({
      where: { id: req.params.id },
      data: {
        title,
        description,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : undefined,
        completedAt: status === 'COMPLETED' ? new Date() : undefined,
      },
    });

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

export default router;
