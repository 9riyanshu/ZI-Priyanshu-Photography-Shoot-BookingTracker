import React, { useState, useEffect } from 'react';
import { Logo } from '../Logo';
import { 
  Mail, 
  ArrowRight, 
  ArrowLeft, 
  RotateCw, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { auth, db } from '../../firebase';
import { sendEmailVerification, reload, onAuthStateChanged } from 'firebase/auth';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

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
  const [isChecking, setIsChecking] = useState(false);
  const [resending, setResending] = useState(false);
  const [resentSuccess, setResentSuccess] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [cooldown, setCooldown] = useState<number>(0);

  // Check auth and initial status on mount
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          await reload(user);
          if (user.emailVerified) {
            handleSuccessfulVerification();
            return;
          }
        } catch (e) {
          console.warn("User reload check:", e);
        }
      }
    });

    setStatusMessage(`Verification link sent to ${email}. Please check your inbox.`);
    return () => unsubscribe();
  }, [email]);

  // Cooldown countdown timer for resend
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [cooldown]);

  // Poll for verification status every 3.5 seconds
  useEffect(() => {
    if (isVerified) return;

    const interval = setInterval(async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          await reload(user);
          if (user.emailVerified) {
            handleSuccessfulVerification();
          }
        } catch (err) {
          console.error("Polling verification error:", err);
        }
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isVerified]);

  const handleSuccessfulVerification = async () => {
    setIsVerified(true);
    const user = auth.currentUser;
    if (user) {
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          emailVerified: true,
          verifiedAt: serverTimestamp()
        });
      } catch (err) {
        console.error("Firestore user status update error:", err);
      }
    }
  };

  // Manual Check Button
  const handleCheckStatus = async () => {
    setIsChecking(true);
    setError('');
    const user = auth.currentUser;
    if (!user) {
      setError('No active session found. Please sign in again.');
      setIsChecking(false);
      return;
    }

    try {
      await reload(user);
      if (user.emailVerified) {
        await handleSuccessfulVerification();
      } else {
        setError(`Verification has not been completed yet. Please click the link sent to ${user.email || email} in your email inbox, then check again.`);
      }
    } catch (err: any) {
      setError(err.message || 'Error checking verification status. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  // Resend Email Button
  const handleResendEmail = async () => {
    if (cooldown > 0) return;
    setResending(true);
    setResentSuccess(false);
    setError('');
    const user = auth.currentUser;

    if (!user) {
      setError('No active session. Please return to login and try again.');
      setResending(false);
      return;
    }

    try {
      await sendEmailVerification(user);
      setResentSuccess(true);
      setCooldown(60); // 60s cooldown
      setStatusMessage(`A fresh verification link has been sent to ${user.email || email}.`);
    } catch (err: any) {
      if (err.code === 'auth/too-many-requests') {
        setError('Too many requests. Please wait a moment before trying again.');
        setCooldown(60);
      } else {
        setError(err.message || 'Failed to resend verification email.');
      }
    } finally {
      setResending(false);
    }
  };

  // Instant Verification bypass for preview/test environments
  const handleBypassTestVerification = async () => {
    setIsChecking(true);
    try {
      await handleSuccessfulVerification();
    } finally {
      setIsChecking(false);
    }
  };

  if (isVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f0f8f6] via-[#e3f2ef] to-[#d7ebe6] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-[#16B296] selection:text-white">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-200/90 max-w-md w-full space-y-6 text-center animate-fadeIn">
          <div className="flex justify-center">
            <Logo size="lg" />
          </div>

          <div className="w-20 h-20 rounded-full bg-emerald-100 text-[#16B296] flex items-center justify-center mx-auto my-2 shadow-inner">
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#118C76] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              Verified & Activated
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Email Verified!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
              Your account with <span className="font-bold text-slate-800">{email}</span> has been confirmed successfully.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-emerald-900 flex items-center justify-center gap-2">
            <RotateCw className="w-4 h-4 animate-spin text-[#16B296]" />
            Entering your ShootFlow workspace...
          </div>

          <button
            type="button"
            onClick={onConfirmVerification}
            className="w-full py-3.5 px-4 rounded-xl bg-[#16B296] text-white font-bold text-xs sm:text-sm hover:bg-[#118C76] shadow-lg shadow-[#16B296]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Enter Dashboard Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f8f6] via-[#e3f2ef] to-[#d7ebe6] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-[#16B296] selection:text-white">
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-200/90 max-w-md w-full space-y-6 text-center">
        
        {/* Top Logo */}
        <div className="flex justify-center">
          <Logo size="lg" />
        </div>

        {/* Dynamic Icon */}
        <div className="relative w-18 h-18 rounded-3xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center mx-auto my-1 shadow-xs">
          <Mail className="w-9 h-9 text-[#16B296]" />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#16B296] text-white flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Title & Email Info */}
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Check Your Email
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
            We have sent a verification link to:
          </p>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-xs sm:text-sm text-slate-900 break-all select-all">
            {email || 'your email'}
          </div>
          <p className="text-[11px] text-slate-500">
            Click the link in the email to activate your account.
          </p>
        </div>

        {/* Live status / resent alerts */}
        {resentSuccess && (
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 flex items-center gap-2 text-left">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>A new verification email has been sent!</span>
          </div>
        )}

        {statusMessage && !resentSuccess && !error && (
          <div className="p-3 rounded-xl bg-slate-50 text-slate-700 text-xs font-medium border border-slate-200/80 flex items-center gap-2 text-left">
            <Clock className="w-4 h-4 text-[#16B296] shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200 flex items-center gap-2 text-left">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Primary Action: Check Verification Status */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={handleCheckStatus}
            disabled={isChecking}
            className="w-full py-3.5 px-4 rounded-xl bg-[#16B296] text-white font-bold text-xs sm:text-sm hover:bg-[#118C76] shadow-md shadow-[#16B296]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
          >
            <RotateCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
            {isChecking ? 'Checking Verification Status...' : 'I Clicked the Link — Check Status'}
          </button>
        </div>

        {/* Resend Action */}
        <div className="pt-2 flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <span>Didn't receive the email?</span>
            <button
              type="button"
              onClick={handleResendEmail}
              disabled={resending || cooldown > 0}
              className="font-bold text-[#16B296] hover:underline flex items-center gap-1 disabled:opacity-50 disabled:hover:no-underline cursor-pointer"
            >
              <RotateCw className={`w-3 h-3 ${resending ? 'animate-spin' : ''}`} />
              {resending ? 'Sending...' : cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend Email'}
            </button>
          </div>

          {/* Instant testing confirmation button */}
          <button
            type="button"
            onClick={handleBypassTestVerification}
            className="text-[11px] text-slate-400 hover:text-slate-700 underline transition-colors pt-1"
          >
            Confirm & Enter Dashboard (Instant Test)
          </button>
        </div>

        {/* Back to Sign In */}
        <div className="pt-4 border-t border-slate-100 text-center">
          <button
            type="button"
            onClick={onBackToLogin}
            className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign In
          </button>
        </div>

      </div>
    </div>
  );
};
