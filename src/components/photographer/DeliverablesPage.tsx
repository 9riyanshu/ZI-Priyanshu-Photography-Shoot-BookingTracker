import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DeliverableStatus, DeliverableFile } from '../../types';
import {
  PackageCheck,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Eye,
  Clock,
  ArrowRight,
  FileCheck2,
  Upload,
  Trash2,
  FileText,
  Video,
  Image,
  Sparkles,
  CheckCircle
} from 'lucide-react';

export const DeliverablesPage: React.FC = () => {
  const { deliverables, createDeliverable, updateDeliverableStatus, bookings, deliverablesFilter: filter, setDeliverablesFilter: setFilter } = useApp();
  const [search, setSearch] = useState('');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [deliverableToConfirm, setDeliverableToConfirm] = useState<string | null>(null);

  // Staging Review and Final uploads
  const [reviewUploadDeliverableId, setReviewUploadDeliverableId] = useState<string | null>(null);
  const [finalUploadDeliverableId, setFinalUploadDeliverableId] = useState<string | null>(null);
  const [attachedReviewFiles, setAttachedReviewFiles] = useState<DeliverableFile[]>([]);
  const [attachedFinalFiles, setAttachedFinalFiles] = useState<DeliverableFile[]>([]);

  // Native device file upload handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, isFinal: boolean) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles: DeliverableFile[] = [];
    
    // For review uploads, check cumulative size < 1GB
    let currentReviewBytes = attachedReviewFiles.reduce((acc, f) => {
      if (f.rawBytes) return acc + f.rawBytes;
      if (f.size.includes('GB')) return acc + parseFloat(f.size) * 1024 * 1024 * 1024;
      if (f.size.includes('MB')) return acc + parseFloat(f.size) * 1024 * 1024;
      if (f.size.includes('KB')) return acc + parseFloat(f.size) * 1024;
      return acc;
    }, 0);

    const MAX_REVIEW_BYTES = 1024 * 1024 * 1024; // 1GB

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      if (!isFinal) {
        if (currentReviewBytes + file.size >= MAX_REVIEW_BYTES) {
          alert(`Adding file "${file.name}" (${(file.size / (1024 * 1024)).toFixed(1)} MB) exceeds the 1 GB total limit for review. Total review package size must be under 1 GB.`);
          continue;
        }
        currentReviewBytes += file.size;
      }
      
      const sizeStr = file.size >= 1024 * 1024 * 1024
        ? `${(file.size / (1024 * 1024 * 1024)).toFixed(2)} GB`
        : file.size >= 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
        : `${(file.size / 1024).toFixed(1)} KB`;
        
      let type: 'image' | 'video' | 'zip' | 'other' = 'other';
      if (file.type.startsWith('image/')) {
        type = 'image';
      } else if (file.type.startsWith('video/')) {
        type = 'video';
      } else if (file.name.endsWith('.zip') || file.name.endsWith('.rar') || file.name.endsWith('.tar') || file.name.endsWith('.gz') || file.type.includes('zip') || file.type.includes('compressed')) {
        type = 'zip';
      }
      
      const url = type === 'video' 
        ? 'https://assets.mixkit.co/videos/preview/mixkit-wedding-couple-walking-in-a-forest-34484-large.mp4' 
        : type === 'image'
        ? URL.createObjectURL(file)
        : '#';
      
      newFiles.push({
        name: file.name,
        size: sizeStr,
        type,
        url,
        rawBytes: file.size
      });
    }
    
    if (isFinal) {
      setAttachedFinalFiles(prev => [...prev, ...newFiles]);
    } else {
      setAttachedReviewFiles(prev => [...prev, ...newFiles]);
    }
    
    e.target.value = '';
  };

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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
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
                      : 'bg-slate-900 text-white shadow-2xs dark:bg-white dark:text-slate-900'
                    : isOverdueTab
                    ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                }`}
              >
                <span>{st}</span>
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
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-medium focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-[#16B296] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-2xs"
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
                const b = bookings.find(x => x.id === d.bookingId);
                const shootName = b ? `${b.shootType} Shoot Gallery` : d.name;
                return (
                  <tr key={d.id} className={`hover:bg-slate-50/70 transition-colors ${isOverdue ? 'bg-rose-50/30 dark:bg-rose-950/10' : ''}`}>
                    <td className="py-4 px-6">
                      <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                        {shootName}
                        {isOverdue && (
                          <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[10px] font-extrabold uppercase border border-rose-200 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 text-rose-600" /> Overdue
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{d.description}</div>
                      
                      {/* Attached Review files */}
                      {d.reviewFiles && d.reviewFiles.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5 items-center" id={`review-files-${d.id}`}>
                          <span className="text-[9px] uppercase font-bold tracking-wider text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-100">Review Files</span>
                          {d.reviewFiles.map((f, idx) => (
                            <div key={idx} className="flex items-center gap-1 bg-slate-50 border border-slate-100 rounded-lg px-2 py-0.5 text-[10px] text-slate-600" id={`rev-file-${d.id}-${idx}`}>
                              {f.type === 'video' ? <Video className="w-3 h-3 text-rose-500" /> : <Image className="w-3 h-3 text-sky-500" />}
                              <span className="max-w-[120px] truncate font-medium">{f.name}</span>
                              <span className="text-[8px] text-slate-400">({f.size})</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Attached Final assets */}
                      {d.finalFiles && d.finalFiles.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5 items-center" id={`final-files-${d.id}`}>
                          <span className="text-[9px] uppercase font-bold tracking-wider text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded-md border border-indigo-100">Final Assets</span>
                          {d.finalFiles.map((f, idx) => (
                            <div key={idx} className="flex items-center gap-1 bg-slate-50 border border-slate-100 rounded-lg px-2 py-0.5 text-[10px] text-slate-600" id={`fin-file-${d.id}-${idx}`}>
                              <FileText className="w-3 h-3 text-indigo-500" />
                              <span className="max-w-[120px] truncate font-medium">{f.name}</span>
                              <span className="text-[8px] text-slate-400">({f.size})</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {d.status === 'Changes Requested' && d.changeRequestNotes && (
                        <div className="mt-1.5 text-[11px] font-semibold text-rose-700 bg-rose-50/60 p-2 rounded-xl inline-block border border-rose-100">
                          💬 Client Revision Requested: "{d.changeRequestNotes}"
                        </div>
                      )}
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
                      <select
                        value={d.status}
                        onChange={(e) => {
                          const newStatus = e.target.value as any;
                          if (newStatus === 'Delivered') {
                            setFinalUploadDeliverableId(d.id);
                            setAttachedFinalFiles([]);
                          } else if (newStatus === 'Ready for Review') {
                            setReviewUploadDeliverableId(d.id);
                            setAttachedReviewFiles([]);
                          } else {
                            updateDeliverableStatus(d.id, newStatus);
                          }
                        }}
                        className={`px-2 py-1 rounded-xl text-[10px] font-bold uppercase border-0 focus:ring-2 focus:ring-[#16B296] cursor-pointer outline-hidden ${
                          d.status === 'Ready for Review' ? 'bg-amber-100 text-amber-800' :
                          d.status === 'Approved' ? 'bg-emerald-100 text-[#118C76]' :
                          d.status === 'Delivered' ? 'bg-indigo-100 text-indigo-800' :
                          d.status === 'Changes Requested' ? 'bg-rose-100 text-rose-800' :
                          'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <option value="Not Started" className="bg-white text-slate-700">Not Started</option>
                        <option value="In Progress" className="bg-white text-slate-700">In Progress</option>
                        <option value="Ready for Review" className="bg-white text-slate-700">Ready for Review</option>
                        <option value="Changes Requested" className="bg-white text-slate-700">Changes Requested</option>
                        <option value="Approved" className="bg-white text-slate-700">Approved</option>
                        <option value="Delivered" className="bg-white text-slate-700">Delivered</option>
                      </select>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      {d.status === 'In Progress' && (() => {
                        const bk = bookings.find(b => b.id === d.bookingId);
                        return bk ? bk.pipelineStage === 'Editing' : true;
                      })() && (
                        <button
                          onClick={() => {
                            setReviewUploadDeliverableId(d.id);
                            setAttachedReviewFiles([]);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76]"
                        >
                          Notify Client for Review
                        </button>
                      )}

                      {d.status === 'Changes Requested' && (
                        <button
                          onClick={() => {
                            setReviewUploadDeliverableId(d.id);
                            setAttachedReviewFiles([]);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#16B296] text-white font-bold text-xs hover:bg-[#118C76]"
                        >
                          Resubmit for Review
                        </button>
                      )}

                      {d.status === 'Approved' && (
                        <button
                          onClick={() => {
                            setFinalUploadDeliverableId(d.id);
                            setAttachedFinalFiles([]);
                          }}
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
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Ready for Review">Ready for Review</option>
                    <option value="Changes Requested">Changes Requested</option>
                    <option value="Approved">Approved</option>
                    <option value="Delivered">Delivered</option>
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

      {/* Modal for Uploading/Attaching Review Files */}
      {reviewUploadDeliverableId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200/95 space-y-4 text-xs animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                  <Upload className="w-5 h-5 text-amber-500" />
                  Attach Review Preview Assets
                </h3>
                <p className="text-[10px] text-slate-400 font-medium">Upload ZIP file, or multiple images and videos. Overall size must be under 1 GB.</p>
              </div>
              <button 
                onClick={() => {
                  setReviewUploadDeliverableId(null);
                  setAttachedReviewFiles([]);
                }} 
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Native device file upload section */}
            <div className="space-y-3">
              <label className="block font-bold text-slate-700">Upload Files from Device</label>
              <div className="relative border-2 border-dashed border-slate-200 hover:border-[#16B296] bg-slate-50 hover:bg-emerald-50/10 rounded-2xl p-5 text-center transition-all cursor-pointer group" id="review-upload-dropzone">
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*,.zip,.rar,.tar,.gz,application/zip,application/x-zip-compressed"
                  onChange={(e) => handleFileChange(e, false)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="space-y-2 pointer-events-none">
                  <div className="mx-auto w-10 h-10 rounded-full bg-slate-100 group-hover:bg-emerald-100 flex items-center justify-center text-slate-400 group-hover:text-[#16B296] transition-colors">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-extrabold text-slate-700 group-hover:text-[#16B296] transition-colors block">Click to upload from device</span>
                    <span className="text-[10px] text-slate-400 font-medium block mt-1">Supports ZIP archives, Images, and Video files</span>
                    <span className="text-[10px] text-amber-600 font-bold block mt-1.5 bg-amber-50 py-1 px-2.5 rounded-lg border border-amber-100/50 max-w-xs mx-auto">⚠️ Note: Overall total review package size must be less than 1 GB.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* List of staged review files */}
            <div className="space-y-2">
              <span className="font-bold text-[10px] text-slate-500 uppercase tracking-wider block">Staged review files ({attachedReviewFiles.length})</span>
              {attachedReviewFiles.length === 0 ? (
                <div className="p-4 border border-dashed border-slate-100 rounded-2xl text-center text-slate-400 font-medium">
                  No files selected yet. Click above to upload from your device.
                </div>
              ) : (
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {attachedReviewFiles.map((f, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-slate-50 border border-slate-100 rounded-xl">
                      <div className="flex items-center gap-2">
                        {f.type === 'video' ? <Video className="w-4 h-4 text-rose-500" /> : f.type === 'zip' ? <PackageCheck className="w-4 h-4 text-amber-500" /> : <Image className="w-4 h-4 text-sky-500" />}
                        <div>
                          <p className="font-bold text-slate-800 line-clamp-1">{f.name}</p>
                          <p className="text-[9px] text-slate-400 font-medium">{f.size} • {f.type.toUpperCase()}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAttachedReviewFiles(prev => prev.filter((_, idx) => idx !== i))}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Constraints Validation Message block */}
            {(() => {
              const totalBytes = attachedReviewFiles.reduce((acc, f) => {
                if (f.rawBytes) return acc + f.rawBytes;
                if (f.size.includes('GB')) return acc + parseFloat(f.size) * 1024 * 1024 * 1024;
                if (f.size.includes('MB')) return acc + parseFloat(f.size) * 1024 * 1024;
                if (f.size.includes('KB')) return acc + parseFloat(f.size) * 1024;
                return acc;
              }, 0);

              const formattedTotal = totalBytes >= 1024 * 1024 * 1024 
                ? `${(totalBytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
                : totalBytes >= 1024 * 1024
                ? `${(totalBytes / (1024 * 1024)).toFixed(1)} MB`
                : `${(totalBytes / 1024).toFixed(1)} KB`;

              const MAX_REVIEW_BYTES = 1024 * 1024 * 1024; // 1 GB
              const isOverLimit = totalBytes >= MAX_REVIEW_BYTES;

              let isValid = false;
              let msg = '';

              if (attachedReviewFiles.length === 0) {
                isValid = false;
                msg = 'Please attach a ZIP file or image/video files for client review.';
              } else if (isOverLimit) {
                isValid = false;
                msg = `⚠️ Overall Size Limit Exceeded: Total package size is ${formattedTotal}. Overall review package size must be under 1 GB.`;
              } else {
                isValid = true;
                msg = `✅ Valid: ${attachedReviewFiles.length} file(s) staged (${formattedTotal} total). Overall size is under 1 GB limit.`;
              }

              return (
                <>
                  <div className={`p-3 rounded-2xl border text-xs leading-relaxed font-semibold flex items-start gap-1.5 ${
                    isValid 
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-100' 
                      : isOverLimit
                      ? 'bg-rose-50 text-rose-800 border-rose-100 font-bold' 
                      : 'bg-slate-50 text-slate-500 border-slate-100'
                  }`}>
                    {isValid ? <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" /> : <AlertCircle className="w-4 h-4 shrink-0 text-amber-500" />}
                    <span>{msg}</span>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setReviewUploadDeliverableId(null);
                        setAttachedReviewFiles([]);
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-700 hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={!isValid}
                      onClick={() => {
                        updateDeliverableStatus(reviewUploadDeliverableId, 'Ready for Review', undefined, attachedReviewFiles);
                        setReviewUploadDeliverableId(null);
                        setAttachedReviewFiles([]);
                      }}
                      className="px-5 py-2 rounded-xl bg-amber-500 text-white font-extrabold hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
                    >
                      Submit for Client Review
                    </button>
                  </div>
                </>
              );
            })()}

          </div>
        </div>
      )}

      {/* Modal for Uploading/Attaching Final Delivery Assets */}
      {finalUploadDeliverableId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200/95 space-y-4 text-xs animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                  <PackageCheck className="w-5 h-5 text-indigo-600" />
                  Deliver Final High-Res Assets Bundle
                </h3>
                <p className="text-[10px] text-slate-400 font-medium">Deliver completed high-resolution assets. No size limit.</p>
              </div>
              <button 
                onClick={() => {
                  setFinalUploadDeliverableId(null);
                  setAttachedFinalFiles([]);
                }} 
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Native device file upload section */}
            <div className="space-y-3">
              <label className="block font-bold text-slate-700">Upload Final Files from Device</label>
              <div className="relative border-2 border-dashed border-slate-200 hover:border-indigo-500 bg-slate-50 hover:bg-indigo-50/10 rounded-2xl p-5 text-center transition-all cursor-pointer group" id="final-upload-dropzone">
                <input
                  type="file"
                  multiple
                  onChange={(e) => handleFileChange(e, true)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="space-y-2 pointer-events-none">
                  <div className="mx-auto w-10 h-10 rounded-full bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-colors">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-extrabold text-slate-700 group-hover:text-indigo-600 transition-colors block">Click to upload files from device</span>
                    <span className="text-[10px] text-slate-400 font-medium block mt-1">Supports High-Res Images, Video packages, ZIP archives</span>
                    <span className="text-[10px] text-indigo-600 font-bold block mt-1.5 bg-indigo-50 py-1 px-2.5 rounded-lg border border-indigo-100/50 max-w-xs mx-auto">✨ Note: No size limit for final delivery files.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* List of final files */}
            <div className="space-y-2">
              <span className="font-bold text-[10px] text-slate-500 uppercase tracking-wider block">Staged Final Files ({attachedFinalFiles.length})</span>
              {attachedFinalFiles.length === 0 ? (
                <div className="p-4 border border-dashed border-slate-100 rounded-2xl text-center text-slate-400 font-medium">
                  No files selected yet. Click above to upload from your device.
                </div>
              ) : (
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {attachedFinalFiles.map((f, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-slate-50 border border-slate-100 rounded-xl">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-500" />
                        <div>
                          <p className="font-bold text-slate-800 line-clamp-1">{f.name}</p>
                          <p className="text-[9px] text-slate-400 font-medium">{f.size} • {f.type.toUpperCase()}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAttachedFinalFiles(prev => prev.filter((_, idx) => idx !== i))}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {(() => {
              const totalBytes = attachedFinalFiles.reduce((acc, f) => {
                if (f.rawBytes) return acc + f.rawBytes;
                if (f.size.includes('GB')) return acc + parseFloat(f.size) * 1024 * 1024 * 1024;
                if (f.size.includes('MB')) return acc + parseFloat(f.size) * 1024 * 1024;
                if (f.size.includes('KB')) return acc + parseFloat(f.size) * 1024;
                return acc;
              }, 0);

              const formattedTotal = totalBytes >= 1024 * 1024 * 1024 
                ? `${(totalBytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
                : totalBytes >= 1024 * 1024
                ? `${(totalBytes / (1024 * 1024)).toFixed(1)} MB`
                : `${(totalBytes / 1024).toFixed(1)} KB`;

              return (
                <div className="p-3 rounded-2xl border bg-slate-50 text-slate-500 border-slate-100 text-xs leading-relaxed font-semibold flex items-start gap-1.5">
                  <CheckCircle className="w-4 h-4 shrink-0 text-[#16B296]" />
                  <span>{attachedFinalFiles.length > 0 ? `✅ Ready: Staged ${attachedFinalFiles.length} final file(s) (${formattedTotal}) for delivery.` : 'Deliver high-resolution downloads to complete client sign-off.'}</span>
                </div>
              );
            })()}

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setFinalUploadDeliverableId(null);
                  setAttachedFinalFiles([]);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-700 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={attachedFinalFiles.length === 0}
                onClick={() => {
                  updateDeliverableStatus(finalUploadDeliverableId, 'Delivered', undefined, undefined, attachedFinalFiles);
                  setFinalUploadDeliverableId(null);
                  setAttachedFinalFiles([]);
                }}
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-extrabold hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                Complete Final Delivery
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
