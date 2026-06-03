'use client';

import { useEffect, useRef, useState } from 'react';

const BQ_IMAGES = Array.from({ length: 10 }, (_, i) => `/bouquet/bouquet-${i}.png`);

export default function BreakBouquet({ bouquet }) {
  const initStep = Math.min(bouquet.length, 9);
  const showingRef = useRef('a');
  const [srcA, setSrcA] = useState(BQ_IMAGES[initStep]);
  const [srcB, setSrcB] = useState(BQ_IMAGES[initStep]);
  const [visA, setVisA] = useState(true);
  const raysRef = useRef(null);
  const prevLen = useRef(bouquet.length);

  useEffect(() => {
    if (bouquet.length <= prevLen.current) {
      prevLen.current = bouquet.length;
      return;
    }
    const newStep = Math.min(bouquet.length, 9);

    const rays = raysRef.current;
    if (rays) {
      rays.classList.remove('bq-burst');
      void rays.offsetWidth;
      rays.classList.add('bq-burst');
      setTimeout(() => rays.classList.remove('bq-burst'), 1800);
    }

    if (showingRef.current === 'a') {
      setSrcB(BQ_IMAGES[newStep]);
      setVisA(false);
      showingRef.current = 'b';
    } else {
      setSrcA(BQ_IMAGES[newStep]);
      setVisA(true);
      showingRef.current = 'a';
    }
    prevLen.current = bouquet.length;
  }, [bouquet.length]);

  return (
    <div className="bq-stage">
      <div className="bq-rays-anchor" ref={raysRef}>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="bq-ray-arm">
            <div className="bq-ray-inner" />
          </div>
        ))}
      </div>
      <img className={`bq-img ${visA ? 'bq-vis' : 'bq-hid'}`} src={srcA} alt="" />
      <img className={`bq-img ${visA ? 'bq-hid' : 'bq-vis'}`} src={srcB} alt="" />
    </div>
  );
}
