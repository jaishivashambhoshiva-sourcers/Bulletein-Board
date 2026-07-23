// Socket.IO instance holder + typed emit helpers. Kept separate from REST so
// controllers can broadcast realtime events without importing the HTTP server.
// The instance is injected once from index.js via setIO().

let io = null;

export function setIO(instance) {
  io = instance;
}

export function getIO() {
  return io;
}

// Broadcast helpers — safe no-ops if sockets aren't initialised yet.
export function emitNoticeCreated(notice) {
  io?.emit('notice:created', notice);
}

export function emitNoticeUpdated(notice) {
  io?.emit('notice:updated', notice);
}

export function emitNoticeDeleted(id) {
  io?.emit('notice:deleted', { id });
}

export function emitComment(noticeId, comment) {
  io?.to(`notice:${noticeId}`).emit('comment:new', { noticeId, comment });
  io?.emit('notice:activity', { noticeId, type: 'comment' });
}

export function emitNotification(notification) {
  io?.emit('notification:new', notification);
}
