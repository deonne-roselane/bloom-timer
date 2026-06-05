'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import BreakBouquet from '../BreakBouquet';
import SettingsModal from '../SettingsModal';
import MobileBottomDrawer from './MobileBottomDrawer';
import { IconPause, IconPlay, IconSkip } from '../Icons';
import {
  buildSchedule,
  DEFAULT_SETTINGS,
  formatTime,
  KIND_LABEL,
  sessionRoundCounter,
  loadSettings,
  loadTheme,
  saveSettings,
  sessionDuration,
} from '@/lib/bloom';
import { BQ_IMAGES } from '@/lib/bouquet';
import { bloomProgress, VIDEO_DURATION } from '@/lib/peonyMedia';
import { warmPeonyVideo } from '@/lib/warmPeonyVideo';
import PeonyBloom from '../PeonyBloom';
import PeonyErrorBoundary from '../PeonyErrorBoundary';

function TimerDigits({ secs }) {
  secs = Math.max(0, Math.ceil(secs));
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  return (
    <>
      <span className="digit">{mm[0]}</span>
      <span className="digit">{mm[1]}</span>
      <span className="digit-sep">:</span>
      <span className="digit">{ss[0]}</span>
      <span className="digit">{ss[1]}</span>
    </>
  );
}

let _SND = null;
function getSounds() {
  if (!_SND) {
    _SND = {
      start: new Audio('/sounds/start.wav'),
      focusEnd: new Audio('/sounds/focus-end.wav'),
      breakEnd: new Audio('/sounds/break-end.wav'),
    };
  }
  return _SND;
}

