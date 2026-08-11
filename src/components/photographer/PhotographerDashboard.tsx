import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  Plus,
  ArrowRight,
  Package,
  AlertTriangle,
  FileText,
  UserCheck
} from 'lucide-react';

export const PhotographerDashboard: React.FC = () => {
  const {
    bookings,
    deliverables,
    confirmBooking,
    declineBooking,
    setPhotographerTab,
    createBooking
  } = useApp();

  const [isNewBookingModalOpen, setIsNewBookingModalOpen] = useState(false);
  const [selectedBookingForDetails, setSelectedBookingForDetails] = useState<any | null>(null);

  // Modal new booking state for photographer quick creation
  const [newClientName, setNewClientName] = useState('Daniel Lim');
  const [newClientEmail, setNewClientEmail] = useState('daniel@example.com');
  const [newShootType, setNewShootType] = useState<'Wedding' | 'Event' | 'Corporate' | 'Product' | 'Portrait' | 'Other'>('Event');
  const [newDate, setNewDate] = useState('2026-08-18');
  const [newLocation, setNewLocation] = useState('Raffles Place, Singapore');
  const [newPackage, setNewPackage] = useState<'Basic' | 'Standard' | 'Premium'>('Standard');

  // Dynamic KPI counts
  const pendingRequests = bookings.filter(b => b.status === 'Pending');
  const confirmedShoots = bookings.filter(b => b.status === 'Confirmed');
  const pendingApprovals = deliverables.filter(d => d.status === 'Ready for Review');
  const overdueDeliverables = deliverables.filter(d => d.status === 'Ready for Review' && d.dueDate < '2026-08-10');
  const inProgressDeliverables = deliverables.filter(d => d.status === 'In Progress');

  const handleQuickCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking({
      clientName: newClientName,
      clientEmail: newClientEmail,
      shootType: newShootType,
      date: newDate,
      startTime: '10:00 AM',
      endTime: '05:00 PM',
      location: newLocation,
      packageType: newPackage,
      amountSGD: 1500
    });
    setIsNewBookingModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Header & CTAs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Good morning, Alex
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Here's what's happening with your shoots and deliveries today.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsNewBookingModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#16B296] text-white font-bold text-xs sm:text-sm hover:bg-[#118C76] shadow-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Booking
          </button>
          <button
            onClick={() => setPhotographerTab('calendar')}
            className="px-4 py-2.5 rounded-xl bg-white text-slate-700 font-bold text-xs sm:text-sm hover:bg-slate-50 border border-slate-200/90 shadow-2xs transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#16B296]" />
            View Calendar
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        
        {/* KPI 1 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Upcoming Shoots</span>
            <div className="p-1.5 rounded-lg bg-emerald-50 text-[#16B296]">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{confirmedShoots.length < 10 ? `0${confirmedShoots.length}` : confirmedShoots.length}</div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Confirmed on schedule</p>
        </div>

        {/* KPI 2 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Booking Requests</span>
            <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-amber-600">{pendingRequests.length < 10 ? `0${pendingRequests.length}` : pendingRequests.length}</div>
          <p className="text-[11px] text-amber-700 font-semibold mt-1">Awaiting confirmation</p>
        </div>

        {/* KPI 3 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Due Soon</span>
            <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{inProgressDeliverables.length < 10 ? `0${inProgressDeliverables.length}` : inProgressDeliverables.length}</div>
          <p className="text-[11px] text-slate-500 font-medium mt-1">Deliverables in editing</p>
        </div>

        {/* KPI 4 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Overdue</span>
            <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-rose-600">02</div>
          <p className="text-[11px] text-rose-600 font-semibold mt-1">Requires immediate edit pass</p>
        </div>

        {/* KPI 5 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-shadow col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Pending Approval</span>
            <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-indigo-600">{pendingApprovals.length < 10 ? `0${pendingApprovals.length}` : pendingApprovals.length}</div>
          <p className="text-[11px] text-indigo-600 font-semibold mt-1">Awaiting client sign-off</p>
        </div>

      </div>

      {/* Main Section: New Booking Requests */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              New Booking Requests
              {pendingRequests.length > 0 && (
                <span className="px-2 py-0.5 rounded-full text-xs bg-amber-100 text-amber-800 font-extrabold">
                  {pendingRequests.length}
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-500">Review and manage client requests sent directly from the booking flow.</p>
          </div>

          <button
            onClick={() => setPhotographerTab('bookings')}
            className="text-xs font-bold text-[#16B296] hover:text-[#118C76] flex items-center gap-1"
          >
            View All Requests
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200/80 space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-[#16B296] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">All caught up!</h3>
            <p className="text-xs text-slate-500">There are no pending booking requests right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingRequests.map(req => (
              <div
                key={req.id}
                className="bg-white rounded-3xl p-6 border-2 border-slate-200/90 shadow-xs hover:border-[#16B296] transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#118C76] font-bold text-xs flex items-center justify-center">
                        {req.clientName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{req.clientName}</h3>
                        <span className="text-[11px] text-slate-400">Client Request</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
                      • Pending
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900">{req.shootType} Photography</h4>
                    <p className="text-xs font-semibold text-slate-500">{req.packageType} Package • SGD ${req.amountSGD || 2500}</p>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50/80 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#16B296] shrink-0" />
                      <span>{req.date} ({req.startTime} – {req.endTime})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#16B296] shrink-0" />
                      <span className="truncate">{req.location}</span>
                    </div>
                  </div>

                  {req.notes && (
                    <p className="text-xs text-slate-500 italic line-clamp-2 bg-emerald-50/30 p-2.5 rounded-lg border border-emerald-100/50">
                      "{req.notes}"
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => confirmBooking(req.id)}
                    className="py-2.5 px-3 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] shadow-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Confirm
                  </button>

                  <button
                    onClick={() => declineBooking(req.id)}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-rose-50 hover:text-rose-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <XCircle className="w-4 h-4" />
                    Decline
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Secondary Dashboard Row: Upcoming Shoots & Quick Pipeline Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Upcoming Confirmed Shoots */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Upcoming Confirmed Shoots</h3>
              <p className="text-xs text-slate-500">Scheduled sessions requiring preparation.</p>
            </div>
            <button
              onClick={() => setPhotographerTab('calendar')}
              className="text-xs font-bold text-[#16B296] hover:underline"
            >
              Open Calendar
            </button>
          </div>

          <div className="space-y-3">
            {confirmedShoots.slice(0, 3).map(cs => (
              <div
                key={cs.id}
                className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center justify-between gap-4 hover:bg-emerald-50/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#118C76] font-bold text-xs flex items-center justify-center shrink-0">
                    {cs.clientName.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm truncate">{cs.clientName}</h4>
                    <p className="text-xs text-slate-500 truncate">{cs.shootType} • {cs.location}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#118C76] block">{cs.date}</span>
                  <span className="text-[10px] text-slate-400 font-medium">{cs.startTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables Pending Client Sign-off */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Deliverables Awaiting Review</h3>
              <p className="text-xs text-slate-500">Items submitted for client sign-off.</p>
            </div>
            <button
              onClick={() => setPhotographerTab('client-signoff')}
              className="text-xs font-bold text-[#16B296] hover:underline"
            >
              Client Sign-off
            </button>
          </div>

          <div className="space-y-3">
            {deliverables.filter(d => d.status === 'Ready for Review' || d.status === 'Changes Requested').map(del => (
              <div
                key={del.id}
                className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center justify-between gap-4 hover:bg-emerald-50/40 transition-colors"
              >
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{del.name}</h4>
                  <p className="text-xs text-slate-500">Client: {del.clientName} • Due: {del.dueDate}</p>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  del.status === 'Ready for Review' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  {del.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Photographer Quick New Booking Modal */}
      {isNewBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-lg">Create New Booking</h3>
              <button
                onClick={() => setIsNewBookingModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleQuickCreateBooking} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Client Name</label>
                <input
                  type="text"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Client Email</label>
                <input
                  type="email"
                  value={newClientEmail}
                  onChange={(e) => setNewClientEmail(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Shoot Type</label>
                  <select
                    value={newShootType}
                    onChange={(e) => setNewShootType(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Event">Event</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Product">Product</option>
                    <option value="Portrait">Portrait</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Package</label>
                <select
                  value={newPackage}
                  onChange={(e) => setNewPackage(e.target.value as any)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                >
                  <option value="Basic">Basic ($850)</option>
                  <option value="Standard">Standard ($1,800)</option>
                  <option value="Premium">Premium ($3,800)</option>
                </select>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewBookingModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76]"
                >
                  Create Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
