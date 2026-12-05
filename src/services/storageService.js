/**
 * Storage Service:
 * - Keeps state in memory only (no browser localStorage).
 * - Optionally syncs conversations to Supabase REST API if VITE_SUPABASE_URL and
 *   VITE_SUPABASE_ANON_KEY are configured in `.env`.
 */

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim()?.replace(/\/+$/, '') || '';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';

export const isSupabaseEnabled = Boolean(SUPABASE_URL && SUPABASE_KEY);

async function supabaseFetch(path, options = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`Supabase request failed: ${res.status}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export const storageService = {
  async loadConversations() {
    if (!isSupabaseEnabled) {
      return [];
    }

    try {
      const rows = await supabaseFetch(
        'conversations?select=id,title,messages,created_at,updated_at&order=updated_at.desc'
      );
      if (Array.isArray(rows) && rows.length > 0) {
        return rows.map((row) => ({
          id: row.id,
          title: row.title || 'New Chat',
          messages: Array.isArray(row.messages) ? row.messages : [],
          createdAt: row.created_at || Date.now(),
          updatedAt: row.updated_at || Date.now(),
        }));
      }
    } catch {
      // Gracefully fall back to empty in-memory list if Supabase isn't initialized yet
    }
    return [];
  },

  async upsertConversationRemote(conversation) {
    if (!isSupabaseEnabled || !conversation) return;
    try {
      await supabaseFetch('conversations', {
        method: 'POST',
        headers: {
          Prefer: 'resolution=merge-duplicates',
        },
        body: JSON.stringify({
          id: conversation.id,
          title: conversation.title,
          messages: conversation.messages,
          created_at: conversation.createdAt,
          updated_at: conversation.updatedAt,
        }),
      });
    } catch {
      // Non-blocking remote sync
    }
  },

  async deleteConversationRemote(id) {
    if (!isSupabaseEnabled || !id) return;
    try {
      await supabaseFetch(`conversations?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
    } catch {
      // Non-blocking remote sync
    }
  },
};
