import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookingStatus } from '../../types';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  Search,
  SlidersHorizontal,
  Plus,
  Eye,
  ChevronRight
} from 'lucide-react';

export const BookingRequestsPage: React.FC = () => {
  const { bookings, confirmBooking, declineBooking, createBooking, formatCurrency } = useApp();
  const [filter, setFilter] = useState<BookingStatus | 'All'>('All');
  const [search, setSearch] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [isNewBookingModalOpen, setIsNewBookingModalOpen] = useState(false);

  // New booking form
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [shootType, setShootType] = useState<'Wedding' | 'Event' | 'Corporate' | 'Product' | 'Portrait' | 'Other'>('Wedding');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [packageType, setPackageType] = useState<'Basic' | 'Standard' | 'Premium'>('Standard');

  const openNewBookingModal = () => {
    setClientName('');
    setClientEmail('');
    setShootType('Wedding');
    setDate('');
    setLocation('');
    setPackageType('Standard');
    setIsNewBookingModalOpen(true);
  };

  const filtered = bookings.filter(b => {
    if (filter !== 'All' && b.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        b.clientName.toLowerCase().includes(q) ||
        b.shootType.toLowerCase().includes(q) ||
        b.location.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking({
      clientName: clientName || 'New Client',
      clientEmail: clientEmail || 'client@example.com',
      shootType,
      date,
      startTime: '10:00 AM',
      endTime: '06:00 PM',
      location: location || 'Singapore',
      packageType,
      amountSGD: packageType === 'Premium' ? 3800 : packageType === 'Standard' ? 1800 : 850
    });
    
    // Reset state & close
    setClientName('');
    setClientEmail('');
    setShootType('Wedding');
    setDate('');
    setLocation('');
    setPackageType('Standard');
    setIsNewBookingModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Bookings & Requests</h1>
          <p className="text-xs text-slate-500 font-medium">Manage client requests, confirmations, and shoot schedules.</p>
        </div>

        <button
          onClick={openNewBookingModal}
          className="px-4 py-2.5 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] shadow-sm transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Manual Booking
        </button>
      </div>

      {/* Filter and Search Bar without outer container */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', 'Pending', 'Confirmed', 'Declined', 'Completed', 'Cancelled'] as const).map(st => {
            const count = st === 'All' ? bookings.length : bookings.filter(b => b.status === st).length;
            return (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  filter === st
                    ? 'bg-slate-900 text-white shadow-2xs dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                }`}
              >
                <span>{st}</span>
                {count > 0 && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                      filter === st
                        ? 'bg-white/20 text-white dark:bg-slate-900/20 dark:text-slate-900'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search booking or client..."
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-medium focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-[#16B296] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-2xs"
          />
        </div>

      </div>

      {/* Bookings List / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(b => (
          <div
            key={b.id}
            className="bg-white rounded-3xl p-6 border-2 border-slate-200/90 shadow-2xs hover:border-[#16B296] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  b.status === 'Confirmed' ? 'bg-emerald-100 text-[#118C76]' :
                  b.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                  b.status === 'Declined' || b.status === 'Cancelled' ? 'bg-rose-100 text-rose-800' :
                  'bg-slate-100 text-slate-700'
                }`}>
                  • {b.status}
                </span>

                <span className="text-[11px] font-bold text-slate-400">
                  {formatCurrency(b.amountSGD || 1800)}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{b.shootType} Shoot</h3>
                <p className="text-xs font-semibold text-slate-600">Client: {b.clientName}</p>
                <p className="text-[11px] text-slate-400">{b.clientEmail}</p>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#16B296]" />
                  <span>{b.date} ({b.startTime} - {b.endTime})</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#16B296]" />
                  <span className="truncate">{b.location}</span>
                </div>
              </div>

              {b.notes && (
                <p className="text-xs text-slate-500 italic line-clamp-2 bg-emerald-50/20 p-2 rounded-lg">
                  "{b.notes}"
                </p>
              )}
            </div>

            {/* Card Footer Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedBooking(b)}
                className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                Details
              </button>

              {b.status === 'Pending' ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => confirmBooking(b.id)}
                    className="px-3 py-1.5 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76]"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => declineBooking(b.id)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 font-bold text-xs hover:bg-rose-50 hover:text-rose-700"
                  >
                    Decline
                  </button>
                </div>
              ) : (
                <span className="text-[11px] font-semibold text-slate-400">
                  Stage: {b.pipelineStage}
                </span>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-[#118C76] uppercase tracking-wider">{selectedBooking.shootType} Photography</span>
                <h3 className="font-extrabold text-slate-900 text-xl">{selectedBooking.clientName}</h3>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl">
                <div>
                  <span className="text-slate-400 block font-semibold">Status</span>
                  <span className="font-bold text-[#118C76]">{selectedBooking.status}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Pipeline Stage</span>
                  <span className="font-bold text-slate-900">{selectedBooking.pipelineStage}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Shoot Date</span>
                  <span className="font-bold text-slate-900">{selectedBooking.date}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Package Type</span>
                  <span className="font-bold text-slate-900">{selectedBooking.packageType}</span>
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-900 block mb-1">Location</span>
                <p className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">{selectedBooking.location}</p>
              </div>

              <div>
                <span className="font-bold text-slate-900 block mb-1">Client Notes</span>
                <p className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">{selectedBooking.notes || 'No custom notes provided.'}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
              {selectedBooking.status === 'Pending' && (
                <button
                  onClick={() => {
                    confirmBooking(selectedBooking.id);
                    setSelectedBooking(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#16B296] text-white font-bold text-xs"
                >
                  Confirm Booking Now
                </button>
              )}
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual New Booking Modal */}
      {isNewBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-lg">Add Manual Booking</h3>
              <button
                onClick={() => setIsNewBookingModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Client Name</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Marcus Jensen"
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Client Email</label>
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="marcus@example.com"
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Shoot Type</label>
                  <select
                    value={shootType}
                    onChange={(e) => setShootType(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Event">Event</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Product">Product</option>
                    <option value="Portrait">Portrait</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Botanical Gardens, Singapore"
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Package</label>
                <select
                  value={packageType}
                  onChange={(e) => setPackageType(e.target.value as any)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                >
                  <option value="Basic">Basic ({formatCurrency(850, { excludeCode: true })})</option>
                  <option value="Standard">Standard ({formatCurrency(1800, { excludeCode: true })})</option>
                  <option value="Premium">Premium ({formatCurrency(3800, { excludeCode: true })})</option>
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
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
