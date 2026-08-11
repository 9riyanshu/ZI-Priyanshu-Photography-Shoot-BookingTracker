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
  bookings: Booking[];
  deliverables: Deliverable[];
  clients: ClientProfile[];
  notifications: AppNotification[];
  settings: PhotographerSettings;
  
  // Navigation actions
  setRole: (role: Role) => void;
  setUserEmail: (email: string) => void;
  setPhotographerTab: (tab: PhotographerTab) => void;
  setClientTab: (tab: ClientTab) => void;
  loginAs: (role: Role, email: string, name?: string) => void;
  logout: () => void;

  // Booking actions
  createBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status' | 'pipelineStage'>) => Booking;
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
  
  // Settings
  updateSettings: (newSettings: Partial<PhotographerSettings>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>('SELECTION');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [photographerTab, setPhotographerTab] = useState<PhotographerTab>('dashboard');
  const [clientTab, setClientTab] = useState<ClientTab>('dashboard');

  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [deliverables, setDeliverables] = useState<Deliverable[]>(INITIAL_DELIVERABLES);
  const [clients, setClients] = useState<ClientProfile[]>(INITIAL_CLIENTS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [settings, setSettings] = useState<PhotographerSettings>(INITIAL_SETTINGS);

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

  const createBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status' | 'pipelineStage'>) => {
    const newId = 'bk-' + (bookings.length + 1) + '-' + Date.now().toString().slice(-4);
    const newBooking: Booking = {
      ...bookingData,
      id: newId,
      status: 'Pending',
      pipelineStage: 'Booked',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setBookings(prev => [newBooking, ...prev]);

    // Notify Photographer
    addNotification({
      recipientRole: 'PHOTOGRAPHER',
      title: 'New Booking Request',
      message: `${bookingData.clientName} requested a ${bookingData.shootType} shoot on ${bookingData.date}.`,
      type: 'booking'
    });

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

  const updateSettings = (newSettings: Partial<PhotographerSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <AppContext.Provider
      value={{
        role,
        userEmail,
        userName,
        photographerTab,
        clientTab,
        bookings,
        deliverables,
        clients,
        notifications,
        settings,

        setRole,
        setUserEmail,
        setPhotographerTab,
        setClientTab,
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

        updateSettings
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
