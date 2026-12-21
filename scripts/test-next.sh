#!/usr/bin/env bash

set -Eeuo pipefail

cd "$(dirname "$0")/../apps/web"

npm run lint
npm run build
