// API Configuration
export const API_VERSION = 'v1';
export const API_PREFIX = `/api/${API_VERSION}`;

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// File Upload
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const ALLOWED_DOCUMENT_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];

// JWT
export const JWT_EXPIRES_IN = '15m';
export const JWT_REFRESH_EXPIRES_IN = '7d';

// Rate Limiting
export const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
export const RATE_LIMIT_MAX_REQUESTS = 100;

// Cache TTL
export const CACHE_TTL_SHORT = 5 * 60; // 5 minutes
export const CACHE_TTL_MEDIUM = 30 * 60; // 30 minutes
export const CACHE_TTL_LONG = 24 * 60 * 60; // 24 hours

// AI Configuration
export const AI_MODEL_DEFAULT = 'gpt-4-turbo-preview';
export const AI_TEMPERATURE = 0.7;
export const AI_MAX_TOKENS = 2000;

// Search
export const SEARCH_MIN_QUERY_LENGTH = 2;
export const SEARCH_MAX_RESULTS = 50;

// Property
export const PROPERTY_PHOTO_MIN = 1;
export const PROPERTY_PHOTO_MAX = 50;

// Commission
export const DEFAULT_COMMISSION_RATE = 0.03; // 3%
export const DEFAULT_BROKER_SPLIT = 0.2; // 20%

// Timeouts
export const HTTP_TIMEOUT = 30000; // 30 seconds
export const WEBSOCKET_TIMEOUT = 5000; // 5 seconds

// Retry Configuration
export const RETRY_ATTEMPTS = 3;
export const RETRY_DELAY = 1000; // 1 second

// Notification Preferences
export const DEFAULT_NOTIFICATION_CHANNELS = ['email', 'in_app'];

// Branding
export const BRAND_NAME = 'Aeris';
export const BRAND_TAGLINE = 'Powered by TitanAI';
export const BRAND_COLORS = {
  primary: '#000000',
  secondary: '#ffffff',
  accent: '#FFD700', // Gold
};

// Date Formats
export const DATE_FORMAT_SHORT = 'MM/DD/YYYY';
export const DATE_FORMAT_LONG = 'MMMM DD, YYYY';
export const DATE_FORMAT_FULL = 'dddd, MMMM DD, YYYY';
export const TIME_FORMAT = 'h:mm A';
export const DATETIME_FORMAT = 'MM/DD/YYYY h:mm A';

// Real Estate
export const PROPERTY_TYPES = [
  'Single Family',
  'Condo',
  'Townhouse',
  'Multi-Family',
  'Land',
  'Commercial',
  'Mixed Use',
];

export const PROPERTY_FEATURES_INTERIOR = [
  'Hardwood Floors',
  'Tile Floors',
  'Carpet',
  'Granite Countertops',
  'Stainless Steel Appliances',
  'Walk-in Closet',
  'Fireplace',
  'High Ceilings',
  'Open Floor Plan',
  'Updated Kitchen',
  'Updated Bathrooms',
];

export const PROPERTY_FEATURES_EXTERIOR = [
  'Pool',
  'Hot Tub',
  'Patio',
  'Deck',
  'Balcony',
  'Fenced Yard',
  'Sprinkler System',
  'Garage',
  'Carport',
  'RV Parking',
];

export const PROPERTY_AMENITIES = [
  'Gym/Fitness Center',
  'Clubhouse',
  'Tennis Court',
  'Basketball Court',
  'Playground',
  'Dog Park',
  'Business Center',
  'Concierge',
  'Security',
  'Gated Community',
];

// Error Messages
export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access forbidden',
  NOT_FOUND: 'Resource not found',
  VALIDATION_ERROR: 'Validation error',
  INTERNAL_ERROR: 'Internal server error',
  RATE_LIMIT: 'Too many requests',
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_EXISTS: 'Email already exists',
  WEAK_PASSWORD: 'Password does not meet requirements',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  CREATED: 'Resource created successfully',
  UPDATED: 'Resource updated successfully',
  DELETED: 'Resource deleted successfully',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
  PASSWORD_CHANGED: 'Password changed successfully',
  EMAIL_SENT: 'Email sent successfully',
};
