import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DeliverableStatus } from '../../types';
import {
  PackageCheck,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Eye,
  Clock,
  ArrowRight,
  FileCheck2
} from 'lucide-react';

export const DeliverablesPage: React.FC = () => {
  const { deliverables, createDeliverable, updateDeliverableStatus, bookings, deliverablesFilter: filter, setDeliverablesFilter: setFilter } = useApp();
  const [search, setSearch] = useState('');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  // New deliverable form state
  const [name, setName] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [shootDate, setShootDate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<DeliverableStatus>('Ready for Review');
  const [selectedBookingId, setSelectedBookingId] = useState('');

  const openNewModal = () => {
    setName('');
    setClientName('');
    setClientEmail('');
    setShootDate('');
    setDueDate('');
    setDescription('');
    setStatus('Ready for Review');
    setSelectedBookingId('');
    setIsNewModalOpen(true);
  };

  const filtered = deliverables.filter(d => {
    const isOverdue = d.status !== 'Approved' && d.status !== 'Delivered' && d.dueDate < '2026-08-11';
    if (filter === 'Overdue') {
      if (!isOverdue) return false;
    } else if (filter !== 'All' && d.status !== filter) {
      return false;
    }

    if (search) {
      const q = search.toLowerCase();
      return (
        d.name.toLowerCase().includes(q) ||
        d.clientName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createDeliverable({
      bookingId: selectedBookingId || 'bk-custom',
      name: name || 'New Photo Gallery',
      clientName,
      clientEmail,
      shootDate: shootDate || '2026-08-15',
      dueDate: dueDate || '2026-08-28',
      status,
      description,
      previewCount: 120
    });
    setIsNewModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Deliverables & Assets</h1>
          <p className="text-xs text-slate-500 font-medium">Manage client galleries, edits, videos, and sign-offs.</p>
        </div>

        <button
          onClick={openNewModal}
          className="px-4 py-2.5 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76] shadow-sm transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Deliverable
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', 'Overdue', 'In Progress', 'Ready for Review', 'Changes Requested', 'Approved', 'Delivered'] as const).map(st => {
            const isOverdueTab = st === 'Overdue';
            const overdueCount = deliverables.filter(d => d.status !== 'Approved' && d.status !== 'Delivered' && d.dueDate < '2026-08-11').length;
            return (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  filter === st
                    ? isOverdueTab
                      ? 'bg-rose-600 text-white shadow-2xs'
                      : 'bg-slate-900 text-white shadow-2xs'
                    : isOverdueTab
                    ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {st}
                {isOverdueTab && overdueCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-rose-500 text-white font-extrabold">
                    {overdueCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search deliverables..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-[#16B296]"
          />
        </div>

      </div>

      {/* Deliverables List Table */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-6">Deliverable Asset</th>
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">Due Date</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {filtered.map(d => {
                const isOverdue = d.status !== 'Approved' && d.status !== 'Delivered' && d.dueDate < '2026-08-11';
                return (
                  <tr key={d.id} className={`hover:bg-slate-50/70 transition-colors ${isOverdue ? 'bg-rose-50/30 dark:bg-rose-950/10' : ''}`}>
                    <td className="py-4 px-6">
                      <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                        {d.name}
                        {isOverdue && (
                          <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[10px] font-extrabold uppercase border border-rose-200 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 text-rose-600" /> Overdue
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{d.description}</div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-bold text-slate-900">{d.clientName}</div>
                      <div className="text-[10px] text-slate-400">{d.clientEmail}</div>
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-600">
                      <span className={isOverdue ? 'text-rose-600 font-extrabold' : ''}>
                        {d.dueDate}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        d.status === 'Ready for Review' ? 'bg-amber-100 text-amber-800' :
                        d.status === 'Approved' ? 'bg-emerald-100 text-[#118C76]' :
                        d.status === 'Delivered' ? 'bg-indigo-100 text-indigo-800' :
                        d.status === 'Changes Requested' ? 'bg-rose-100 text-rose-800' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {d.status}
                      </span>
                    </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    {d.status === 'In Progress' && (
                      <button
                        onClick={() => updateDeliverableStatus(d.id, 'Ready for Review')}
                        className="px-3 py-1.5 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76]"
                      >
                        Notify Client for Review
                      </button>
                    )}

                    {d.status === 'Approved' && (
                      <button
                        onClick={() => updateDeliverableStatus(d.id, 'Delivered')}
                        className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700"
                      >
                        Mark as Delivered
                      </button>
                    )}

                    {d.status === 'Ready for Review' && (
                      <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-lg">
                        Client Reviewing...
                      </span>
                    )}

                    {d.status === 'Delivered' && (
                      <span className="text-[11px] font-bold text-emerald-700 flex items-center justify-end gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Completed
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
          </table>
        </div>
      </div>

      {/* New Deliverable Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-lg">Create Deliverable Asset</h3>
              <button onClick={() => setIsNewModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Select Client Booking</label>
                <select
                  value={selectedBookingId}
                  onChange={(e) => {
                    const bId = e.target.value;
                    setSelectedBookingId(bId);
                    if (bId) {
                      const selectedB = bookings.find(b => b.id === bId);
                      if (selectedB) {
                        setClientName(selectedB.clientName);
                        setClientEmail(selectedB.clientEmail);
                        setShootDate(selectedB.date);
                        
                        // Automatically set a default due date 14 days after shootDate
                        const d = new Date(selectedB.date);
                        d.setDate(d.getDate() + 14);
                        const m = String(d.getMonth() + 1).padStart(2, '0');
                        const day = String(d.getDate()).padStart(2, '0');
                        setDueDate(`${d.getFullYear()}-${m}-${day}`);
                        setName(`${selectedB.shootType} Highlight Reel`);
                      }
                    } else {
                      setClientName('');
                      setClientEmail('');
                      setShootDate('');
                      setDueDate('');
                      setName('');
                    }
                  }}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                >
                  <option value="">-- Enter manually or select booking below --</option>
                  {bookings.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.clientName} ({b.shootType} Shoot, {b.date}) - {b.clientEmail}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Deliverable Title</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Wedding Ceremony Highlight Reel"
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Client Name</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Client's Full Name"
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Client Email</label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="client@example.com"
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Initial Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-200 dark:border-slate-700 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  >
                    <option value="In Progress">In Progress</option>
                    <option value="Ready for Review">Ready for Review</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what's included in this deliverable..."
                  rows={3}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-700 hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76]"
                >
                  Save Deliverable
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
