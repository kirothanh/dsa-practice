#!/usr/bin/env bash
# Helper commands: ./run.sh help
set -euo pipefail
cd "$(dirname "$0")"
exec python3 scripts/cli.py "$@"
