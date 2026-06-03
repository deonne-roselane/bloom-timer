export const PEONY_POSTER = '/bouquet/peony-frame-48-bloom-clean.png';
export const PEONY_VIDEO_WEBM = '/peony-bloom.webm';
export const PEONY_VIDEO_HEVC = '/peony-bloom.mov';
export const VIDEO_DURATION = 3.75;

export function bloomProgress(remaining, totalSec) {
  const t = Math.min(Math.max((totalSec - remaining) / totalSec, 0), 1);
  return Math.sqrt(t);
}

/** iPhone / iPad only — not Mac laptops (maxTouchPoints would mis-detect). */
export function isAppleTouchDevice() {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPad|iPod/i.test(navigator.userAgent || '');
}

export function isSafari() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /Safari/i.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/i.test(ua);
}

/**
 * HEVC+alpha first so Safari picks it (WebM VP9 alpha is ignored in WebKit).
 * WebM second for Chrome / Firefox. PNG only if <video> fails (see PeonyBloom).
 */
export function peonyVideoSources() {
  return [
    { src: PEONY_VIDEO_HEVC, type: 'video/mp4; codecs="hvc1"' },
    { src: PEONY_VIDEO_HEVC, type: 'video/quicktime' },
    { src: PEONY_VIDEO_WEBM, type: 'video/webm' },
  ];
}
