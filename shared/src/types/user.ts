import { UserRole } from './index';

export interface User {
  id: string;
  tenantId: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  isActive: boolean;
  emailVerified: boolean;
  onboardingCompleted: boolean;
  profile?: UserProfile;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  bio?: string;
  licenseNumber?: string;
  licenseState?: string;
  licenseExpiry?: Date;
  specializations?: string[];
  languages?: string[];
  experience?: number;
  address?: Address;
  socialMedia?: SocialMedia;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface SocialMedia {
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
}

export interface Agent extends User {
  role: UserRole.AGENT;
  profile: AgentProfile;
}

export interface AgentProfile extends UserProfile {
  licenseNumber: string;
  licenseState: string;
  licenseExpiry: Date;
  onboardingStatus: OnboardingStatus;
  metrics: AgentMetrics;
}

export interface OnboardingStatus {
  currentStep: number;
  completedSteps: string[];
  documents: OnboardingDocument[];
  status: 'pending' | 'in_progress' | 'review' | 'approved' | 'rejected';
  notes?: string;
}

export interface OnboardingDocument {
  id: string;
  type: string;
  name: string;
  url: string;
  status: 'pending' | 'approved' | 'rejected';
  uploadedAt: Date;
}

export interface AgentMetrics {
  totalDeals: number;
  activeDeals: number;
  closedDeals: number;
  totalVolume: number;
  totalCommission: number;
  averageResponseTime: number;
  clientSatisfaction: number;
  conversionRate: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RegisterDto {
  tenantId: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
}

export interface LoginDto {
  email: string;
  password: string;
  tenantId?: string;
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  profile?: Partial<UserProfile>;
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
}
