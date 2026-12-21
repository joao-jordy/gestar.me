#!/usr/bin/env bash

set -Eeuo pipefail

mode="${1:-all}"

case "$mode" in
  backend)
    if [[ -x /usr/lib/jvm/java-25-openjdk-amd64/bin/java ]]; then
      export JAVA_HOME="/usr/lib/jvm/java-25-openjdk-amd64"
      export PATH="$JAVA_HOME/bin:$PATH"
    fi
    if [[ -n "${JAVA_HOME:-}" && -x "$JAVA_HOME/bin/java" ]]; then
      java_bin="$JAVA_HOME/bin/java"
    else
      java_bin="$(command -v java)"
    fi
    JAVA_MAJOR="$("$java_bin" -XshowSettings:properties -version 2>&1 |
      sed -n 's/.*java.specification.version = //p' |
      head -1)"
    case "$JAVA_MAJOR" in
      21|22|23|24|25) ;;
      *)
        echo "A JDK 21-25 is required; JAVA_HOME=$JAVA_HOME" >&2
        exit 1
        ;;
    esac
    ./mvnw --batch-mode --activate-profiles dev,api-docs verify
    ;;
  frontend)
    if [[ ! -d node_modules ]]; then
      npm ci
    fi
    npm run ci:frontend:test
    ;;
  all)
    "$0" backend
    "$0" frontend
    ;;
  *)
    echo "Usage: ./scripts/test.sh [all|backend|frontend]" >&2
    exit 2
    ;;
esac
