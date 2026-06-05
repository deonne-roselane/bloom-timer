#!/usr/bin/env bash
# Re-encode peony-bloom.webm smaller (VP9 + alpha). Run before encode-peony-ios on macOS.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WEBM="$ROOT/public/peony-bloom.webm"
BACKUP="$ROOT/public/peony-bloom.webm.bak"
FFMPEG="${FFMPEG:-ffmpeg}"
WIDTH="${PEONY_WIDTH:-348}"
BITRATE="${PEONY_VP9_BITRATE:-280k}"

if ! command -v "$FFMPEG" >/dev/null 2>&1; then
  echo "Install ffmpeg first (e.g. brew install ffmpeg)" >&2
  exit 1
fi

if [[ ! -f "$WEBM" ]]; then
  echo "Missing $WEBM" >&2
  exit 1
fi

cp -f "$WEBM" "$BACKUP"
echo "Optimizing VP9 + alpha → ${WIDTH}px wide, ${BITRATE}…"
"$FFMPEG" -y -c:v libvpx-vp9 -i "$BACKUP" -an \
  -vf "scale=${WIDTH}:-2:flags=lanczos,format=rgba" \
  -c:v libvpx-vp9 -pix_fmt yuva420p -row-mt 1 -deadline good -cpu-used 2 \
  -b:v "$BITRATE" -auto-alt-ref 0 \
  "$WEBM"

echo "Wrote $WEBM ($(du -h "$WEBM" | cut -f1)) — run: npm run encode-peony"
