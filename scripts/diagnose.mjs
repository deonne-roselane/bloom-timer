import { chromium } from 'playwright';

const URL = process.env.URL || 'http://localhost:3000';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

const logs = [];
const errors = [];
page.on('console', (msg) => logs.push(`[${msg.type()}] ${msg.text()}`));
page.on('pageerror', (err) => errors.push(String(err)));

await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 });

const diag = await page.evaluate(() => {
  const startBtn = [...document.querySelectorAll('button')].find((b) =>
    b.textContent?.toLowerCase().includes('start') || b.textContent?.toLowerCase().includes('pause')
  );
  const video = document.querySelector('.peony-mount video');
  const peony = document.querySelector('.peony-mount');
  const root = document.getElementById('app-root');

  let clickWorked = false;
  if (startBtn) {
    const before = startBtn.textContent;
    startBtn.click();
    clickWorked = startBtn.textContent !== before;
  }

  return {
    hasAppRoot: !!root,
    buttonCount: document.querySelectorAll('button').length,
    startBtnText: startBtn?.textContent?.trim() ?? null,
    clickWorked,
    peonyHTML: peony?.innerHTML?.slice(0, 200) ?? null,
    peonyHeight: peony ? getComputedStyle(peony).height : null,
    videoSrc: video?.currentSrc || video?.getAttribute('src') || null,
    videoReady: video?.readyState ?? null,
    roundIndicator: !!document.querySelector('.round-indicator'),
    reactFiber: !!(startBtn && Object.keys(startBtn).some((k) => k.startsWith('__react'))),
  };
});

console.log('=== DIAGNOSE', URL, '===');
console.log(JSON.stringify(diag, null, 2));
if (errors.length) {
  console.log('=== PAGE ERRORS ===');
  errors.forEach((e) => console.log(e));
}
const hydration = logs.filter((l) => /hydrat|error|warn/i.test(l));
if (hydration.length) {
  console.log('=== CONSOLE (hydration/errors) ===');
  hydration.forEach((l) => console.log(l));
}

await browser.close();
