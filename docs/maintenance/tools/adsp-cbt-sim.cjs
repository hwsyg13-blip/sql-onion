// ADsP CBT 응시 시뮬레이션: 정해진 답안 패턴으로 50문항을 실제로 클릭해 풀고 제출한 뒤,
// 화면의 점수·합격/과락 문구가 채점 규칙(문항당 2점, 60점 이상 + 과목별 40% 이상)과 맞는지 확인한다.
// 사용: node adsp-cbt-sim.cjs <baseURL> <questions.json> <round> [mobile]
const { chromium, devices } = require('playwright');
const [B, QF, RN, MOB] = process.argv.slice(2);
const rounds = require(require('path').resolve(QF));
const R = (rounds.rounds || rounds).find(r => String(r.round) === String(RN));
const qs = R.questions;
const PASS = { '1과목': 4, '2과목': 4, '3과목': 12 };
// 시나리오: 과목별로 몇 문항 맞힐지
const SC = [
  { name: '전부 정답', k: { '1과목': 10, '2과목': 10, '3과목': 30 } },
  { name: '1과목 3개(과락)', k: { '1과목': 3, '2과목': 10, '3과목': 30 } },
  { name: '3과목 12개 경계(합격)', k: { '1과목': 10, '2과목': 10, '3과목': 12 } },
  { name: '3과목 11개(과락)', k: { '1과목': 10, '2과목': 10, '3과목': 11 } },
  { name: '과락 없이 58점', k: { '1과목': 5, '2과목': 5, '3과목': 19 } },
];
(async () => {
  const b = await chromium.launch(); const errs = []; let bad = 0;
  for (const sc of SC) {
    const ctx = await b.newContext(MOB ? { ...devices['iPhone 13'] } : { viewport: { width: 1400, height: 1000 } });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto(`${B}/adsp/exams/round-${RN}`, { waitUntil: 'networkidle' });
    const used = { '1과목': 0, '2과목': 0, '3과목': 0 }; let correct = 0; const subjOk = { '1과목': 0, '2과목': 0, '3과목': 0 };
    for (let i = 0; i < qs.length; i++) {
      const q = qs[i]; const right = used[q.subject] < sc.k[q.subject]; used[q.subject]++;
      const pick = right ? q.correctIndex : (q.correctIndex + 1) % 4;
      if (right) { correct++; subjOk[q.subject]++; }
      await p.locator('.question-card [role="radio"]').nth(pick).click();
      if (i < qs.length - 1) await p.getByRole('button', { name: /^다음/ }).last().click();
    }
    await p.getByRole('button', { name: /제출/ }).first().click();
    await p.getByRole('button', { name: /^제출하기$/ }).last().click();
    await p.waitForTimeout(500);
    const score = correct * 2, fail = Object.keys(PASS).some(s => subjOk[s] < PASS[s]), pass = score >= 60 && !fail;
    const want = pass ? '합격 기준을 넘었어요' : fail ? '괜찮아요, 지금부터 채우면 돼요' : '거의 다 왔어요';
    const scoreRe = new RegExp(`(^|\\n)${score}(\\n|$)`);
    // 1) 제출 직후 채점 창 (SQLD와 같은 흐름)
    const pop = await p.getByRole('dialog', { name: '채점 결과' }).innerText().catch(() => '');
    const okPop = pop.includes(want) && scoreRe.test(pop);
    // 2) "해설 보기" → 결과 화면
    await p.getByRole('button', { name: /해설 보기/ }).last().click(); await p.waitForTimeout(400);
    const body = await p.locator('body').innerText();
    const okMsg = body.includes(want), okScore = scoreRe.test(body);
    if (!okPop || !okMsg || !okScore) bad++;
    console.log(`${okPop && okMsg && okScore ? 'OK ' : 'BAD'} ${sc.name}: 기대 ${score}점·${want} | 채점 창 ${okPop ? '일치' : '불일치'} · 결과 문구 ${okMsg ? '일치' : '불일치'} · 점수 ${okScore ? '일치' : '불일치'}`);
    await ctx.close();
  }
  console.log('pageerrors', errs.length, errs.slice(0, 3)); await b.close(); process.exit(bad ? 1 : 0);
})();
