'use client';

import { useLayoutEffect, useState } from 'react';
import App from './App';
import AppShell from './AppShell';

/** SSR/hydrate AppShell only; swap to App before paint. */
export default function BloomClient() {
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return <AppShell />;
  return <App />;
}
