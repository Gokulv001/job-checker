import { useEffect } from 'react';
import { LogOut, X } from 'lucide-react';

export function LogoutConfirmModal({ isOpen, onCancel, onConfirm }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-red-500/35 bg-white shadow-[0_0_40px_rgba(239,68,68,0.2)] dark:border-red-500/35 dark:bg-[#0b1222]"
      >
        <div className="flex items-center justify-between border-b border-cyan-500/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <LogOut className="h-5 w-5 text-red-500" />
            <h2
              id="logout-title"
              className="font-display text-sm font-bold tracking-wider text-slate-900 uppercase dark:text-white"
            >
              Confirm Logout
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
            aria-label="Close logout confirmation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Are you sure you want to log out of{' '}
            <span className="font-semibold text-slate-900 dark:text-white">JobCheck AI</span>? Your
            current in-memory session will end.
          </p>

          <div className="mt-5 flex items-center justify-end gap-2.5 border-t border-cyan-500/20 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-200 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_18px_rgba(239,68,68,0.4)] transition hover:bg-red-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

