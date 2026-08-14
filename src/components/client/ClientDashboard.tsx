import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Package,
  PlusCircle,
  ArrowRight,
  Sparkles,
  FileText
} from 'lucide-react';

export const ClientDashboard: React.FC = () => {
  const { userEmail, userName, bookings, deliverables, setClientTab } = useApp();

  const myBookings = bookings.filter(b => b.clientEmail === userEmail || b.clientName === userName);
  const upcomingBooking = myBookings.find(b => b.status === 'Confirmed' || b.status === 'Pending');

  const myDeliverables = deliverables.filter(d => d.clientEmail === userEmail || d.clientName === userName);
  const readyForReviewList = myDeliverables.filter(d => d.status === 'Ready for Review');

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Auto rotate slideshow every 10 seconds if multiple items exist
  useEffect(() => {
    if (readyForReviewList.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlideIndex(prev => (prev + 1) % readyForReviewList.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [readyForReviewList.length]);

  const activeIndex = currentSlideIndex >= readyForReviewList.length ? 0 : currentSlideIndex;
  const currentReviewItem = readyForReviewList[activeIndex];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 text-[#118C76] text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Client Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, {userName || 'Sarah'}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Track your photography bookings, shoot schedules, and review approved deliverables.
          </p>
        </div>

        <button
          onClick={() => setClientTab('book-shoot')}
          className="px-5 py-3 rounded-2xl bg-[#16B296] text-white font-extrabold text-xs sm:text-sm hover:bg-[#118C76] shadow-md transition-all flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          Book a New Shoot
        </button>
      </div>

      {/* Prominent Action Banner for Deliverables Ready for Review */}
      {readyForReviewList.length > 0 && currentReviewItem && (
        <div className="bg-gradient-to-r from-emerald-600 to-[#118C76] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-500">
          


          <div className="space-y-3 max-w-xl relative z-10">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Ready for Your Review
              </span>

              {readyForReviewList.length > 1 && (
                <span className="px-2.5 py-1 rounded-full bg-black/20 text-emerald-100 text-[11px] font-bold">
                  {activeIndex + 1} of {readyForReviewList.length}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight transition-all duration-300">
              {currentReviewItem.name}
            </h2>

            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-medium">
              {currentReviewItem.description ||
                `The photographer has uploaded ${currentReviewItem.previewCount || 142} color-graded photo previews. Review the gallery, request changes, or approve for final delivery.`}
            </p>

            {/* Slideshow dot indicators */}
            {readyForReviewList.length > 1 && (
              <div className="pt-2 flex items-center gap-1.5">
                {readyForReviewList.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-6 bg-white'
                        : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                    title={`Go to ${item.name}`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setClientTab('my-deliverables')}
            className="px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-extrabold text-xs sm:text-sm hover:bg-emerald-50 shadow-md transition-all shrink-0 flex items-center gap-2 justify-center relative z-10 hover:scale-[1.02] active:scale-95"
          >
            Review Deliverable Gallery
            <ArrowRight className="w-4 h-4 text-[#16B296]" />
          </button>
        </div>
      )}

      {/* Active Shoot Status Card */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Your Active Booking</h2>

        {upcomingBooking ? (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-2xs hover:border-[#16B296] transition-all space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#118C76]">{upcomingBooking.packageType} Package</span>
                <h3 className="text-2xl font-extrabold text-slate-900">{upcomingBooking.shootType} Photography Session</h3>
              </div>

              <span className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wider ${
                upcomingBooking.status === 'Confirmed' ? 'bg-emerald-100 text-[#118C76]' :
                upcomingBooking.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                'bg-slate-100 text-slate-700'
              }`}>
                • {upcomingBooking.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Date & Time</span>
                <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#16B296]" />
                  {upcomingBooking.date}
                </div>
                <span className="text-slate-500 font-medium block">{upcomingBooking.startTime} - {upcomingBooking.endTime}</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Location</span>
                <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2 truncate">
                  <MapPin className="w-4 h-4 text-[#16B296] shrink-0" />
                  {upcomingBooking.location}
                </div>
                <span className="text-slate-500 font-medium block truncate">Singapore Venue</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Pipeline Stage</span>
                <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#16B296]" />
                  {upcomingBooking.status === 'Pending' ? 'Pending Confirmation' : upcomingBooking.pipelineStage === 'Approved' ? 'Client Approved' : upcomingBooking.pipelineStage === 'Delivered' ? 'Final Delivery' : upcomingBooking.pipelineStage}
                </div>
                <span className="text-slate-500 font-medium block">
                  {upcomingBooking.status === 'Pending' ? 'Awaiting photographer' : 'Photographer preparing'}
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Booking ID: {upcomingBooking.id}</span>
              <button
                onClick={() => setClientTab('my-bookings')}
                className="font-bold text-[#16B296] hover:underline"
              >
                View Full Timeline →
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200/90 space-y-3">
            <p className="text-sm font-bold text-slate-700">No active shoot booked right now.</p>
            <button
              onClick={() => setClientTab('book-shoot')}
              className="px-5 py-2.5 rounded-xl bg-[#16B296] text-white font-bold text-xs"
            >
              Book a Photography Shoot
            </button>
          </div>
        )}
      </div>

      {/* Deliverables Overview Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Your Deliverables ({myDeliverables.length})</h2>
          <button
            onClick={() => setClientTab('my-deliverables')}
            className="text-xs font-bold text-[#16B296] hover:underline"
          >
            See All Galleries
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {myDeliverables.map(del => (
            <div key={del.id} className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-base">{del.name}</h3>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  del.status === 'Ready for Review' ? 'bg-amber-100 text-amber-800' :
                  del.status === 'Approved' ? 'bg-emerald-100 text-[#118C76]' :
                  'bg-slate-100 text-slate-700'
                }`}>
                  {del.status}
                </span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">{del.description}</p>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-semibold">Due: {del.dueDate}</span>
                <button
                  onClick={() => setClientTab('my-deliverables')}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-[#16B296] transition-colors"
                >
                  Open Gallery
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
