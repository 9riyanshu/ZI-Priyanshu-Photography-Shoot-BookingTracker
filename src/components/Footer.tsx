import React, { useState } from 'react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';
import { LegalPage } from './legal/LegalPage';

export const Footer: React.FC = () => {
  const { role, setPhotographerTab, setClientTab } = useApp();
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleProductLink = (tab: string) => {
    if (role === 'PHOTOGRAPHER') {
      setPhotographerTab(tab as any);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (role === 'CLIENT') {
      if (tab === 'dashboard') setClientTab('dashboard');
      if (tab === 'bookings') setClientTab('my-bookings');
      if (tab === 'deliverables') setClientTab('my-deliverables');
      if (tab === 'contact') setClientTab('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="bg-[#16b296] text-[#05251f] pt-12 pb-8 border-t border-[#12937c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#12937c]/60">
          
          {/* Brand Info */}
          <div className="md:col-span-12 lg:col-span-4 flex flex-col items-start">
            <div className="-mt-2 lg:-mt-4">
              <Logo variant="mono" size="lg" />
            </div>
            <p className="text-sm text-[#05251f]/85 max-w-sm leading-relaxed mt-2 font-medium">
              Professional photography workflow management platform for modern creators. From booking to delivery, all in one flow.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/25 text-[#031915] border border-white/30 shadow-2xs backdrop-blur-xs">
                <span className="w-2 h-2 rounded-full bg-[#031915] animate-pulse"></span>
                ShootFlow Engine v2.4 Active
              </span>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div className="md:col-span-4 lg:col-span-3 space-y-3 lg:pl-8">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#031915]">Platform</h4>
            <ul className="space-y-2 text-sm text-[#05251f]/80 font-semibold">
              <li>
                <button onClick={() => handleProductLink('dashboard')} className="hover:text-white transition-colors">
                  Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('bookings')} className="hover:text-white transition-colors">
                  Bookings
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('calendar')} className="hover:text-white transition-colors">
                  Calendar
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('pipeline')} className="hover:text-white transition-colors">
                  Pipeline
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Workspace */}
          <div className="md:col-span-4 lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#031915]">Workspace</h4>
            <ul className="space-y-2 text-sm text-[#05251f]/80 font-semibold">
              <li>
                <button onClick={() => handleProductLink('deliverables')} className="hover:text-white transition-colors">
                  Deliverables
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('clients')} className="hover:text-white transition-colors">
                  Client Directory
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('client-signoff')} className="hover:text-white transition-colors">
                  Client Sign-off
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="md:col-span-4 lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#031915]">Support</h4>
            <ul className="space-y-2 text-sm text-[#05251f]/80 font-semibold">
              <li><button onClick={() => handleProductLink('contact')} className="hover:text-white transition-colors">Contact Us</button></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#05251f]/75 font-semibold">
          <p>© 2026 Zimozi ShootFlow. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setLegalModal('privacy')} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => setLegalModal('terms')} className="hover:text-white transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>

    {legalModal && (
      <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
        <LegalPage
          initialTab={legalModal}
          onBack={() => setLegalModal(null)}
          onGetStarted={() => setLegalModal(null)}
        />
      </div>
    )}
    </>
  );
};
