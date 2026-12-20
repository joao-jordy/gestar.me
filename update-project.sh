#!/usr/bin/env bash

set -Eeuo pipefail

JHIPSTER_VERSION="${JHIPSTER_VERSION:-9.4.0}"
OUTPUT_DIR="${OUTPUT_DIR:-.build/generated}"

usage() {
  cat <<'EOF'
Usage: ./update-project.sh [--generate]

Safely preserves the checked-out source and only generates in an isolated
directory. It never commits, pushes, resets, cleans, or pulls Git state.

Options:
  --generate  Generate a JHipster application in .build/generated
  --help      Show this help

Environment:
  JHIPSTER_VERSION  JHipster CLI version (default: 9.5.0)
  OUTPUT_DIR        Isolated output directory (default: .build/generated)
EOF
}

require_clean_worktree() {
  if [[ -n "$(git status --porcelain)" ]]; then
    echo "Refusing to generate: the worktree is not clean." >&2
    exit 1
  fi
}

require_jdl() {
  if [[ ! -f jhipster-jdl.jh ]]; then
    echo "Refusing to generate: jhipster-jdl.jh is missing." >&2
    exit 1
  fi
}

require_toolchain() {
  command -v node >/dev/null || {
    echo "Node.js 24 LTS or the version required by JHipster $JHIPSTER_VERSION is required." >&2
    exit 1
  }
  local_node_major="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)"
  if [[ "$local_node_major" != "24" ]]; then
    echo "JHipster $JHIPSTER_VERSION requires Node.js 24 LTS; found Node $local_node_major." >&2
    exit 1
  fi
  command -v java >/dev/null || {
    echo "A supported JDK is required." >&2
    exit 1
  }
  command -v npx >/dev/null || {
    echo "npm/npx is required." >&2
    exit 1
  }
}

generate() {
  require_clean_worktree
  require_jdl
  require_toolchain

  rm -rf -- "$OUTPUT_DIR"
  mkdir -p "$OUTPUT_DIR"
  cp application.jdl "$OUTPUT_DIR/application.jdl"
  cp jhipster-jdl.jh "$OUTPUT_DIR/jhipster-jdl.jh"

  printf 'Generating JHipster %s in %s\n' "$JHIPSTER_VERSION" "$OUTPUT_DIR"
  (
    cd "$OUTPUT_DIR"
    npx --yes "generator-jhipster@$JHIPSTER_VERSION" jdl application.jdl \
      --defaults \
      --skip-checks \
      --skip-git
    yes y | npx --yes "generator-jhipster@$JHIPSTER_VERSION" jdl jhipster-jdl.jh \
      --ignore-application \
      --defaults \
      --skip-checks \
      --skip-git
  )

  echo "Generation completed in $OUTPUT_DIR"
  echo "Review the generated diff manually before integrating any custom files."
}

case "${1:-}" in
  ""|--help|-h)
    usage
    ;;
  --generate)
    generate
    ;;
  *)
    echo "Unknown argument: $1" >&2
    usage
    exit 2
    ;;
esac
