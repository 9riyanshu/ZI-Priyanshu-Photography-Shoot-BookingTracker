import React from 'react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { role, setPhotographerTab, setClientTab } = useApp();

  const handleProductLink = (tab: string) => {
    if (role === 'PHOTOGRAPHER') {
      setPhotographerTab(tab as any);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (role === 'CLIENT') {
      if (tab === 'dashboard') setClientTab('dashboard');
      if (tab === 'bookings') setClientTab('my-bookings');
      if (tab === 'deliverables') setClientTab('my-deliverables');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1c2421] text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Logo variant="dark" size="lg" />
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed pt-2">
              Professional photography workflow management platform for modern creators. From booking to delivery, all in one flow.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-950/80 text-emerald-400 border border-emerald-800/50">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                ShootFlow Engine v2.4 Active
              </span>
            </div>
          </div>

          {/* Column 1: Product */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Product</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => handleProductLink('dashboard')} className="hover:text-emerald-400 transition-colors">
                  Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('bookings')} className="hover:text-emerald-400 transition-colors">
                  Bookings
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('calendar')} className="hover:text-emerald-400 transition-colors">
                  Calendar
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('pipeline')} className="hover:text-emerald-400 transition-colors">
                  Pipeline
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('deliverables')} className="hover:text-emerald-400 transition-colors">
                  Deliverables
                </button>
              </li>
              <li>
                <button onClick={() => handleProductLink('clients')} className="hover:text-emerald-400 transition-colors">
                  Clients
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#help" onClick={(e) => e.preventDefault()} className="hover:text-emerald-400 transition-colors">Help Center</a></li>
              <li><a href="#docs" onClick={(e) => e.preventDefault()} className="hover:text-emerald-400 transition-colors">Documentation</a></li>
              <li><a href="#new" onClick={(e) => e.preventDefault()} className="hover:text-emerald-400 transition-colors">What's New</a></li>
              <li><a href="#cases" onClick={(e) => e.preventDefault()} className="hover:text-emerald-400 transition-colors">Case Studies</a></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Support</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#contact" onClick={(e) => e.preventDefault()} className="hover:text-emerald-400 transition-colors">Contact Support</a></li>
              <li><a href="#issue" onClick={(e) => e.preventDefault()} className="hover:text-emerald-400 transition-colors">Report an Issue</a></li>
              <li><a href="#feedback" onClick={(e) => e.preventDefault()} className="hover:text-emerald-400 transition-colors">Feedback & Requests</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Zimozi ShootFlow. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#accessibility" onClick={(e) => e.preventDefault()} className="hover:text-slate-300 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
