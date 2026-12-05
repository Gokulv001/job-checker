import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { AlertTriangle, Check, Copy, Image as ImageIcon, RotateCcw, Sparkles, X } from 'lucide-react';

function CodeBlock({ inline, className, children, ...props }) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || '');
  const codeString = String(children).replace(/\n$/, '');

  if (inline || (!match && !codeString.includes('\n'))) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeString);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-cyan-500/25 bg-[#060b16] text-slate-100 shadow-[0_0_16px_rgba(6,182,212,0.08)]">
      <div className="flex items-center justify-between border-b border-cyan-500/20 bg-[#0b1326] px-3.5 py-1.5 text-xs text-cyan-300">
        <span className="font-mono uppercase">{match ? match[1] : 'code'}</span>
        <button
          type="button"
          onClick={handleCopyCode}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-slate-300 transition hover:bg-cyan-500/15 hover:text-cyan-300"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-[13px] leading-relaxed">
        <code className={className} {...props}>
          {children}
        </code>
      </pre>
    </div>
  );
}

export function MessageBubble({
  message,
  isLastAssistant,
  isStreaming,
  isWaitingForFirstToken,
  onRegenerate,
}) {
  const [copied, setCopied] = useState(false);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    if (!message.content) return;
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  if (isUser) {
    return (
      <>
        <div className="flex w-full justify-end animate-fade-in">
          <div className="max-w-[85%] rounded-2xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-[15px] leading-relaxed text-slate-900 shadow-[0_0_18px_rgba(6,182,212,0.1)] sm:max-w-[75%] dark:border-cyan-400/30 dark:bg-[#0e1b33]/90 dark:text-slate-100">
            {message.image?.dataUrl && (
              <div className="mb-2">
                <button
                  type="button"
                  onClick={() => setIsImageZoomed(true)}
                  className="group/img relative block overflow-hidden rounded-xl border border-cyan-400/35 bg-black/20"
                  title="Click to inspect full image"
                >
                  <img
                    src={message.image.dataUrl}
                    alt={message.image.name || 'Uploaded job poster'}
                    className="max-h-64 w-auto rounded-xl object-contain transition duration-200 group-hover/img:brightness-105"
                  />
                  <span className="mt-1 flex items-center gap-1.5 px-1 pb-0.5 font-mono text-[10px] text-cyan-700 dark:text-cyan-300">
                    <ImageIcon className="h-3 w-3" />
                    <span className="truncate">{message.image.name || 'Job poster image'}</span>
                  </span>
                </button>
              </div>
            )}
            {message.content && (
              <p className="whitespace-pre-wrap break-words">{message.content}</p>
            )}
          </div>
        </div>

        {isImageZoomed && message.image?.dataUrl && (
          <div
            onClick={() => setIsImageZoomed(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Job poster preview"
          >
            <button
              type="button"
              onClick={() => setIsImageZoomed(false)}
              className="absolute top-4 right-4 rounded-xl border border-cyan-400/40 bg-[#0b1222]/90 p-2 text-cyan-300 hover:bg-cyan-500/20"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={message.image.dataUrl}
              alt={message.image.name || 'Uploaded job poster full view'}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88dvh] max-w-[92vw] rounded-2xl border border-cyan-400/40 object-contain shadow-[0_0_40px_rgba(6,182,212,0.3)]"
            />
          </div>
        )}
      </>
    );
  }

  const showThinkingDots = isStreaming && isWaitingForFirstToken && !message.content;

  return (
    <div className="group flex w-full items-start gap-3.5 animate-fade-in">
      <div
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
          message.isError
            ? 'border-red-500/40 bg-red-500/10 text-red-500'
            : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-600 shadow-[0_0_14px_rgba(6,182,212,0.2)] dark:border-cyan-400/35 dark:text-cyan-300'
        }`}
      >
        {message.isError ? (
          <AlertTriangle className="h-4 w-4" />
        ) : (
          <Sparkles className="h-4 w-4" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        {showThinkingDots ? (
          <div className="flex h-8 items-center gap-1.5 px-1" aria-label="AI is thinking">
            <span
              className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse-dot dark:bg-cyan-400"
              style={{ animationDelay: '0ms' }}
            />
            <span
              className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-dot dark:bg-emerald-400"
              style={{ animationDelay: '180ms' }}
            />
            <span
              className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse-dot dark:bg-cyan-400"
              style={{ animationDelay: '360ms' }}
            />
          </div>
        ) : message.isError ? (
          <div className="rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
            <p className="font-medium">Unable to generate response</p>
            <p className="mt-1 text-xs opacity-90">{message.content}</p>
            <button
              type="button"
              onClick={() => onRegenerate(message.id)}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-red-500/15 px-3 py-1.5 text-xs font-medium hover:bg-red-500/25"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Try again
            </button>
          </div>
        ) : (
          <div
            className={`markdown-body rounded-2xl border border-cyan-500/20 bg-white/90 px-4 py-3 text-slate-900 shadow-[0_0_24px_rgba(6,182,212,0.06)] backdrop-blur-sm dark:border-cyan-500/20 dark:bg-[#0b1222]/85 dark:text-slate-100 ${
              isStreaming ? 'streaming-cursor' : ''
            }`}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code: CodeBlock,
                a: ({ node, ...props }) => (
                  <a {...props} target="_blank" rel="noopener noreferrer" />
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        {/* Action buttons: Copy & Regenerate */}
        {!isStreaming && !message.isError && message.content && (
          <div
            className={`mt-2 flex items-center gap-1 transition-opacity ${
              isLastAssistant
                ? 'opacity-100'
                : 'opacity-0 group-hover:opacity-100 focus-within:opacity-100'
            }`}
          >
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-mono text-xs text-slate-500 transition hover:bg-cyan-500/10 hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-300"
              title="Copy response"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onRegenerate(message.id)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-mono text-xs text-slate-500 transition hover:bg-cyan-500/10 hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-300"
              title="Regenerate response"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Regenerate</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
