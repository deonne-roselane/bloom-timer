/** Match BloomClient routing and globals.css mobile block. */
export const MOBILE_LAYOUT_MQ =
  '(max-width: 699px), (max-width: 960px) and (pointer: coarse)';

export function matchesMobileLayout() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(MOBILE_LAYOUT_MQ).matches;
}

export function bindMobileLayoutQuery(handler) {
  const mq = window.matchMedia(MOBILE_LAYOUT_MQ);
  handler();
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }
  mq.addListener(handler);
  return () => mq.removeListener(handler);
}
