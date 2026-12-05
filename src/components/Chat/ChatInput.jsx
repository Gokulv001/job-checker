import { useRef, useState } from 'react';
import { ArrowUp, Square, Terminal } from 'lucide-react';
import { useAutoResizeTextarea } from '../../hooks/useAutoResizeTextarea';

export function ChatInput({ onSend, onStop, isGenerating }) {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  useAutoResizeTextarea(textareaRef, input, 200);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (isGenerating) return;
    const trimmed = input.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSend = input.trim().length > 0 && !isGenerating;

  return (
    <div className="shrink-0 bg-gradient-to-t from-slate-100 via-slate-100/95 to-transparent px-4 pt-2 pb-4 dark:from-[#060913] dark:via-[#060913]/95">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-3xl flex-col rounded-2xl border border-cyan-500/30 bg-white/95 px-4 py-2.5 shadow-[0_0_24px_rgba(6,182,212,0.1)] backdrop-blur-md transition focus-within:border-cyan-500 focus-within:shadow-[0_0_28px_rgba(6,182,212,0.22)] dark:border-cyan-500/30 dark:bg-[#0b1222]/95 dark:focus-within:border-cyan-400"
      >
        <div className="flex items-end gap-2.5">
          <Terminal className="mb-2.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Paste a job description, offer, or recruiter message to scan..."
            aria-label="Job description input"
            className="max-h-[200px] min-h-[28px] flex-1 resize-none bg-transparent py-1.5 text-[15px] leading-6 text-slate-900 placeholder-slate-400 outline-none dark:text-slate-100 dark:placeholder-slate-500"
          />

          {isGenerating ? (
            <button
              type="button"
              onClick={onStop}
              className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-400/50 bg-red-500 text-white shadow-[0_0_16px_rgba(239,68,68,0.4)] transition hover:bg-red-600"
              title="Stop scan"
              aria-label="Stop scan"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!canSend}
              className={`mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                canSend
                  ? 'bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.45)] hover:brightness-110'
                  : 'cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600'
              }`}
              title="Launch scan"
              aria-label="Send message"
            >
              <ArrowUp className="h-4 w-4 stroke-[2.5]" />
            </button>
          )}
        </div>
      </form>

      <div className="mx-auto mt-2 max-w-3xl text-center font-mono text-[11px] text-slate-500 dark:text-slate-500">
        [<kbd className="font-semibold text-cyan-700 dark:text-cyan-400">ENTER</kbd> SCAN] // [
        <kbd className="font-semibold text-cyan-700 dark:text-cyan-400">SHIFT+ENTER</kbd> NEW LINE]
        — AI responses may contain mistakes.
      </div>
    </div>
  );
}
