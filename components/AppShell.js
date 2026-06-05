/**
 * Static first paint — SSR/hydration target only. Replaced by <App /> before paint
 * via BloomClient (same visuals, no event handlers).
 */
export default function AppShell() {
  return (
    <div id="app-root">
      <aside className="drawer" role="button" tabIndex={0} aria-label="Open drawer">
        <div className="drawer-tab">
          <span className="logo">Bloom Timer</span>
          <button type="button" className="drawer-handle" aria-label="Open drawer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ transform: 'none', transition: 'transform .25s' }}>
              <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div className="today-mini">
          <div className="today-mini-row" title="focused today">
            <span className="tm-marker tm-focus" />
            <span className="tm-num">
              0<span className="tm-unit">m</span>
            </span>
          </div>
          <div className="today-mini-row" title="break today">
            <span className="tm-marker tm-break" />
            <span className="tm-num">
              0<span className="tm-unit">m</span>
            </span>
          </div>
        </div>
        <div className="drawer-spacer" />
      </aside>

      <main className="stage  paused">
        <div className="timer-display">
          <span className="digit">2</span>
          <span className="digit">5</span>
          <span className="digit-sep">:</span>
          <span className="digit">0</span>
          <span className="digit">0</span>
        </div>
        <div className="session-label focus  paused">
          <span className="indicator" />
          <span>Focus</span>
          <span style={{ marginLeft: 8, opacity: 0.6 }}>· paused</span>
        </div>
        <div className="flower-area">
          <div className="flower-stage" />
        </div>
        <div className="peony-mount" />
        <div className="bottom-controls">
          <button type="button" className="pill-btn primary paused">
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M7 5 L19 12 L7 19 Z" fill="currentColor" />
            </svg>
            <span>start</span>
            <span className="kbd-hint">space</span>
          </button>
          <button type="button" className="pill-btn">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M6 5 L15 12 L6 19 Z" fill="currentColor" />
              <rect x="16" y="5" width="2.5" height="14" rx="1" fill="currentColor" />
            </svg>
            <span>skip</span>
            <span className="kbd-hint">s</span>
          </button>
        </div>
      </main>

      <div className="top-right-btns">
        <button type="button" className="icon-btn" aria-label="Toggle theme" title="Switch to dark mode">
          <span className="btn-state">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 2V4M12 20V22M2 12H4M20 12H22M4.9 4.9L6.3 6.3M17.7 17.7L19.1 19.1M4.9 19.1L6.3 17.7M17.7 6.3L19.1 4.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </button>
        <button type="button" className="icon-btn" aria-label="Toggle sound" title="Mute">
          <span className="btn-state">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          </span>
        </button>
      </div>

      <div className="bottom-right">
        <div>
          <div className="durations">
            <span className="swatch-wrap">
              <span className="swatch" />
            </span>
            <span className="lbl">focus</span>
            <span className="dur">25m</span>
            <span className="swatch-wrap">
              <span className="swatch short" />
            </span>
            <span className="lbl">short</span>
            <span className="dur">5m</span>
            <span className="swatch-wrap">
              <span className="swatch long" />
            </span>
            <span className="lbl">long</span>
            <span className="dur">15m</span>
          </div>
          <div className="durations-foot">long break after 3 rounds</div>
        </div>
        <button type="button" className="icon-btn" aria-label="Settings">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="8" cy="6" r="2.2" fill="var(--bg)" stroke="currentColor" strokeWidth="1.6" />
            <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="16" cy="12" r="2.2" fill="var(--bg)" stroke="currentColor" strokeWidth="1.6" />
            <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="10" cy="18" r="2.2" fill="var(--bg)" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
