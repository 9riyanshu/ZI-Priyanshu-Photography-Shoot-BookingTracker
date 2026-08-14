import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Deliverable, DeliverableFile } from '../../types';
import JSZip from 'jszip';
import {
  PackageCheck,
  CheckCircle2,
  MessageSquare,
  Eye,
  X,
  Send,
  Sparkles,
  ThumbsUp,
  RotateCcw,
  Star,
  Download,
  Image,
  Video,
  FileText,
  ExternalLink,
  FileCheck2,
  Archive,
  Loader2
} from 'lucide-react';

export const ClientDeliverablesPage: React.FC = () => {
  const { deliverables, bookings, userEmail, userName, approveDeliverable, requestDeliverableChanges, ratePhotographer } = useApp();
  const [selectedDeliverable, setSelectedDeliverable] = useState<Deliverable | null>(null);
  const [previewFileIndex, setPreviewFileIndex] = useState<number>(0);
  const [isChangeModalOpen, setIsChangeModalOpen] = useState(false);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [changeNotes, setChangeNotes] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isZipping, setIsZipping] = useState(false);
  const [zipProgress, setZipProgress] = useState('');

  // Reset selected file index when deliverable selection changes
  useEffect(() => {
    setPreviewFileIndex(0);
  }, [selectedDeliverable]);

  const myDeliverables = deliverables.filter(d => d.clientEmail === userEmail || d.clientName === userName);

  const samplePhotoUrls = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600'
  ];

  const handleApprove = (id: string) => {
    approveDeliverable(id);
    setSelectedDeliverable(null);
  };

  const handleSendChanges = () => {
    if (selectedDeliverable && changeNotes.trim()) {
      requestDeliverableChanges(selectedDeliverable.id, changeNotes);
      setIsChangeModalOpen(false);
      setSelectedDeliverable(null);
      setChangeNotes('');
    }
  };

  const handleRatingSubmit = () => {
    if (selectedDeliverable && rating > 0) {
      ratePhotographer(selectedDeliverable.id, rating, feedback);
      setIsRatingModalOpen(false);
      setSelectedDeliverable(null);
      setRating(0);
      setFeedback('');
    }
  };

  const handleDownloadAll = async (filesToDownload: DeliverableFile[], packageTitle: string) => {
    if (!filesToDownload || filesToDownload.length === 0) return;
    setIsZipping(true);
    setZipProgress('Initializing ZIP package...');

    try {
      const zip = new JSZip();
      const cleanTitle = packageTitle.replace(/[^a-zA-Z0-9_-]/g, '_');

      for (let i = 0; i < filesToDownload.length; i++) {
        const file = filesToDownload[i];
        setZipProgress(`Adding file ${i + 1} of ${filesToDownload.length}: ${file.name}`);

        if (file.url && (file.url.startsWith('blob:') || file.url.startsWith('data:'))) {
          try {
            const res = await fetch(file.url);
            const blob = await res.blob();
            zip.file(file.name, blob);
          } catch {
            zip.file(file.name, `Deliverable Asset: ${file.name}`);
          }
        } else if (file.url && file.url !== '#') {
          try {
            const res = await fetch(file.url, { mode: 'cors' });
            if (res.ok) {
              const blob = await res.blob();
              zip.file(file.name, blob);
            } else {
              zip.file(file.name, `Asset URL: ${file.url}`);
            }
          } catch {
            zip.file(file.name, `File: ${file.name}\nSource URL: ${file.url}`);
          }
        } else {
          zip.file(file.name, `ShootFlow Deliverable Asset: ${file.name}`);
        }
      }

      setZipProgress('Generating ZIP archive...');
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const downloadUrl = URL.createObjectURL(zipBlob);

      const anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = `${cleanTitle}_All_Files.zip`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(downloadUrl);

      setZipProgress('');
    } catch (err) {
      console.error('ZIP packaging failed:', err);
      // Fallback: trigger direct downloads for each file
      for (const f of filesToDownload) {
        if (f.url && f.url !== '#') {
          const link = document.createElement('a');
          link.href = f.url;
          link.download = f.name;
          link.target = '_blank';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      }
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">My Deliverables & Galleries</h1>
        <p className="text-xs text-slate-500 font-medium">Review photos, request edits, and approve deliverables for final delivery.</p>
      </div>

      {/* Deliverables List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myDeliverables.map(del => {
          const associatedBooking = bookings.find(b => b.id === del.bookingId);
          const shootType = associatedBooking?.shootType || (
            del.name.toLowerCase().includes('wedding') ? 'Wedding' :
            del.name.toLowerCase().includes('product') ? 'Product' :
            del.name.toLowerCase().includes('portrait') ? 'Portrait' :
            del.name.toLowerCase().includes('corporate') ? 'Corporate' : 
            del.name.toLowerCase().includes('event') ? 'Event' : 'Photography'
          );
          const shootTitle = associatedBooking
            ? `${associatedBooking.shootType} Shoot Gallery`
            : `${shootType} Shoot Gallery`;

          return (
            <div
              key={del.id}
              className={`bg-white rounded-3xl p-6 border-2 transition-all space-y-4 ${
                del.status === 'Ready for Review'
                  ? 'border-[#16B296] shadow-md ring-4 ring-emerald-50'
                  : 'border-slate-200/90 shadow-2xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px] uppercase tracking-wide">
                      {shootType} Shoot
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">
                      Date: {del.shootDate}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">{shootTitle}</h3>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                  del.status === 'Ready for Review' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                  del.status === 'Approved' ? 'bg-emerald-100 text-[#118C76]' :
                  del.status === 'Delivered' ? 'bg-indigo-100 text-indigo-800' :
                  del.status === 'Changes Requested' ? 'bg-rose-100 text-rose-800' :
                  'bg-slate-100 text-slate-700'
                }`}>
                  {del.status}
                </span>
              </div>

            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
              {del.description}
            </p>

            {del.changeRequestNotes && (
              <div className="p-3 bg-rose-50 rounded-xl border border-rose-100 text-xs text-rose-900 space-y-1">
                <span className="font-bold block text-rose-800">Your Requested Changes:</span>
                <p className="italic">"{del.changeRequestNotes}"</p>
              </div>
            )}

            {/* Attached files preview (summary block on card) */}
            {del.reviewFiles && del.reviewFiles.length > 0 && (
              <div className="flex items-center gap-2 bg-amber-50/50 p-2 rounded-xl border border-amber-100/50 text-[10px]" id={`card-rev-${del.id}`}>
                <span className="text-[8px] font-extrabold uppercase text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded-md">Draft Preview</span>
                <span className="text-amber-800 font-bold">{del.reviewFiles.length} file(s) attached ({del.reviewFiles[0].type === 'image' ? 'Images Selection' : 'Video Teaser'})</span>
              </div>
            )}

            {del.finalFiles && del.finalFiles.length > 0 && (
              <div className="flex items-center justify-between bg-indigo-50/50 p-2.5 rounded-xl border border-indigo-100/50 text-[10px]" id={`card-fin-${del.id}`}>
                <div className="flex items-center gap-2">
                  <span className="text-[8px] font-extrabold uppercase text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded-md">Final Downloads</span>
                  <span className="text-indigo-800 font-bold">{del.finalFiles.length} completed high-res assets ready</span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownloadAll(del.finalFiles || [], del.name);
                  }}
                  className="text-indigo-700 font-bold hover:underline flex items-center gap-1 bg-white px-2.5 py-1 rounded-md border border-indigo-100 shadow-2xs text-[10px]"
                >
                  <Archive className="w-3 h-3 text-indigo-600" /> Download All
                </button>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400">DueDate: {del.dueDate}</span>
              {del.status === 'Ready for Review' ? (
                <button
                  onClick={() => setSelectedDeliverable(del)}
                  className="px-4 py-2 rounded-xl bg-[#16B296] text-white font-extrabold text-xs hover:bg-[#118C76] shadow-xs flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Review & Sign-off
                </button>
              ) : del.status === 'Approved' ? (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Sign-off Complete!
                </span>
              ) : del.status === 'Delivered' ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-indigo-700 flex items-center gap-1">
                    <PackageCheck className="w-4 h-4" />
                    Final Asset Delivered
                  </span>
                  {!del.clientRating && (
                    <button
                      onClick={() => {
                        setSelectedDeliverable(del);
                        setIsRatingModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 font-bold text-xs hover:bg-amber-100 flex items-center gap-1.5"
                    >
                      <Star className="w-3.5 h-3.5" />
                      Rate Photographer
                    </button>
                  )}
                  {del.clientRating && (
                    <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="text-xs font-bold text-slate-700">{del.clientRating}/5</span>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setSelectedDeliverable(del)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
                >
                  View Preview
                </button>
              )}
            </div>

          </div>
        );
        })}
      </div>

      {/* Deliverable Review Gallery Modal */}
      {selectedDeliverable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 flex flex-col max-h-[90vh] my-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header - Fixed at Top */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 sm:px-8 py-5 bg-white shrink-0">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#16B296]" />
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#118C76]">Asset Review Gallery</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-xl sm:text-2xl leading-tight">
                  {(() => {
                    const b = bookings.find(x => x.id === selectedDeliverable.bookingId);
                    if (b) return `${b.shootType} Shoot Gallery`;
                    const lower = selectedDeliverable.name.toLowerCase();
                    const type = lower.includes('wedding') ? 'Wedding' :
                      lower.includes('product') ? 'Product' :
                      lower.includes('portrait') ? 'Portrait' :
                      lower.includes('corporate') ? 'Corporate' :
                      lower.includes('event') ? 'Event' : 'Photography';
                    return `${type} Shoot Gallery`;
                  })()}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedDeliverable(null)} 
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto custom-scrollbar flex-1">
            {/* Interactive File Preview / Download Panel */}
            {(() => {
              const isFinal = selectedDeliverable.status === 'Delivered' || selectedDeliverable.status === 'Approved';
              const files = isFinal 
                ? (selectedDeliverable.finalFiles || []) 
                : (selectedDeliverable.reviewFiles || []);

              // Fallback to sample photo objects if no files are attached
              const displayFiles = files.length > 0 ? files : samplePhotoUrls.map((url, i) => ({
                name: `Preview_Photo_${i + 1}.jpg`,
                size: '4.2 MB',
                type: 'image' as const,
                url
              }));

              const activeFile = displayFiles[previewFileIndex] || displayFiles[0];

              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {isFinal ? '📦 Final Delivery Files' : '🎥 Review Drafts Preview'} ({displayFiles.length} item{displayFiles.length === 1 ? '' : 's'} total)
                    </span>
                    
                    <div className="flex items-center gap-2">
                      {activeFile && activeFile.url && activeFile.url !== '#' && (
                        <a
                          href={activeFile.url}
                          download={activeFile.name}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-bold text-[#16B296] hover:text-[#118C76] flex items-center gap-1 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-100/80 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" /> Download Active File
                        </a>
                      )}

                      <button
                        type="button"
                        disabled={isZipping}
                        onClick={() => handleDownloadAll(displayFiles, selectedDeliverable.name)}
                        className="text-xs font-extrabold text-white bg-[#16B296] hover:bg-[#118C76] disabled:opacity-60 flex items-center gap-1.5 px-3 py-1.5 rounded-lg shadow-2xs transition-all cursor-pointer"
                      >
                        {isZipping ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Packaging ZIP...</span>
                          </>
                        ) : (
                          <>
                            <Archive className="w-3.5 h-3.5" />
                            <span>Download All ({displayFiles.length})</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {zipProgress && (
                    <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl text-xs font-semibold text-emerald-800 flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#16B296]" />
                      <span>{zipProgress}</span>
                    </div>
                  )}

                  {/* Main Active Preview Window */}
                  {activeFile && (
                    <div className="border border-slate-200 rounded-3xl overflow-hidden bg-slate-900 flex items-center justify-center relative aspect-video shadow-inner">
                      {activeFile.type === 'video' ? (
                        <video
                          key={activeFile.url}
                          src={activeFile.url}
                          controls
                          className="w-full h-full max-h-[380px] object-contain"
                          poster="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600"
                        />
                      ) : activeFile.type === 'image' ? (
                        <img
                          src={activeFile.url}
                          alt={activeFile.name}
                          className="max-h-[380px] w-full h-full object-contain"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center p-8 text-center text-white space-y-3">
                          <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400">
                            <FileText className="w-8 h-8" />
                          </div>
                          <div>
                            <p className="font-extrabold text-sm">{activeFile.name}</p>
                            <p className="text-xs text-slate-400 mt-1">{activeFile.size} • Final Asset Archive</p>
                          </div>
                          {activeFile.url && (
                            <a
                              href={activeFile.url}
                              download={activeFile.name}
                              className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-extrabold text-xs hover:bg-indigo-700 transition-colors flex items-center gap-1.5"
                            >
                              <Download className="w-4 h-4" /> Download Asset Pack
                            </a>
                          )}
                        </div>
                      )}

                      {/* Top Overlay Indicator */}
                      <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] text-white font-bold flex items-center gap-1.5 border border-white/10">
                        {activeFile.type === 'video' ? <Video className="w-3.5 h-3.5 text-rose-500" /> : activeFile.type === 'image' ? <Image className="w-3.5 h-3.5 text-sky-400" /> : <FileText className="w-3.5 h-3.5 text-indigo-400" />}
                        <span className="max-w-[180px] truncate">{activeFile.name}</span>
                        <span className="text-[8px] opacity-60">({activeFile.size})</span>
                      </div>
                    </div>
                  )}

                  {/* Thumbnail Carousel Selector */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {displayFiles.map((file, idx) => {
                      const isActive = idx === previewFileIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setPreviewFileIndex(idx)}
                          className={`group flex flex-col p-2 rounded-2xl border-2 text-left transition-all relative ${
                            isActive 
                              ? 'border-[#16B296] bg-emerald-50/20 shadow-xs' 
                              : 'border-slate-200/80 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="w-full aspect-square rounded-xl bg-slate-100 overflow-hidden relative flex items-center justify-center border border-slate-100">
                            {file.type === 'video' ? (
                              <>
                                <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center">
                                  <Video className="w-6 h-6 text-rose-600 drop-shadow-xs" />
                                </div>
                                <div className="text-[8px] bg-rose-600 text-white font-extrabold px-1 py-0.5 rounded-sm absolute bottom-1 right-1 uppercase">Video</div>
                              </>
                            ) : file.type === 'image' ? (
                              <img src={file.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            ) : (
                              <FileText className="w-6 h-6 text-indigo-600" />
                            )}
                          </div>
                          <span className="text-[10px] font-bold text-slate-800 truncate mt-1.5 block w-full">{file.name}</span>
                          <span className="text-[8px] text-slate-400 mt-0.5 font-medium block">{file.size}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 text-xs text-slate-700 space-y-1">
              <span className="font-bold text-[#118C76] block">Photographer Note</span>
              <p>{selectedDeliverable.description}</p>
            </div>

            </div>

            {/* Review Action Buttons - Fixed at Bottom */}
            {selectedDeliverable.status === 'Ready for Review' && (
              <div className="px-6 sm:px-8 py-4 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-end gap-3 shrink-0">
                <button
                  onClick={() => setIsChangeModalOpen(true)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-rose-50 text-rose-700 font-bold text-xs hover:bg-rose-100 border border-rose-200 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Request Revisions
                </button>

                <button
                  onClick={() => handleApprove(selectedDeliverable.id)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#16B296] text-white font-extrabold text-xs hover:bg-[#118C76] shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <ThumbsUp className="w-4 h-4" />
                  Approve Deliverable Now
                </button>
              </div>
            )}

            {selectedDeliverable.status !== 'Ready for Review' && (
              <div className="px-6 sm:px-8 py-4 border-t border-slate-100 bg-slate-50/50 flex justify-end shrink-0">
                <button 
                  onClick={() => setSelectedDeliverable(null)} 
                  className="px-6 py-2.5 rounded-xl bg-slate-200/80 hover:bg-slate-300 text-slate-800 font-bold text-xs cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Revision Input Sub-modal */}
      {isChangeModalOpen && selectedDeliverable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">Request Revisions</h3>
            <p className="text-xs text-slate-500">Please describe the specific adjustments or color edits you'd like the photographer to make.</p>

            <textarea
              value={changeNotes}
              onChange={(e) => setChangeNotes(e.target.value)}
              rows={4}
              placeholder="e.g. Please adjust contrast on photo #12 and warm up skin tones on portrait #45."
              className="w-full p-3 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#16B296]"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setIsChangeModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                Cancel
              </button>
              <button
                onClick={handleSendChanges}
                className="px-5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Revision Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Photographer Rating Sub-modal */}
      {isRatingModalOpen && selectedDeliverable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto mb-2">
                <Star className="w-6 h-6 fill-amber-500" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">Rate Your Experience</h3>
              <p className="text-xs text-slate-500">How was your experience with the photographer for {selectedDeliverable.name}?</p>
            </div>

            <div className="flex justify-center gap-2 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star 
                    className={`w-8 h-8 transition-colors ${
                      (hoverRating || rating) >= star 
                        ? 'text-amber-500 fill-amber-500' 
                        : 'text-slate-200 fill-slate-50'
                    }`} 
                  />
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Your Feedback</label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Describe your experience with the photographer (e.g. communication, promptness, professionalism, delivery speed)..."
                className="w-full h-24 p-3 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-[#16B296] focus:border-transparent resize-none bg-slate-50"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => {
                setIsRatingModalOpen(false);
                setRating(0);
                setSelectedDeliverable(null);
              }} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold">
                Cancel
              </button>
              <button
                onClick={handleRatingSubmit}
                disabled={rating === 0}
                className="px-5 py-2 rounded-xl bg-[#16B296] text-white text-xs font-bold hover:bg-[#118C76] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Rating
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
