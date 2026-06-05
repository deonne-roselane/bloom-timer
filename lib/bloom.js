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

/** Sessions per pomodoro cycle: N×(focus+short), focus, long. */
export function roundCycleSize(roundsBeforeLong) {
  return roundsBeforeLong * 2 + 2;
}

/** Within-round counter for focus / short break; null for long break or pre-long focus. */
export function sessionRoundCounter(schedule, currentIndex, roundsBeforeLong) {
  const current = schedule[currentIndex];
  if (!current || current.kind === 'long') return null;

  const roundSize = roundCycleSize(roundsBeforeLong);
  const roundStart = Math.floor(currentIndex / roundSize) * roundSize;

  let focusNum = 0;
  for (let i = roundStart; i <= currentIndex; i++) {
    if (schedule[i]?.kind === 'focus') focusNum++;
  }

  if (focusNum > roundsBeforeLong) return null;
  return { current: focusNum, total: roundsBeforeLong };
}

export function sessionDuration(kind, s) {
  return (kind === 'focus' ? s.focus : kind === 'short' ? s.shortBreak : s.longBreak) * 60;
}
