import { useState } from 'react';
import {
  ArrowRight,
  Info,
  Moon,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Verified,
  Zap,
} from 'lucide-react';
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

const FLOATING_NODES = [
  { top: '18%', left: '12%', delay: '0s', size: 'h-2 w-2', color: 'bg-cyan-400' },
  { top: '28%', right: '14%', delay: '1.1s', size: 'h-2.5 w-2.5', color: 'bg-emerald-400' },
  { top: '58%', left: '8%', delay: '2.2s', size: 'h-1.5 w-1.5', color: 'bg-emerald-400' },
  { top: '62%', right: '10%', delay: '0.7s', size: 'h-2 w-2', color: 'bg-cyan-400' },
  { top: '42%', left: '22%', delay: '1.8s', size: 'h-1.5 w-1.5', color: 'bg-cyan-300' },
  { top: '38%', right: '22%', delay: '2.8s', size: 'h-1.5 w-1.5', color: 'bg-emerald-300' },
];

function Tilt3DCard({ item, index }) {
  const Icon = item.icon;
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 16;
    const rotateX = (0.5 - y) * 16;

    setTilt({
      rotateX,
      rotateY,
      glowX: x * 100,
      glowY: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  };

  return (
    <div
      className="perspective-stage rise-3d"
      style={{ animationDelay: `${260 + index * 90}ms` }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) ${
            tilt.active ? 'translateZ(12px) scale(1.02)' : 'translateZ(0px) scale(1)'
          }`,
          transition: tilt.active
            ? 'transform 120ms ease-out, box-shadow 200ms ease-out, border-color 200ms ease-out'
            : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease-out, border-color 300ms ease-out',
        }}
        className="preserve-3d group relative h-full overflow-hidden rounded-2xl border border-cyan-500/25 bg-white/85 p-5 shadow-[0_12px_30px_rgba(6,182,212,0.1)] backdrop-blur-md hover:border-cyan-400/60 hover:shadow-[0_20px_45px_rgba(6,182,212,0.22)] dark:border-cyan-400/25 dark:bg-[#0b1222]/85 dark:hover:border-cyan-400/55 dark:hover:shadow-[0_22px_50px_rgba(6,182,212,0.2)]"
      >
        {/* Dynamic 3D mouse spotlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(240px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(34, 211, 238, 0.18), transparent 70%)`,
          }}
        />

        {/* Sweeping laser scanline on hover */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-12 -translate-y-full bg-gradient-to-b from-transparent via-cyan-400/15 to-transparent opacity-0 transition-all duration-700 group-hover:translate-y-[320%] group-hover:opacity-100" />

        <span className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-cyan-400/70" />
        <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-emerald-400/60" />

        <div
          className="relative flex items-center justify-between"
          style={{ transform: 'translateZ(18px)' }}
        >
          <span className="font-mono text-[10px] font-semibold tracking-widest text-cyan-700 dark:text-cyan-400">
            {item.tag}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_14px_rgba(16,185,129,0.22)] transition-transform duration-300 group-hover:scale-110">
            <Icon className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
          </span>
        </div>

        <h2
          className="relative mt-3 font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white"
          style={{ transform: 'translateZ(26px)' }}
        >
          {item.title}
        </h2>

        <p
          className="relative mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
          style={{ transform: 'translateZ(14px)' }}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}

