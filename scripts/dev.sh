#!/usr/bin/env bash
# ────────────────────────────────────────────────────────────────────
#  МОСТ · запуск в один клик (Linux/macOS): сервер + агент + оператор.
#  Ctrl+C останавливает все три процесса.
# ────────────────────────────────────────────────────────────────────
set -e
cd "$(dirname "$0")/.."

trap 'echo; echo "МОСТ: остановлено"; kill 0' INT TERM EXIT

echo "МОСТ · запуск стека: сервер -> агент -> оператор"

(cd server && npm run dev) &
sleep 2
(cd apps/agent && NODE_TLS_REJECT_UNAUTHORIZED=0 npm start) &
(npm run dev) &

echo
echo "  Пульт:   http://localhost:3000 (брокер ws://127.0.0.1:8787/ws)"
echo "  ID+пароль: в окне агента"
echo "  Админка: раздел «Админ», admin / most-2026"
echo
wait
