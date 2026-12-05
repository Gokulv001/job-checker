import { useMemo } from 'react';
import {
  LogOut,
  Moon,
  PanelLeftClose,
  Search,
  Settings,
  ShieldCheck,
  SquarePen,
  Sun,
  X,
} from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { useTheme } from '../../context/ThemeContext';
import { ConversationItem } from './ConversationItem';

function groupConversationsByDate(list) {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 86400000;
  const startOfLast7Days = startOfToday - 7 * 86400000;

  const groups = {
    Today: [],
    Yesterday: [],
    'Previous 7 Days': [],
    Older: [],
  };

  for (const chat of list) {
    const ts = chat.updatedAt || chat.createdAt || 0;
    if (ts >= startOfToday) groups.Today.push(chat);
    else if (ts >= startOfYesterday) groups.Yesterday.push(chat);
    else if (ts >= startOfLast7Days) groups['Previous 7 Days'].push(chat);
    else groups.Older.push(chat);
  }

  return Object.entries(groups).filter(([, items]) => items.length > 0);
}

function getInitials(name) {
  const parts = (name || 'U').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Sidebar({
  isOpen,
  isMobileOpen,
  onCloseMobile,
  onToggleDesktop,
  onOpenSettings,
  onOpenProfile,
  onLogout,
}) {
  const {
    filteredConversations,
    activeChatId,
    searchQuery,
    setSearchQuery,
    createNewChat,
    selectChat,
    renameChat,
    deleteChat,
    profile,
  } = useChat();

  const { theme, toggleTheme } = useTheme();

  const grouped = useMemo(
    () => groupConversationsByDate(filteredConversations),
    [filteredConversations]
  );

  const handleNewChat = () => {
    createNewChat();
    onCloseMobile();
  };

  const handleSelectChat = (id) => {
    selectChat(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full w-[268px] flex-col border-r border-cyan-500/20 bg-slate-50/95 text-slate-900 backdrop-blur-md dark:border-cyan-500/20 dark:bg-[#090e1c]/95 dark:text-slate-100">
      {/* Top Bar: Brand + Collapse + New Chat */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        <button
          type="button"
          onClick={handleNewChat}
          className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 font-display text-xs font-bold tracking-wider uppercase hover:bg-cyan-500/10"
          title="Start new conversation"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/50 bg-gradient-to-br from-cyan-500 to-emerald-500 text-slate-950 shadow-[0_0_14px_rgba(6,182,212,0.45)]">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span>JobCheck AI</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleNewChat}
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
            title="New Chat"
            aria-label="New Chat"
          >
            <SquarePen className="h-4 w-4" />
          </button>

          {/* Desktop collapse button */}
          <button
            type="button"
            onClick={onToggleDesktop}
            className="hidden rounded-lg p-2 text-slate-600 transition-colors hover:bg-cyan-500/10 hover:text-cyan-600 md:inline-flex dark:text-slate-400 dark:hover:text-cyan-300"
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-cyan-500/10 hover:text-cyan-600 md:hidden dark:text-slate-400 dark:hover:text-cyan-300"
            title="Close sidebar"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Primary New Chat Button */}
      <div className="px-3 pb-2">
        <button
          type="button"
          onClick={handleNewChat}
          className="flex w-full items-center justify-between rounded-xl border border-cyan-500/35 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-[0_0_16px_rgba(6,182,212,0.08)] transition hover:border-cyan-400 hover:bg-cyan-500/10 dark:border-cyan-400/30 dark:bg-[#0f172a] dark:text-slate-100 dark:hover:border-cyan-400/70 dark:hover:bg-cyan-500/15"
        >
          <span className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wide uppercase">
            <SquarePen className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
            New Scan
          </span>
          <span className="rounded border border-cyan-500/20 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-700 dark:text-cyan-300">
            Ctrl+Shift+O
          </span>
        </button>
      </div>

      {/* Search Conversations */}
      <div className="px-3 pb-2">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-cyan-600/70 dark:text-cyan-400/70" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search scan logs..."
            aria-label="Search conversations"
            className="w-full rounded-lg border border-cyan-500/20 bg-white py-1.5 pl-8 pr-7 font-mono text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-cyan-500 dark:border-cyan-500/20 dark:bg-[#0d1526] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-cyan-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 rounded p-0.5 text-slate-400 hover:text-cyan-500"
              aria-label="Clear search"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Chat History List */}
      <div className="flex-1 overflow-y-auto px-2 py-1">
        {grouped.length === 0 ? (
          <div className="px-3 py-8 text-center font-mono text-xs text-slate-400 dark:text-slate-500">
            {searchQuery
              ? 'NO MATCHING LOGS FOUND.'
              : 'SCAN HISTORY WILL APPEAR HERE.'}
          </div>
        ) : (
          <div className="space-y-4">
            {grouped.map(([groupLabel, items]) => (
              <div key={groupLabel}>
                <div className="px-2.5 pb-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-700/80 dark:text-cyan-400/80">
                  // {groupLabel}
                </div>
                <div className="space-y-0.5">
                  {items.map((conversation) => (
                    <ConversationItem
                      key={conversation.id}
                      conversation={conversation}
                      isActive={conversation.id === activeChatId}
                      onSelect={handleSelectChat}
                      onRename={renameChat}
                      onDelete={deleteChat}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Controls: Theme Toggle, Settings, User Profile */}
      <div className="border-t border-cyan-500/20 p-2.5 dark:border-cyan-500/20">
        <div className="mb-1.5 flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenSettings}
            className="flex flex-1 items-center justify-between rounded-lg px-2.5 py-2 text-sm text-slate-700 transition-colors hover:bg-cyan-500/10 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300"
          >
            <span className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-wide">
              <Settings className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span>Settings</span>
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-red-500/10 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400"
              title="Logout"
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* User Profile */}
        <button
          type="button"
          onClick={onOpenProfile}
          className="flex w-full items-center gap-2.5 rounded-xl border border-cyan-500/25 bg-white/80 px-2.5 py-2 text-left transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/10 dark:bg-[#0f172a]/90 dark:hover:border-cyan-400/60"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/50 bg-gradient-to-br from-cyan-500 to-emerald-500 font-display text-xs font-bold text-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.35)]">
            {getInitials(profile.name)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {profile.name}
            </div>
            <div className="truncate font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {profile.role}
            </div>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden shrink-0 overflow-hidden transition-[width] duration-200 ease-out md:block ${
          isOpen ? 'w-[268px]' : 'w-0'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-50 h-full animate-fade-in shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
