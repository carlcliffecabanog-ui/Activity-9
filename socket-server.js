
const { createServer } = require('http');
const { Server } = require('socket.io');

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: { origin: '*' }
});

io.on('connection', (socket) => {
  console.log('Socket.io client connected:', socket.id);

  socket.on('chat:send', (msg) => {
    console.log('Received:', msg);
    io.emit('chat:receive', msg);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

httpServer.listen(3001, () => {
  console.log('Socket.io server running on http://localhost:3001');
});
