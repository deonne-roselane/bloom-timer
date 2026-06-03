export const DEFAULT_SETTINGS = { focus: 25, shortBreak: 5, longBreak: 15, roundsBeforeLong: 3 };

export function loadSettings() {
  try {
    const r = localStorage.getItem('bloom.settings');
    if (r) return { ...DEFAULT_SETTINGS, ...JSON.parse(r) };
  } catch (e) {}
  return DEFAULT_SETTINGS;
}

export function saveSettings(s) {
  try {
    localStorage.setItem('bloom.settings', JSON.stringify(s));
  } catch (e) {}
}

export function loadTheme() {
  return localStorage.getItem('bloom.theme') || 'light';
}

export function buildSchedule(roundsBeforeLong, totalCycles = 2) {
  const out = [];
  for (let c = 0; c < totalCycles; c++) {
    for (let i = 0; i < roundsBeforeLong; i++) {
      out.push({ kind: 'focus' });
      out.push({ kind: 'short' });
    }
    out.push({ kind: 'focus' });
    out.push({ kind: 'long' });
  }
  return out;
}

export function formatTime(secs) {
  secs = Math.max(0, Math.ceil(secs));
  return `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
}

export const KIND_LABEL = { focus: 'Focus', short: 'Short Break', long: 'Long Break' };

export function sessionDuration(kind, s) {
  return (kind === 'focus' ? s.focus : kind === 'short' ? s.shortBreak : s.longBreak) * 60;
}
