import React, { useState } from 'react';
import { X, User, Plus, ArrowRight, ShieldCheck, AlertCircle, Trash2 } from 'lucide-react';
import { UserRole, getUserRoleByEmail, registerEmail, getRegisteredAccounts, deleteAccountEmail } from './authUtils';

interface SocialAuthModalProps {
  isOpen: boolean;
  provider: 'google' | 'apple' | null;
  targetRole: UserRole;
  onClose: () => void;
  onSuccess: (email: string, name: string) => void;
}

export const SocialAuthModal: React.FC<SocialAuthModalProps> = ({
  isOpen,
  provider,
  targetRole,
  onClose,
  onSuccess,
}) => {
  if (!isOpen || !provider) return null;

  const [customEmail, setCustomEmail] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [error, setError] = useState('');
  const [trigger, setTrigger] = useState(0);

  const isGoogle = provider === 'google';
  const providerName = isGoogle ? 'Google' : 'Apple';
  const roleLabel = targetRole === 'PHOTOGRAPHER' ? 'Photographer' : 'User (Client)';
  const opposingRoleLabel = targetRole === 'PHOTOGRAPHER' ? 'User (Client)' : 'Photographer';

  // Get suggested emails for this provider or role
  const existingAccounts = getRegisteredAccounts();
  
  // Track removed accounts in localStorage
  const getRemovedAccounts = (): string[] => {
    try {
      const removed = localStorage.getItem('shootflow_removed_accounts');
      return removed ? JSON.parse(removed) : [];
    } catch (e) {
      return [];
    }
  };

  const removedAccounts = getRemovedAccounts();

  const sampleAccounts = [
    {
      name: isGoogle ? 'Alex Morgan' : 'Alex M.',
      email: isGoogle ? `alex.studio@gmail.com` : `alex.m@icloud.com`,
      avatar: 'AM',
    },
    {
      name: isGoogle ? 'Sarah Jenkins' : 'Sarah J.',
      email: isGoogle ? `sarah.photos@gmail.com` : `sarah.j@icloud.com`,
      avatar: 'SJ',
    },
  ].filter(acc => !removedAccounts.includes(acc.email.toLowerCase().trim()));

  // Merge registered accounts that fit or show top options
  const displayAccounts = [
    ...sampleAccounts,
    ...existingAccounts
      .filter((a) => !sampleAccounts.some((s) => s.email.toLowerCase() === a.email.toLowerCase()))
      .slice(0, 2)
      .map((a) => ({
        name: a.email.split('@')[0],
        email: a.email,
        avatar: a.email.slice(0, 2).toUpperCase(),
      })),
  ];

  const handleSelectAccount = (email: string, accountName?: string) => {
    setError('');
    const normalized = email.trim().toLowerCase();
    if (!normalized) {
      setError('Please enter a valid email address.');
      return;
    }

    const registeredRole = getUserRoleByEmail(normalized);
    if (!registeredRole) {
      setError(`No account found with this email (${normalized}). Please create an account first.`);
      return;
    }

    if (registeredRole && registeredRole !== targetRole) {
      setError(
        `This ${providerName} account (${normalized}) is registered as a ${opposingRoleLabel}. Please switch to the ${opposingRoleLabel} portal to sign in.`
      );
      return;
    }

    const name = accountName || (normalized.split('@')[0] ? normalized.split('@')[0] : `${providerName} User`);
    registerEmail(normalized, targetRole);
    onSuccess(normalized, name);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail) {
      setError('Please enter your email address.');
      return;
    }
    handleSelectAccount(customEmail);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 w-full max-w-md overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`p-6 pb-5 text-center relative border-b border-slate-100 ${isGoogle ? 'bg-slate-50/80' : 'bg-slate-900 text-white'}`}>
          <button
            onClick={onClose}
            className={`absolute right-4 top-4 p-1.5 rounded-full transition-colors ${
              isGoogle ? 'text-slate-400 hover:text-slate-700 hover:bg-slate-200/60' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Provider Logo Icon */}
          <div className="flex justify-center mb-3">
            {isGoogle ? (
              <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              </div>
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.09c.66-.82 1.12-1.96.99-3.09-1 .04-2.22.68-2.92 1.5-.62.72-1.17 1.88-1.02 3 1.12.09 2.29-.58 2.95-1.41z"/>
                </svg>
              </div>
            )}
          </div>

          <h3 className={`text-lg font-bold ${isGoogle ? 'text-slate-900' : 'text-white'}`}>
            Sign in with {providerName}
          </h3>
          <p className={`text-xs mt-1 ${isGoogle ? 'text-slate-500' : 'text-slate-400'}`}>
            Choose an account to continue to ShootFlow as <span className="font-semibold text-[#16B296]">{roleLabel}</span>
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-2.5 text-xs text-rose-700 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {!showCustomInput ? (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-1">
                Select saved account
              </p>

              <div className="space-y-2">
                {displayAccounts.map((acc, index) => (
                  <div
                    key={index}
                    onClick={() => handleSelectAccount(acc.email, acc.name)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectAccount(acc.email, acc.name); }}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-[#16B296]/50 hover:bg-[#16B296]/5 transition-all text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0 border border-slate-200 group-hover:bg-[#16B296] group-hover:text-white transition-colors">
                        {acc.avatar}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 group-hover:text-[#16B296] transition-colors truncate">
                          {acc.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{acc.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          
                          // Add to removed accounts
                          try {
                            const removed = JSON.parse(localStorage.getItem('shootflow_removed_accounts') || '[]');
                            const normalizedEmail = acc.email.toLowerCase().trim();
                            if (!removed.includes(normalizedEmail)) {
                              removed.push(normalizedEmail);
                              localStorage.setItem('shootflow_removed_accounts', JSON.stringify(removed));
                            }
                          } catch(e) {}

                          deleteAccountEmail(acc.email);
                          setTrigger(t => t + 1);
                        }}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors cursor-pointer"
                        title="Remove from saved accounts"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#16B296] transition-colors shrink-0" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Action to enter custom mail */}
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setShowCustomInput(true);
                }}
                className="w-full py-3 px-4 rounded-2xl border border-dashed border-slate-300 hover:border-[#16B296] hover:bg-slate-50 text-xs font-bold text-slate-600 hover:text-[#16B296] flex items-center justify-center gap-2 transition-all"
              >
                <Plus className="w-4 h-4" />
                Use another {providerName} email address
              </button>
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-600">
                  Enter your {providerName} email address
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setShowCustomInput(false);
                  }}
                  className="text-xs font-medium text-[#16B296] hover:underline"
                >
                  Back to accounts list
                </button>
              </div>

              <div className="space-y-1.5">
                <input
                  type="email"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  placeholder={isGoogle ? "name@gmail.com" : "name@icloud.com"}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                  autoFocus
                  required
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3 px-4 rounded-2xl text-xs font-bold text-white transition-all shadow-md active:scale-[0.98] ${
                  isGoogle
                    ? 'bg-[#16B296] hover:bg-[#139a82]'
                    : 'bg-slate-900 hover:bg-slate-800'
                }`}
              >
                Continue with {providerName}
              </button>
            </form>
          )}

          <div className="pt-2 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16B296]" />
            <span>Secure authentication powered by ShootFlow</span>
          </div>
        </div>
      </div>
    </div>
  );
};
