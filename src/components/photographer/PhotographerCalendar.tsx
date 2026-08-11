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
  Plus
} from 'lucide-react';

export const PhotographerCalendar: React.FC = () => {
  const { bookings, createBooking } = useApp();
  const [currentMonth, setCurrentMonth] = useState(7); // 0-indexed: 7 = August 2026
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedEvent, setSelectedEvent] = useState<Booking | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Event State
  const [addClientName, setAddClientName] = useState('Marcus Jensen');
  const [addClientEmail, setAddClientEmail] = useState('marcus@example.com');
  const [addType, setAddType] = useState<'Wedding' | 'Event' | 'Corporate' | 'Product' | 'Portrait' | 'Other'>('Corporate');
  const [addDate, setAddDate] = useState('2026-08-15'); // Intentional overlap to test conflict detection!
  const [addLocation, setAddLocation] = useState('Raffles Place Tower 2');
  const [conflictWarning, setConflictWarning] = useState<string | null>(null);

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

  // Check overlap when addDate changes
  const checkConflict = (dateStr: string) => {
    const existing = bookings.find(b => b.date === dateStr && b.status === 'Confirmed');
    if (existing) {
      setConflictWarning(`⚠️ Scheduling Conflict: ${existing.clientName} is already confirmed for a ${existing.shootType} shoot on ${existing.date} (${existing.startTime} - ${existing.endTime})!`);
    } else {
      setConflictWarning(null);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking({
      clientName: addClientName,
      clientEmail: addClientEmail,
      shootType: addType,
      date: addDate,
      startTime: '09:00 AM',
      endTime: '01:00 PM',
      location: addLocation,
      packageType: 'Standard',
      amountSGD: 1800
    });
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Shoot Calendar</h1>
          <p className="text-xs text-slate-500 font-medium">Visual calendar of booked, pending, and completed shoots.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200/90 shadow-2xs">
            <button onClick={handlePrevMonth} className="p-1 rounded-lg hover:bg-slate-100 text-slate-600">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-extrabold text-xs text-slate-800 min-w-[120px] text-center">
              {monthNames[currentMonth]} {currentYear}
            </span>
            <button onClick={handleNextMonth} className="p-1 rounded-lg hover:bg-slate-100 text-slate-600">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => {
              checkConflict(addDate);
              setIsAddModalOpen(true);
            }}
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
          Total Shoots in {monthNames[currentMonth]}: {
            bookings.filter(b => {
              const bDate = new Date(b.date);
              return bDate.getMonth() === currentMonth && bDate.getFullYear() === currentYear;
            }).length
          }
        </span>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden">
        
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
                className={`p-2 min-h-[100px] transition-colors hover:bg-slate-50/60 ${
                  isToday ? 'bg-emerald-50/20' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                    isToday ? 'bg-[#16B296] text-white' : 'text-slate-700'
                  }`}>
                    {dayNum}
                  </span>
                  {dayBookings.length > 1 && (
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded-full border border-rose-200">
                      2 Shoots
                    </span>
                  )}
                </div>

                {/* Events list in day cell */}
                <div className="space-y-1">
                  {dayBookings.map(b => (
                    <div
                      key={b.id}
                      onClick={() => setSelectedEvent(b)}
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
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">✕</button>
            </div>

            {/* Conflict Banner */}
            {conflictWarning && (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="leading-relaxed font-semibold">
                  {conflictWarning}
                </div>
              </div>
            )}

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Client Name</label>
                <input
                  type="text"
                  value={addClientName}
                  onChange={(e) => setAddClientName(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Shoot Date</label>
                  <input
                    type="date"
                    value={addDate}
                    onChange={(e) => {
                      setAddDate(e.target.value);
                      checkConflict(e.target.value);
                    }}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Type</label>
                  <select
                    value={addType}
                    onChange={(e) => setAddType(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Event">Event</option>
                    <option value="Product">Product</option>
                    <option value="Portrait">Portrait</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={addLocation}
                  onChange={(e) => setAddLocation(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium"
                  required
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76]"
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
