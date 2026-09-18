#!/usr/bin/env bash
# МОСТ — единый скрипт сборки: агент (.exe NSIS + portable), оператор, админка.
# Запуск из корня репозитория: bash deploy/scripts/build-installer.sh [agent|web|all]
set -euo pipefail
cd "$(dirname "$0")/../.."

target="${1:-all}"

build_agent() {
  echo "── Агент: установка зависимостей (prebuilt, без node-gyp)…"
  ( cd apps/agent && npm install )
  echo "── Агент: генерация icon.png из icon.svg (нужен ImageMagick; без него соберётся с системной иконкой)…"
  if command -v magick >/dev/null 2>&1; then
    magick apps/agent/build/icon.svg -resize 256x256 apps/agent/build/icon.png || true
  fi
  echo "── Агент: сборка инсталлятора NSIS + portable…"
  ( cd apps/agent && npm run dist )
  echo "✓ Артефакты: apps/agent/release/"
}

build_web() {
  echo "── Оператор: сборка статики…"
  npm install
  ( cd apps/operator && npm run build )
  echo "── Админка: сборка статики…"
  ( cd apps/admin && npm install && npm run build )
  # оператор раздаёт админку подкаталогом /admin через сервер связи
  rm -rf apps/operator/dist/admin
  cp -r apps/admin/dist apps/operator/dist/admin
  echo "✓ Статика: apps/operator/dist (STATIC_DIR для контейнера signal)"
}

case "$target" in
  agent) build_agent ;;
  web)   build_web ;;
  all)   build_agent; build_web ;;
  *) echo "Использование: $0 [agent|web|all]"; exit 1 ;;
esac
echo "Готово. Далее: cd deploy && docker compose up -d --build"
