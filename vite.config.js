import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import {
  handleChatRequest,
  handleFirebaseConfigRequest,
  handleHealthRequest,
  handleTitleRequest,
} from './server/aiHandler.js';

/**
 * Vite plugin that mounts the server-side /api/* endpoints directly inside
 * Vite dev & preview servers, reading .env securely on the Node side so
 * AI_API_KEY is never exposed in frontend JavaScript bundles.
 */
function aiApiMiddlewarePlugin() {
  return {
    name: 'ai-api-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (!url?.startsWith('/api/')) return next();

        // Reload .env on each request so edits to .env take effect without restarting Vite
        const env = loadEnv(server.config.mode, process.cwd(), '');

        if (url === '/api/health' && req.method === 'GET') {
          return handleHealthRequest(req, res, env);
        }
        if (url === '/api/auth/config' && req.method === 'GET') {
          return handleFirebaseConfigRequest(req, res, env);
        }
        if (url === '/api/chat' && req.method === 'POST') {
          return handleChatRequest(req, res, env);
        }
        if (url === '/api/title' && req.method === 'POST') {
          return handleTitleRequest(req, res, env);
        }
        return next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (!url?.startsWith('/api/')) return next();

        const env = loadEnv('production', process.cwd(), '');
        if (url === '/api/health' && req.method === 'GET') {
          return handleHealthRequest(req, res, env);
        }
        if (url === '/api/auth/config' && req.method === 'GET') {
          return handleFirebaseConfigRequest(req, res, env);
        }
        if (url === '/api/chat' && req.method === 'POST') {
          return handleChatRequest(req, res, env);
        }
        if (url === '/api/title' && req.method === 'POST') {
          return handleTitleRequest(req, res, env);
        }
        return next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), aiApiMiddlewarePlugin()],
  server: {
    port: 5173,
  },
});
