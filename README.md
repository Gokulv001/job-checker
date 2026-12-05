# AI Chatbot – ChatGPT Inspired UI

A modern, responsive AI chatbot web application built with **React + Vite**, **Tailwind CSS**, and an **Express / Vite Server API layer** supporting real-time SSE streaming with any OpenAI-compatible open-source AI model (Groq, OpenRouter, Together AI, Ollama, DeepSeek, etc.).

## Project Structure

```text
d:\web\
├── .env                          # Environment config (AI_API_KEY, AI_API_BASE_URL, AI_MODEL)
├── .env.example                  # Template environment config
├── index.html                    # Entry HTML with dark/light theme initialization
├── package.json
├── tailwind.config.js
├── vite.config.js                # Vite config with built-in server-side /api/* middleware
├── server/
│   ├── aiHandler.js              # Shared OpenAI-compatible SSE streaming & title handler
│   └── index.js                  # Standalone Express backend for production
└── src/
    ├── App.jsx                   # Root layout
    ├── main.jsx                  # React entry point
    ├── index.css                 # Tailwind & markdown/code styles
    ├── config/constants.js       # Suggested prompts, presets, default settings
    ├── context/
    │   ├── ChatContext.jsx       # Conversations, streaming, stop/regenerate, history
    │   └── ThemeContext.jsx      # Dark/light mode state
    ├── hooks/
    │   └── useAutoResizeTextarea.js
    ├── services/
    │   ├── aiService.js          # Streaming SSE fetch client
    │   └── storageService.js     # localStorage + optional Supabase persistence
    └── components/
        ├── Sidebar/              # Collapsible sidebar, search, rename/delete history
        ├── Chat/                 # Header, WelcomeScreen, MessageList, MessageBubble, ChatInput
        └── Modals/               # SettingsModal & ProfileModal
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your API key in `.env`:**
   ```env
   AI_API_KEY=your_actual_api_key
   AI_API_BASE_URL=https://api.groq.com/openai/v1
   AI_MODEL=llama-3.3-70b-versatile
   ```
   > `AI_API_KEY` is read strictly on the server side (`vite.config.js` middleware in dev, `server/index.js` in production) and is **never exposed in frontend code**.

3. **Run the app:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`.

## Production Deployment (Express Backend)

```bash
npm run build
npm run start
```

## Optional Supabase Cloud Sync

If you want to persist chat history in Supabase in addition to `localStorage`, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env` and create the `conversations` table:

```sql
create table if not exists conversations (
  id text primary key,
  title text not null,
  messages jsonb not null default '[]'::jsonb,
  created_at bigint not null,
  updated_at bigint not null
);
```
