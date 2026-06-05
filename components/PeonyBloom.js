'use client';

import { useEffect, useRef, useState } from 'react';
import {
  PEONY_POSTER,
  PEONY_VIDEO_HEVC,
  PEONY_VIDEO_WEBM,
} from '@/lib/peonyMedia';

function pickVideoSrc() {
  const ua = navigator.userAgent || '';
  const appleTouch = /iPhone|iPad|iPod/i.test(ua);
  const safari =
    /Safari/i.test(ua) &&
    !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/i.test(ua);
  return appleTouch || safari ? PEONY_VIDEO_HEVC : PEONY_VIDEO_WEBM;
}

/** Stable DOM on every render; src is assigned after mount (reference.html pattern). */
export default function PeonyBloom({ displayRef, onReady, onLayout, onFallback }) {
  const videoRef = useRef(null);
  const onReadyRef = useRef(onReady);
  const onLayoutRef = useRef(onLayout);
  const onFallbackRef = useRef(onFallback);
  const [failed, setFailed] = useState(false);

  onReadyRef.current = onReady;
  onLayoutRef.current = onLayout;
  onFallbackRef.current = onFallback;

  useEffect(() => {
    onFallbackRef.current?.(failed);
  }, [failed]);

  useEffect(() => {
    if (failed) return undefined;

    const video = videoRef.current;
    if (!video) return undefined;

    const notify = () => {
      onReadyRef.current?.();
      onLayoutRef.current?.();
    };

    const onError = () => setFailed(true);
    const onCanPlay = () => {
      try {
        video.currentTime = 0;
      } catch {
        /* ignore */
      }
      notify();
    };

    video.src = pickVideoSrc();
    video.addEventListener('error', onError);
    video.addEventListener('canplay', onCanPlay, { once: true });
    video.addEventListener('loadedmetadata', () => onLayoutRef.current?.());
    video.load();

    return () => {
      video.removeEventListener('error', onError);
      video.removeEventListener('canplay', onCanPlay);
    };
  }, [failed]);

  return (
    <div ref={displayRef} className="peony-mount">
      {failed ? (
        <img
          className="peony-media peony-fallback"
          src={PEONY_POSTER}
          alt=""
          decoding="async"
          onLoad={() => onReadyRef.current?.()}
          onError={() => onReadyRef.current?.()}
        />
      ) : (
        <video
          ref={videoRef}
          className="peony-media"
          muted
          playsInline
          preload="auto"
        />
      )}
    </div>
  );
}
