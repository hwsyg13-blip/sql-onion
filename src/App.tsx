// @ts-nocheck
import React from 'react';
import { OnionMark, Ic } from './components/Atoms';
import { TopNav, MobileNav } from './components/TopNav';
import { Footer } from './components/Footer';
import { AdSidebar, setAdFree } from './components/AdSlot';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomeScreen } from './screens/HomeScreen';
import { PricingScreen, ReviewLoginScreen, SubscribeFlow, Paywall, PremiumNotice, AFTER_LOGIN_KEY, sqloUsage, Sheet } from './screens/PricingScreen';
import { ToastHost, toast, takeToastAfterReload } from './components/Toast';
import { Btn } from './components/Atoms';
import { PlanScreen } from './screens/PlanScreen';
import { TheoryListScreen, TheoryDetailScreen, findChapter } from './screens/TheoryScreens';
import { isPremiumRound, SAMPLE_ROUND } from './lib/gating';
import { MockLanding, EndlessScreen } from './screens/MockScreens';
import { ExamListScreen, CBTExam, CBTResult } from './screens/CBTScreens';
import { CheatSheetScreen } from './screens/CheatSheetScreen';
import { MyPageScreen } from './screens/MyPageScreen';
// ADsP 화면은 들어올 때만 받는다 (SQLD 첫 화면 번들을 키우지 않게)
const Adsp: any = {
  Home: React.lazy(() => import('./screens/AdspScreens').then(m => ({ default: m.AdspHome }))),
  Plan: React.lazy(() => import('./screens/AdspScreens').then(m => ({ default: m.AdspPlan }))),
  LearnList: React.lazy(() => import('./screens/AdspScreens').then(m => ({ default: m.AdspLearnList }))),
  LearnDetail: React.lazy(() => import('./screens/AdspScreens').then(m => ({ default: m.AdspLearnDetail }))),
  Exams: React.lazy(() => import('./screens/AdspScreens').then(m => ({ default: m.AdspExamList }))),
  CBT: React.lazy(() => import('./screens/AdspScreens').then(m => ({ default: m.AdspCBT }))),
  Quiz: React.lazy(() => import('./screens/AdspScreens').then(m => ({ default: m.AdspQuiz }))),
};
const isAdspRoute = (r: string) => typeof r === 'string' && r.startsWith('adsp');
import { useSession, signOut } from './lib/auth';
import { recordVisit } from './lib/progress';
import { trackPageView } from './lib/analytics';
import { pathFor, parsePath, routePattern, canonicalFor } from './lib/routeUrl';
import { Analytics } from '@vercel/analytics/react';

// 🚧 베타 모드: 로그인/결제 기능 숨김. 기본은 켜짐(true) — 빌드 환경변수 VITE_BETA_NO_AUTH=false 일 때만 꺼진다.
// 결제 시험용 미리보기 배포(pay-preview 브랜치)에만 false 를 넣고, 운영(Production)에는 넣지 않는다.
export const BETA_NO_AUTH = import.meta.env.VITE_BETA_NO_AUTH !== 'false';
// 요금제·결제 화면만 먼저 연다 (결제대행사 사전심사용). 무료 한도·최신 기출 잠금은 BETA_NO_AUTH 를 따라 꺼진 채로 둔다.
// 이 동안 서버는 심사용 계정(/review-login)만 결제를 받는다 (api/_lib/session.ts canPay).
export const PRICING_OPEN = !BETA_NO_AUTH || import.meta.env.VITE_PRICING_OPEN === 'true';
// 로그인(카카오)은 결제와 따로 켠다 — Vercel 서버 환경변수가 있으면 /api/auth/me 가 enabled=true 를 주고
// 마이페이지·로그인이 보인다(useSession). 요금제·결제·무료 한도는 여전히 BETA_NO_AUTH 로 꺼 둔다.

const TWEAK_DEFAULTS = {
  theme: 'light',
  planViz: 'calendar',
  accent: 'green',
  loginLayout: 'centered',
  forceLogin: false,
};

