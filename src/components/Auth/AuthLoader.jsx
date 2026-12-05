import { useEffect, useState } from 'react';
import { ShieldCheck, Zap } from 'lucide-react';

const AUTH_LOAD_DURATION_MS = 4000;
const RING_RADIUS = 68;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function AuthLoader({ mode = 'login', userName = '', onComplete }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const next = Math.min(Date.now() - start, AUTH_LOAD_DURATION_MS);
      setElapsed(next);
      if (next >= AUTH_LOAD_DURATION_MS) {
        clearInterval(interval);
      }
    }, 30);

    const timer = setTimeout(() => {
      onComplete?.();
    }, AUTH_LOAD_DURATION_MS);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  const ratio = Math.min(1, elapsed / AUTH_LOAD_DURATION_MS);
  const progress = Math.round(ratio * 100);
  const remainingSec = Math.max(0, (AUTH_LOAD_DURATION_MS - elapsed) / 1000).toFixed(1);
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - ratio);

  return (
    <div
      className="cyber-grid relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-100 px-4 text-slate-900 dark:bg-[#060913] dark:text-slate-100"
      role="status"
      aria-live="polite"
      aria-label="Loading workspace"
    >
      {/* Ambient neon glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-1/3 bottom-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center animate-fade-in">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-cyan-700 uppercase dark:border-cyan-400/30 dark:text-cyan-300">
          <Zap className="h-3.5 w-3.5 animate-pulse text-emerald-500 dark:text-emerald-400" />
          <span>{mode === 'register' ? 'OPERATOR REGISTERED' : 'ACCESS GRANTED'}</span>
          <span className="text-slate-400 dark:text-slate-500">//</span>
          <span>{remainingSec}s</span>
        </div>

        {/* Round Circular Loading Ring */}
        <div className="relative mt-7 flex h-48 w-48 items-center justify-center">
          {/* Outer rotating dashed HUD ring */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/40 animate-spin-slow dark:border-cyan-400/40" />

          {/* Inner reverse-spinning arc */}
          <div className="absolute inset-3 rounded-full border-2 border-emerald-500/35 border-t-transparent border-b-transparent animate-spin-reverse dark:border-emerald-400/45 dark:border-t-transparent dark:border-b-transparent" />

          {/* SVG Circular Progress */}
          <svg
            className="h-44 w-44 -rotate-90 drop-shadow-[0_0_18px_rgba(34,211,238,0.45)]"
            viewBox="0 0 160 160"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="authRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
            <circle
              cx="80"
              cy="80"
              r={RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              className="text-slate-300/60 dark:text-slate-800/80"
            />
            <circle
              cx="80"
              cy="80"
              r={RING_RADIUS}
              fill="none"
              stroke="url(#authRingGradient)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 45ms linear' }}
            />
          </svg>

          {/* Center Core */}
          <div className="absolute flex flex-col items-center justify-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/45 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-600 shadow-[0_0_20px_rgba(6,182,212,0.3)] dark:text-cyan-300">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <span className="mt-2 font-display text-xl font-bold tracking-wider text-slate-900 dark:text-white">
              {progress}%
            </span>
          </div>
        </div>

        <h1 className="mt-6 font-display text-xl font-bold tracking-wider text-slate-900 uppercase sm:text-2xl dark:text-white">
          {userName ? `Welcome, ${userName}` : 'Entering Command Center'}
        </h1>

        <p className="mt-2 font-mono text-xs tracking-wider text-cyan-700 uppercase dark:text-cyan-300">
          {mode === 'register'
            ? 'INITIALIZING NEW PROFILE & SCANNER...'
            : 'LOADING JOBCHECK AI WORKSPACE...'}
        </p>
      </div>
    </div>
  );
}

