'use client';

import { useEffect, useRef, useState } from 'react';
import { PEONY_POSTER, peonyVideoSources } from '@/lib/peonyMedia';

/**
 * Bloom video: HEVC+alpha .mov (Safari) + WebM VP9+alpha (Chrome/Firefox).
 * PNG only when both sources fail to load.
 */
export default function PeonyBloom({ displayRef, onReady, onLayout, onFallback }) {
  const videoRef = useRef(null);
  const [useFallback, setUseFallback] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const failTimerRef = useRef(null);
  const primedRef = useRef(false);

  useEffect(() => {
    onFallback?.(useFallback);
  }, [useFallback, onFallback]);

  const attachDisplayRef = (node) => {
    if (displayRef) displayRef.current = node;
  };

  const markReady = () => {
    onReady?.();
    onLayout?.();
  };

  const failToImage = () => {
    setUseFallback(true);
    markReady();
  };

  useEffect(() => {
    if (useFallback) return undefined;

    const video = videoRef.current;
    if (!video) return undefined;

    primedRef.current = false;
    setVideoVisible(false);

    const onError = () => failToImage();
    const onPrimed = () => {
      if (failTimerRef.current) clearTimeout(failTimerRef.current);
      if (primedRef.current) return;
      primedRef.current = true;
      video.currentTime = 0.001;
      setVideoVisible(true);
      markReady();
    };

    video.addEventListener('error', onError);
    video.addEventListener('loadeddata', onPrimed, { once: true });

    failTimerRef.current = setTimeout(() => {
      if (!primedRef.current && video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        failToImage();
      }
    }, 2800);

    return () => {
      if (failTimerRef.current) clearTimeout(failTimerRef.current);
      video.removeEventListener('error', onError);
      primedRef.current = false;
    };
  }, [useFallback]);

  if (useFallback) {
    return (
      <img
        ref={(node) => attachDisplayRef(node)}
        className="peony-img peony-fallback"
        src={PEONY_POSTER}
        alt=""
        decoding="async"
        onLoad={() => markReady()}
      />
    );
  }

  return (
    <video
      ref={(node) => {
        videoRef.current = node;
        attachDisplayRef(node);
      }}
      className={`peony-img ${videoVisible ? 'peony-video-ready' : 'peony-video-pending'}`}
      muted
      playsInline
      preload="auto"
      onLoadedMetadata={() => onLayout?.()}
    >
      {peonyVideoSources().map((s) => (
        <source key={`${s.src}-${s.type}`} src={s.src} type={s.type} />
      ))}
    </video>
  );
}
