#!/usr/bin/env bash
# Transparent peony for Safari / iOS: HEVC + alpha in .mov (WebM VP9 alpha is Chrome/Firefox).
# Must run on macOS with VideoToolbox (brew install ffmpeg).
#
# VP9 alpha_mode → decode to RGBA → defringe soft alpha → premultiply → HEVC.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WEBM="$ROOT/public/peony-bloom.webm"
MOV="$ROOT/public/peony-bloom.mov"
FRAMES="$ROOT/.peony-encode-frames"
FFMPEG="${FFMPEG:-ffmpeg}"

# Trim soft alpha halo, then premultiply for WebKit HEVC compositing.
# Tune via PEONY_FILTER_COMPLEX (raise 42→50 if fringe remains; lower erosion if stem thins).
PEONY_FILTER_COMPLEX="${PEONY_FILTER_COMPLEX:-[0:v]format=rgba,split=2[fg][a];[a]alphaextract,erosion=2:2,boxblur=1:1,geq=lum='if(lt(lum(X,Y),42),0,p(X,Y))',format=gray[am];[fg][am]alphamerge,format=rgba,premultiply=inplace=1[v]}"

if ! command -v "$FFMPEG" >/dev/null 2>&1; then
  echo "Install ffmpeg first (e.g. brew install ffmpeg)" >&2
  exit 1
fi

rm -f "$ROOT/public/peony-bloom.mp4"
rm -rf "$FRAMES"
mkdir -p "$FRAMES"

echo "Decoding VP9 + alpha to RGBA frames…"
"$FFMPEG" -y -c:v libvpx-vp9 -i "$WEBM" -pix_fmt rgba "$FRAMES/frame_%04d.png"

if ! "$FFMPEG" -hide_banner -encoders 2>/dev/null | grep -q hevc_videotoolbox; then
  echo "hevc_videotoolbox not available — run this script on a Mac." >&2
  exit 1
fi

echo "Encoding HEVC + alpha (VideoToolbox, premultiplied)…"
"$FFMPEG" -y -framerate 24 -i "$FRAMES/frame_%04d.png" \
  -filter_complex "$PEONY_FILTER_COMPLEX" -map "[v]" \
  -c:v hevc_videotoolbox -allow_sw 1 -alpha_quality 0.92 -tag:v hvc1 \
  -movflags +faststart \
  -an "$MOV"

rm -rf "$FRAMES"

echo "Wrote $MOV ($(du -h "$MOV" | cut -f1))"
