'use client';

import { IconChevron } from './Icons';
import { KIND_LABEL } from '@/lib/bloom';

const MiniBouquetFlower = ({ color = '#e8a4a4' }) => (
  <svg className="bouquet-flower" viewBox="-20 -22 40 44">
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i * 60 * Math.PI) / 180;
      return (
        <ellipse
          key={i}
          cx={Math.cos(a) * 6}
          cy={Math.sin(a) * 6}
          rx={5}
          ry={7}
          transform={`rotate(${i * 60} ${Math.cos(a) * 6} ${Math.sin(a) * 6})`}
          fill={color}
          stroke="#c0432a"
          strokeWidth="1.2"
        />
      );
    })}
    <circle cx="0" cy="0" r="3.5" fill="#e6b85a" stroke="#2a2622" strokeWidth="1" />
  </svg>
);

const Jar = () => (
  <svg className="jar-svg" viewBox="0 0 110 70">
    <path
      d="M 18 18 Q 18 12 24 11 L 30 6 L 80 6 L 86 11 Q 92 12 92 18 L 92 60 Q 92 66 86 66 L 24 66 Q 18 66 18 60 Z"
      fill="rgba(180,210,225,.30)"
      stroke="#2a2622"
      strokeWidth="1.6"
    />
    <line x1="22" y1="38" x2="88" y2="38" stroke="#6b8262" strokeWidth="1" strokeDasharray="3 3" opacity=".6" />
  </svg>
);

export default function Drawer({
  open,
  onToggle,
  schedule,
  currentIndex,
  bouquet,
  focusMin,
  breakMin,
  roundsCompleted,
  onSaveBouquet,
  onNewBouquet,
}) {
  return (
    <aside
      className={`drawer ${open ? 'open' : ''}`}
      onClick={!open ? onToggle : undefined}
      role={!open ? 'button' : undefined}
      tabIndex={!open ? 0 : undefined}
      aria-label={!open ? 'Open drawer' : undefined}
    >
      <div className="drawer-tab">
        <span className="logo">Bloom</span>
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
        <>
          <div className="drawer-section summary-section">
            <div className="drawer-section-title">Today so far</div>
            <div className="summary-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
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
          <div className="drawer-section bouquet-section">
            <div className="drawer-section-title">Today&apos;s bouquet</div>
            <div className={`bouquet-jar ${bouquet.length > 0 ? 'has-flowers' : ''}`}>
              {bouquet.length > 0 ? (
                <div className="bouquet-flowers">
                  {bouquet.slice(0, 7).map((f, i) => {
                    const angle = (i - (Math.min(bouquet.length, 7) - 1) / 2) * 9;
                    const dy = Math.abs(i - (Math.min(bouquet.length, 7) - 1) / 2) * 3;
                    return (
                      <div key={i} style={{ transform: `rotate(${angle}deg) translateY(${dy}px)` }}>
                        <MiniBouquetFlower color={f.color} />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bouquet-empty">empty — start a session</div>
              )}
              <Jar />
            </div>
            <div className="bouquet-count">
              {bouquet.length} flower{bouquet.length === 1 ? '' : 's'} picked
            </div>
            <div className="drawer-actions">
              <button className="bouquet-action-btn" onClick={onSaveBouquet} disabled={bouquet.length === 0}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                  <polyline points="17 21 17 13 7 13 7 21" fill="none" stroke="var(--ink-inverse)" strokeWidth="2" />
                  <polyline points="7 3 7 8 15 8" fill="none" stroke="var(--ink-inverse)" strokeWidth="2" />
                </svg>
                Save bouquet
              </button>
              <button className="bouquet-action-btn secondary" onClick={onNewBouquet} disabled={bouquet.length === 0}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
                New bouquet
              </button>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
