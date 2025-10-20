// server/server.js
const WebSocket = require('ws');
const PORT = 8080;

const wss = new WebSocket.Server({ port: PORT });
let messages = [];

wss.on('connection', ws => {
  console.log('Client connected');
  ws.send(JSON.stringify({ type: 'history', data: messages }));

  ws.on('message', msg => {
    const message = { text: msg.toString(), timestamp: Date.now() };
    messages.push(message);

    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ type: 'message', data: message }));
      }
    });
  });

  ws.on('close', () => console.log('Client disconnected'));
});

console.log(`✅ WebSocket server running on ws://localhost:${PORT}`);
