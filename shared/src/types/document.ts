export interface Document {
  id: string;
  tenantId: string;
  name: string;
  type: DocumentType;
  category: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  uploadedBy: string;
  relatedTo?: DocumentRelation;
  status: DocumentStatus;
  version: number;
  versions: DocumentVersion[];
  signatures: DocumentSignature[];
  tags: string[];
  metadata: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export enum DocumentType {
  CONTRACT = 'CONTRACT',
  AGREEMENT = 'AGREEMENT',
  DISCLOSURE = 'DISCLOSURE',
  INSPECTION = 'INSPECTION',
  APPRAISAL = 'APPRAISAL',
  TITLE = 'TITLE',
  INSURANCE = 'INSURANCE',
  LICENSE = 'LICENSE',
  IDENTIFICATION = 'IDENTIFICATION',
  FINANCIAL = 'FINANCIAL',
  OTHER = 'OTHER',
}

export enum DocumentStatus {
  DRAFT = 'DRAFT',
  PENDING_SIGNATURE = 'PENDING_SIGNATURE',
  SIGNED = 'SIGNED',
  COMPLETED = 'COMPLETED',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
}

export interface DocumentRelation {
  type: 'deal' | 'property' | 'contact' | 'user';
  id: string;
}

export interface DocumentVersion {
  version: number;
  fileUrl: string;
  uploadedBy: string;
  uploadedAt: Date;
  changes?: string;
}

export interface DocumentSignature {
  signerId: string;
  signerName: string;
  signerEmail: string;
  signedAt?: Date;
  status: 'pending' | 'signed' | 'declined';
  ipAddress?: string;
}

export interface CreateDocumentDto {
  name: string;
  type: DocumentType;
  category: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  relatedTo?: DocumentRelation;
  tags?: string[];
}

export interface UpdateDocumentDto {
  name?: string;
  category?: string;
  status?: DocumentStatus;
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface RequestSignatureDto {
  documentId: string;
  signers: {
    email: string;
    name: string;
    order?: number;
  }[];
  message?: string;
  expiresAt?: Date;
}

export interface UploadUrlResponse {
  uploadUrl: string;
  fileKey: string;
  expiresIn: number;
}
