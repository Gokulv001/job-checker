/**
 * Shared OpenAI-compatible AI API handler used by both Express (`server/index.js`)
 * and Vite's dev/preview server middleware (`vite.config.js`).
 *
 * All API keys remain strictly server-side in environment variables.
 */

const DEFAULT_BASE_URL = 'https://api.groq.com/openai/v1';
const DEFAULT_MODEL = 'llama-3.1-8b-instant';

const resolvedModelCache = new Map();

const NON_CHAT_MODEL_RE = /(whisper|guard|safeguard|tts|embed|rerank|moderation|orpheus|playai|dall-e|distil-whisper)/i;
const PREFERRED_MODEL_ORDER = [
  'llama-3.3-70b-versatile',
  'openai/gpt-oss-120b',
  'llama-3.1-8b-instant',
  'openai/gpt-oss-20b',
];

async function discoverAvailableChatModel(config, signal) {
  try {
    const res = await fetch(`${config.baseUrl}/models`, {
      method: 'GET',
      headers: {
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      signal,
    });
    if (!res.ok) return { selected: null, available: [] };
    const data = await res.json();
    const ids = (Array.isArray(data?.data) ? data.data : [])
      .map((item) => item?.id)
      .filter((id) => typeof id === 'string' && !NON_CHAT_MODEL_RE.test(id));

    for (const preferred of PREFERRED_MODEL_ORDER) {
      if (ids.includes(preferred) && preferred !== config.model) {
        return { selected: preferred, available: ids };
      }
    }
    const fallback = ids.find((id) => id !== config.model) || null;
    return { selected: fallback, available: ids };
  } catch {
    return { selected: null, available: [] };
  }
}

export function getAIConfig(env = process.env, overrides = {}) {
  const apiKey = (overrides.apiKey || env.AI_API_KEY || '').trim();
  const rawBaseUrl = (overrides.baseUrl || env.AI_API_BASE_URL || DEFAULT_BASE_URL).trim();
  const baseUrl = rawBaseUrl.replace(/\/+$/, '');
  const model = (overrides.model || env.AI_MODEL || DEFAULT_MODEL).trim();

  return {
    apiKey,
    baseUrl,
    model,
    isConfigured: Boolean(apiKey && apiKey !== 'your_api_key_here'),
  };
}

function buildFriendlyErrorMessage(status, rawBody) {
  let detail = '';
  try {
    const parsed = JSON.parse(rawBody);
    if (typeof parsed?.error === 'string') {
      detail = parsed.error;
    } else {
      detail = parsed?.error?.message || parsed?.message || '';
    }
  } catch {
    detail = rawBody?.slice(0, 250) || '';
  }

  if (status === 401) {
    return detail
      ? `Authentication failed: ${detail}`
      : 'Authentication failed. Please check that AI_API_KEY in your .env file is valid and active.';
  }
  if (status === 403) {
    return detail
      ? `Access denied by AI provider (403): ${detail}`
      : 'Access denied (403). Your API key may lack billing credits or permission for this model.';
  }
  if (status === 404) {
    return `The model or API endpoint was not found (${detail || '404'}). Verify AI_API_BASE_URL and AI_MODEL.`;
  }
  if (status === 429) {
    return detail
      ? `Rate limit reached: ${detail}`
      : 'Rate limit reached on the AI provider. Please wait a moment and try again.';
  }
  if (status >= 500) {
    return 'The AI service is temporarily unavailable. Please try again shortly.';
  }
  return detail || `AI provider returned an error (HTTP ${status}).`;
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) {
        reject(new Error('Request payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

export function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export function getFirebaseConfig(env = process.env) {
  const pick = (viteKey, plainKey) => (env[viteKey] || env[plainKey] || '').trim();
  const apiKey = pick('VITE_FIREBASE_API_KEY', 'FIREBASE_API_KEY');
  const authDomain = pick('VITE_FIREBASE_AUTH_DOMAIN', 'FIREBASE_AUTH_DOMAIN');
  const projectId = pick('VITE_FIREBASE_PROJECT_ID', 'FIREBASE_PROJECT_ID');
  const storageBucket = pick('VITE_FIREBASE_STORAGE_BUCKET', 'FIREBASE_STORAGE_BUCKET');
  const messagingSenderId = pick('VITE_FIREBASE_MESSAGING_SENDER_ID', 'FIREBASE_MESSAGING_SENDER_ID');
  const appId = pick('VITE_FIREBASE_APP_ID', 'FIREBASE_APP_ID');

  const isPlaceholder = (val) => !val || val.startsWith('your_');
  const configured = !isPlaceholder(apiKey) && !isPlaceholder(authDomain) && !isPlaceholder(projectId);

  return {
    configured,
    config: {
      apiKey,
      authDomain,
      projectId,
      ...(storageBucket ? { storageBucket } : {}),
      ...(messagingSenderId ? { messagingSenderId } : {}),
      ...(appId ? { appId } : {}),
    },
  };
}

export async function handleFirebaseConfigRequest(req, res, env = process.env) {
  return sendJson(res, 200, getFirebaseConfig(env));
}

export async function handleHealthRequest(req, res, env = process.env) {
  const config = getAIConfig(env);
  return sendJson(res, 200, {
    ok: true,
    configured: config.isConfigured,
    model: config.model,
    baseUrl: config.baseUrl,
  });
}

export async function handleChatRequest(req, res, env = process.env) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  const { messages, model, baseUrl, temperature = 0.7, systemPrompt } = body || {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return sendJson(res, 400, { error: 'Messages array is required.' });
  }

  const config = getAIConfig(env, { model, baseUrl });

  // Allow local servers (like Ollama) that may not require a real key, while requiring key for remote APIs
  const isLocalEndpoint = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(config.baseUrl);
  if (!config.isConfigured && !isLocalEndpoint) {
    return sendJson(res, 503, {
      code: 'API_NOT_CONFIGURED',
      error:
        'AI API key is not configured yet. Add your key to AI_API_KEY in the .env file and restart or save.',
    });
  }

  const formattedMessages = [];
  if (systemPrompt && systemPrompt.trim()) {
    formattedMessages.push({ role: 'system', content: systemPrompt.trim() });
  }
  for (const msg of messages) {
    if (msg && (msg.role === 'user' || msg.role === 'assistant' || msg.role === 'system') && typeof msg.content === 'string') {
      formattedMessages.push({ role: msg.role, content: msg.content });
    }
  }

  const controller = new AbortController();
  req.on('close', () => {
    if (!res.writableEnded) {
      controller.abort();
    }
  });

  const cacheKey = `${config.baseUrl}::${config.model}`;
  const effectiveModel = resolvedModelCache.get(cacheKey) || config.model;

  const sendUpstreamChat = (targetModel) =>
    fetch(`${config.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      body: JSON.stringify({
        model: targetModel,
        messages: formattedMessages,
        temperature: typeof temperature === 'number' ? temperature : 0.7,
        stream: true,
      }),
      signal: controller.signal,
    });

  try {
    let upstreamResponse = await sendUpstreamChat(effectiveModel);

    // If configured model isn't enabled on this account (404), auto-discover an available chat model
    if (upstreamResponse.status === 404) {
      const { selected, available } = await discoverAvailableChatModel(config, controller.signal);
      if (selected) {
        resolvedModelCache.set(cacheKey, selected);
        upstreamResponse = await sendUpstreamChat(selected);
      } else if (available.length > 0) {
        const errorText = await upstreamResponse.text();
        return sendJson(res, 404, {
          error: `${buildFriendlyErrorMessage(404, errorText)} Available models: ${available.slice(0, 8).join(', ')}`,
        });
      }
    }

    if (!upstreamResponse.ok) {
      const errorText = await upstreamResponse.text();
      return sendJson(res, upstreamResponse.status, {
        error: buildFriendlyErrorMessage(upstreamResponse.status, errorText),
      });
    }

    if (!upstreamResponse.body) {
      return sendJson(res, 502, {
        error: 'The AI provider returned an empty response stream.',
      });
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

    const reader = upstreamResponse.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      if (!res.writableEnded) {
        res.write(chunk);
      }
    }

    if (!res.writableEnded) {
      res.end();
    }
  } catch (err) {
    if (err.name === 'AbortError') {
      if (!res.writableEnded) res.end();
      return;
    }
    const friendly =
      err?.cause?.code === 'ECONNREFUSED'
        ? `Could not connect to AI endpoint (${config.baseUrl}). Make sure the service is reachable.`
        : 'Unable to reach the AI service right now. Please check your network or endpoint configuration.';
    if (!res.headersSent) {
      return sendJson(res, 502, { error: friendly });
    }
    if (!res.writableEnded) {
      res.write(`data: ${JSON.stringify({ error: friendly })}\n\n`);
      res.end();
    }
  }
}

export async function handleTitleRequest(req, res, env = process.env) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  const { userMessage, assistantMessage, model, baseUrl } = body || {};
  const fallbackTitle = (userMessage || 'New Chat').trim().replace(/\s+/g, ' ').slice(0, 42);

  const config = getAIConfig(env, { model, baseUrl });
  const isLocalEndpoint = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(config.baseUrl);
  if (!config.isConfigured && !isLocalEndpoint) {
    return sendJson(res, 200, { title: fallbackTitle });
  }

  const cacheKey = `${config.baseUrl}::${config.model}`;
  const effectiveModel = resolvedModelCache.get(cacheKey) || config.model;

  try {
    const response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      body: JSON.stringify({
        model: effectiveModel,
        temperature: 0.3,
        max_tokens: 24,
        stream: false,
        messages: [
          {
            role: 'system',
            content:
              'Generate a concise 3 to 5 word title for this job legitimacy analysis (include role/company or Real/Fake check). Return ONLY the title text, with no quotes or trailing punctuation.',
          },
          {
            role: 'user',
            content: `User: ${(userMessage || '').slice(0, 300)}\nAssistant: ${(assistantMessage || '').slice(0, 300)}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      return sendJson(res, 200, { title: fallbackTitle });
    }

    const data = await response.json();
    const generated = data?.choices?.[0]?.message?.content
      ?.trim()
      ?.replace(/^["']|["']$/g, '')
      ?.replace(/[.!?]+$/, '')
      ?.slice(0, 60);

    return sendJson(res, 200, { title: generated || fallbackTitle });
  } catch {
    return sendJson(res, 200, { title: fallbackTitle });
  }
}