export function LandingPage({ onGetStarted, onAbout }) {
  const { theme, toggleTheme } = useTheme();
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 });

  const handleStageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroParallax({ x, y });
  };

  const handleStageMouseLeave = () => {
    setHeroParallax({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      className="cyber-grid relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-slate-100 text-slate-900 dark:bg-[#060913] dark:text-slate-100"
    >
      {/* Ambient neon glows + 3D perspective floor + floating holo particles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-36 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${heroParallax.x * -32}px, ${heroParallax.y * -24}px, 0)`,
          }}
        />
        <div
          className="absolute right-1/4 -bottom-36 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${heroParallax.x * 32}px, ${heroParallax.y * 24}px, 0)`,
          }}
        />

        {/* 3D receding cyber grid floor */}
        <div className="cyber-floor-3d absolute inset-x-[-20%] bottom-[-14%] h-[48vh] opacity-70 dark:opacity-85" />

        {/* Floating ambient 3D particles */}
        {FLOATING_NODES.map((node, idx) => (
          <span
            key={idx}
            className={`particle-drift absolute rounded-full blur-[0.5px] ${node.size} ${node.color}`}
            style={{
              top: node.top,
              left: node.left,
              right: node.right,
              animationDelay: node.delay,
              boxShadow: '0 0 12px currentColor',
            }}
          />
        ))}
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
            onClick={onAbout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/25 bg-slate-100/80 px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:bg-[#0f172a] dark:text-cyan-300"
          >
            <Info className="h-3.5 w-3.5" />
            <span>About</span>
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
      <main className="perspective-stage relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-12 text-center">
        <div
          className="rise-3d inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700 shadow-[0_0_20px_rgba(6,182,212,0.16)] dark:border-cyan-400/30 dark:text-cyan-300"
          style={{ animationDelay: '40ms' }}
        >
          <Zap className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
          <span>RECRUITMENT DEFENSE SYSTEM // ONLINE</span>
        </div>

        {/* 3D Gyroscope Shield Emblem */}
        <div
          className="perspective-stage rise-3d relative mt-7 flex h-32 w-32 items-center justify-center"
          style={{ animationDelay: '90ms' }}
        >
          <div
            className="preserve-3d relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${heroParallax.y * -18}deg) rotateY(${heroParallax.x * 22}deg)`,
            }}
          >
            {/* Outer volumetric neon halo */}
            <div className="absolute h-28 w-28 rounded-full bg-cyan-500/20 blur-xl dark:bg-cyan-400/20" />

            {/* 3D Orbital Rings */}
            <div className="orbit-3d-a pointer-events-none absolute h-28 w-28 rounded-full border-2 border-cyan-400/60 shadow-[0_0_18px_rgba(34,211,238,0.45)]" />
            <div className="orbit-3d-b pointer-events-none absolute h-24 w-24 rounded-full border border-dashed border-emerald-400/70 shadow-[0_0_14px_rgba(52,211,153,0.35)]" />
            <div className="orbit-3d-c pointer-events-none absolute h-20 w-20 rounded-full border border-cyan-300/45" />

            {/* Floating 3D Core Shield Cube/Card */}
            <div className="float-3d relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/60 bg-gradient-to-br from-cyan-500/25 via-slate-900/20 to-emerald-500/25 text-cyan-600 shadow-[0_14px_34px_rgba(6,182,212,0.42),inset_0_0_16px_rgba(34,211,238,0.25)] backdrop-blur-md dark:text-cyan-300">
              <span className="scan-beam pointer-events-none absolute inset-x-0 h-5 bg-gradient-to-b from-transparent via-cyan-300/45 to-transparent" />
              <ShieldCheck className="relative h-8 w-8 drop-shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
            </div>
          </div>
        </div>

        <h1
          className="rise-3d mt-5 max-w-3xl font-display text-3xl font-extrabold tracking-wider text-slate-900 uppercase sm:text-5xl dark:text-white"
          style={{
            animationDelay: '140ms',
            transform: `perspective(1000px) rotateX(${heroParallax.y * -4}deg) rotateY(${heroParallax.x * 5}deg)`,
            transition: 'transform 280ms ease-out',
          }}
        >
          Detect{' '}
          <span className="bg-gradient-to-r from-cyan-500 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(34,211,238,0.28)]">
            Fake Jobs
          </span>{' '}
          Before You Apply
        </h1>

        <p
          className="rise-3d mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
          style={{ animationDelay: '180ms' }}
        >
          Enter the JobCheck AI command center to scan job descriptions, offer letters, and
          recruiter messages with clear, evidence-backed real-or-fake verdicts.
        </p>

        {/* 3D Depth CTA Buttons */}
        <div
          className="rise-3d mt-8 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: '220ms' }}
        >
          <button
            type="button"
            onClick={onGetStarted}
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border-b-4 border-emerald-600/80 bg-gradient-to-r from-cyan-400 to-emerald-400 px-7 py-3.5 font-display text-sm font-bold tracking-wider text-slate-950 uppercase shadow-[0_12px_30px_rgba(34,211,238,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(34,211,238,0.55)] hover:brightness-110 active:translate-y-0.5 active:border-b-2"
          >
            <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/35 transition-transform duration-700 group-hover:translate-x-[340%]" />
            <span className="relative">Get Started</span>
            <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={onAbout}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-cyan-500/35 border-b-4 border-b-cyan-500/55 bg-white/85 px-6 py-3.5 font-display text-sm font-bold tracking-wider text-cyan-700 uppercase shadow-[0_10px_26px_rgba(6,182,212,0.16)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/75 hover:bg-cyan-500/10 hover:shadow-[0_16px_34px_rgba(6,182,212,0.28)] active:translate-y-0.5 active:border-b-2 dark:border-cyan-400/35 dark:border-b-cyan-400/50 dark:bg-[#0b1222]/85 dark:text-cyan-300 dark:hover:bg-cyan-500/15"
          >
            <Info className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            <span>About Project</span>
          </button>
        </div>

        {/* 3D Tilt Feature Cards */}
        <div className="mt-14 grid w-full grid-cols-1 gap-5 text-left md:grid-cols-3">
          {FEATURES.map((item, index) => (
            <Tilt3DCard key={item.tag} item={item} index={index} />
          ))}
        </div>
      </main>
    </div>
  );
}