const ACCENT_PRESETS: any = {
  green: { '--point-600': '#2E7D32', '--point-500': '#4CAF50', '--point-100': '#EBF5EC', '--point-050': '#F0F7F1', '--correct-fg': '#256B29', '--correct-bg': '#E6F3E7', '--correct-border': '#BFDFC2' },
  teal:  { '--point-600': '#0F766E', '--point-500': '#14B8A6', '--point-100': '#CCFBF1', '--point-050': '#F0FDFA', '--correct-fg': '#115E59', '--correct-bg': '#CCFBF1', '--correct-border': '#99F6E4' },
  warm:  { '--point-600': '#B45309', '--point-500': '#D97706', '--point-100': '#FEF3C7', '--point-050': '#FFFBEB', '--correct-fg': '#92400E', '--correct-bg': '#FEF3C7', '--correct-border': '#FDE68A' },
};

// 무료 한도가 걸리는 화면 — {kind, id, needLogin, target}. 아니면 null
function gateFor(to: string, p: any, user: any) {
  if (to === 'cbt') {
    const id = p || SAMPLE_ROUND;
    if (!user && id === SAMPLE_ROUND) return null; // 로그인 전 맛보기 회차 (무료 회차 중 최신)
    const n = String(id).match(/round-(\d+)/)?.[1];
    if (isPremiumRound(id)) return { kind: 'premium', id, needLogin: true, target: { route: 'cbt', params: id, title: `제${n}회 기출`, label: `제${n}회 기출 풀기` } };
    return { kind: 'exam', id, needLogin: true, target: { route: 'cbt', params: id, title: n ? `제${n}회 기출` : '기출', label: n ? `제${n}회 기출 풀기` : '기출 풀기' } };
  }
  if (to === 'mock-exam') return { kind: 'mock', id: 'mock', needLogin: true, target: { route: 'mock-exam', title: '실전 모의고사', label: '모의고사 풀기' } };
  if (to === 'endless') return { kind: 'quiz', id: '', needLogin: true, target: { route: 'endless', title: '랜덤 퀴즈', label: '랜덤 퀴즈 이어서 풀기' } };
  if (to === 'theory-detail' && p) {
    const ch = findChapter(p)?.ch;
    return { kind: 'theory', id: p, needLogin: false, target: { route: 'theory-detail', params: p, title: ch?.title || '이론', label: '이론 이어서 보기' } };
  }
  return null;
}

