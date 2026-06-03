'use client';

import { useState } from 'react';
import { DEFAULT_SETTINGS } from '@/lib/bloom';
import { IconClose, IconReset } from './Icons';

function Stepper({ value, onChange, min = 1, max = 99 }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const startEdit = () => {
    setDraft(String(value));
    setEditing(true);
  };
  const commit = () => {
    const n = parseInt(draft, 10);
    if (!isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
    setEditing(false);
  };
  return (
    <div className="stepper">
      <button className="step-btn" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>
        −
      </button>
      {editing ? (
        <input
          className="step-input"
          type="number"
          value={draft}
          min={min}
          max={max}
          onChange={(e) => setDraft(e.target.value)}
          onFocus={(e) => e.target.select()}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') setEditing(false);
          }}
          autoFocus
        />
      ) : (
        <span className="step-val" onClick={startEdit} title="Click to type a number">
          {value}
        </span>
      )}
      <button className="step-btn" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>
        +
      </button>
    </div>
  );
}

function SettingRow({ name, value, onChange, min, max, unit }) {
  return (
    <div className="setting-row">
      <div className="setting-label">
        <div className="name">{name}</div>
      </div>
      <div className="setting-control">
        <Stepper value={value} onChange={onChange} min={min} max={max} />
      </div>
      <span className="step-unit">{unit}</span>
    </div>
  );
}

export default function SettingsModal({ settings, onClose, onSave }) {
  const [draft, setDraft] = useState(settings);
  const update = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>Set your rhythm</h2>
          </div>
          <button className="btn-text" onClick={onClose} style={{ padding: 8 }}>
            <IconClose />
          </button>
        </div>
        <div className="setting-group">
          <div className="setting-group-label">
            <span className="group-marker">
              <span className="gm-dot" />
              <span className="gm-dash-s" />
            </span>
            one round
          </div>
          <SettingRow name="Focus session" value={draft.focus} onChange={(v) => update('focus', v)} min={1} max={90} unit="min" />
          <SettingRow name="Short break" value={draft.shortBreak} onChange={(v) => update('shortBreak', v)} min={1} max={30} unit="min" />
        </div>
        <div className="setting-group">
          <div className="setting-group-label">
            <span className="group-marker">
              <span className="gm-dash-l" />
            </span>
            long break
          </div>
          <SettingRow name="Long break" value={draft.longBreak} onChange={(v) => update('longBreak', v)} min={1} max={60} unit="min" />
          <SettingRow
            name="Long break after"
            value={draft.roundsBeforeLong}
            onChange={(v) => update('roundsBeforeLong', v)}
            min={2}
            max={8}
            unit="rounds"
          />
        </div>
        <div className="modal-actions">
          <button className="btn-text reset-btn" onClick={() => setDraft(DEFAULT_SETTINGS)}>
            <IconReset />
            <span>reset</span>
          </button>
          <button className="btn-primary" onClick={() => onSave(draft)}>
            save
          </button>
        </div>
      </div>
    </div>
  );
}
