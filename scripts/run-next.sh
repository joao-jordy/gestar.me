#!/usr/bin/env bash

set -Eeuo pipefail

cd "$(dirname "$0")/../apps/web"

if [[ -z "${DATABASE_URL:-}" ]]; then
  export DATABASE_URL="postgresql://gestarme:gestarme@127.0.0.1:5432/gestarme"
fi

npm run db:migrate
npm run dev
