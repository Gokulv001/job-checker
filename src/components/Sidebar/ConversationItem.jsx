import { useEffect, useRef, useState } from 'react';
import { Check, MessageSquare, Pencil, Trash2, X } from 'lucide-react';

export function ConversationItem({ conversation, isActive, onSelect, onRename, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(conversation.title);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    setDraftTitle(conversation.title);
  }, [conversation.title]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    if (!confirmDelete) return;
    const timer = setTimeout(() => setConfirmDelete(false), 3000);
    return () => clearTimeout(timer);
  }, [confirmDelete]);

  const handleCommitRename = () => {
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== conversation.title) {
      onRename(conversation.id, trimmed);
    } else {
      setDraftTitle(conversation.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommitRename();
    } else if (e.key === 'Escape') {
      setDraftTitle(conversation.title);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2 py-1.5 dark:bg-[#0f172a]">
        <input
          ref={inputRef}
          type="text"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleCommitRename}
          maxLength={60}
          className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none dark:text-slate-100"
          aria-label="Conversation title"
        />
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleCommitRename}
          className="rounded p-1 text-emerald-600 hover:bg-cyan-500/15 dark:text-emerald-400"
          title="Save title"
        >
          <Check className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setDraftTitle(conversation.title);
            setIsEditing(false);
          }}
          className="rounded p-1 text-slate-500 hover:bg-cyan-500/15 dark:text-slate-400"
          title="Cancel"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(conversation.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(conversation.id);
        }
      }}
      className={`group relative flex cursor-pointer items-center gap-2.5 rounded-lg border-l-2 px-2.5 py-2 text-sm transition-colors ${
        isActive
          ? 'border-cyan-400 bg-cyan-500/15 font-medium text-slate-900 shadow-[inset_0_0_14px_rgba(6,182,212,0.12)] dark:text-white'
          : 'border-transparent text-slate-700 hover:border-cyan-500/40 hover:bg-cyan-500/10 dark:text-slate-300'
      }`}
    >
      <MessageSquare
        className={`h-4 w-4 shrink-0 ${
          isActive ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-400 dark:text-slate-500'
        }`}
      />
      <span className="min-w-0 flex-1 truncate">{conversation.title || 'New Chat'}</span>

      <div
        className={`flex items-center gap-0.5 transition-opacity ${
          confirmDelete || isActive
            ? 'opacity-100'
            : 'opacity-0 group-hover:opacity-100 focus-within:opacity-100'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {confirmDelete ? (
          <>
            <button
              type="button"
              onClick={() => onDelete(conversation.id)}
              className="rounded px-1.5 py-0.5 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
              title="Confirm delete"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="rounded p-1 text-zinc-500 hover:bg-zinc-300/60 dark:text-zinc-400 dark:hover:bg-zinc-700"
              title="Cancel delete"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded p-1 text-zinc-500 hover:bg-zinc-300/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
              title="Rename conversation"
              aria-label="Rename conversation"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="rounded p-1 text-zinc-500 hover:bg-red-500/10 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400"
              title="Delete conversation"
              aria-label="Delete conversation"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
