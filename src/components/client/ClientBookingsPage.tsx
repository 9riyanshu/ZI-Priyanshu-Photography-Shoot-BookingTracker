import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookingStatus } from '../../types';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Package,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export const ClientBookingsPage: React.FC = () => {
  const { bookings, userEmail, userName, setClientTab } = useApp();
  const [filter, setFilter] = useState<BookingStatus | 'All'>('All');

  const myBookings = bookings.filter(b => {
    if (b.clientEmail !== userEmail && b.clientName !== userName) return false;
    if (filter !== 'All' && b.status !== filter) return false;
    return true;
  });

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
            <div className="pt-2 border-t border-slate-100 space-y-2">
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

          </div>
        ))}
      </div>

    </div>
  );
};
