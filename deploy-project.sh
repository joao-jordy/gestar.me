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

if [[ -x /usr/lib/jvm/java-25-openjdk-amd64/bin/java ]]; then
  export JAVA_HOME="/usr/lib/jvm/java-25-openjdk-amd64"
elif [[ -z "${JAVA_HOME:-}" || ! -x "$JAVA_HOME/bin/java" ]]; then
  echo "JDK 25 is required by this JHipster baseline; set JAVA_HOME to a JDK 21-25 installation." >&2
  exit 1
fi
export PATH="$JAVA_HOME/bin:$PATH"

java_major="$("$JAVA_HOME/bin/java" -XshowSettings:properties -version 2>&1 |
  sed -n 's/.*java.specification.version = //p' |
  head -1)"
case "$java_major" in
  21|22|23|24|25) ;;
  *)
    echo "JDK $java_major is not supported by JHipster 9.4. Use JDK 21-25." >&2
    exit 1
    ;;
esac

./mvnw --batch-mode --activate-profiles prod verify
