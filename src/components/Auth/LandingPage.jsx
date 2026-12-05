import { ArrowRight, Moon, Radar, ShieldAlert, ShieldCheck, Sun, Verified, Zap } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const FEATURES = [
  {
    icon: Radar,
    tag: 'SCAN // 01',
    title: '4-Second Intel Scan',
    description:
      'Paste any job post, internship email, or recruiter DM to trigger an automated scam-signature scan.',
  },
  {
    icon: ShieldAlert,
    tag: 'RADAR // 02',
    title: 'Red Flag Detection',
    description:
      'Flags upfront training fees, Telegram-only hiring, unrealistic pay, and personal email domains.',
  },
  {
    icon: Verified,
    tag: 'INTEL // 03',
    title: 'Verification Protocol',
    description:
      'Get actionable verification steps to confirm the company, domain, and role before applying.',
  },
];

export function LandingPage({ onGetStarted }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="cyber-grid relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-slate-100 text-slate-900 dark:bg-[#060913] dark:text-slate-100">
      {/* Ambient neon glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-1/4 -bottom-36 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      </div>

      {/* Top HUD Bar */}
      <header className="relative z-10 flex h-16 shrink-0 items-center justify-between border-b border-cyan-500/20 bg-white/80 px-5 backdrop-blur-md md:px-10 dark:bg-[#080d1a]/85">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/50 bg-gradient-to-br from-cyan-500 to-emerald-500 text-slate-950 shadow-[0_0_14px_rgba(6,182,212,0.45)]">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-bold tracking-wider uppercase dark:text-white">
            JobCheck AI
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-cyan-500/25 bg-slate-100/80 p-2 text-slate-700 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:bg-[#0f172a] dark:text-cyan-300"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onGetStarted}
            className="rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-12 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700 dark:border-cyan-400/30 dark:text-cyan-300">
          <Zap className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
          <span>RECRUITMENT DEFENSE SYSTEM // ONLINE</span>
        </div>

        <div className="relative mt-7 flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/50 animate-spin-slow dark:border-cyan-400/50" />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/45 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 text-cyan-600 shadow-[0_0_28px_rgba(6,182,212,0.3)] dark:text-cyan-300">
            <ShieldCheck className="h-7 w-7" />
          </div>
        </div>

        <h1 className="mt-6 max-w-3xl font-display text-3xl font-extrabold tracking-wider text-slate-900 uppercase sm:text-5xl dark:text-white">
          Detect{' '}
          <span className="bg-gradient-to-r from-cyan-500 to-emerald-400 bg-clip-text text-transparent">
            Fake Jobs
          </span>{' '}
          Before You Apply
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Enter the JobCheck AI command center to scan job descriptions, offer letters, and
          recruiter messages with clear, evidence-backed real-or-fake verdicts.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onGetStarted}
            className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-7 py-3.5 font-display text-sm font-bold tracking-wider text-slate-950 uppercase shadow-[0_0_28px_rgba(34,211,238,0.45)] transition hover:scale-[1.02] hover:brightness-110"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid w-full grid-cols-1 gap-4 text-left md:grid-cols-3">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.tag}
                className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-white/85 p-5 shadow-[0_0_24px_rgba(6,182,212,0.08)] backdrop-blur-md dark:border-cyan-400/25 dark:bg-[#0b1222]/85"
              >
                <span className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-cyan-400/70" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-widest text-cyan-700 dark:text-cyan-400">
                    {item.tag}
                  </span>
                  <Icon className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                </div>
                <h2 className="mt-3 font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

