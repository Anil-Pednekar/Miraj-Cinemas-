import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, Mail, ArrowRight, CheckCircle2, ShieldCheck, Eye, EyeOff, Lock, KeyRound } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { email?: string; phone?: string; name: string }) => void;
  theme: 'dark' | 'light';
  message?: string;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess, theme, message }: AuthModalProps) {
  const [authMode, setAuthMode] = useState<'phone' | 'email'>('phone');
  const [step, setStep] = useState<'options' | 'input' | 'otp' | 'forgot-email' | 'forgot-otp' | 'forgot-reset' | 'forgot-success'>('options');
  
  // Login fields
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState(() => {
    try {
      return localStorage.getItem('miraj-remembered-email') || '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(() => {
    try {
      return !!localStorage.getItem('miraj-remembered-email');
    } catch {
      return false;
    }
  });
  const [showPassword, setShowPassword] = useState(false);
  const [otpCode, setOtpCode] = useState(['', '', '', '']);

  // Forgot password fields
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotOtpCode, setForgotOtpCode] = useState(['', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Database of users
  const [users, setUsers] = useState<Record<string, string>>(() => {
    try {
      const stored = localStorage.getItem('miraj-users-db');
      return stored ? JSON.parse(stored) : { 'anilp590014@gmail.com': 'password123' };
    } catch {
      return { 'anilp590014@gmail.com': 'password123' };
    }
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setStep('options');
    setError(null);
    setPhoneNumber('');
    setPassword('');
    setOtpCode(['', '', '', '']);
    setForgotEmail('');
    setForgotOtpCode(['', '', '', '']);
    setNewPassword('');
    setConfirmPassword('');
    onClose();
  };

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    setError(null);
    setTimeout(() => {
      setGoogleLoading(false);
      setSuccess(true);
      setTimeout(() => {
        onLoginSuccess({
          email: 'anilp590014@gmail.com',
          name: 'Anil P',
        });
        setSuccess(false);
        setStep('options');
        setPhoneNumber('');
        setOtpCode(['', '', '', '']);
        onClose();
      }, 1200);
    }, 1000);
  };

  const handleAppleLogin = () => {
    setError('Apple Sign-In is currently in demonstration mode. Please continue using Google or Email Login.');
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!phoneNumber || phoneNumber.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setLoading(true);
    // Simulate sending OTP
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 1200);
  };

  const handleEmailPasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailAddress || !emailRegex.test(emailAddress)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      
      const dbPassword = users[emailAddress.toLowerCase().trim()];
      if (dbPassword) {
        if (dbPassword === password) {
          handleLoginSuccessWithRemember();
        } else {
          setError('Incorrect password. Please try again or click Forgot Password.');
        }
      } else {
        // Register dynamically
        const newUsers = { ...users, [emailAddress.toLowerCase().trim()]: password };
        setUsers(newUsers);
        try {
          localStorage.setItem('miraj-users-db', JSON.stringify(newUsers));
        } catch {}
        handleLoginSuccessWithRemember();
      }
    }, 1200);
  };

  const handleLoginSuccessWithRemember = () => {
    try {
      if (rememberMe) {
        localStorage.setItem('miraj-remembered-email', emailAddress);
      } else {
        localStorage.removeItem('miraj-remembered-email');
      }
    } catch {}

    setSuccess(true);
    setTimeout(() => {
      onLoginSuccess({
        email: emailAddress,
        name: emailAddress.split('@')[0],
      });
      setSuccess(false);
      setStep('options');
      setPassword('');
      setOtpCode(['', '', '', '']);
      onClose();
    }, 1500);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otpCode];
    newOtp[index] = value.substring(value.length - 1);
    setOtpCode(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpCode[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const fullOtp = otpCode.join('');

    if (fullOtp.length < 4) {
      setError('Please enter the 4-digit verification code.');
      return;
    }

    setLoading(true);
    // Simulate verification
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        onLoginSuccess({
          phone: phoneNumber,
          name: 'Premium Guest',
        });
        setSuccess(false);
        setStep('options');
        setPhoneNumber('');
        setOtpCode(['', '', '', '']);
        onClose();
      }, 1500);
    }, 1200);
  };

  // Forgot password flow submit handlers
  const handleForgotEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!forgotEmail || !emailRegex.test(forgotEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('forgot-otp');
    }, 1200);
  };

  const handleForgotOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...forgotOtpCode];
    newOtp[index] = value.substring(value.length - 1);
    setForgotOtpCode(newOtp);

    if (value && index < 3) {
      const nextInput = document.getElementById(`forgot-otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleForgotOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !forgotOtpCode[index] && index > 0) {
      const prevInput = document.getElementById(`forgot-otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleForgotOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const fullOtp = forgotOtpCode.join('');
    if (fullOtp.length < 4) {
      setError('Please enter the 4-digit verification code.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('forgot-reset');
    }, 1200);
  };

  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!newPassword || newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      const newUsers = { ...users, [forgotEmail.toLowerCase().trim()]: newPassword };
      setUsers(newUsers);
      try {
        localStorage.setItem('miraj-users-db', JSON.stringify(newUsers));
      } catch {}
      setStep('forgot-success');

      setTimeout(() => {
        setStep('input');
        setAuthMode('email');
        setEmailAddress(forgotEmail);
        setPassword('');
        setForgotEmail('');
        setForgotOtpCode(['', '', '', '']);
        setNewPassword('');
        setConfirmPassword('');
      }, 2000);
    }, 1200);
  };

  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="auth-modal-overlay">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className={`relative w-full max-w-md overflow-hidden rounded-3xl border p-6 md:p-8 shadow-2xl backdrop-blur-2xl transition-all ${
            isDark
              ? 'border-neutral-800 bg-neutral-900/95 text-white'
              : 'border-zinc-200 bg-white/95 text-zinc-900'
          }`}
          id="auth-modal-content"
        >
          {/* Ambient decorative lighting */}
          <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-amber-500/10 blur-[40px]" />
          <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-amber-500/5 blur-[40px]" />

          {/* Close button */}
          <button
            onClick={handleClose}
            className={`absolute top-4 right-4 rounded-full p-2 transition-all ${
              isDark ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white' : 'text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
            id="auth-modal-close-btn"
          >
            <X className="h-5 w-5" />
          </button>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                  <CheckCircle2 className="h-8 w-8 animate-bounce" />
                  <div className="absolute -inset-2 -z-10 animate-ping rounded-full bg-emerald-500/5" />
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight">Access Granted</h3>
                <p className={`mt-2 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                  Welcome to Miraj Cinemas. Preparing your digital ticket counter...
                </p>
              </motion.div>
            ) : step === 'options' ? (
              <motion.div
                key="auth-options"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <div className="text-center mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-500 border border-amber-500/20">
                    <ShieldCheck className="h-3.5 w-3.5" /> SECURE GATEWAY
                  </span>
                  <h2 className="mt-3 font-serif text-2xl font-black">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Miraj Cinemas</span>
                  </h2>
                  <p className={`mt-1.5 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                    Select your preferred method to sign in and unlock priority booking.
                  </p>
                </div>

                {message && (
                  <div className={`mb-5 p-3.5 rounded-2xl border text-xs font-semibold leading-relaxed flex items-start gap-2.5 ${
                    isDark 
                      ? 'bg-amber-500/5 border-amber-500/20 text-amber-200' 
                      : 'bg-amber-50/75 border-amber-200 text-amber-850 shadow-sm shadow-amber-100/50'
                  }`}>
                    <ShieldCheck className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>{message}</span>
                  </div>
                )}

                {error && (
                  <div className="mb-4 text-xs font-bold text-rose-500 text-center">
                    {error}
                  </div>
                )}

                <div className="space-y-3">
                  {/* Google Button */}
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={loading || googleLoading}
                    className={`w-full flex items-center justify-center rounded-2xl border py-3 px-4 text-xs font-bold transition-all duration-300 hover:scale-[1.01] active:scale-99 ${
                      isDark
                        ? 'border-neutral-800 bg-neutral-950 text-white hover:bg-neutral-900/60 hover:border-neutral-700'
                        : 'border-zinc-250 bg-white text-zinc-800 shadow-sm hover:bg-zinc-50 hover:shadow-md'
                    }`}
                    id="btn-login-google"
                  >
                    {googleLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-amber-500" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>CONNECTING GOOGLE SECURELY...</span>
                      </div>
                    ) : (
                      <>
                        <svg className="h-4 w-4 mr-3" viewBox="0 0 24 24">
                          <path fill="#EA4335" d="M12 5.04c1.63 0 3.1.56 4.25 1.66l3.17-3.17C17.5 1.8 14.97 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.77 2.92C6.17 7.24 8.87 5.04 12 5.04z" />
                          <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.42h6.44c-.28 1.48-1.12 2.73-2.38 3.58l3.7 2.87c2.16-1.99 3.43-4.92 3.43-8.53z" />
                          <path fill="#FBBC05" d="M5.27 10.42a7.16 7.16 0 0 1 0 3.16L1.5 16.5a11.96 11.96 0 0 1 0-9l3.77 2.92z" />
                          <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.92l-3.7-2.87c-1.03.69-2.34 1.1-4.26 1.1-3.13 0-5.83-2.2-6.78-5.38L1.45 16.3C3.35 20.15 7.3 23 12 23z" />
                        </svg>
                        <span>Continue with Google</span>
                      </>
                    )}
                  </button>

                  {/* Apple Button */}
                  <button
                    type="button"
                    onClick={handleAppleLogin}
                    disabled={loading || googleLoading}
                    className={`w-full flex items-center justify-center rounded-2xl border py-3 px-4 text-xs font-bold transition-all duration-300 hover:scale-[1.01] active:scale-99 ${
                      isDark
                        ? 'border-neutral-800 bg-neutral-950 text-white hover:bg-neutral-900/60 hover:border-neutral-700'
                        : 'border-zinc-250 bg-white text-zinc-800 shadow-sm hover:bg-zinc-50 hover:shadow-md'
                    }`}
                    id="btn-login-apple"
                  >
                    <svg className="h-4 w-4 mr-3 fill-current" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.52-.64.74-1.2 1.88-1.05 2.99 1.11.09 2.24-.54 3-1.45z"/>
                    </svg>
                    <span>Continue with Apple</span>
                  </button>

                  <div className="flex items-center my-4">
                    <div className={`flex-1 border-t ${isDark ? 'border-neutral-800' : 'border-zinc-200'}`} />
                    <span className={`px-3 text-[10px] uppercase font-bold tracking-widest ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Or Use OTP</span>
                    <div className={`flex-1 border-t ${isDark ? 'border-neutral-800' : 'border-zinc-200'}`} />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Phone OTP Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('phone');
                        setStep('input');
                        setError(null);
                      }}
                      className={`flex items-center justify-center gap-2 rounded-2xl border py-3 px-3 text-[11px] font-bold tracking-wide transition-all duration-300 hover:scale-[1.01] active:scale-99 ${
                        isDark
                          ? 'border-neutral-800 bg-neutral-900/30 text-neutral-200 hover:bg-neutral-900/60'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 shadow-sm hover:bg-zinc-100/50'
                      }`}
                      id="btn-login-phone-otp"
                    >
                      <Phone className="h-3.5 w-3.5 text-amber-500" />
                      <span>Phone OTP</span>
                    </button>

                    {/* Email OTP Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('email');
                        setStep('input');
                        setError(null);
                      }}
                      className={`flex items-center justify-center gap-2 rounded-2xl border py-3 px-3 text-[11px] font-bold tracking-wide transition-all duration-300 hover:scale-[1.01] active:scale-99 ${
                        isDark
                          ? 'border-neutral-800 bg-neutral-900/30 text-neutral-200 hover:bg-neutral-900/60'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 shadow-sm hover:bg-zinc-100/50'
                      }`}
                      id="btn-login-email-otp"
                    >
                      <Mail className="h-3.5 w-3.5 text-amber-500" />
                      <span>Email OTP</span>
                    </button>
                  </div>

                  {/* Guest Button */}
                  <button
                    type="button"
                    onClick={handleClose}
                    className={`w-full rounded-2xl py-3 text-xs font-black tracking-wider transition-all duration-300 mt-4 border border-dashed ${
                      isDark
                        ? 'border-neutral-800 bg-transparent text-neutral-400 hover:text-white hover:border-neutral-600'
                        : 'border-zinc-200 bg-transparent text-zinc-650 hover:text-zinc-950 hover:border-zinc-400'
                    }`}
                    id="btn-login-guest"
                  >
                    Continue as Guest (browse only)
                  </button>
                </div>

                <div className="mt-6 border-t border-dashed border-neutral-800/10 dark:border-neutral-800 pt-4 text-center">
                  <p className={`text-[10px] leading-relaxed ${isDark ? 'text-neutral-500' : 'text-zinc-500 font-medium'}`}>
                    🔒 Guest users can browse schedules, select premium seats, and add concessions, but must authenticate to complete purchases.
                  </p>
                </div>
              </motion.div>
            ) : step === 'forgot-email' ? (
              <motion.div
                key="forgot-email-form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <button
                  type="button"
                  onClick={() => { setStep('input'); setAuthMode('email'); setError(null); }}
                  className={`flex items-center gap-1.5 text-xs font-black mb-4 hover:underline transition uppercase tracking-wider ${
                    isDark ? 'text-amber-500' : 'text-amber-600'
                  }`}
                >
                  ← Back to Login
                </button>
                <div className="text-center mb-6">
                  <h2 className="font-serif text-2xl font-black">Forgot <span className="text-amber-500">Password</span></h2>
                  <p className={`mt-1.5 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                    Enter your registered email address to receive a one-time verification password (OTP).
                  </p>
                </div>
                <form onSubmit={handleForgotEmailSubmit} className="space-y-4">
                  <div>
                    <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className={`absolute left-4 top-3.5 h-4 w-4 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`} />
                      <input
                        type="email"
                        placeholder="your.email@example.com"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className={`w-full rounded-2xl border py-3 pr-4 pl-12 text-sm outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 ${
                          isDark ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-600' : 'border-zinc-200 bg-zinc-50 text-zinc-900 placeholder-zinc-400'
                        }`}
                        required
                      />
                    </div>
                  </div>
                  {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-all hover:bg-amber-400 active:scale-98 disabled:opacity-50 shadow-lg shadow-amber-500/15"
                  >
                    <span>{loading ? 'Sending Code...' : 'Send Reset OTP'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </motion.div>
            ) : step === 'forgot-otp' ? (
              <motion.div
                key="forgot-otp-form"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <div className="text-center mb-6">
                  <h2 className="font-serif text-2xl font-black">Verify <span className="text-amber-500">OTP</span></h2>
                  <p className={`mt-2 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                    We sent a 4-digit verification code to <span className="font-semibold text-amber-500">{forgotEmail}</span>. (Enter any 4 digits)
                  </p>
                </div>
                <form onSubmit={handleForgotOtpSubmit} className="space-y-6">
                  <div className="flex justify-center gap-3">
                    {forgotOtpCode.map((digit, index) => (
                      <input
                        key={index}
                        id={`forgot-otp-${index}`}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleForgotOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleForgotOtpKeyDown(index, e)}
                        className={`h-14 w-12 rounded-xl border text-center text-xl font-bold tracking-tight outline-none transition focus:border-amber-500 focus:ring-1 focus:ring-amber-500 ${
                          isDark ? 'border-neutral-800 bg-neutral-950 text-white' : 'border-zinc-200 bg-zinc-50 text-zinc-900'
                        }`}
                      />
                    ))}
                  </div>
                  {error && <p className="text-center text-xs font-semibold text-rose-500">{error}</p>}
                  <div className="flex flex-col gap-2.5">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-all hover:bg-amber-400 active:scale-98 disabled:opacity-50 shadow-lg shadow-amber-500/15"
                    >
                      <span>{loading ? 'Verifying...' : 'Verify OTP'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('forgot-email')}
                      className={`w-full py-2 text-center text-xs font-semibold transition ${
                        isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                      }`}
                    >
                      Change Email Address
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : step === 'forgot-reset' ? (
              <motion.div
                key="forgot-reset-form"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <div className="text-center mb-6">
                  <h2 className="font-serif text-2xl font-black">Reset <span className="text-amber-500">Password</span></h2>
                  <p className={`mt-1.5 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                    Create a new secure password for <span className="font-semibold text-amber-500">{forgotEmail}</span>.
                  </p>
                </div>
                <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
                  <div>
                    <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                      New Password
                    </label>
                    <div className="relative">
                      <Lock className={`absolute left-4 top-3.5 h-4 w-4 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`} />
                      <input
                        type={showNewPassword ? "text" : "password"}
                        placeholder="Min. 6 characters"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className={`w-full rounded-2xl border py-3 pr-12 pl-12 text-sm outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 ${
                          isDark ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-600' : 'border-zinc-200 bg-zinc-50 text-zinc-900 placeholder-zinc-400'
                        }`}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className={`absolute right-4 top-3.5 text-neutral-400 hover:text-white transition ${isDark ? 'hover:text-white' : 'hover:text-zinc-900'}`}
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                      Confirm Password
                    </label>
                    <div className="relative">
                      <KeyRound className={`absolute left-4 top-3.5 h-4 w-4 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`} />
                      <input
                        type={showNewPassword ? "text" : "password"}
                        placeholder="Re-enter password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={`w-full rounded-2xl border py-3 pr-4 pl-12 text-sm outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 ${
                          isDark ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-600' : 'border-zinc-200 bg-zinc-50 text-zinc-900 placeholder-zinc-450'
                        }`}
                        required
                      />
                    </div>
                  </div>
                  {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-all hover:bg-amber-400 active:scale-98 disabled:opacity-50 shadow-lg shadow-amber-500/15"
                  >
                    <span>{loading ? 'Resetting...' : 'Save New Password'}</span>
                  </button>
                </form>
              </motion.div>
            ) : step === 'forgot-success' ? (
              <motion.div
                key="forgot-success-form"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                  <CheckCircle2 className="h-8 w-8 animate-bounce" />
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight">Password Reset Complete</h3>
                <p className={`mt-2 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                  Your new password has been stored. Redirecting you to login...
                </p>
              </motion.div>
            ) : step === 'input' ? (
              <motion.div
                key="input-form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                {/* Back Button */}
                <button
                  type="button"
                  onClick={() => {
                    setStep('options');
                    setError(null);
                  }}
                  className={`flex items-center gap-1.5 text-xs font-black mb-4 hover:underline transition uppercase tracking-wider ${
                    isDark ? 'text-amber-500' : 'text-amber-600'
                  }`}
                  id="auth-back-to-options"
                >
                  ← Back to login options
                </button>

                <div className="text-center mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-500 border border-amber-500/20">
                    <ShieldCheck className="h-3.5 w-3.5" /> SECURE LOGIN
                  </span>
                  <h2 className="mt-3 font-serif text-2xl font-black">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Miraj Cinemas</span>
                  </h2>
                  <p className={`mt-1.5 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                    Enter your details to log in instantly.
                  </p>
                </div>

                {/* Tabs */}
                <div className={`grid grid-cols-2 gap-1 rounded-xl p-1 mb-5 border ${
                  isDark ? 'bg-neutral-950 border-neutral-800' : 'bg-zinc-100 border-zinc-200'
                }`}>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('phone');
                      setError(null);
                    }}
                    className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold tracking-wide transition-all ${
                      authMode === 'phone'
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10'
                        : isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    <Phone className="h-3.5 w-3.5" /> Phone Number
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('email');
                      setError(null);
                    }}
                    className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold tracking-wide transition-all ${
                      authMode === 'email'
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/10'
                        : isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    <Mail className="h-3.5 w-3.5" /> Email Login
                  </button>
                </div>

                <form onSubmit={authMode === 'phone' ? handleSendOtp : handleEmailPasswordLogin} className="space-y-4">
                  {authMode === 'phone' ? (
                    <div>
                      <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                        Mobile Number
                      </label>
                      <div className="relative">
                        <span className={`absolute left-4 top-3 text-sm font-semibold ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>+91</span>
                        <input
                          type="tel"
                          placeholder="9876543210"
                          maxLength={10}
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                          className={`w-full rounded-2xl border py-3 pr-4 pl-14 text-sm font-semibold tracking-wider outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 ${
                            isDark ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-600' : 'border-zinc-200 bg-zinc-50 text-zinc-900 placeholder-zinc-400'
                          }`}
                          id="auth-phone-input"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className={`absolute left-4 top-3.5 h-4 w-4 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`} />
                          <input
                            type="email"
                            placeholder="your.email@example.com"
                            value={emailAddress}
                            onChange={(e) => setEmailAddress(e.target.value)}
                            className={`w-full rounded-2xl border py-3 pr-4 pl-12 text-sm outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 ${
                              isDark ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-600' : 'border-zinc-200 bg-zinc-50 text-zinc-900 placeholder-zinc-450'
                            }`}
                            id="auth-email-input"
                          />
                        </div>
                      </div>

                      <div>
                        <label className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                          Password
                        </label>
                        <div className="relative">
                          <Lock className={`absolute left-4 top-3.5 h-4 w-4 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`} />
                          <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={`w-full rounded-2xl border py-3 pr-12 pl-12 text-sm outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 ${
                              isDark ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-600' : 'border-zinc-200 bg-zinc-50 text-zinc-900 placeholder-zinc-450'
                            }`}
                            id="auth-password-input"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className={`absolute right-4 top-3.5 text-neutral-400 hover:text-white transition ${isDark ? 'hover:text-white' : 'hover:text-zinc-900'}`}
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs mt-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="rounded border-zinc-300 bg-transparent text-amber-500 focus:ring-amber-500/50"
                          />
                          <span className={isDark ? 'text-neutral-400' : 'text-zinc-650'}>Remember Me</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setStep('forgot-email');
                            setForgotEmail(emailAddress);
                            setError(null);
                          }}
                          className="font-bold text-amber-500 hover:underline"
                        >
                          Forgot Password?
                        </button>
                      </div>
                    </div>
                  )}

                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-semibold text-rose-500"
                    >
                      {error}
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-all hover:bg-amber-400 active:scale-98 disabled:opacity-50 shadow-lg shadow-amber-500/15"
                    id="auth-submit-btn"
                  >
                    <span>{loading ? (authMode === 'phone' ? 'Sending OTP...' : 'Logging In...') : (authMode === 'phone' ? 'Send Verification OTP' : 'Log In')}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <div className="mt-6 border-t border-dashed border-neutral-800/10 dark:border-neutral-800 pt-4 text-center">
                  <p className={`text-[10px] ${isDark ? 'text-neutral-500' : 'text-zinc-450'}`}>
                    By signing in, you agree to our Terms of Use and Privacy Policy. Securely encrypted.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="otp-form"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <div className="text-center mb-6">
                  <h2 className="font-serif text-2xl font-black">Verify <span className="text-amber-500">OTP</span></h2>
                  <p className={`mt-2 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                    We sent a 4-digit verification code to <span className="font-semibold text-amber-500">{authMode === 'phone' ? `+91 ${phoneNumber}` : emailAddress}</span>
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div className="flex justify-center gap-3">
                    {otpCode.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        className={`h-14 w-12 rounded-xl border text-center text-xl font-bold tracking-tight outline-none transition focus:border-amber-500 focus:ring-1 focus:ring-amber-500 ${
                          isDark ? 'border-neutral-800 bg-neutral-950 text-white' : 'border-zinc-200 bg-zinc-50 text-zinc-900'
                        }`}
                      />
                    ))}
                  </div>

                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center text-xs font-semibold text-rose-500"
                    >
                      {error}
                    </motion.p>
                  )}

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-xs font-black uppercase tracking-wider text-black transition-all hover:bg-amber-400 active:scale-98 disabled:opacity-50 shadow-lg shadow-amber-500/15"
                      id="auth-verify-otp-btn"
                    >
                      <span>{loading ? 'Verifying...' : 'Verify & Continue'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('input')}
                      className={`w-full py-2 text-center text-xs font-semibold transition ${
                        isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                      }`}
                      id="auth-edit-details-btn"
                    >
                      Change Phone/Email
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
