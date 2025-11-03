export interface Property {
  id: string;
  tenantId: string;
  mlsId?: string;
  externalId?: string;
  listingAgentId?: string;
  type: PropertyType;
  status: PropertyStatus;
  purpose: PropertyPurpose;
  address: PropertyAddress;
  details: PropertyDetails;
  pricing: PropertyPricing;
  media: PropertyMedia;
  features: PropertyFeatures;
  description: string;
  aiDescription?: string;
  views: number;
  saves: number;
  leads: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export enum PropertyType {
  SINGLE_FAMILY = 'SINGLE_FAMILY',
  CONDO = 'CONDO',
  TOWNHOUSE = 'TOWNHOUSE',
  MULTI_FAMILY = 'MULTI_FAMILY',
  LAND = 'LAND',
  COMMERCIAL = 'COMMERCIAL',
  MIXED_USE = 'MIXED_USE',
}

export enum PropertyStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING',
  SOLD = 'SOLD',
  RENTED = 'RENTED',
  OFF_MARKET = 'OFF_MARKET',
  EXPIRED = 'EXPIRED',
}

export enum PropertyPurpose {
  SALE = 'SALE',
  RENT = 'RENT',
  LEASE = 'LEASE',
  BOTH = 'BOTH',
}

export interface PropertyAddress {
  street: string;
  unit?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  latitude?: number;
  longitude?: number;
  neighborhood?: string;
  county?: string;
}

export interface PropertyDetails {
  bedrooms: number;
  bathrooms: number;
  halfBaths?: number;
  squareFeet: number;
  lotSize?: number;
  yearBuilt?: number;
  stories?: number;
  parkingSpaces?: number;
  garageType?: string;
}

export interface PropertyPricing {
  listPrice: number;
  originalPrice?: number;
  salePrice?: number;
  pricePerSqFt?: number;
  rentPrice?: number;
  rentPeriod?: 'monthly' | 'weekly' | 'daily';
  hoa?: number;
  taxes?: number;
}

export interface PropertyMedia {
  photos: PropertyPhoto[];
  videos?: PropertyVideo[];
  virtualTour?: string;
  floorPlans?: string[];
}

export interface PropertyPhoto {
  url: string;
  caption?: string;
  order: number;
  isPrimary: boolean;
}

export interface PropertyVideo {
  url: string;
  thumbnail?: string;
  caption?: string;
}

export interface PropertyFeatures {
  interior?: string[];
  exterior?: string[];
  appliances?: string[];
  heating?: string;
  cooling?: string;
  flooring?: string[];
  view?: string[];
  amenities?: string[];
}

export interface PropertySearchParams {
  purpose?: PropertyPurpose;
  type?: PropertyType;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  minSquareFeet?: number;
  maxSquareFeet?: number;
  city?: string;
  state?: string;
  zip?: string;
  neighborhood?: string;
  features?: string[];
  keyword?: string;
}

export interface CreatePropertyDto {
  type: PropertyType;
  purpose: PropertyPurpose;
  address: PropertyAddress;
  details: PropertyDetails;
  pricing: PropertyPricing;
  description: string;
  features?: PropertyFeatures;
}

export interface UpdatePropertyDto {
  status?: PropertyStatus;
  details?: Partial<PropertyDetails>;
  pricing?: Partial<PropertyPricing>;
  description?: string;
  features?: Partial<PropertyFeatures>;
  media?: Partial<PropertyMedia>;
}

export interface PropertyAnalytics {
  propertyId: string;
  views: number;
  saves: number;
  leads: number;
  sharesCount: number;
  averageViewDuration: number;
  popularPhotos: number[];
  viewsBySource: Record<string, number>;
  demographics: {
    ageGroups: Record<string, number>;
    locations: Record<string, number>;
  };
}

export interface PropertyComparable {
  propertyId: string;
  distance: number;
  similarity: number;
  price: number;
  pricePerSqFt: number;
  soldDate?: Date;
}

export interface PropertyValuation {
  propertyId: string;
  estimatedValue: number;
  confidence: number;
  valuationRange: {
    low: number;
    high: number;
  };
  comparables: PropertyComparable[];
  factors: {
    name: string;
    impact: number;
    description: string;
  }[];
  generatedAt: Date;
}
