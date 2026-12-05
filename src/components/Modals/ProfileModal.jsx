import { Lock, MessageSquare, User, X } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

export function ProfileModal({ isOpen, onClose }) {
  const { profile, conversations } = useChat();

  if (!isOpen) return null;

  const totalMessages = conversations.reduce((sum, c) => sum + c.messages.length, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
        className="w-full max-w-md overflow-hidden rounded-2xl border border-cyan-500/35 bg-white shadow-[0_0_40px_rgba(6,182,212,0.22)] dark:border-cyan-400/30 dark:bg-[#0b1222]"
      >
        <div className="flex items-center justify-between border-b border-cyan-500/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <User className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
            <h2
              id="profile-title"
              className="font-display text-sm font-bold tracking-wider text-slate-900 uppercase dark:text-white"
            >
              Player Profile
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
            aria-label="Close profile"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {/* Stats summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-cyan-500/20 bg-slate-50 p-3 dark:bg-[#0f172a]">
              <div className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                Scans Run
              </div>
              <div className="mt-1 flex items-center gap-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                <MessageSquare className="h-4 w-4 text-cyan-500" />
                {conversations.length}
              </div>
            </div>
            <div className="rounded-xl border border-cyan-500/20 bg-slate-50 p-3 dark:bg-[#0f172a]">
              <div className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                Total Messages
              </div>
              <div className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                {totalMessages}
              </div>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <span>Display Name</span>
              <Lock className="h-3 w-3 text-cyan-500" aria-hidden="true" />
            </label>
            <input
              type="text"
              value={profile.name}
              readOnly
              disabled
              className="mt-1 w-full cursor-not-allowed rounded-xl border border-cyan-500/20 bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 outline-none dark:bg-[#0f172a] dark:text-slate-200"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <span>Email</span>
              <Lock className="h-3 w-3 text-cyan-500" aria-hidden="true" />
            </label>
            <input
              type="email"
              value={profile.email}
              readOnly
              disabled
              className="mt-1 w-full cursor-not-allowed rounded-xl border border-cyan-500/20 bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 outline-none dark:bg-[#0f172a] dark:text-slate-200"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <span>Role / Workspace Label</span>
              <Lock className="h-3 w-3 text-cyan-500" aria-hidden="true" />
            </label>
            <input
              type="text"
              value={profile.role}
              readOnly
              disabled
              className="mt-1 w-full cursor-not-allowed rounded-xl border border-cyan-500/20 bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 outline-none dark:bg-[#0f172a] dark:text-slate-200"
            />
          </div>

          <div className="flex items-center justify-end border-t border-cyan-500/20 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.35)] transition hover:brightness-110"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
