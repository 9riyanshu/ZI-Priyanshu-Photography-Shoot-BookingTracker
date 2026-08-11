import React from 'react';
import { Logo } from '../Logo';
import { Camera, UserCheck, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-[#f4f8f7] to-slate-100 flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Top Header */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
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
      <div className="max-w-4xl mx-auto w-full my-auto py-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white shadow-xs border border-slate-200/80 text-xs font-semibold text-[#118C76]">
            <Sparkles className="w-3.5 h-3.5 text-[#16B296]" />
            Simplified Photography Operations
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Welcome to <span className="text-[#16B296]">ShootFlow</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            From booking to delivery, all in one flow. Choose how you want to enter the platform to continue.
          </p>
        </div>

        {/* Two Choice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Photographer / Admin Card */}
          <div 
            onClick={onSelectPhotographer}
            className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-slate-200/90 hover:border-[#16B296] transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden transform hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />

            <div className="relative space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:bg-[#118C76] transition-colors">
                <Camera className="w-7 h-7" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#118C76] mb-1 block">
                  Role 1 • Studio Portal
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-[#118C76] transition-colors">
                  ADMIN / PHOTOGRAPHER
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Manage bookings, shoots, deliverables, clients, calendar, delivery pipeline, and client sign-offs.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Demo Credentials: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">admin@shootflow.com</code>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPhotographer();
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-[#16B296] text-white font-bold text-sm hover:bg-[#118C76] shadow-sm transition-all flex items-center justify-center gap-2 group-hover:gap-3"
              >
                Continue as Photographer
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Client / User Card */}
          <div 
            onClick={onSelectClient}
            className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-slate-200/90 hover:border-[#16B296] transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden transform hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />

            <div className="relative space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md shadow-slate-900/20 group-hover:bg-slate-800 transition-colors">
                <UserCheck className="w-7 h-7" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1 block">
                  Role 2 • Client Portal
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-[#118C76] transition-colors">
                  CLIENT / USER
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Book photography sessions, view shoot schedules, review deliverables, request changes, and sign off.
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-medium">
                <ShieldCheck className="w-4 h-4 text-slate-600" />
                Demo Credentials: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">client@shootflow.com</code>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectClient();
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 shadow-sm transition-all flex items-center justify-center gap-2 group-hover:gap-3"
              >
                Continue as Client
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Footer copyright */}
      <div className="text-center text-xs text-slate-400">
        © 2026 Zimozi ShootFlow. All rights reserved.
      </div>

    </div>
  );
};
