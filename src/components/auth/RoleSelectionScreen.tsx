import React from 'react';
import { Logo } from '../Logo';
import { Camera, UserCheck, ArrowRight, Sparkles } from 'lucide-react';

interface RoleSelectionScreenProps {
  onSelectPhotographer: () => void;
  onSelectClient: () => void;
  onBackToHome?: () => void;
}

export const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({
  onSelectPhotographer,
  onSelectClient,
  onBackToHome
}) => {
  return (
    <div className="h-screen max-h-screen overflow-hidden bg-gradient-to-br from-[#f0f8f6] via-[#e3f2ef] to-[#d7ebe6] flex flex-col justify-between py-4 px-4 sm:px-6 lg:px-8 selection:bg-[#16B296] selection:text-white">
      
      {/* Top Header */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between pt-1 pb-2">
        {onBackToHome ? (
          <button onClick={onBackToHome} className="focus:outline-none hover:opacity-80 transition-opacity">
            <Logo size="lg" />
          </button>
        ) : (
          <Logo size="lg" />
        )}
        {onBackToHome && (
          <button
            onClick={onBackToHome}
            className="text-xs font-bold text-slate-600 hover:text-[#16b296] bg-white px-3.5 py-1.5 rounded-xl border border-slate-200/80 shadow-2xs transition-colors"
          >
            ← Back to Home
          </button>
        )}
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col justify-start pt-2 sm:pt-4 pb-2">
        <div className="text-center space-y-2 max-w-2xl mx-auto mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white shadow-2xs border border-slate-200/80 text-xs font-semibold text-[#118C76]">
            <Sparkles className="w-3.5 h-3.5 text-[#16B296]" />
            Simplified Photography Operations
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Welcome to <span className="text-[#16B296]">ShootFlow</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-lg mx-auto">
            From booking to delivery, all in one flow. Choose how you want to enter the platform to continue.
          </p>
        </div>

        {/* Two Choice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
          
          {/* Photographer / Admin Card */}
          <div 
            onClick={onSelectPhotographer}
            className="group relative bg-white rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-xl border border-slate-200/90 hover:border-[#16B296] transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden transform hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-50 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-110 pointer-events-none" />

            <div className="relative space-y-4">
              <div className="w-13 h-13 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:bg-[#118C76] transition-colors">
                <Camera className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#118C76] mb-1 block">
                  Role 1 • Studio Portal
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-[#118C76] transition-colors">
                  PHOTOGRAPHER
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Manage bookings, shoots, deliverables, clients, calendar, delivery pipeline, and client sign-offs.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPhotographer();
                }}
                className="w-full py-3 px-5 rounded-xl bg-[#16B296] text-white font-bold text-xs sm:text-sm hover:bg-[#118C76] shadow-xs transition-all flex items-center justify-center gap-2 group-hover:gap-3"
              >
                Continue as Photographer
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Client / User Card */}
          <div 
            onClick={onSelectClient}
            className="group relative bg-white rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-xl border border-slate-200/90 hover:border-[#16B296] transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden transform hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-slate-100 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-110 pointer-events-none" />

            <div className="relative space-y-4">
              <div className="w-13 h-13 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md shadow-slate-900/20 group-hover:bg-slate-800 transition-colors">
                <UserCheck className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">
                  Role 2 • Client Portal
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-[#118C76] transition-colors">
                  USER
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Book photography sessions, view shoot schedules, review deliverables, request changes, and sign off.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectClient();
                }}
                className="w-full py-3 px-5 rounded-xl bg-slate-900 text-white font-bold text-xs sm:text-sm hover:bg-slate-800 shadow-xs transition-all flex items-center justify-center gap-2 group-hover:gap-3"
              >
                Continue as User
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Footer copyright */}
      <div className="text-center text-[11px] text-slate-400 py-1">
        © 2026 Zimozi ShootFlow. All rights reserved.
      </div>

    </div>
  );
};
