# WebSocket Chat Example

A tiny weekend WebSocket chat demo.

Quick start (optional):

- `bash scripts/dev.sh`
- Open `http://localhost:8080` in two tabs
- Type messages and see them broadcast

Notes:

- Server listens on `8787`, static on `8080`.
- History keeps last 50 messages in memory.
- No persistence, auth, or TLS. This is just a playground.
