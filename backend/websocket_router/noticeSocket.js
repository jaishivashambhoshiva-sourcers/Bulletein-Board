// WebSocket connection handlers for notice-related realtime features. Handles
// authentication on connect, per-notice rooms (so a detail view only receives
// its own comment stream), and presence.

import { verifyToken } from '../helpers/jwt.js';
import User from '../models/User.js';

export function registerNoticeSocket(io) {
  // Authenticate the socket handshake using the same JWT as REST.
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.query?.token;
      if (!token) return next(new Error('Authentication required'));
      const decoded = verifyToken(token);
      const user = await User.findById(decoded.id);
      if (!user) return next(new Error('User not found'));
      socket.user = { id: user.id, name: user.name, role: user.role };
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    // eslint-disable-next-line no-console
    console.log(`[ws] ${socket.user?.name} connected (${socket.id})`);

    // Mark presence online.
    if (socket.user?.id) {
      User.findByIdAndUpdate(socket.user.id, { status: 'online' }).catch(() => {});
    }

    // Join/leave a notice's room when viewing its detail screen.
    socket.on('notice:join', (noticeId) => socket.join(`notice:${noticeId}`));
    socket.on('notice:leave', (noticeId) => socket.leave(`notice:${noticeId}`));

    // Typing indicator relayed to others in the same notice room.
    socket.on('comment:typing', (noticeId) => {
      socket.to(`notice:${noticeId}`).emit('comment:typing', {
        noticeId,
        user: socket.user?.name,
      });
    });

    socket.on('disconnect', () => {
      if (socket.user?.id) {
        User.findByIdAndUpdate(socket.user.id, { status: 'offline' }).catch(() => {});
      }
      // eslint-disable-next-line no-console
      console.log(`[ws] ${socket.user?.name} disconnected`);
    });
  });
}

export default registerNoticeSocket;
