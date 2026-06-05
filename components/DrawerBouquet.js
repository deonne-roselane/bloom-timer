'use client';

import { useEffect, useState } from 'react';
import { BQ_IMAGES, bouquetImageIndex } from '@/lib/bouquet';

function loadImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    if (img.complete) resolve(url);
    else img.onload = () => resolve(url);
    img.onerror = () => resolve(url);
  });
}

export default function DrawerBouquet({ flowerCount }) {
  const step = bouquetImageIndex(flowerCount);
  const [src, setSrc] = useState(BQ_IMAGES[step]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const url = BQ_IMAGES[step];
    const probe = new Image();
    probe.src = url;
    if (probe.complete) {
      setSrc(url);
      setReady(true);
      return;
    }
    setReady(false);
    loadImage(url).then((loaded) => {
      if (cancelled) return;
      setSrc(loaded);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [step]);

  return (
    <div className="drawer-bouquet-wrap">
      <img
        className={`drawer-bouquet-img ${ready ? 'is-ready' : ''}`}
        src={src}
        alt=""
        width={896}
        height={1190}
        decoding="async"
        draggable={false}
      />
    </div>
  );
}
