import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PhotographerTab } from '../types';
import { Logo } from './Logo';
import { NotificationsDrawer } from './NotificationsDrawer';
import { GlobalSearchModal } from './GlobalSearchModal';
import { ThemeToggle } from './ThemeToggle';
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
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
  ChevronDown,
  User,
  LifeBuoy
} from 'lucide-react';

export const PhotographerNav: React.FC = () => {
  const { photographerTab, setPhotographerTab, notifications, logout, userEmail, userName, photographerAvatar } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isClientsDropdownOpen, setIsClientsDropdownOpen] = useState(false);

  const clientsDropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (clientsDropdownRef.current && !clientsDropdownRef.current.contains(event.target as Node)) {
        setIsClientsDropdownOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadNotifs = notifications.filter(n => n.recipientRole === 'PHOTOGRAPHER' && !n.read).length;

  const primaryNavItems: { tab: PhotographerTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { tab: 'bookings', label: 'Bookings', icon: <ClipboardList className="w-4 h-4" /> },
    { tab: 'calendar', label: 'Calendar', icon: <CalendarDays className="w-4 h-4" /> },
    { tab: 'pipeline', label: 'Pipeline', icon: <Kanban className="w-4 h-4" /> },
    { tab: 'deliverables', label: 'Deliverables', icon: <PackageCheck className="w-4 h-4" /> },
  ];

  const isClientsActive = photographerTab === 'clients' || photographerTab === 'client-signoff';

  const handleTabClick = (tab: PhotographerTab) => {
    setPhotographerTab(tab);
    setIsMobileMenuOpen(false);
    setIsClientsDropdownOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-4 xl:px-8">
          <div className="flex items-center justify-between min-h-[4.5rem] lg:min-h-[4.75rem] xl:min-h-[5.5rem] py-2 lg:py-2.5 xl:py-3 gap-2">
            
            {/* Left: Brand Logo */}
            <div className="flex shrink-0 items-center gap-2 lg:gap-3 xl:gap-6">
              <button 
                onClick={() => handleTabClick('dashboard')} 
                className="focus:outline-none text-left flex items-center group"
              >
                <Logo size="sm" />
              </button>
            </div>

            {/* Desktop Nav Items - Centered in remaining space */}
            <div className="hidden lg:flex flex-1 justify-center min-w-0 px-1 lg:px-2 xl:px-4">
              <nav className="flex items-center gap-0.5 lg:gap-1 xl:gap-1.5 p-1 rounded-2xl border shadow-sm backdrop-blur-xs navbar-option-wrapper max-w-full">
                {primaryNavItems.map(item => {
                  const isActive = photographerTab === item.tab;
                  return (
                    <button
                      key={item.tab}
                      onClick={() => handleTabClick(item.tab)}
                      className={`px-2 lg:px-2 xl:px-3 py-1.5 rounded-xl text-xs xl:text-sm font-semibold transition-all flex items-center gap-1 xl:gap-1.5 border whitespace-nowrap ${
                        isActive
                          ? 'bg-[#16b296] text-white border-[#16b296] shadow-2xs'
                          : 'border-transparent nav-item-inactive'
                      }`}
                    >
                      <span className="[&>svg]:w-3.5 [&>svg]:h-3.5 xl:[&>svg]:w-4 xl:[&>svg]:h-4 flex items-center">
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}

                {/* Clients Dropdown */}
                <div className="relative" ref={clientsDropdownRef}>
                  <button
                    onClick={() => setIsClientsDropdownOpen(!isClientsDropdownOpen)}
                    className={`px-2 lg:px-2 xl:px-3 py-1.5 rounded-xl text-xs xl:text-sm font-semibold transition-all flex items-center gap-1 xl:gap-1.5 border whitespace-nowrap ${
                      isClientsActive
                        ? 'bg-[#16b296] text-white border-[#16b296] shadow-2xs'
                        : 'border-transparent nav-item-inactive'
                    }`}
                  >
                    <span className="[&>svg]:w-3.5 [&>svg]:h-3.5 xl:[&>svg]:w-4 xl:[&>svg]:h-4 flex items-center">
                      <Users className="w-4 h-4" />
                    </span>
                    <span>Clients</span>
                    <ChevronDown className={`w-3 h-3 xl:w-3.5 xl:h-3.5 transition-transform duration-200 ${isClientsDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isClientsDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-48 border rounded-2xl p-1.5 z-50 animate-in fade-in slide-in-from-top-1 overflow-hidden space-y-0.5 nav-dropdown-menu">
                      <button
                        onClick={() => handleTabClick('clients')}
                        className={`w-full px-3 py-2 text-xs font-semibold rounded-xl flex items-center gap-2.5 transition-colors ${
                          photographerTab === 'clients'
                            ? 'dropdown-item-active'
                            : 'dropdown-item-inactive'
                        }`}
                      >
                        <Users className="w-4 h-4 text-[#16b296]" />
                        Client Directory
                      </button>
                      <button
                        onClick={() => handleTabClick('client-signoff')}
                        className={`w-full px-3 py-2 text-xs font-semibold rounded-xl flex items-center gap-2.5 transition-colors ${
                          photographerTab === 'client-signoff'
                            ? 'dropdown-item-active'
                            : 'dropdown-item-inactive'
                        }`}
                      >
                        <FileCheck2 className="w-4 h-4 text-[#16b296]" />
                        Client Sign-off
                      </button>
                    </div>
                  )}
                </div>
              </nav>
            </div>

            {/* Right Controls */}
            <div className="flex shrink-0 justify-end items-center gap-1 sm:gap-1.5 xl:gap-2">
              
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
              <div className="relative" ref={profileDropdownRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full hover:bg-slate-100 transition-colors border border-slate-200/80 bg-slate-50/50"
                >
                  {photographerAvatar ? (
                    <img
                      src={photographerAvatar}
                      alt={userName || 'Alex Morgan'}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-emerald-500"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center ring-1 ring-emerald-500">
                      <User className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                    </div>
                  )}
                  <div className="hidden xl:flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-900 leading-tight">{userName || 'Alex Morgan'}</span>
                    <span className="text-[10px] text-emerald-700 font-semibold uppercase tracking-wider">Photographer</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 border rounded-2xl p-1.5 z-50 animate-in fade-in slide-in-from-top-1 overflow-hidden nav-dropdown-menu">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold dropdown-header-title">{userName || 'Alex Morgan'}</p>
                      <p className="text-[11px] opacity-70 truncate">{userEmail || 'admin@shootflow.com'}</p>
                    </div>

                    <div className="pt-1 space-y-0.5">
                      <button
                        onClick={() => {
                          handleTabClick('settings');
                          setIsProfileDropdownOpen(false);
                        }}
                        className="w-full px-3 py-2 text-xs font-medium text-left flex items-center gap-2 rounded-xl dropdown-item-inactive transition-colors"
                      >
                        <Settings className="w-4 h-4 opacity-70" />
                        Studio Settings
                      </button>

                      <button
                        onClick={() => {
                          handleTabClick('contact');
                          setIsProfileDropdownOpen(false);
                        }}
                        className="w-full px-3 py-2 text-xs font-medium text-left flex items-center gap-2 rounded-xl dropdown-item-inactive transition-colors"
                      >
                        <LifeBuoy className="w-4 h-4 opacity-70" />
                        Contact Us
                      </button>

                      <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          logout();
                        }}
                        className="w-full px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 text-left flex items-center gap-2 rounded-xl transition-colors"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        Sign Out
                      </button>
                    </div>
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
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-1">
            {primaryNavItems.map(item => (
              <button
                key={item.tab}
                onClick={() => handleTabClick(item.tab)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-3 ${
                  photographerTab === item.tab
                    ? 'bg-emerald-50 text-[#118C76] dark:bg-emerald-950/40 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 my-2">
              <div className="px-4 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Users className="w-3.5 h-3.5" />
                Clients
              </div>
              <button
                onClick={() => handleTabClick('clients')}
                className={`w-full pl-8 pr-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2.5 ${
                  photographerTab === 'clients'
                    ? 'bg-emerald-50 text-[#118C76] dark:bg-emerald-950/40 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Users className="w-4 h-4" />
                Client Directory
              </button>
              <button
                onClick={() => handleTabClick('client-signoff')}
                className={`w-full pl-8 pr-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2.5 ${
                  photographerTab === 'client-signoff'
                    ? 'bg-emerald-50 text-[#118C76] dark:bg-emerald-950/40 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <FileCheck2 className="w-4 h-4" />
                Client Sign-off
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between px-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1.5"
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
