#!/usr/bin/env bash

set -Eeuo pipefail

usage() {
  cat <<'EOF'
Usage: ./deploy-project.sh

Build and verify the production artifact before deployment.
Set deployment credentials and target outside this script.
EOF
}

if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
  usage
  exit 0
fi

export JAVA_HOME="${JAVA_HOME:-/usr/lib/jvm/java-25-openjdk-amd64}"
export PATH="$JAVA_HOME/bin:$PATH"

./mvnw --batch-mode --activate-profiles prod verify
