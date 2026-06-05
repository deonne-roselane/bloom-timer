'use client';

import {
  IconChevron,
  IconSettings,
  IconSpeaker,
  IconSpeakerOff,
  IconSun,
  IconMoon,
} from '../Icons';
import DrawerBouquet from '../DrawerBouquet';

function blurAfterTap(handler) {
  return (e) => {
    handler();
    e.currentTarget.blur();
  };
}

export default function MobileBottomDrawer({
  open,
  onToggle,
  bouquet,
  focusMin,
  breakMin,
  settings,
  theme,
  muted,
  onThemeToggle,
  onMuteToggle,
  onSettingsOpen,
}) {
  return (
    <aside
      className={`mbd-drawer ${open ? 'open' : ''}`}
      onClick={!open ? onToggle : undefined}
      role={!open ? 'button' : undefined}
      tabIndex={!open ? 0 : undefined}
      aria-label={!open ? 'Open drawer' : undefined}
    >
      <div className="mbd-panel" aria-hidden={!open}>
        <div
          className="mbd-panel-head"
          role="button"
          tabIndex={0}
          aria-label="Close drawer"
          onClick={onToggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggle();
            }
          }}
        >
          <span className="mbd-logo">Bloom Timer</span>
          <span className="mbd-handle mbd-handle--open" aria-hidden="true">
            <IconChevron open={false} />
          </span>
        </div>

        <div className="mbd-scroll">
          <div className="mbd-section mbd-today">
            <div className="drawer-section-title">Today so far</div>
            <div className="mbd-summary-row">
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

          <div className="mbd-section mbd-bouquet">
            <div className="bouquet-count" aria-live="polite">
              {bouquet.length} focus bloom{bouquet.length === 1 ? '' : 's'}
            </div>
            <DrawerBouquet flowerCount={bouquet.length} />
          </div>
        </div>

        <div className="mbd-footer">
          <div className="mbd-footer-legend" aria-label="Session durations">
            <span className="mbd-leg-item">
              <span className="mbd-leg-swatch mbd-leg-swatch--focus" />
              {`focus ${settings.focus}m`}
            </span>
            <span className="mbd-leg-item">
              <span className="mbd-leg-swatch mbd-leg-swatch--short" />
              {`short break ${settings.shortBreak}m`}
            </span>
            <span className="mbd-leg-item">
              <span className="mbd-leg-swatch mbd-leg-swatch--long" />
              {`long break ${settings.longBreak}m`}
              <span className="mbd-leg-after">{` (after ${settings.roundsBeforeLong}×)`}</span>
            </span>
          </div>
          <div className="mbd-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={blurAfterTap(onThemeToggle)}
              aria-label="Toggle theme"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              <span className="btn-state">{theme === 'light' ? <IconSun /> : <IconMoon />}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={blurAfterTap(onMuteToggle)}
              aria-label="Toggle sound"
              title={muted ? 'Unmute' : 'Mute'}
            >
              <span className="btn-state">{muted ? <IconSpeakerOff /> : <IconSpeaker />}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={blurAfterTap(onSettingsOpen)}
              aria-label="Settings"
            >
              <IconSettings />
            </button>
          </div>
        </div>
      </div>

      <div className="mbd-collapsed" aria-hidden={open}>
        <div className="mbd-today-mini">
          <div className="mbd-today-row" title="focused today">
            <span className="tm-marker tm-focus" />
            <span className="tm-num">
              {focusMin}
              <span className="tm-unit">m</span>
            </span>
          </div>
          <div className="mbd-today-row" title="break today">
            <span className="tm-marker tm-break" />
            <span className="tm-num">
              {breakMin}
              <span className="tm-unit">m</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          className="mbd-handle mbd-handle--collapsed"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-label="Open drawer"
        >
          <IconChevron open={false} />
        </button>
      </div>
    </aside>
  );
}
