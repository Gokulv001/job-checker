import { useRef, useState } from 'react';
import { ArrowUp, ImagePlus, Loader2, Square, Terminal, X } from 'lucide-react';
import { useAutoResizeTextarea } from '../../hooks/useAutoResizeTextarea';
import { extractTextFromImage, processImageFile } from '../../utils/imageUtils';

export function ChatInput({ onSend, onStop, isGenerating }) {
  const [input, setInput] = useState('');
  const [attachedImage, setAttachedImage] = useState(null);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [imageError, setImageError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  useAutoResizeTextarea(textareaRef, input, 200);

  const handleImageFile = async (file) => {
    if (!file) return;
    setImageError('');
    setIsProcessingImage(true);
    try {
      const processed = await processImageFile(file);
      const ocrPromise = extractTextFromImage(processed.dataUrl);
      setAttachedImage({
        ...processed,
        ocrPromise,
      });
    } catch (err) {
      setImageError(err.message || 'Could not attach image.');
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) {
      handleImageFile(file);
    }
  };

  const handlePaste = (e) => {
    const items = Array.from(e.clipboardData?.items || []);
    const imageItem = items.find((item) => item.type?.startsWith('image/'));
    if (imageItem) {
      const file = imageItem.getAsFile();
      if (file) {
        e.preventDefault();
        handleImageFile(file);
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (isGenerating || isProcessingImage) return;
    const trimmed = input.trim();
    if (!trimmed && !attachedImage) return;

    onSend(trimmed, attachedImage);
    setInput('');
    setAttachedImage(null);
    setImageError('');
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

  const canSend =
    (input.trim().length > 0 || Boolean(attachedImage)) && !isGenerating && !isProcessingImage;

  return (
    <div className="shrink-0 bg-gradient-to-t from-slate-100 via-slate-100/95 to-transparent px-4 pt-2 pb-4 dark:from-[#060913] dark:via-[#060913]/95">
      <form
        onSubmit={handleSubmit}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`mx-auto flex w-full max-w-3xl flex-col rounded-2xl border px-4 py-2.5 backdrop-blur-md transition ${
          isDragging
            ? 'border-emerald-400 bg-emerald-500/10 shadow-[0_0_28px_rgba(16,185,129,0.28)] dark:bg-[#0b1f26]/95'
            : 'border-cyan-500/30 bg-white/95 shadow-[0_0_24px_rgba(6,182,212,0.1)] focus-within:border-cyan-500 focus-within:shadow-[0_0_28px_rgba(6,182,212,0.22)] dark:border-cyan-500/30 dark:bg-[#0b1222]/95 dark:focus-within:border-cyan-400'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload job poster image"
        />

        {imageError && (
          <div className="mb-2 flex items-center justify-between rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-1.5 font-mono text-xs text-red-600 dark:text-red-300">
            <span>{imageError}</span>
            <button
              type="button"
              onClick={() => setImageError('')}
              className="rounded p-0.5 hover:bg-red-500/15"
              aria-label="Dismiss image error"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {attachedImage && (
          <div className="mb-2.5 flex items-center gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-2 dark:border-cyan-400/25 dark:bg-[#0f1a30]/80">
            <img
              src={attachedImage.dataUrl}
              alt={attachedImage.name || 'Uploaded job poster preview'}
              className="h-14 w-14 shrink-0 rounded-lg border border-cyan-400/40 object-cover"
            />
            <div className="min-w-0 flex-1">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                JOB POSTER IMAGE READY
              </span>
              <p className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                {attachedImage.name}
              </p>
              {attachedImage.width && attachedImage.height && (
                <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {attachedImage.width} × {attachedImage.height}px
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setAttachedImage(null)}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-500/15 hover:text-red-500"
              title="Remove image"
              aria-label="Remove attached image"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="flex items-end gap-2">
          <Terminal className="mb-2.5 hidden h-4 w-4 shrink-0 text-cyan-600 sm:block dark:text-cyan-400" />

          <button
            type="button"
            disabled={isGenerating || isProcessingImage}
            onClick={() => fileInputRef.current?.click()}
            className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-slate-100/80 text-cyan-700 transition hover:border-cyan-400/60 hover:bg-cyan-500/10 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#0f172a] dark:text-cyan-300"
            title="Upload job poster image (PNG, JPG, WEBP)"
            aria-label="Upload job poster image"
          >
            {isProcessingImage ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ImagePlus className="h-4 w-4" />
            )}
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder={
              attachedImage
                ? 'Optional note (or press Enter to scan the job poster image)...'
                : 'Paste a job description, recruiter message, or upload/paste a job poster image...'
            }
            aria-label="Job description or image input"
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
        <kbd className="font-semibold text-cyan-700 dark:text-cyan-400">PASTE / UPLOAD</kbd> JOB
        POSTER IMAGE] — AI responses may contain mistakes.
      </div>
    </div>
  );
}
