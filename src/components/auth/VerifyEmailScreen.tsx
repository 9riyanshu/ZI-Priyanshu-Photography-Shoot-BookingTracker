import React, { useState, useRef, useEffect } from 'react';
import { Logo } from '../Logo';
import { Mail, ArrowRight, ArrowLeft, RotateCw, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface VerifyEmailScreenProps {
  email: string;
  onConfirmVerification: () => void;
  onBackToLogin: () => void;
}

export const VerifyEmailScreen: React.FC<VerifyEmailScreenProps> = ({
  email,
  onConfirmVerification,
  onBackToLogin,
}) => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isVerified) {
      timer = setTimeout(() => {
        onConfirmVerification();
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [isVerified, onConfirmVerification]);

  const handleChange = (index: number, value: string) => {
    // Only accept numeric inputs
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    if (value.length > 1) {
      // Handles pasting multiple digits
      const digits = value.slice(0, 6).split('');
      for (let i = 0; i < 6; i++) {
        newOtp[i] = digits[i] || '';
      }
      setOtp(newOtp);
      const nextFocus = Math.min(digits.length, 5);
      inputRefs.current[nextFocus]?.focus();
      return;
    }

    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto move to next input if filled
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) {
      setError('Please enter all 6 digits of the OTP code.');
      return;
    }
    setIsVerifying(true);
    setError('');
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
    }, 600);
  };

  const handleResend = () => {
    setResending(true);
    setResent(false);
    setError('');
    setTimeout(() => {
      setResending(false);
      setResent(true);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }, 600);
  };

  if (isVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f0f8f6] via-[#e3f2ef] to-[#d7ebe6] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/90 max-w-md w-full space-y-6 text-center animate-fadeIn">
          {/* Top Logo */}
          <div className="flex justify-center">
            <Logo size="lg" />
          </div>

          {/* Success Checkmark Icon */}
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-[#16B296] flex items-center justify-center mx-auto my-2 shadow-inner">
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </div>

          {/* Title & Description */}
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Verified Successfully!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
              Your email address <span className="font-bold text-slate-800">{email}</span> has been confirmed.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-emerald-900 flex items-center justify-center gap-2">
            <RotateCw className="w-4 h-4 animate-spin text-[#16B296]" />
            Redirecting to your account dashboard...
          </div>

          <button
            type="button"
            onClick={onConfirmVerification}
            className="w-full py-3 px-4 rounded-xl bg-[#16B296] text-white font-bold text-xs sm:text-sm hover:bg-[#118C76] shadow-md transition-all flex items-center justify-center gap-2"
          >
            Go to Account Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f8f6] via-[#e3f2ef] to-[#d7ebe6] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/90 max-w-md w-full space-y-6 text-center">
        
        {/* Top Logo */}
        <div className="flex justify-center">
          <Logo size="lg" />
        </div>

        {/* Animated Circle Icon */}
        <div className="relative w-16 h-16 rounded-full bg-emerald-50/80 border border-emerald-100 flex items-center justify-center mx-auto my-2">
          <ShieldCheck className="w-8 h-8 text-[#16B296]" />
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Verify Your Email
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
            We've sent a 6-digit verification code to{' '}
            <span className="font-bold text-slate-800">{email || 'your email'}</span>.
            Enter the code below to complete registration.
          </p>
        </div>

        {resent && (
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
            A new 6-digit verification code has been sent!
          </div>
        )}

        {error && (
          <div className="p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200">
            {error}
          </div>
        )}

        {/* OTP Input Form */}
        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex items-center justify-center gap-2 sm:gap-2.5">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-11 h-12 sm:w-12 sm:h-13 text-center text-lg sm:text-xl font-extrabold bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:border-[#16B296] focus:ring-2 focus:ring-[#16B296]/30 focus:outline-none transition-all"
                autoFocus={index === 0}
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full py-3 px-4 rounded-xl bg-[#16B296] text-white font-bold text-xs sm:text-sm hover:bg-[#118C76] shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isVerifying ? 'Verifying Code...' : 'Verify Code'}
            {!isVerifying && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Resend Action */}
        <div className="pt-1 flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <span>Didn't receive the code?</span>
          <button
            type="button"
            onClick={handleResend}
            disabled={resending || isVerifying}
            className="font-bold text-[#16B296] hover:underline flex items-center gap-1"
          >
            <RotateCw className={`w-3 h-3 ${resending ? 'animate-spin' : ''}`} />
            {resending ? 'Resending...' : 'Resend Code'}
          </button>
        </div>

        {/* Back to Sign In */}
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
