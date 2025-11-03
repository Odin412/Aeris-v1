export interface Integration {
  id: string;
  tenantId: string;
  type: IntegrationType;
  name: string;
  status: IntegrationStatus;
  config: IntegrationConfig;
  credentials: Record<string, string>;
  lastSyncAt?: Date;
  syncFrequency?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum IntegrationType {
  MLS = 'MLS',
  REALESTATE_API = 'REALESTATE_API',
  CRM = 'CRM',
  DOCUSIGN = 'DOCUSIGN',
  N8N = 'N8N',
  ZAPIER = 'ZAPIER',
  WEBHOOK = 'WEBHOOK',
  EMAIL = 'EMAIL',
}

export enum IntegrationStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ERROR = 'ERROR',
  SYNCING = 'SYNCING',
}

export interface IntegrationConfig {
  syncEnabled: boolean;
  syncDirection: 'inbound' | 'outbound' | 'bidirectional';
  fieldMappings?: FieldMapping[];
  filters?: IntegrationFilter[];
}

export interface FieldMapping {
  sourceField: string;
  targetField: string;
  transform?: string;
}

export interface IntegrationFilter {
  field: string;
  operator: string;
  value: any;
}

export interface WebhookEvent {
  id: string;
  tenantId: string;
  integrationId: string;
  event: string;
  payload: Record<string, any>;
  status: 'pending' | 'processing' | 'success' | 'failed';
  attempts: number;
  lastAttemptAt?: Date;
  error?: string;
  createdAt: Date;
}

export interface MlsListing {
  mlsId: string;
  mlsSource: string;
  status: string;
  listPrice: number;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  details: {
    bedrooms: number;
    bathrooms: number;
    squareFeet: number;
    yearBuilt?: number;
  };
  photos: string[];
  listingAgent: {
    name: string;
    phone?: string;
    email?: string;
  };
  listedDate: Date;
  updatedDate: Date;
  rawData: Record<string, any>;
}

export interface RealEstateApiProperty {
  externalId: string;
  type: string;
  price: number;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  details: Record<string, any>;
  photos: string[];
  description?: string;
  features?: string[];
}

export interface DocusignEnvelope {
  envelopeId: string;
  status: string;
  documentId: string;
  recipients: DocusignRecipient[];
  sentDateTime: Date;
  statusChangedDateTime: Date;
  completedDateTime?: Date;
}

export interface DocusignRecipient {
  email: string;
  name: string;
  status: string;
  signedDateTime?: Date;
  deliveredDateTime?: Date;
}

export interface CreateIntegrationDto {
  type: IntegrationType;
  name: string;
  config: IntegrationConfig;
  credentials: Record<string, string>;
}

export interface UpdateIntegrationDto {
  name?: string;
  status?: IntegrationStatus;
  config?: Partial<IntegrationConfig>;
  credentials?: Record<string, string>;
  isActive?: boolean;
}

export interface SyncRequest {
  integrationId: string;
  syncType: 'full' | 'incremental';
  filters?: IntegrationFilter[];
}

export interface SyncResult {
  integrationId: string;
  startedAt: Date;
  completedAt: Date;
  recordsProcessed: number;
  recordsCreated: number;
  recordsUpdated: number;
  recordsFailed: number;
  errors: SyncError[];
}

export interface SyncError {
  recordId?: string;
  error: string;
  details?: any;
}
