export interface Contact {
  id: string;
  tenantId: string;
  type: ContactType;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  secondaryPhone?: string;
  address?: ContactAddress;
  stage: ContactStage;
  source: LeadSource;
  assignedTo?: string;
  tags: string[];
  customFields: Record<string, any>;
  lastContactedAt?: Date;
  nextFollowUpAt?: Date;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum ContactType {
  LEAD = 'LEAD',
  CLIENT = 'CLIENT',
  INVESTOR = 'INVESTOR',
  TENANT = 'TENANT',
  VENDOR = 'VENDOR',
}

export enum ContactStage {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  QUALIFIED = 'QUALIFIED',
  ACTIVE = 'ACTIVE',
  NEGOTIATING = 'NEGOTIATING',
  CLOSED = 'CLOSED',
  LOST = 'LOST',
  NURTURE = 'NURTURE',
}

export enum LeadSource {
  WEBSITE = 'WEBSITE',
  REFERRAL = 'REFERRAL',
  SOCIAL_MEDIA = 'SOCIAL_MEDIA',
  MLS = 'MLS',
  OPEN_HOUSE = 'OPEN_HOUSE',
  COLD_CALL = 'COLD_CALL',
  PARTNER = 'PARTNER',
  OTHER = 'OTHER',
}

export interface ContactAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Activity {
  id: string;
  tenantId: string;
  contactId: string;
  userId: string;
  type: ActivityType;
  subject: string;
  description?: string;
  duration?: number;
  outcome?: string;
  scheduledAt?: Date;
  completedAt?: Date;
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export enum ActivityType {
  CALL = 'CALL',
  EMAIL = 'EMAIL',
  MEETING = 'MEETING',
  NOTE = 'NOTE',
  TASK = 'TASK',
  PROPERTY_SHOWING = 'PROPERTY_SHOWING',
  FOLLOW_UP = 'FOLLOW_UP',
}

export interface Task {
  id: string;
  tenantId: string;
  title: string;
  description?: string;
  assignedTo: string;
  relatedTo?: TaskRelation;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface TaskRelation {
  type: 'contact' | 'deal' | 'property';
  id: string;
}

export interface CreateContactDto {
  type: ContactType;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: ContactAddress;
  source: LeadSource;
  assignedTo?: string;
  tags?: string[];
  customFields?: Record<string, any>;
}

export interface UpdateContactDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: ContactAddress;
  stage?: ContactStage;
  assignedTo?: string;
  tags?: string[];
  customFields?: Record<string, any>;
  nextFollowUpAt?: Date;
}

export interface CreateActivityDto {
  contactId: string;
  type: ActivityType;
  subject: string;
  description?: string;
  duration?: number;
  scheduledAt?: Date;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  assignedTo: string;
  relatedTo?: TaskRelation;
  priority: TaskPriority;
  dueDate?: Date;
}
