import React, { createContext, useContext, useState } from 'react';
import {
  Role,
  PhotographerTab,
  ClientTab,
  Booking,
  Deliverable,
  ClientProfile,
  AppNotification,
  PhotographerSettings,
  BookingStatus,
  DeliverableStatus,
  PipelineStage
} from '../types';
import {
  INITIAL_BOOKINGS,
  INITIAL_DELIVERABLES,
  INITIAL_CLIENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS
} from '../mockData';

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
  
  // Navigation actions
  setRole: (role: Role) => void;
  setUserEmail: (email: string) => void;
  setUserName: (name: string) => void;
  setPhotographerTab: (tab: PhotographerTab) => void;
  setClientTab: (tab: ClientTab) => void;
  setDeliverablesFilter: (filter: DeliverableStatus | 'All' | 'Overdue') => void;
  loginAs: (role: Role, email: string, name?: string) => void;
  logout: () => void;

  // Booking actions
  createBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status' | 'pipelineStage'> & { status?: BookingStatus; pipelineStage?: PipelineStage }) => Booking;
  confirmBooking: (bookingId: string) => void;
  declineBooking: (bookingId: string) => void;
  updateBookingWorkflow: (bookingId: string, status: BookingStatus, pipelineStage: PipelineStage) => void;

  // Deliverable actions
  createDeliverable: (deliverable: Omit<Deliverable, 'id' | 'lastUpdated'>) => void;
  updateDeliverableStatus: (deliverableId: string, status: DeliverableStatus, changeNotes?: string) => void;
  approveDeliverable: (deliverableId: string) => void;
  requestDeliverableChanges: (deliverableId: string, notes: string) => void;
  deliverFinalDeliverable: (deliverableId: string) => void;

  // Client actions
  updateClientNotes: (clientId: string, notes: string) => void;

  // Notifications
  addNotification: (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  
  // Settings
  updateSettings: (newSettings: Partial<PhotographerSettings>) => void;
  formatCurrency: (amount: number, options?: { excludeCode?: boolean }) => string;

  photographerAvatar?: string;
  setPhotographerAvatar: (avatar: string) => void;
  clientAvatar?: string;
  setClientAvatar: (avatar: string) => void;
  twoFactorEnabled: boolean;
  setTwoFactorEnabled: (enabled: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>('SELECTION');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [photographerTab, setPhotographerTab] = useState<PhotographerTab>('dashboard');
  const [clientTab, setClientTab] = useState<ClientTab>('dashboard');
  const [deliverablesFilter, setDeliverablesFilter] = useState<DeliverableStatus | 'All' | 'Overdue'>('All');

  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [deliverables, setDeliverables] = useState<Deliverable[]>(INITIAL_DELIVERABLES);
  const [clients, setClients] = useState<ClientProfile[]>(INITIAL_CLIENTS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [settings, setSettings] = useState<PhotographerSettings>(INITIAL_SETTINGS);

  const [photographerAvatar, setPhotographerAvatar] = useState<string>('');
  const [clientAvatar, setClientAvatar] = useState<string>('');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(false);

  const loginAs = (newRole: Role, email: string, name?: string) => {
    setRole(newRole);
    setUserEmail(email);
    if (name) {
      setUserName(name);
    } else if (newRole === 'PHOTOGRAPHER') {
      setUserName('Alex Morgan');
    } else {
      setUserName('Sarah Tan');
    }

    if (newRole === 'PHOTOGRAPHER') {
      setPhotographerTab('dashboard');
    } else if (newRole === 'CLIENT') {
      setClientTab('dashboard');
    }
  };

  const logout = () => {
    setRole('SELECTION');
    setUserEmail('');
    setUserName('');
  };

  const addNotification = (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: 'notif-' + Date.now(),
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const createBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status' | 'pipelineStage'> & { status?: BookingStatus; pipelineStage?: PipelineStage }) => {
    const newId = 'bk-' + (bookings.length + 1) + '-' + Date.now().toString().slice(-4);
    const resolvedStatus = bookingData.status || (role === 'PHOTOGRAPHER' ? 'Confirmed' : 'Pending');
    const resolvedPipeline = bookingData.pipelineStage || 'Booked';
    
    const newBooking: Booking = {
      ...bookingData,
      id: newId,
      status: resolvedStatus,
      pipelineStage: resolvedPipeline,
      createdAt: new Date().toISOString().split('T')[0]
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
  };

  const createDeliverable = (delData: Omit<Deliverable, 'id' | 'lastUpdated'>) => {
    const newId = 'del-' + (deliverables.length + 1) + '-' + Date.now().toString().slice(-4);
    const newDel: Deliverable = {
      ...delData,
      id: newId,
      lastUpdated: 'Just now'
    };

    setDeliverables(prev => [newDel, ...prev]);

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

  const updateDeliverableStatus = (deliverableId: string, status: DeliverableStatus, changeNotes?: string) => {
    let updatedDel: Deliverable | null = null;

    setDeliverables(prev =>
      prev.map(d => {
        if (d.id === deliverableId) {
          updatedDel = {
            ...d,
            status,
            changeRequestNotes: changeNotes ?? d.changeRequestNotes,
            lastUpdated: 'Just now'
          };

          // Automatically sync pipeline stage for related booking if relevant
          if (status === 'Ready for Review') {
            setBookings(bPrev =>
              bPrev.map(b => (b.id === d.bookingId ? { ...b, pipelineStage: 'Ready for Review' } : b))
            );
          } else if (status === 'Approved') {
            setBookings(bPrev =>
              bPrev.map(b => (b.id === d.bookingId ? { ...b, pipelineStage: 'Approved' } : b))
            );
          } else if (status === 'Delivered') {
            setBookings(bPrev =>
              bPrev.map(b => (b.id === d.bookingId ? { ...b, pipelineStage: 'Delivered' } : b))
            );
          }

          return updatedDel;
        }
        return d;
      })
    );

    if (updatedDel) {
      const d = updatedDel as Deliverable;
      if (status === 'Ready for Review') {
        addNotification({
          recipientRole: 'CLIENT',
          recipientEmail: d.clientEmail,
          title: 'Deliverable Ready for Review',
          message: `"${d.name}" is ready for review in your client portal.`,
          type: 'deliverable'
        });
      } else if (status === 'Delivered') {
        addNotification({
          recipientRole: 'CLIENT',
          recipientEmail: d.clientEmail,
          title: 'Final Delivery Completed!',
          message: `"${d.name}" has been marked as Delivered. Delivery complete!`,
          type: 'deliverable'
        });
      }
    }
  };

  const approveDeliverable = (deliverableId: string) => {
    let approvedDel: Deliverable | null = null;

    setDeliverables(prev =>
      prev.map(d => {
        if (d.id === deliverableId) {
          approvedDel = { ...d, status: 'Approved', lastUpdated: 'Just now' };
          return approvedDel;
        }
        return d;
      })
    );

    if (approvedDel) {
      const d = approvedDel as Deliverable;
      // Sync booking pipeline
      setBookings(prev =>
        prev.map(b => (b.id === d.bookingId ? { ...b, pipelineStage: 'Approved' } : b))
      );

      // Notify Photographer
      addNotification({
        recipientRole: 'PHOTOGRAPHER',
        title: 'Deliverable Approved!',
        message: `${d.clientName} approved "${d.name}".`,
        type: 'deliverable'
      });
    }
  };

  const requestDeliverableChanges = (deliverableId: string, notes: string) => {
    let updatedDel: Deliverable | null = null;

    setDeliverables(prev =>
      prev.map(d => {
        if (d.id === deliverableId) {
          updatedDel = {
            ...d,
            status: 'Changes Requested',
            changeRequestNotes: notes,
            lastUpdated: 'Just now'
          };
          return updatedDel;
        }
        return d;
      })
    );

    if (updatedDel) {
      const d = updatedDel as Deliverable;
      // Notify Photographer
      addNotification({
        recipientRole: 'PHOTOGRAPHER',
        title: 'Changes Requested',
        message: `${d.clientName} requested revisions on "${d.name}": "${notes}"`,
        type: 'deliverable'
      });
    }
  };

  const deliverFinalDeliverable = (deliverableId: string) => {
    updateDeliverableStatus(deliverableId, 'Delivered');
  };

  const updateClientNotes = (clientId: string, notes: string) => {
    setClients(prev =>
      prev.map(c => (c.id === clientId ? { ...c, internalNotes: notes } : c))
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
        bookings,
        deliverables,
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

        createBooking,
        confirmBooking,
        declineBooking,
        updateBookingWorkflow,

        createDeliverable,
        updateDeliverableStatus,
        approveDeliverable,
        requestDeliverableChanges,
        deliverFinalDeliverable,

        updateClientNotes,

        addNotification,
        markNotificationRead,
        markAllNotificationsRead,

        updateSettings,
        formatCurrency,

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
