#!/usr/bin/env bash
# Transparent peony for iOS Safari (WebM VP9+alpha does not paint in WebKit).
# Output: public/peony-bloom.mov with alpha preserved.
#
# Prefers HEVC + alpha via VideoToolbox (small, hardware). Falls back to ProRes 4444.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WEBM="$ROOT/public/peony-bloom.webm"
MOV="$ROOT/public/peony-bloom.mov"
FFMPEG="${FFMPEG:-ffmpeg}"

if ! command -v "$FFMPEG" >/dev/null 2>&1; then
  echo "Install ffmpeg first (e.g. brew install ffmpeg)" >&2
  exit 1
fi

rm -f "$ROOT/public/peony-bloom.mp4"

if "$FFMPEG" -hide_banner -encoders 2>/dev/null | grep -q hevc_videotoolbox; then
  echo "Encoding HEVC + alpha (VideoToolbox)…"
  if "$FFMPEG" -y -i "$WEBM" \
    -c:v hevc_videotoolbox -allow_sw 1 -alpha_quality 1 -tag:v hvc1 \
    -an "$MOV" 2>/dev/null; then
    echo "Wrote $MOV ($(du -h "$MOV" | cut -f1)) [HEVC]"
    exit 0
  fi
  echo "VideoToolbox failed; falling back to ProRes 4444…"
fi

"$FFMPEG" -y -i "$WEBM" \
  -vf "format=yuva444p10le" \
  -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le \
  -an "$MOV"

echo "Wrote $MOV ($(du -h "$MOV" | cut -f1)) [ProRes 4444]"
