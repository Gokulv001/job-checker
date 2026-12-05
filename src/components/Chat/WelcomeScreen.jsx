import { ShieldCheck, Zap } from 'lucide-react';

export function WelcomeScreen() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-500/25 bg-white/80 p-8 text-center shadow-[0_0_40px_rgba(6,182,212,0.12)] backdrop-blur-md dark:border-cyan-400/25 dark:bg-[#0b1222]/85">
        {/* HUD corner brackets */}
        <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-cyan-500 dark:border-cyan-400" />
        <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-cyan-500 dark:border-cyan-400" />
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-emerald-500 dark:border-emerald-400" />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-2 border-r-2 border-emerald-500 dark:border-emerald-400" />

        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-cyan-700 uppercase dark:border-cyan-400/30 dark:text-cyan-300">
          <Zap className="h-3 w-3 text-emerald-500 dark:text-emerald-400" />
          <span>SYS // JOBCHECK SCANNER READY</span>
        </div>

        <div className="relative mx-auto mt-6 flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/45 animate-spin-slow dark:border-cyan-400/45" />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-600 shadow-[0_0_24px_rgba(6,182,212,0.28)] dark:text-cyan-300">
            <ShieldCheck className="h-7 w-7" />
          </div>
        </div>

        <h1 className="mt-5 font-display text-2xl font-bold tracking-wider text-slate-900 uppercase sm:text-3xl dark:text-white">
          How can I help you today?
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Paste any job description, offer letter, recruiter message, or upload a job poster image
          below to analyze whether it is{' '}
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">REAL</span> or{' '}
          <span className="font-semibold text-cyan-600 dark:text-cyan-400">FAKE</span> with clear
          tactical reasons.
        </p>
      </div>
    </div>
  );
}
