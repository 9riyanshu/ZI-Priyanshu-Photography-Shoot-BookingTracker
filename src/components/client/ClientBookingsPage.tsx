import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookingStatus, Booking } from '../../types';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Package,
  Sparkles,
  ChevronRight,
  AlertTriangle,
  X
} from 'lucide-react';

export const ClientBookingsPage: React.FC = () => {
  const { bookings, userEmail, userName, setClientTab, updateBookingWorkflow, formatCurrency } = useApp();
  const [filter, setFilter] = useState<BookingStatus | 'All'>('All');
  
  const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);

  const myBookings = bookings.filter(b => {
    if (b.clientEmail !== userEmail && b.clientName !== userName) return false;
    if (filter !== 'All' && b.status !== filter) return false;
    return true;
  });

  const confirmCancel = () => {
    if (bookingToCancel) {
      updateBookingWorkflow(bookingToCancel.id, 'Cancelled', bookingToCancel.pipelineStage);
      setBookingToCancel(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">My Bookings</h1>
          <p className="text-xs text-slate-500 font-medium">Track your shoot statuses, dates, and delivery timelines.</p>
        </div>

        <button
          onClick={() => setClientTab('book-shoot')}
          className="px-4 py-2.5 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76]"
        >
          + Book New Shoot
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
        {(['All', 'Pending', 'Confirmed', 'Declined', 'Completed'] as const).map(st => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filter === st ? 'bg-slate-900 text-white shadow-2xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {myBookings.map(b => (
          <div key={b.id} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#118C76]">{b.packageType} Package</span>
                <h3 className="text-xl font-extrabold text-slate-900">{b.shootType} Photography</h3>
              </div>

              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                b.status === 'Confirmed' ? 'bg-emerald-100 text-[#118C76]' :
                b.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                b.status === 'Cancelled' ? 'bg-rose-100 text-rose-800' :
                'bg-slate-100 text-slate-700'
              }`}>
                • {b.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-2xl">
                <Calendar className="w-4 h-4 text-[#16B296]" />
                <div>
                  <span className="text-slate-400 block font-semibold text-[10px]">Date</span>
                  <span className="font-bold text-slate-900">{b.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-2xl">
                <MapPin className="w-4 h-4 text-[#16B296]" />
                <div className="truncate">
                  <span className="text-slate-400 block font-semibold text-[10px]">Location</span>
                  <span className="font-bold text-slate-900 truncate block">{b.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-2xl">
                <Package className="w-4 h-4 text-[#16B296]" />
                <div>
                  <span className="text-slate-400 block font-semibold text-[10px]">Workflow Stage</span>
                  <span className="font-bold text-slate-900">
                    {b.status === 'Pending' ? 'Pending Confirmation' : b.pipelineStage === 'Approved' ? 'Client Approved' : b.pipelineStage === 'Delivered' ? 'Final Delivery' : b.pipelineStage}
                  </span>
                </div>
              </div>
            </div>

            {/* Shoot Timeline steps indicator */}
            {b.status !== 'Cancelled' && (
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex-1 space-y-2 mr-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Shoot Progression</span>
                  <div className="grid grid-cols-4 gap-2 text-[10px] font-bold text-center">
                    <div className={`p-2 rounded-xl ${b.status === 'Pending' || b.status === 'Confirmed' ? 'bg-emerald-100 text-[#118C76]' : 'bg-slate-100 text-slate-400'}`}>
                      1. Requested
                    </div>
                    <div className={`p-2 rounded-xl ${b.status === 'Confirmed' ? 'bg-emerald-100 text-[#118C76]' : 'bg-slate-100 text-slate-400'}`}>
                      2. Confirmed
                    </div>
                    <div className={`p-2 rounded-xl ${b.status === 'Confirmed' && (b.pipelineStage === 'Editing' || b.pipelineStage === 'Ready for Review' || b.pipelineStage === 'Approved' || b.pipelineStage === 'Delivered') ? 'bg-emerald-100 text-[#118C76]' : 'bg-slate-100 text-slate-400'}`}>
                      3. In Editing
                    </div>
                    <div className={`p-2 rounded-xl ${b.status === 'Confirmed' && b.pipelineStage === 'Delivered' ? 'bg-emerald-100 text-[#118C76]' : 'bg-slate-100 text-slate-400'}`}>
                      4. Delivered
                    </div>
                  </div>
                </div>
                
                {(() => {
                  const isNonCancellableStage = b.pipelineStage === 'Editing' || b.pipelineStage === 'Ready for Review' || b.pipelineStage === 'Approved' || b.pipelineStage === 'Delivered';
                  const canCancel = b.status === 'Pending' || (b.status === 'Confirmed' && !isNonCancellableStage);

                  if (canCancel) {
                    return (
                      <button
                        onClick={() => setBookingToCancel(b)}
                        className="px-4 py-2 mt-4 rounded-xl text-xs font-bold text-rose-500 bg-rose-50 hover:bg-rose-100 transition-colors shrink-0 border border-rose-100"
                      >
                        Cancel Booking
                      </button>
                    );
                  }

                  if (b.status === 'Confirmed' && isNonCancellableStage) {
                    return (
                      <div className="mt-4 px-3 py-1.5 rounded-xl text-[11px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 shrink-0 flex items-center gap-1.5">
                        <span>🔒</span> Cannot cancel ({b.pipelineStage})
                      </div>
                    );
                  }

                  return null;
                })()}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Cancel Confirmation Modal */}
      {bookingToCancel && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setBookingToCancel(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">Cancel Booking?</h2>
              
              {bookingToCancel.status === 'Confirmed' ? (
                <div className="w-full bg-slate-50 border border-slate-200/80 p-4 rounded-2xl text-left space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-medium">Cancellation Fee (25%)</span>
                    <span className="font-bold text-rose-600">
                      -{formatCurrency(bookingToCancel.amountSGD * 0.25)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs pt-2 border-t border-slate-200/60">
                    <span className="text-slate-700 font-bold">Estimated Refund (75%)</span>
                    <span className="font-extrabold text-[#118C76]">
                      {formatCurrency(bookingToCancel.amountSGD * 0.75)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 text-center pt-1">
                    Refunds process to original payment method in 3–5 days.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-slate-500 text-center">
                  Cancel unconfirmed request. No charges will apply.
                </p>
              )}

              <div className="w-full flex gap-3 pt-4">
                <button
                  onClick={() => setBookingToCancel(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200"
                >
                  Keep Booking
                </button>
                <button
                  onClick={confirmCancel}
                  className="flex-1 py-3 rounded-xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-700 shadow-md"
                >
                  Yes, Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
