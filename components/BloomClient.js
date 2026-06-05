'use client';

import { useLayoutEffect, useState } from 'react';
import App from './App';
import AppMobile from './mobile/AppMobile';
import AppShell from './AppShell';

const MOBILE_MQ = '(max-width: 699px)';

export default function BloomClient() {
  const [ready, setReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const update = () => setIsMobile(mq.matches);
    update();
    setReady(true);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (!ready) return <AppShell />;
  return isMobile ? <AppMobile /> : <App />;
}
