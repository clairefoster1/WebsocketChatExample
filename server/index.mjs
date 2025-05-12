// Minimal Node WS server scaffold
import { createServer } from 'http';
import { WebSocketServer } from 'ws';

const server = createServer();
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'hello', at: Date.now() }));
  ws.on('message', (data) => {
    const text = data.toString();
    const payload = JSON.stringify({ type: 'msg', text, at: Date.now() });
    // broadcast
    wss.clients.forEach((client) => {
      if (client.readyState === 1) client.send(payload);
    });
  });
});

server.listen(8787, () => {
  console.log('ws server on :8787');
});
