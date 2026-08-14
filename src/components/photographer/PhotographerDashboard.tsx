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
  UserCheck,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink
} from 'lucide-react';

export const PhotographerDashboard: React.FC = () => {
  const {
    bookings,
    deliverables,
    confirmBooking,
    declineBooking,
    setPhotographerTab,
    setDeliverablesFilter,
    createBooking,
    formatCurrency
  } = useApp();

  const [isNewBookingModalOpen, setIsNewBookingModalOpen] = useState(false);
  const [selectedBookingForDetails, setSelectedBookingForDetails] = useState<any | null>(null);

  // Quick Calendar Modal State
  const [isQuickCalendarOpen, setIsQuickCalendarOpen] = useState(false);
  const [quickCalMonth, setQuickCalMonth] = useState(7); // 0-indexed: 7 = August
  const [quickCalYear, setQuickCalYear] = useState(2026);
  const [selectedQuickDate, setSelectedQuickDate] = useState<string | null>('2026-08-11');

  // Quick Calendar Month Helpers
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInQuickMonth = new Date(quickCalYear, quickCalMonth + 1, 0).getDate();
  const firstDayQuickMonth = new Date(quickCalYear, quickCalMonth, 1).getDay();

  const handlePrevQuickMonth = () => {
    if (quickCalMonth === 0) {
      setQuickCalMonth(11);
      setQuickCalYear(quickCalYear - 1);
    } else {
      setQuickCalMonth(quickCalMonth - 1);
    }
  };

  const handleNextQuickMonth = () => {
    if (quickCalMonth === 11) {
      setQuickCalMonth(0);
      setQuickCalYear(quickCalYear + 1);
    } else {
      setQuickCalMonth(quickCalMonth + 1);
    }
  };

  // Modal new booking state for photographer quick creation (starts empty)
  const [newClientName, setNewClientName] = useState('');
  const [newClientEmail, setNewClientEmail] = useState('');
  const [newShootType, setNewShootType] = useState<'Wedding' | 'Event' | 'Corporate' | 'Product' | 'Portrait' | 'Other'>('Event');
  const [newDate, setNewDate] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newPackage, setNewPackage] = useState<'Basic' | 'Standard' | 'Premium'>('Standard');

  // Form Validation Error States
  const [bookingFormError, setBookingFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ clientName?: boolean; clientEmail?: boolean; date?: boolean; location?: boolean }>({});

  // Dynamic KPI counts
  const pendingRequests = bookings.filter(b => b.status === 'Pending');
  const confirmedShoots = bookings.filter(b => b.status === 'Confirmed');
  const pendingApprovals = deliverables.filter(d => d.status === 'Ready for Review');
  const overdueDeliverables = deliverables.filter(d => d.status !== 'Approved' && d.status !== 'Delivered' && d.dueDate < '2026-08-11');
  const inProgressDeliverables = deliverables.filter(d => d.status === 'In Progress');

  const openNewBookingModal = () => {
    setNewClientName('');
    setNewClientEmail('');
    setNewDate('');
    setNewLocation('');
    setBookingFormError(null);
    setFieldErrors({});
    setIsNewBookingModalOpen(true);
  };

  const handleQuickCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingFormError(null);
    const errors: { clientName?: boolean; clientEmail?: boolean; date?: boolean; location?: boolean } = {};

    if (!newClientName.trim()) {
      errors.clientName = true;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!newClientEmail.trim() || !emailRegex.test(newClientEmail.trim())) {
      errors.clientEmail = true;
    }

    if (!newDate.trim()) {
      errors.date = true;
    }

    if (!newLocation.trim()) {
      errors.location = true;
    }

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      if (errors.clientName) {
        setBookingFormError('Please enter the client name.');
      } else if (errors.clientEmail) {
        setBookingFormError('Please enter a valid client email address (e.g. client@example.com).');
      } else if (errors.date) {
        setBookingFormError('Please select a booking date.');
      } else if (errors.location) {
        setBookingFormError('Please enter the shoot location.');
      } else {
        setBookingFormError('Please fill in all required fields properly.');
      }
      return;
    }

    createBooking({
      clientName: newClientName.trim(),
      clientEmail: newClientEmail.trim(),
      shootType: newShootType,
      date: newDate,
      startTime: '10:00 AM',
      endTime: '05:00 PM',
      location: newLocation.trim(),
      packageType: newPackage,
      amountSGD: newPackage === 'Basic' ? 850 : newPackage === 'Premium' ? 3800 : 1800
    });

    // Reset state & close
    setNewClientName('');
    setNewClientEmail('');
    setNewDate('');
    setNewLocation('');
    setBookingFormError(null);
    setFieldErrors({});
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

        <div className="flex items-center gap-3 relative">
          <button
            onClick={openNewBookingModal}
            className="px-4 py-2.5 rounded-xl bg-[#16B296] text-white font-bold text-xs sm:text-sm hover:bg-[#118C76] shadow-sm transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Booking
          </button>

          {/* View Calendar Dropdown Container */}
          <div className="relative">
            <button
              onClick={() => setIsQuickCalendarOpen(!isQuickCalendarOpen)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm border shadow-2xs transition-all flex items-center gap-2 ${
                isQuickCalendarOpen
                  ? 'bg-emerald-50 border-[#16B296] text-[#118C76] ring-2 ring-[#16B296]/20'
                  : 'bg-white hover:bg-slate-50 border-slate-200/90 text-slate-700'
              }`}
            >
              <Calendar className="w-4 h-4 text-[#16B296]" />
              View Calendar
            </button>

            {/* Dropdown Calendar Popover - Bigger than standard dropdown */}
            {isQuickCalendarOpen && (
              <>
                {/* Backdrop overlay for quick click-away close */}
                <div
                  className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-[1px]"
                  onClick={() => setIsQuickCalendarOpen(false)}
                />

                <div className="absolute right-0 top-full mt-2 z-50 w-[360px] sm:w-[460px] md:w-[500px] bg-white rounded-3xl shadow-2xl border border-slate-200/90 p-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200 text-slate-900">
                  
                  {/* Dropdown Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-emerald-50 text-[#16B296] rounded-xl border border-emerald-100">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900">Quick Calendar View</h3>
                        <p className="text-[11px] text-slate-500 font-medium">Dashboard Schedule Overview</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsQuickCalendarOpen(false)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                      title="Close"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Month Navigation */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <button
                        onClick={handlePrevQuickMonth}
                        className="p-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      
                      <div className="font-extrabold text-xs text-slate-900 flex items-center gap-2">
                        <span>{monthNames[quickCalMonth]} {quickCalYear}</span>
                        {quickCalMonth === 7 && quickCalYear === 2026 && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] bg-emerald-100 text-[#118C76] font-extrabold">
                            Current
                          </span>
                        )}
                      </div>

                      <button
                        onClick={handleNextQuickMonth}
                        className="p-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Day Name Labels */}
                    <div className="grid grid-cols-7 text-center text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                      <div>Sun</div>
                      <div>Mon</div>
                      <div>Tue</div>
                      <div>Wed</div>
                      <div>Thu</div>
                      <div>Fri</div>
                      <div>Sat</div>
                    </div>

                    {/* Dropdown Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1 text-xs">
                      {/* Empty padding cells */}
                      {Array.from({ length: firstDayQuickMonth }).map((_, idx) => (
                        <div key={`empty-${idx}`} className="h-12 rounded-xl bg-slate-50/40" />
                      ))}

                      {/* Days of Month */}
                      {Array.from({ length: daysInQuickMonth }).map((_, idx) => {
                        const dayNum = idx + 1;
                        const m = String(quickCalMonth + 1).padStart(2, '0');
                        const d = String(dayNum).padStart(2, '0');
                        const dateStr = `${quickCalYear}-${m}-${d}`;

                        const isToday = dateStr === '2026-08-11';
                        const isSelected = selectedQuickDate === dateStr;

                        const dayShoots = bookings.filter(b => b.date === dateStr && b.status === 'Confirmed');
                        const dayRequests = bookings.filter(b => b.date === dateStr && b.status === 'Pending');
                        const dayDeliverables = deliverables.filter(del => del.dueDate === dateStr);

                        return (
                          <button
                            key={dateStr}
                            onClick={() => setSelectedQuickDate(dateStr)}
                            className={`h-12 p-1 rounded-xl text-left border flex flex-col justify-between transition-all relative ${
                              isSelected
                                ? 'border-[#16B296] bg-emerald-50/90 ring-2 ring-[#16B296]/30 shadow-2xs'
                                : isToday
                                ? 'border-slate-900 bg-slate-900 text-white shadow-2xs'
                                : 'border-slate-100 bg-white hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span className={`font-extrabold text-[11px] ${isToday && !isSelected ? 'text-white' : 'text-slate-800'}`}>
                                {dayNum}
                              </span>
                              {isToday && (
                                <span className={`text-[8px] font-bold px-1 rounded ${isSelected ? 'bg-[#16B296] text-white' : 'bg-slate-700 text-slate-200'}`}>
                                  Today
                                </span>
                              )}
                            </div>

                            {/* Indicator dots */}
                            <div className="flex items-center gap-1 mt-auto">
                              {dayShoots.length > 0 && (
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" title={`${dayShoots.length} shoot(s)`} />
                              )}
                              {dayRequests.length > 0 && (
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" title={`${dayRequests.length} request(s)`} />
                              )}
                              {dayDeliverables.length > 0 && (
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" title={`${dayDeliverables.length} deliverable(s)`} />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    
                    {/* Legend */}
                    <div className="flex items-center justify-center gap-4 pt-1">
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Confirmed
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Pending
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Deliverables
                      </div>
                    </div>
                  </div>

                  {/* Selected Date Inspector in Popover */}
                  {selectedQuickDate && (
                    <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/90 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-extrabold text-xs text-slate-900 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#16B296]" />
                          Agenda for {selectedQuickDate}
                        </h4>
                        <span className="text-[10px] text-slate-500 font-bold">
                          {bookings.filter(b => b.date === selectedQuickDate).length + deliverables.filter(d => d.dueDate === selectedQuickDate).length} Item(s)
                        </span>
                      </div>

                      {(() => {
                        const dayShoots = bookings.filter(b => b.date === selectedQuickDate && b.status === 'Confirmed');
                        const dayRequests = bookings.filter(b => b.date === selectedQuickDate && b.status === 'Pending');
                        const dayDeliverables = deliverables.filter(d => d.dueDate === selectedQuickDate);

                        if (dayShoots.length === 0 && dayRequests.length === 0 && dayDeliverables.length === 0) {
                          return (
                            <div className="text-center py-2.5 text-[11px] text-slate-400 font-medium">
                              No events or deliverables scheduled for this day.
                            </div>
                          );
                        }

                        return (
                          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-0.5">
                            {dayShoots.map(s => (
                              <div key={s.id} className="p-2 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-[11px]">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                                  <p className="font-bold text-slate-900 truncate">{s.clientName} <span className="text-[#16B296]">({s.shootType})</span></p>
                                </div>
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-100 text-[#118C76] shrink-0">
                                  Confirmed
                                </span>
                              </div>
                            ))}

                            {dayRequests.map(r => (
                              <div key={r.id} className="p-2 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-[11px]">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                                  <p className="font-bold text-slate-900 truncate">{r.clientName} <span className="text-amber-700">({r.shootType})</span></p>
                                </div>
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-amber-100 text-amber-800 shrink-0">
                                  Pending
                                </span>
                              </div>
                            ))}

                            {dayDeliverables.map(d => (
                              <div key={d.id} className="p-2 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-[11px]">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                                  <p className="font-bold text-slate-900 truncate">{d.name}</p>
                                </div>
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-indigo-100 text-indigo-800 shrink-0">
                                  Due ({d.status})
                                </span>
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* Dropdown Footer Action */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        setIsQuickCalendarOpen(false);
                        setPhotographerTab('calendar');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all flex items-center gap-1.5"
                    >
                      Open Full Interactive Calendar
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => setIsQuickCalendarOpen(false)}
                      className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-colors"
                    >
                      Close
                    </button>
                  </div>

                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        
        {/* KPI 1: Upcoming Shoots - GREEN GLASS */}
        <div
          onClick={() => setPhotographerTab('bookings')}
          className="bg-emerald-300/40 dark:bg-emerald-300/50 border border-emerald-400/60 dark:border-emerald-300/60 glass-kpi-card p-5 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-slate-950"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-black kpi-card-black-text">Upcoming Shoots</span>
            <div className="p-1.5 rounded-lg bg-emerald-600 text-white shadow-2xs">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-black kpi-card-black-text">{confirmedShoots.length < 10 ? `0${confirmedShoots.length}` : confirmedShoots.length}</div>
          <p className="text-[11px] font-extrabold mt-1 text-black kpi-card-black-text">Confirmed on schedule</p>
        </div>

        {/* KPI 2: Booking Requests - CYAN GLASS */}
        <div
          onClick={() => setPhotographerTab('bookings')}
          className="bg-cyan-300/40 dark:bg-cyan-300/50 border border-cyan-400/60 dark:border-cyan-300/60 glass-kpi-card p-5 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-slate-950"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-black kpi-card-black-text">Booking Requests</span>
            <div className="p-1.5 rounded-lg bg-cyan-600 text-white shadow-2xs">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-black kpi-card-black-text">{pendingRequests.length < 10 ? `0${pendingRequests.length}` : pendingRequests.length}</div>
          <p className="text-[11px] font-extrabold mt-1 text-black kpi-card-black-text">Awaiting confirmation</p>
        </div>

        {/* KPI 3: Due Soon - YELLOW GLASS */}
        <div
          onClick={() => {
            setDeliverablesFilter('In Progress');
            setPhotographerTab('deliverables');
          }}
          className="bg-amber-300/40 dark:bg-amber-300/50 border border-amber-400/60 dark:border-amber-300/60 glass-kpi-card p-5 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-slate-950"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-black kpi-card-black-text">Due Soon</span>
            <div className="p-1.5 rounded-lg bg-amber-500 text-white shadow-2xs">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-black kpi-card-black-text">{inProgressDeliverables.length < 10 ? `0${inProgressDeliverables.length}` : inProgressDeliverables.length}</div>
          <p className="text-[11px] font-extrabold mt-1 text-black kpi-card-black-text">Deliverables in editing</p>
        </div>

        {/* KPI 4: Overdue - RED GLASS */}
        <div
          onClick={() => {
            setDeliverablesFilter('Overdue');
            setPhotographerTab('deliverables');
          }}
          className="bg-rose-300/40 dark:bg-rose-300/50 border border-rose-400/60 dark:border-rose-300/60 glass-kpi-card p-5 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer group text-slate-950"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-black kpi-card-black-text">Overdue</span>
            <div className="p-1.5 rounded-lg bg-rose-600 text-white shadow-2xs group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-black kpi-card-black-text">{overdueDeliverables.length < 10 ? `0${overdueDeliverables.length}` : overdueDeliverables.length}</div>
          <p className="text-[11px] font-extrabold mt-1 text-black kpi-card-black-text flex items-center justify-between">
            <span>Requires edit pass</span>
            <ArrowRight className="w-3.5 h-3.5 text-black group-hover:translate-x-1 transition-transform" />
          </p>
        </div>

        {/* KPI 5: Pending Approval - BLUE GLASS */}
        <div
          onClick={() => {
            setDeliverablesFilter('Ready for Review');
            setPhotographerTab('deliverables');
          }}
          className="bg-blue-300/40 dark:bg-blue-300/50 border border-blue-400/60 dark:border-blue-300/60 glass-kpi-card p-5 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-lg col-span-2 sm:col-span-1 cursor-pointer text-slate-950"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-black kpi-card-black-text">Pending Approval</span>
            <div className="p-1.5 rounded-lg bg-blue-600 text-white shadow-2xs">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-black kpi-card-black-text">{pendingApprovals.length < 10 ? `0${pendingApprovals.length}` : pendingApprovals.length}</div>
          <p className="text-[11px] font-extrabold mt-1 text-black kpi-card-black-text">Awaiting client sign-off</p>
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
                    <p className="text-xs font-semibold text-slate-500">{req.packageType} Package • {formatCurrency(req.amountSGD || 2500)}</p>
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
              onClick={() => setIsQuickCalendarOpen(true)}
              className="text-xs font-bold text-[#16B296] hover:underline"
            >
              Open Quick Calendar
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
            {deliverables.filter(d => d.status === 'Ready for Review' || d.status === 'Changes Requested').map(del => {
              const b = bookings.find(x => x.id === del.bookingId);
              const shootName = b ? `${b.shootType} Shoot Gallery` : del.name;
              return (
                <div
                  key={del.id}
                  className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center justify-between gap-4 hover:bg-emerald-50/40 transition-colors"
                >
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm truncate">{shootName}</h4>
                    <p className="text-xs text-slate-500">Client: {del.clientName} • Due: {del.dueDate}</p>
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    del.status === 'Ready for Review' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {del.status}
                  </span>
                </div>
              );
            })}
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
                onClick={() => {
                  setBookingFormError(null);
                  setFieldErrors({});
                  setIsNewBookingModalOpen(false);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Error Alert Box */}
            {bookingFormError && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2.5 animate-in fade-in duration-200">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{bookingFormError}</span>
              </div>
            )}

            <form onSubmit={handleQuickCreateBooking} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Client Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Eleanor Vance"
                  value={newClientName}
                  onChange={(e) => {
                    setNewClientName(e.target.value);
                    if (fieldErrors.clientName) setFieldErrors(prev => ({ ...prev, clientName: false }));
                  }}
                  className={`w-full p-2.5 border rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] transition-colors ${
                    fieldErrors.clientName ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Client Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="e.g. eleanor@example.com"
                  value={newClientEmail}
                  onChange={(e) => {
                    setNewClientEmail(e.target.value);
                    if (fieldErrors.clientEmail) setFieldErrors(prev => ({ ...prev, clientEmail: false }));
                  }}
                  className={`w-full p-2.5 border rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] transition-colors ${
                    fieldErrors.clientEmail ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                  }`}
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
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => {
                      setNewDate(e.target.value);
                      if (fieldErrors.date) setFieldErrors(prev => ({ ...prev, date: false }));
                    }}
                    className={`w-full p-2.5 border rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] transition-colors ${
                      fieldErrors.date ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Location <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Botanical Gardens, Singapore"
                  value={newLocation}
                  onChange={(e) => {
                    setNewLocation(e.target.value);
                    if (fieldErrors.location) setFieldErrors(prev => ({ ...prev, location: false }));
                  }}
                  className={`w-full p-2.5 border rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] transition-colors ${
                    fieldErrors.location ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Package</label>
                <select
                  value={newPackage}
                  onChange={(e) => setNewPackage(e.target.value as any)}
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
                  onClick={() => {
                    setBookingFormError(null);
                    setFieldErrors({});
                    setIsNewBookingModalOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] transition-colors shadow-xs"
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
