import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export function SuccessToast({ toast, onClose, durationMs = 5500 }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => {
      onClose?.();
    }, durationMs);
    return () => clearTimeout(timer);
  }, [toast, onClose, durationMs]);

  if (!toast) return null;

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="toast-slide-in fixed top-4 right-4 z-[60] w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-2xl border border-emerald-500/45 bg-white/95 shadow-[0_12px_36px_rgba(16,185,129,0.25)] backdrop-blur-md dark:border-emerald-400/40 dark:bg-[#0b1222]/95"
    >
      <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-emerald-400/80" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-cyan-400/80" />

      <div className="flex items-start gap-3 p-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/50 bg-emerald-500/15 text-emerald-600 shadow-[0_0_14px_rgba(16,185,129,0.3)] dark:text-emerald-400">
          <CheckCircle2 className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          <span className="block font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            {toast.tag || 'AUTH // SUCCESS'}
          </span>
          <p className="mt-0.5 font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
            {toast.title}
          </p>
          {toast.message && (
            <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-300">
              {toast.message}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 transition hover:bg-emerald-500/10 hover:text-slate-700 dark:hover:text-white"
          aria-label="Close notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Shrinking timer bar */}
      <div className="h-1 w-full bg-slate-200/70 dark:bg-slate-800/80">
        <div
          className="toast-progress h-full bg-gradient-to-r from-cyan-400 to-emerald-400"
          style={{ animationDuration: `${durationMs}ms` }}
        />
      </div>
    </div>
  );
}

