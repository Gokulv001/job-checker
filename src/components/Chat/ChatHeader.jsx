import { Menu, Moon, PanelLeftOpen, SquarePen, Sun } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { useTheme } from '../../context/ThemeContext';

export function ChatHeader({
  isSidebarOpen,
  onOpenMobileSidebar,
  onToggleDesktopSidebar,
}) {
  const { createNewChat, activeChat, isScanning } = useChat();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-cyan-500/20 bg-white/85 px-3 backdrop-blur-md md:px-4 dark:border-cyan-500/20 dark:bg-[#080d1a]/85">
      <div className="flex min-w-0 items-center gap-1.5">
        {/* Mobile sidebar trigger */}
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-cyan-500/10 hover:text-cyan-600 md:hidden dark:text-slate-300 dark:hover:text-cyan-300"
          aria-label="Open menu"
          title="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Desktop collapsed sidebar controls */}
        {!isSidebarOpen && (
          <div className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              onClick={onToggleDesktopSidebar}
              className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300"
              aria-label="Open sidebar"
              title="Open sidebar"
            >
              <PanelLeftOpen className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={createNewChat}
              className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300"
              aria-label="New Chat"
              title="New Chat"
            >
              <SquarePen className="h-5 w-5" />
            </button>
          </div>
        )}

        <div className="flex min-w-0 items-center gap-2.5 px-2 py-1">
          <span className="inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider text-slate-900 uppercase dark:text-white">
            <span
              className={`h-2 w-2 rounded-full ${
                isScanning
                  ? 'animate-ping bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]'
                  : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
              }`}
            />
            <span>JobCheck AI</span>
          </span>
          {activeChat && !isScanning && (
            <span className="hidden max-w-[260px] truncate rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-cyan-700 lg:inline dark:text-cyan-300">
              // {activeChat.title}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="rounded-lg border border-cyan-500/20 bg-slate-100/80 p-2 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:bg-[#0f172a] dark:text-cyan-300 dark:hover:border-cyan-400/60"
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </header>
  );
}
