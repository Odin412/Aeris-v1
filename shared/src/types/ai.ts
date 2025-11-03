export interface AiAgent {
  id: string;
  name: string;
  type: AiAgentType;
  description: string;
  capabilities: string[];
  isActive: boolean;
  config: AiAgentConfig;
}

export enum AiAgentType {
  LEAD_ROUTER = 'LEAD_ROUTER',
  DEAL_COPILOT = 'DEAL_COPILOT',
  LISTING_OPTIMIZER = 'LISTING_OPTIMIZER',
  CLIENT_SUCCESS = 'CLIENT_SUCCESS',
  BROKER_INSIGHTS = 'BROKER_INSIGHTS',
  CHAT_ASSISTANT = 'CHAT_ASSISTANT',
  VOICE_ASSISTANT = 'VOICE_ASSISTANT',
}

export interface AiAgentConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  tools: AiTool[];
  systemPrompt: string;
}

export interface AiTool {
  name: string;
  description: string;
  parameters: Record<string, any>;
}

export interface AiDecision {
  id: string;
  tenantId: string;
  agentType: AiAgentType;
  event: AiEvent;
  analysis: string;
  decision: string;
  actions: AiAction[];
  confidence: number;
  reasoning: string;
  executedAt: Date;
  success: boolean;
  feedback?: AiFeedback;
}

export interface AiEvent {
  type: string;
  entityType: string;
  entityId: string;
  data: Record<string, any>;
  timestamp: Date;
}

export interface AiAction {
  type: AiActionType;
  target: string;
  parameters: Record<string, any>;
  result?: any;
  success?: boolean;
  error?: string;
}

export enum AiActionType {
  ASSIGN_OWNER = 'ASSIGN_OWNER',
  CREATE_TASK = 'CREATE_TASK',
  SEND_MESSAGE = 'SEND_MESSAGE',
  UPDATE_RECORD = 'UPDATE_RECORD',
  TRIGGER_WEBHOOK = 'TRIGGER_WEBHOOK',
  SCHEDULE_FOLLOWUP = 'SCHEDULE_FOLLOWUP',
  GENERATE_CONTENT = 'GENERATE_CONTENT',
  SEND_NOTIFICATION = 'SEND_NOTIFICATION',
}

export interface AiFeedback {
  helpful: boolean;
  rating?: number;
  comment?: string;
  providedBy: string;
  providedAt: Date;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  functionCall?: FunctionCall;
  functionResult?: any;
  createdAt: Date;
}

export interface FunctionCall {
  name: string;
  arguments: Record<string, any>;
}

export interface ChatSession {
  id: string;
  userId: string;
  tenantId: string;
  messages: ChatMessage[];
  context: ChatContext;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatContext {
  currentView?: string;
  selectedEntities?: Record<string, string>;
  recentActions?: string[];
  userPreferences?: Record<string, any>;
}

export interface AiChatRequest {
  message: string;
  sessionId?: string;
  context?: Partial<ChatContext>;
}

export interface AiChatResponse {
  message: string;
  sessionId: string;
  actions?: AiAction[];
  suggestions?: string[];
}

export interface VoiceCallEvent {
  type: VoiceCallEventType;
  callId: string;
  from: string;
  to: string;
  transcript?: string;
  data?: Record<string, any>;
  timestamp: Date;
}

export enum VoiceCallEventType {
  CALL_STARTED = 'CALL_STARTED',
  CALL_ENDED = 'CALL_ENDED',
  TRANSCRIPT_CHUNK = 'TRANSCRIPT_CHUNK',
  ACTION_TRIGGERED = 'ACTION_TRIGGERED',
  TRANSFER_REQUESTED = 'TRANSFER_REQUESTED',
}

export interface PropertyRecommendation {
  propertyId: string;
  score: number;
  reasons: string[];
  matchedCriteria: string[];
  generatedAt: Date;
}

export interface ListingOptimization {
  propertyId: string;
  suggestions: OptimizationSuggestion[];
  generatedDescription?: string;
  photoImprovements?: PhotoImprovement[];
  pricingRecommendation?: PricingRecommendation;
}

export interface OptimizationSuggestion {
  category: string;
  priority: 'low' | 'medium' | 'high';
  suggestion: string;
  impact: string;
}

export interface PhotoImprovement {
  photoIndex: number;
  improvements: string[];
  suggestedOrder?: number;
}

export interface PricingRecommendation {
  recommendedPrice: number;
  confidence: number;
  reasoning: string;
  marketFactors: string[];
}

export interface LeadRoutingRule {
  id: string;
  tenantId: string;
  name: string;
  priority: number;
  conditions: RoutingCondition[];
  action: RoutingAction;
  isActive: boolean;
}

export interface RoutingCondition {
  field: string;
  operator: 'equals' | 'contains' | 'gt' | 'lt' | 'in';
  value: any;
}

export interface RoutingAction {
  type: 'assign_to_user' | 'assign_to_pool' | 'round_robin';
  target: string | string[];
  notifyUser: boolean;
}

export interface InsightReport {
  id: string;
  tenantId: string;
  type: InsightType;
  title: string;
  summary: string;
  metrics: Record<string, any>;
  charts: ChartData[];
  recommendations: string[];
  period: {
    start: Date;
    end: Date;
  };
  generatedAt: Date;
}

export enum InsightType {
  AGENT_PERFORMANCE = 'AGENT_PERFORMANCE',
  MARKET_TRENDS = 'MARKET_TRENDS',
  LEAD_CONVERSION = 'LEAD_CONVERSION',
  DEAL_PIPELINE = 'DEAL_PIPELINE',
  REVENUE_FORECAST = 'REVENUE_FORECAST',
}

export interface ChartData {
  type: 'line' | 'bar' | 'pie' | 'area';
  title: string;
  data: any[];
  labels: string[];
}
