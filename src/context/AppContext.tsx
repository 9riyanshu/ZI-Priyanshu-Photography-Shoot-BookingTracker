import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Role,
  PhotographerTab,
  ClientTab,
  Booking,
  Deliverable,
  ClientProfile,
  AppNotification,
  PhotographerSettings,
  PhotographerAccount,
  BookingStatus,
  DeliverableStatus,
  PipelineStage,
  DeliverableFile
} from '../types';
import {
  INITIAL_BOOKINGS,
  INITIAL_DELIVERABLES,
  INITIAL_CLIENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS,
  INITIAL_PHOTOGRAPHERS
} from '../mockData';
import { deleteAccountEmail, getRegisteredAccounts } from '../components/auth/authUtils';

interface AppContextType {
  role: Role;
  userEmail: string;
  userName: string;
  photographerTab: PhotographerTab;
  clientTab: ClientTab;
  deliverablesFilter: DeliverableStatus | 'All' | 'Overdue';
  bookings: Booking[];
  deliverables: Deliverable[];
  clients: ClientProfile[];
  notifications: AppNotification[];
  settings: PhotographerSettings;
  photographers: PhotographerAccount[];
  
  // Navigation actions
  setRole: (role: Role) => void;
  setUserEmail: (email: string) => void;
  setUserName: (name: string) => void;
  setPhotographerTab: (tab: PhotographerTab) => void;
  setClientTab: (tab: ClientTab) => void;
  setDeliverablesFilter: (filter: DeliverableStatus | 'All' | 'Overdue') => void;
  loginAs: (role: Role, email: string, name?: string) => void;
  logout: () => void;
  deleteAccount: () => void;

  // Booking actions
  createBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status' | 'pipelineStage'> & { status?: BookingStatus; pipelineStage?: PipelineStage }) => Booking;
  confirmBooking: (bookingId: string) => void;
  declineBooking: (bookingId: string) => void;
  updateBookingWorkflow: (bookingId: string, status: BookingStatus, pipelineStage: PipelineStage) => void;

  // Deliverable actions
  createDeliverable: (deliverable: Omit<Deliverable, 'id' | 'lastUpdated'>) => void;
  updateDeliverableStatus: (
    deliverableId: string, 
    status: DeliverableStatus, 
    changeNotes?: string,
    reviewFiles?: DeliverableFile[],
    finalFiles?: DeliverableFile[]
  ) => void;
  approveDeliverable: (deliverableId: string) => void;
  requestDeliverableChanges: (deliverableId: string, notes: string) => void;
  deliverFinalDeliverable: (deliverableId: string) => void;
  ratePhotographer: (deliverableId: string, rating: number, feedback?: string) => void;

  // Client actions
  updateClientNotes: (clientId: string, notes: string) => void;
  updateClientProfile: (email: string, updates: Partial<ClientProfile>) => void;

