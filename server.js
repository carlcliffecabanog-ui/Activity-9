
const { WebSocketServer } = require('ws');

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', (data) => {
    const text = data.toString();
    console.log('Received:', text);

    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(text);
      }
    });
  });
});

console.log('Raw WebSocket server running on ws://localhost:8080');
