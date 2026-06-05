'use client';

import { useLayoutEffect, useState } from 'react';
import AppMobile from './AppMobile';

export default function BloomClientMobile() {
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div id="mobile-app-root" className="mobile-shell-loading" aria-busy="true">
        <main className="stage paused">
          <div className="timer-display">
            <span className="digit">2</span>
            <span className="digit">5</span>
            <span className="digit-sep">:</span>
            <span className="digit">0</span>
            <span className="digit">0</span>
          </div>
        </main>
      </div>
    );
  }

  return <AppMobile />;
}
