import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Deliverable } from '../../types';
import {
  PackageCheck,
  CheckCircle2,
  MessageSquare,
  Eye,
  X,
  Send,
  Sparkles,
  ThumbsUp,
  RotateCcw
} from 'lucide-react';

export const ClientDeliverablesPage: React.FC = () => {
  const { deliverables, userEmail, userName, approveDeliverable, requestDeliverableChanges } = useApp();
  const [selectedDeliverable, setSelectedDeliverable] = useState<Deliverable | null>(null);
  const [isChangeModalOpen, setIsChangeModalOpen] = useState(false);
  const [changeNotes, setChangeNotes] = useState('');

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

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">My Deliverables & Galleries</h1>
        <p className="text-xs text-slate-500 font-medium">Review photos, request edits, and approve deliverables for final delivery.</p>
      </div>

      {/* Deliverables List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myDeliverables.map(del => (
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
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Shoot Date: {del.shootDate}</span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">{del.name}</h3>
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
                <span className="text-xs font-bold text-indigo-700 flex items-center gap-1">
                  <PackageCheck className="w-4 h-4" />
                  Final Asset Delivered
                </span>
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
        ))}
      </div>

      {/* Deliverable Review Gallery Modal */}
      {selectedDeliverable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#118C76]">Asset Review Gallery</span>
                <h3 className="font-extrabold text-slate-900 text-2xl">{selectedDeliverable.name}</h3>
              </div>
              <button onClick={() => setSelectedDeliverable(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">✕</button>
            </div>

            {/* Gallery Previews */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Preview Images (142 Photos Total)</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {samplePhotoUrls.map((url, i) => (
                  <div key={i} className="group relative rounded-2xl overflow-hidden aspect-square border border-slate-200">
                    <img src={url} alt={`Preview ${i}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 text-xs text-slate-700 space-y-1">
              <span className="font-bold text-[#118C76] block">Photographer Note</span>
              <p>{selectedDeliverable.description}</p>
            </div>

            {/* Review Action Buttons */}
            {selectedDeliverable.status === 'Ready for Review' && (
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  onClick={() => setIsChangeModalOpen(true)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-rose-50 text-rose-700 font-bold text-xs hover:bg-rose-100 border border-rose-200 flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  Request Revisions
                </button>

                <button
                  onClick={() => handleApprove(selectedDeliverable.id)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#16B296] text-white font-extrabold text-xs hover:bg-[#118C76] shadow-md flex items-center justify-center gap-2"
                >
                  <ThumbsUp className="w-4 h-4" />
                  Approve Deliverable Now
                </button>
              </div>
            )}

            {selectedDeliverable.status !== 'Ready for Review' && (
              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button onClick={() => setSelectedDeliverable(null)} className="px-5 py-2.5 rounded-xl bg-slate-100 font-bold text-xs">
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

    </div>
  );
};
