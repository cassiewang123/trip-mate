#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
TEMPLATE="$PROJECT_DIR/deploy/tripmate.service"
UNIT_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/systemd/user"
UNIT_NAME="tripmate.service"
UNIT_PATH="$UNIT_DIR/$UNIT_NAME"
NODE_BIN="${NODE_BIN:-$HOME/.local/bin/node}"

[ -x "$NODE_BIN" ] || { echo "Node executable not found: $NODE_BIN" >&2; exit 1; }

was_active=false
was_enabled=false
systemctl --user is-active --quiet "$UNIT_NAME" && was_active=true
systemctl --user is-enabled --quiet "$UNIT_NAME" && was_enabled=true

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT
sed \
  -e "s|__PROJECT_DIR__|$PROJECT_DIR|g" \
  -e "s|__NODE_BIN__|$NODE_BIN|g" \
  "$TEMPLATE" > "$tmp_dir/$UNIT_NAME"

grep -q '__[A-Z_]*__' "$tmp_dir/$UNIT_NAME" && { echo "Unresolved service placeholder" >&2; exit 1; }

mkdir -p "$UNIT_DIR"
$was_enabled && systemctl --user disable "$UNIT_NAME"
rm -f "$UNIT_PATH"
install -m 0644 "$tmp_dir/$UNIT_NAME" "$UNIT_PATH"
systemctl --user daemon-reload
$was_enabled && systemctl --user enable "$UNIT_NAME"
$was_active && systemctl --user restart "$UNIT_NAME"

printf 'Installed %s from template\n' "$UNIT_PATH"
