#!/bin/bash
# Upload dailydiet.neovertx.com to the web server.
#   NEOVERTX_HOST  user@host (leave unset to rsync to a local folder, for testing)
#   NEOVERTX_SSH   ssh command, e.g. "ssh -i ~/.ssh/oracle_neovertx -o IdentitiesOnly=yes"
#   NEOVERTX_DIR   absolute path on the host (/home/neovertx/web/dailydiet.neovertx.com)
# Usage: ./deploy.sh [--dry-run]
# Never deletes anything on the server.
set -euo pipefail
cd "$(dirname "$0")"

: "${NEOVERTX_DIR:?set NEOVERTX_DIR to the absolute path of web/dailydiet.neovertx.com}"
SSH_CMD="${NEOVERTX_SSH:-ssh}"
DRY=(); [ "${1:-}" = --dry-run ] && DRY=(-n)

if [ -n "${NEOVERTX_HOST:-}" ]; then
  DEST="$NEOVERTX_HOST:$NEOVERTX_DIR"
  RSH=(-e "$SSH_CMD" --rsync-path="sudo -u neovertx rsync")
else
  DEST="$NEOVERTX_DIR"
  RSH=()
fi

rsync -rltzv ${DRY[@]+"${DRY[@]}"} ${RSH[@]+"${RSH[@]}"} \
  --exclude .DS_Store --exclude .git --exclude _old-tooplate-build --exclude deploy.sh --exclude .claude \
  --exclude .agents --exclude .unslop-anything --exclude .impeccable --exclude skills-lock.json --exclude tests \
  ./ "$DEST/public_html/"
