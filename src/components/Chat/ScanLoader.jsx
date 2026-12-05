import { useEffect, useState } from 'react';
import { Crosshair, ShieldCheck, Zap } from 'lucide-react';

const SCAN_DURATION_MS = 4000;

const SCAN_PHASES = [
  'INITIALIZING THREAT SCANNER...',
  'PARSING JOB INTEL & COMPENSATION...',
  'DETECTING RECRUITMENT SCAM SIGNATURES...',
  'COMPILING VERDICT & OPENING CHAT...',
];

export function ScanLoader() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const next = Math.min(Date.now() - start, SCAN_DURATION_MS);
      setElapsed(next);
      if (next >= SCAN_DURATION_MS) {
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  const progress = Math.min(100, Math.round((elapsed / SCAN_DURATION_MS) * 100));
  const remainingSec = Math.max(0, (SCAN_DURATION_MS - elapsed) / 1000).toFixed(1);
  const phaseIndex =
    progress < 25 ? 0 : progress < 55 ? 1 : progress < 85 ? 2 : 3;

  return (
    <div
      className="flex flex-1 items-center justify-center px-4 py-8 animate-fade-in"
      role="status"
      aria-live="polite"
      aria-label="Analyzing job description"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-cyan-500/35 bg-white/90 p-7 text-center shadow-[0_0_45px_rgba(6,182,212,0.18)] backdrop-blur-md dark:border-cyan-400/30 dark:bg-[#0b1222]/90">
        {/* HUD corner accents */}
        <span className="pointer-events-none absolute top-2 left-2 h-3.5 w-3.5 border-t-2 border-l-2 border-cyan-500 dark:border-cyan-400" />
        <span className="pointer-events-none absolute top-2 right-2 h-3.5 w-3.5 border-t-2 border-r-2 border-cyan-500 dark:border-cyan-400" />
        <span className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-emerald-500 dark:border-emerald-400" />
        <span className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-emerald-500 dark:border-emerald-400" />

        {/* Status badge */}
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-cyan-700 uppercase dark:border-cyan-400/30 dark:text-cyan-300">
          <Zap className="h-3 w-3 animate-pulse text-emerald-500 dark:text-emerald-400" />
          <span>INTEL SCAN ACTIVE</span>
          <span className="text-slate-400 dark:text-slate-500">//</span>
          <span>{remainingSec}s</span>
        </div>

        {/* Center rotating HUD reticle */}
        <div className="relative mx-auto mt-6 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/50 animate-spin-slow dark:border-cyan-400/50" />
          <div className="absolute inset-2 rounded-full border-2 border-emerald-500/40 border-t-transparent animate-spin-reverse dark:border-emerald-400/50 dark:border-t-transparent" />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-600 shadow-[0_0_24px_rgba(34,211,238,0.28)] dark:text-cyan-300">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <Crosshair className="absolute -right-1 -bottom-1 h-4 w-4 text-emerald-500 dark:text-emerald-400" />
        </div>

        <h2 className="mt-5 font-display text-lg font-bold tracking-wider text-slate-900 uppercase dark:text-white">
          Scanning Job Intel
        </h2>

        <p className="mt-1.5 font-mono text-xs tracking-wide text-cyan-700 dark:text-cyan-300">
          {SCAN_PHASES[phaseIndex]}
        </p>

        {/* Progress bar */}
        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
            <span>SCAN PROGRESS</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">{progress}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full border border-cyan-500/25 bg-slate-200/80 p-0.5 dark:border-cyan-400/25 dark:bg-slate-900">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-emerald-400 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.65)] transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

