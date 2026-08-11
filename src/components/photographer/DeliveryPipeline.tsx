import React from 'react';
import { useApp } from '../../context/AppContext';
import { PipelineStage } from '../../types';
import {
  Kanban,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  PackageCheck,
  Calendar
} from 'lucide-react';

export const DeliveryPipeline: React.FC = () => {
  const { bookings, deliverables, updateBookingWorkflow, setPhotographerTab } = useApp();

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
          const columnBookings = bookings.filter(b => b.pipelineStage === col.stage || (col.stage === 'Booked' && b.status === 'Pending'));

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

                        {/* Action: Advance Stage */}
                        {nextStage && (
                          <button
                            onClick={() => updateBookingWorkflow(item.id, 'Confirmed', nextStage)}
                            className="w-full mt-2 py-2 px-3 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-[#16B296] transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                          >
                            Advance to {nextStage}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}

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

    </div>
  );
};
