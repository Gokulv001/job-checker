/**
 * Frontend AI Service:
 * Communicates strictly with our backend `/api/*` endpoints so API keys never
 * touch frontend code or browser storage.
 */

export async function fetchApiHealth() {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) {
      return { ok: false, configured: false, model: '', baseUrl: '' };
    }
    return await res.json();
  } catch {
    return { ok: false, configured: false, model: '', baseUrl: '' };
  }
}

/**
 * Streams an AI response word-by-word/token-by-token via Server-Sent Events (SSE).
 */
export async function streamChatCompletion({
  messages,
  model,
  baseUrl,
  temperature,
  systemPrompt,
  signal,
  onToken,
}) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: messages.map(({ role, content, image }) => ({
        role,
        content,
        ...(image?.dataUrl
          ? {
              imageDataUrl: image.dataUrl,
              imageName: image.name || 'job-poster.jpg',
              ocrText: image.ocrText || '',
            }
          : {}),
      })),
      model: model || undefined,
      baseUrl: baseUrl || undefined,
      temperature,
      systemPrompt,
    }),
    signal,
  });

  if (!response.ok) {
    let errorMessage = 'The AI service is currently unavailable. Please try again.';
    try {
      const errData = await response.json();
      if (errData?.error) errorMessage = errData.error;
    } catch {
      // Keep default friendly error message
    }
    const err = new Error(errorMessage);
    err.status = response.status;
    throw err;
  }

  if (!response.body) {
    throw new Error('Streaming is not supported by the current response.');
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let fullText = '';

  const processLine = (line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith(':')) return;
    if (!trimmed.startsWith('data:')) return;

    const dataStr = trimmed.slice(5).trim();
    if (dataStr === '[DONE]') return;

    try {
      const parsed = JSON.parse(dataStr);
      if (parsed.error) {
        throw new Error(
          typeof parsed.error === 'string'
            ? parsed.error
            : parsed.error.message || 'Streaming error from AI model.'
        );
      }
      const delta = parsed?.choices?.[0]?.delta?.content ?? parsed?.choices?.[0]?.message?.content ?? '';
      if (delta) {
        fullText += delta;
        onToken(delta, fullText);
      }
    } catch (e) {
      // Re-throw explicit API errors, ignore partial/non-JSON SSE keepalives
      if (e instanceof SyntaxError) return;
      throw e;
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      processLine(line);
    }
  }

  if (buffer.trim()) {
    processLine(buffer);
  }

  return fullText;
}

/**
 * Generates a short conversation title after the first exchange.
 */
export async function generateConversationTitle({ userMessage, assistantMessage, model, baseUrl }) {
  const fallback = (userMessage || 'New Chat').trim().replace(/\s+/g, ' ').slice(0, 42);
  try {
    const res = await fetch('/api/title', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userMessage,
        assistantMessage,
        model: model || undefined,
        baseUrl: baseUrl || undefined,
      }),
    });
    if (!res.ok) return fallback;
    const data = await res.json();
    return data?.title || fallback;
  } catch {
    return fallback;
  }
}
