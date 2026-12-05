import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { MessageBubble } from './MessageBubble';

export function MessageList({
  messages,
  isGenerating,
  isWaitingForFirstToken,
  onRegenerate,
}) {
  const containerRef = useRef(null);
  const bottomRef = useRef(null);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const shouldAutoScrollRef = useRef(true);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const isNearBottom = distanceFromBottom < 90;
    shouldAutoScrollRef.current = isNearBottom;
    setShowScrollButton(!isNearBottom);
  };

  useEffect(() => {
    if (shouldAutoScrollRef.current && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: isGenerating ? 'auto' : 'smooth' });
    }
  }, [messages, isGenerating]);

  const scrollToBottom = () => {
    shouldAutoScrollRef.current = true;
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const lastAssistantIndex = [...messages].reverse().findIndex((m) => m.role === 'assistant');
  const resolvedLastAssistantIndex =
    lastAssistantIndex === -1 ? -1 : messages.length - 1 - lastAssistantIndex;

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="relative flex-1 overflow-y-auto px-4 py-6"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 pb-4">
        {messages.map((message, idx) => {
          const isLastMessage = idx === messages.length - 1;
          const isStreamingThis =
            isGenerating && isLastMessage && message.role === 'assistant';
          return (
            <MessageBubble
              key={message.id}
              message={message}
              isLastAssistant={idx === resolvedLastAssistantIndex}
              isStreaming={isStreamingThis}
              isWaitingForFirstToken={isStreamingThis && isWaitingForFirstToken}
              onRegenerate={onRegenerate}
            />
          );
        })}
        <div ref={bottomRef} />
      </div>

      {showScrollButton && (
        <button
          type="button"
          onClick={scrollToBottom}
          className="fixed bottom-28 left-1/2 z-10 -translate-x-1/2 rounded-full border border-cyan-500/40 bg-white/95 p-2 text-cyan-700 shadow-[0_0_20px_rgba(6,182,212,0.25)] transition hover:bg-cyan-500/10 dark:bg-[#0b1222]/95 dark:text-cyan-300 dark:hover:bg-cyan-500/20"
          aria-label="Scroll to bottom"
          title="Scroll to bottom"
        >
          <ArrowDown className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
