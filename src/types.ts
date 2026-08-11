export type Role = 'SELECTION' | 'PHOTOGRAPHER' | 'CLIENT';

export type PhotographerTab = 
  | 'dashboard' 
  | 'bookings' 
  | 'calendar' 
  | 'pipeline' 
  | 'deliverables' 
  | 'clients' 
  | 'client-signoff' 
  | 'settings'
  | 'contact';

export type ClientTab = 
  | 'dashboard' 
  | 'book-shoot' 
  | 'my-bookings' 
  | 'my-deliverables' 
  | 'profile'
  | 'contact';

export type BookingStatus = 'Pending' | 'Confirmed' | 'Declined' | 'Completed' | 'Cancelled';

export type DeliverableStatus = 
  | 'Not Started' 
  | 'In Progress' 
  | 'Ready for Review' 
  | 'Changes Requested' 
  | 'Approved' 
  | 'Delivered';

export type PipelineStage = 
  | 'Booked' 
  | 'Shoot Completed' 
  | 'Editing' 
  | 'Ready for Review' 
  | 'Approved' 
  | 'Delivered';

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  shootType: 'Wedding' | 'Event' | 'Corporate' | 'Product' | 'Portrait' | 'Other';
  date: string; // YYYY-MM-DD format e.g. "2026-08-15"
  startTime: string; // e.g. "10:00 AM"
  endTime: string; // e.g. "08:00 PM"
  location: string;
  packageType: 'Basic' | 'Standard' | 'Premium';
  notes?: string;
  status: BookingStatus;
  pipelineStage: PipelineStage;
  createdAt: string;
  amountSGD?: number;
}

export interface Deliverable {
  id: string;
  bookingId: string;
  name: string;
  clientName: string;
  clientEmail: string;
  shootDate: string;
  dueDate: string;
  status: DeliverableStatus;
  description: string;
  changeRequestNotes?: string;
  previewCount?: number;
  lastUpdated: string;
}

export interface ClientProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  lastActivity: string;
  internalNotes: string; // Photographer eyes only!
  avatarUrl?: string;
}

export interface AppNotification {
  id: string;
  recipientRole: 'PHOTOGRAPHER' | 'CLIENT';
  recipientEmail?: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type?: 'booking' | 'deliverable' | 'system';
}

export interface PhotographerSettings {
  studioName: string;
  email: string;
  phone: string;
  timezone: string;
  currency: string;
  notifications: {
    bookingRequests: boolean;
    upcomingShoots: boolean;
    deadlineAlerts: boolean;
    clientApproval: boolean;
  };
  teamMembers: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
  }>;
}