/** Mobile layout — bottom drawer (<700px); desktop uses App.js */
export default function AppMobile() {
  const [theme, setTheme] = useState('light');
  const [muted, setMuted] = useState(false);

  function playSound(key) {
    if (muted) return;
    const snd = getSounds()[key];
    if (!snd) return;
    snd.currentTime = 0;
    snd.play().catch(() => {});
  }

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [schedule, setSchedule] = useState(() =>
    buildSchedule(DEFAULT_SETTINGS.roundsBeforeLong)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = schedule[currentIndex] || schedule[0];
  const [running, setRunning] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [bouquet, setBouquet] = useState([]);
  const [focusElapsedSec, setFocusElapsedSec] = useState(0);
  const [breakElapsedSec, setBreakElapsedSec] = useState(0);
  const [roundsCompleted, setRoundsCompleted] = useState(0);
  const totalSec = sessionDuration(current.kind, settings);
  const [remaining, setRemaining] = useState(() =>
    sessionDuration('focus', DEFAULT_SETTINGS)
  );
  const [peonyUsesFallback, setPeonyUsesFallback] = useState(false);

  useEffect(() => {
    const saved = loadSettings();
    setSettings(saved);
    setSchedule(buildSchedule(saved.roundsBeforeLong));
    setTheme(loadTheme());
    setRemaining(sessionDuration('focus', saved));
    warmPeonyVideo();
    BQ_IMAGES.forEach((url) => {
      const img = new Image();
      img.src = url;
    });
  }, []);
  const peonyDisplayRef = useRef(null);
  const flowerAreaRef = useRef(null);
  const syncPeonyLayoutRef = useRef(() => {});
  const peonyLayoutRef = useRef({ band: 0, scale: 0, maxW: '' });
  /** Ray origin: fraction up from the peony element’s bottom edge (not the viewport). */
  const PEONY_BUD_UP_FROM_ELEMENT_BOTTOM = 0.46;
  const PEONY_LAYOUT_SCALE_DESKTOP = 1.45;
  const PEONY_LAYOUT_SCALE_MOBILE = 2.05;

  const syncRaysBehindBud = () => {
    const el = peonyDisplayRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.height < 8) return;
    const vpH = window.innerHeight;
    const budY = r.bottom - r.height * PEONY_BUD_UP_FROM_ELEMENT_BOTTOM;
    document.documentElement.style.setProperty('--rays-bottom', `${vpH - budY}px`);
  };

  useEffect(() => {
    if (current.kind !== 'focus') return;

    const area = flowerAreaRef.current;
    if (!area) return;

    let layoutRaf = 0;
    const syncPeonyLayout = () => {
      if (layoutRaf) return;
      layoutRaf = requestAnimationFrame(() => {
        layoutRaf = 0;
        runSyncPeonyLayout();
      });
    };

    const runSyncPeonyLayout = () => {
      const viewportBottom = window.innerHeight;
      const stage = area.closest('.stage');
      const label = stage?.querySelector('.session-label');
      const ceiling = label
        ? label.getBoundingClientRect().bottom + 12
        : area.getBoundingClientRect().top;
      const controlsPad = 140;
      const minBand = Math.round(viewportBottom * 0.56);
      const band = Math.round(
        Math.max(viewportBottom - ceiling - controlsPad, minBand)
      );
      let scale = PEONY_LAYOUT_SCALE_MOBILE;
      const headerFloor = (label?.getBoundingClientRect().bottom ?? ceiling) + 40;
      const budReach = band * PEONY_BUD_UP_FROM_ELEMENT_BOTTOM * scale;
      const maxBudReach = viewportBottom - headerFloor;
      if (budReach > maxBudReach) {
        const maxScale =
          maxBudReach / (band * PEONY_BUD_UP_FROM_ELEMENT_BOTTOM);
        scale = Math.max(1.2, maxScale);
      }
      scale = Math.round(scale * 1000) / 1000;

      const maxW = `${Math.min(window.innerWidth, 960)}px`;
      const prev = peonyLayoutRef.current;
      if (prev.band === band && prev.scale === scale && prev.maxW === maxW) {
        requestAnimationFrame(syncRaysBehindBud);
        return;
      }
      peonyLayoutRef.current = { band, scale, maxW };
      const root = document.getElementById('mobile-app-root');
      if (root) {
        root.style.setProperty('--peony-height', `${band}px`);
        root.style.setProperty('--peony-scale', String(scale));
        root.style.setProperty('--peony-max-width', maxW);
      }

      requestAnimationFrame(syncRaysBehindBud);
    };

    syncPeonyLayoutRef.current = runSyncPeonyLayout;
    runSyncPeonyLayout();
    const ro = new ResizeObserver(syncPeonyLayout);
    ro.observe(area);
    window.addEventListener('resize', syncPeonyLayout);
    const vv = window.visualViewport;
    vv?.addEventListener('resize', syncPeonyLayout);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncPeonyLayout);
      vv?.removeEventListener('resize', syncPeonyLayout);
    };
  }, [current.kind, drawerOpen, settingsOpen]);

  const handlePeonyLayout = useCallback(() => {
    syncPeonyLayoutRef.current();
  }, []);

  const handlePeonyReady = useCallback(() => {
    syncPeonyLayoutRef.current();
    requestAnimationFrame(syncRaysBehindBud);
  }, []);

  useLayoutEffect(() => {
    if (current.kind === 'focus' && running) {
      requestAnimationFrame(syncRaysBehindBud);
    }
  }, [running, current.kind]);

  useEffect(() => {
    if (current.kind !== 'focus') return;
    const progress = bloomProgress(remaining, totalSec);
    if (peonyUsesFallback) {
      const bloomScale = 0.88 + progress * 0.12;
      document.documentElement.style.setProperty(
        '--peony-bloom-scale',
        String(bloomScale)
      );
      requestAnimationFrame(syncRaysBehindBud);
      return;
    }
    const el = peonyDisplayRef.current;
    const video = el?.querySelector?.('video') ?? (el?.tagName === 'VIDEO' ? el : null);
    if (!video) return;
    if (!running && remaining >= totalSec) {
      video.currentTime = 0;
      return;
    }
    const target = Math.min(progress * VIDEO_DURATION, VIDEO_DURATION);
    if (Math.abs(video.currentTime - target) > 0.04) {
      video.currentTime = target;
    }
    requestAnimationFrame(syncRaysBehindBud);
  }, [remaining, running, current.kind, totalSec, peonyUsesFallback]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bloom.theme', theme);
  }, [theme]);

  useEffect(() => {
    setRemaining(sessionDuration(current.kind, settings));
  }, [currentIndex, settings]);

  useEffect(() => {
    setSchedule(buildSchedule(settings.roundsBeforeLong));
  }, [settings.roundsBeforeLong]);

  useEffect(() => {
    if (running) playSound('start');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  useEffect(() => {
    if (!running) return;
    const start = Date.now();
    const initial = remaining;
    const kindAtStart = current.kind;
    let lastT = start;
    const iv = setInterval(() => {
      const now = Date.now();
      const dSec = (now - lastT) / 1000;
      lastT = now;
      if (kindAtStart === 'focus') setFocusElapsedSec((s) => s + dSec);
      else setBreakElapsedSec((s) => s + dSec);
      const next = initial - (now - start) / 1000;
      if (next <= 0) {
        clearInterval(iv);
        setRemaining(0);
        setRunning(false);
        playSound(kindAtStart === 'focus' ? 'focusEnd' : 'breakEnd');
        if (kindAtStart === 'focus') {
          const palette = ['#e8a4a4', '#f0c986', '#c8a8d8', '#a8c8e0', '#b8d4a8', '#e8b894'];
          setBouquet((b) => [...b, { color: palette[Math.floor(Math.random() * palette.length)] }]);
          setRoundsCompleted((r) => r + 1);
        }
        if (kindAtStart === 'long') {
          setSchedule((prev) => [...prev, ...buildSchedule(settings.roundsBeforeLong, 1)]);
          setTimeout(() => setCurrentIndex((i) => i + 1), 800);
        } else {
          setTimeout(() => setCurrentIndex((i) => Math.min(i + 1, schedule.length - 1)), 800);
        }
      } else setRemaining(next);
    }, 200);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  useEffect(() => {
    document.title = `${formatTime(remaining)} · ${KIND_LABEL[current.kind]} — Bloom Timer`;
  }, [remaining, current.kind]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || settingsOpen) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setRunning((r) => !r);
      } else if (e.key === 's' || e.key === 'S') {
        setRunning(false);
        setCurrentIndex((i) => Math.min(i + 1, schedule.length - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [settingsOpen, schedule.length]);

  const stageClass = [
    'stage',
    current.kind !== 'focus' ? 'break' : '',
    !running ? 'paused' : '',
    drawerOpen ? 'mbd-open' : '',
  ].join(' ');
  const roundCounter = sessionRoundCounter(schedule, currentIndex, settings.roundsBeforeLong);

  return (
    <div id="mobile-app-root" className={drawerOpen ? 'mbd-drawer-open' : ''}>
      <main className={stageClass}>
        <div className="timer-display">
          <TimerDigits secs={remaining} />
        </div>
        <div className={`session-label ${current.kind} ${current.kind !== 'focus' ? 'break' : ''} ${!running ? 'paused' : ''}`}>
          <span className="indicator" />
          <span>
            {KIND_LABEL[current.kind]}
            {roundCounter ? ` (${roundCounter.current} of ${roundCounter.total})` : ''}
          </span>
          {!running && <span style={{ marginLeft: 8, opacity: 0.6 }}>· paused</span>}
        </div>

        <div className="flower-area" ref={flowerAreaRef}>
          <div className="flower-stage">
          {current.kind !== 'focus' && <BreakBouquet bouquet={bouquet} />}
          </div>
        </div>

        {running && current.kind === 'focus' && (
          <div className="rays-anchor" aria-hidden="true">
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
            <div className="ray-arm">
              <div className="ray-inner" />
            </div>
          </div>
        )}

        {current.kind === 'focus' && (
          <PeonyErrorBoundary onFallback={setPeonyUsesFallback}>
            <PeonyBloom
              key="focus-peony"
              displayRef={peonyDisplayRef}
              onFallback={setPeonyUsesFallback}
              onReady={handlePeonyReady}
              onLayout={handlePeonyLayout}
            />
          </PeonyErrorBoundary>
        )}

      </main>

      <div className="mbd-bottom-bar">
        <div className="bottom-controls">
          <button
            type="button"
            className={`pill-btn pill-btn--start ${running ? 'running' : 'primary paused'}`}
            onClick={() => setRunning((r) => !r)}
          >
            {running ? <IconPause /> : <IconPlay />}
            <span>{running ? 'pause' : 'start'}</span>
            <span className="kbd-hint">space</span>
          </button>
          <button
            type="button"
            className="pill-btn pill-btn--skip"
            aria-label="Skip"
            onClick={() => {
              setRunning(false);
              setCurrentIndex((i) => Math.min(i + 1, schedule.length - 1));
            }}
          >
            <IconSkip />
          </button>
        </div>
      </div>

      <MobileBottomDrawer
        open={drawerOpen}
        onToggle={() => setDrawerOpen((o) => !o)}
        bouquet={bouquet}
        focusMin={Math.floor(focusElapsedSec / 60)}
        breakMin={Math.floor(breakElapsedSec / 60)}
        settings={settings}
        theme={theme}
        muted={muted}
        onThemeToggle={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onMuteToggle={() => setMuted((m) => !m)}
        onSettingsOpen={() => setSettingsOpen(true)}
      />

      {settingsOpen && (
        <SettingsModal
          settings={settings}
          onClose={() => setSettingsOpen(false)}
          onSave={(s) => {
            setSettings(s);
            saveSettings(s);
            setSettingsOpen(false);
          }}
        />
      )}
    </div>
  );
}
