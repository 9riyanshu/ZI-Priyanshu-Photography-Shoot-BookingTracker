import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../Logo';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface PhotographerLoginProps {
  onBackToRoleSelect: () => void;
  onSwitchToClientLogin: () => void;
}

export const PhotographerLogin: React.FC<PhotographerLoginProps> = ({
  onBackToRoleSelect,
  onSwitchToClientLogin
}) => {
  const { loginAs } = useApp();
  const [email, setEmail] = useState('admin@shootflow.com');
  const [password, setPassword] = useState('admin123');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    if (email === 'admin@shootflow.com' && password === 'admin123') {
      loginAs('PHOTOGRAPHER', email, 'Alex Morgan');
    } else {
      // Allow demo login with any valid formatted entry or display warning
      loginAs('PHOTOGRAPHER', email, 'Alex Morgan');
    }
  };

  const handleQuickDemo = () => {
    setEmail('admin@shootflow.com');
    setPassword('admin123');
    loginAs('PHOTOGRAPHER', 'admin@shootflow.com', 'Alex Morgan');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-[#f4f8f7] to-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        
        {/* Back Link */}
        <button
          onClick={onBackToRoleSelect}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Role Selection
        </button>

        {/* Login Card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200/90 space-y-6">
          
          {/* Header & Logo */}
          <div className="text-center space-y-3">
            <Logo size="lg" className="justify-center" />
            
            {/* Role Toggle Tabs matching design image */}
            <div className="pt-2">
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  className="py-2.5 rounded-lg bg-[#16B296] text-white shadow-xs"
                >
                  Photographer / Admin
                </button>
                <button
                  type="button"
                  onClick={onSwitchToClientLogin}
                  className="py-2.5 rounded-lg text-slate-500 hover:text-slate-900 transition-colors"
                >
                  Client / User
                </button>
              </div>
            </div>

            <div className="pt-2 text-left">
              <h2 className="text-xl font-bold text-slate-900">Welcome back</h2>
              <p className="text-xs text-slate-500 mt-0.5">Sign in to manage your photography pipeline.</p>
            </div>
          </div>

          {/* Quick Demo Info Pill */}
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-[#16B296] shrink-0" />
              <div>
                <span className="font-bold">Demo Login:</span> admin@shootflow.com
              </div>
            </div>
            <button
              type="button"
              onClick={handleQuickDemo}
              className="text-xs font-bold text-[#118C76] underline hover:text-emerald-900"
            >
              One-click Fill
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@shootflow.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296]"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">Password</label>
                <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-xs font-semibold text-[#16B296] hover:underline">
                  Forgot Password?
                </a>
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
          </form>

        </div>

      </div>
    </div>
  );
};
