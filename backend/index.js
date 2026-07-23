// Main entry point. Wires up Express (security, CORS, logging, rate limiting),
// mounts the REST API, attaches Socket.IO for realtime, and starts the server.

import http from 'http';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { Server as SocketServer } from 'socket.io';

import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import apiRouter from './router/index.js';
import { requestLogger } from './middleware/requestLogger.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { registerNoticeSocket } from './websocket_router/noticeSocket.js';
import { setIO } from './websocket_router/io.js';

const app = express();

// --- Global middleware ---
app.use(helmet());
app.use(cors({ origin: env.clientOrigins, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Serve user uploads (fallback local storage).
app.use('/uploads', express.static('uploads'));

// --- REST API ---
app.use('/api', apiLimiter, apiRouter);

// --- 404 + error handling (must be last) ---
app.use(notFound);
app.use(errorHandler);

// --- HTTP + WebSocket server ---
const server = http.createServer(app);
const io = new SocketServer(server, {
  cors: { origin: env.clientOrigins, credentials: true },
});
setIO(io);
registerNoticeSocket(io);

// --- Boot ---
async function start() {
  await connectDB();
  server.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`[server] API + WebSocket running on http://localhost:${env.port}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[server] Failed to start:', err.message);
  process.exit(1);
});
