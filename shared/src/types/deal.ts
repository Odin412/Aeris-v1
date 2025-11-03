export interface Deal {
  id: string;
  tenantId: string;
  propertyId?: string;
  clientId: string;
  agentId: string;
  type: DealType;
  stage: DealStage;
  status: DealStatus;
  price: number;
  commission: number;
  commissionSplit: CommissionSplit[];
  timeline: DealTimeline;
  documents: string[];
  tasks: string[];
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  closedAt?: Date;
}

export enum DealType {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  RENTAL = 'RENTAL',
  LEASE = 'LEASE',
}

export enum DealStage {
  LEAD = 'LEAD',
  SHOWING = 'SHOWING',
  OFFER = 'OFFER',
  NEGOTIATION = 'NEGOTIATION',
  UNDER_CONTRACT = 'UNDER_CONTRACT',
  INSPECTION = 'INSPECTION',
  APPRAISAL = 'APPRAISAL',
  FINANCING = 'FINANCING',
  CLOSING = 'CLOSING',
  CLOSED = 'CLOSED',
  CANCELLED = 'CANCELLED',
}

export enum DealStatus {
  ACTIVE = 'ACTIVE',
  ON_HOLD = 'ON_HOLD',
  WON = 'WON',
  LOST = 'LOST',
  CANCELLED = 'CANCELLED',
}

export interface CommissionSplit {
  userId: string;
  percentage: number;
  amount: number;
  type: 'agent' | 'broker' | 'referral';
}

export interface DealTimeline {
  offerDate?: Date;
  acceptanceDate?: Date;
  inspectionDate?: Date;
  appraisalDate?: Date;
  financingDeadline?: Date;
  closingDate?: Date;
  actualClosingDate?: Date;
}

export interface Financial {
  id: string;
  tenantId: string;
  userId: string;
  dealId?: string;
  type: FinancialType;
  category: string;
  amount: number;
  description: string;
  date: Date;
  status: FinancialStatus;
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export enum FinancialType {
  COMMISSION = 'COMMISSION',
  EXPENSE = 'EXPENSE',
  DUES = 'DUES',
  TAX = 'TAX',
  BONUS = 'BONUS',
  REFUND = 'REFUND',
}

export enum FinancialStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  PAID = 'PAID',
  REJECTED = 'REJECTED',
}

export interface CreateDealDto {
  propertyId?: string;
  clientId: string;
  type: DealType;
  price: number;
  commission: number;
  timeline?: Partial<DealTimeline>;
}

export interface UpdateDealDto {
  stage?: DealStage;
  status?: DealStatus;
  price?: number;
  commission?: number;
  commissionSplit?: CommissionSplit[];
  timeline?: Partial<DealTimeline>;
  metadata?: Record<string, any>;
}

export interface CreateFinancialDto {
  userId: string;
  dealId?: string;
  type: FinancialType;
  category: string;
  amount: number;
  description: string;
  date: Date;
}
