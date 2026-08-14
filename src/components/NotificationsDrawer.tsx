import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Check, Calendar, PackageCheck, AlertCircle, X } from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({ isOpen, onClose }) => {
  const { notifications, role, userEmail, markNotificationRead, markAllNotificationsRead, clearAllNotifications, setPhotographerTab, setClientTab } = useApp();

  if (!isOpen) return null;

  // Filter notifications for current user role and email
  const filteredNotifs = notifications.filter(n => {
    if (n.recipientRole !== role) return false;
    if (role === 'CLIENT' && n.recipientEmail && n.recipientEmail !== userEmail) return false;
    return true;
  });

  const unreadCount = filteredNotifs.filter(n => !n.read).length;

  const handleNotifClick = (notif: typeof notifications[0]) => {
    markNotificationRead(notif.id);
    onClose();

    if (role === 'PHOTOGRAPHER') {
      if (notif.type === 'booking') setPhotographerTab('bookings');
      if (notif.type === 'deliverable') setPhotographerTab('deliverables');
    } else {
      if (notif.type === 'booking') setClientTab('my-bookings');
      if (notif.type === 'deliverable') setClientTab('my-deliverables');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200">
          
          {/* Header */}
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-emerald-50 text-[#16B296]">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Notifications</h3>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <p className="text-xs text-slate-500">
                    {unreadCount > 0 ? `${unreadCount} unread update${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
                  </p>
                  {unreadCount > 0 && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-xs font-bold text-[#16B296] hover:text-[#118C76] hover:underline cursor-pointer"
                      >
                        Mark all as read
                      </button>
                    </>
                  )}
                  {filteredNotifs.length > 0 && (
                    <>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <button
                        onClick={clearAllNotifications}
                        className="text-xs font-bold text-rose-500 hover:text-rose-700 hover:underline cursor-pointer"
                      >
                        Clear all
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-2">
            {filteredNotifs.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-[#16B296] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <p className="font-medium text-slate-700">No new notifications</p>
                <p className="text-xs text-slate-400">Activity on bookings and deliverables will appear here.</p>
              </div>
            ) : (
              filteredNotifs.map((n, index) => (
                <div
                  key={`${n.id || 'notif'}-${index}`}
                  onClick={() => handleNotifClick(n)}
                  className={`p-4 rounded-xl transition-all cursor-pointer flex gap-3 ${
                    n.read ? 'hover:bg-slate-50 bg-white' : 'bg-emerald-50/40 border border-emerald-100/80 hover:bg-emerald-50/70'
                  }`}
                >
                  <div className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    n.type === 'booking' ? 'bg-blue-100 text-blue-600' :
                    n.type === 'deliverable' ? 'bg-emerald-100 text-[#118C76]' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {n.type === 'booking' ? <Calendar className="w-4 h-4" /> :
                     n.type === 'deliverable' ? <PackageCheck className="w-4 h-4" /> :
                     <AlertCircle className="w-4 h-4" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-slate-900 truncate">{n.title}</h4>
                      <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                  </div>

                  {!n.read && (
                    <span className="w-2 h-2 rounded-full bg-[#16B296] self-center shrink-0" />
                  )}
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
