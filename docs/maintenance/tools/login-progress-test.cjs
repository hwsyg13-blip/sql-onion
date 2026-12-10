// 로그인 전 공부 기록이 로그인·새로고침·로그아웃 뒤에도 남는지 확인
const { chromium, devices } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:4173';
const mobile = process.argv[3] === 'mobile';
const KEY = 'sqlo_progress_v1';
let loggedIn = false;
const USER = { id: 'kakao:1', name: '테스트', email: '', avatarUrl: '', proUntil: null };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext(mobile ? { ...devices['iPhone 13'] } : { viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await ctx.route('**/api/auth/**', async (r) => {
    const u = new URL(r.request().url());
    if (u.pathname === '/api/auth/me') return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ enabled: true, user: loggedIn ? USER : null }) });
    if (u.pathname === '/api/auth/kakao/start') { loggedIn = true; return r.fulfill({ status: 302, headers: { Location: BASE + '/my' } }); }
    if (u.pathname === '/api/auth/kakao/callback') { loggedIn = true; return r.fulfill({ status: 302, headers: { Location: BASE + '/my' } }); }
    if (u.pathname === '/api/auth/logout') { loggedIn = false; return r.fulfill({ status: 204 }); }
    return r.fulfill({ status: 404 });
  });
  const clickOpt = async () => { const done = await p.evaluate(() => { const els = Array.from(document.querySelectorAll('main *, .question-card *, button, [role="radio"]')).filter(e => /^1\s/.test((e.innerText||'').trim()) && getComputedStyle(e).cursor === 'pointer' && e.offsetParent); if (!els.length) return false; els[0].click(); return true; }); if (done) return true; const h = await p.$$('button, [role="radio"]'); for (const e of h) { const t = (await e.innerText()).trim(); if (/^[1-4]\s/.test(t) && await e.isVisible()) { await e.click(); return true; } } return false; };
  const ls = () => p.evaluate(k => localStorage.getItem(k), KEY);
  const summary = (raw) => { const j = JSON.parse(raw || '{}'); return { quizAttempts: Object.keys(j.quizAttempts || {}).length, exams: Object.keys(j.examSessions || {}).length, theory: Object.keys(j.theoryViewed || {}).length, visits: (j.visits || j.visitDays || []).length, keys: Object.keys(j) }; };
  const homeStats = async () => { await p.evaluate(() => { try { sessionStorage.removeItem('sqlo_route'); sessionStorage.removeItem('sqlo_params'); } catch {} }); await p.goto(BASE + '/'); await p.waitForTimeout(2000); const t = (await p.locator('body').innerText()).replace(/\s+/g, ' '); const i = t.indexOf('푼 문항'); return i < 0 ? '(푼 문항 없음) ' + t.slice(0, 200) : t.slice(Math.max(0, i - 40), i + 60); };

  // 1) 로그인 전: 이론 보기 + 무한 퀴즈 3문항 + CBT 한 회차 제출
  await p.goto(BASE + '/learn'); await p.waitForTimeout(800);
  const ch = p.locator('a[href^="/learn/"], [role="link"]').first();
  if (await ch.count()) { await ch.click(); await p.waitForTimeout(800); }
  await p.goto(BASE + '/quiz'); await p.waitForTimeout(1000);
  for (let i = 0; i < 3; i++) {
    if (!(await clickOpt())) break; await p.waitForTimeout(200);
    const chk = p.getByRole('button', { name: /^(확인|정답 확인|채점|제출)/ }).first();
    if (await chk.count()) { await chk.click(); await p.waitForTimeout(300); }
    const nx = p.getByRole('button', { name: /다음/ }).first();
    if (await nx.count()) { await nx.click(); await p.waitForTimeout(400); }
  }
  await p.goto(BASE + '/exams/round-57'); await p.waitForTimeout(1500);
  for (let i = 0; i < 60; i++) {
    await clickOpt();
    const nx = p.getByRole('button', { name: /^다음/ });
    if (await nx.count() && await nx.first().isEnabled()) { await nx.first().click(); await p.waitForTimeout(80); } else break;
  }
  const sub = p.getByRole('button', { name: /제출/ }).first();
  if (await sub.count()) { await sub.click(); await p.waitForTimeout(400); const ok = p.getByRole('button', { name: /^제출하기$/ }).last(); if (await ok.count()) await ok.click(); await p.waitForTimeout(1200); }
  const before = await ls(); console.error('STEP1', JSON.stringify(summary(before))); const homeBefore = await homeStats();

  // 2) 카카오 로그인 (마이페이지 버튼 → start → callback → /my 로 전체 페이지 이동)
  await p.goto(BASE + '/my'); await p.waitForTimeout(1000);
  await p.getByRole('button', { name: /카카오로 시작하기/ }).click();
  await p.waitForURL(/\/my/); await p.waitForTimeout(1500);
  const loginShown = (await p.locator('body').innerText()).includes('로그아웃');
  const afterLogin = await ls(); const homeAfterLogin = await homeStats();
  await p.reload(); await p.waitForTimeout(1200); const afterReload = await ls();

  // 3) 로그인 상태에서 1문항 더 풀기 → 기록이 이어서 쌓이는지
  await p.goto(BASE + '/quiz'); await p.waitForTimeout(1000);
  let clicked = false; for (let k = 0; k < 10 && !clicked; k++) { clicked = await clickOpt(); if (!clicked) await p.waitForTimeout(500); }
  console.error('STEP3 clicked', clicked, (await p.locator('body').innerText()).slice(0, 200).replace(/\s+/g, ' ')); await p.waitForTimeout(200);
  const chk2 = p.getByRole('button', { name: /^정답 확인/ }).first(); if (await chk2.count() && await chk2.isEnabled()) await chk2.click();
  await p.waitForTimeout(500); const afterMore = await ls();

  // 4) 로그아웃
  await p.goto(BASE + '/my'); await p.waitForTimeout(1500);
  console.error('STEP4 loggedIn', loggedIn, 'loginShown', loginShown, (await p.locator('body').innerText()).slice(0, 400).replace(/\s+/g, ' '));
  await p.getByRole('button', { name: /^로그아웃$/ }).first().click(); await p.waitForTimeout(400);
  await p.getByRole('button', { name: /로그아웃/ }).last().click(); await p.waitForTimeout(1200);
  const afterLogout = await ls(); const homeAfterLogout = await homeStats();

  const out = {
    mobile, loginShown, loggedInAfter: loggedIn,
    before: summary(before), afterLogin: summary(afterLogin), afterReload: summary(afterReload), afterMore: summary(afterMore), afterLogout: summary(afterLogout),
    identical_login: before === afterLogin, identical_reload: before === afterReload || summary(before).quizAttempts === summary(afterReload).quizAttempts,
    grewWhileLoggedIn: summary(afterMore).quizAttempts > summary(afterLogin).quizAttempts,
    keptAfterLogout: summary(afterLogout).quizAttempts === summary(afterMore).quizAttempts,
    homeBefore, homeAfterLogin, homeAfterLogout, pageErrors: errs,
  };
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
