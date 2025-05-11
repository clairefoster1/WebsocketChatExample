// Minimal Node WS server scaffold
import { createServer } from 'http';
import { WebSocketServer } from 'ws';

const server = createServer();
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'hello', at: Date.now() }));
});

server.listen(8787, () => {
  console.log('ws server on :8787');
});
