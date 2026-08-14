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

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-101',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootType: 'Corporate',
    date: '2026-08-20',
    startTime: '10:00 AM',
    endTime: '02:00 PM',
    location: 'Marina Bay Financial Centre, Tower 2',
    packageType: 'Standard',
    notes: 'Executive leadership team shoot & video reel.',
    status: 'Confirmed',
    pipelineStage: 'Ready for Review',
    createdAt: '2026-08-01',
    amountSGD: 1800,
    photographerId: 'ph-1',
    photographerName: 'Alex Morgan'
  },
  {
    id: 'bk-102',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootType: 'Product',
    date: '2026-08-25',
    startTime: '01:00 PM',
    endTime: '05:00 PM',
    location: 'Zimozi Studio Studio 3',
    packageType: 'Premium',
    notes: 'E-commerce luxury watch lookbook flatlays.',
    status: 'Confirmed',
    pipelineStage: 'Ready for Review',
    createdAt: '2026-08-05',
    amountSGD: 3800,
    photographerId: 'ph-1',
    photographerName: 'Alex Morgan'
  },
  {
    id: 'bk-103',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootType: 'Portrait',
    date: '2026-08-28',
    startTime: '04:00 PM',
    endTime: '07:00 PM',
    location: 'Gardens by the Bay',
    packageType: 'Basic',
    notes: 'Golden hour personal brand portraits.',
    status: 'Confirmed',
    pipelineStage: 'Ready for Review',
    createdAt: '2026-08-10',
    amountSGD: 850,
    photographerId: 'ph-1',
    photographerName: 'Alex Morgan'
  }
];

export const INITIAL_DELIVERABLES: Deliverable[] = [
  {
    id: 'del-101',
    bookingId: 'bk-101',
    name: 'Corporate Highlight Reel',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootDate: '2026-08-20',
    dueDate: '2026-09-03',
    status: 'Ready for Review',
    description: '142 color-graded photo previews & 4K video teaser of the corporate leadership summit. Review the gallery, request changes, or approve for final delivery.',
    previewCount: 142,
    lastUpdated: '2026-08-21',
    reviewFiles: [
      { name: 'Corporate_Highlights_Preview_01.jpg', size: '4.2 MB', type: 'image', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600' },
      { name: 'Corporate_Highlights_Preview_02.jpg', size: '3.8 MB', type: 'image', url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=600' }
    ]
  },
  {
    id: 'del-102',
    bookingId: 'bk-102',
    name: 'Luxury Product Lookbook Gallery',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootDate: '2026-08-25',
    dueDate: '2026-09-08',
    status: 'Ready for Review',
    description: '85 studio lighting macro exports & retouched watch previews ready for marketing sign-off.',
    previewCount: 85,
    lastUpdated: '2026-08-26',
    reviewFiles: [
      { name: 'Product_Macro_Watch_01.jpg', size: '5.1 MB', type: 'image', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600' }
    ]
  },
  {
    id: 'del-103',
    bookingId: 'bk-103',
    name: 'Sunset Portraiture Suite',
    clientName: 'Sarah Tan',
    clientEmail: 'client@shootflow.com',
    shootDate: '2026-08-28',
    dueDate: '2026-09-11',
    status: 'Ready for Review',
    description: '60 outdoor natural light portrait selections with signature warm tone color grading.',
    previewCount: 60,
    lastUpdated: '2026-08-29',
    reviewFiles: [
      { name: 'Sunset_Portrait_01.jpg', size: '4.8 MB', type: 'image', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600' }
    ]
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
