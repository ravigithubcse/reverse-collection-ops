// Enums
export enum BookingStatus {
  PENDING = 'PENDING',
  ASSIGNED = 'ASSIGNED',
  COLLECTED = 'COLLECTED',
  CANCELLED = 'CANCELLED'
}

export enum CollectionType {
  HOUSEHOLD = 'HOUSEHOLD',
  APARTMENT = 'APARTMENT',
  OFFICE = 'OFFICE',
  RETAIL_STORE = 'RETAIL_STORE',
  RESTAURANT_CAFE = 'RESTAURANT_CAFE'
}

export enum Priority {
  NORMAL = 'NORMAL',
  HIGH = 'HIGH'
}

export enum ActivityType {
  BOOKING_CREATED = 'BOOKING_CREATED',
  ASSIGNED = 'ASSIGNED',
  STATUS_UPDATED = 'STATUS_UPDATED',
  COLLECTION_COMPLETED = 'COLLECTION_COMPLETED',
  BOOKING_CANCELLED = 'BOOKING_CANCELLED'
}

// Interfaces
export interface AssignmentResponse {
  id: number;
  agentName: string;
  vehicleId: string;
  assignedAt: string;
}

export interface ActivityResponse {
  id: number;
  activityType: ActivityType;
  description: string;
  createdAt: string;
}

export interface Booking {
  id: number;
  customerName: string;
  phoneNumber: string;
  email: string;
  address: string;
  collectionType: CollectionType;
  estimatedPackageCount: number;
  preferredCollectionDate: string;
  notes?: string;
  status: BookingStatus;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
  assignment?: AssignmentResponse;
  activities?: ActivityResponse[];
}

export interface CreateBookingRequest {
  customerName: string;
  phoneNumber: string;
  email: string;
  address: string;
  collectionType: CollectionType;
  estimatedPackageCount: number;
  preferredCollectionDate: string;
  notes?: string;
}

export interface AssignBookingRequest {
  agentName: string;
  vehicleId: string;
}

export interface UpdateStatusRequest {
  status: BookingStatus;
}

export interface DashboardMetrics {
  totalBookings: number;
  pending: number;
  assigned: number;
  collected: number;
  cancelled: number;
  averagePackagesPerBooking: number;
  highPriorityBookings: number;
}

export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
