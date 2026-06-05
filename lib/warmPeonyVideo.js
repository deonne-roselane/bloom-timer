import { PEONY_VIDEO_HEVC, PEONY_VIDEO_WEBM } from '@/lib/peonyMedia';

let started = false;

/** Hint the browser to fetch peony clips early (both formats; browser uses one). */
export function warmPeonyVideo() {
  if (typeof window === 'undefined' || started) return;
  started = true;

  for (const src of [PEONY_VIDEO_HEVC, PEONY_VIDEO_WEBM]) {
    if (document.querySelector(`link[data-peony-preload="${src}"]`)) continue;
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'fetch';
    link.href = src;
    link.setAttribute('data-peony-preload', src);
    document.head.appendChild(link);
  }
}
