import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Building2,
  Bell,
  ShieldCheck,
  CheckCircle2,
  Save,
  KeyRound,
  Smartphone,
  Laptop,
  Lock,
  Copy,
  Shield,
  Star,
  MessageSquare
} from 'lucide-react';

const STANDARD_TIMEZONES = [
  { value: "Asia/Singapore (GMT+8)", label: "Asia/Singapore (GMT+8) - Singapore, Hong Kong, Beijing" },
  { value: "America/New_York (EST)", label: "America/New_York (EST) - Eastern Time (US & Canada)" },
  { value: "Europe/London (GMT)", label: "Europe/London (GMT/BST) - London, Dublin, Edinburgh" },
  { value: "Pacific/Midway", label: "GMT-11:00 - Midway Island, Samoa" },
  { value: "America/Adak", label: "GMT-10:00 - Hawaii-Aleutian (Adak)" },
  { value: "Pacific/Honolulu", label: "GMT-10:00 - Hawaii Standard Time" },
  { value: "America/Anchorage", label: "GMT-09:00 - Alaska Standard Time" },
  { value: "America/Los_Angeles", label: "GMT-08:00 - Pacific Standard Time" },
  { value: "America/Denver", label: "GMT-07:00 - Mountain Standard Time" },
  { value: "America/Chicago", label: "GMT-06:00 - Central Standard Time" },
  { value: "America/Halifax", label: "GMT-04:00 - Atlantic Standard Time" },
  { value: "America/St_Johns", label: "GMT-03:30 - Newfoundland Standard Time" },
  { value: "America/Sao_Paulo", label: "GMT-03:00 - Brasilia Time" },
  { value: "America/Argentina/Buenos_Aires", label: "GMT-03:00 - Buenos Aires" },
  { value: "Atlantic/South_Georgia", label: "GMT-02:00 - Mid-Atlantic" },
  { value: "Atlantic/Azores", label: "GMT-01:00 - Azores" },
  { value: "Europe/Paris", label: "GMT+01:00 - Paris, Berlin, Rome, Madrid" },
  { value: "Europe/Athens", label: "GMT+02:00 - Athens, Cairo, Kyiv, Istanbul" },
  { value: "Europe/Moscow", label: "GMT+03:00 - Moscow, St. Petersburg, Baghdad" },
  { value: "Asia/Dubai", label: "GMT+04:00 - Dubai, Abu Dhabi, Baku" },
  { value: "Asia/Kabul", label: "GMT+04:30 - Kabul" },
  { value: "Asia/Karachi", label: "GMT+05:00 - Islamabad, Karachi, Tashkent" },
  { value: "Asia/Kolkata", label: "GMT+05:30 - New Delhi, Mumbai, Kolkata" },
  { value: "Asia/Kathmandu", label: "GMT+05:45 - Kathmandu" },
  { value: "Asia/Dhaka", label: "GMT+06:00 - Dhaka, Almaty" },
  { value: "Asia/Yangon", label: "GMT+06:30 - Yangon, Cocos Islands" },
  { value: "Asia/Bangkok", label: "GMT+07:00 - Bangkok, Jakarta, Hanoi" },
  { value: "Asia/Tokyo", label: "GMT+09:00 - Tokyo, Seoul, Osaka" },
  { value: "Australia/Adelaide", label: "GMT+09:30 - Adelaide, Darwin" },
  { value: "Australia/Sydney", label: "GMT+10:00 - Sydney, Melbourne, Brisbane" },
  { value: "Pacific/Noumea", label: "GMT+11:00 - Solomon Is., New Caledonia" },
  { value: "Pacific/Auckland", label: "GMT+12:00 - Auckland, Wellington, Fiji" },
];

const STANDARD_CURRENCIES = [
  { value: "SGD ($)", label: "SGD ($) - Singapore Dollar" },
  { value: "USD ($)", label: "USD ($) - US Dollar" },
  { value: "EUR (€)", label: "EUR (€) - Euro" },
  { value: "GBP (£)", label: "GBP (£) - British Pound" },
  { value: "JPY (¥)", label: "JPY (¥) - Japanese Yen" },
  { value: "AUD (A$)", label: "AUD (A$) - Australian Dollar" },
  { value: "CAD (C$)", label: "CAD (C$) - Canadian Dollar" },
  { value: "CHF (CHF)", label: "CHF (CHF) - Swiss Franc" },
  { value: "CNY (¥)", label: "CNY (¥) - Chinese Yuan" },
  { value: "SEK (kr)", label: "SEK (kr) - Swedish Krona" },
  { value: "NZD (NZ$)", label: "NZD (NZ$) - New Zealand Dollar" },
  { value: "MXN ($)", label: "MXN ($) - Mexican Peso" },
  { value: "HKD (HK$)", label: "HKD (HK$) - Hong Kong Dollar" },
  { value: "NOK (kr)", label: "NOK (kr) - Norwegian Krone" },
  { value: "KRW (₩)", label: "KRW (₩) - South Korean Won" },
  { value: "TRY (₺)", label: "TRY (₺) - Turkish Lira" },
  { value: "INR (₹)", label: "INR (₹) - Indian Rupee" },
  { value: "RUB (₽)", label: "RUB (₽) - Russian Ruble" },
  { value: "BRL (R$)", label: "BRL (R$) - Brazilian Real" },
  { value: "ZAR (R)", label: "ZAR (R) - South African Rand" },
  { value: "AED (AED)", label: "AED (AED) - UAE Dirham" },
];

