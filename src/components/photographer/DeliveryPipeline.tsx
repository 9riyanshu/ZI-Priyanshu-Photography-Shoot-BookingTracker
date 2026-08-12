import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PipelineStage, DeliverableFile } from '../../types';
import {
  Kanban,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  PackageCheck,
  Calendar,
  Upload,
  Plus,
  Trash2,
  FileText,
  Video,
  Image,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

export const DeliveryPipeline: React.FC = () => {
  const { bookings, deliverables, updateBookingWorkflow, confirmBooking, createDeliverable, updateDeliverableStatus, setPhotographerTab } = useApp();
  
  // Modals for pipeline stage attachments
  const [reviewUploadBookingId, setReviewUploadBookingId] = useState<string | null>(null);
  const [finalUploadBookingId, setFinalUploadBookingId] = useState<string | null>(null);
  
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

  const stages: { stage: PipelineStage; label: string; progress: number; color: string }[] = [
    { stage: 'Booked', label: 'Booked', progress: 15, color: 'border-slate-300 bg-slate-50' },
    { stage: 'Shoot Completed', label: 'Shoot Completed', progress: 35, color: 'border-blue-300 bg-blue-50/50' },
    { stage: 'Editing', label: 'Editing Pass', progress: 55, color: 'border-purple-300 bg-purple-50/50' },
    { stage: 'Ready for Review', label: 'Ready for Review', progress: 75, color: 'border-amber-300 bg-amber-50/50' },
    { stage: 'Approved', label: 'Client Approved', progress: 90, color: 'border-emerald-300 bg-emerald-50/50' },
    { stage: 'Delivered', label: 'Final Delivery', progress: 100, color: 'border-emerald-500 bg-emerald-100/60' }
  ];

  const getNextStage = (current: PipelineStage): PipelineStage | null => {
    if (current === 'Booked') return 'Shoot Completed';
    if (current === 'Shoot Completed') return 'Editing';
    if (current === 'Editing') return 'Ready for Review';
    if (current === 'Ready for Review') return 'Approved';
    if (current === 'Approved') return 'Delivered';
    return null;
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Delivery Pipeline</h1>
          <p className="text-xs text-slate-500 font-medium">Track photography shoots from initial booking through editing and final client delivery.</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-2xs">
          <Kanban className="w-4 h-4 text-[#16B296]" />
          <span>Active Pipeline: {bookings.filter(b => b.status === 'Confirmed').length} Shoots</span>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {stages.map(col => {
          const columnBookings = bookings.filter(b => b.status === 'Confirmed' && b.pipelineStage === col.stage);

          return (
            <div
              key={col.stage}
              className={`rounded-3xl p-3 border ${col.color} flex flex-col justify-between min-h-[520px] space-y-3`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between px-1 pt-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-xs text-slate-900">{col.label}</h3>
                  <span className="w-5 h-5 rounded-full bg-white text-slate-700 font-bold text-[10px] flex items-center justify-center border border-slate-200">
                    {columnBookings.length}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-slate-400">{col.progress}%</span>
              </div>

              {/* Cards List */}
              <div className="flex-1 space-y-3 overflow-y-auto pr-0.5">
                {columnBookings.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 text-[11px] font-medium border-2 border-dashed border-slate-200 rounded-2xl">
                    No active items
                  </div>
                ) : (
                  columnBookings.map(item => {
                    const nextStage = getNextStage(item.pipelineStage);
                    const matchingDeliv = deliverables.filter(d => d.bookingId === item.id);

                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl p-4 shadow-2xs border border-slate-200/90 hover:shadow-md transition-all space-y-3"
                      >
                        <div>
                          <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase mb-1">
                            <span>{item.shootType}</span>
                            <span className="text-[#118C76]">{item.packageType}</span>
                          </div>
                          <h4 className="font-extrabold text-slate-900 text-sm">{item.clientName}</h4>
                          <p className="text-xs text-slate-500 truncate mt-0.5">{item.location}</p>
                        </div>

                        <div className="flex items-center gap-1.5 text-[11px] text-slate-600 bg-slate-50 p-2 rounded-xl">
                          <Calendar className="w-3.5 h-3.5 text-[#16B296]" />
                          <span>{item.date}</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                            <span>Progress</span>
                            <span>{col.progress}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#16B296] transition-all duration-300"
                              style={{ width: `${col.progress}%` }}
                            />
                          </div>
                        </div>

                        {/* Matching Deliverable Badge */}
                        {matchingDeliv.length > 0 && (
                          <div className="pt-1 text-[10px] font-bold text-slate-500 flex items-center justify-between">
                            <span className="flex items-center gap-1">
                              <PackageCheck className="w-3.5 h-3.5 text-[#16B296]" />
                              {matchingDeliv.length} Deliverables
                            </span>
                            <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                              {matchingDeliv[0].status}
                            </span>
                          </div>
                        )}

                        {/* Client Change Request Details */}
                        {matchingDeliv.some(d => d.status === 'Changes Requested' && d.changeRequestNotes) && (
                          <div className="bg-rose-50 text-rose-700 text-[10px] p-2.5 rounded-xl border border-rose-100 font-semibold space-y-1">
                            <span className="font-extrabold text-rose-800 uppercase text-[9px] block">⚠️ Client Requested Changes</span>
                            <p className="italic">
                              "{matchingDeliv.find(d => d.status === 'Changes Requested')?.changeRequestNotes}"
                            </p>
                          </div>
                        )}

                        {/* Action: Advance Stage / Confirm Booking */}
                        {item.status === 'Pending' ? (
                          <button
                            onClick={() => confirmBooking(item.id)}
                            className="w-full mt-2 py-2 px-3 rounded-xl bg-amber-500 text-white font-extrabold text-xs hover:bg-[#16B296] transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Confirm Booking First
                          </button>
                        ) : nextStage ? (
                          <button
                            onClick={() => {
                              if (nextStage === 'Ready for Review') {
                                setReviewUploadBookingId(item.id);
                                setAttachedReviewFiles([]);
                              } else if (nextStage === 'Delivered') {
                                setFinalUploadBookingId(item.id);
                                setAttachedFinalFiles([]);
                              } else {
                                updateBookingWorkflow(item.id, 'Confirmed', nextStage);
                              }
                            }}
                            className="w-full mt-2 py-2 px-3 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-[#16B296] transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                          >
                            Advance to {nextStage === 'Approved' ? 'Client Approved' : nextStage === 'Delivered' ? 'Final Delivery' : nextStage}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : null}

                        {item.pipelineStage === 'Delivered' && (
                          <div className="text-center py-1 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl flex items-center justify-center gap-1">
                            <CheckCircle2 className="w-4 h-4 text-[#16B296]" />
                            Delivery Completed!
                          </div>
                        )}

                      </div>
                    );
                  })
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Helper to sync Pipeline advancing with Deliverables state */}
      {(() => {
        const ensureDeliverableAndAdvance = (bookingId: string, stage: 'Ready for Review' | 'Delivered', reviewFiles?: DeliverableFile[], finalFiles?: DeliverableFile[]) => {
          const booking = bookings.find(b => b.id === bookingId);
          if (!booking) return;

          // 1. Update workflow stage
          updateBookingWorkflow(bookingId, 'Confirmed', stage);

          // 2. Find matching deliverable, or auto-create one
          const existing = deliverables.find(d => d.bookingId === bookingId);
          if (existing) {
            updateDeliverableStatus(
              existing.id, 
              stage === 'Ready for Review' ? 'Ready for Review' : 'Delivered', 
              undefined, 
              reviewFiles, 
              finalFiles
            );
          } else {
            createDeliverable({
              bookingId,
              name: `${booking.shootType} Highlight Reel`,
              description: `Automated deliverable package for your ${booking.packageType} ${booking.shootType.toLowerCase()} package.`,
              dueDate: booking.date,
              status: stage === 'Ready for Review' ? 'Ready for Review' : 'Delivered',
              clientName: booking.clientName,
              clientEmail: booking.clientEmail || 'client@shootflow.com',
              reviewFiles,
              finalFiles
            });
          }
        };

        return (
          <>
            {/* Modal for Uploading/Attaching Review Files on stage advancement */}
            {reviewUploadBookingId && (() => {
              const booking = bookings.find(b => b.id === reviewUploadBookingId);
              return (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
                  <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200/95 space-y-4 text-xs animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                          <Upload className="w-5 h-5 text-amber-500" />
                          Attach Review Preview Assets
                        </h3>
                        <p className="text-[10px] text-slate-400 font-medium">Upload ZIP file, or multiple images/videos for {booking?.clientName}. Overall size must be under 1 GB.</p>
                      </div>
                      <button 
                        onClick={() => {
                          setReviewUploadBookingId(null);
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
                      <div className="relative border-2 border-dashed border-slate-200 hover:border-[#16B296] bg-slate-50 hover:bg-emerald-50/10 rounded-2xl p-5 text-center transition-all cursor-pointer group" id="review-pipeline-upload-dropzone">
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
                                setReviewUploadBookingId(null);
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
                                ensureDeliverableAndAdvance(reviewUploadBookingId, 'Ready for Review', attachedReviewFiles);
                                setReviewUploadBookingId(null);
                                setAttachedReviewFiles([]);
                              }}
                              className="px-5 py-2 rounded-xl bg-amber-500 text-white font-extrabold hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
                            >
                              Submit & Advance Stage
                            </button>
                          </div>
                        </>
                      );
                    })()}

                  </div>
                </div>
              );
            })()}

            {/* Modal for Uploading/Attaching Final Delivery Assets on stage advancement */}
            {finalUploadBookingId && (() => {
              const booking = bookings.find(b => b.id === finalUploadBookingId);
              return (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
                  <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200/95 space-y-4 text-xs animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                          <PackageCheck className="w-5 h-5 text-indigo-600" />
                          Deliver Final High-Res Assets Bundle
                        </h3>
                        <p className="text-[10px] text-slate-400 font-medium">Deliver completed high-resolution assets for {booking?.clientName}. No size limit.</p>
                      </div>
                      <button 
                        onClick={() => {
                          setFinalUploadBookingId(null);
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
                      <div className="relative border-2 border-dashed border-slate-200 hover:border-indigo-500 bg-slate-50 hover:bg-indigo-50/10 rounded-2xl p-5 text-center transition-all cursor-pointer group" id="final-pipeline-upload-dropzone">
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
                          setFinalUploadBookingId(null);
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
                          ensureDeliverableAndAdvance(finalUploadBookingId, 'Delivered', undefined, attachedFinalFiles);
                          setFinalUploadBookingId(null);
                          setAttachedFinalFiles([]);
                        }}
                        className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-extrabold hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
                      >
                        Complete Final Delivery
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </>
        );
      })()}

    </div>
  );
};
