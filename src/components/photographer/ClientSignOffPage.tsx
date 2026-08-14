import React from 'react';
import { useApp } from '../../context/AppContext';
import { FileCheck2, CheckCircle2, MessageSquare, PackageCheck, AlertCircle, ArrowRight } from 'lucide-react';

export const ClientSignOffPage: React.FC = () => {
  const { deliverables, bookings, deliverFinalDeliverable, updateDeliverableStatus } = useApp();

  const approvedList = deliverables.filter(d => d.status === 'Approved');
  const reviewList = deliverables.filter(d => d.status === 'Ready for Review');
  const changesList = deliverables.filter(d => d.status === 'Changes Requested');
  const deliveredList = deliverables.filter(d => d.status === 'Delivered');

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Client Sign-off & Delivery</h1>
          <p className="text-xs text-slate-500 font-medium">
            Monitor client review feedback, approved galleries, and execute final deliverable dispatches.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 text-[#118C76] text-xs font-bold border border-emerald-200">
          <FileCheck2 className="w-4 h-4" />
          <span>{approvedList.length} Ready for Final Delivery</span>
        </div>
      </div>

      {/* Section 1: Approved & Ready to Mark as Delivered */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          Approved by Client — Ready for Final Delivery
          {approvedList.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-100 text-[#118C76] font-extrabold">
              {approvedList.length}
            </span>
          )}
        </h2>

        {approvedList.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200/80 space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#16B296] mx-auto" />
            <p className="text-xs font-bold text-slate-700">No deliverables currently waiting for final dispatch.</p>
            <p className="text-[11px] text-slate-400">When clients approve assets in their portal, they appear here for your final sign-off.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approvedList.map(item => {
              const b = bookings.find(x => x.id === item.bookingId);
              const shootName = b ? `${b.shootType} Shoot Gallery` : item.name;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 border-2 border-emerald-500 shadow-md flex flex-col justify-between space-y-4 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-extrabold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                    Client Approved ✓
                  </div>

                  <div className="space-y-3 pt-2">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Client: {item.clientName}</span>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">{shootName}</h3>
                    </div>

                    <p className="text-xs text-slate-600 bg-emerald-50/60 p-3 rounded-2xl border border-emerald-100/80">
                      "{item.description}"
                    </p>

                    <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                      <span>Shoot Date: {item.shootDate}</span>
                      <span>Approved: {item.lastUpdated}</span>
                    </div>
                  </div>

                  {/* Prominent Mark as Delivered button */}
                  <div className="pt-3 border-t border-slate-100">
                    <button
                      onClick={() => deliverFinalDeliverable(item.id)}
                      className="w-full py-3 px-4 rounded-xl bg-[#16B296] text-white font-extrabold text-xs hover:bg-[#118C76] shadow-sm transition-all flex items-center justify-center gap-2 group"
                    >
                      <PackageCheck className="w-4 h-4" />
                      Mark as Delivered
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Section 2: Revisions Requested */}
      {changesList.length > 0 && (
        <div className="space-y-4 pt-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            Revisions Requested by Client
            <span className="px-2 py-0.5 rounded-full text-xs bg-rose-100 text-rose-800 font-extrabold">
              {changesList.length}
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {changesList.map(item => {
              const b = bookings.find(x => x.id === item.bookingId);
              const shootName = b ? `${b.shootType} Shoot Gallery` : item.name;
              return (
                <div key={item.id} className="bg-white rounded-3xl p-6 border border-rose-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-base">{shootName}</h3>
                      <p className="text-xs text-slate-500">Client: {item.clientName}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800">
                      Changes Requested
                    </span>
                  </div>

                  <div className="p-3.5 bg-rose-50/70 rounded-2xl border border-rose-200/80 text-xs text-rose-950 space-y-1">
                    <span className="font-bold flex items-center gap-1.5 text-rose-800">
                      <MessageSquare className="w-3.5 h-3.5 text-rose-600" />
                      Client Feedback Note:
                    </span>
                    <p className="italic leading-relaxed font-medium">
                      "{item.changeRequestNotes || 'Client requested slight exposure adjustments.'}"
                    </p>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => updateDeliverableStatus(item.id, 'Ready for Review')}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-[#16B296]"
                    >
                      Resubmit Revised Deliverable
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Section 3: Completed Deliveries Archive */}
      <div className="space-y-4 pt-6 border-t border-slate-200">
        <h2 className="text-base font-bold text-slate-900">Completed & Dispatched Archive ({deliveredList.length})</h2>

        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="divide-y divide-slate-100">
            {deliveredList.map(d => {
              const b = bookings.find(x => x.id === d.bookingId);
              const shootName = b ? `${b.shootType} Shoot Gallery` : d.name;
              return (
                <div key={d.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{shootName}</h4>
                    <p className="text-xs text-slate-500">Client: {d.clientName} • Delivered on {d.dueDate}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-[#118C76] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Delivered
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};
