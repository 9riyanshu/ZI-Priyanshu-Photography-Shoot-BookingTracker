import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Building2,
  Bell,
  ShieldCheck,
  Users,
  CheckCircle2,
  Save,
  Plus
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'studio' | 'notifications' | 'security' | 'team'>('studio');

  // Form states
  const [studioName, setStudioName] = useState(settings.studioName);
  const [email, setEmail] = useState(settings.email);
  const [phone, setPhone] = useState(settings.phone);
  const [timezone, setTimezone] = useState(settings.timezone);
  const [currency, setCurrency] = useState(settings.currency);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      studioName,
      email,
      phone,
      timezone,
      currency
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Studio Settings</h1>
        <p className="text-xs text-slate-500 font-medium">Manage studio preferences, notification alerts, and team permissions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Settings Left Tab Sidebar */}
        <div className="md:col-span-3 space-y-1 bg-white p-3 rounded-3xl border border-slate-200/90 shadow-2xs h-fit">
          {[
            { id: 'studio', label: 'Studio Info', icon: <Building2 className="w-4 h-4" /> },
            { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
            { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
            { id: 'security', label: 'Security & Auth', icon: <ShieldCheck className="w-4 h-4" /> },
            { id: 'team', label: 'Team Members', icon: <Users className="w-4 h-4" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full px-4 py-3 rounded-2xl text-xs font-bold text-left flex items-center gap-2.5 transition-all ${
                activeTab === tab.id
                  ? 'bg-[#16B296] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Settings Content Box */}
        <div className="md:col-span-9 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs space-y-6">
          
          {activeTab === 'studio' && (
            <form onSubmit={handleSave} className="space-y-4 max-w-xl text-xs">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Studio Information</h2>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Studio Name</label>
                <input
                  type="text"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Studio Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Timezone</label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  >
                    <option value="Asia/Singapore (GMT+8)">Asia/Singapore (GMT+8)</option>
                    <option value="America/New_York (EST)">America/New_York (EST)</option>
                    <option value="Europe/London (GMT)">Europe/London (GMT)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Default Currency</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296]"
                  >
                    <option value="SGD ($)">SGD ($)</option>
                    <option value="USD ($)">USD ($)</option>
                    <option value="EUR (€)">EUR (€)</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                {isSaved && (
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Settings saved successfully!
                  </span>
                )}
                <button
                  type="submit"
                  className="ml-auto px-6 py-2.5 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] shadow-xs flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {activeTab === 'team' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-lg font-bold text-slate-900">Team Members</h2>
                <button className="px-3 py-1.5 rounded-xl bg-[#16B296] text-white font-bold flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" />
                  Invite Member
                </button>
              </div>

              <div className="space-y-2">
                {settings.teamMembers.map(tm => (
                  <div key={tm.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900 block text-sm">{tm.name}</span>
                      <span className="text-slate-400">{tm.email}</span>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-[#118C76]">
                      {tm.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'profile' || activeTab === 'notifications' || activeTab === 'security') && (
            <div className="py-12 text-center text-slate-500 text-xs space-y-2">
              <CheckCircle2 className="w-8 h-8 text-[#16B296] mx-auto" />
              <p className="font-bold text-slate-800">Preferences Configured</p>
              <p className="text-slate-400">All security protocols and notification channels are active for {settings.studioName}.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
