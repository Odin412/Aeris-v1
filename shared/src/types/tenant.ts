export interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain?: string;
  logo?: string;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  isActive: boolean;
  settings: TenantSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface TenantSettings {
  branding: {
    companyName: string;
    logo?: string;
    favicon?: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
  features: {
    enableMarketplace: boolean;
    enableAI: boolean;
    enableVoice: boolean;
    enableMobile: boolean;
  };
  integrations: {
    mls?: MlsIntegrationSettings;
    docusign?: DocusignIntegrationSettings;
    crm?: CrmIntegrationSettings;
  };
  onboarding: {
    steps: OnboardingStep[];
    requireApproval: boolean;
  };
  commissions: {
    tiers: CommissionTier[];
    defaultSplit: number;
  };
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  required: boolean;
  order: number;
  type: 'form' | 'upload' | 'review';
}

export interface CommissionTier {
  name: string;
  minVolume: number;
  maxVolume?: number;
  percentage: number;
}

export interface MlsIntegrationSettings {
  enabled: boolean;
  apiKey?: string;
  regions: string[];
}

export interface DocusignIntegrationSettings {
  enabled: boolean;
  clientId?: string;
  accountId?: string;
}

export interface CrmIntegrationSettings {
  enabled: boolean;
  provider: 'salesforce' | 'hubspot' | 'followupboss';
  apiKey?: string;
}

export interface CreateTenantDto {
  name: string;
  slug: string;
  domain?: string;
  settings?: Partial<TenantSettings>;
}

export interface UpdateTenantDto {
  name?: string;
  domain?: string;
  logo?: string;
  isActive?: boolean;
  settings?: Partial<TenantSettings>;
}