  // Notifications
  addNotification: (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearAllNotifications: () => void;
  
  // Settings
  updateSettings: (newSettings: Partial<PhotographerSettings>) => void;
  updatePhotographerProfile: (email: string, updates: Partial<PhotographerAccount>) => void;
  formatCurrency: (amount: number, options?: { excludeCode?: boolean }) => string;

  photographerAvatar?: string;
  setPhotographerAvatar: (avatar: string) => void;
  clientAvatar?: string;
  setClientAvatar: (avatar: string) => void;
  twoFactorEnabled: boolean;
  setTwoFactorEnabled: (enabled: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

let uniqueSequenceCounter = 0;
export const generateUniqueId = (prefix: string): string => {
  uniqueSequenceCounter += 1;
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${uniqueSequenceCounter}`;
};

const safeParse = <T,>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    return JSON.parse(item) as T;
  } catch (error) {
    console.warn(`Error parsing localStorage key "${key}":`, error);
    return fallback;
  }
};

const calculateDueDate = (dateStr: string): string => {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    d.setDate(d.getDate() + 14);
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  } catch {
    return dateStr;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>(() => {
    try {
      return (localStorage.getItem('shootflow_role') as Role) || 'SELECTION';
    } catch {
      return 'SELECTION';
    }
  });
  const [userEmail, setUserEmail] = useState<string>(() => {
    try {
      return localStorage.getItem('shootflow_user_email') || '';
    } catch {
      return '';
    }
  });
  const [userName, setUserName] = useState<string>(() => {
    try {
      return localStorage.getItem('shootflow_user_name') || '';
    } catch {
      return '';
    }
  });
  const [photographerTab, setPhotographerTab] = useState<PhotographerTab>(() => {
    try {
      return (localStorage.getItem('shootflow_photographer_tab') as PhotographerTab) || 'dashboard';
    } catch {
      return 'dashboard';
    }
  });
  const [clientTab, setClientTab] = useState<ClientTab>(() => {
    try {
      return (localStorage.getItem('shootflow_client_tab') as ClientTab) || 'dashboard';
    } catch {
      return 'dashboard';
    }
  });
  const [deliverablesFilter, setDeliverablesFilter] = useState<DeliverableStatus | 'All' | 'Overdue'>(() => {
    try {
      return (localStorage.getItem('shootflow_deliverables_filter') as DeliverableStatus | 'All' | 'Overdue') || 'All';
    } catch {
      return 'All';
    }
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const key = 'shootflow_has_been_reset_clean';
    try {
      if (!localStorage.getItem(key)) {
        localStorage.removeItem('shootflow_bookings');
        localStorage.removeItem('shootflow_deliverables');
        localStorage.removeItem('shootflow_notifications');
        localStorage.setItem(key, 'true');
        return [];
      }
    } catch (e) {
      console.error(e);
    }
    const raw = safeParse('shootflow_bookings', INITIAL_BOOKINGS);
    const seen = new Set<string>();
    return raw.map((b, idx) => {
      if (!b.id || seen.has(b.id)) {
        const uniqueId = generateUniqueId(`bk-migrated-${idx}`);
        seen.add(uniqueId);
        return { ...b, id: uniqueId };
      }
      seen.add(b.id);
      return b;
    });
  });
  const [deliverables, setDeliverables] = useState<Deliverable[]>(() => {
    const key = 'shootflow_has_been_reset_clean';
    try {
      if (!localStorage.getItem(key)) {
        return [];
      }
    } catch (e) {
      console.error(e);
    }
    const raw = safeParse('shootflow_deliverables', INITIAL_DELIVERABLES);
    const parsedBookings = safeParse('shootflow_bookings', INITIAL_BOOKINGS);
    const filtered = raw
      .filter(d => d.id !== 'del-delivered-demo' && d.name !== 'Sunset Cinematic Portraiture Suite')
      .map(d => {
        // Clean up and standardize shoot naming properly as per booking
        const matchedBk = parsedBookings.find(b => b.id === d.bookingId);
        let shootLabel = matchedBk?.shootType as string | undefined;
        if (!shootLabel) {
          const lower = d.name.toLowerCase();
          if (lower.includes('wedding')) shootLabel = 'Wedding';
          else if (lower.includes('product')) shootLabel = 'Product';
          else if (lower.includes('portrait')) shootLabel = 'Portrait';
          else if (lower.includes('corporate')) shootLabel = 'Corporate';
          else if (lower.includes('event')) shootLabel = 'Event';
          else shootLabel = 'Photography';
        }
        return {
          ...d,
          name: `${shootLabel} Shoot Gallery`
        };
      });
    const seen = new Set<string>();
    return filtered.map((d, idx) => {
      if (!d.id || seen.has(d.id)) {
        const uniqueId = generateUniqueId(`del-migrated-${idx}`);
        seen.add(uniqueId);
        return { ...d, id: uniqueId };
      }
      seen.add(d.id);
      return d;
    });
  });
  const [clients, setClients] = useState<ClientProfile[]>(() => {
    const raw = safeParse('shootflow_clients', INITIAL_CLIENTS);
    try {
      const registered = getRegisteredAccounts();
      return raw.filter(c => registered.some(acc => acc.email.toLowerCase() === c.email.toLowerCase() && acc.role === 'CLIENT'));
    } catch {
      return raw;
    }
  });
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const key = 'shootflow_has_been_reset_clean';
    try {
      if (!localStorage.getItem(key)) {
        return [];
      }
    } catch (e) {
      console.error(e);
    }
    const raw = safeParse('shootflow_notifications', INITIAL_NOTIFICATIONS);
    const seen = new Set<string>();
    return raw.map((n, idx) => {
      if (!n.id || seen.has(n.id)) {
        const uniqueId = generateUniqueId(`notif-migrated-${idx}`);
        seen.add(uniqueId);
        return { ...n, id: uniqueId };
      }
      seen.add(n.id);
      return n;
    });
  });
  const [settings, setSettings] = useState<PhotographerSettings>(() => {
    return safeParse('shootflow_settings', INITIAL_SETTINGS);
  });
  const [photographers, setPhotographers] = useState<PhotographerAccount[]>(() => {
    const raw = safeParse('shootflow_photographers', INITIAL_PHOTOGRAPHERS);
    try {
      const registered = getRegisteredAccounts();
      return raw.filter(ph => registered.some(acc => acc.email.toLowerCase() === ph.email.toLowerCase() && acc.role === 'PHOTOGRAPHER'));
    } catch {
      return raw;
    }
  });

  const [photographerAvatar, setPhotographerAvatar] = useState<string>(() => {
    try {
      return localStorage.getItem('shootflow_photographer_avatar') || '';
    } catch {
      return '';
    }
  });
  const [clientAvatar, setClientAvatar] = useState<string>(() => {
    try {
      return localStorage.getItem('shootflow_client_avatar') || '';
    } catch {
      return '';
    }
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('shootflow_two_factor_enabled') === 'true';
    } catch {
      return false;
    }
  });

  // LocalStorage Synchronization Effects
  useEffect(() => {
    localStorage.setItem('shootflow_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('shootflow_user_email', userEmail);
  }, [userEmail]);

  useEffect(() => {
    localStorage.setItem('shootflow_user_name', userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('shootflow_photographer_tab', photographerTab);
  }, [photographerTab]);

  useEffect(() => {
    localStorage.setItem('shootflow_client_tab', clientTab);
  }, [clientTab]);

  useEffect(() => {
    localStorage.setItem('shootflow_deliverables_filter', deliverablesFilter);
  }, [deliverablesFilter]);

  useEffect(() => {
    localStorage.setItem('shootflow_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('shootflow_deliverables', JSON.stringify(deliverables));
  }, [deliverables]);

  useEffect(() => {
    localStorage.setItem('shootflow_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('shootflow_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('shootflow_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('shootflow_photographers', JSON.stringify(photographers));
  }, [photographers]);

  useEffect(() => {
    localStorage.setItem('shootflow_photographer_avatar', photographerAvatar);
  }, [photographerAvatar]);

  useEffect(() => {
    localStorage.setItem('shootflow_client_avatar', clientAvatar);
  }, [clientAvatar]);

  useEffect(() => {
    localStorage.setItem('shootflow_two_factor_enabled', String(twoFactorEnabled));
  }, [twoFactorEnabled]);

  const loginAs = (newRole: Role, email: string, name?: string) => {
    setRole(newRole);
    setUserEmail(email);

    if (newRole === 'PHOTOGRAPHER') {
      setPhotographerTab('dashboard');
      setPhotographers(prev => {
        const exists = prev.find(p => p.email.toLowerCase() === email.toLowerCase());
        if (!exists) {
          const resolvedName = name || 'Photographer';
          setUserName(resolvedName);
          return [
            ...prev,
            {
              id: 'ph-' + Date.now(),
              name: resolvedName,
              email: email,
              studioName: settings.studioName || `${resolvedName} Studio`,
              role: 'Independent Photographer',
              avatarUrl: photographerAvatar || '',
              rating: 5.0,
              reviewCount: 0,
              bio: '',
              status: 'Active'
            }
          ];
        }
        setUserName(exists.name);
        return prev;
      });
    } else if (newRole === 'CLIENT') {
      setClientTab('dashboard');
      const existingClient = clients.find(c => c.email.toLowerCase() === email.toLowerCase());
      if (existingClient) {
        setUserName(existingClient.name);
        if (existingClient.avatarUrl) {
          setClientAvatar(existingClient.avatarUrl);
        }
      } else {
        const resolvedName = name || 'Sarah Tan';
        setUserName(resolvedName);
        setClients(prev => [
          ...prev,
          {
            id: 'cli-' + Date.now(),
            name: resolvedName,
            email: email,
            phone: '+65 9123 4567',
            totalProjects: 0,
            activeProjects: 0,
            completedProjects: 0,
            lastActivity: 'Just now',
            internalNotes: '',
            avatarUrl: ''
          }
        ]);
      }
    }
  };

  const updatePhotographerProfile = (email: string, updates: Partial<PhotographerAccount>) => {
    setPhotographers(prev => {
      const existing = prev.find(p => p.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        return prev.map(p => p.email.toLowerCase() === email.toLowerCase() ? { ...p, ...updates } : p);
      } else {
        return [
          ...prev,
          {
            id: 'ph-' + Date.now(),
            name: updates.name || userName || 'Photographer',
            email: email,
            studioName: updates.studioName || settings.studioName || 'Studio',
            role: updates.role || 'Independent Photographer',
            avatarUrl: updates.avatarUrl || photographerAvatar,
            rating: updates.rating ?? 5.0,
            reviewCount: updates.reviewCount ?? 0,
            bio: updates.bio || '',
            status: updates.status || 'Active',
            ...updates
          }
        ];
      }
    });
  };

  const logout = () => {
    setRole('SELECTION');
    setUserEmail('');
    setUserName('');
  };

  const deleteAccount = () => {
    if (userEmail) {
      deleteAccountEmail(userEmail);
      setPhotographers(prev => prev.filter(p => p.email.toLowerCase() !== userEmail.toLowerCase()));
      setClients(prev => prev.filter(c => c.email.toLowerCase() !== userEmail.toLowerCase()));
    }
    logout();
  };

  const addNotification = (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: generateUniqueId('notif'),
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const createBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status' | 'pipelineStage'> & { status?: BookingStatus; pipelineStage?: PipelineStage }) => {
    const newId = generateUniqueId('bk');
    const resolvedStatus = bookingData.status || (role === 'PHOTOGRAPHER' ? 'Confirmed' : 'Pending');
    const resolvedPipeline = bookingData.pipelineStage || 'Booked';
    
    const resolvedPhotographerName = bookingData.photographerName || (bookingData.photographerId ? photographers.find(p => p.id === bookingData.photographerId)?.name : 'Alex Morgan');
    const resolvedPhotographerId = bookingData.photographerId || photographers.find(p => p.name === resolvedPhotographerName)?.id || 'ph-1';

    const newBooking: Booking = {
      ...bookingData,
      id: newId,
      status: resolvedStatus,
      pipelineStage: resolvedPipeline,
      createdAt: new Date().toISOString().split('T')[0],
      photographerName: resolvedPhotographerName,
      photographerId: resolvedPhotographerId
    };

    setBookings(prev => [newBooking, ...prev]);

    if (resolvedStatus === 'Confirmed') {
      // Notify Client
      addNotification({
        recipientRole: 'CLIENT',
        recipientEmail: bookingData.clientEmail,
        title: 'Booking Confirmed!',
        message: `A new ${bookingData.shootType} shoot on ${bookingData.date} has been created and confirmed by the photographer.`,
        type: 'booking'
      });
    } else {
      // Notify Photographer
      addNotification({
        recipientRole: 'PHOTOGRAPHER',
        title: 'New Booking Request',
        message: `${bookingData.clientName} requested a ${bookingData.shootType} shoot on ${bookingData.date}.`,
        type: 'booking'
      });
    }

    return newBooking;
  };

  const confirmBooking = (bookingId: string) => {
    let confirmedBooking: Booking | null = null;

    setBookings(prev =>
      prev.map(b => {
        if (b.id === bookingId) {
          confirmedBooking = { ...b, status: 'Confirmed', pipelineStage: 'Booked' };
          return confirmedBooking;
        }
        return b;
      })
    );

    if (confirmedBooking) {
      const b = confirmedBooking as Booking;
      // Notify Client
      addNotification({
        recipientRole: 'CLIENT',
        recipientEmail: b.clientEmail,
        title: 'Booking Confirmed!',
        message: `Your ${b.shootType} shoot on ${b.date} has been confirmed by the photographer.`,
        type: 'booking'
      });
    }
  };

  const declineBooking = (bookingId: string) => {
    let declinedBooking: Booking | null = null;

    setBookings(prev =>
      prev.map(b => {
        if (b.id === bookingId) {
          declinedBooking = { ...b, status: 'Declined' };
          return declinedBooking;
        }
        return b;
      })
    );

    if (declinedBooking) {
      const b = declinedBooking as Booking;
      addNotification({
        recipientRole: 'CLIENT',
        recipientEmail: b.clientEmail,
        title: 'Booking Update',
        message: `Your ${b.shootType} booking request for ${b.date} could not be confirmed.`,
        type: 'booking'
      });
    }
  };

  const updateBookingWorkflow = (bookingId: string, status: BookingStatus, pipelineStage: PipelineStage) => {
    setBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status, pipelineStage } : b))
    );

    // Automatically update associated deliverables' statuses
    let mappedStatus: DeliverableStatus | null = null;
    if (pipelineStage === 'Editing') {
      mappedStatus = 'In Progress';
    } else if (pipelineStage === 'Ready for Review') {
      mappedStatus = 'Ready for Review';
    } else if (pipelineStage === 'Approved') {
      mappedStatus = 'Approved';
    } else if (pipelineStage === 'Delivered') {
      mappedStatus = 'Delivered';
    } else if (pipelineStage === 'Booked') {
      mappedStatus = 'Not Started';
    } else if (pipelineStage === 'Shoot Completed') {
      mappedStatus = 'In Progress';
    }

    if (mappedStatus) {
      setDeliverables(prev => {
        const hasDeliverable = prev.some(d => d.bookingId === bookingId);
        if (!hasDeliverable) {
          // Find corresponding booking to get details
          const b = bookings.find(x => x.id === bookingId);
          if (b) {
            const newId = generateUniqueId('del');
            const autoDel: Deliverable = {
              id: newId,
              bookingId: b.id,
              name: `${b.shootType} Shoot Gallery`,
              clientName: b.clientName,
              clientEmail: b.clientEmail,
              status: mappedStatus!,
              shootDate: b.date,
              dueDate: calculateDueDate(b.date),
              previewCount: 142,
              description: `Automated photo delivery for your ${b.packageType} ${b.shootType.toLowerCase()} package.`,
              lastUpdated: 'Just now'
            };
            return [autoDel, ...prev];
          }
        }
        return prev.map(d => {
          if (d.bookingId === bookingId) {
            const b = bookings.find(x => x.id === bookingId);
            if (b) {
              return { 
                ...d, 
                status: mappedStatus!, 
                shootDate: b.date,
                dueDate: calculateDueDate(b.date),
                lastUpdated: 'Just now' 
              };
            }
            return { ...d, status: mappedStatus!, lastUpdated: 'Just now' };
          }
          return d;
        });
      });
    }

    if (pipelineStage === 'Ready for Review') {
      const b = bookings.find(x => x.id === bookingId);
      if (b) {
        addNotification({
          recipientRole: 'CLIENT',
          recipientEmail: b.clientEmail,
          title: 'Deliverable Ready for Review',
          message: `Your "${b.shootType}" gallery is ready for review in your client portal.`,
          type: 'deliverable'
        });
      }
    }
  };

  const createDeliverable = (delData: Omit<Deliverable, 'id' | 'lastUpdated'>) => {
    const newId = generateUniqueId('del');
    const newDel: Deliverable = {
      ...delData,
      id: newId,
      lastUpdated: 'Just now'
    };

    setDeliverables(prev => [newDel, ...prev]);

    // Automatically sync booking pipeline stage based on initial status
    if (newDel.bookingId && newDel.bookingId !== 'bk-custom') {
      let mappedStage: PipelineStage | null = null;
      if (newDel.status === 'In Progress') {
        mappedStage = 'Editing';
      } else if (newDel.status === 'Ready for Review') {
        mappedStage = 'Ready for Review';
      } else if (newDel.status === 'Approved') {
        mappedStage = 'Approved';
      } else if (newDel.status === 'Delivered') {
        mappedStage = 'Delivered';
      } else if (newDel.status === 'Not Started') {
        mappedStage = 'Booked';
      } else if (newDel.status === 'Changes Requested') {
        mappedStage = 'Editing';
      }

      if (mappedStage) {
        setBookings(bPrev =>
          bPrev.map(b => (b.id === newDel.bookingId ? { ...b, pipelineStage: mappedStage! } : b))
        );
      }
    }

    // Notify client if ready for review right away
    if (newDel.status === 'Ready for Review') {
      addNotification({
        recipientRole: 'CLIENT',
        recipientEmail: newDel.clientEmail,
        title: 'Deliverable Ready for Review',
        message: `"${newDel.name}" is now ready for your review and sign-off.`,
        type: 'deliverable'
      });
    }
  };

  const updateDeliverableStatus = (
    deliverableId: string, 
    status: DeliverableStatus, 
    changeNotes?: string,
    reviewFiles?: DeliverableFile[],
    finalFiles?: DeliverableFile[]
  ) => {
    const targetDel = deliverables.find(d => d.id === deliverableId);

    setDeliverables(prev =>
      prev.map(d => {
        if (d.id === deliverableId) {
          return {
            ...d,
            status,
            changeRequestNotes: changeNotes ?? d.changeRequestNotes,
            reviewFiles: reviewFiles ?? d.reviewFiles,
            finalFiles: finalFiles ?? d.finalFiles,
            lastUpdated: 'Just now'
          };
        }
        return d;
      })
    );

    if (targetDel) {
      // Automatically sync pipeline stage for related booking if relevant
      let mappedStage: PipelineStage | null = null;
      if (status === 'Ready for Review') {
        mappedStage = 'Ready for Review';
      } else if (status === 'Approved') {
        mappedStage = 'Approved';
      } else if (status === 'Delivered') {
        mappedStage = 'Delivered';
      } else if (status === 'In Progress') {
        mappedStage = 'Editing';
      } else if (status === 'Changes Requested') {
        mappedStage = 'Editing';
      } else if (status === 'Not Started') {
        mappedStage = 'Booked';
      }

      if (mappedStage && targetDel.bookingId && targetDel.bookingId !== 'bk-custom') {
        setBookings(bPrev =>
          bPrev.map(b => (b.id === targetDel.bookingId ? { ...b, pipelineStage: mappedStage! } : b))
        );
      }

      if (status === 'Ready for Review') {
        addNotification({
          recipientRole: 'CLIENT',
          recipientEmail: targetDel.clientEmail,
          title: 'Deliverable Ready for Review',
          message: `"${targetDel.name}" is ready for review in your client portal.`,
          type: 'deliverable'
        });
      } else if (status === 'Delivered') {
        addNotification({
          recipientRole: 'CLIENT',
          recipientEmail: targetDel.clientEmail,
          title: 'Final Delivery Completed!',
          message: `"${targetDel.name}" has been marked as Delivered. Delivery complete!`,
          type: 'deliverable'
        });
      }
    }
  };

  const approveDeliverable = (deliverableId: string) => {
    const targetDel = deliverables.find(d => d.id === deliverableId);

    setDeliverables(prev =>
      prev.map(d => {
        if (d.id === deliverableId) {
          return { ...d, status: 'Approved', lastUpdated: 'Just now' };
        }
        return d;
      })
    );

    if (targetDel) {
      // Sync booking pipeline
      if (targetDel.bookingId && targetDel.bookingId !== 'bk-custom') {
        setBookings(prev =>
          prev.map(b => (b.id === targetDel.bookingId ? { ...b, pipelineStage: 'Approved' } : b))
        );
      }

      // Notify Photographer
      addNotification({
        recipientRole: 'PHOTOGRAPHER',
        title: 'Deliverable Approved!',
        message: `${targetDel.clientName} approved "${targetDel.name}".`,
        type: 'deliverable'
      });
    }
  };

  const requestDeliverableChanges = (deliverableId: string, notes: string) => {
    const targetDel = deliverables.find(d => d.id === deliverableId);

    setDeliverables(prev =>
      prev.map(d => {
        if (d.id === deliverableId) {
          return {
            ...d,
            status: 'Changes Requested',
            changeRequestNotes: notes,
            lastUpdated: 'Just now'
          };
        }
        return d;
      })
    );

    if (targetDel) {
      // Sync booking pipeline stage back to 'Editing'
      if (targetDel.bookingId && targetDel.bookingId !== 'bk-custom') {
        setBookings(prev =>
          prev.map(b => (b.id === targetDel.bookingId ? { ...b, pipelineStage: 'Editing' } : b))
        );
      }

      // Notify Photographer
      addNotification({
        recipientRole: 'PHOTOGRAPHER',
        title: 'Changes Requested',
        message: `${targetDel.clientName} requested revisions on "${targetDel.name}": "${notes}"`,
        type: 'deliverable'
      });
    }
  };

  const deliverFinalDeliverable = (deliverableId: string) => {
    updateDeliverableStatus(deliverableId, 'Delivered');
  };

  const ratePhotographer = (deliverableId: string, rating: number, feedback?: string) => {
    let updatedDel: Deliverable | null = null;
    setDeliverables(prev =>
      prev.map(d => {
        if (d.id === deliverableId) {
          updatedDel = { ...d, clientRating: rating, clientFeedback: feedback };
          return updatedDel;
        }
        return d;
      })
    );

    if (updatedDel) {
      const d = updatedDel as Deliverable;
      const booking = bookings.find(b => b.id === d.bookingId);
      if (booking) {
        setPhotographers(prev =>
          prev.map(ph => {
            const matches = (booking.photographerId && ph.id === booking.photographerId) ||
                            (booking.photographerName && ph.name === booking.photographerName);
            if (matches) {
              const currentCount = ph.reviewCount || 0;
              const currentRating = ph.rating || 0;
              const totalRating = (currentRating * currentCount) + rating;
              const newCount = currentCount + 1;
              const newRating = Number((totalRating / newCount).toFixed(1));
              return { ...ph, rating: newRating, reviewCount: newCount };
            }
            return ph;
          })
        );
      }
    }
  };

  const updateClientNotes = (clientId: string, notes: string) => {
    setClients(prev =>
      prev.map(c => (c.id === clientId ? { ...c, internalNotes: notes } : c))
    );
  };

  const updateClientProfile = (email: string, updates: Partial<ClientProfile>) => {
    setClients(prev =>
      prev.map(c => (c.email.toLowerCase() === email.toLowerCase() ? { ...c, ...updates } : c))
    );
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev =>
      prev.map(n => {
        if (n.recipientRole !== role) return n;
        if (role === 'CLIENT' && n.recipientEmail && n.recipientEmail !== userEmail) return n;
        return { ...n, read: true };
      })
    );
  };

  const clearAllNotifications = () => {
    setNotifications(prev =>
      prev.filter(n => {
        if (n.recipientRole !== role) return true;
        if (role === 'CLIENT' && n.recipientEmail && n.recipientEmail !== userEmail) return true;
        return false;
      })
    );
  };

  const updateSettings = (newSettings: Partial<PhotographerSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const formatCurrency = (amount: number, options?: { excludeCode?: boolean }) => {
    const currencyStr = settings.currency || "SGD ($)";
    const match = currencyStr.match(/^([A-Z]{3})\s*\(([^)]+)\)$/);
    const code = match ? match[1] : 'SGD';
    const symbol = match ? match[2] : '$';
    
    // Exchange rates relative to 1 SGD in real world
    const rates: Record<string, number> = {
      SGD: 1.0,
      USD: 0.74,
      EUR: 0.69,
      GBP: 0.58,
      JPY: 110.0,
      AUD: 1.13,
      CAD: 1.01,
      CHF: 0.65,
      CNY: 5.34,
      SEK: 7.82,
      NZD: 1.23,
      MXN: 13.5,
      HKD: 5.78,
      NOK: 7.95,
      KRW: 1000.0,
      TRY: 24.5,
      INR: 62.1,
      RUB: 68.0,
      BRL: 3.7,
      ZAR: 13.9,
      AED: 2.72,
    };

    const rate = rates[code] ?? 1.0;
    const convertedAmount = Math.round(amount * rate);
    
    const formattedVal = new Intl.NumberFormat('en-US').format(convertedAmount);
    if (options?.excludeCode) {
      return `${symbol}${formattedVal}`;
    }
    return `${code} ${symbol}${formattedVal}`;
  };

  return (
    <AppContext.Provider
      value={{
        role,
        userEmail,
        userName,
        photographerTab,
        clientTab,
        deliverablesFilter,
        bookings: role === 'PHOTOGRAPHER'
          ? bookings.filter(b => {
              if (b.photographerId) {
                const ph = photographers.find(p => p.id === b.photographerId);
                return (ph && ph.email.toLowerCase() === userEmail.toLowerCase()) || b.photographerName === userName;
              }
              if (b.photographerName) {
                return b.photographerName === userName;
              }
              return userName === 'Alex Morgan';
            })
          : bookings,
        deliverables: role === 'PHOTOGRAPHER'
          ? (() => {
              const synced = deliverables.map(d => {
                if (d.bookingId && d.bookingId !== 'bk-custom') {
                  const bk = bookings.find(b => b.id === d.bookingId);
                  if (bk) {
                    return {
                      ...d,
                      shootDate: bk.date,
                      dueDate: calculateDueDate(bk.date)
                    };
                  }
                }
                return d;
              });
              return synced.filter(d => {
                const bk = bookings.find(b => b.id === d.bookingId);
                if (!bk) return false;
                if (bk.photographerId) {
                  const ph = photographers.find(p => p.id === bk.photographerId);
                  return (ph && ph.email.toLowerCase() === userEmail.toLowerCase()) || bk.photographerName === userName;
                }
                if (bk.photographerName) {
                  return bk.photographerName === userName;
                }
                return userName === 'Alex Morgan';
              });
            })()
          : deliverables.map(d => {
              if (d.bookingId && d.bookingId !== 'bk-custom') {
                const bk = bookings.find(b => b.id === d.bookingId);
                if (bk) {
                  return {
                    ...d,
                    shootDate: bk.date,
                    dueDate: calculateDueDate(bk.date)
                  };
                }
              }
              return d;
            }),
        clients,
        notifications,
        settings,

        setRole,
        setUserEmail,
        setUserName,
        setPhotographerTab,
        setClientTab,
        setDeliverablesFilter,
        loginAs,
        logout,
        deleteAccount,

        createBooking,
        confirmBooking,
        declineBooking,
        updateBookingWorkflow,

        createDeliverable,
        updateDeliverableStatus,
        approveDeliverable,
        requestDeliverableChanges,
        deliverFinalDeliverable,
        ratePhotographer,

        updateClientNotes,
        updateClientProfile,

        addNotification,
        markNotificationRead,
        markAllNotificationsRead,
        clearAllNotifications,

        updateSettings,
        updatePhotographerProfile,
        formatCurrency,
        photographers,

        photographerAvatar,
        setPhotographerAvatar,
        clientAvatar,
        setClientAvatar,
        twoFactorEnabled,
        setTwoFactorEnabled
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
