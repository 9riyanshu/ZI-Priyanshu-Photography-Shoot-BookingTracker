import React, { useState } from 'react';
import { Logo } from '../Logo';
import { Mail, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordScreenProps {
  onBackToLogin: () => void;
  defaultEmail?: string;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onBackToLogin,
  defaultEmail = ''
}) => {
  const [email, setEmail] = useState(defaultEmail || '');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f8f6] via-[#e3f2ef] to-[#d7ebe6] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/90 max-w-md w-full space-y-6">
        
        {/* Top Logo */}
        <div className="flex justify-center">
          <Logo size="lg" />
        </div>

        {/* Title & Description */}
        <div className="text-center space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Forgot Password?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
            Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>

        {submitted ? (
          <div className="space-y-4 pt-2">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
              <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold text-emerald-900">Reset link sent!</p>
              <p className="text-xs text-emerald-700">
                We have sent a password reset link to <span className="font-semibold">{email}</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="w-full text-xs font-bold text-[#16B296] hover:underline text-center block"
            >
              Didn't receive email? Try again
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-left text-[10px] font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                EMAIL ADDRESS
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@studio.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16B296] transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-[#16B296] text-white font-bold text-xs sm:text-sm hover:bg-[#118C76] shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
        )}

        {/* Back Link */}
        <div className="pt-4 border-t border-slate-100 text-center">
          <button
            type="button"
            onClick={onBackToLogin}
            className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign In
          </button>
        </div>

      </div>
    </div>
  );
};
