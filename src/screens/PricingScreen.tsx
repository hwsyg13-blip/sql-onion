// @ts-nocheck
import React from 'react';
import { Btn, Ic } from '../components/Atoms';
import { toastAfterReload } from '../components/Toast';

// 프리미엄 안내·결제 흐름·한도 안내 — 화면 흐름은 docs/design/2026-12-07-payment-flow.md (번호 1~15)
// + 무료 한도 기록 (localStorage)

// ---------- Usage helpers (localStorage-backed) ---------------------------
export const USAGE_KEY = "sqlo_usage";
const todayStr = () => new Date().toISOString().slice(0,10);

export const getUsage = () => {
  try {
    const u = JSON.parse(localStorage.getItem(USAGE_KEY)) || {};
    // Reset daily counter if day changed
    if (u.day !== todayStr()) {
      u.day = todayStr();
      u.mockToday = 0;
      u.examsToday = [];
    }
    u.examsDone = u.examsDone || [];
    u.examsToday = u.examsToday || [];
    return u;
  } catch { return {day: todayStr(), mockToday: 0, examsDone: [], examsToday: []}; }
};
export const setUsage = (u) => {
  localStorage.setItem(USAGE_KEY, JSON.stringify(u));
  try { window.dispatchEvent(new Event("sqlo_usage_change")); } catch(e){ console.warn('[usage] event dispatch failed', e); }
};
export const incMock = (n = 1) => { const u = getUsage(); u.mockToday = (u.mockToday||0) + n; setUsage(u); return u.mockToday; };
export const markExamDone = (id) => {
  const u = getUsage();
  if (!u.examsDone.includes(id)) u.examsDone.push(id);
  if (!u.examsToday.includes(id)) u.examsToday.push(id);
  setUsage(u);
};

// 무료 플랜 하루 한도 (11-17 디자인 시안 기준, 매일 00:00 충전)
export const LIMITS = {
  mockDaily: 10,     // 모의고사 하루 문항 수 (현재 화면 기준 — 시안의 '하루 1회'로 바꾸는 작업은 남음)
  examDaily: 1,      // 기출 하루 새로 여는 회차 수
  theoryDaily: 3,    // 이론 하루 챕터 수 (적용 작업 남음)
  quizDaily: 30,     // 랜덤 퀴즈 하루 문제 수 (적용 작업 남음)
};

// 프리미엄 이용권 (부가세 포함). 서버 api/_lib/payments.ts PLANS 와 같아야 한다 — 실제 금액은 서버가 정함.
export const PASSES = [
  { id: "week",  name: "7일권",  days: 7,  price: 5500 },
  { id: "month", name: "30일권", days: 30, price: 9900 },
];
const PASS_KEY = "sqlo_pass";
export const getSelectedPass = () => {
  try { const v = sessionStorage.getItem(PASS_KEY); return PASSES.find(p => p.id === v) || PASSES[1]; } catch { return PASSES[1]; }
};
export const setSelectedPass = (id) => { try { sessionStorage.setItem(PASS_KEY, id); } catch {} };

// Returns {canUse, reason, remaining}
export const checkLimit = (kind, user, examId) => {
  const isPro = user?.plan === "pro";
  if (isPro) return {canUse: true};
  const u = getUsage();
  if (kind === "mock") {
    const used = u.mockToday || 0;
    const remaining = Math.max(0, LIMITS.mockDaily - used);
    return {canUse: remaining > 0, remaining, used, reason: "daily-mock"};
  }
  if (kind === "exam") {
    const today = u.examsToday || [];
    if (today.includes(examId)) return {canUse: true, resuming: true};
    return {canUse: today.length < LIMITS.examDaily, remaining: LIMITS.examDaily - today.length, reason: "exam-set"};
  }
  return {canUse: true};
};


