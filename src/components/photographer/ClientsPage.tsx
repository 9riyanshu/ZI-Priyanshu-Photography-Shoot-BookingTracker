import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ClientProfile } from '../../types';
import {
  Users,
  Search,
  Plus,
  Phone,
  Mail,
  FileText,
  X,
  Lock,
  Save,
  CheckCircle2,
  Calendar,
  User
} from 'lucide-react';

export const ClientsPage: React.FC = () => {
  const { clients, updateClientNotes, bookings, setPhotographerTab } = useApp();
  const [search, setSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<ClientProfile | null>(null);
  const [notesInput, setNotesInput] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  // Derive ONLY clients who have confirmed / accepted bookings with the photographer
  const acceptedBookings = bookings.filter(b => 
    b.status === 'Confirmed' || 
    b.status === 'Completed' || 
    (b.status !== 'Pending' && b.status !== 'Declined')
  );

  // Group into unique client records with real-time project statistics
  const acceptedClientsMap = new Map<string, {
    client: ClientProfile;
    totalProjects: number;
    activeProjects: number;
    completedProjects: number;
    lastActivity: string;
  }>();

  acceptedBookings.forEach(b => {
    const emailKey = (b.clientEmail || '').trim().toLowerCase();
    const idKey = b.clientId || emailKey;
    const matchKey = idKey || emailKey || b.clientName.toLowerCase();

    // Match with existing client profile if exists
    const existingProfile = clients.find(c => 
      (b.clientId && c.userId === b.clientId) || 
      (c.email && c.email.toLowerCase() === emailKey) ||
      (c.name.toLowerCase() === b.clientName.toLowerCase())
    );

    const clientProfile: ClientProfile = existingProfile ? { ...existingProfile } : {
      id: b.clientId || `client-${b.id}`,
      userId: b.clientId || '',
      name: b.clientName || 'Client',
      email: b.clientEmail || '',
      phone: (b as any).clientPhone || '+1 (555) 000-0000',
      avatarUrl: existingProfile?.avatarUrl || '',
      totalProjects: 0,
      activeProjects: 0,
      completedProjects: 0,
      lastActivity: b.date || 'Recent',
      internalNotes: existingProfile?.internalNotes || ''
    };

    const isActive = b.pipelineStage !== 'Delivered' && b.status !== 'Completed';
    const isCompleted = b.pipelineStage === 'Delivered' || b.status === 'Completed';

    if (!acceptedClientsMap.has(matchKey)) {
      acceptedClientsMap.set(matchKey, {
        client: clientProfile,
        totalProjects: 1,
        activeProjects: isActive ? 1 : 0,
        completedProjects: isCompleted ? 1 : 0,
        lastActivity: b.date || clientProfile.lastActivity
      });
    } else {
      const entry = acceptedClientsMap.get(matchKey)!;
      entry.totalProjects += 1;
      if (isActive) entry.activeProjects += 1;
      if (isCompleted) entry.completedProjects += 1;
      if (b.date) entry.lastActivity = b.date;
    }
  });

  const acceptedClients: ClientProfile[] = Array.from(acceptedClientsMap.values()).map(entry => ({
    ...entry.client,
    totalProjects: entry.totalProjects,
    activeProjects: entry.activeProjects,
    completedProjects: entry.completedProjects,
    lastActivity: entry.lastActivity
  }));

  const filtered = acceptedClients.filter(c => {
    if (!search) return true;
    const q = search.toLowerCase();
    return c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.includes(q);
  });

  const handleOpenClientDrawer = (client: ClientProfile) => {
    setSelectedClient(client);
    setNotesInput(client.internalNotes);
    setIsSaved(false);
  };

  const handleSaveNotes = () => {
    if (selectedClient) {
      updateClientNotes(selectedClient.id, notesInput);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Client Directory</h1>
          <p className="text-xs text-slate-500 font-medium">Manage photography clients, project histories, and private internal notes.</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-600 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-2xs">
            Total Clients: {acceptedClients.length}
          </span>
        </div>
      </div>

      {/* Search Bar */}
      {acceptedClients.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clients by name, email, or phone..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-medium focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-[#16B296] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-2xs"
            />
          </div>
        </div>
      )}

      {/* Empty State */}
      {acceptedClients.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border-2 border-dashed border-slate-200 text-center space-y-4 max-w-lg mx-auto my-8 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-[#16B296] flex items-center justify-center mx-auto border border-emerald-100">
            <Users className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-900">No Accepted Clients Yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Clients are automatically added to your directory once you accept their booking request or create a confirmed booking for them.
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => setPhotographerTab('bookings')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] shadow-sm transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              View Booking Requests
            </button>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-2">
          <p className="text-xs font-bold text-slate-700">No clients matching "{search}"</p>
          <button
            onClick={() => setSearch('')}
            className="text-xs font-bold text-[#16B296] hover:underline"
          >
            Clear Search
          </button>
        </div>
      ) : (
        /* Clients Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(client => (
            <div
              key={client.id}
              onClick={() => handleOpenClientDrawer(client)}
              className="bg-white rounded-3xl p-6 border-2 border-slate-200/90 shadow-2xs hover:border-[#16B296] transition-all cursor-pointer space-y-4 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                {client.avatarUrl ? (
                  <img
                    src={client.avatarUrl}
                    alt={client.name}
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-emerald-500/30"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 border-2 border-emerald-500/30 flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-slate-400" />
                  </div>
                )}
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{client.name}</h3>
                  <p className="text-xs text-slate-400 font-medium">{client.email}</p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#16B296]" />
                  <span>{client.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#16B296]" />
                  <span>Last active: {client.lastActivity}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-[11px] pt-2 border-t border-slate-100">
                <div className="bg-emerald-50 p-2 rounded-xl border border-emerald-100">
                  <span className="font-extrabold text-[#118C76] text-sm block">{client.totalProjects}</span>
                  <span className="text-slate-500 text-[10px]">Projects</span>
                </div>
                <div className="bg-amber-50 p-2 rounded-xl border border-amber-100">
                  <span className="font-extrabold text-amber-800 text-sm block">{client.activeProjects}</span>
                  <span className="text-slate-500 text-[10px]">Active</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <span className="font-extrabold text-slate-800 text-sm block">{client.completedProjects}</span>
                  <span className="text-slate-500 text-[10px]">Completed</span>
                </div>
              </div>

              <div className="text-[11px] text-[#16B296] font-bold text-center pt-1 hover:underline">
                View Profile & Internal Notes →
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Client Profile Slide-over Drawer */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs" onClick={() => setSelectedClient(null)} />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200">
              
              {/* Drawer Header */}
              <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {selectedClient.avatarUrl ? (
                    <img
                      src={selectedClient.avatarUrl}
                      alt={selectedClient.name}
                      className="w-10 h-10 rounded-xl object-cover ring-2 ring-emerald-500"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-xl bg-slate-200 border-2 border-emerald-500 flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-slate-500" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{selectedClient.name}</h3>
                    <p className="text-xs text-slate-500">{selectedClient.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedClient(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Contact details */}
                <div className="space-y-2 text-xs">
                  <span className="font-bold text-slate-400 uppercase tracking-wider block">Contact Details</span>
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Phone:</span>
                      <span className="font-bold text-slate-900">{selectedClient.phone}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Email:</span>
                      <span className="font-bold text-slate-900">{selectedClient.email}</span>
                    </div>
                  </div>
                </div>

                {/* Booking history for this client */}
                <div className="space-y-2 text-xs">
                  <span className="font-bold text-slate-400 uppercase tracking-wider block">Booking History</span>
                  <div className="space-y-2">
                    {bookings.filter(b => b.clientName === selectedClient.name).map(b => (
                      <div key={b.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="font-bold text-slate-900 block">{b.shootType} Photography</span>
                          <span className="text-slate-400 text-[11px]">{b.date} • {b.location}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-[#118C76]">
                          {b.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internal Notes Editor (Photographer eyes only!) */}
                <div className="space-y-2 text-xs pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-rose-500" />
                      Internal Photographer Notes
                    </span>
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                      Private • Client Cannot See
                    </span>
                  </div>

                  <textarea
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                    rows={5}
                    placeholder="Add private notes about client preferences, special editing instructions, invoice preferences..."
                    className="w-full p-3 bg-amber-50/50 border border-amber-200/90 rounded-2xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                  />

                  <div className="flex items-center justify-between pt-2">
                    {isSaved ? (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        Notes saved!
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400 italic">Auto-saved to client profile</span>
                    )}

                    <button
                      onClick={handleSaveNotes}
                      className="px-4 py-2 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5" />
                      Save Notes
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
