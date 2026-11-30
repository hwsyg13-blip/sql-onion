// 사용: ROUNDS=58 node ../scan390.cjs — 회차 50문항을 넘기며 표 가로 넘침을 센다
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); let total = 0; const bad = [];
  for (const r of (process.env.ROUNDS || '').split(',').filter(Boolean)) {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    await p.goto(`http://localhost:4211/?cbt=round-${r}`, { waitUntil: 'networkidle' });
    for (let n = 1; n <= 50; n++) {
      const c = await p.evaluate(() => [...document.querySelectorAll('table')].filter(t => t.parentElement && t.scrollWidth > t.parentElement.clientWidth + 1).length
        + (document.documentElement.scrollWidth > 391 ? 1 : 0));
      if (c) { total += c; bad.push(`${r}-${n}`); }
      if (n < 50) await p.getByRole('button', { name: /다음/ }).last().click();
    }
    await p.close();
  }
  console.log(bad.length ? bad.join(' ') : 'none'); console.log('total', total); await b.close();
})();