// ---------- 날짜·결제 도우미 ----------------------------------------------
const WD = ["일","월","화","수","목","금","토"];
const pad2 = (n) => String(n).padStart(2, "0");
/** 12.14(월) 15:02 */
export const fmtEnd = (ms) => { const d = new Date(ms); return `${d.getMonth()+1}.${d.getDate()}(${WD[d.getDay()]}) ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
/** 12월 14일(월) */
export const fmtDayLong = (ms) => { const d = new Date(ms); return `${d.getMonth()+1}월 ${d.getDate()}일(${WD[d.getDay()]})`; };
/** 남은 날 (올림). 오늘 끝나면 0 */
export const daysLeft = (ms, now = Date.now()) => Math.max(0, Math.ceil((ms - now) / 864e5));
const won = (n) => `${n.toLocaleString()}원`;
/** 0시까지 남은 시간 — "3시간 12분" */
const untilMidnight = () => {
  const now = new Date(); const m = new Date(now); m.setHours(24, 0, 0, 0);
  const min = Math.max(1, Math.round((m.getTime() - now.getTime()) / 60000));
  const h = Math.floor(min / 60);
  return h ? `${h}시간 ${min % 60}분` : `${min}분`;
};

// 결제를 마친 뒤 돌아갈 곳 (한도 안내에서 결제로 넘어왔으면 그 회차로) — 같은 탭에서만
const PAY_RETURN_KEY = "sqlo_pay_return";
export const setPayReturn = (v) => { try { v ? sessionStorage.setItem(PAY_RETURN_KEY, JSON.stringify(v)) : sessionStorage.removeItem(PAY_RETURN_KEY); } catch {} };
export const getPayReturn = () => { try { return JSON.parse(sessionStorage.getItem(PAY_RETURN_KEY) || "null"); } catch { return null; } };
// 카카오 로그인 뒤 돌아갈 화면 (서버는 늘 /my 로 돌려보내므로 App 이 이 값을 보고 다시 옮긴다)
export const AFTER_LOGIN_KEY = "sqlo_after_login";
export const loginThen = (target) => {
  try { sessionStorage.setItem(AFTER_LOGIN_KEY, JSON.stringify(target)); } catch {}
  toastAfterReload("카카오 계정으로 로그인했어요");
  import('../lib/auth').then(m => m.signInWithKakao());
};

const KakaoBubble = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4C6.9 4 3 7.2 3 11.1c0 2.5 1.6 4.7 4.1 5.9l-1 3.6c-.1.3.3.6.6.4l4.2-2.8c.4 0 .7.1 1.1.1 5.1 0 9-3.2 9-7.2S17.1 4 12 4z" fill="#191919"/></svg>
);
const KakaoBtn = ({ children, onClick }) => (
  <button onClick={onClick} style={{
    width: "100%", height: 52, border: 0, borderRadius: 12, background: "#FEE500", color: "#191919",
    fontFamily: "inherit", fontSize: 16, fontWeight: 700, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
  }}><KakaoBubble/>{children}</button>
);

// 표 한 줄 (라벨 · 값)
const Row = ({ k, v, last, strong }) => (
  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 0", borderBottom: last ? 0 : "1px solid var(--border-subtle)", fontSize: 14.5 }}>
    <span style={{ color: "var(--fg-3)", flexShrink: 0 }}>{k}</span>
    <span style={{ color: "var(--fg-1)", fontWeight: strong ? 800 : 600, textAlign: "right" }}>{v}</span>
  </div>
);
const Box = ({ children, style }) => (
  <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: 14, padding: "4px 18px", ...style }}>{children}</div>
);
const Label = ({ children, hint }) => (
  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--fg-1)", margin: "22px 0 10px" }}>
    {children}{hint && <span style={{ fontWeight: 500, color: "var(--fg-3)", fontSize: 13, marginLeft: 8 }}>{hint}</span>}
  </div>
);

// ---------- 무료·프리미엄 비교 (11-17 시안 표) -----------------------------
export const COMPARE = [
  { t: "기출·모의고사", free: "하루 1회", pro: "제한 없음" },
  { t: "이론", free: "하루 3챕터", pro: "제한 없음" },
  { t: "랜덤 퀴즈", free: "하루 30문제", pro: "제한 없음" },
  { t: "광고", free: "있음", pro: "없음" },
];

const PassPicker = ({ pass, onPick, compact }) => (
  <div role="radiogroup" aria-label="이용권" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
    {PASSES.map(ps => {
      const sel = ps.id === pass.id;
      return (
        <button key={ps.id} role="radio" aria-checked={sel} onClick={() => onPick(ps)} style={{
          textAlign: "left", padding: compact ? "10px 14px" : "14px 16px", borderRadius: 12, cursor: "pointer", fontFamily: "inherit",
          background: sel ? "var(--point-100)" : "var(--bg-card)",
          border: sel ? "2px solid var(--point-600)" : "1px solid var(--border-default)",
          display: "flex", flexDirection: "column", gap: 2,
        }}>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: sel ? "var(--point-600)" : "var(--fg-2)" }}>{ps.name}</span>
          <span style={{ fontSize: compact ? 18 : 22, fontWeight: 800, color: "var(--fg-1)", letterSpacing: "-0.02em" }}>{won(ps.price)}</span>
          {!compact && <span style={{ fontSize: 12.5, color: "var(--fg-3)" }}>하루 {Math.round(ps.price / ps.days).toLocaleString()}원</span>}
        </button>
      );
    })}
  </div>
);

// ---------- 5 · 프리미엄 안내 ---------------------------------------------
export const PricingScreen = ({ onNavigate, user, onSubscribe }) => {
  const [pass, setPass] = React.useState(getSelectedPass);
  const isPro = user?.plan === "pro" && user?.proUntil;
  const choose = (p) => { setPass(p); setSelectedPass(p.id); };
  const buy = () => {
    if (user) onSubscribe(pass.id);
    else loginThen({ route: "subscribe" });
  };
  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "36px 20px 88px" }}>
      <h1 style={{ fontSize: 32, fontWeight: 800, color: "var(--fg-1)", margin: "0 0 8px", letterSpacing: "-0.02em" }}>프리미엄</h1>
      <p style={{ fontSize: 15.5, color: "var(--fg-3)", margin: "0 0 24px", lineHeight: 1.6, wordBreak: "keep-all" }}>
        기출·모의고사·이론·퀴즈를 하루 제한 없이 풀어요. 광고도 없어요.
      </p>

      {isPro && (
        <div style={{ background: "var(--point-100)", color: "var(--point-600)", borderRadius: 12, padding: "12px 16px", fontSize: 14, fontWeight: 600, marginBottom: 18, lineHeight: 1.55 }}>
          지금 프리미엄을 이용 중이에요 · {fmtEnd(user.proUntil)}까지 ({daysLeft(user.proUntil)}일 남음)<br/>
          <span style={{ fontWeight: 500 }}>더 사면 남은 기간 뒤에 이어 붙어요.</span>
        </div>
      )}

      <PassPicker pass={pass} onPick={choose}/>

      <div style={{ marginTop: 18, border: "1px solid var(--border-subtle)", borderRadius: 14, overflow: "hidden", background: "var(--bg-card)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14.5 }}>
          <thead>
            <tr style={{ background: "var(--bg-muted)" }}>
              <th scope="col" style={{ textAlign: "left", padding: "11px 16px", fontWeight: 500, color: "var(--fg-3)", fontSize: 13 }}></th>
              <th scope="col" style={{ padding: "11px 8px", fontWeight: 500, color: "var(--fg-3)", fontSize: 13, width: "30%" }}>무료</th>
              <th scope="col" style={{ padding: "11px 8px", fontWeight: 700, color: "var(--point-600)", fontSize: 13, width: "30%" }}>프리미엄</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map((r, i) => (
              <tr key={r.t} style={{ borderTop: "1px solid var(--border-subtle)" }}>
                <th scope="row" style={{ textAlign: "left", padding: "13px 16px", fontWeight: 600, color: "var(--fg-1)" }}>{r.t}</th>
                <td style={{ textAlign: "center", padding: "13px 8px", color: "var(--fg-3)" }}>{r.free}</td>
                <td style={{ textAlign: "center", padding: "13px 8px", color: "var(--point-600)", fontWeight: 700 }}>{r.pro}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: 12.5, color: "var(--fg-3)", margin: "8px 2px 0" }}>무료 한도는 매일 0시에 다시 채워져요.</p>

      <div style={{ marginTop: 22 }}>
        {user
          ? <Btn size="lg" style={{ width: "100%" }} onClick={buy}>{isPro ? `${pass.name}으로 기간 늘리기` : "한도 없이 학습하기"}</Btn>
          : <KakaoBtn onClick={buy}>카카오로 로그인하고 결제</KakaoBtn>}
        <p style={{ fontSize: 13, color: "var(--fg-3)", textAlign: "center", margin: "10px 0 0" }}>{pass.name} {won(pass.price)} · 부가세 포함</p>
      </div>

      <h2 style={{ fontSize: 17, fontWeight: 700, color: "var(--fg-1)", margin: "44px 0 12px" }}>자주 묻는 질문</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { q: "정기결제인가요?", a: "아니요. 한 번 결제하면 끝이라 해지할 필요가 없어요." },
          { q: "쓰는 중에 기간을 늘릴 수 있나요?", a: "네. 남은 기간 바로 뒤에 이어져요. 12월 14일까지 쓰는 중에 7일권을 사면 12월 21일까지 쓸 수 있어요." },
          { q: "어떤 결제 수단을 쓸 수 있나요?", a: "카카오페이, 네이버페이, 신용·체크카드로 결제할 수 있어요." },
          { q: "중간에 그만두면 환불받을 수 있나요?", a: "네. 마이페이지 결제 내역에서 바로 환불받을 수 있어요. 지난 날만큼만 빼고 돌려드리고, 결제하고 24시간 안이면 전액 돌려드려요." },
          { q: "기간이 끝나면 푼 기록은 어떻게 되나요?", a: "그대로 남아 있어요. 하루 무료 한도 안에서 이어서 풀 수 있고, 언제든 다시 이용권을 사면 바로 한도 없이 풀 수 있어요." },
        ].map((f, i) => (
          <details key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: 12, padding: "14px 16px", cursor: "pointer" }}>
            <summary style={{ fontSize: 14.5, fontWeight: 600, color: "var(--fg-1)", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <span>{f.q}</span><Ic.ChevronDown size={16}/>
            </summary>
            <div style={{ fontSize: 14, color: "var(--fg-3)", marginTop: 10, lineHeight: 1.7, wordBreak: "keep-all" }}>{f.a}</div>
          </details>
        ))}
      </div>
    </div>
  );
};

// ---------- 6~11 · 결제 확인 → 결제창 → 확인 중 → 시작됨 / 취소·실패 / 늦음 ----
const Center = ({ children }) => (
  <div style={{ maxWidth: 480, margin: "0 auto", padding: "56px 20px 88px", display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>
);
const Title = ({ children, center }) => (
  <h1 style={{ fontSize: 26, fontWeight: 800, color: "var(--fg-1)", margin: 0, letterSpacing: "-0.02em", lineHeight: 1.3, textAlign: center ? "center" : "left", wordBreak: "keep-all" }}>{children}</h1>
);
const Sub = ({ children, center }) => (
  <p style={{ fontSize: 15, color: "var(--fg-3)", margin: 0, lineHeight: 1.65, textAlign: center ? "center" : "left", wordBreak: "keep-all" }}>{children}</p>
);
const Spinner = () => (
  <>
    <div aria-hidden style={{ width: 44, height: 44, borderRadius: "50%", border: "4px solid var(--point-100)", borderTopColor: "var(--point-600)", animation: "sqlo-spin 900ms linear infinite", alignSelf: "center", margin: "24px 0 6px" }}/>
    <style>{`@keyframes sqlo-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){[style*="sqlo-spin"]{animation:none!important}}`}</style>
  </>
);

// 11 · 결제창은 끝났는데 서버가 결제사 결과를 아직 못 받은 경우.
// 10초마다 알아서 다시 확인하고(최대 1분), '다시 확인'으로 바로 물어볼 수도 있다.
// 결제가 됐으면 웹훅으로도 반영되므로 화면을 떠나도 된다.
const PendingView = ({ paymentId, recheck, onDone, onFail, onMyPage }) => {
  const [busy, setBusy] = React.useState(false);
  const [tried, setTried] = React.useState(false);
  const check = React.useCallback(async (manual) => {
    if (!recheck || !paymentId) return;
    if (manual) setBusy(true);
    try { onDone(await recheck(paymentId)); }
    catch (e) { if (e?.kind && e.kind !== "pending") onFail(e); else if (manual) setTried(true); }
    finally { if (manual) setBusy(false); }
  }, [recheck, paymentId]);
  React.useEffect(() => {
    let n = 0;
    const t = setInterval(() => { if (++n > 6) clearInterval(t); else check(false); }, 10000);
    return () => clearInterval(t);
  }, [check]);
  return (
    <Center>
      <Spinner/>
      <Title center>결제 확인이 늦어지고 있어요</Title>
      <Sub center>결제사 응답이 오는 대로 바로 반영할게요.</Sub>
      {paymentId && (
        <Box style={{ padding: "14px 18px" }}>
          <div style={{ fontSize: 13, color: "var(--fg-3)" }}>주문번호</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--fg-1)", marginTop: 4, wordBreak: "break-all", userSelect: "all" }}>{paymentId}</div>
        </Box>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <Btn variant="ghost" size="lg" onClick={onMyPage}>마이페이지로</Btn>
        <Btn size="lg" disabled={busy} onClick={() => check(true)}>{busy ? "확인하는 중" : "다시 확인"}</Btn>
      </div>
      <p role="status" style={{ fontSize: 13, color: "var(--fg-3)", margin: 0, textAlign: "center", wordBreak: "keep-all" }}>
        {tried ? "아직 결과가 오지 않았어요. 10분이 지나도 그대로면 주문번호로 문의해 주세요." : "10분이 지나도 그대로면 주문번호로 문의해 주세요."}
      </p>
    </Center>
  );
};

const PHONE_RE = /^01[0-9]-?\d{3,4}-?\d{4}$/;
const formatPhone = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return d.length === 11 ? `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}` : `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
};
const maskPhone = (v) => { const d = (v || "").replace(/\D/g, ""); return d.length >= 10 ? `${d.slice(0, 3)}-****-${d.slice(-4)}` : v; };
// 다음 결제 때 다시 안 적어도 되게 이 기기에만 저장 (서버로 보내지 않음, 결제할 때 결제사에만 전달)
const BUYER_KEY = "sqlo_buyer";
const readBuyer = () => { try { return JSON.parse(localStorage.getItem(BUYER_KEY) || "{}") || {}; } catch { return {}; } };
const saveBuyer = (b) => { try { localStorage.setItem(BUYER_KEY, JSON.stringify({ fullName: b.fullName.trim(), phoneNumber: b.phoneNumber.trim(), email: b.email.trim() })); } catch {} };
const FALLBACK_METHODS = [{ id: "kakaopay", label: "카카오페이" }, { id: "naverpay", label: "네이버페이" }, { id: "card", label: "카드" }];
// 결제 수단 표시 (토스 결제창처럼 왼쪽에 작은 표시)
const PayBadge = ({ id }) => {
  const box = { width: 40, height: 26, borderRadius: 7, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: 12, letterSpacing: "-0.02em", fontFamily: "inherit" };
  if (id === "kakaopay") return <span aria-hidden style={{ ...box, background: "#FFEB00", color: "#191919" }}>pay</span>;
  if (id === "naverpay") return <span aria-hidden style={{ ...box, background: "#03C75A", color: "#fff" }}>N pay</span>;
  return (
    <span aria-hidden style={{ ...box, background: "var(--bg-muted)", color: "var(--fg-2)" }}>
      <svg width="20" height="14" viewBox="0 0 20 14" fill="none"><rect x="0.75" y="0.75" width="18.5" height="12.5" rx="2.25" stroke="currentColor" strokeWidth="1.5"/><path d="M1 4.5h18" stroke="currentColor" strokeWidth="2"/><path d="M4 9.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
    </span>
  );
};
const EMAIL_RE = /^\S+@\S+\.\S+$/;

