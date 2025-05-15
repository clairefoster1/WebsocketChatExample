#!/usr/bin/env bash
set -euo pipefail
node server/index.mjs &
PID=$!
echo "server pid: $PID"
python3 -m http.server 8080 -d client &
trap 'kill $PID' EXIT
wait
