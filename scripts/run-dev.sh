#!/usr/bin/env bash

set -Eeuo pipefail

if [[ -z "${JAVA_HOME:-}" && -x /usr/lib/jvm/java-25-openjdk-amd64/bin/java ]]; then
  export JAVA_HOME="/usr/lib/jvm/java-25-openjdk-amd64"
fi

if [[ -n "${JAVA_HOME:-}" ]]; then
  export PATH="$JAVA_HOME/bin:$PATH"
fi

java -version
./mvnw --activate-profiles dev -Dskip.installnodenpm -Dskip.npm -ntp spring-boot:run