export const App = () => {
  const { user, loading: sessionLoading, enabled: loginEnabled } = useSession();

  const [tweaks, setTweaks] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('sqlo_tweaks') || 'null') || TWEAK_DEFAULTS; }
    catch { return TWEAK_DEFAULTS; }
  });
  // 라우트 복원 우선순위: 주소(/learn/c111 등, routeUrl.ts) > URL 쿼리(?cbt=round-NN) > sessionStorage > 'home'
  // — 쿼리는 정적 /exam/ 인덱스에서 회차 카드 클릭 시 SPA 딥링크 진입용(예전 주소 호환)
  const [route, setRoute] = React.useState(() => {
    try {
      const fromPath = parsePath(window.location.pathname);
      if (fromPath) return !PRICING_OPEN && fromPath.route === 'pricing' ? 'home' : fromPath.route;
      const sp = new URLSearchParams(window.location.search);
      const cbtId = sp.get('cbt');
      if (cbtId && /^round-\d+$/.test(cbtId)) return 'cbt';
      const mock = sp.get('mock');
      if (mock === '1') return 'mock-exam';
      // 모바일 결제창에서 돌아온 주소 (?payReturn=1&paymentId=…) — 결제 확인 화면으로
      if (sp.get('payReturn') === '1') return 'subscribe';
      const saved = sessionStorage.getItem('sqlo_route');
      if (saved === 'login' || saved === 'subscribe') return 'home';
      return saved || 'home';
    } catch { return 'home'; }
  });
  const [params, setParams] = React.useState<any>(() => {
    try {
      const fromPath = parsePath(window.location.pathname);
      if (fromPath) return fromPath.params;
      const sp = new URLSearchParams(window.location.search);
      const cbtId = sp.get('cbt');
      if (cbtId && /^round-\d+$/.test(cbtId)) return cbtId;
      const raw = sessionStorage.getItem('sqlo_params');
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  });
  const [cbtResult, setCbtResult] = React.useState<any>(null);
  const [paywall, setPaywall] = React.useState<any>(null);
  // 나가기 버튼이 돌아갈 '직전 화면' — cbt/mock-exam 진입 시 기록 (같은 탭 새로고침 시 복원)
  const [exitReturnRoute, setExitReturnRoute] = React.useState<string>(() => {
    try { return sessionStorage.getItem('sqlo_exit_return') || 'home'; } catch { return 'home'; }
  });

  // 로그아웃은 한 번 묻고 → 끝나면 토스트
  const [askLogout, setAskLogout] = React.useState(false);
  const handleLogout = () => setAskLogout(true);
  const confirmLogout = async () => {
    setAskLogout(false);
    await signOut();
    navigate('home', null, { skipConfirm: true });
    toast('로그아웃했어요');
  };

  React.useEffect(() => { localStorage.setItem('sqlo_tweaks', JSON.stringify(tweaks)); }, [tweaks]);
  // 라우트는 sessionStorage 에만 — 새 탭/새 창에서 열면 홈으로 시작
  React.useEffect(() => { try { sessionStorage.setItem('sqlo_route', route); } catch {} }, [route]);
  React.useEffect(() => {
    try {
      if (params == null) sessionStorage.removeItem('sqlo_params');
      else sessionStorage.setItem('sqlo_params', JSON.stringify(params));
    } catch {}
  }, [params]);
  // 나가기 복귀 라우트도 같은 탭 한정으로 보존
  React.useEffect(() => { try { sessionStorage.setItem('sqlo_exit_return', exitReturnRoute); } catch {} }, [exitReturnRoute]);

  // 한 번 마이그레이션: 이전에 localStorage 에 박힌 라우트 잔재 정리
  React.useEffect(() => {
    try {
      localStorage.removeItem('sqlo_route');
      localStorage.removeItem('sqlo_params');
      localStorage.removeItem('sqlo_exit_return');
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 방문 기록 — 앱 마운트 시 오늘 날짜를 visitDays 에 저장 (1일 1회만)
  React.useEffect(() => { recordVisit(); }, []);

  React.useEffect(() => {
    document.documentElement.dataset.theme = tweaks.theme;
    const accent = ACCENT_PRESETS[tweaks.accent] || ACCENT_PRESETS.green;
    // 강조색 프리셋은 라이트 모드 값이다. 다크 모드에서 인라인으로 넣으면 CSS 의 다크 토큰(--point-050 등)을
    // 덮어써 밝은 배경에 밝은 글씨가 된다(2026-11-02 확인: 이론 요약 상자·표 머리 등이 안 보임). 다크에서는 빼 준다.
    for (const [k, v] of Object.entries(accent)) {
      if (tweaks.theme === 'dark') document.documentElement.style.removeProperty(k);
      else document.documentElement.style.setProperty(k, v as string);
    }
  }, [tweaks.theme, tweaks.accent]);

  // 라우트별 <title> 갱신 — 탭 구분·SEO·공유 미리보기 개선
  React.useEffect(() => {
    const base = 'SQLD양파';
    const names: Record<string, string> = {
      home: `${base} — SQLD 3주 합격 루틴`,
      login: `로그인 · ${base}`,
      pricing: `요금제 · ${base}`,
      'review-login': `로그인 · ${base}`,
      subscribe: `결제 · ${base}`,
      plan: `3주 공부계획 · ${base}`,
      theory: `이론 · ${base}`,
      'theory-detail': `이론 상세 · ${base}`,
      mock: `모의고사 · ${base}`,
      endless: `랜덤 퀴즈 · ${base}`,
      'mock-exam': `실전 모의고사 진행 · ${base}`,
      exams: `기출문제 · ${base}`,
      cbt: `CBT 진행 · ${base}`,
      'cbt-result': `CBT 결과 · ${base}`,
      'final-cheatsheet': `최종 암기장 · ${base}`,
      mypage: `마이페이지 · ${base}`,
    };
    const ab = 'ADsP양파';
    Object.assign(names, {
      'adsp-home': `${ab} — ADsP 4주 합격 루틴`,
      'adsp-plan': `4주 공부계획 · ${ab}`,
      'adsp-learn': `이론 · ${ab}`,
      'adsp-learn-detail': `이론 상세 · ${ab}`,
      'adsp-exams': `기출문제 · ${ab}`,
      'adsp-cbt': `CBT 진행 · ${ab}`,
      'adsp-quiz': `주제별 연습 · ${ab}`,
    });
    document.title = names[route] || `${base} — SQLD 3주 합격 루틴`;
  }, [route]);

  // 브라우저 히스토리와 동기화 — popstate 로 돌아올 때는 pushState 하지 않도록 플래그
  const isPoppingRef = React.useRef(false);

  const navigate = (to: string, p: any = null, opts?: { skipConfirm?: boolean; freeOk?: boolean }) => {
    // 시험 중 이탈 방지 — cbt/mock-exam 화면에서 다른 화면으로 갈 때 확인
    const inExam = (route === 'cbt' || route === 'mock-exam' || route === 'adsp-cbt');
    const naturalExits = new Set(['cbt', 'mock-exam', 'cbt-result', 'adsp-cbt']);
    if (inExam && !naturalExits.has(to) && !isPoppingRef.current && !opts?.skipConfirm) {
      // 답을 하나도 고르지 않은 상태면 confirm 스킵
      const answered = (typeof window !== 'undefined' && (window as any).__sqlo_cbt_answered) || 0;
      if (answered > 0) {
        const ok = window.confirm('진행 중인 풀이를 종료하고 이동할까요? 답안은 저장되지 않아요.');
        if (!ok) return;
      }
    }

    // 로그인 화면은 마이페이지(로그인 카드)로 합쳤다
    if (to === 'login') to = loginEnabled ? 'mypage' : 'home';
    // 베타 모드: 요금제·결제 화면은 아직 닫아 둔다 (사전심사 동안은 PRICING_OPEN 으로 연다)
    if (!PRICING_OPEN && (to === 'pricing' || to === 'subscribe')) {
      to = 'home';
      p = null;
    }
    // 무료 한도 (베타 동안은 꺼 둠): 로그인 → 오늘 한도 → 처음 여는 회차·챕터면 '열기' 확인
    if (!BETA_NO_AUTH && !opts?.freeOk) {
      const gate = gateFor(to, p, user);
      if (gate) {
        if (gate.needLogin && !user) { setPaywall({ kind: gate.kind, variant: 'not-logged-in', target: gate.target }); return; }
        if (gate.kind === 'premium') {
          if (user?.plan !== 'pro') { setPaywall({ kind: 'premium', variant: 'premium', target: gate.target }); return; }
          gate.kind = ''; // 프리미엄이면 한도 없이 연다
        }
        const chk = gate.kind ? sqloUsage.checkLimit(gate.kind, user, gate.id) : { canUse: true };
        if (!chk.canUse) { setPaywall({ kind: gate.kind, variant: 'free-limit', info: chk, target: gate.target }); return; }
        if (chk.needsConfirm) {
          setPaywall({ kind: gate.kind, variant: 'confirm', info: chk, target: gate.target,
            onOpen: () => { sqloUsage.useFree(gate.kind, gate.id); navigate(to, p, { ...opts, freeOk: true }); } });
          return;
        }
      }
    }
    // CBT/모의 진입 시 '직전 화면' 기억 — 나가기 버튼이 여기로 돌아감
    if ((to === 'cbt' || to === 'mock-exam' || to === 'adsp-cbt') && route !== 'cbt' && route !== 'mock-exam' && route !== 'cbt-result' && route !== 'adsp-cbt') {
      setExitReturnRoute(route);
    }
    // 브라우저 히스토리에 기록 — popstate 로 인해 호출된 경우는 제외
    if (!isPoppingRef.current && typeof window !== 'undefined') {
      const url = pathFor(to, p);
      try { window.history.pushState({ sqlo: true, route: to, params: p }, '', url ?? undefined); } catch {}
    }
    setRoute(to);
    setParams(p);
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  };

  // 최초 마운트: 현재 route/params 를 history state 로 교체 (앱 재시작 후 뒤로가기 처리)
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = pathFor(route, params);
    const cur = window.location.pathname + window.location.search;
    if (!window.history.state?.sqlo || (url && url !== cur)) {
      // 정적 페이지 쿼리(?edit=1·?adsdebug=1 등)는 유지하고 ?cbt=·?mock= 만 없앤다
      const sp = new URLSearchParams(window.location.search);
      sp.delete('cbt'); sp.delete('mock');
      const q = sp.toString();
      // 해시(#access_token=… 카카오 로그인 복귀값)는 Supabase 가 읽어야 하므로 지우지 않는다
      try { window.history.replaceState({ sqlo: true, route, params }, '', url ? url + (q ? `?${q}` : '') + window.location.hash : undefined); } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // GA4 page_view — route/params 변경마다 발사 (SPA 라우팅이라 자동 추적 안 됨)
  React.useEffect(() => {
    trackPageView(route, params);
    // 대표 주소 — 같은 내용의 정적 페이지(/theory/c111/ 등)가 있으면 그쪽을 가리켜 앱 주소가 따로 색인되지 않게
    try {
      const link = document.querySelector('link[rel="canonical"]');
      if (link) link.setAttribute('href', canonicalFor(route, params));
    } catch {}
  }, [route, params]);

  // popstate (브라우저 뒤로가기/앞으로가기) — 시험 중 이탈 방어 후 route 복원
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPop = (e: PopStateEvent) => {
      const st = e.state;
      if (!st?.sqlo) return;
      // 시험 중이면 확인 요청, 거절 시 현 상태로 pushState 복구
      const inExam = (route === 'cbt' || route === 'mock-exam' || route === 'adsp-cbt');
      const naturalExits = new Set(['cbt', 'mock-exam', 'cbt-result', 'adsp-cbt']);
      if (inExam && !naturalExits.has(st.route)) {
        const answered = ((window as any).__sqlo_cbt_answered) || 0;
        if (answered > 0) {
          const ok = window.confirm('진행 중인 풀이를 종료하고 이동할까요? 답안은 저장되지 않아요.');
          if (!ok) {
            try { window.history.pushState({ sqlo: true, route, params }, '', pathFor(route, params) ?? undefined); } catch {}
            return;
          }
        }
      }
      isPoppingRef.current = true;
      setRoute(st.route);
      setParams(st.params ?? null);
      window.scrollTo({ top: 0, behavior: 'instant' as any });
      // reset 플래그 (다음 tick)
      setTimeout(() => { isPoppingRef.current = false; }, 0);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [route, params]);

  // 카카오 로그인은 늘 /my 로 돌아온다 — 로그인 전에 하려던 화면(결제·막힌 회차)이 있으면 그리로 옮긴다
  React.useEffect(() => {
    if (sessionLoading) return;
    // 카카오 로그인·결제사에서 돌아온 뒤 보여줄 한 줄 알림 (로그인에 실패했으면 버림)
    const msg = takeToastAfterReload();
    if (msg && user) toast(msg);
    if (!user) return;
    let target: any = null;
    try { target = JSON.parse(sessionStorage.getItem(AFTER_LOGIN_KEY) || 'null'); sessionStorage.removeItem(AFTER_LOGIN_KEY); } catch {}
    if (target?.route && target.route !== route) navigate(target.route, target.params ?? null, { skipConfirm: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionLoading, user?.id]);

  // 프리미엄 이용 중이면 광고를 숨긴다
  const isPro = !BETA_NO_AUTH && user?.plan === 'pro';
  React.useEffect(() => { setAdFree(Boolean(isPro)); }, [isPro]);

  // 주소로 바로 들어온 경우(새로고침·공유 링크)도 무료 한도를 거친다: 막히면 홈에서 안내 시트를 띄움
  const bootGateDone = React.useRef(false);
  React.useEffect(() => {
    if (BETA_NO_AUTH || sessionLoading || bootGateDone.current) return;
    bootGateDone.current = true;
    const gate = gateFor(route, params, user);
    if (!gate) return;
    const chk = gate.kind === 'premium' ? { canUse: user?.plan === 'pro' } : sqloUsage.checkLimit(gate.kind, user, gate.id);
    if ((gate.needLogin && !user) || !chk.canUse || chk.needsConfirm) {
      const r = route, pp = params;
      setRoute('home'); setParams(null);
      try { window.history.replaceState({ sqlo: true, route: 'home', params: null }, '', pathFor('home', null) ?? '/'); } catch {}
      navigate(r, pp, { skipConfirm: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionLoading]);

  // 로그인 기능이 꺼진 배포에서 /my 로 들어오면 홈으로
  React.useEffect(() => {
    if (!sessionLoading && !loginEnabled && route === 'mypage') navigate('home', null, { skipConfirm: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionLoading, loginEnabled, route]);

  const toggleDark = () => setTweaks((t: any) => ({ ...t, theme: t.theme === 'dark' ? 'light' : 'dark' }));

  // 무료 배지를 보여 줄 사용자 (베타·로그아웃이면 null)
  const freeUser = BETA_NO_AUTH ? null : user;
  let screen: any = null;
  switch (route) {
    case 'home':          screen = <HomeScreen onNavigate={navigate} user={BETA_NO_AUTH ? null : user}/>; break;
    case 'mypage':        screen = <MyPageScreen user={user} loading={sessionLoading} onLogout={handleLogout} onNavigate={navigate}/>; break;
    case 'pricing':       screen = <PricingScreen onNavigate={navigate} user={user} loginEnabled={loginEnabled} onSubscribe={() => navigate('subscribe')}/>; break;
    case 'review-login':  screen = <ReviewLoginScreen user={user} onDone={() => navigate('pricing')}/>; break;
    case 'subscribe':     screen = user
      ? <SubscribeFlow user={user} onComplete={(t: any) => navigate(t?.route || 'home', t?.params ?? null, { skipConfirm: true })} onCancel={() => navigate('pricing')}/>
      : <MyPageScreen user={null} loading={sessionLoading} onLogout={handleLogout} onNavigate={navigate}/>; break;
    case 'plan':          screen = <PlanScreen onNavigate={navigate} planViz={tweaks.planViz} setPlanViz={(v: any) => setTweaks((t: any) => ({ ...t, planViz: v }))}/>; break;
    case 'theory':        screen = <TheoryListScreen onNavigate={navigate} user={freeUser}/>; break;
    case 'theory-detail': screen = <TheoryDetailScreen chapterId={params || 'c23'} onNavigate={navigate}/>; break;
    case 'mock':          screen = <MockLanding onNavigate={navigate} user={freeUser}/>; break;
    case 'endless':       screen = <EndlessScreen onNavigate={navigate} user={BETA_NO_AUTH ? null : user} limits={!BETA_NO_AUTH}/>; break;
    case 'mock-exam':     screen = <CBTExam examId="AI-MOCK-1" mockMode={true} onNavigate={navigate} onExit={() => navigate(exitReturnRoute || 'home', null, { skipConfirm: true })} onFinish={(r: any) => { setCbtResult(r); navigate('cbt-result'); }}/>; break;
    case 'exams':         screen = <ExamListScreen onNavigate={navigate} user={freeUser} showPremium={!BETA_NO_AUTH}/>; break;
    case 'cbt':           screen = <CBTExam examId={params || SAMPLE_ROUND} onNavigate={navigate} onExit={() => navigate(exitReturnRoute || 'home', null, { skipConfirm: true })} onFinish={(r: any) => { setCbtResult(r); navigate('cbt-result'); }}/>; break;
    case 'cbt-result':    screen = cbtResult ? <CBTResult result={cbtResult} onNavigate={navigate}/> : <HomeScreen onNavigate={navigate} user={BETA_NO_AUTH ? null : user}/>; break;
    case 'final-cheatsheet': screen = <CheatSheetScreen onNavigate={navigate}/>; break;
    case 'adsp-home':     screen = <Adsp.Home onNavigate={navigate}/>; break;
    case 'adsp-plan':     screen = <Adsp.Plan onNavigate={navigate}/>; break;
    case 'adsp-learn':    screen = <Adsp.LearnList onNavigate={navigate}/>; break;
    case 'adsp-learn-detail': screen = <Adsp.LearnDetail chapterId={params || 'a00'} onNavigate={navigate}/>; break;
    case 'adsp-exams':    screen = <Adsp.Exams onNavigate={navigate}/>; break;
    case 'adsp-cbt':      screen = <Adsp.CBT roundId={params} onNavigate={navigate} onExit={() => navigate(exitReturnRoute && isAdspRoute(exitReturnRoute) ? exitReturnRoute : 'adsp-exams', null, { skipConfirm: true })}/>; break;
    case 'adsp-quiz':     screen = <Adsp.Quiz topic={params} onNavigate={navigate}/>; break;
    default:              screen = <HomeScreen onNavigate={navigate} user={BETA_NO_AUTH ? null : user}/>;
  }

  // 로그인 화면만 TopNav 숨김. CBT/모의 중 나가기는 CBTExam 내부 상단 바에 통합.
  const hideTopBar = (route === 'login');

  // Vercel Web Analytics — 주소가 바뀌지 않는 SPA 라 화면 이름을 가상 경로로 넘긴다 (GA 의 trackPageView 와 같은 방식)
  const vaRoute = routePattern(route, params);
  const vaPath = pathFor(route, params) ?? `/${route}`;

  return (
    <>
      <Analytics route={vaRoute} path={vaPath} />
      {!hideTopBar && <TopNav route={route} onNavigate={navigate} dark={tweaks.theme === 'dark'} onToggleDark={toggleDark} user={loginEnabled ? user : null} onLogout={handleLogout} betaNoAuth={BETA_NO_AUTH} loginEnabled={loginEnabled}/>}
      <ErrorBoundary resetKey={route}><React.Suspense fallback={<div style={{ padding: '80px 24px', textAlign: 'center', color: 'var(--fg-3)' }}>불러오는 중…</div>}>{screen}</React.Suspense></ErrorBoundary>
      {paywall && !BETA_NO_AUTH && (
        <Paywall
          kind={paywall.kind}
          variant={paywall.variant}
          info={paywall.info}
          target={paywall.target}
          onOpen={paywall.onOpen}
          user={user}
          onClose={() => setPaywall(null)}
          onNavigate={(to: string) => { setPaywall(null); navigate(to); }}
        />
      )}
      {!BETA_NO_AUTH && user && route === 'home' && !paywall && <PremiumNotice user={user} onNavigate={navigate}/>}
      {askLogout && (
        <Sheet onClose={() => setAskLogout(false)} label="로그아웃 확인">
          <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--fg-1)', margin: '0 36px 0 0' }}>로그아웃할까요?</h2>
          <p style={{ fontSize: 14.5, color: 'var(--fg-3)', lineHeight: 1.65, margin: 0, wordBreak: 'keep-all' }}>
            {user?.plan === 'pro'
              ? '다시 카카오로 로그인하면 이용권을 그대로 이어서 쓸 수 있어요.'
              : '이 기기에서 푼 기록은 그대로 남아 있어요.'}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 6 }}>
            <Btn variant="ghost" size="lg" onClick={() => setAskLogout(false)}>취소</Btn>
            <Btn size="lg" onClick={confirmLogout}>로그아웃</Btn>
          </div>
        </Sheet>
      )}
      <ToastHost/>
      {!hideTopBar && <Footer pricingOpen={PRICING_OPEN}/>}
      {!hideTopBar && <MobileNav route={route} onNavigate={navigate}/>}
      {/* 사이드 광고 — PC 와이드 화면 전용 (≥1280px). 시험 중·로그인 화면 제외 */}
      {!hideTopBar && <AdSidebar slot="1114532773"/>}
    </>
  );
};
