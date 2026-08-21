import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X, Calendar, PackageCheck, User, ArrowRight } from 'lucide-react';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const { role, userEmail, bookings, deliverables, clients, setPhotographerTab, setClientTab } = useApp();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  // Filter Bookings
  const filteredBookings = bookings.filter(b => {
    if (role === 'CLIENT' && b.clientEmail !== userEmail) return false;
    if (!q) return false;
    return (
      b.clientName.toLowerCase().includes(q) ||
      b.shootType.toLowerCase().includes(q) ||
      b.location.toLowerCase().includes(q) ||
      b.status.toLowerCase().includes(q)
    );
  });

  // Filter Deliverables
  const filteredDeliverables = deliverables.filter(d => {
    if (role === 'CLIENT' && d.clientEmail !== userEmail) return false;
    if (!q) return false;
    return (
      d.name.toLowerCase().includes(q) ||
      d.clientName.toLowerCase().includes(q) ||
      d.status.toLowerCase().includes(q)
    );
  });

  // Filter Clients (Photographer eyes only, and only clients with accepted/confirmed bookings)
  const acceptedBookings = bookings.filter(b => 
    b.status === 'Confirmed' || 
    b.status === 'Completed' || 
    (b.status !== 'Pending' && b.status !== 'Declined')
  );

  const filteredClients = role === 'PHOTOGRAPHER' && q ? clients.filter(c => {
    const isAccepted = acceptedBookings.some(b => 
      (b.clientId && b.clientId === c.userId) || 
      (b.clientEmail && b.clientEmail.toLowerCase() === c.email.toLowerCase()) ||
      (b.clientName.toLowerCase() === c.name.toLowerCase())
    );
    if (!isAccepted) return false;
    return (
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q)
    );
  }) : [];

  const handleSelectBooking = () => {
    onClose();
    if (role === 'PHOTOGRAPHER') setPhotographerTab('bookings');
    else setClientTab('my-bookings');
  };

  const handleSelectDeliverable = () => {
    onClose();
    if (role === 'PHOTOGRAPHER') setPhotographerTab('deliverables');
    else setClientTab('my-deliverables');
  };

  const handleSelectClient = () => {
    onClose();
    if (role === 'PHOTOGRAPHER') setPhotographerTab('clients');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={role === 'PHOTOGRAPHER' ? "Search bookings, deliverables, clients..." : "Search your bookings and deliverables..."}
            className="w-full bg-transparent text-slate-900 font-medium placeholder-slate-400 focus:outline-none text-base"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200/60"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {!q && (
            <div className="py-12 text-center text-slate-400 text-sm">
              Type keywords to search across active records.
            </div>
          )}

          {q && filteredBookings.length === 0 && filteredDeliverables.length === 0 && filteredClients.length === 0 && (
            <div className="py-12 text-center text-slate-500 text-sm">
              No results found for "<span className="font-semibold text-slate-800">{query}</span>"
            </div>
          )}

          {/* Bookings Section */}
          {filteredBookings.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#16B296]" />
                Bookings ({filteredBookings.length})
              </h4>
              <div className="space-y-1">
                {filteredBookings.map(b => (
                  <div
                    key={b.id}
                    onClick={handleSelectBooking}
                    className="p-3 rounded-xl hover:bg-emerald-50/60 transition-colors cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">{b.clientName} - {b.shootType}</div>
                      <div className="text-xs text-slate-500">{b.date} • {b.location}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        b.status === 'Confirmed' ? 'bg-emerald-100 text-[#118C76]' :
                        b.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {b.status}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#16B296] transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Deliverables Section */}
          {filteredDeliverables.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center gap-1.5">
                <PackageCheck className="w-3.5 h-3.5 text-[#16B296]" />
                Deliverables ({filteredDeliverables.length})
              </h4>
              <div className="space-y-1">
                {filteredDeliverables.map(d => (
                  <div
                    key={d.id}
                    onClick={handleSelectDeliverable}
                    className="p-3 rounded-xl hover:bg-emerald-50/60 transition-colors cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">{d.name}</div>
                      <div className="text-xs text-slate-500">Client: {d.clientName} • Due: {d.dueDate}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {d.status}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#16B296] transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clients Section (Photographer only) */}
          {filteredClients.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#16B296]" />
                Clients ({filteredClients.length})
              </h4>
              <div className="space-y-1">
                {filteredClients.map(c => (
                  <div
                    key={c.id}
                    onClick={handleSelectClient}
                    className="p-3 rounded-xl hover:bg-emerald-50/60 transition-colors cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">{c.name}</div>
                      <div className="text-xs text-slate-500">{c.email} • {c.phone}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#16B296] transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
