import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';
import { prisma } from '../../core/database';
import { AppError } from '../../middleware/error.middleware';
import { AuthRequest } from '../../middleware/auth.middleware';
import { io } from '../../index';

const router = Router();

// ============================================================================
// POSTS & FEED
// ============================================================================

// Get all posts
router.get('/posts', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { channelId, type } = req.query;

    const where: any = { tenantId };
    if (channelId) where.channelId = channelId;
    if (type) where.type = type;

    const posts = await prisma.post.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
        comments: {
          include: {
            author: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
      orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
      take: 50,
    });

    res.json({ success: true, data: posts });
  } catch (error) {
    next(error);
  }
});

// Create post
router.post('/posts', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const authorId = req.user!.id;
    const { channelId, type, content, attachments, mentions } = req.body;

    const post = await prisma.post.create({
      data: {
        tenantId,
        authorId,
        channelId,
        type,
        content,
        attachments: attachments || [],
        mentions: mentions || [],
      },
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    // Emit real-time event
    io.to(`tenant:${tenantId}`).emit('post:created', post);

    res.status(201).json({ success: true, data: post });
  } catch (error) {
    next(error);
  }
});

// Add comment to post
router.post('/posts/:id/comments', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const authorId = req.user!.id;
    const { content, mentions } = req.body;

    const comment = await prisma.comment.create({
      data: {
        postId: req.params.id,
        authorId,
        content,
        mentions: mentions || [],
      },
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    // Emit real-time event
    const post = await prisma.post.findUnique({ where: { id: req.params.id } });
    if (post) {
      io.to(`tenant:${post.tenantId}`).emit('comment:created', { postId: req.params.id, comment });
    }

    res.status(201).json({ success: true, data: comment });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// CHANNELS
// ============================================================================

// Get all channels
router.get('/channels', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;

    const channels = await prisma.channel.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: channels });
  } catch (error) {
    next(error);
  }
});

// Create channel
router.post('/channels', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const createdBy = req.user!.id;
    const { name, description, type, isPrivate, members } = req.body;

    const channel = await prisma.channel.create({
      data: {
        tenantId,
        name,
        description,
        type,
        isPrivate,
        members: members || [createdBy],
        createdBy,
      },
    });

    res.status(201).json({ success: true, data: channel });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// MESSAGES
// ============================================================================

// Get conversations
router.get('/conversations', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const userId = req.user!.id;

    const conversations = await prisma.conversation.findMany({
      where: {
        tenantId,
        participants: { has: userId },
      },
      include: {
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    res.json({ success: true, data: conversations });
  } catch (error) {
    next(error);
  }
});

// Get messages in conversation
router.get('/conversations/:id/messages', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const messages = await prisma.message.findMany({
      where: { conversationId: req.params.id },
      include: {
        sender: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    res.json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
});

// Send message
router.post('/messages', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const senderId = req.user!.id;
    const { recipientId, conversationId, content, attachments } = req.body;

    let convId = conversationId;

    // Create conversation if not exists
    if (!convId && recipientId) {
      const conversation = await prisma.conversation.create({
        data: {
          tenantId,
          type: 'DIRECT',
          participants: [senderId, recipientId],
        },
      });
      convId = conversation.id;
    }

    const message = await prisma.message.create({
      data: {
        tenantId,
        conversationId: convId,
        senderId,
        recipientId,
        content,
        attachments: attachments || [],
      },
      include: {
        sender: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
    });

    // Emit real-time event
    io.to(`user:${recipientId}`).emit('message:sent', message);

    res.status(201).json({ success: true, data: message });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// NOTIFICATIONS
// ============================================================================

// Get notifications
router.get('/notifications', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    const notifications = await prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    res.json({ success: true, data: notifications });
  } catch (error) {
    next(error);
  }
});

// Mark notification as read
router.patch('/notifications/:id/read', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const notification = await prisma.notification.update({
      where: { id: req.params.id },
      data: { isRead: true, readAt: new Date() },
    });

    res.json({ success: true, data: notification });
  } catch (error) {
    next(error);
  }
});

export default router;
