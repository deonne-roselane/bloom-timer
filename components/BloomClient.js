'use client';

import { useLayoutEffect, useState } from 'react';
import App from './App';
import AppMobile from './mobile/AppMobile';
import AppShell from './AppShell';
import { bindMobileLayoutQuery, matchesMobileLayout } from '@/lib/layoutMode';

export default function BloomClient() {
  const [ready, setReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useLayoutEffect(() => {
    const update = () => setIsMobile(matchesMobileLayout());
    const unbind = bindMobileLayoutQuery(update);
    setReady(true);

    const vv = window.visualViewport;
    vv?.addEventListener('resize', update);
    window.addEventListener('resize', update);

    return () => {
      unbind();
      vv?.removeEventListener('resize', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  if (!ready) return <AppShell />;
  return isMobile ? <AppMobile /> : <App />;
}
