export const API_BASE_URL = 'http://localhost:8080/api';

export const COLLECTION_TYPE_LABELS: Record<string, string> = {
  HOUSEHOLD: 'Household',
  APARTMENT: 'Apartment',
  OFFICE: 'Office',
  RETAIL_STORE: 'Retail Store',
  RESTAURANT_CAFE: 'Restaurant / Cafe'
};

export const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pending',
  ASSIGNED: 'Assigned',
  COLLECTED: 'Collected',
  CANCELLED: 'Cancelled'
};

export const HIGH_PRIORITY_THRESHOLD = 100;
