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
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { 
  collection, doc, getDoc, getDocs, setDoc, updateDoc, 
  onSnapshot, query, where, addDoc, deleteDoc, serverTimestamp, orderBy 
} from 'firebase/firestore';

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
  pendingVerificationEmail: string | null;
  setPendingVerificationEmail: (email: string | null) => void;
  pendingTwoFactorEmail: string | null;
  setPendingTwoFactorEmail: (email: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const generateUniqueId = (prefix: string): string => {
  return prefix + '-' + Math.random().toString(36).substr(2, 9);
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
  const [role, setRole] = useState<Role>('SELECTION');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  
  const [photographerTab, setPhotographerTab] = useState<PhotographerTab>('dashboard');
  const [clientTab, setClientTab] = useState<ClientTab>('dashboard');
  const [deliverablesFilter, setDeliverablesFilter] = useState<DeliverableStatus | 'All' | 'Overdue'>('All');

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [deliverables, setDeliverables] = useState<Deliverable[]>([]);
  const [clients, setClients] = useState<ClientProfile[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [settings, setSettings] = useState<PhotographerSettings>({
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
  });
  const [photographers, setPhotographers] = useState<PhotographerAccount[]>([]);
  
  const [photographerAvatar, setPhotographerAvatar] = useState<string>('');
  const [clientAvatar, setClientAvatar] = useState<string>('');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(false);
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState<string | null>(null);
  const [pendingTwoFactorEmail, setPendingTwoFactorEmail] = useState<string | null>(null);

  // Auth State Listener
  useEffect(() => {
    let unsubUserDoc: (() => void) | undefined;
    let unsubProfileDoc: (() => void) | undefined;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserEmail(user.email || '');
        
        unsubUserDoc = onSnapshot(doc(db, 'users', user.uid), (userDoc) => {
          if (userDoc.exists()) {
            const userRole = userDoc.data().role as Role;
            setRole(userRole);
            
            if (userRole === 'PHOTOGRAPHER') {
              if (unsubProfileDoc) unsubProfileDoc();
              unsubProfileDoc = onSnapshot(doc(db, 'photographers', user.uid), (phDoc) => {
                if (phDoc.exists()) {
                  setUserName(phDoc.data().name || '');
                  setPhotographerAvatar(phDoc.data().avatarUrl || '');
                }
              }, (err) => {
                console.error("Photographer profile listener error:", err);
              });
            } else if (userRole === 'CLIENT') {
              if (unsubProfileDoc) unsubProfileDoc();
              unsubProfileDoc = onSnapshot(doc(db, 'clients', user.uid), (cliDoc) => {
                if (cliDoc.exists()) {
                  setUserName(cliDoc.data().name || '');
                  setClientAvatar(cliDoc.data().avatarUrl || '');
                }
              }, (err) => {
                console.error("Client profile listener error:", err);
              });
            }
          }
        }, (err) => {
          console.error("User doc listener error:", err);
        });
      } else {
        setRole('SELECTION');
        setUserEmail('');
        setUserName('');
        setBookings([]);
        setDeliverables([]);
        setClients([]);
        setNotifications([]);
        if (unsubUserDoc) unsubUserDoc();
        if (unsubProfileDoc) unsubProfileDoc();
      }
    });

    return () => {
      unsubscribe();
      if (unsubUserDoc) unsubUserDoc();
      if (unsubProfileDoc) unsubProfileDoc();
    };
  }, []);

  // Subscriptions to Firestore
  useEffect(() => {
    if (role === 'SELECTION' || !auth.currentUser) return;
    
    const uid = auth.currentUser.uid;
    
    // Subscribe to Photographers (all can see)
    const unsubPhotographers = onSnapshot(collection(db, 'photographers'), (snapshot) => {
      const data = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as PhotographerAccount));
      setPhotographers(data);
    }, (err) => {
      console.error("Photographers listener error:", err);
    });

    // Subscribe to Bookings
    const bookingQuery = role === 'PHOTOGRAPHER' 
      ? query(collection(db, 'bookings'), where('photographerId', '==', uid))
      : query(collection(db, 'bookings'), where('clientId', '==', uid));
      
    const unsubBookings = onSnapshot(bookingQuery, (snapshot) => {
      const data = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as Booking));
      setBookings(data.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }, (err) => {
      console.error("Bookings listener error:", err);
    });

    // Subscribe to Deliverables
    const deliverableQuery = role === 'PHOTOGRAPHER'
      ? query(collection(db, 'deliverables'), where('photographerId', '==', uid))
      : query(collection(db, 'deliverables'), where('clientId', '==', uid));
      
    const unsubDeliverables = onSnapshot(deliverableQuery, (snapshot) => {
      const data = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as Deliverable));
      setDeliverables(data);
    }, (err) => {
      console.error("Deliverables listener error:", err);
    });

    // Subscribe to Clients (For Photographer, fetch all clients they have bookings with)
    const clientQuery = role === 'PHOTOGRAPHER'
      ? collection(db, 'clients')
      : query(collection(db, 'clients'), where('userId', '==', uid));
      
    const unsubClients = onSnapshot(clientQuery, (snapshot) => {
      const data = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as ClientProfile));
      setClients(data);
    }, (err) => {
      console.error("Clients listener error:", err);
    });

    // Subscribe to Notifications
    const notifQuery = query(collection(db, 'notifications'), where('userId', '==', uid));
    const unsubNotifications = onSnapshot(notifQuery, (snapshot) => {
      const data = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as AppNotification));
      setNotifications(data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    }, (err) => {
      console.error("Notifications listener error:", err);
    });

    return () => {
      unsubPhotographers();
      unsubBookings();
      unsubDeliverables();
      unsubClients();
      unsubNotifications();
    };
  }, [role, auth.currentUser?.uid]);

  const loginAs = (newRole: Role, email: string, name?: string) => {
    // Handled by Firebase Auth, this is mostly a fallback for UI state if needed
  };

  const logout = () => {
    signOut(auth);
  };

  const deleteAccount = () => {
    // Should call a cloud function or similar. We'll just sign out for now.
    signOut(auth);
  };

  // ----------------------------------------------------
  // WRITES TO FIRESTORE
  // ----------------------------------------------------

  const createBooking = (bookingData: any) => {
    const resolvedStatus = bookingData.status || (role === 'PHOTOGRAPHER' ? 'Confirmed' : 'Pending');
    const resolvedPipeline = bookingData.pipelineStage || 'Booked';
    
    let resolvedPhotographerName = bookingData.photographerName;
    let resolvedPhotographerId = bookingData.photographerId;
    
    if (!resolvedPhotographerId && photographers.length > 0) {
       resolvedPhotographerId = photographers[0].userId;
       resolvedPhotographerName = photographers[0].name;
    }

    const docRef = doc(collection(db, 'bookings'));
    const newBooking = {
      ...bookingData,
      clientId: role === 'CLIENT' ? auth.currentUser?.uid : bookingData.clientId,
      photographerId: resolvedPhotographerId,
      photographerName: resolvedPhotographerName,
      status: resolvedStatus,
      pipelineStage: resolvedPipeline,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setDoc(docRef, newBooking).then(() => {
      // Notification
      const notifRef = doc(collection(db, 'notifications'));
      if (resolvedStatus === 'Confirmed') {
        setDoc(notifRef, {
          userId: newBooking.clientId, // to client
          recipientRole: 'CLIENT',
          title: 'Booking Confirmed!',
          message: `A new ${bookingData.shootType} shoot on ${bookingData.date} has been created.`,
          type: 'booking',
          timestamp: new Date().toISOString(),
          read: false
        });
      } else {
        setDoc(notifRef, {
          userId: newBooking.photographerId, // to photographer
          recipientRole: 'PHOTOGRAPHER',
          title: 'New Booking Request',
          message: `${bookingData.clientName} requested a ${bookingData.shootType} shoot on ${bookingData.date}.`,
          type: 'booking',
          timestamp: new Date().toISOString(),
          read: false
        });
      }
    });

    return { ...newBooking, id: docRef.id } as Booking;
  };

  const confirmBooking = async (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;
    
    await updateDoc(doc(db, 'bookings', bookingId), {
      status: 'Confirmed',
      pipelineStage: 'Booked'
    });

    addNotification({
      userId: booking.clientId,
      recipientRole: 'CLIENT',
      title: 'Booking Confirmed!',
      message: `Your ${booking.shootType} shoot on ${booking.date} has been confirmed.`,
      type: 'booking'
    } as any);
  };

  const declineBooking = async (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    await updateDoc(doc(db, 'bookings', bookingId), {
      status: 'Declined'
    });

    addNotification({
      userId: booking.clientId,
      recipientRole: 'CLIENT',
      title: 'Booking Update',
      message: `Your ${booking.shootType} booking request for ${booking.date} could not be confirmed.`,
      type: 'booking'
    } as any);
  };

  const updateBookingWorkflow = async (bookingId: string, status: BookingStatus, pipelineStage: PipelineStage) => {
    await updateDoc(doc(db, 'bookings', bookingId), { status, pipelineStage });
    
    // Determine mapping for Deliverables automatically
    let mappedStatus: DeliverableStatus | null = null;
    if (pipelineStage === 'Editing') mappedStatus = 'In Progress';
    else if (pipelineStage === 'Ready for Review') mappedStatus = 'Ready for Review';
    else if (pipelineStage === 'Approved') mappedStatus = 'Approved';
    else if (pipelineStage === 'Delivered') mappedStatus = 'Delivered';
    else if (pipelineStage === 'Booked') mappedStatus = 'Not Started';
    else if (pipelineStage === 'Shoot Completed') mappedStatus = 'In Progress';

    if (mappedStatus) {
      const relatedDels = deliverables.filter(d => d.bookingId === bookingId);
      const b = bookings.find(x => x.id === bookingId);
      
      if (relatedDels.length === 0 && b) {
        // Auto create deliverable
        await setDoc(doc(collection(db, 'deliverables')), {
          bookingId: b.id,
          photographerId: b.photographerId,
          clientId: b.clientId,
          name: `${b.shootType} Shoot Gallery`,
          clientName: b.clientName,
          clientEmail: b.clientEmail,
          status: mappedStatus,
          shootDate: b.date,
          dueDate: calculateDueDate(b.date),
          previewCount: 142,
          description: `Automated photo delivery for your ${b.packageType} ${b.shootType.toLowerCase()} package.`,
          lastUpdated: new Date().toISOString()
        });
      } else {
        for (const d of relatedDels) {
          await updateDoc(doc(db, 'deliverables', d.id), {
            status: mappedStatus,
            lastUpdated: new Date().toISOString()
          });
        }
      }
    }

    if (pipelineStage === 'Ready for Review') {
      const b = bookings.find(x => x.id === bookingId);
      if (b) {
        addNotification({
          userId: b.clientId,
          recipientRole: 'CLIENT',
          title: 'Deliverable Ready for Review',
          message: `Your "${b.shootType}" gallery is ready for review.`,
          type: 'deliverable'
        } as any);
      }
    }
  };

  const createDeliverable = async (delData: Omit<Deliverable, 'id' | 'lastUpdated'>) => {
    const docRef = doc(collection(db, 'deliverables'));
    await setDoc(docRef, {
      ...delData,
      lastUpdated: new Date().toISOString()
    });

    if (delData.status === 'Ready for Review') {
      addNotification({
        userId: delData.clientId,
        recipientRole: 'CLIENT',
        title: 'Deliverable Ready for Review',
        message: `"${delData.name}" is now ready for your review and sign-off.`,
        type: 'deliverable'
      } as any);
    }
  };

  const updateDeliverableStatus = async (
    deliverableId: string, 
    status: DeliverableStatus, 
    changeNotes?: string,
    reviewFiles?: DeliverableFile[],
    finalFiles?: DeliverableFile[]
  ) => {
    const d = deliverables.find(x => x.id === deliverableId);
    if (!d) return;

    const updates: any = { status, lastUpdated: new Date().toISOString() };
    if (changeNotes !== undefined) updates.changeRequestNotes = changeNotes;
    if (reviewFiles !== undefined) updates.reviewFiles = reviewFiles;
    if (finalFiles !== undefined) updates.finalFiles = finalFiles;

    await updateDoc(doc(db, 'deliverables', deliverableId), updates);

    // Map pipeline
    let mappedStage: PipelineStage | null = null;
    if (status === 'Ready for Review') mappedStage = 'Ready for Review';
    else if (status === 'Approved') mappedStage = 'Approved';
    else if (status === 'Delivered') mappedStage = 'Delivered';
    else if (status === 'In Progress' || status === 'Changes Requested') mappedStage = 'Editing';
    else if (status === 'Not Started') mappedStage = 'Booked';

    if (mappedStage && d.bookingId) {
      await updateDoc(doc(db, 'bookings', d.bookingId), { pipelineStage: mappedStage });
    }

    if (status === 'Ready for Review') {
      addNotification({
        userId: d.clientId,
        recipientRole: 'CLIENT',
        title: 'Deliverable Ready for Review',
        message: `"${d.name}" is ready for review in your client portal.`,
        type: 'deliverable'
      } as any);
    } else if (status === 'Delivered') {
      addNotification({
        userId: d.clientId,
        recipientRole: 'CLIENT',
        title: 'Final Delivery Completed!',
        message: `"${d.name}" has been marked as Delivered.`,
        type: 'deliverable'
      } as any);
    }
  };

  const approveDeliverable = async (deliverableId: string) => {
    const d = deliverables.find(x => x.id === deliverableId);
    if (!d) return;

    await updateDoc(doc(db, 'deliverables', deliverableId), {
      status: 'Approved', lastUpdated: new Date().toISOString()
    });

    if (d.bookingId) {
      await updateDoc(doc(db, 'bookings', d.bookingId), { pipelineStage: 'Approved' });
    }

    addNotification({
      userId: d.photographerId,
      recipientRole: 'PHOTOGRAPHER',
      title: 'Deliverable Approved!',
      message: `${d.clientName} approved "${d.name}".`,
      type: 'deliverable'
    } as any);
  };

  const requestDeliverableChanges = async (deliverableId: string, notes: string) => {
    const d = deliverables.find(x => x.id === deliverableId);
    if (!d) return;

    await updateDoc(doc(db, 'deliverables', deliverableId), {
      status: 'Changes Requested',
      changeRequestNotes: notes,
      lastUpdated: new Date().toISOString()
    });

    if (d.bookingId) {
      await updateDoc(doc(db, 'bookings', d.bookingId), { pipelineStage: 'Editing' });
    }

    addNotification({
      userId: d.photographerId,
      recipientRole: 'PHOTOGRAPHER',
      title: 'Changes Requested',
      message: `${d.clientName} requested revisions on "${d.name}": "${notes}"`,
      type: 'deliverable'
    } as any);
  };

  const deliverFinalDeliverable = async (deliverableId: string) => {
    await updateDeliverableStatus(deliverableId, 'Delivered');
  };

  const ratePhotographer = async (deliverableId: string, rating: number, feedback?: string) => {
    const d = deliverables.find(x => x.id === deliverableId);
    if (!d) return;

    await updateDoc(doc(db, 'deliverables', deliverableId), {
      clientRating: rating,
      clientFeedback: feedback || ''
    });
    
    // Add review document
    await setDoc(doc(collection(db, 'reviews')), {
      bookingId: d.bookingId,
      photographerId: d.photographerId,
      clientId: d.clientId,
      rating: rating,
      comment: feedback || '',
      createdAt: new Date().toISOString()
    });

    // Update photographer average rating
    const ph = photographers.find(p => p.userId === d.photographerId || p.id === d.photographerId);
    if (ph && ph.userId) {
      const currentCount = ph.reviewCount || 0;
      const currentRating = ph.rating || 0;
      const totalRating = (currentRating * currentCount) + rating;
      const newCount = currentCount + 1;
      const newRating = Number((totalRating / newCount).toFixed(1));
      
      await updateDoc(doc(db, 'photographers', ph.userId), {
        rating: newRating,
        reviewCount: newCount
      });
    }
  };

  const updateClientNotes = async (clientId: string, notes: string) => {
    await setDoc(doc(db, 'clients', clientId), { internalNotes: notes }, { merge: true });
  };

  const updateClientProfile = async (email: string, updates: Partial<ClientProfile>) => {
    const c = clients.find(x => x.email.toLowerCase() === email.toLowerCase());
    if (c) {
      await updateDoc(doc(db, 'clients', c.id), updates);
    }
  };

  const addNotification = async (notif: any) => {
    await setDoc(doc(collection(db, 'notifications')), {
      ...notif,
      timestamp: new Date().toISOString(),
      read: false
    });
  };

  const markNotificationRead = async (id: string) => {
    await updateDoc(doc(db, 'notifications', id), { read: true });
  };

  const markAllNotificationsRead = () => {
    notifications.forEach(n => {
      if (!n.read) markNotificationRead(n.id);
    });
  };

  const clearAllNotifications = () => {
    notifications.forEach(n => {
      deleteDoc(doc(db, 'notifications', n.id));
    });
  };

  const updateSettings = (newSettings: Partial<PhotographerSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const updatePhotographerProfile = async (email: string, updates: Partial<PhotographerAccount>) => {
    const p = photographers.find(x => x.email.toLowerCase() === email.toLowerCase());
    if (p && p.userId) {
      await updateDoc(doc(db, 'photographers', p.userId), updates);
    }
  };

  const formatCurrency = (amount: number, options?: { excludeCode?: boolean }) => {
    const currencyStr = settings.currency || "SGD ($)";
    const match = currencyStr.match(/^([A-Z]{3})s*(([^)]+))$/);
    const code = match ? match[1] : 'SGD';
    const symbol = match ? match[2] : '$';
    
    // Dummy rate conversion just for prototype
    const formattedVal = new Intl.NumberFormat('en-US').format(amount);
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
        photographers,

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

        photographerAvatar,
        setPhotographerAvatar: async (avatar) => {
          setPhotographerAvatar(avatar);
          if (auth.currentUser && role === 'PHOTOGRAPHER') {
             await updateDoc(doc(db, 'photographers', auth.currentUser.uid), { avatarUrl: avatar });
          }
        },
        clientAvatar,
        setClientAvatar: async (avatar) => {
          setClientAvatar(avatar);
          if (auth.currentUser && role === 'CLIENT') {
             await updateDoc(doc(db, 'clients', auth.currentUser.uid), { avatarUrl: avatar });
          }
        },
        twoFactorEnabled,
        setTwoFactorEnabled,
        pendingVerificationEmail,
        setPendingVerificationEmail,
        pendingTwoFactorEmail,
        setPendingTwoFactorEmail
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
