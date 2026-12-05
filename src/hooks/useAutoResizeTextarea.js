import { useEffect } from 'react';

/**
 * Automatically resizes a textarea based on its content up to maxHeightPx.
 */
export function useAutoResizeTextarea(textareaRef, value, maxHeightPx = 200) {
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    el.style.height = 'auto';
    const nextHeight = Math.min(el.scrollHeight, maxHeightPx);
    el.style.height = `${Math.max(nextHeight, 24)}px`;
    el.style.overflowY = el.scrollHeight > maxHeightPx ? 'auto' : 'hidden';
  }, [textareaRef, value, maxHeightPx]);
}
