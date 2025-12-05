const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

const registerSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) {
      return next(new Error('Authentication error'));
    }

    try {
      const user = jwt.verify(token, process.env.JWT_SECRET || 'super-secret-key');
      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    socket.join(socket.user.id);
    socket.emit('connected', { message: 'Realtime channel ready' });
  });

  return io;
};

module.exports = registerSocket;

