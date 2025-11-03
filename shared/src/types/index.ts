// Core entity types
export * from './tenant';
export * from './user';
export * from './crm';
export * from './deal';
export * from './property';
export * from './document';
export * from './communication';
export * from './ai';
export * from './integration';

// Common types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FilterParams {
  search?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  [key: string]: any;
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  BROKER_ADMIN = 'BROKER_ADMIN',
  AGENT = 'AGENT',
  CLIENT = 'CLIENT',
  INVESTOR = 'INVESTOR',
  TENANT = 'TENANT',
}

export enum PermissionAction {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  MANAGE = 'MANAGE',
}

export enum PermissionResource {
  USER = 'USER',
  AGENT = 'AGENT',
  CLIENT = 'CLIENT',
  DEAL = 'DEAL',
  PROPERTY = 'PROPERTY',
  DOCUMENT = 'DOCUMENT',
  FINANCIAL = 'FINANCIAL',
  SETTINGS = 'SETTINGS',
  INTEGRATION = 'INTEGRATION',
  AI = 'AI',
}
