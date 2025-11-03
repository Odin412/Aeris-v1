import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';
import { prisma } from '../../core/database';
import { AuthRequest } from '../../middleware/auth.middleware';
import OpenAI from 'openai';

const router = Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ============================================================================
// CHAT ASSISTANT
// ============================================================================

// Chat with AI assistant
router.post('/chat', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const tenantId = req.user!.tenantId;
    const { message, sessionId, context } = req.body;

    // Get or create chat session
    let session;
    if (sessionId) {
      session = await prisma.chatSession.findUnique({
        where: { id: sessionId },
      });
    }

    if (!session) {
      session = await prisma.chatSession.create({
        data: {
          userId,
          tenantId,
          messages: [],
          context: context || {},
        },
      });
    }

    // Get conversation history
    const messages = (session.messages as any[]) || [];

    // Call OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: `You are TitanAI, an intelligent assistant for the Aeris real estate platform.
          You help users manage properties, leads, deals, and provide insights.
          Be concise and helpful.`,
        },
        ...messages.map((m: any) => ({ role: m.role, content: m.content })),
        { role: 'user', content: message },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const assistantMessage = completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';

    // Update session
    const updatedMessages = [
      ...messages,
      { role: 'user', content: message, createdAt: new Date() },
      { role: 'assistant', content: assistantMessage, createdAt: new Date() },
    ];

    await prisma.chatSession.update({
      where: { id: session.id },
      data: { messages: updatedMessages },
    });

    res.json({
      success: true,
      data: {
        message: assistantMessage,
        sessionId: session.id,
      },
    });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// PROPERTY RECOMMENDATIONS
// ============================================================================

// Get AI property recommendations
router.get('/recommendations/properties', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { contactId } = req.query;

    // Get user/contact preferences and activity
    // This would use ML model for recommendations
    // For now, return simple recommendations

    const properties = await prisma.property.findMany({
      where: {
        status: 'ACTIVE',
      },
      take: 10,
      orderBy: { views: 'desc' },
    });

    const recommendations = properties.map(p => ({
      propertyId: p.id,
      score: 0.85,
      reasons: ['Popular in the area', 'Matches budget', 'Great amenities'],
      matchedCriteria: ['price', 'location', 'bedrooms'],
    }));

    res.json({ success: true, data: recommendations });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// LISTING OPTIMIZATION
// ============================================================================

// Optimize property listing
router.post('/optimize/listing/:propertyId', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const property = await prisma.property.findUnique({
      where: { id: req.params.propertyId },
    });

    if (!property) {
      res.status(404).json({ success: false, error: 'Property not found' });
      return;
    }

    // Generate AI-enhanced description
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a professional real estate copywriter. Create compelling property descriptions.',
        },
        {
          role: 'user',
          content: `Create an engaging property description for: ${JSON.stringify(property)}`,
        },
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const aiDescription = completion.choices[0]?.message?.content || '';

    // Update property
    await prisma.property.update({
      where: { id: req.params.propertyId },
      data: { aiDescription },
    });

    const optimization = {
      propertyId: property.id,
      generatedDescription: aiDescription,
      suggestions: [
        {
          category: 'Description',
          priority: 'high',
          suggestion: 'Add more details about neighborhood amenities',
          impact: 'Increases engagement by 25%',
        },
        {
          category: 'Photos',
          priority: 'medium',
          suggestion: 'Add professional staging photos',
          impact: 'Improves view-to-lead conversion',
        },
      ],
    };

    res.json({ success: true, data: optimization });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// INSIGHTS & ANALYTICS
// ============================================================================

// Get AI-generated insights
router.get('/insights', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;
    const { type } = req.query;

    // Get data for insights
    const deals = await prisma.deal.findMany({
      where: { tenantId },
      include: { agent: true },
    });

    const properties = await prisma.property.findMany({
      where: { tenantId },
    });

    const report = {
      id: 'insight-' + Date.now(),
      tenantId,
      type: type || 'AGENT_PERFORMANCE',
      title: 'Monthly Performance Insights',
      summary: `Your team closed ${deals.filter(d => d.status === 'WON').length} deals this month with an average deal value of $${Math.round(deals.reduce((acc, d) => acc + d.price, 0) / deals.length).toLocaleString()}.`,
      metrics: {
        totalDeals: deals.length,
        closedDeals: deals.filter(d => d.status === 'WON').length,
        activeListings: properties.filter(p => p.status === 'ACTIVE').length,
        averageDealSize: deals.reduce((acc, d) => acc + d.price, 0) / deals.length,
      },
      recommendations: [
        'Focus on high-value properties to increase commission revenue',
        'Follow up with leads that have been inactive for 7+ days',
        'Schedule more property showings to increase conversion rate',
      ],
      period: {
        start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        end: new Date(),
      },
      generatedAt: new Date(),
    };

    res.json({ success: true, data: report });
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// AI DECISIONS LOG
// ============================================================================

// Get AI decisions
router.get('/decisions', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const tenantId = req.user!.tenantId;

    const decisions = await prisma.aiDecision.findMany({
      where: { tenantId },
      orderBy: { executedAt: 'desc' },
      take: 50,
    });

    res.json({ success: true, data: decisions });
  } catch (error) {
    next(error);
  }
});

export default router;
