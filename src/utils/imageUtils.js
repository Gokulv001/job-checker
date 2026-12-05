const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024;
const MAX_DIMENSION = 1400;
const TARGET_JPEG_QUALITY = 0.86;
const OCR_TIMEOUT_MS = 20000;

/**
 * Reads an image File and compresses/resizes it into a compact base64 Data URL
 * suitable for vision-LLM inspection and OCR while preserving readable job-poster text.
 */
export function processImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, WEBP, or GIF).'));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      reject(new Error('Image file is too large (max 15 MB). Please choose a smaller image.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read the selected image file.'));
    reader.onload = () => {
      const rawDataUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Unable to decode this image. Please try another file.'));
      img.onload = () => {
        const origWidth = img.naturalWidth || img.width;
        const origHeight = img.naturalHeight || img.height;

        if (!origWidth || !origHeight) {
          reject(new Error('Invalid image dimensions.'));
          return;
        }

        const scale = Math.min(1, MAX_DIMENSION / Math.max(origWidth, origHeight));
        const width = Math.max(1, Math.round(origWidth * scale));
        const height = Math.max(1, Math.round(origHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({
            dataUrl: rawDataUrl,
            name: file.name || 'job-poster.png',
            width: origWidth,
            height: origHeight,
          });
          return;
        }

        // Fill white background before drawing so transparent PNGs stay readable as JPEG
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', TARGET_JPEG_QUALITY);
        // Use whichever encoding is smaller while keeping crisp text
        const finalDataUrl =
          scale === 1 && rawDataUrl.length < compressedDataUrl.length
            ? rawDataUrl
            : compressedDataUrl;

        resolve({
          dataUrl: finalDataUrl,
          name: file.name || 'job-poster.jpg',
          width,
          height,
        });
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Filters out OCR noise/gibberish produced from non-text photos (e.g., portraits).
 */
export function isMeaningfulOcrText(rawText, confidence = 100) {
  const text = (rawText || '').trim();
  if (!text) return false;

  const realWords = text.match(/[A-Za-z]{3,}/g) || [];
  if (realWords.length < 4) return false;

  const nonSpace = text.replace(/\s+/g, '');
  const alphaDigits = text.match(/[A-Za-z0-9]/g) || [];
  const alphaRatio = nonSpace.length > 0 ? alphaDigits.length / nonSpace.length : 0;

  if (alphaRatio < 0.5) return false;
  if (typeof confidence === 'number' && confidence < 38 && realWords.length < 8) {
    return false;
  }

  return true;
}

/**
 * Extracts visible text from a job poster image in the browser using Tesseract.js.
 * Returns empty string gracefully on timeout, errors, or non-text photos.
 */
export async function extractTextFromImage(dataUrl) {
  if (!dataUrl) return '';

  let timeoutId;
  try {
    const { recognize } = await import('tesseract.js');
    const ocrPromise = recognize(dataUrl, 'eng').then((result) => {
      const cleaned = (result?.data?.text || '')
        .replace(/\r/g, '')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      const confidence = result?.data?.confidence;
      return isMeaningfulOcrText(cleaned, confidence) ? cleaned : '';
    });

    const timeoutPromise = new Promise((resolve) => {
      timeoutId = setTimeout(() => resolve(''), OCR_TIMEOUT_MS);
    });

    return await Promise.race([ocrPromise, timeoutPromise]);
  } catch {
    return '';
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}
