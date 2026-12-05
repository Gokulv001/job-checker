import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  handleChatRequest,
  handleFirebaseConfigRequest,
  handleHealthRequest,
  handleTitleRequest,
} from './aiHandler.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (req, res) => handleHealthRequest(req, res, process.env));
app.get('/api/auth/config', (req, res) => handleFirebaseConfigRequest(req, res, process.env));
app.post('/api/chat', (req, res) => handleChatRequest(req, res, process.env));
app.post('/api/title', (req, res) => handleTitleRequest(req, res, process.env));

// In production, serve built Vite static assets if dist/ exists
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
app.use(express.static(distDir));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distDir, 'index.html'), (err) => {
    if (err) res.status(404).send('Run `npm run build` first to serve production files.');
  });
});

app.listen(PORT, () => {
  console.log(`AI Chatbot backend listening on http://localhost:${PORT}`);
});
