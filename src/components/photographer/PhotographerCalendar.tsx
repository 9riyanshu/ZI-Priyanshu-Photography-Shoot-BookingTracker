import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Booking } from '../../types';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  AlertTriangle,
  Clock,
  MapPin,
  CheckCircle2,
  Plus,
  X
} from 'lucide-react';

export const PhotographerCalendar: React.FC = () => {
  const { bookings, createBooking, formatCurrency } = useApp();
  const [currentMonth, setCurrentMonth] = useState(7); // 0-indexed: 7 = August 2026
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedEvent, setSelectedEvent] = useState<Booking | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Event State
  const [addClientName, setAddClientName] = useState('');
  const [addClientEmail, setAddClientEmail] = useState('');
  const [addType, setAddType] = useState<'Wedding' | 'Event' | 'Corporate' | 'Product' | 'Portrait' | 'Other'>('Corporate');
  const [addDate, setAddDate] = useState('2026-08-15');
  const [addLocation, setAddLocation] = useState('');
  const [addPackage, setAddPackage] = useState<'Basic' | 'Standard' | 'Premium'>('Standard');
  const [conflictWarning, setConflictWarning] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ clientName?: boolean; clientEmail?: boolean; date?: boolean; location?: boolean }>({});

  const [currentView, setCurrentView] = useState<'month' | 'day' | 'year'>('month');
  const [selectedDayStr, setSelectedDayStr] = useState('2026-08-11');

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sun

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handlePrevDay = () => {
    const d = new Date(selectedDayStr);
    d.setDate(d.getDate() - 1);
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    setSelectedDayStr(`${d.getFullYear()}-${m}-${day}`);
    setCurrentMonth(d.getMonth());
    setCurrentYear(d.getFullYear());
  };

  const handleNextDay = () => {
    const d = new Date(selectedDayStr);
    d.setDate(d.getDate() + 1);
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    setSelectedDayStr(`${d.getFullYear()}-${m}-${day}`);
    setCurrentMonth(d.getMonth());
    setCurrentYear(d.getFullYear());
  };

  const handlePrev = () => {
    if (currentView === 'day') {
      handlePrevDay();
    } else if (currentView === 'year') {
      setCurrentYear(currentYear - 1);
    } else {
      handlePrevMonth();
    }
  };

  const handleNext = () => {
    if (currentView === 'day') {
      handleNextDay();
    } else if (currentView === 'year') {
      setCurrentYear(currentYear + 1);
    } else {
      handleNextMonth();
    }
  };

  const formatSelectedDay = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getNavLabel = () => {
    if (currentView === 'day') {
      return formatSelectedDay(selectedDayStr);
    } else if (currentView === 'year') {
      return `${currentYear}`;
    } else {
      return `${monthNames[currentMonth]} ${currentYear}`;
    }
  };

  const hoursOfDay = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
    '06:00 PM', '07:00 PM', '08:00 PM'
  ];

  const getBookingForHour = (hourStr: string) => {
    return bookings.filter(b => b.date === selectedDayStr && b.startTime === hourStr);
  };

  // Check overlap when addDate changes
  const checkConflict = (dateStr: string) => {
    const existing = bookings.find(b => b.date === dateStr && b.status === 'Confirmed');
    if (existing) {
      setConflictWarning(`⚠️ Scheduling Conflict: ${existing.clientName} is already confirmed for a ${existing.shootType} shoot on ${existing.date} (${existing.startTime} - ${existing.endTime})!`);
    } else {
      setConflictWarning(null);
    }
  };

  const openScheduleModal = (dateStr?: string) => {
    const targetDate = dateStr || `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-15`;
    setAddClientName('');
    setAddClientEmail('');
    setAddLocation('');
    setAddPackage('Standard');
    setAddDate(targetDate);
    setFormError(null);
    setFieldErrors({});
    checkConflict(targetDate);
    setIsAddModalOpen(true);
  };

  const handleDateDoubleClick = (dateStr: string) => {
    openScheduleModal(dateStr);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const errors: { clientName?: boolean; clientEmail?: boolean; date?: boolean; location?: boolean } = {};

    if (!addClientName.trim()) {
      errors.clientName = true;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!addClientEmail.trim() || !emailRegex.test(addClientEmail.trim())) {
      errors.clientEmail = true;
    }

    if (!addDate.trim()) {
      errors.date = true;
    }

    if (!addLocation.trim()) {
      errors.location = true;
    }

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      if (errors.clientName) {
        setFormError('Please enter the client name.');
      } else if (errors.clientEmail) {
        setFormError('Please enter a valid client email address (e.g. client@example.com).');
      } else if (errors.date) {
        setFormError('Please select a shoot date.');
      } else if (errors.location) {
        setFormError('Please enter the shoot location.');
      } else {
        setFormError('Please fill in all required fields properly.');
      }
      return;
    }

    createBooking({
      clientName: addClientName.trim(),
      clientEmail: addClientEmail.trim(),
      shootType: addType,
      date: addDate,
      startTime: '09:00 AM',
      endTime: '01:00 PM',
      location: addLocation.trim(),
      packageType: addPackage,
      amountSGD: addPackage === 'Premium' ? 3800 : addPackage === 'Standard' ? 1800 : 850,
      status: 'Confirmed',
      pipelineStage: 'Booked'
    });
    
    // Reset state & close
    setAddClientName('');
    setAddClientEmail('');
    setAddLocation('');
    setAddPackage('Standard');
    setFormError(null);
    setFieldErrors({});
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Shoot Calendar</h1>
          <p className="text-xs text-slate-500 font-medium animate-fade-in">
            {currentView === 'month' && (
              <>Visual calendar of booked, pending, and completed shoots. <span className="text-[#16B296] font-bold">Tip: Double-click any date to quick-schedule.</span></>
            )}
            {currentView === 'day' && (
              <>Detailed view of scheduled shoots and hours for a selected day. <span className="text-[#16B296] font-bold">Tip: Double-click an empty slot to schedule.</span></>
            )}
            {currentView === 'year' && (
              <>Yearly business summary and schedule counts at a glance. <span className="text-[#16B296] font-bold">Tip: Click any month card to view detail.</span></>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* View Toggle Switch */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-2xs">
            <button
              onClick={() => setCurrentView('day')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentView === 'day'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Day
            </button>
            <button
              onClick={() => setCurrentView('month')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentView === 'month'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setCurrentView('year')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentView === 'year'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Year
            </button>
          </div>

          {/* Date Navigator */}
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200/90 shadow-2xs">
            <button onClick={handlePrev} className="p-1 rounded-lg hover:bg-slate-100 text-slate-600">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-extrabold text-xs text-slate-800 min-w-[130px] text-center select-none">
              {getNavLabel()}
            </span>
            <button onClick={handleNext} className="p-1 rounded-lg hover:bg-slate-100 text-slate-600">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => openScheduleModal(currentView === 'day' ? selectedDayStr : undefined)}
            className="px-4 py-2 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Schedule Shoot
          </button>
        </div>
      </div>

      {/* Legend & Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="w-3 h-3 rounded-full bg-[#16B296]" />
            <span>Confirmed Shoot</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium">
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span>Pending Request</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium">
            <span className="w-3 h-3 rounded-full bg-slate-400" />
            <span>Completed</span>
          </div>
        </div>

        <span className="text-slate-400 font-medium">
          {currentView === 'day' ? (
            <>Total Shoots Today: {bookings.filter(b => b.date === selectedDayStr).length}</>
          ) : currentView === 'year' ? (
            <>Total Shoots in {currentYear}: {
              bookings.filter(b => {
                const bDate = new Date(b.date);
                return bDate.getFullYear() === currentYear;
              }).length
            }</>
          ) : (
            <>Total Shoots in {monthNames[currentMonth]}: {
              bookings.filter(b => {
                const bDate = new Date(b.date);
                return bDate.getMonth() === currentMonth && bDate.getFullYear() === currentYear;
              }).length
            }</>
          )}
        </span>
      </div>

      {/* Day View Timeline */}
      {currentView === 'day' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
          {/* Day view stats & summary */}
          <div className="space-y-4 lg:col-span-1">
            <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200/80 space-y-4">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Day's Overview</h3>
                <p className="text-[11px] text-slate-500 font-medium">{formatSelectedDay(selectedDayStr)}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Confirmed</span>
                  <p className="text-xl font-extrabold text-[#16B296] mt-0.5">
                    {bookings.filter(b => b.date === selectedDayStr && b.status === 'Confirmed').length}
                  </p>
                </div>
                <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Pending</span>
                  <p className="text-xl font-extrabold text-amber-500 mt-0.5">
                    {bookings.filter(b => b.date === selectedDayStr && b.status === 'Pending').length}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3.5 space-y-2">
                <h4 className="font-bold text-xs text-slate-700">Agenda List</h4>
                {bookings.filter(b => b.date === selectedDayStr).length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No shoots scheduled for this day.</p>
                ) : (
                  <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                    {bookings.filter(b => b.date === selectedDayStr).map(b => (
                      <div
                        key={b.id}
                        onClick={() => setSelectedEvent(b)}
                        className="p-3 rounded-xl bg-white border border-slate-200 hover:border-[#16B296] transition-colors cursor-pointer flex flex-col gap-1 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-900 truncate">{b.clientName}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
                            b.status === 'Confirmed'
                              ? 'bg-emerald-50 text-[#118C76]'
                              : b.status === 'Pending'
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-slate-50 text-slate-600'
                          }`}>
                            {b.status}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#16B296]" />
                          <span>{b.startTime} - {b.endTime}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span className="truncate">{b.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100/80 text-[11px] text-emerald-800 leading-relaxed font-semibold">
                💡 Double-click on any empty hour row on the right to quickly schedule a shoot at that time.
              </div>
            </div>
          </div>

          {/* Timeline View */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase tracking-wider">
              Hourly Schedule
            </div>
            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
              {hoursOfDay.map(hour => {
                const hourBookings = getBookingForHour(hour);
                return (
                  <div
                    key={hour}
                    onDoubleClick={() => handleDateDoubleClick(selectedDayStr)}
                    className="group flex items-start gap-4 p-4 min-h-[80px] hover:bg-slate-50/50 transition-colors cursor-pointer"
                    title="Double-click to schedule a shoot on this day"
                  >
                    <div className="w-20 font-extrabold text-xs text-slate-400 mt-1 select-none">
                      {hour}
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      {hourBookings.length > 0 ? (
                        hourBookings.map(b => (
                          <div
                            key={b.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(b);
                            }}
                            className={`p-3 rounded-2xl text-xs shadow-3xs cursor-pointer hover:scale-[1.01] transition-all border ${
                              b.status === 'Confirmed'
                                ? 'bg-[#16B296] border-emerald-300 text-white'
                                : b.status === 'Pending'
                                ? 'bg-amber-50/80 border-amber-200 text-amber-900'
                                : 'bg-slate-50 border-slate-200 text-slate-800'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="font-extrabold text-sm">{b.clientName}</span>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                b.status === 'Confirmed' ? 'bg-emerald-200/60 text-[#118C76]' : 'bg-amber-200/60 text-amber-900'
                              }`}>
                                {b.shootType}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold mt-1.5 opacity-90">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{b.startTime} - {b.endTime}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" />
                                <span>{b.location}</span>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="h-full flex items-center text-slate-300 group-hover:text-[#16B296] text-xs font-bold transition-colors py-2 select-none">
                          <Plus className="w-4 h-4 mr-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity">Double-click to schedule shoot</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Month View (Standard Grid) */}
      {currentView === 'month' && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden animate-in fade-in duration-200">
          
          {/* Day Headers */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center text-xs font-bold text-slate-500 py-3">
            <div>SUN</div>
            <div>MON</div>
            <div>TUE</div>
            <div>WED</div>
            <div>THU</div>
            <div>FRI</div>
            <div>SAT</div>
          </div>

          {/* Days Matrix */}
          <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-slate-100 min-h-[500px]">
            
            {/* Blank offset days */}
            {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
              <div key={`blank-${idx}`} className="bg-slate-50/40 p-2 min-h-[90px]" />
            ))}

            {/* Actual Month Days */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
              
              const dayBookings = bookings.filter(b => b.date === dateString);
              const isToday = dayNum === 10 && currentMonth === 7 && currentYear === 2026;

              return (
                <div
                  key={dateString}
                  onDoubleClick={() => handleDateDoubleClick(dateString)}
                  onClick={() => setSelectedDayStr(dateString)}
                  title="Double-click to schedule a shoot on this date"
                  className={`p-2 min-h-[100px] transition-colors hover:bg-slate-50/80 cursor-pointer select-none ${
                    isToday ? 'bg-emerald-50/20' : ''
                  } ${selectedDayStr === dateString ? 'ring-2 ring-emerald-500/20 bg-emerald-50/5' : ''}`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                      isToday ? 'bg-[#16B296] text-white' : 'text-slate-700'
                    }`}>
                      {dayNum}
                    </span>
                    {dayBookings.length > 1 && (
                      <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded-full border border-rose-200">
                        {dayBookings.length} Shoots
                      </span>
                    )}
                  </div>

                  {/* Events list in day cell */}
                  <div className="space-y-1">
                    {dayBookings.map(b => (
                      <div
                        key={b.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEvent(b);
                        }}
                        className={`p-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-transform hover:scale-102 shadow-2xs truncate ${
                          b.status === 'Confirmed'
                            ? 'bg-[#16B296] text-white'
                            : b.status === 'Pending'
                            ? 'bg-amber-100 text-amber-900 border border-amber-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="font-extrabold truncate">{b.clientName}</div>
                        <div className="text-[9px] font-medium opacity-90 truncate">{b.shootType} • {b.startTime}</div>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })}

          </div>

        </div>
      )}

      {/* Year View (Yearly Summary) */}
      {currentView === 'year' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-200">
          {monthNames.map((monthName, idx) => {
            const totalDays = new Date(currentYear, idx + 1, 0).getDate();
            const firstDay = new Date(currentYear, idx, 1).getDay();
            const isCurrentMonth = idx === 7 && currentYear === 2026; // August 2026

            const monthBookings = bookings.filter(b => {
              const bDate = new Date(b.date);
              return bDate.getMonth() === idx && bDate.getFullYear() === currentYear;
            });

            const confirmedCount = monthBookings.filter(b => b.status === 'Confirmed').length;
            const pendingCount = monthBookings.filter(b => b.status === 'Pending').length;
            const completedCount = monthBookings.filter(b => b.status === 'Completed').length;
            
            const totalRevenue = monthBookings
              .filter(b => b.status === 'Confirmed' || b.status === 'Completed')
              .reduce((sum, b) => sum + (b.amountSGD || 0), 0);

            return (
              <div
                key={monthName}
                className={`bg-white p-5 rounded-3xl border flex flex-col justify-between transition-all duration-200 shadow-2xs hover:shadow-md ${
                  isCurrentMonth
                    ? 'border-[#16B296] ring-1 ring-[#16B296]/20 bg-emerald-50/5'
                    : 'border-slate-200/90 hover:border-slate-300'
                }`}
              >
                <div>
                  {/* Month Card Header */}
                  <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                    <button
                      onClick={() => {
                        setCurrentMonth(idx);
                        setCurrentView('month');
                      }}
                      className="font-extrabold text-sm text-slate-800 hover:text-[#118C76] text-left transition-colors flex items-center gap-1.5"
                    >
                      <span>{monthName}</span>
                      <span className="text-[11px] text-slate-400 font-bold">({monthBookings.length})</span>
                    </button>
                    <button
                      onClick={() => {
                        setCurrentMonth(idx);
                        setCurrentView('month');
                      }}
                      className="text-xs text-[#16B296] font-bold hover:underline"
                    >
                      View →
                    </button>
                  </div>

                  {/* Weekday headers for mini calendar */}
                  <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-1">
                    <span>S</span>
                    <span>M</span>
                    <span>T</span>
                    <span>W</span>
                    <span>T</span>
                    <span>F</span>
                    <span>S</span>
                  </div>

                  {/* Day Grid */}
                  <div className="grid grid-cols-7 gap-y-1 gap-x-0.5 text-center text-[10px] font-bold">
                    {/* Padding offsets */}
                    {Array.from({ length: firstDay }).map((_, bIdx) => (
                      <div key={`blank-${bIdx}`} className="aspect-square" />
                    ))}

                    {/* Actual Days */}
                    {Array.from({ length: totalDays }).map((_, dIdx) => {
                      const dayNum = dIdx + 1;
                      const dateString = `${currentYear}-${String(idx + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                      const dayBookings = bookings.filter(b => b.date === dateString);
                      const hasShoots = dayBookings.length > 0;
                      
                      const isToday = dayNum === 10 && idx === 7 && currentYear === 2026;

                      return (
                        <div
                          key={dateString}
                          onClick={() => {
                            setSelectedDayStr(dateString);
                            setCurrentMonth(idx);
                            setCurrentView('day');
                          }}
                          className={`relative aspect-square flex flex-col items-center justify-center rounded-lg cursor-pointer transition-all hover:bg-slate-100/80 active:scale-95 ${
                            isToday
                              ? 'bg-[#16B296] text-white'
                              : hasShoots
                              ? 'bg-slate-50 text-slate-800'
                              : 'text-slate-500'
                          }`}
                          title={`${dayNum} ${monthName} (${dayBookings.length} Shoots)`}
                        >
                          <span className="text-[10px] select-none">{dayNum}</span>
                          
                          {/* Dot status list inside/at bottom of day cell */}
                          {hasShoots && (
                            <div className="absolute bottom-1 flex items-center justify-center gap-[2px]">
                              {dayBookings.slice(0, 3).map((b) => (
                                <span
                                  key={b.id}
                                  className={`w-[4px] h-[4px] rounded-full ${
                                    b.status === 'Confirmed'
                                      ? isToday ? 'bg-white' : 'bg-[#16B296]'
                                      : b.status === 'Pending'
                                      ? isToday ? 'bg-white' : 'bg-amber-500'
                                      : isToday ? 'bg-white' : 'bg-slate-400'
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Card Quick Revenue/Shoot Summary */}
                <div className="mt-4 pt-3 border-t border-slate-100/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">Revenue</span>
                    <span className="text-xs font-extrabold text-slate-700">{formatCurrency(totalRevenue)}</span>
                  </div>
                  <div className="text-right text-[10px] font-bold text-slate-500">
                    {confirmedCount > 0 && <span className="text-[#16B296] block">{confirmedCount} Confirm</span>}
                    {pendingCount > 0 && <span className="text-amber-500 block">{pendingCount} Pending</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#118C76]">{selectedEvent.shootType} Photography</span>
                <h3 className="font-extrabold text-slate-900 text-xl">{selectedEvent.clientName}</h3>
              </div>
              <button onClick={() => setSelectedEvent(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl">
                <CalendarIcon className="w-4 h-4 text-[#16B296]" />
                <span className="font-bold">{selectedEvent.date}</span>
                <span className="text-slate-400">({selectedEvent.startTime} - {selectedEvent.endTime})</span>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl">
                <MapPin className="w-4 h-4 text-[#16B296]" />
                <span className="font-medium">{selectedEvent.location}</span>
              </div>

              <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                <span className="text-[11px] font-bold text-emerald-900 block">Package & Status</span>
                <p className="text-xs text-emerald-800 mt-0.5">{selectedEvent.packageType} Package • Status: <strong>{selectedEvent.status}</strong></p>
              </div>

              {selectedEvent.notes && (
                <div>
                  <span className="font-bold block mb-1">Notes</span>
                  <p className="text-xs text-slate-500 italic bg-slate-50 p-2.5 rounded-xl">{selectedEvent.notes}</p>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button onClick={() => setSelectedEvent(null)} className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-xs text-slate-700">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Shoot Modal with Conflict Alert */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-lg">Schedule Shoot</h3>
              <button
                onClick={() => {
                  setFormError(null);
                  setFieldErrors({});
                  setIsAddModalOpen(false);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Error Alert Box */}
            {formError && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2.5 animate-in fade-in duration-200">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* Conflict Banner */}
            {conflictWarning && !formError && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="leading-relaxed font-semibold">
                  {conflictWarning}
                </div>
              </div>
            )}

            <form onSubmit={handleAddSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Client Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Marcus Jensen"
                  value={addClientName}
                  onChange={(e) => {
                    setAddClientName(e.target.value);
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
                  placeholder="e.g. marcus@example.com"
                  value={addClientEmail}
                  onChange={(e) => {
                    setAddClientEmail(e.target.value);
                    if (fieldErrors.clientEmail) setFieldErrors(prev => ({ ...prev, clientEmail: false }));
                  }}
                  className={`w-full p-2.5 border rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] transition-colors ${
                    fieldErrors.clientEmail ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Shoot Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={addDate}
                    onChange={(e) => {
                      setAddDate(e.target.value);
                      checkConflict(e.target.value);
                      if (fieldErrors.date) setFieldErrors(prev => ({ ...prev, date: false }));
                    }}
                    className={`w-full p-2.5 border rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] transition-colors ${
                      fieldErrors.date ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Type</label>
                  <select
                    value={addType}
                    onChange={(e) => setAddType(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Event">Event</option>
                    <option value="Product">Product</option>
                    <option value="Portrait">Portrait</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Location <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Raffles Place Tower 2"
                  value={addLocation}
                  onChange={(e) => {
                    setAddLocation(e.target.value);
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
                  value={addPackage}
                  onChange={(e) => setAddPackage(e.target.value as any)}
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
                    setFormError(null);
                    setFieldErrors({});
                    setIsAddModalOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-700 hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] transition-colors shadow-xs"
                >
                  Confirm Schedule
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