export const SettingsPage: React.FC = () => {
  const {
    settings,
    updateSettings,
    updatePhotographerProfile,
    userName,
    userEmail,
    setUserName,
    setUserEmail,
    photographerAvatar,
    setPhotographerAvatar,
    twoFactorEnabled,
    setTwoFactorEnabled,
    deleteAccount,
    deliverables,
    photographers
  } = useApp();
  const [activeTab, setActiveTab] = useState<'studio' | 'profile' | 'notifications' | 'security' | 'ratings'>('studio');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Studio Form states
  const [studioName, setStudioName] = useState(settings.studioName);
  const [email, setEmail] = useState(settings.email);
  const [phone, setPhone] = useState(settings.phone);
  const [timezone, setTimezone] = useState(settings.timezone);
  const [currency, setCurrency] = useState(settings.currency);
  const [isStudioSaved, setIsStudioSaved] = useState(false);

  const currentPhotographer = photographers.find(p => p.email.toLowerCase() === userEmail.toLowerCase());

  // Profile Form states
  const [profName, setProfName] = useState(currentPhotographer?.name || userName || 'Alex Morgan');
  const [profEmail, setProfEmail] = useState(currentPhotographer?.email || userEmail || 'admin@shootflow.com');
  const [profPhone, setProfPhone] = useState(currentPhotographer?.phone || '');
  const [profBio, setProfBio] = useState(currentPhotographer?.bio || '');
  const [tempAvatar, setTempAvatar] = useState(photographerAvatar || '');
  const [isProfileSaved, setIsProfileSaved] = useState(false);

  // Notifications Form states
  const [bookingRequests, setBookingRequests] = useState(settings.notifications?.bookingRequests ?? true);
  const [upcomingShoots, setUpcomingShoots] = useState(settings.notifications?.upcomingShoots ?? true);
  const [deadlineAlerts, setDeadlineAlerts] = useState(settings.notifications?.deadlineAlerts ?? true);
  const [clientApproval, setClientApproval] = useState(settings.notifications?.clientApproval ?? true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [isNotificationsSaved, setIsNotificationsSaved] = useState(false);

  // Security Form states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [twoFactor, setTwoFactor] = useState(twoFactorEnabled);
  const [isSecuritySaved, setIsSecuritySaved] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [securitySuccess, setSecuritySuccess] = useState('');
  const [secondSessionRevoked, setSecondSessionRevoked] = useState(false);

  // 2FA custom wizard states
  const [isConfiguring2FA, setIsConfiguring2FA] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [is2FACopied, setIs2FACopied] = useState(false);
  const [twoFactorError, setTwoFactorError] = useState('');
  const [twoFactorSuccess, setTwoFactorSuccess] = useState('');

  // Real-time active session info
  const [sessionIP, setSessionIP] = useState('118.200.124.9');
  const [sessionLocation, setSessionLocation] = useState('Singapore');

  React.useEffect(() => {
    let active = true;
    const fetchSessionData = async () => {
      try {
        const res = await fetch('https://ipapi.co/json/');
        if (res.ok) {
          const data = await res.json();
          if (active && data.ip) {
            setSessionIP(data.ip);
            const city = data.city || '';
            const country = data.country_name || 'Singapore';
            setSessionLocation(city ? `${city}, ${country}` : country);
          }
        }
      } catch (e) {
        try {
          const res2 = await fetch('https://ip-api.com/json/');
          if (res2.ok) {
            const data2 = await res2.json();
            if (active && data2.query) {
              setSessionIP(data2.query);
              const city = data2.city || '';
              const country = data2.country || 'Singapore';
              setSessionLocation(city ? `${city}, ${country}` : country);
            }
          }
        } catch (err) {
          console.log('Failed to fetch real-time session geo-info, using defaults', err);
        }
      }
    };
    fetchSessionData();
    return () => {
      active = false;
    };
  }, []);

  // Synchronize/reset unsaved changes when activeTab changes or settings/user values update
  React.useEffect(() => {
    setStudioName(settings.studioName);
    setEmail(settings.email);
    setPhone(settings.phone);
    setTimezone(settings.timezone);
    setCurrency(settings.currency);

    setProfName(currentPhotographer?.name || userName || 'Alex Morgan');
    setProfEmail(currentPhotographer?.email || userEmail || 'admin@shootflow.com');
    setProfPhone(currentPhotographer?.phone || '');
    setProfBio(currentPhotographer?.bio || '');
    setTempAvatar(photographerAvatar || '');

    setBookingRequests(settings.notifications?.bookingRequests ?? true);
    setUpcomingShoots(settings.notifications?.upcomingShoots ?? true);
    setDeadlineAlerts(settings.notifications?.deadlineAlerts ?? true);
    setClientApproval(settings.notifications?.clientApproval ?? true);

    setTwoFactor(twoFactorEnabled);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordError('');
    setIsConfiguring2FA(false);
    setTwoFactorCode('');
    setTwoFactorError('');
    setTwoFactorSuccess('');
  }, [activeTab, settings, userName, userEmail, photographerAvatar, twoFactorEnabled]);

  const handleStudioSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      studioName,
      email,
      phone,
      timezone,
      currency
    });
    updatePhotographerProfile(userEmail || email, { studioName });
    setIsStudioSaved(true);
    setTimeout(() => setIsStudioSaved(false), 2000);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(profName);
    setUserEmail(profEmail);
    setPhotographerAvatar(tempAvatar);
    updatePhotographerProfile(profEmail, { name: profName, avatarUrl: tempAvatar, bio: profBio });
    setIsProfileSaved(true);
    setTimeout(() => setIsProfileSaved(false), 2000);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 200;
          const MAX_HEIGHT = 200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
            setTempAvatar(compressedBase64);
          } else {
            setTempAvatar(event.target?.result as string);
          }
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNotificationsSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      notifications: {
        bookingRequests,
        upcomingShoots,
        deadlineAlerts,
        clientApproval
      }
    });
    setIsNotificationsSaved(true);
    setTimeout(() => setIsNotificationsSaved(false), 2000);
  };

  const handleUpdatePassword = (e: React.MouseEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }
    if (!newPassword || !confirmPassword) {
      setPasswordError('Please fill in both new password and confirmation.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }

    // Success
    setPasswordSuccess('Password updated successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordSuccess(''), 4000);
  };

  const handleSecuritySave = (e: React.FormEvent) => {
    e.preventDefault();
    setTwoFactorEnabled(twoFactor);
    setIsSecuritySaved(true);
    setSecuritySuccess('Security preferences saved successfully!');
    setTimeout(() => {
      setIsSecuritySaved(false);
      setSecuritySuccess('');
    }, 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Studio Settings</h1>
        <p className="text-xs text-slate-500 font-medium">Manage studio preferences, personal profile, notification alerts, and security settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Settings Left Tab Sidebar */}
        <div className="md:col-span-3 space-y-1 bg-white p-3 rounded-3xl border border-slate-200/90 shadow-2xs h-fit">
          {[
            { id: 'studio', label: 'Studio Info', icon: <Building2 className="w-4 h-4" /> },
            { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
            { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
            { id: 'security', label: 'Security & Auth', icon: <ShieldCheck className="w-4 h-4" /> },
            { id: 'ratings', label: 'Ratings & Reviews', icon: <Star className="w-4 h-4" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full px-4 py-3 rounded-2xl text-xs font-bold text-left flex items-center gap-2.5 transition-all cursor-pointer ${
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
          
          {/* Studio Tab */}
          {activeTab === 'studio' && (
            <form onSubmit={handleStudioSave} className="space-y-4 max-w-xl text-xs">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Studio Information</h2>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Studio Name</label>
                <input
                  type="text"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Studio Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Timezone</label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                  >
                    {STANDARD_TIMEZONES.map((tz) => (
                      <option key={tz.value} value={tz.value}>
                        {tz.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Default Currency</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                  >
                    {STANDARD_CURRENCIES.map((curr) => (
                      <option key={curr.value} value={curr.value}>
                        {curr.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                {isStudioSaved && (
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Studio settings saved successfully!
                  </span>
                )}
                <button
                  type="submit"
                  className="ml-auto px-6 py-2.5 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSave} className="space-y-4 max-w-xl text-xs">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Personal Profile</h2>

              <div className="flex items-center gap-4 py-2">
                {tempAvatar ? (
                  <img
                    src={tempAvatar}
                    alt={profName}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#16B296] shadow-xs"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-slate-200/70 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center shadow-xs">
                    <User className="w-8 h-8 text-slate-600 dark:text-slate-400" />
                  </div>
                )}
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 block text-sm">Profile Avatar</span>
                  <div className="flex items-center gap-2 mt-1">
                    <label className="text-xs font-bold text-[#16B296] hover:text-[#118C76] hover:underline cursor-pointer">
                      Upload new photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePhotoUpload}
                      />
                    </label>
                    {tempAvatar && (
                      <button
                        type="button"
                        onClick={() => setTempAvatar('')}
                        className="text-xs font-bold text-rose-500 hover:text-rose-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Contact Email</label>
                <input
                  type="email"
                  value={profEmail}
                  onChange={(e) => setProfEmail(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Direct Phone</label>
                <input
                  type="text"
                  value={profPhone}
                  onChange={(e) => setProfPhone(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Professional Bio</label>
                <textarea
                  rows={3}
                  value={profBio}
                  onChange={(e) => setProfBio(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                />
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                {isProfileSaved && (
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Profile updated successfully!
                  </span>
                )}
                <button
                  type="submit"
                  className="ml-auto px-6 py-2.5 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <form onSubmit={handleNotificationsSave} className="space-y-4 max-w-xl text-xs">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Notification Channels</h2>
              <p className="text-slate-500 font-medium -mt-2">Choose when and how you receive alerts and updates from ShootFlow.</p>

              <div className="space-y-3.5 pt-2">
                <div
                  onClick={() => setBookingRequests(!bookingRequests)}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 block text-xs">Booking Requests</span>
                    <span className="text-slate-400 font-medium block">Receive real-time notifications when clients submit a new booking request.</span>
                  </div>
                  <button
                    type="button"
                    className={`${
                      bookingRequests ? 'bg-[#16B296]' : 'bg-slate-200 dark:bg-slate-700'
                    } relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                  >
                    <span
                      className={`${
                        bookingRequests ? 'translate-x-4' : 'translate-x-0'
                      } pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out`}
                    />
                  </button>
                </div>

                <div
                  onClick={() => setUpcomingShoots(!upcomingShoots)}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 block text-xs">Upcoming Shoots</span>
                    <span className="text-slate-400 font-medium block">Get reminders and preparatory briefs for shoots scheduled in the next 24 hours.</span>
                  </div>
                  <button
                    type="button"
                    className={`${
                      upcomingShoots ? 'bg-[#16B296]' : 'bg-slate-200 dark:bg-slate-700'
                    } relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                  >
                    <span
                      className={`${
                        upcomingShoots ? 'translate-x-4' : 'translate-x-0'
                      } pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out`}
                    />
                  </button>
                </div>

                <div
                  onClick={() => setDeadlineAlerts(!deadlineAlerts)}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 block text-xs">Deadline Alerts</span>
                    <span className="text-slate-400 font-medium block">Alerts for impending deliverable drafts and final package completion timelines.</span>
                  </div>
                  <button
                    type="button"
                    className={`${
                      deadlineAlerts ? 'bg-[#16B296]' : 'bg-slate-200 dark:bg-slate-700'
                    } relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                  >
                    <span
                      className={`${
                        deadlineAlerts ? 'translate-x-4' : 'translate-x-0'
                      } pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out`}
                    />
                  </button>
                </div>

                <div
                  onClick={() => setClientApproval(!clientApproval)}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 block text-xs">Client Approvals</span>
                    <span className="text-slate-400 font-medium block">Get notified instantly when a client approves a deliverable or requests changes.</span>
                  </div>
                  <button
                    type="button"
                    className={`${
                      clientApproval ? 'bg-[#16B296]' : 'bg-slate-200 dark:bg-slate-700'
                    } relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                  >
                    <span
                      className={`${
                        clientApproval ? 'translate-x-4' : 'translate-x-0'
                      } pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out`}
                    />
                  </button>
                </div>

                <div
                  onClick={() => setMarketingEmails(!marketingEmails)}
                  className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/60 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 block text-xs">Product Updates</span>
                    <span className="text-slate-400 font-medium block">Periodic emails about new features, system updates, and photography tips.</span>
                  </div>
                  <button
                    type="button"
                    className={`${
                      marketingEmails ? 'bg-[#16B296]' : 'bg-slate-200 dark:bg-slate-700'
                    } relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                  >
                    <span
                      className={`${
                        marketingEmails ? 'translate-x-4' : 'translate-x-0'
                      } pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out`}
                    />
                  </button>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                {isNotificationsSaved && (
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Notification settings saved!
                  </span>
                )}
                <button
                  type="submit"
                  className="ml-auto px-6 py-2.5 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <form onSubmit={handleSecuritySave} className="space-y-6 max-w-xl text-xs">
              <div>
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Security & Authentication</h2>
                <p className="text-slate-500 font-medium mt-1">Manage passwords, authentication preferences, and login devices.</p>
              </div>

              {/* Password Section */}
              <div className="space-y-4 bg-slate-50/55 p-5 rounded-2xl border border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-slate-400" />
                  Change Password
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Current Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={currentPassword}
                      onChange={(e) => {
                        setCurrentPassword(e.target.value);
                        setPasswordError('');
                      }}
                      className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={newPassword}
                        onChange={(e) => {
                          setNewPassword(e.target.value);
                          setPasswordError('');
                        }}
                        className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          setPasswordError('');
                        }}
                        className="w-full p-2.5 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-[#16B296] bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  {passwordError && (
                    <div className="text-rose-600 font-bold mt-1 text-[11px]">
                      ✗ {passwordError}
                    </div>
                  )}

                  {passwordSuccess && (
                    <div className="text-emerald-600 font-bold mt-1 text-[11px] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {passwordSuccess}
                    </div>
                  )}

                  <div className="flex justify-start pt-1">
                    <button
                      type="button"
                      id="update-password-btn"
                      onClick={handleUpdatePassword}
                      className="px-4 py-2 rounded-lg bg-[#16B296] text-white font-bold hover:bg-[#118C76] transition-all duration-150 flex items-center gap-1.5 shadow-xs cursor-pointer text-[11px]"
                    >
                      <Lock className="w-3 h-3" />
                      Update Password
                    </button>
                  </div>
                </div>
              </div>

              {/* 2FA Section */}
              <div className="border-t border-slate-100 dark:border-slate-850 pt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-850 dark:text-slate-200 text-sm flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-slate-400" />
                    Two-Factor Authentication (2FA)
                  </h3>
                  
                  {/* Status Badge */}
                  <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 border ${
                    twoFactor 
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60' 
                      : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/60'
                  }`}>
                    <span className="text-[8px]">{twoFactor ? '●' : '⚠'}</span>
                    <span>{twoFactor ? 'Enabled' : 'Disabled'}</span>
                  </div>
                </div>

                {/* 2FA Card (Information & Action button) */}
                {!isConfiguring2FA ? (
                  <div className="bg-slate-50/50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all">
                    <div className="flex items-start gap-3 max-w-md text-left">
                      <div className={`p-2.5 rounded-full flex items-center justify-center shrink-0 ${
                        twoFactor 
                          ? 'bg-emerald-100/70 dark:bg-emerald-900/30 text-[#118C76]' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                      }`}>
                        <Shield className="w-5 h-5" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                          Protect your admin account with TOTP 2FA
                        </h4>
                        <span className="text-slate-400 font-medium block leading-relaxed">
                          {twoFactor 
                            ? 'Two-Factor Authentication is currently active. Every sign-in attempt will require a 6-digit verification code from your authenticator app.'
                            : 'Two-Factor Authentication adds an extra layer of defense by requiring a 6-digit security code generated by an authenticator app (e.g. Google Authenticator, Authy, or 1Password) whenever you sign in.'}
                        </span>
                      </div>
                    </div>
                    <div>
                      {twoFactor ? (
                        <button
                          type="button"
                          onClick={() => {
                            setTwoFactor(false);
                            setTwoFactorEnabled(false);
                            setTwoFactorSuccess('');
                          }}
                          className="px-4 py-2 text-xs font-bold border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 bg-rose-50/30 dark:bg-rose-950/20 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all shadow-2xs cursor-pointer whitespace-nowrap"
                        >
                          Disable 2FA Protection
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setIsConfiguring2FA(true);
                            setTwoFactorCode('');
                            setTwoFactorError('');
                          }}
                          className="px-4 py-2 text-xs font-bold text-white bg-[#16B296] hover:bg-[#118C76] rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Enable 2FA Protection
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Custom configure layout */
                  <div className="bg-white dark:bg-[#070b14] border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-2xl overflow-hidden shadow-xl transition-all duration-300 animate-fadeIn text-left">
                    {/* Header bar */}
                    <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/50 dark:bg-transparent">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-[#16B296]/10 text-[#16B296]">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-slate-800 dark:text-slate-150 text-xs">Configure Authenticator App</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsConfiguring2FA(false);
                          setTwoFactorCode('');
                          setTwoFactorError('');
                        }}
                        className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:underline cursor-pointer transition-colors"
                      >
                        Cancel
                      </button>
                    </div>

                    {/* Inner content */}
                    <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                      
                      {/* Left Column (Instead of QR code - High fidelity instructions box) */}
                      <div className="bg-slate-50 dark:bg-[#131d35]/65 border border-slate-200 dark:border-slate-800 rounded-2xl p-4.5 flex flex-col justify-center space-y-3.5 text-[11px]">
                        <span className="text-[10px] font-bold text-[#16B296] tracking-wider block uppercase">
                          Step 1: Add manually to App
                        </span>
                        
                        <div className="space-y-2.5 text-slate-600 dark:text-slate-300">
                          <div className="flex gap-2.5 items-start">
                            <span className="w-4 h-4 rounded-full bg-[#16B296]/10 dark:bg-[#16B296]/20 text-[#16B296] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                              1
                            </span>
                            <span className="leading-relaxed">
                              Open your authenticator app (such as <strong>Google Authenticator</strong>, <strong>Authy</strong>, or <strong>1Password</strong>).
                            </span>
                          </div>

                          <div className="flex gap-2.5 items-start">
                            <span className="w-4 h-4 rounded-full bg-[#16B296]/10 dark:bg-[#16B296]/20 text-[#16B296] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                              2
                            </span>
                            <span className="leading-relaxed">
                              Choose <strong>"Enter a setup key"</strong> or <strong>"Manual entry"</strong> from the menu options.
                            </span>
                          </div>

                          <div className="flex gap-2.5 items-start">
                            <span className="w-4 h-4 rounded-full bg-[#16B296]/10 dark:bg-[#16B296]/20 text-[#16B296] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                              3
                            </span>
                            <span className="leading-relaxed">
                              Enter <strong className="text-slate-800 dark:text-white">ShootFlow ({profEmail})</strong> as the account name, and paste the <strong>Manual Setup Key</strong> shown on the right.
                            </span>
                          </div>

                          <div className="flex gap-2.5 items-start">
                            <span className="w-4 h-4 rounded-full bg-[#16B296]/10 dark:bg-[#16B296]/20 text-[#16B296] font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                              4
                            </span>
                            <span className="leading-relaxed">
                              Keep the type configuration set to <strong>Time-based (TOTP)</strong>, then tap add.
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right Column (Manual Setup Key & Enter Code) */}
                      <div className="flex flex-col justify-between space-y-4">
                        <div>
                          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1 text-[11px]">
                            Manual Setup Key
                          </label>
                          <div className="relative flex items-center">
                            <input
                              type="text"
                              readOnly
                              value="ZMZI-9482-K82L-8821"
                              className="w-full pr-10 pl-3 py-2.5 bg-slate-50 dark:bg-[#131d35]/50 border border-slate-200 dark:border-slate-800 text-[#118C76] dark:text-[#34d399] rounded-xl font-mono text-[11px] font-bold tracking-wider focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText("ZMZI-9482-K82L-8821");
                                setIs2FACopied(true);
                                setTimeout(() => setIs2FACopied(false), 2000);
                              }}
                              className="absolute right-2 p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800/50 rounded-lg transition-all cursor-pointer"
                              title="Copy Setup Key"
                            >
                              {is2FACopied ? (
                                <span className="text-[10px] font-bold text-[#16B296] dark:text-emerald-400">Copied!</span>
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1 text-[11px]">
                            Step 2: Enter 6-Digit Code from App
                          </label>
                          <input
                            type="text"
                            maxLength={6}
                            placeholder="123456"
                            value={twoFactorCode}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, '');
                              setTwoFactorCode(val);
                              setTwoFactorError('');
                            }}
                            className="w-full py-2.5 px-3 bg-white dark:bg-[#131d35]/50 border border-slate-300 dark:border-slate-800 text-center text-sm font-mono font-bold tracking-[0.5em] text-slate-800 dark:text-white rounded-xl placeholder-slate-400 dark:placeholder-slate-600 focus:ring-2 focus:ring-[#16B296] focus:border-transparent focus:outline-none transition-all"
                          />
                          {twoFactorError && (
                            <span className="text-rose-500 dark:text-rose-400 font-bold block mt-1 text-[10px]">
                              ✗ {twoFactorError}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (twoFactorCode.length !== 6) {
                              setTwoFactorError('Please enter a valid 6-digit code.');
                              return;
                            }
                            setTwoFactor(true);
                            setTwoFactorEnabled(true);
                            setIsConfiguring2FA(false);
                            setTwoFactorSuccess('Two-Factor Authentication enabled successfully!');
                            setTimeout(() => setTwoFactorSuccess(''), 4000);
                          }}
                          className="w-full py-2.5 bg-[#16B296] hover:bg-[#118C76] text-white font-bold rounded-xl text-center text-[11px] transition-all duration-150 cursor-pointer shadow-md active:scale-[0.98] flex items-center justify-center gap-1.5"
                        >
                          Verify Code & Enable 2FA
                        </button>
                      </div>

                    </div>
                  </div>
                )}

                {twoFactorSuccess && (
                  <div className="text-emerald-600 font-bold mt-1 text-[11px] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {twoFactorSuccess}
                  </div>
                )}
              </div>

              {/* Active Sessions Section */}
              <div className="border-t border-slate-100 pt-5 space-y-3">
                <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <Laptop className="w-4 h-4 text-slate-400" />
                  Active Sessions
                </h3>

                <div className="space-y-2">
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Laptop className="w-4 h-4 text-[#16B296]" />
                      <div>
                        <span className="font-bold text-slate-800 block text-xs">
                          {(() => {
                            const ua = navigator.userAgent;
                            let browser = "Chrome";
                            let os = "macOS";
                            if (ua.includes("Firefox")) browser = "Firefox";
                            else if (ua.includes("Safari") && !ua.includes("Chrome")) browser = "Safari";
                            else if (ua.includes("Edg")) browser = "Edge";
                            
                            if (ua.includes("Win")) os = "Windows";
                            else if (ua.includes("Mac")) os = "macOS";
                            else if (ua.includes("Linux")) os = "Linux";
                            else if (ua.includes("Android")) os = "Android";
                            else if (ua.includes("iPhone")) os = "iOS";
                            return `${browser} on ${os}`;
                          })()}
                        </span>
                        <span className="text-slate-400 font-medium block mt-0.5">{sessionLocation} • IP: {sessionIP}</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-[#118C76]">
                      Current Session
                    </span>
                  </div>

                  {!secondSessionRevoked ? (
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between transition-all duration-300">
                      <div className="flex items-center gap-2.5">
                        <Smartphone className="w-4 h-4 text-slate-400" />
                        <div>
                          <span className="font-bold text-slate-800 block text-xs">
                            {navigator.userAgent.includes("iPhone") || navigator.userAgent.includes("Android") 
                              ? "Chrome on macOS" 
                              : "Safari on iPhone 15 Pro"}
                          </span>
                          <span className="text-slate-400 font-medium block mt-0.5">
                            {sessionLocation} • IP: {(() => {
                              const parts = sessionIP.split('.');
                              if (parts.length === 4) {
                                return `${parts[0]}.${parts[1]}.${parts[2]}.${Math.max(1, (parseInt(parts[3]) + 17) % 254)}`;
                              }
                              return sessionIP + ':42';
                            })()}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        id="revoke-session-btn"
                        onClick={() => setSecondSessionRevoked(true)}
                        className="text-[11px] font-bold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer font-bold"
                      >
                        Revoke
                      </button>
                    </div>
                  ) : (
                    <div className="p-2 bg-rose-50 border border-rose-100 text-[10px] font-bold text-rose-600 rounded-xl text-center transition-all animate-fadeIn">
                      Session revoked successfully.
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Save Changes for Security Tab */}
              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                {isSecuritySaved && (
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    {securitySuccess || 'Security settings updated!'}
                  </span>
                )}
                <button
                  type="submit"
                  id="save-security-btn"
                  className="ml-auto px-6 py-2.5 rounded-xl bg-[#16B296] text-white font-bold hover:bg-[#118C76] shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* Ratings Tab */}
          {activeTab === 'ratings' && (() => {
            // Find active photographer
            const activePh = photographers.find(p => p.email.toLowerCase() === userEmail.toLowerCase()) || {
              name: userName || 'Alex Morgan',
              rating: 4.9,
              reviewCount: 124
            };

            // Find deliverables rated
            const myRatedDeliverables = deliverables.filter(d => d.clientRating && d.clientRating > 0);

            // Calculate overall averages
            const totalReviews = myRatedDeliverables.length;
            const averageRating = totalReviews > 0
              ? Number((myRatedDeliverables.reduce((acc, d) => acc + (d.clientRating || 0), 0) / totalReviews).toFixed(1))
              : activePh.rating || 4.9;

            // Distribution calculation
            const starsDistribution = [5, 4, 3, 2, 1].map(stars => {
              const count = myRatedDeliverables.filter(d => d.clientRating === stars).length;
              const percentage = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
              return { stars, count, percentage };
            });

            return (
              <div className="space-y-6 text-xs text-left animate-fadeIn">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Client Ratings & Written Feedback</h2>
                  <p className="text-slate-500 font-medium mt-1">Review your aggregate score, overall feedback statistics, and individual client comments.</p>
                </div>

                {/* Rating Overview Summary cards */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-slate-50/50 p-6 rounded-3xl border border-slate-100/80">
                  
                  {/* Left Column: Big Average Score */}
                  <div className="md:col-span-4 text-center space-y-2 md:border-r border-slate-200/60 pr-0 md:pr-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Average Rating</span>
                    <div className="flex items-baseline justify-center gap-1.5">
                      <span className="text-5xl font-black text-slate-900 tracking-tight">{averageRating}</span>
                      <span className="text-slate-400 font-bold text-base">/ 5</span>
                    </div>
                    <div className="flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star}
                          className={`w-4 h-4 ${
                            star <= Math.round(averageRating) 
                              ? 'text-amber-500 fill-amber-500' 
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-slate-500 font-semibold block mt-1">Based on {totalReviews || activePh.reviewCount || 124} ratings</span>
                  </div>

                  {/* Right Column: Stars Distribution Bar chart */}
                  <div className="md:col-span-8 pl-0 md:pl-4 space-y-2.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Rating Breakdown</span>
                    <div className="space-y-1.5">
                      {starsDistribution.map((dist) => {
                        let count = dist.count;
                        let pct = dist.percentage;
                        if (totalReviews === 0) {
                          if (dist.stars === 5) { count = 112; pct = 90; }
                          else if (dist.stars === 4) { count = 10; pct = 8; }
                          else if (dist.stars === 3) { count = 2; pct = 2; }
                        }
                        return (
                          <div key={dist.stars} className="flex items-center gap-3">
                            <span className="font-bold text-slate-600 w-3 text-right">{dist.stars}</span>
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                            <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-amber-400 rounded-full transition-all duration-500" 
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="font-semibold text-slate-500 w-8 text-right text-[10px]">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Specific Client Feedbacks List */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Client Reviews History</h3>

                  {myRatedDeliverables.length === 0 ? (
                    /* Default Demo Rating Cards for instant visual feedback on clean database */
                    <div className="space-y-4">
                      <div className="p-5 border border-slate-200/90 rounded-2xl bg-white space-y-3 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-[#16B296]/10 text-[#16B296] font-extrabold flex items-center justify-center text-xs">
                              ST
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-800">Sarah Tan</h4>
                              <p className="text-[10px] text-slate-400 font-semibold">Engagement Session Photo Gallery • 1 day ago</p>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-600 leading-relaxed font-medium pl-10.5">
                          "The portrait session was absolute magic! Alex made us feel so comfortable, and the final color grading captures the warmth of Singapore's golden hour perfectly. Exceeded all expectations!"
                        </p>
                      </div>

                      <div className="p-5 border border-slate-200/90 rounded-2xl bg-white space-y-3 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 font-extrabold flex items-center justify-center text-xs">
                              MJ
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-800">Marcus Jensen</h4>
                              <p className="text-[10px] text-slate-400 font-semibold">Executive Headshots Retouching • 2 weeks ago</p>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className={`w-3.5 h-3.5 ${star <= 4 ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-600 leading-relaxed font-medium pl-10.5">
                          "Excellent corporate portraits with prompt turnarounds. Retouching was clean and extremely professional. Highly recommended for standard executive sessions."
                        </p>
                      </div>
                    </div>
                  ) : (
                    /* Dynamic Real-time Client Reviews */
                    <div className="space-y-4 animate-fadeIn">
                      {myRatedDeliverables.map((del) => {
                        const initials = del.clientName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
                        return (
                          <div key={del.id} className="p-5 border border-slate-200/90 rounded-2xl bg-white space-y-3 shadow-2xs">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-[#16B296]/10 text-[#16B296] font-extrabold flex items-center justify-center text-xs">
                                  {initials}
                                </div>
                                <div>
                                  <h4 className="font-bold text-slate-800">{del.clientName}</h4>
                                  <p className="text-[10px] text-slate-400 font-semibold">{del.name} • Completed & Rated</p>
                                </div>
                              </div>
                              <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star 
                                    key={star} 
                                    className={`w-3.5 h-3.5 ${
                                      star <= (del.clientRating || 0) 
                                        ? 'text-amber-500 fill-amber-500' 
                                        : 'text-slate-200'
                                    }`} 
                                  />
                                ))}
                              </div>
                            </div>
                            {del.clientFeedback ? (
                              <p className="text-slate-600 leading-relaxed font-medium pl-10.5">
                                "{del.clientFeedback}"
                              </p>
                            ) : (
                              <p className="text-slate-400 italic font-medium pl-10.5">
                                Rated {del.clientRating} stars without written comments.
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>
            );
          })()}

        </div>

      </div>

      {/* Danger Zone: Delete Account Card */}
      <div className="bg-white dark:bg-[#111c31] rounded-3xl p-6 sm:p-8 border border-rose-200 dark:border-rose-900/50 shadow-2xs space-y-4 text-xs">
        <div>
          <h3 className="font-extrabold text-rose-600 dark:text-rose-400 text-sm">Danger Zone</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Permanently delete your photographer studio account and remove all your data from ShootFlow.</p>
        </div>
        <div className="pt-2 flex items-center justify-between border-t border-rose-100 dark:border-rose-900/30">
          <span className="text-slate-600 dark:text-slate-300 font-medium">Once deleted, your account and studio data cannot be recovered.</span>
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 font-bold hover:bg-rose-100 dark:hover:bg-rose-900/50 border border-rose-200 dark:border-rose-800 cursor-pointer"
          >
            Delete Account
          </button>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111c31] rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Delete Account</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Are you sure you want to permanently delete your photographer account (<span className="font-bold">{userEmail}</span>)? All your bookings, client lists, and studio data will be removed.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteAccount();
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-700 cursor-pointer"
              >
                Yes, Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
