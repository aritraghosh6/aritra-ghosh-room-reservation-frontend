export type UserRole = 'ADMIN' | 'EMPLOYEE';

/** Session user (JWT lives in HttpOnly cookie only). */
export interface AuthPayload {
  username: string;
  role: UserRole;
  userId: number;
}

export interface Room {
  roomId: number;
  name: string;
  location: string | null;
  capacity: number;
  active: boolean;
  requiresApproval: boolean;
}

export type BookingStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';

export interface BookingResourceItem {
  resourceId: number;
  resourceName: string;
  quantity: number;
}

export interface Booking {
  bookingId: number;
  userId: number;
  username: string;
  roomId: number;
  roomName: string;
  startTime: string;
  endTime: string;
  meetingTitle: string | null;
  description: string | null;
  status: BookingStatus;
  createdAt: string;
  resources: BookingResourceItem[];
}

export interface InventoryResource {
  resourceId: number;
  name: string;
  type: string | null;
  quantity: number;
  active: boolean;
}

export interface MaintenanceRow {
  maintenanceId: number;
  roomId: number;
  roomName: string;
  startTime: string;
  endTime: string;
  reason: string | null;
}

export interface AuditRow {
  logId: number;
  userId: number | null;
  username: string | null;
  actionType: string;
  entityType: string;
  entityId: number | null;
  timestamp: string;
}

export interface CustomerInsight {
  userId: number;
  username: string;
  email: string | null;
  totalBookings: number;
  approvedBookings: number;
  pendingBookings: number;
  rejectedOrCancelledBookings: number;
  lastBookingAt: string | null;
  resourcesUsedSummary: string;
  regularCustomer: boolean;
}
