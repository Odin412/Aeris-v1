import { z } from 'zod';

// Email validation
export const emailSchema = z.string().email();

export const isValidEmail = (email: string): boolean => {
  return emailSchema.safeParse(email).success;
};

// Phone validation
export const phoneSchema = z.string().regex(/^\+?[\d\s\-()]+$/);

export const isValidPhone = (phone: string): boolean => {
  return phoneSchema.safeParse(phone).success;
};

// Password validation
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

export const isValidPassword = (password: string): boolean => {
  return passwordSchema.safeParse(password).success;
};

// URL validation
export const urlSchema = z.string().url();

export const isValidUrl = (url: string): boolean => {
  return urlSchema.safeParse(url).success;
};

// Zip code validation
export const zipSchema = z.string().regex(/^\d{5}(-\d{4})?$/);

export const isValidZip = (zip: string): boolean => {
  return zipSchema.safeParse(zip).success;
};

// State validation
export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
];

export const stateSchema = z.enum(US_STATES as [string, ...string[]]);

export const isValidState = (state: string): boolean => {
  return US_STATES.includes(state.toUpperCase());
};

// Price validation
export const priceSchema = z.number().positive();

export const isValidPrice = (price: number): boolean => {
  return priceSchema.safeParse(price).success;
};

// Date validation
export const dateSchema = z.union([
  z.string().datetime(),
  z.date(),
]);

export const isValidDate = (date: any): boolean => {
  return dateSchema.safeParse(date).success;
};

// Pagination validation
export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type PaginationInput = z.infer<typeof paginationSchema>;
