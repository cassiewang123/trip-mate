#!/usr/bin/env bash
# TripMate production frontend publishing is local to the snowflow.cloud host.
set -euo pipefail

PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"

if [ "$#" -ne 0 ]; then
  echo "Remote deployment is no longer supported by this script." >&2
  echo "Run $PROJECT_DIR/deploy/deploy_atomic.sh on the production host." >&2
  exit 2
fi

exec "$PROJECT_DIR/deploy/deploy_atomic.sh"
