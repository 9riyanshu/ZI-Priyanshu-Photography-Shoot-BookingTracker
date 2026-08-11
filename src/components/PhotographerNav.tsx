import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PhotographerTab } from '../types';
import { Logo } from './Logo';
import { NotificationsDrawer } from './NotificationsDrawer';
import { GlobalSearchModal } from './GlobalSearchModal';
import { ThemeToggle } from './ThemeToggle';
import {
  LayoutDashboard,
  CalendarDays,
  Kanban,
  PackageCheck,
  Users,
  Search,
  Bell,
  LogOut,
  Menu,
  X,
  FileCheck2,
  Settings,
  ChevronDown
} from 'lucide-react';

export const PhotographerNav: React.FC = () => {
  const { photographerTab, setPhotographerTab, notifications, logout, userEmail, userName } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => n.recipientRole === 'PHOTOGRAPHER' && !n.read).length;

  const navItems: { tab: PhotographerTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { tab: 'bookings', label: 'Bookings', icon: <CalendarDays className="w-4 h-4" /> },
    { tab: 'calendar', label: 'Calendar', icon: <CalendarDays className="w-4 h-4" /> },
    { tab: 'pipeline', label: 'Pipeline', icon: <Kanban className="w-4 h-4" /> },
    { tab: 'deliverables', label: 'Deliverables', icon: <PackageCheck className="w-4 h-4" /> },
    { tab: 'clients', label: 'Clients', icon: <Users className="w-4 h-4" /> },
    { tab: 'client-signoff', label: 'Client Sign-off', icon: <FileCheck2 className="w-4 h-4" /> }
  ];

  const handleTabClick = (tab: PhotographerTab) => {
    setPhotographerTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between min-h-[5.5rem] py-3">
            
            {/* Left: Brand Logo */}
            <div className="flex items-center gap-8">
              <button 
                onClick={() => handleTabClick('dashboard')} 
                className="focus:outline-none text-left flex items-center group"
              >
                <Logo />
              </button>

              {/* Desktop Nav Items */}
              <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-2xl border shadow-sm backdrop-blur-xs navbar-option-wrapper">
                {navItems.map(item => {
                  const isActive = photographerTab === item.tab;
                  return (
                    <button
                      key={item.tab}
                      onClick={() => handleTabClick(item.tab)}
                      className={`px-3 py-1.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 border ${
                        isActive
                          ? 'bg-[#16b296] text-white border-[#16b296] shadow-2xs'
                          : 'border-transparent nav-item-inactive'
                      }`}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              
              {/* Dark/Light mode switch */}
              <ThemeToggle />

              {/* Search trigger */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors relative"
                title="Search (Clients, Bookings, Deliverables)"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Notifications trigger */}
              <button
                onClick={() => setIsNotifOpen(true)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors relative"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
                )}
              </button>

              {/* Profile pill dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full hover:bg-slate-100 transition-colors border border-slate-200/80 bg-slate-50/50"
                >
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
                    alt="Alex Morgan"
                    className="w-7 h-7 rounded-full object-cover ring-1 ring-emerald-500"
                  />
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-900 leading-tight">{userName || 'Alex Morgan'}</span>
                    <span className="text-[10px] text-emerald-700 font-semibold uppercase tracking-wider">Photographer</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 text-slate-700">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">{userName || 'Alex Morgan'}</p>
                      <p className="text-[11px] text-slate-500 truncate">{userEmail || 'admin@shootflow.com'}</p>
                    </div>

                    <button
                      onClick={() => {
                        handleTabClick('settings');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full px-4 py-2 text-xs font-medium text-left flex items-center gap-2 hover:bg-slate-50 transition-colors"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      Studio Settings
                    </button>

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        logout();
                      }}
                      className="w-full px-4 py-2 text-xs font-semibold text-rose-600 text-left flex items-center gap-2 hover:bg-rose-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4 text-rose-500" />
                      Switch Role / Sign Out
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-6 space-y-1">
            {navItems.map(item => (
              <button
                key={item.tab}
                onClick={() => handleTabClick(item.tab)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-3 ${
                  photographerTab === item.tab
                    ? 'bg-emerald-50 text-[#118C76]'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between px-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="text-xs font-semibold text-rose-600 flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </header>

      <NotificationsDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
