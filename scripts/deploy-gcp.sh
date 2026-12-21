#!/usr/bin/env bash

set -Eeuo pipefail

usage() {
  echo "Usage: PROJECT_ID=<id> REGION=<region> ./scripts/deploy-gcp.sh"
}

PROJECT_ID="${PROJECT_ID:-}"
REGION="${REGION:-southamerica-east1}"
SERVICE="${SERVICE:-gestarme-next}"

if [[ -z "$PROJECT_ID" ]]; then
  usage >&2
  exit 2
fi

command -v gcloud >/dev/null || {
  echo "gcloud CLI is required." >&2
  exit 1
}

IMAGE="$REGION-docker.pkg.dev/$PROJECT_ID/gestarme/next:latest"

gcloud builds submit apps/web \
  --project "$PROJECT_ID" \
  --tag "$IMAGE"

gcloud run jobs deploy "gestarme-next-migrate" \
  --project "$PROJECT_ID" \
  --region "$REGION" \
  --image "$IMAGE" \
  --command node \
  --args scripts/migrate.mjs \
  --set-secrets "DATABASE_URL=gestarme-database-url:latest,DATABASE_DIRECT_URL=gestarme-database-direct-url:latest"

gcloud run jobs execute "gestarme-next-migrate" \
  --project "$PROJECT_ID" \
  --region "$REGION" \
  --wait

gcloud run deploy "$SERVICE" \
  --project "$PROJECT_ID" \
  --region "$REGION" \
  --image "$IMAGE" \
  --platform managed \
  --port 3000 \
  --allow-unauthenticated \
  --min 0 \
  --max 10 \
  --set-secrets "DATABASE_URL=gestarme-database-url:latest,DATABASE_DIRECT_URL=gestarme-database-direct-url:latest,SESSION_SECRET=gestarme-session-secret:latest"

echo "Deployed $SERVICE in $REGION"
