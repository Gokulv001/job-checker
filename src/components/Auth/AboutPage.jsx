import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  FileSearch,
  Layers,
  Lock,
  Moon,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Verified,
  Zap,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const TEAM_MEMBERS = [
  {
    name: 'Kathiravan MM',
    initials: 'KM',
    tag: 'MEMBER // 01',
    role: 'Project Creator & Developer',
    photo: '/team/kathiravan.jpg',
  },
  {
    name: 'Kishore R',
    initials: 'KR',
    tag: 'MEMBER // 02',
    role: 'Project Creator & Developer',
    photo: '/team/kishore.jpg',
  },
  {
    name: 'Giri R',
    initials: 'GR',
    tag: 'MEMBER // 03',
    role: 'Project Creator & Developer',
    photo: '/team/giri.jpg',
  },
  {
    name: 'Subramaniyabharathi S',
    initials: 'SS',
    tag: 'MEMBER // 04',
    role: 'Project Creator & Developer',
    photo: '/team/subramaniyabharathi.jpg',
  },
];

function TeamMemberCard({ member }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-cyan-500/35 bg-white/90 shadow-[0_10px_30px_rgba(6,182,212,0.12)] backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-cyan-400/75 hover:shadow-[0_18px_42px_rgba(6,182,212,0.26)] dark:border-cyan-400/30 dark:bg-[#0b1222]/90">
      {/* ID Card Top Lanyard Slot & Header Strip */}
      <div className="relative border-b border-cyan-500/20 bg-gradient-to-r from-cyan-500/15 via-emerald-500/10 to-cyan-500/15 px-3.5 pt-2.5 pb-2">
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full border border-cyan-500/40 bg-slate-200/80 dark:bg-[#060913]" />
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold tracking-widest text-cyan-700 dark:text-cyan-300">
            {member.tag}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
            ID
          </span>
        </div>
      </div>

      {/* Large ID-Card Portrait Photo */}
      <div className="p-3 pb-0">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border-2 border-cyan-400/45 bg-white shadow-[0_0_24px_rgba(6,182,212,0.18)] transition duration-300 group-hover:border-emerald-400/70">
          {member.photo && !imgFailed ? (
            <img
              src={member.photo}
              alt={`${member.name} ID portrait`}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 font-display text-3xl font-bold text-cyan-700 dark:text-cyan-300">
              {member.initials}
            </div>
          )}

          {/* Subtle corner HUD markers over photo */}
          <span className="pointer-events-none absolute top-1.5 left-1.5 h-3 w-3 border-t-2 border-l-2 border-cyan-400/80" />
          <span className="pointer-events-none absolute top-1.5 right-1.5 h-3 w-3 border-t-2 border-r-2 border-cyan-400/80" />
          <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b-2 border-l-2 border-emerald-400/80" />
          <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b-2 border-r-2 border-emerald-400/80" />
        </div>
      </div>

      {/* ID Card Details Footer */}
      <div className="flex flex-1 flex-col justify-between p-3.5 text-center">
        <div>
          <h3 className="font-display text-sm font-bold tracking-wide text-slate-900 dark:text-white">
            {member.name}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {member.role}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-cyan-500/20 pt-2 font-mono text-[9px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          <span>JOBCHECK AI</span>
          <span className="text-emerald-600 dark:text-emerald-400">VERIFIED</span>
        </div>
      </div>
    </div>
  );
}

const PIPELINE_STEPS = [
  {
    step: 'PHASE // 01',
    icon: FileSearch,
    title: 'Paste Job or Offer Text',
    description:
      'Submit any job description, internship offer email, or recruiter DM — or test immediately with built-in scam & real-job sample prompts.',
  },
  {
    step: 'PHASE // 02',
    icon: Radar,
    title: '4-Second Tactical Scan',
    description:
      'Our scanner initiates a focused pre-analysis sweep and streams structured forensic feedback in real time via Server-Sent Events (SSE).',
  },
  {
    step: 'PHASE // 03',
    icon: ShieldAlert,
    title: 'Verdict & Risk Rating',
    description:
      'Classifies each posting as Likely Real (Low Risk), Suspicious / Needs Verification (Medium Risk), or Likely Fake / Scam (High Risk).',
  },
  {
    step: 'PHASE // 04',
    icon: Verified,
    title: 'Verification Protocol',
    description:
      'Generates 3–5 concrete verification steps so you can confirm the company domain, official careers portal, and recruiter identity safely.',
  },
];

const RED_FLAGS = [
  'Upfront fees for training, software, onboarding kits, or certification',
  'Interviews conducted strictly via Telegram or WhatsApp',
  'Recruiter emails from personal domains (@gmail.com, @yahoo.com)',
  'Unrealistic pay promised with zero experience or instant selection',
  'Requests for sensitive documents, bank statements, IDs, or OTPs upfront',
  'Vague role responsibilities, urgency pressure, or mismatched company details',
];

const LEGITIMACY_SIGNALS = [
  'Realistic compensation aligned with industry standards and role scope',
  'Clear technical, domain, and day-to-day responsibility requirements',
  'Official corporate email domain and verifiable company website',
  'Applications routed through recognized ATS or official careers portals',
  'Structured multi-stage interview process (screening, technical, culture fit)',
  'Consistent company details without pressure to pay or rush decisions',
];

const SYSTEM_CAPABILITIES = [
  {
    icon: Sparkles,
    title: 'Dedicated AI Scam Analyst',
    description:
      'Specialized system prompt tuned exclusively for recruitment fraud detection, delivering structured Job Overview, Reasons & Evidence, and Verification steps.',
  },
  {
    icon: Zap,
    title: 'Real-Time SSE Streaming',
    description:
      'Token-by-token live streaming responses with Markdown & GitHub-Flavored Markdown rendering, stop generation, and one-click regenerate controls.',
  },
  {
    icon: Lock,
    title: 'Secure Auth & Key Isolation',
    description:
      'Firebase Authentication (sign up, login, password reset) paired with strict server-side API key handling so AI credentials never reach the browser.',
  },
  {
    icon: Database,
    title: 'History & Dual-Theme HUD',
    description:
      'Searchable conversation sidebar with rename/delete/clear management, automatic chat title generation, localStorage persistence, optional Supabase sync, and Dark/Light cyber-HUD modes.',
  },
];

const TECH_STACK = [
  {
    category: 'Frontend UI',
    items: ['React 18', 'Vite', 'Tailwind CSS', 'Lucide Icons', 'React Markdown (GFM)'],
  },
  {
    category: 'Backend & AI Layer',
    items: ['Node.js', 'Express.js', 'Vite API Middleware', 'OpenAI-Compatible SSE API'],
  },
  {
    category: 'Auth & Persistence',
    items: ['Firebase Auth', 'LocalStorage Sync', '.env Server Isolation'],
  },
];

export function AboutPage({ onBack, onGetStarted }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="cyber-grid relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-slate-100 text-slate-900 dark:bg-[#060913] dark:text-slate-100">
      {/* Ambient neon glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-1/4 -bottom-36 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />
      </div>

      {/* Top HUD Bar */}
      <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-cyan-500/20 bg-white/85 px-5 backdrop-blur-md md:px-10 dark:bg-[#080d1a]/90">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-slate-100/80 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:bg-[#0f172a] dark:text-cyan-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/50 bg-gradient-to-br from-cyan-500 to-emerald-500 text-slate-950 shadow-[0_0_14px_rgba(6,182,212,0.45)]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="hidden font-display text-sm font-bold tracking-wider uppercase sm:inline dark:text-white">
              JobCheck AI
            </span>
          </button>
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

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 space-y-12 px-5 py-10 md:py-12">
        {/* Project Overview Banner */}
        <section className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-white/85 p-6 shadow-[0_0_32px_rgba(6,182,212,0.12)] backdrop-blur-md sm:p-8 dark:border-cyan-400/25 dark:bg-[#0b1222]/90">
          <span className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t-2 border-l-2 border-cyan-500 dark:border-cyan-400" />
          <span className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t-2 border-r-2 border-cyan-500 dark:border-cyan-400" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b-2 border-l-2 border-emerald-500 dark:border-emerald-400" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 border-b-2 border-r-2 border-emerald-500 dark:border-emerald-400" />

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700 dark:border-cyan-400/30 dark:text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
            <span>PROJECT TITLE // JOBCHECK AI</span>
          </div>

          <div className="mt-5 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-cyan-500/5 px-4 py-3.5 shadow-[0_0_24px_rgba(6,182,212,0.16)] sm:px-5 sm:py-4">
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">
              Highlighted Project Title
            </span>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-wider uppercase sm:text-4xl">
              <span className="bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(34,211,238,0.3)]">
                AI Fake Job Poster Detector
              </span>
            </h1>
            <p className="mt-1.5 font-display text-xs font-semibold tracking-wider text-slate-700 uppercase sm:text-sm dark:text-slate-200">
              Protecting Job Seekers From Recruitment Scams
            </p>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong className="font-semibold text-slate-900 dark:text-white">
              AI Fake Job Poster Detector (JobCheck AI)
            </strong>{' '}
            is an intelligent Fake Job &amp; Recruitment Scam Detection web application built to help
            students, fresh graduates, and working professionals verify job descriptions,
            internship offers, and recruiter messages before applying or sharing sensitive personal
            information. Instead of guessing whether a posting is legitimate, users receive a
            structured, evidence-backed verdict highlighting both red flags and legitimacy signals,
            plus practical verification steps.
          </p>
        </section>

        {/* Project Team Section */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                SQUAD ROSTER // PROJECT TEAM
              </span>
              <h2 className="mt-1 flex items-center gap-2 font-display text-xl font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                <Users className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />
                <span>Developed By</span>
              </h2>
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              4 Team Members
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>
        </section>

        {/* How It Works Pipeline */}
        <section>
          <div className="mb-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              OPERATIONAL WORKFLOW // END-TO-END
            </span>
            <h2 className="mt-1 font-display text-xl font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              How JobCheck AI Works
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-white/85 p-5 shadow-[0_0_24px_rgba(6,182,212,0.08)] backdrop-blur-md dark:border-cyan-400/25 dark:bg-[#0b1222]/85"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold tracking-widest text-cyan-700 dark:text-cyan-400">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Red Flags vs Legitimacy Signals */}
        <section>
          <div className="mb-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              DETECTION MATRIX // SIGNAL ANALYSIS
            </span>
            <h2 className="mt-1 font-display text-xl font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              What the Analyzer Evaluates
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Red Flags */}
            <div className="rounded-2xl border border-rose-500/30 bg-white/85 p-6 shadow-[0_0_24px_rgba(244,63,94,0.08)] backdrop-blur-md dark:border-rose-400/25 dark:bg-[#0b1222]/85">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-rose-500 dark:text-rose-400" />
                <h3 className="font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                  Scam Red Flags Detected
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {RED_FLAGS.map((flag) => (
                  <li
                    key={flag}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500 dark:bg-rose-400" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legitimacy Signals */}
            <div className="rounded-2xl border border-emerald-500/30 bg-white/85 p-6 shadow-[0_0_24px_rgba(16,185,129,0.08)] backdrop-blur-md dark:border-emerald-400/25 dark:bg-[#0b1222]/85">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />
                <h3 className="font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                  Legitimacy Signals Checked
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {LEGITIMACY_SIGNALS.map((signal) => (
                  <li
                    key={signal}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    <span>{signal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* System Capabilities */}
        <section>
          <div className="mb-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              CORE MODULES // PLATFORM FEATURES
            </span>
            <h2 className="mt-1 flex items-center gap-2 font-display text-xl font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              <Layers className="h-5 w-5 text-cyan-500 dark:text-cyan-400" />
              <span>Full Project Features</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {SYSTEM_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-cyan-500/25 bg-white/85 p-5 shadow-[0_0_24px_rgba(6,182,212,0.08)] backdrop-blur-md dark:border-cyan-400/25 dark:bg-[#0b1222]/85"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Architecture & Tech Stack */}
        <section>
          <div className="mb-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              SYSTEM ARCHITECTURE // TECH STACK
            </span>
            <h2 className="mt-1 flex items-center gap-2 font-display text-xl font-bold tracking-wide text-slate-900 uppercase dark:text-white">
              <Cpu className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />
              <span>Built With Modern Web &amp; AI Infrastructure</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-cyan-500/25 bg-white/85 p-5 backdrop-blur-md dark:border-cyan-400/25 dark:bg-[#0b1222]/85"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-800 dark:border-cyan-400/25 dark:bg-[#0f172a] dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-cyan-500/30 bg-white/85 p-6 text-center backdrop-blur-md sm:flex-row sm:text-left dark:border-cyan-400/25 dark:bg-[#0b1222]/90">
          <div>
            <h2 className="font-display text-base font-bold tracking-wide text-slate-900 uppercase sm:text-lg dark:text-white">
              Ready to Scan a Job Posting?
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              Sign in to access the JobCheck AI command center and test any job offer right away.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="rounded-xl border border-cyan-500/30 bg-slate-100/80 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:bg-[#0f172a] dark:text-cyan-300"
            >
              Back to Home
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-2.5 font-display text-xs font-bold tracking-wider text-slate-950 uppercase shadow-[0_0_24px_rgba(34,211,238,0.4)] transition hover:scale-[1.02] hover:brightness-110"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

