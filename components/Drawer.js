'use client';

import { useEffect } from 'react';
import { IconChevron } from './Icons';
import { BQ_IMAGES } from '@/lib/bouquet';
import { KIND_LABEL } from '@/lib/bloom';
import DrawerBouquet from './DrawerBouquet';

export default function Drawer({
  open,
  onToggle,
  schedule,
  currentIndex,
  bouquet,
  focusMin,
  breakMin,
  roundsCompleted,
}) {
  useEffect(() => {
    if (!open) return;
    BQ_IMAGES.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, [open]);

  return (
    <aside
      className={`drawer ${open ? 'open' : ''}`}
      onClick={!open ? onToggle : undefined}
      role={!open ? 'button' : undefined}
      tabIndex={!open ? 0 : undefined}
      aria-label={!open ? 'Open drawer' : undefined}
    >
      <div className="drawer-tab">
        <span className="logo">Bloom Timer</span>
        <button
          className="drawer-handle"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-label={open ? 'Close drawer' : 'Open drawer'}
        >
          <IconChevron open={open} />
        </button>
      </div>

      <div className="today-mini">
        <div className="today-mini-row" title="focused today">
          <span className="tm-marker tm-focus" />
          <span className="tm-num">
            {focusMin}
            <span className="tm-unit">m</span>
          </span>
        </div>
        <div className="today-mini-row" title="break today">
          <span className="tm-marker tm-break" />
          <span className="tm-num">
            {breakMin}
            <span className="tm-unit">m</span>
          </span>
        </div>
      </div>

      <div className="drawer-spacer" />

      <div className="round-indicator">
        {(() => {
          const roundSize = (schedule.findIndex((s) => s.kind === 'long') + 1) || 8;
          const roundStart = Math.floor(currentIndex / roundSize) * roundSize;
          return schedule.slice(roundStart, Math.min(roundStart + roundSize, schedule.length)).map((s, i) => {
            const abs = roundStart + i;
            const state = abs < currentIndex ? 'done' : abs === currentIndex ? 'current' : 'todo';
            const style = {};
            if (s.kind === 'focus') Object.assign(style, { width: 8, height: 8, borderRadius: '50%' });
            if (s.kind === 'short') Object.assign(style, { width: 8, height: 4, borderRadius: 4 });
            if (s.kind === 'long') Object.assign(style, { width: 16, height: 4, borderRadius: 4 });
            const color = s.kind === 'focus' ? 'var(--accent)' : 'var(--sage)';
            style.border = `1.5px solid ${color}`;
            if (state === 'done') style.background = color;
            if (state === 'current') {
              style.background = color;
              style.boxShadow = `0 0 0 3px ${s.kind === 'focus' ? 'rgba(201,123,110,.22)' : 'rgba(78,122,94,.22)'}`;
            }
            return <div key={i} style={style} title={KIND_LABEL[s.kind]} />;
          });
        })()}
      </div>

      {open && (
        <div className="drawer-body">
          <div className="drawer-panel">
            <div className="drawer-panel-summary">
              <div className="drawer-section-title">Today so far</div>
              <div className="summary-stack">
                <div className="summary-stat">
                  <div className="stat-num">
                    {focusMin}
                    <span className="stat-unit">m</span>
                  </div>
                  <div className="stat-label">focused</div>
                </div>
                <div className="summary-stat">
                  <div className="stat-num">
                    {breakMin}
                    <span className="stat-unit">m</span>
                  </div>
                  <div className="stat-label">on break</div>
                </div>
              </div>
            </div>
            <div className="drawer-panel-bouquet">
              <div className="bouquet-count" aria-live="polite">
                {bouquet.length} focus bloom{bouquet.length === 1 ? '' : 's'}
              </div>
              <DrawerBouquet flowerCount={bouquet.length} />
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
