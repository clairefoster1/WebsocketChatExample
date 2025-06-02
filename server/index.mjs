// Minimal Node WS server scaffold
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { Room } from './room.mjs';

const server = createServer();
const wss = new WebSocketServer({ server });
const room = new Room();

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'hello', at: Date.now() }));
  // send last few messages on join
  room.history.forEach((m)=> ws.send(JSON.stringify({ type:'msg', text:m.text, at:m.at })));
  ws.on('message', (data) => {
    const text = data.toString();
    const saved = room.push(text);
    const payload = JSON.stringify({ type: 'msg', text: saved.text, at: saved.at });
    // broadcast
    wss.clients.forEach((client) => {
      if (client.readyState === 1) client.send(payload);
    });
  });
});

server.listen(8787, () => {
  console.log('ws server on :8787');
});
