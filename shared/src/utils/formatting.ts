// Currency formatting
export const formatCurrency = (
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
};

// Number formatting
export const formatNumber = (
  value: number,
  decimals: number = 0,
  locale: string = 'en-US'
): string => {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
};

// Percentage formatting
export const formatPercentage = (
  value: number,
  decimals: number = 1
): string => {
  return `${formatNumber(value, decimals)}%`;
};

// Date formatting
export const formatDate = (
  date: Date | string,
  format: 'short' | 'long' | 'full' = 'short',
  locale: string = 'en-US'
): string => {
  const d = typeof date === 'string' ? new Date(date) : date;

  const options: Intl.DateTimeFormatOptions = {
    short: { month: 'numeric', day: 'numeric', year: 'numeric' },
    long: { month: 'long', day: 'numeric', year: 'numeric' },
    full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
  }[format];

  return new Intl.DateTimeFormat(locale, options).format(d);
};

// Time formatting
export const formatTime = (
  date: Date | string,
  locale: string = 'en-US'
): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(d);
};

// DateTime formatting
export const formatDateTime = (
  date: Date | string,
  locale: string = 'en-US'
): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(d);
};

// Relative time formatting
export const formatRelativeTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'just now';
  if (diffMin < 60) return `${diffMin} minute${diffMin !== 1 ? 's' : ''} ago`;
  if (diffHour < 24) return `${diffHour} hour${diffHour !== 1 ? 's' : ''} ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay !== 1 ? 's' : ''} ago`;
  if (diffDay < 30) {
    const weeks = Math.floor(diffDay / 7);
    return `${weeks} week${weeks !== 1 ? 's' : ''} ago`;
  }
  if (diffDay < 365) {
    const months = Math.floor(diffDay / 30);
    return `${months} month${months !== 1 ? 's' : ''} ago`;
  }
  const years = Math.floor(diffDay / 365);
  return `${years} year${years !== 1 ? 's' : ''} ago`;
};

// Phone formatting
export const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  if (cleaned.length === 11 && cleaned[0] === '1') {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }
  return phone;
};

// Address formatting
export const formatAddress = (address: {
  street: string;
  unit?: string;
  city: string;
  state: string;
  zip: string;
}): string => {
  const parts = [
    address.unit ? `${address.street} ${address.unit}` : address.street,
    `${address.city}, ${address.state} ${address.zip}`,
  ];
  return parts.join(', ');
};

// Name formatting
export const formatName = (
  firstName: string,
  lastName: string,
  format: 'full' | 'last-first' | 'initials' = 'full'
): string => {
  switch (format) {
    case 'full':
      return `${firstName} ${lastName}`;
    case 'last-first':
      return `${lastName}, ${firstName}`;
    case 'initials':
      return `${firstName[0]}${lastName[0]}`.toUpperCase();
    default:
      return `${firstName} ${lastName}`;
  }
};

// File size formatting
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

// Square feet formatting
export const formatSquareFeet = (sqft: number): string => {
  return `${formatNumber(sqft)} sq ft`;
};

// Lot size formatting
export const formatLotSize = (acres: number): string => {
  if (acres < 1) {
    const sqft = acres * 43560;
    return formatSquareFeet(sqft);
  }
  return `${formatNumber(acres, 2)} acres`;
};
