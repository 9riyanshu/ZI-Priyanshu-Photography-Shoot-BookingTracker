import { Booking, Deliverable, ClientProfile, AppNotification, PhotographerSettings, PhotographerAccount } from './types';

export const INITIAL_PHOTOGRAPHERS: PhotographerAccount[] = [
  {
    id: 'ph-1',
    name: 'Alex Morgan',
    email: 'admin@shootflow.com',
    studioName: 'Alex Morgan Studio',
    role: 'Owner / Lead Photographer',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    rating: 4.9,
    reviewCount: 124,
    bio: 'Lead Photographer & Visual Artist. Over 8 years of experience capturing moments.',
    status: 'Active'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [];

export const INITIAL_DELIVERABLES: Deliverable[] = [];

export const INITIAL_CLIENTS: ClientProfile[] = [
  {
    id: 'cli-1',
    name: 'Sarah Tan',
    email: 'client@shootflow.com',
    phone: '+65 9123 4567',
    totalProjects: 3,
    activeProjects: 2,
    completedProjects: 1,
    lastActivity: '2 days ago',
    internalNotes: 'VIP Client. Prefers soft warm natural lighting edits. Extremely prompt with communication.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cli-2',
    name: 'Marcus Jensen',
    email: 'marcus@example.com',
    phone: '+65 8899 1122',
    totalProjects: 1,
    activeProjects: 1,
    completedProjects: 0,
    lastActivity: '1 week ago',
    internalNotes: 'Requires invoice approval before final RAW file export.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cli-3',
    name: 'Elena Rodriguez',
    email: 'elena@example.com',
    phone: '+65 9876 5432',
    totalProjects: 2,
    activeProjects: 1,
    completedProjects: 1,
    lastActivity: 'Just now',
    internalNotes: 'Loved the golden hour portrait theme. Requested extra prints for family.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cli-4',
    name: 'David Chen',
    email: 'david@example.com',
    phone: '+65 9333 4455',
    totalProjects: 1,
    activeProjects: 1,
    completedProjects: 0,
    lastActivity: 'Yesterday',
    internalNotes: 'Agency partner representing Lumina Fashion group.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [];

export const INITIAL_SETTINGS: PhotographerSettings = {
  studioName: 'Zimozi ShootFlow Studio',
  email: 'admin@shootflow.com',
  phone: '+65 6789 0123',
  timezone: 'Asia/Singapore (GMT+8)',
  currency: 'SGD ($)',
  notifications: {
    bookingRequests: true,
    upcomingShoots: true,
    deadlineAlerts: true,
    clientApproval: true
  }
};
