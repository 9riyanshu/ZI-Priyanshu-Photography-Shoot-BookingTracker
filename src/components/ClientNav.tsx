import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ClientTab } from '../types';
import { Logo } from './Logo';
import { NotificationsDrawer } from './NotificationsDrawer';
import { GlobalSearchModal } from './GlobalSearchModal';
import { ThemeToggle } from './ThemeToggle';
import {
  Home,
  PlusCircle,
  CalendarCheck,
  ClipboardList,
  FolderKanban,
  User,
  Search,
  Bell,
  LogOut,
  Menu,
  X,
  ChevronDown,
  LifeBuoy
} from 'lucide-react';

export const ClientNav: React.FC = () => {
  const { clientTab, setClientTab, notifications, logout, userEmail, userName, clientAvatar } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const unreadNotifs = notifications.filter(
    n => n.recipientRole === 'CLIENT' && (!n.recipientEmail || n.recipientEmail === userEmail) && !n.read
  ).length;

  const navItems: { tab: ClientTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'dashboard', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { tab: 'my-bookings', label: 'My Bookings', icon: <ClipboardList className="w-4 h-4" /> },
    { tab: 'my-deliverables', label: 'My Deliverables', icon: <FolderKanban className="w-4 h-4" /> },
    { tab: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> }
  ];

  const handleTabClick = (tab: ClientTab) => {
    setClientTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-4 xl:px-8">
          <div className="flex items-center justify-between min-h-[4.5rem] lg:min-h-[4.75rem] xl:min-h-[5.5rem] py-2 lg:py-2.5 xl:py-3 gap-2">
            
            {/* Left: Brand Logo */}
            <div className="flex shrink-0 items-center gap-2 lg:gap-3 xl:gap-6">
              <button onClick={() => handleTabClick('dashboard')} className="focus:outline-none flex items-center">
                <Logo size="sm" />
              </button>
            </div>

            {/* Desktop Nav - Centered in remaining space on desktop/large screens */}
            <div className="hidden lg:flex flex-1 justify-center min-w-0 px-1 lg:px-2 xl:px-4">
              <nav className="flex items-center gap-0.5 lg:gap-1 xl:gap-1.5 p-1 rounded-2xl border shadow-sm backdrop-blur-xs navbar-option-wrapper max-w-full">
                {navItems.map(item => {
                  const isActive = clientTab === item.tab;
                  return (
                    <button
                      key={item.tab}
                      onClick={() => handleTabClick(item.tab)}
                      className={`px-2 lg:px-2.5 xl:px-3 py-1.5 rounded-xl text-xs xl:text-sm font-semibold transition-all flex items-center gap-1 xl:gap-1.5 border whitespace-nowrap ${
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
              </nav>
            </div>

            {/* Right Controls */}
            <div className="flex shrink-0 justify-end items-center gap-1 sm:gap-1.5 xl:gap-2">
              
              {/* Dark/Light mode switch */}
              <ThemeToggle />

              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Search my bookings & deliverables"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsNotifOpen(true)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors relative"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
                )}
              </button>

              {/* User profile dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pr-2.5 sm:pr-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50"
                >
                  {clientAvatar ? (
                    <img
                      src={clientAvatar}
                      alt={userName || 'Sarah Tan'}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-emerald-500"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center ring-1 ring-emerald-500">
                      <User className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                    </div>
                  )}
                  <div className="hidden xl:flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-tight">{userName || 'Sarah Tan'}</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Client Portal</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 border rounded-2xl p-1.5 z-50 animate-in fade-in slide-in-from-top-1 overflow-hidden nav-dropdown-menu">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold dropdown-header-title">{userName || 'Sarah Tan'}</p>
                      <p className="text-[11px] opacity-70 truncate">{userEmail || 'client@shootflow.com'}</p>
                    </div>

                    <div className="pt-1 space-y-0.5">
                      <button
                        onClick={() => {
                          handleTabClick('profile');
                          setIsProfileDropdownOpen(false);
                        }}
                        className="w-full px-3 py-2 text-xs font-medium text-left flex items-center gap-2 rounded-xl dropdown-item-inactive transition-colors"
                      >
                        <User className="w-4 h-4 opacity-70" />
                        My Profile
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

              {/* Mobile & Tablet menu toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

            </div>

          </div>
        </div>

        {/* Mobile & Tablet dropdown menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-1 shadow-lg">
            {navItems.map(item => (
              <button
                key={item.tab}
                onClick={() => handleTabClick(item.tab)}
                className={`w-full px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors ${
                  clientTab === item.tab
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-[#118C76] dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 px-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1.5 py-1"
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

