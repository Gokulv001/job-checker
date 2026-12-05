import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  Zap,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import {
  getFirebaseConfigStatus,
  loginWithFirebase,
  sendPasswordResetWithFirebase,
} from '../../services/firebaseAuth';

export function LoginPage({ onBack, onGoToRegister, onLoginSuccess }) {
  const { theme, toggleTheme } = useTheme();
  const [mode, setMode] = useState('login'); // 'login' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [isFirebaseReady, setIsFirebaseReady] = useState(true);

  useEffect(() => {
    let mounted = true;
    getFirebaseConfigStatus().then((status) => {
      if (mounted) setIsFirebaseReady(Boolean(status?.configured));
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      const userProfile = await loginWithFirebase({
        email: trimmedEmail,
        password,
      });
      onLoginSuccess(userProfile);
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your registered email address.');
      return;
    }

    setError('');
    setResetMessage('');
    setIsSubmitting(true);
    try {
      await sendPasswordResetWithFirebase(trimmedEmail);
      setResetMessage(
        `Password reset link sent to ${trimmedEmail}. Check your inbox or spam folder.`
      );
    } catch (err) {
      setError(err.message || 'Could not send password reset email. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setResetMessage('');
  };

  return (
    <div className="cyber-grid relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-slate-100 text-slate-900 dark:bg-[#060913] dark:text-slate-100">
      {/* Ambient neon glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/3 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-1/3 -bottom-36 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      </div>

      {/* Top HUD Bar */}
      <header className="relative z-10 flex h-16 shrink-0 items-center justify-between border-b border-cyan-500/20 bg-white/80 px-5 backdrop-blur-md md:px-10 dark:bg-[#080d1a]/85">
        <button
          type="button"
          onClick={mode === 'forgot' ? () => switchMode('login') : onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/25 bg-slate-100/80 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:bg-[#0f172a] dark:text-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{mode === 'forgot' ? 'Back to Login' : 'Back'}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-lg border border-cyan-500/25 bg-slate-100/80 p-2 text-slate-700 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:bg-[#0f172a] dark:text-cyan-300"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* Centered Auth HUD Card */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
        <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-cyan-500/35 bg-white/90 p-7 shadow-[0_0_45px_rgba(6,182,212,0.18)] backdrop-blur-md dark:border-cyan-400/30 dark:bg-[#0b1222]/90">
          {/* HUD corner brackets */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-cyan-500 dark:border-cyan-400" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-cyan-500 dark:border-cyan-400" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-emerald-500 dark:border-emerald-400" />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-2 border-r-2 border-emerald-500 dark:border-emerald-400" />

          <div className="text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-cyan-700 uppercase dark:border-cyan-400/30 dark:text-cyan-300">
              <Zap className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
              <span>
                {mode === 'forgot' ? 'ACCESS RECOVERY // RESET' : 'ACCESS TERMINAL // LOGIN'}
              </span>
            </div>

            <div className="mx-auto mt-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-600 shadow-[0_0_24px_rgba(6,182,212,0.28)] dark:text-cyan-300">
              {mode === 'forgot' ? (
                <KeyRound className="h-7 w-7" />
              ) : (
                <ShieldCheck className="h-7 w-7" />
              )}
            </div>

            <h1 className="mt-4 font-display text-xl font-bold tracking-wider text-slate-900 uppercase dark:text-white">
              {mode === 'forgot' ? 'Reset Password' : 'Player Login'}
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {mode === 'forgot'
                ? 'Enter your registered email to receive a Firebase password reset link'
                : 'Sign in with Firebase Auth to launch the JobCheck AI scanner'}
            </p>
          </div>

          {!isFirebaseReady && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-700 dark:text-amber-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Firebase keys are missing in <code className="font-mono">.env</code>. Add{' '}
                <code className="font-mono">VITE_FIREBASE_API_KEY</code>,{' '}
                <code className="font-mono">VITE_FIREBASE_AUTH_DOMAIN</code>, and{' '}
                <code className="font-mono">VITE_FIREBASE_PROJECT_ID</code>.
              </span>
            </div>
          )}

          {mode === 'forgot' ? (
            <form onSubmit={handleForgotSubmit} className="mt-5 space-y-4">
              {error && (
                <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-2 font-mono text-xs text-red-600 dark:text-red-300">
                  {error}
                </div>
              )}

              {resetMessage && (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2.5 text-xs text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{resetMessage}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="reset-email"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Registered Email
                </label>
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                    if (resetMessage) setResetMessage('');
                  }}
                  placeholder="you@example.com"
                  autoFocus
                  className="mt-1.5 w-full rounded-xl border border-cyan-500/30 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-500 focus:shadow-[0_0_16px_rgba(6,182,212,0.18)] dark:bg-[#0f172a] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 py-3 font-display text-sm font-bold tracking-wider text-slate-950 uppercase shadow-[0_0_24px_rgba(34,211,238,0.4)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Reset Link...</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    <span>Send Reset Link</span>
                  </>
                )}
              </button>

              <div className="border-t border-cyan-500/20 pt-4 text-center text-xs text-slate-500 dark:text-slate-400">
                Remembered your password?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-mono font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
                >
                  Back to Login
                </button>
              </div>
            </form>
          ) : (
            <>
              <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
                {error && (
                  <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-2 font-mono text-xs text-red-600 dark:text-red-300">
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="login-email"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@example.com"
                    autoFocus
                    className="mt-1.5 w-full rounded-xl border border-cyan-500/30 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-500 focus:shadow-[0_0_16px_rgba(6,182,212,0.18)] dark:bg-[#0f172a] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="font-mono text-[11px] font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative mt-1.5">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-cyan-500/30 bg-white py-2.5 pr-10 pl-3.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-500 focus:shadow-[0_0_16px_rgba(6,182,212,0.18)] dark:bg-[#0f172a] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-2.5 flex items-center text-slate-400 hover:text-cyan-500"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 py-3 font-display text-sm font-bold tracking-wider text-slate-950 uppercase shadow-[0_0_24px_rgba(34,211,238,0.4)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>Login &amp; Enter Chat</span>
                  )}
                </button>
              </form>

              <div className="mt-5 border-t border-cyan-500/20 pt-4 text-center text-xs text-slate-500 dark:text-slate-400">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={onGoToRegister}
                  className="font-mono font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
                >
                  Register here
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
