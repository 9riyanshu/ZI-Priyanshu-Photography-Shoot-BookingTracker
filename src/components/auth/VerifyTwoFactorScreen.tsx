import React, { useState, useRef, useEffect } from 'react';
import { Logo } from '../Logo';
import { Smartphone, ArrowRight, ArrowLeft, RotateCw, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface VerifyTwoFactorScreenProps {
  email: string;
  onConfirmVerification: () => void;
  onBackToLogin: () => void;
}

export const VerifyTwoFactorScreen: React.FC<VerifyTwoFactorScreenProps> = ({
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
      setError('Please enter all 6 digits of the verification code.');
      return;
    }
    setIsVerifying(true);
    setError('');
    
    // Simulate verification check (accept any 6-digit code or specific demo code)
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
              2FA Code Verified!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
              Welcome back. You have successfully authenticated.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-emerald-900 flex items-center justify-center gap-2">
            <RotateCw className="w-4 h-4 animate-spin text-[#16B296]" />
            Signing you in securely...
          </div>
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
          <Smartphone className="w-8 h-8 text-[#16B296]" />
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Two-Factor Verification
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
            A secure 6-digit authentication code has been sent to your mobile device. Enter any 6 digits (e.g., <span className="font-bold text-[#16B296]">123456</span>) to proceed.
          </p>
        </div>

        {/* Otp Form */}
        <form onSubmit={handleVerify} className="space-y-5">
          <div className="flex justify-center gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength={6}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                ref={(el) => (inputRefs.current[index] = el)}
                className="w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold text-slate-900 bg-slate-50 border border-slate-200 focus:border-[#16B296] focus:ring-2 focus:ring-[#16B296]/20 rounded-xl transition-all"
                disabled={isVerifying}
                placeholder="-"
              />
            ))}
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center justify-center gap-1.5 animate-shake">
              <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full py-3 px-4 rounded-xl bg-[#16B296] hover:bg-[#118C76] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isVerifying ? (
              <>
                <RotateCw className="w-4 h-4 animate-spin" />
                Verifying Code...
              </>
            ) : (
              <>
                Confirm and Sign In
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="border-t border-slate-100 pt-5 space-y-3">
          <p className="text-[11px] text-slate-400 font-medium">
            Didn't receive the code?{' '}
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="text-xs font-bold text-[#16B296] hover:text-[#118C76] hover:underline cursor-pointer disabled:opacity-50 inline-flex items-center gap-1"
            >
              {resending ? 'Sending...' : 'Resend code'}
            </button>
          </p>

          {resent && (
            <p className="text-[10px] font-semibold text-emerald-600 animate-fadeIn">
              ✓ New verification code sent successfully!
            </p>
          )}

          <div>
            <button
              type="button"
              onClick={onBackToLogin}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Sign In
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
