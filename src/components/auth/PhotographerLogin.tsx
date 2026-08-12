import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../Logo';
import { Mail, Lock, Eye, EyeOff, User, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ForgotPasswordScreen } from './ForgotPasswordScreen';
import { VerifyEmailScreen } from './VerifyEmailScreen';
import { SocialAuthModal } from './SocialAuthModal';
import { VerifyTwoFactorScreen } from './VerifyTwoFactorScreen';
import { isExistingEmail, registerEmail, getUserRoleByEmail } from './authUtils';
import photographerBg from '../../assets/images/auth_photographer_bg_1786431665807.jpg';
import { ThemeToggle } from '../ThemeToggle';

interface PhotographerLoginProps {
  onBackToRoleSelect: () => void;
  onSwitchToClientLogin: () => void;
}

export const PhotographerLogin: React.FC<PhotographerLoginProps> = ({
  onBackToRoleSelect,
  onSwitchToClientLogin
}) => {
  const { loginAs, twoFactorEnabled } = useApp();
  const [isRegistering, setIsRegistering] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showVerifyEmail, setShowVerifyEmail] = useState(false);
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [socialProvider, setSocialProvider] = useState<'google' | 'apple' | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Password Validation Criteria
  const isMinLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
  const isPasswordValid = isMinLength && hasUpper && hasDigit && hasSpecial;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    const registeredRole = getUserRoleByEmail(email);
    if (!registeredRole) {
      setError('No account found with this email. Please create an account first.');
      return;
    }

    if (registeredRole === 'CLIENT') {
      setError('This email belongs to a User (Client) account. Please switch to the User tab to sign in.');
      return;
    }

    if (twoFactorEnabled) {
      setShowTwoFactor(true);
    } else {
      const displayName = email.includes('@') && email.split('@')[0] ? email.split('@')[0] : 'Photographer Admin';
      loginAs('PHOTOGRAPHER', email, displayName);
    }
  };

  const handleGoogleAuth = () => {
    setError('');
    setSocialProvider('google');
  };

  const handleAppleAuth = () => {
    setError('');
    setSocialProvider('apple');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (!isPasswordValid) {
      setError('Password must be at least 8 characters and include 1 uppercase letter, 1 number, and 1 special character.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const existingRole = getUserRoleByEmail(email);
    if (existingRole === 'CLIENT') {
      setError('This email is already registered as a User (Client) account. Please switch to the User tab to sign in.');
      return;
    }

    if (existingRole === 'PHOTOGRAPHER') {
      setError('An account with this email address already exists. Please sign in instead.');
      return;
    }

    // Show Verify Email Screen after clicking Create Account
    setShowVerifyEmail(true);
  };

  const handleCompleteVerification = () => {
    registerEmail(email, 'PHOTOGRAPHER');
    loginAs('PHOTOGRAPHER', email, name);
  };

  if (showTwoFactor) {
    return (
      <VerifyTwoFactorScreen
        email={email}
        onConfirmVerification={() => {
          const displayName = email.includes('@') && email.split('@')[0] ? email.split('@')[0] : 'Photographer Admin';
          loginAs('PHOTOGRAPHER', email, displayName);
        }}
        onBackToLogin={() => {
          setShowTwoFactor(false);
        }}
      />
    );
  }

  if (showVerifyEmail) {
    return (
      <VerifyEmailScreen
        email={email}
        onConfirmVerification={handleCompleteVerification}
        onBackToLogin={() => {
          setShowVerifyEmail(false);
          setIsRegistering(false);
        }}
      />
    );
  }

  if (showForgotPassword) {
    return (
      <ForgotPasswordScreen
        defaultEmail={email}
        onBackToLogin={() => setShowForgotPassword(false)}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-[#eef7f5] flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 selection:bg-[#16B296] selection:text-white overflow-hidden">
      {/* Outer Background Image & Soft Light Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 transform scale-105 pointer-events-none"
        style={{ backgroundImage: `url(${photographerBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#f0f8f6]/85 via-[#e3f2ef]/75 to-[#d7ebe6]/85 backdrop-blur-3xs pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full mx-auto bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        
        {/* Left Panel: Photographer Hero Design & Quote */}
        <div className="lg:col-span-5 relative hidden lg:flex flex-col justify-between p-8 sm:p-10 text-white bg-slate-950 overflow-hidden">
          {/* Background Image with Dark Gradient Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/85 to-slate-900/40" />

          {/* Top Badge */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#16B296]/20 text-[#2dd4bf] border border-[#16B296]/30 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#2dd4bf] animate-pulse" />
              📷 Photographer Studio Portal
            </span>
          </div>

          {/* Middle Quote Content */}
          <div className="relative z-10 space-y-5 my-auto pt-8">
            <blockquote className="space-y-3">
              <p className="text-lg sm:text-xl font-serif italic text-slate-100 leading-relaxed font-light">
                "Photography is a way of feeling, of touching, of loving. What you have caught on film is captured forever."
              </p>
              <footer className="text-xs font-bold text-[#2dd4bf] tracking-widest uppercase">
                — Aaron Siskind
              </footer>
            </blockquote>

            <p className="text-xs text-slate-300/90 leading-relaxed font-medium">
              Manage shoot schedules, high-res client galleries, contracts & invoices in one seamless studio workspace.
            </p>

            {/* Feature Highlights */}
            <div className="pt-3 space-y-2 border-t border-slate-800/80">
              <div className="flex items-center gap-2.5 text-xs text-slate-200 font-medium">
                <div className="w-5 h-5 rounded-full bg-[#16B296]/20 text-[#2dd4bf] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Automated Client Gallery Deliveries</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-200 font-medium">
                <div className="w-5 h-5 rounded-full bg-[#16B296]/20 text-[#2dd4bf] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Shoot Scheduling & Timelines</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-200 font-medium">
                <div className="w-5 h-5 rounded-full bg-[#16B296]/20 text-[#2dd4bf] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Studio Analytics & Invoice Management</span>
              </div>
            </div>
          </div>

          {/* Footer Branding */}
          <div className="relative z-10 pt-4 text-[11px] text-slate-400 font-medium">
            © ShootFlow Studio Workspace
          </div>
        </div>

        {/* Right Panel: Authentication Box */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-5 bg-white">
          
          {/* Top Row: Back Link */}
          <div className="flex items-center justify-between">
            <button
              onClick={onBackToRoleSelect}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Role Selection
            </button>

            <ThemeToggle />
          </div>

          {/* Header & Logo */}
          <div className="space-y-3">
            <Logo size="lg" className="justify-center sm:justify-start" />
            
            {/* Role Toggle Tabs */}
            <div className="pt-1">
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  className="py-2.5 rounded-lg bg-[#16B296] text-white shadow-xs"
                >
                  Photographer
                </button>
                <button
                  type="button"
                  onClick={onSwitchToClientLogin}
                  className="py-2.5 rounded-lg text-slate-500 hover:text-slate-900 transition-colors"
                >
                  User
                </button>
              </div>
            </div>

            <div className="pt-1 text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {isRegistering ? 'Create Photographer Account' : 'Welcome back'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isRegistering
                  ? 'Sign up to manage your photography studio and shoots.'
                  : 'Sign in to manage your photography pipeline.'}
              </p>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200">
              {error}
            </div>
          )}

          {/* Sign In Form */}
          {!isRegistering ? (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@studio.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700">Password</label>
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-xs font-semibold text-[#16B296] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-[#16B296] focus:ring-[#16B296]"
                  />
                  <span className="text-xs font-medium text-slate-600">Remember me</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#16B296] text-white font-bold text-sm hover:bg-[#118C76] shadow-md transition-all flex items-center justify-center gap-2"
              >
                Sign In
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setName('');
                    setEmail('');
                    setPassword('');
                    setConfirmPassword('');
                    setIsRegistering(true);
                  }}
                  className="text-xs font-bold text-[#16B296] hover:underline"
                >
                  Don't have an account? Create Account
                </button>
              </div>
            </form>
          ) : (
            /* Registration Form */
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@shootflow.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>

                {/* Password Criteria Checklist */}
                <div className="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1">
                  <div className="font-semibold text-slate-700">Password requirements:</div>
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-slate-500">
                    <div className={`flex items-center gap-1.5 ${isMinLength ? 'text-emerald-600 font-bold' : ''}`}>
                      {isMinLength ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1 mr-1 shrink-0" />}
                      8+ characters
                    </div>
                    <div className={`flex items-center gap-1.5 ${hasUpper ? 'text-emerald-600 font-bold' : ''}`}>
                      {hasUpper ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1 mr-1 shrink-0" />}
                      1 uppercase
                    </div>
                    <div className={`flex items-center gap-1.5 ${hasDigit ? 'text-emerald-600 font-bold' : ''}`}>
                      {hasDigit ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1 mr-1 shrink-0" />}
                      1 number
                    </div>
                    <div className={`flex items-center gap-1.5 ${hasSpecial ? 'text-emerald-600 font-bold' : ''}`}>
                      {hasSpecial ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1 mr-1 shrink-0" />}
                      1 special char
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#16B296] text-white font-bold text-sm hover:bg-[#118C76] shadow-md transition-all flex items-center justify-center gap-2 mt-2"
              >
                Create Account
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setName('');
                    setEmail('');
                    setPassword('');
                    setConfirmPassword('');
                    setIsRegistering(false);
                  }}
                  className="text-xs font-bold text-slate-600 hover:underline"
                >
                  Already have an account? Sign In
                </button>
              </div>
            </form>
          )}

          {/* Social Logins */}
          <div className="pt-2 space-y-3">
            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-slate-200" />
              <span className="absolute bg-white px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Or continue with
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleGoogleAuth}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-2xs hover:border-slate-300 active:scale-[0.98]"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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
                Google
              </button>

              <button
                type="button"
                onClick={handleAppleAuth}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-2xs active:scale-[0.98]"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.09c.66-.82 1.12-1.96.99-3.09-1 .04-2.22.68-2.92 1.5-.62.72-1.17 1.88-1.02 3 1.12.09 2.29-.58 2.95-1.41z"/>
                </svg>
                Apple
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Social Authentication Modal */}
      <SocialAuthModal
        isOpen={Boolean(socialProvider)}
        provider={socialProvider}
        targetRole="PHOTOGRAPHER"
        onClose={() => setSocialProvider(null)}
        onSuccess={(socialEmail, socialName) => {
          setSocialProvider(null);
          loginAs('PHOTOGRAPHER', socialEmail, socialName);
        }}
      />
    </div>
  );
};