export const SubscribeFlow = ({ user, onComplete, onCancel }) => {
  const [step, setStep] = React.useState("checkout"); // checkout | window | verify | done | cancel | fail | pending | login
  const [pass, setPass] = React.useState(getSelectedPass);
  const [method, setMethod] = React.useState(() => { try { return localStorage.getItem("sqlo_pay_method") || "kakaopay"; } catch { return "kakaopay"; } });
  const [mod, setMod] = React.useState(null); // ../lib/portone (결제 화면에서만 불러옴)
  const [agreed, setAgreed] = React.useState(false);
  const [buyer, setBuyer] = React.useState(() => {
    const saved = readBuyer();
    return { fullName: saved.fullName || user?.name || "", phoneNumber: saved.phoneNumber || "", email: saved.email || user?.email || "" };
  });
  const savedBuyerOk = (() => { const b = readBuyer(); return Boolean(b.fullName && PHONE_RE.test(b.phoneNumber || "") && EMAIL_RE.test(b.email || "")); })();
  const [editBuyer, setEditBuyer] = React.useState(!savedBuyerOk);
  const [res, setRes] = React.useState({ proEnds: null, message: "", paymentId: "" });
  const back = getPayReturn();

  React.useEffect(() => {
    let alive = true;
    import('../lib/portone').then(async m => {
      if (!alive) return;
      setMod(m);
      // 모바일: 결제사 페이지에서 돌아온 경우 이어서 확인
      if (m.isPayReturn()) {
        const pend = m.readPendingPay();
        if (pend) { const p = PASSES.find(x => x.id === pend.plan); if (p) setPass(p); setMethod(pend.method); }
        setStep("verify");
        try { const r = await m.finishRedirectPayment(); if (alive && r) { setRes({ proEnds: r.proEnds, message: "", paymentId: r.paymentId }); setStep("done"); window.dispatchEvent(new Event("sqlo-auth-changed")); } }
        catch (e) { if (alive) fail(e); }
      }
    });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const methodLabel = (mod?.PAY_METHODS || []).find(x => x.id === method)?.label || "";
  const needsBuyer = mod ? mod.needsBuyerInfo(method) : false;
  const buyerOk = !needsBuyer || Boolean(buyer.fullName.trim() && PHONE_RE.test(buyer.phoneNumber.trim()) && EMAIL_RE.test(buyer.email.trim()));
  const curEnd = user?.plan === "pro" && user?.proUntil ? user.proUntil : null;
  const startAt = curEnd || Date.now();
  const newEnd = startAt + pass.days * 864e5;

  const fail = (e) => {
    const kind = e?.kind || "fail";
    setRes(r => ({ ...r, message: e?.message || "", paymentId: e?.paymentId || "" }));
    setStep(kind === "cancel" ? "cancel" : kind === "pending" ? "pending" : kind === "login" ? "login" : "fail");
  };
  const pay = async () => {
    try { localStorage.setItem("sqlo_pay_method", method); } catch {}
    if (needsBuyer) saveBuyer(buyer);
    setStep("verify");
    try {
      const r = await mod.payPremium(pass.id, method,
        needsBuyer ? { fullName: buyer.fullName.trim(), phoneNumber: buyer.phoneNumber.trim().replace(/-/g, ""), email: buyer.email.trim() } : undefined,
        { onWindow: () => setStep("window"), onVerify: () => setStep("verify") });
      setRes({ proEnds: r.proEnds, message: "", paymentId: r.paymentId });
      setStep("done");
      window.dispatchEvent(new Event("sqlo-auth-changed")); // 상단 칩·마이페이지가 새 기간을 읽게
    } catch (e) { console.error(e); fail(e); }
  };
  const goBack = () => { const b = getPayReturn(); setPayReturn(null); onComplete(b || { route: "exams" }); };

  if (step === "window") return (
    <Center>
      <Title>결제창에서 결제를 마쳐 주세요</Title>
      <Sub>{methodLabel} 결제창이 열려 있어요. 결제를 마치면 이 화면으로 돌아와요.</Sub>
    </Center>
  );
  if (step === "verify") return (
    <Center>
      <Spinner/>
      <Title center>결제를 확인하고 있어요</Title>
      <Sub center>몇 초면 끝나요. 이 화면을 닫지 마세요.</Sub>
    </Center>
  );
  if (step === "done") return (
    <Center>
      <Title>프리미엄이 시작됐어요</Title>
      <Box>
        <Row k="이용권" v={pass.name}/>
        <Row k="이용 기간" v={res.proEnds ? `${fmtEnd(res.proEnds)}까지` : "마이페이지에서 확인"}/>
        <Row k="결제" v={`${won(pass.price)} · ${methodLabel}`} last/>
      </Box>
      <Btn size="lg" style={{ width: "100%", marginTop: 6 }} onClick={goBack}>{back?.label || "기출 풀러 가기"}</Btn>
      <Btn variant="ghost" size="lg" style={{ width: "100%" }} onClick={() => { setPayReturn(null); onComplete({ route: "mypage" }); }}>결제 내역·영수증 보기</Btn>
    </Center>
  );
  if (step === "cancel" || step === "fail") return (
    <Center>
      <Title>{step === "cancel" ? "결제를 취소했어요" : "결제가 완료되지 않았어요"}</Title>
      {step === "fail" && res.message && <Sub>{res.message}</Sub>}
      {(step === "cancel" || !res.message) && <Sub>결제된 금액은 없어요.</Sub>}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
        <Btn variant="ghost" size="lg" onClick={onCancel}>닫기</Btn>
        <Btn size="lg" onClick={() => setStep("checkout")}>다시 결제</Btn>
      </div>
    </Center>
  );
  if (step === "pending") return (
    <PendingView paymentId={res.paymentId} recheck={mod?.recheckPayment}
      onDone={(r) => { setRes({ proEnds: r.proEnds, message: "", paymentId: r.paymentId }); setStep("done"); window.dispatchEvent(new Event("sqlo-auth-changed")); }}
      onFail={fail} onMyPage={() => { setPayReturn(null); onComplete({ route: "mypage" }); }}/>
  );
  if (step === "login") return (
    <Center>
      <Title>다시 로그인해 주세요</Title>
      <Sub>{res.message || "로그인이 풀렸어요."}</Sub>
      <KakaoBtn onClick={() => loginThen({ route: "subscribe" })}>카카오로 로그인</KakaoBtn>
    </Center>
  );

  // 6 · 결제 확인
  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "28px 20px 88px" }}>
      <button onClick={onCancel} style={{ background: "none", border: 0, color: "var(--fg-3)", fontSize: 14, cursor: "pointer", padding: "8px 0", display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "inherit", marginBottom: 6 }}>
        <Ic.ArrowLeft size={15}/> 프리미엄 안내
      </button>
      <Title>결제 확인</Title>

      <Label>이용권</Label>
      <PassPicker pass={pass} onPick={(p) => { setPass(p); setSelectedPass(p.id); }} compact/>

      <Box style={{ marginTop: 12 }}>
        <Row k="상품" v={`프리미엄 ${pass.name}`}/>
        <Row k="이용 기간" v={curEnd ? `${fmtEnd(curEnd)} → ${fmtEnd(newEnd)}` : `지금 ~ ${fmtEnd(newEnd)}`}/>
        <Row k="금액" v={<>{won(pass.price)} <span style={{ fontSize: 12.5, color: "var(--fg-3)", fontWeight: 500 }}>부가세 포함</span></>} strong last/>
      </Box>
      {curEnd && <p style={{ fontSize: 13, color: "var(--fg-3)", margin: "8px 2px 0" }}>남은 기간 뒤에 {pass.days}일이 붙어요.</p>}

      <Label>결제 수단</Label>
      <div role="radiogroup" aria-label="결제 수단" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {(mod?.PAY_METHODS || FALLBACK_METHODS).map(m => {
          const sel = m.id === method;
          return (
            <button key={m.id} role="radio" aria-checked={sel} onClick={() => setMethod(m.id)} style={{
              display: "flex", alignItems: "center", gap: 12, minHeight: 58, padding: "0 16px", borderRadius: 14,
              fontFamily: "inherit", cursor: "pointer", textAlign: "left",
              background: sel ? "var(--point-050, var(--point-100))" : "var(--bg-card)",
              border: sel ? "2px solid var(--point-600)" : "1px solid var(--border-default)",
              margin: sel ? 0 : "1px 0", // 테두리 두께가 달라도 높이가 흔들리지 않게
            }}>
              <PayBadge id={m.id}/>
              <span style={{ flexGrow: 1, fontSize: 15.5, fontWeight: sel ? 700 : 600, color: "var(--fg-1)" }}>{m.id === "card" ? "신용·체크카드" : m.label}</span>
              <span aria-hidden style={{
                width: 22, height: 22, borderRadius: 999, flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center",
                background: sel ? "var(--point-600)" : "transparent", border: sel ? 0 : "2px solid var(--border-default)", color: "#fff",
              }}>{sel && <Ic.Check size={14}/>}</span>
            </button>
          );
        })}
      </div>

      {needsBuyer && (savedBuyerOk && !editBuyer ? (
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14, padding: "12px 16px", borderRadius: 12, background: "var(--bg-muted)", fontSize: 14 }}>
          <span style={{ flexGrow: 1, minWidth: 0, color: "var(--fg-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            결제자 · {buyer.fullName} · {maskPhone(buyer.phoneNumber)}
          </span>
          <button onClick={() => setEditBuyer(true)} style={{ border: 0, background: "none", color: "var(--fg-1)", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit", minHeight: 40, padding: "0 4px", textDecoration: "underline" }}>바꾸기</button>
        </div>
      ) : (
        <>
          <Label hint="결제사가 본인 확인과 영수증 발송에 써요">결제자 정보</Label>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { k: "fullName", l: "이름", type: "text", ac: "name", ph: "홍길동", ok: buyer.fullName.trim().length > 0, err: "이름을 입력해 주세요" },
              { k: "phoneNumber", l: "휴대폰 번호", type: "tel", ac: "tel", ph: "010-0000-0000", ok: PHONE_RE.test(buyer.phoneNumber.trim()), err: "010-1234-5678 처럼 입력해 주세요" },
              { k: "email", l: "이메일", type: "email", ac: "email", ph: "you@example.com", ok: EMAIL_RE.test(buyer.email.trim()), err: "이메일 주소를 확인해 주세요" },
            ].map(f => {
              const bad = buyer[f.k] !== "" && !f.ok;
              return (
                <label key={f.k} style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13.5, color: "var(--fg-2)", fontWeight: 600 }}>
                  {f.l}
                  <input type={f.type} inputMode={f.type === "tel" ? "numeric" : undefined} autoComplete={f.ac} placeholder={f.ph} value={buyer[f.k]}
                    onChange={e => setBuyer(b => ({ ...b, [f.k]: f.k === "phoneNumber" ? formatPhone(e.target.value) : e.target.value }))}
                    aria-invalid={bad}
                    style={{ height: 48, padding: "0 14px", borderRadius: 12, border: `1px solid ${bad ? "var(--wrong-border)" : "var(--border-default)"}`, background: "var(--bg-card)", color: "var(--fg-1)", fontSize: 16, fontFamily: "inherit", fontWeight: 500, width: "100%" }}/>
                  {bad && <span style={{ fontSize: 12.5, color: "var(--wrong-fg)", fontWeight: 500 }}>{f.err}</span>}
                </label>
              );
            })}
          </div>
        </>
      ))}

      <label style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 22, fontSize: 14, color: "var(--fg-2)", lineHeight: 1.6, cursor: "pointer", wordBreak: "keep-all" }}>
        <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} style={{ marginTop: 3, width: 18, height: 18, accentColor: "var(--point-600)", flexShrink: 0 }}/>
        <span>주문 내용과 <a href="/terms.html#refund" target="_blank" rel="noopener" style={{ color: "var(--fg-1)" }}>이용약관·환불 규정</a>을 확인했어요 <span style={{ color: "var(--fg-3)" }}>(필수)</span></span>
      </label>
      <p style={{ fontSize: 12.5, color: "var(--fg-3)", margin: "6px 0 0 28px", lineHeight: 1.55, wordBreak: "keep-all" }}>결제하면 바로 이용이 시작돼요. 중간에 환불하면 지난 날만큼 빼고 돌려드려요.</p>

      <Btn size="lg" style={{ width: "100%", marginTop: 16 }} onClick={pay} disabled={!mod || !agreed || !buyerOk}>{won(pass.price)} 결제하기</Btn>
      {!buyerOk && agreed && <p style={{ fontSize: 13, color: "var(--fg-3)", margin: "8px 0 0", textAlign: "center" }}>결제자 정보를 채우면 결제할 수 있어요</p>}
      {buyerOk && !agreed && <p style={{ fontSize: 13, color: "var(--fg-3)", margin: "8px 0 0", textAlign: "center" }}>위 내용을 확인하고 체크하면 결제할 수 있어요</p>}
    </div>
  );
};

