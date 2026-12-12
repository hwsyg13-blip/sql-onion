// 사용: node ../shotc2.cjs 58-21 61-1-5   (회차-번호, 1과목은 회차-1-번호도 가능) — vite preview 4211 필요
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const a of process.argv.slice(2)) {
    const parts = a.split('-').map(Number); const r = parts[0], n = parts[parts.length - 1];
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    await p.goto(`http://localhost:4211/?cbt=round-${r}`, { waitUntil: 'networkidle' });
    for (let i = 1; i < n; i++) { await p.getByRole('button', { name: /다음/ }).last().click(); }
    await p.waitForTimeout(400);
    const info = await p.evaluate(() => ({ docW: document.documentElement.scrollWidth,
      preOverflow: [...document.querySelectorAll('pre')].filter(e => e.scrollWidth > e.clientWidth + 1).length,
      t: (document.querySelector('main') || document.body).innerText.slice(0, 40) }));
    require('fs').mkdirSync('shots', { recursive: true });
    await p.screenshot({ path: `shots/c2-${r}-${n}.png`, fullPage: true });
    console.log(r, n, JSON.stringify(info)); await p.close();
  }
  await b.close();
})();
