import { Booking, Deliverable, ClientProfile, AppNotification, PhotographerSettings } from './types';

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-1',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootType: 'Wedding',
    date: '2026-08-15',
    startTime: '10:00 AM',
    endTime: '08:00 PM',
    location: 'Marina Bay Sands, Singapore',
    packageType: 'Premium',
    notes: 'Looking for full-day coverage with pre-wedding portrait session and drone highlights if weather permits.',
    status: 'Pending',
    pipelineStage: 'Booked',
    createdAt: '2026-08-01',
    amountSGD: 3800
  },
  {
    id: 'bk-2',
    clientName: 'Marcus Jensen',
    clientEmail: 'marcus@example.com',
    shootType: 'Corporate',
    date: '2026-09-22',
    startTime: '09:00 AM',
    endTime: '01:00 PM',
    location: 'Raffles Place Tower 2',
    packageType: 'Standard',
    notes: 'Needs 15 professional headshots against a clean grey backdrop for new C-suite executives.',
    status: 'Confirmed',
    pipelineStage: 'Booked',
    createdAt: '2026-07-28',
    amountSGD: 1800
  },
  {
    id: 'bk-3',
    clientName: 'David Chen',
    clientEmail: 'david@example.com',
    shootType: 'Product',
    date: '2026-10-05',
    startTime: '10:00 AM',
    endTime: '06:00 PM',
    location: 'Studio 3, Kampong Bahru',
    packageType: 'Premium',
    notes: 'AW24 Lookbook Shoot - model styling and isolated white backdrop e-commerce shots.',
    status: 'Pending',
    pipelineStage: 'Booked',
    createdAt: '2026-08-05',
    amountSGD: 4500
  },
  {
    id: 'bk-4',
    clientName: 'Elena Rodriguez',
    clientEmail: 'elena@example.com',
    shootType: 'Portrait',
    date: '2026-10-24',
    startTime: '03:00 PM',
    endTime: '06:00 PM',
    location: 'Singapore Botanic Gardens',
    packageType: 'Basic',
    notes: 'Golden hour maternity portrait session with floral styling.',
    status: 'Confirmed',
    pipelineStage: 'Booked',
    createdAt: '2026-08-02',
    amountSGD: 850
  },
  {
    id: 'bk-5',
    clientName: 'Emily Wong',
    clientEmail: 'emily@example.com',
    shootType: 'Product',
    date: '2026-08-20',
    startTime: '11:00 AM',
    endTime: '05:00 PM',
    location: 'Zimozi Studio A',
    packageType: 'Standard',
    notes: 'Cosmetics brand flat lay photography and packaging hero shots.',
    status: 'Confirmed',
    pipelineStage: 'Editing',
    createdAt: '2026-07-15',
    amountSGD: 2200
  }
];

export const INITIAL_DELIVERABLES: Deliverable[] = [
  {
    id: 'del-1',
    bookingId: 'bk-1',
    name: 'Engagement Session Photo Gallery',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootDate: '2026-08-01',
    dueDate: '2026-08-12',
    status: 'Ready for Review',
    description: '142 color-graded high resolution portraits from Marina Bay waterfront.',
    previewCount: 142,
    lastUpdated: '2 days ago'
  },
  {
    id: 'del-2',
    bookingId: 'bk-1',
    name: 'Wedding Ceremony Highlight Reel',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootDate: '2026-08-15',
    dueDate: '2026-08-28',
    status: 'In Progress',
    description: 'Cinematic 4K teaser video edits and audio syncing.',
    previewCount: 0,
    lastUpdated: 'Yesterday'
  },
  {
    id: 'del-3',
    bookingId: 'bk-5',
    name: 'Spring Campaign Edits (Batch 1 of 3)',
    clientName: 'Emily Wong',
    clientEmail: 'emily@example.com',
    shootDate: '2026-07-20',
    dueDate: '2026-08-05',
    status: 'Ready for Review',
    description: 'High-end skin retouching and background color balance for social media campaign.',
    previewCount: 45,
    lastUpdated: '3 days ago'
  },
  {
    id: 'del-4',
    bookingId: 'bk-2',
    name: 'Exec Headshots Retouching (Final Pass)',
    clientName: 'Marcus Jensen',
    clientEmail: 'marcus@example.com',
    shootDate: '2026-07-10',
    dueDate: '2026-08-25',
    status: 'In Progress',
    description: 'C-suite executive portraits with background replacement.',
    previewCount: 15,
    lastUpdated: 'Just now'
  },
  {
    id: 'del-5',
    bookingId: 'bk-4',
    name: 'Botanical Portrait Album Print Layout',
    clientName: 'Elena Rodriguez',
    clientEmail: 'elena@example.com',
    shootDate: '2026-06-15',
    dueDate: '2026-07-30',
    status: 'Approved',
    description: 'Fine art hardbound photo album spreads prepared for print house.',
    previewCount: 30,
    lastUpdated: '1 week ago'
  }
];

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

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    recipientRole: 'PHOTOGRAPHER',
    title: 'New Booking Request',
    message: 'Sarah Tan submitted a booking request for Wedding Photography on 15 Aug 2026.',
    timestamp: '10 mins ago',
    read: false,
    type: 'booking'
  },
  {
    id: 'notif-2',
    recipientRole: 'CLIENT',
    recipientEmail: 'client@shootflow.com',
    title: 'Deliverable Ready',
    message: 'Engagement Session Photo Gallery is ready for your review and approval.',
    timestamp: '1 hour ago',
    read: false,
    type: 'deliverable'
  },
  {
    id: 'notif-3',
    recipientRole: 'PHOTOGRAPHER',
    title: 'Upcoming Shoot Reminder',
    message: 'Corporate Headshots with Marcus Jensen is scheduled for 22 Sep 2026.',
    timestamp: 'Yesterday',
    read: true,
    type: 'system'
  }
];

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
  },
  teamMembers: [
    { id: 'tm-1', name: 'Alex Morgan', email: 'admin@shootflow.com', role: 'Owner / Lead Photographer' },
    { id: 'tm-2', name: 'Mike Smith', email: 'mike@shootflow.com', role: 'Senior Editor & Second Shooter' }
  ]
};
