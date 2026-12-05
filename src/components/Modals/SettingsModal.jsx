import { useEffect, useState } from 'react';
import { Moon, Sliders, Sun, Trash2, X } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { useTheme } from '../../context/ThemeContext';

export function SettingsModal({ isOpen, onClose }) {
  const { conversations, clearAllChats } = useChat();
  const { theme, setTheme } = useTheme();
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setConfirmClear(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        className="w-full max-w-md overflow-hidden rounded-2xl border border-cyan-500/35 bg-white shadow-[0_0_40px_rgba(6,182,212,0.22)] dark:border-cyan-400/30 dark:bg-[#0b1222]"
      >
        <div className="flex items-center justify-between border-b border-cyan-500/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Sliders className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
            <h2
              id="settings-title"
              className="font-display text-sm font-bold tracking-wider text-slate-900 uppercase dark:text-white"
            >
              System Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
            aria-label="Close settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          {/* Theme */}
          <div>
            <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              HUD Theme
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 font-mono text-xs font-semibold uppercase transition ${
                  theme === 'dark'
                    ? 'border-cyan-400 bg-cyan-500/15 text-cyan-600 shadow-[0_0_14px_rgba(6,182,212,0.2)] dark:text-cyan-300'
                    : 'border-slate-200 text-slate-700 hover:bg-cyan-500/10 dark:border-slate-800 dark:text-slate-300'
                }`}
              >
                <Moon className="h-4 w-4" />
                Dark HUD
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 font-mono text-xs font-semibold uppercase transition ${
                  theme === 'light'
                    ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 shadow-[0_0_14px_rgba(6,182,212,0.18)] dark:text-cyan-300'
                    : 'border-slate-200 text-slate-700 hover:bg-cyan-500/10 dark:border-slate-800 dark:text-slate-300'
                }`}
              >
                <Sun className="h-4 w-4" />
                Light HUD
              </button>
            </div>
          </div>

          {/* Chat History */}
          <div className="flex items-center justify-between rounded-xl border border-cyan-500/20 bg-slate-50/70 px-4 py-3 dark:bg-[#0f172a]/70">
            <div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Clear all scan logs
              </div>
              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {conversations.length} active session{conversations.length === 1 ? '' : 's'}
              </div>
            </div>

            {confirmClear ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    clearAllChats();
                    setConfirmClear(false);
                  }}
                  className="rounded-lg bg-red-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-red-700"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="font-mono text-xs text-slate-500 hover:underline"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                disabled={conversations.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/35 px-3 py-1.5 font-mono text-xs font-semibold text-red-600 hover:bg-red-500/10 disabled:opacity-40 dark:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear all
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
