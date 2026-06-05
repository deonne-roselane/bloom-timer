'use client';

import { useLayoutEffect, useState } from 'react';
import App from './App';
import AppShell from './AppShell';

/**
 * SSR/hydrate the static AppShell only. Mount the real App client-side before paint
 * so timer logic never depends on hydration (matches _reference.html createRoot flow).
 */
export default function BloomClient() {
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return <AppShell />;
  return <App />;
}