// ---------- 시트 (휴대폰은 아래에서, PC 는 가운데) ---------------------------
export const Sheet = ({ onClose, children, label }) => {
  React.useEffect(() => {
    const k = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div onClick={onClose} className="sqlo-sheet-back" style={{ position: "fixed", inset: 0, background: "rgba(17,24,20,0.5)", zIndex: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div role="dialog" aria-modal="true" aria-label={label} onClick={e => e.stopPropagation()} className="sqlo-sheet" style={{
        width: "100%", maxWidth: 420, background: "var(--bg-card)", borderRadius: 18, padding: "24px 22px 20px",
        boxShadow: "var(--shadow-lg)", border: "1px solid var(--border-subtle)", position: "relative", display: "flex", flexDirection: "column", gap: 12,
      }}>
        <button onClick={onClose} aria-label="닫기" style={{ position: "absolute", top: 10, right: 10, width: 40, height: 40, border: 0, background: "transparent", cursor: "pointer", color: "var(--fg-3)", borderRadius: 8, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Ic.X size={18}/></button>
        {children}
      </div>
      <style>{`@media(max-width:600px){.sqlo-sheet-back{align-items:flex-end!important;padding:0!important}.sqlo-sheet{max-width:none!important;border-radius:20px 20px 0 0!important;padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))!important}}`}</style>
    </div>
  );
};
const SheetTitle = ({ children }) => <h2 style={{ fontSize: 20, fontWeight: 800, color: "var(--fg-1)", margin: "0 36px 0 0", lineHeight: 1.35, wordBreak: "keep-all" }}>{children}</h2>;
const SheetText = ({ children }) => <p style={{ fontSize: 14.5, color: "var(--fg-3)", lineHeight: 1.65, margin: 0, wordBreak: "keep-all" }}>{children}</p>;

// ---------- 3·4 · 로그인 안내 / 한도 다 씀 ----------------------------------
// variant: "not-logged-in" | "free-limit", target: 막힌 화면 {route, params, label}
export const Paywall = ({ variant, kind, info, target, onClose, onNavigate }) => {
  const toPremium = () => {
    const week = PASSES.find(p => p.id === "week");
    if (week) setSelectedPass(week.id);
    if (target) setPayReturn(target);
    onClose(); onNavigate("pricing");
  };
  if (variant === "not-logged-in") return (
    <Sheet onClose={onClose} label="로그인 안내">
      <SheetTitle>로그인하면 매일 무료로 풀 수 있어요</SheetTitle>
      <SheetText>기출·모의고사 하루 1회, 랜덤 퀴즈 30문제, 이론 3챕터. 푼 기록도 계정에 남아요.</SheetText>
      <div style={{ marginTop: 6 }}><KakaoBtn onClick={() => loginThen(target || { route: "home" })}>카카오로 로그인</KakaoBtn></div>
      <Btn variant="text" size="md" style={{ width: "100%" }} onClick={onClose}>다음에</Btn>
    </Sheet>
  );
  const isMock = kind === "mock";
  return (
    <Sheet onClose={onClose} label="오늘 무료를 다 씀">
      <SheetTitle>오늘 학습 한도에 도달했어요</SheetTitle>
      <SheetText>{isMock ? `오늘 무료 모의고사 ${LIMITS.mockDaily}문항을 모두 풀었어요. 0시에 다시 ${LIMITS.mockDaily}문항이 생겨요.` : "오늘 무료 기출 1회를 모두 풀었어요. 0시에 다시 1회가 생겨요."}</SheetText>
      <Box style={{ background: "var(--bg-muted)", border: 0 }}>
        <Row k="다시 생기기까지" v={<>{untilMidnight()} <span style={{ color: "var(--point-600)", marginLeft: 4 }}>{isMock ? `+${LIMITS.mockDaily}` : "+1"}</span></>} last/>
      </Box>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 8, marginTop: 4 }}>
        <Btn variant="ghost" size="lg" onClick={onClose}>닫기</Btn>
        <Btn size="lg" onClick={toPremium}>한도 없이 계속하기</Btn>
      </div>
    </Sheet>
  );
};

// ---------- 1·12 · 상단 칩 (오늘 남은 무료 / 프리미엄 D-day) ------------------
export const UsageBadge = ({ user, onNavigate }) => {
  const [u, setU] = React.useState(getUsage());
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const h = () => setU(getUsage());
    window.addEventListener("sqlo_usage_change", h);
    return () => window.removeEventListener("sqlo_usage_change", h);
  }, []);
  const chip = (bg, fg) => ({ display: "inline-flex", alignItems: "center", gap: 6, minHeight: 32, whiteSpace: "nowrap", padding: "4px 12px", background: bg, color: fg, borderRadius: 999, fontSize: 13, fontWeight: 700, border: 0, cursor: "pointer", fontFamily: "inherit" });
  if (user?.plan === "pro" && user?.proUntil) {
    return (
      <button onClick={() => onNavigate && onNavigate("mypage")} style={chip("var(--point-100)", "var(--point-600)")} title={`${fmtEnd(user.proUntil)}까지`}>
        프리미엄 D-{daysLeft(user.proUntil)}
      </button>
    );
  }
  const examLeft = Math.max(0, LIMITS.examDaily - (u.examsToday || []).length);
  const mockLeft = Math.max(0, LIMITS.mockDaily - (u.mockToday || 0));
  const empty = examLeft === 0 && mockLeft === 0;
  return (
    <>
      <button onClick={() => setOpen(true)} style={chip(empty ? "var(--wrong-bg)" : "var(--bg-muted)", empty ? "var(--wrong-fg)" : "var(--fg-2)")}>
        <Ic.Clock size={14}/> 오늘 무료 기출 {examLeft}회
      </button>
      {open && (
        <Sheet onClose={() => setOpen(false)} label="오늘 남은 무료">
          <SheetTitle>오늘 남은 무료</SheetTitle>
          <Box style={{ background: "var(--bg-muted)", border: 0 }}>
            <Row k="기출" v={<span style={{ color: examLeft ? "var(--fg-1)" : "var(--wrong-fg)" }}>{examLeft} / {LIMITS.examDaily}회</span>}/>
            <Row k="모의고사" v={<span style={{ color: mockLeft ? "var(--fg-1)" : "var(--wrong-fg)" }}>{mockLeft} / {LIMITS.mockDaily}문항</span>} last/>
          </Box>
          <SheetText>매일 0시에 다시 채워져요. 다음 충전까지 {untilMidnight()}.</SheetText>
          {onNavigate && <Btn variant="ghost" size="lg" style={{ width: "100%", marginTop: 4 }} onClick={() => { setOpen(false); onNavigate("pricing"); }}>한도 없이 학습하기</Btn>}
        </Sheet>
      )}
    </>
  );
};

// ---------- 14·15 · 끝나기 2일 전 / 끝난 뒤 안내 (한 번씩만) -------------------
const LAST_PRO_KEY = "sqlo_last_pro_until";
const NOTICE_KEY = "sqlo_pro_notice"; // 마지막으로 보여 준 안내 "soon:<ms>" | "ended:<ms>"
export const PremiumNotice = ({ user, onNavigate }) => {
  const [notice, setNotice] = React.useState(null); // {type, until}
  React.useEffect(() => {
    if (!user) return;
    try {
      const seen = localStorage.getItem(NOTICE_KEY) || "";
      const now = Date.now();
      if (user.plan === "pro" && user.proUntil) {
        localStorage.setItem(LAST_PRO_KEY, String(user.proUntil));
        if (user.proUntil - now <= 2 * 864e5 && seen !== `soon:${user.proUntil}`) setNotice({ type: "soon", until: user.proUntil });
      } else {
        const last = Number(localStorage.getItem(LAST_PRO_KEY) || 0);
        if (last && last <= now && seen !== `ended:${last}`) setNotice({ type: "ended", until: last });
      }
    } catch {}
  }, [user?.id, user?.plan, user?.proUntil]);
  if (!notice) return null;
  const close = () => { try { localStorage.setItem(NOTICE_KEY, `${notice.type}:${notice.until}`); } catch {} setNotice(null); };
  const extend = () => { close(); onNavigate("pricing"); };
  if (notice.type === "soon") return (
    <Sheet onClose={close} label="프리미엄 끝나는 날 안내">
      <SheetTitle>프리미엄이 {fmtDayLong(notice.until)}에 끝나요</SheetTitle>
      <SheetText>{fmtEnd(notice.until)}까지 쓸 수 있어요. 지금 늘리면 남은 기간 뒤에 이어져요.</SheetText>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 6 }}>
        <Btn variant="ghost" size="lg" onClick={close}>닫기</Btn>
        <Btn size="lg" onClick={extend}>기간 늘리기</Btn>
      </div>
    </Sheet>
  );
  return (
    <Sheet onClose={close} label="프리미엄 종료 안내">
      <SheetTitle>프리미엄 기간이 끝났어요</SheetTitle>
      <SheetText>지금부터는 하루 무료 한도로 풀 수 있어요. 푼 기록과 오답은 그대로 있어요.</SheetText>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 6 }}>
        <Btn variant="ghost" size="lg" onClick={close}>확인</Btn>
        <Btn size="lg" onClick={extend}>다시 이용하기</Btn>
      </div>
    </Sheet>
  );
};

export const sqloUsage = { getUsage, setUsage, incMock, markExamDone, checkLimit, LIMITS };
