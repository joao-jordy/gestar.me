#!/usr/bin/env bash

set -Eeuo pipefail

if docker compose version >/dev/null 2>&1; then
  compose=(docker compose)
elif command -v docker-compose >/dev/null 2>&1; then
  compose=(docker-compose)
else
  echo "Docker Compose is required. Install the Docker Compose plugin or docker-compose." >&2
  exit 1
fi

"${compose[@]}" -f docker-compose.next.yml up --build -d
"${compose[@]}" -f docker-compose.next.yml exec -T web sh -c 'node scripts/migrate.mjs'

echo "Gestar.me Next is available at http://127.0.0.1:3000"
