'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  getSystemTheme,
  loadThemePreference,
  resolveTheme,
  saveThemePreference,
} from './bloom';

function readResolvedTheme() {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

export function useBloomTheme() {
  const [preference, setPreference] = useState('system');
  const [theme, setTheme] = useState(readResolvedTheme);

  useEffect(() => {
    const pref = loadThemePreference();
    setPreference(pref);
    setTheme(resolveTheme(pref));
  }, []);

  useEffect(() => {
    const resolved = resolveTheme(preference);
    setTheme(resolved);
    document.documentElement.setAttribute('data-theme', resolved);
    saveThemePreference(preference);
  }, [preference]);

  useEffect(() => {
    if (preference !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setTheme(getSystemTheme());
    update();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, [preference]);

  const toggleTheme = useCallback(() => {
    setPreference((pref) => (resolveTheme(pref) === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme };
}
