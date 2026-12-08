// @ts-nocheck
import React from 'react';
import { Btn, Ic } from '../components/Atoms';
import { toastAfterReload } from '../components/Toast';
import { PREMIUM_EXAM_YEAR } from '../lib/gating';

// 프리미엄 안내·결제 흐름·한도 안내 — 화면 흐름은 docs/design/2026-12-07-payment-flow.md (번호 1~15)
// + 무료 한도 기록 (localStorage)

// ---------- 무료 한도 기록 (이 기기 localStorage, 매일 0시 = 기기 시간 기준 초기화) ----------
// 11-17 디자인 시안: 기출·모의고사 합쳐 하루 1회 · 이론 하루 3챕터 · 랜덤 퀴즈 하루 30문제
// 회차·챕터는 '여는 순간' 1회를 쓴다. 오늘 이미 연 회차·챕터는 다시 들어가도 안 센다.
export const USAGE_KEY = "sqlo_usage";
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };

export const LIMITS = {
  examDaily: 1,    // 기출·모의고사 합쳐 하루에 새로 여는 수
  theoryDaily: 3,  // 이론 하루 챕터 수
  quizDaily: 30,   // 랜덤 퀴즈 하루 문제 수
};

export const getUsage = () => {
  try {
    const u = JSON.parse(localStorage.getItem(USAGE_KEY)) || {};
    if (u.day !== todayStr()) return { day: todayStr(), examsToday: [], theoryToday: [], quizToday: 0 };
    return { day: u.day, examsToday: u.examsToday || [], theoryToday: u.theoryToday || [], quizToday: u.quizToday || 0 };
  } catch { return { day: todayStr(), examsToday: [], theoryToday: [], quizToday: 0 }; }
};
export const setUsage = (u) => {
  try { localStorage.setItem(USAGE_KEY, JSON.stringify(u)); } catch {}
  try { window.dispatchEvent(new Event("sqlo_usage_change")); } catch {}
};
// kind: "exam"(id=round-NN) | "mock" | "theory"(id=챕터) | "quiz"
const poolOf = (kind) => kind === "theory" ? { field: "theoryToday", total: LIMITS.theoryDaily } : { field: "examsToday", total: LIMITS.examDaily };
const keyOf = (kind, id) => kind === "mock" ? "mock" : String(id || "");
export const freeLeft = (u = getUsage()) => ({
  exam: Math.max(0, LIMITS.examDaily - u.examsToday.length),
  theory: Math.max(0, LIMITS.theoryDaily - u.theoryToday.length),
  quiz: Math.max(0, LIMITS.quizDaily - u.quizToday),
});
/** {canUse, left, total, opened?, needsConfirm?} — 프리미엄이면 늘 canUse */
export const checkLimit = (kind, user, id) => {
  if (user?.plan === "pro") return { canUse: true };
  const u = getUsage();
  if (kind === "quiz") { const left = freeLeft(u).quiz; return { canUse: left > 0, left, total: LIMITS.quizDaily, used: u.quizToday }; }
  const { field, total } = poolOf(kind);
  if (u[field].includes(keyOf(kind, id))) return { canUse: true, opened: true };
  const left = Math.max(0, total - u[field].length);
  return { canUse: left > 0, left, total, needsConfirm: left > 0 };
};
export const useFree = (kind, id) => {
  const u = getUsage(); const { field } = poolOf(kind); const k = keyOf(kind, id);
  if (!u[field].includes(k)) u[field].push(k);
  setUsage(u);
};
export const incQuiz = () => { const u = getUsage(); u.quizToday += 1; setUsage(u); return u.quizToday; };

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
  { t: `${PREMIUM_EXAM_YEAR}년 기출`, free: "—", pro: "모두" },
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

// ---------- 심사용 로그인 (/review-login) — 결제대행사 사전심사 동안만 서버에서 켠다 ----------
export const ReviewLoginScreen = ({ user, onDone }) => {
  const [id, setId] = React.useState("");
  const [pw, setPw] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [err, setErr] = React.useState(false);
  React.useEffect(() => { if (user) onDone(); }, [user]);
  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setErr(false);
    const { signInWithPassword } = await import('../lib/auth');
    const ok = await signInWithPassword(id.trim(), pw);
    setBusy(false);
    if (!ok) setErr(true);
  };
  const input = { height: 48, padding: "0 14px", borderRadius: 12, border: "1px solid var(--border-default)", background: "var(--bg-card)", color: "var(--fg-1)", fontSize: 16, fontFamily: "inherit", fontWeight: 500, width: "100%" };
  const label = { display: "flex", flexDirection: "column", gap: 6, fontSize: 13.5, color: "var(--fg-2)", fontWeight: 600 };
  return (
    <form onSubmit={submit} style={{ maxWidth: 400, margin: "0 auto", padding: "48px 20px 88px", display: "flex", flexDirection: "column", gap: 14 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: "var(--fg-1)", margin: "0 0 8px", letterSpacing: "-0.02em" }}>로그인</h1>
      <label style={label}>아이디<input style={input} autoComplete="username" value={id} onChange={e => setId(e.target.value)}/></label>
      <label style={label}>비밀번호<input style={input} type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)}/></label>
      {err && <span role="alert" style={{ fontSize: 13, color: "var(--wrong-fg)" }}>아이디 또는 비밀번호가 맞지 않아요</span>}
      <Btn size="lg" style={{ width: "100%", marginTop: 6 }} disabled={busy || !id || !pw}>로그인</Btn>
    </form>
  );
};

// ---------- 5 · 프리미엄 안내 ---------------------------------------------
export const PricingScreen = ({ onNavigate, user, loginEnabled = true, onSubscribe }) => {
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
          지금 프리미엄을 이용 중이에요 · {fmtEnd(user.proUntil)}까지 ({daysLeft(user.proUntil)}일 남음)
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

      <div style={{ marginTop: 22 }}>
        {user
          ? <Btn size="lg" style={{ width: "100%" }} onClick={buy}>{isPro ? `${pass.name}으로 기간 늘리기` : "한도 없이 학습하기"}</Btn>
          : loginEnabled
            ? <KakaoBtn onClick={buy}>카카오로 로그인하고 결제</KakaoBtn>
            : <Btn size="lg" style={{ width: "100%" }} onClick={() => onNavigate("review-login")}>로그인하고 결제</Btn>}
        <p style={{ fontSize: 13, color: "var(--fg-3)", textAlign: "center", margin: "10px 0 0" }}>{pass.name} {won(pass.price)} · 부가세 포함</p>
      </div>

      <h2 style={{ fontSize: 17, fontWeight: 700, color: "var(--fg-1)", margin: "44px 0 12px" }}>자주 묻는 질문</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { q: "정기결제인가요?", a: "아니요. 한 번 결제하면 끝이라 해지할 필요가 없어요." },
          { q: "쓰는 중에 기간을 늘릴 수 있나요?", a: "네. 남은 기간 바로 뒤에 이어져요. 12월 14일까지 쓰는 중에 7일권을 사면 12월 21일까지 쓸 수 있어요." },
          { q: "어떤 결제 수단을 쓸 수 있나요?", a: "카카오페이, 네이버페이, 신용·체크카드로 결제할 수 있어요." },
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
  const check = React.useCallback(async (manual) => {
    if (!recheck || !paymentId) return;
    if (manual) setBusy(true);
    try { onDone(await recheck(paymentId)); }
    catch (e) { if (e?.kind && e.kind !== "pending") onFail(e); }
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
        10분이 지나도 그대로면 주문번호로 문의해 주세요.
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
const saveBuyer = (b) => { try { localStorage.setItem(BUYER_KEY, JSON.stringify({ phoneNumber: b.phoneNumber.trim(), email: b.email.trim() })); } catch {} };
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
    // 이름은 묻지 않고 카카오 프로필 이름을 결제사에 넘긴다 (이니시스는 이름 칸이 비면 결제창을 안 연다)
    // 닉네임이 없으면(로그인 기본값 양파학습자) 김양파로 넘긴다
    return { fullName: (user?.name && user.name !== "양파학습자") ? user.name : "김양파", phoneNumber: saved.phoneNumber || "", email: saved.email || user?.email || "" };
  });
  const [editBuyer, setEditBuyer] = React.useState(false);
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
  const fields = mod ? mod.buyerFields(method) : [];
  const needsBuyer = fields.length > 0;
  const fieldOk = (b, k) => k === "fullName" ? Boolean((b[k] || "").trim()) : k === "phoneNumber" ? PHONE_RE.test((b[k] || "").trim()) : EMAIL_RE.test((b[k] || "").trim());
  const buyerOk = fields.every(k => fieldOk(buyer, k));
  const askFields = fields.filter(k => k !== "fullName"); // 화면에서 실제로 묻는 칸 (PC 이니시스: 휴대폰·이메일)
  const savedBuyerOk = askFields.length > 0 && askFields.every(k => fieldOk(readBuyer(), k));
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
        needsBuyer ? {
          fullName: buyer.fullName.trim(),
          ...(fields.includes("phoneNumber") ? { phoneNumber: buyer.phoneNumber.trim().replace(/-/g, "") } : {}),
          ...(EMAIL_RE.test(buyer.email.trim()) ? { email: buyer.email.trim() } : {}),
        } : undefined,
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
    </Center>
  );
  if (step === "verify") return (
    <Center>
      <Spinner/>
      <Title center>결제를 확인하고 있어요</Title>
    </Center>
  );
  if (step === "done") return (
    <Center>
      <Title>결제가 완료됐어요</Title>
      <Box>
        <Row k="이용권" v={pass.name}/>
        <Row k="이용 기간" v={res.proEnds ? `${fmtEnd(res.proEnds)}까지` : "마이페이지에서 확인"}/>
        <Row k="결제" v={`${won(pass.price)} · ${methodLabel}`} last/>
      </Box>
      <Btn size="lg" style={{ width: "100%", marginTop: 6 }} onClick={goBack}>학습 이어가기</Btn>
      <Btn variant="ghost" size="lg" style={{ width: "100%" }} onClick={() => { setPayReturn(null); onComplete({ route: "mypage" }); }}>결제 내역·영수증 보기</Btn>
    </Center>
  );
  if (step === "cancel" || step === "fail") return (
    <Center>
      <Title>결제가 완료되지 않았어요</Title>
      {step === "fail" && res.message && <Sub>{res.message}</Sub>}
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

      {askFields.length > 0 && (savedBuyerOk && !editBuyer ? (
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14, padding: "12px 16px", borderRadius: 12, background: "var(--bg-muted)", fontSize: 14 }}>
          <span style={{ flexGrow: 1, minWidth: 0, color: "var(--fg-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            결제자 · {maskPhone(buyer.phoneNumber)} · {buyer.email}
          </span>
          <button onClick={() => setEditBuyer(true)} style={{ border: 0, background: "none", color: "var(--fg-1)", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit", minHeight: 40, padding: "0 4px", textDecoration: "underline" }}>바꾸기</button>
        </div>
      ) : (
        <>
          <Label>결제자 정보</Label>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { k: "phoneNumber", l: "휴대폰 번호", type: "tel", ac: "tel", ph: "010-0000-0000", ok: PHONE_RE.test(buyer.phoneNumber.trim()), err: "010-1234-5678 처럼 입력해 주세요" },
              { k: "email", l: "이메일", type: "email", ac: "email", ph: "you@example.com", ok: EMAIL_RE.test(buyer.email.trim()), err: "이메일 주소를 확인해 주세요" },
            ].filter(f => askFields.includes(f.k)).map(f => {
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
        <span>주문 내용과 <a href="/terms.html#premium" target="_blank" rel="noopener" style={{ color: "var(--fg-1)" }}>이용약관</a>, 청약철회 제한을 확인했어요 <span style={{ color: "var(--fg-3)" }}>(필수)</span></span>
      </label>

      <Btn size="lg" style={{ width: "100%", marginTop: 16 }} onClick={pay} disabled={!mod || !agreed || !buyerOk}>{won(pass.price)} 결제하기</Btn>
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

// ---------- 무료 한도 시트 (11-17 시안 ④-1·⑤·⑥·⑥-1) ----------------------
/** 프리미엄 전용 표시 (지난 연도 기출 등) */
export const DiamondIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 18 3-18"/></svg>
);
export const PremiumTag = () => (
  <span role="img" aria-label="프리미엄" title="프리미엄" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: 999, background: "var(--info-bg, #E9F0F6)", color: "var(--info-fg, #2F5D80)" }}>
    <DiamondIcon size={14}/>
  </span>
);
const TicketIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" strokeDasharray="2 2"/></svg>
);
const KIND_ICON = {
  exam: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>,
  theory: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>,
  quiz: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>,
};
KIND_ICON.mock = KIND_ICON.exam;
const IconDot = ({ tone, children }) => (
  <span style={{ alignSelf: "center", width: 56, height: 56, borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center",
    background: tone === "warn" ? "var(--wrong-bg)" : "var(--point-050)", color: tone === "warn" ? "var(--wrong-fg)" : "var(--point-600)" }}>{children}</span>
);
const Pill = ({ children, label }) => (
  <span aria-label={label} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 16px", borderRadius: 999, background: "var(--bg-muted)", fontSize: 15, color: "var(--fg-1)" }}>{children}</span>
);
const CenterTitle = ({ children }) => <h2 style={{ fontSize: 20, fontWeight: 800, color: "var(--fg-1)", margin: 0, textAlign: "center", wordBreak: "keep-all" }}>{children}</h2>;
const REFILL = { exam: LIMITS.examDaily, mock: LIMITS.examDaily, theory: LIMITS.theoryDaily, quiz: LIMITS.quizDaily };

// variant: "not-logged-in" | "confirm"(무료 1회를 써서 열기) | "free-limit"
// kind: "exam" | "mock" | "theory" | "quiz", target: 막힌 화면 {route, params, label}
export const Paywall = ({ variant, kind, info, target, onOpen, onClose, onNavigate }) => {
  const toPremium = () => {
    const week = PASSES.find(p => p.id === "week");
    if (week) setSelectedPass(week.id);
    if (target) setPayReturn(target);
    onClose(); onNavigate("pricing");
  };
  if (variant === "not-logged-in") return (
    <Sheet onClose={onClose} label="로그인 안내">
      <SheetTitle>로그인하면 매일 무료로 풀 수 있어요</SheetTitle>
      <SheetText>기출·모의고사 하루 1회, 이론 3챕터, 랜덤 퀴즈 30문제</SheetText>
      <div style={{ marginTop: 6 }}><KakaoBtn onClick={() => loginThen(target || { route: "home" })}>카카오로 로그인</KakaoBtn></div>
    </Sheet>
  );
  const two = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 6 };
  if (variant === "premium") return (
    <Sheet onClose={onClose} label="최신 기출 안내">
      <IconDot><DiamondIcon size={28}/></IconDot>
      <CenterTitle>최신 기출은 이용권을 구매해<br/>풀어볼 수 있어요</CenterTitle>
      <Btn size="lg" style={{ width: "100%", marginTop: 6 }} onClick={toPremium}>구매하기</Btn>
    </Sheet>
  );
  if (variant === "confirm") {
    const left = info?.left ?? 1;
    return (
      <Sheet onClose={onClose} label="무료로 열기">
        <IconDot>{KIND_ICON[kind] || KIND_ICON.exam}</IconDot>
        <CenterTitle>{target?.title || target?.label}</CenterTitle>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Pill label={`무료 ${left}회에서 ${left - 1}회로`}>
            <span style={{ color: "var(--point-600)", display: "inline-flex" }}><TicketIcon/></span>
            <span style={{ color: "var(--fg-3)" }}>무료</span><strong>{left}</strong>
            <span aria-hidden style={{ color: "var(--fg-4)" }}>→</span>
            <strong style={{ color: "var(--wrong-fg)" }}>{left - 1}</strong>
          </Pill>
        </div>
        <div style={two}>
          <Btn variant="ghost" size="lg" onClick={toPremium}>한도 없이 학습하기</Btn>
          <Btn size="lg" onClick={() => { onClose(); onOpen && onOpen(); }}>열기</Btn>
        </div>
      </Sheet>
    );
  }
  return (
    <Sheet onClose={onClose} label="오늘 무료 학습 완료">
      <IconDot>{KIND_ICON[kind] || KIND_ICON.exam}</IconDot>
      <CenterTitle>오늘 무료 학습을 모두 마쳤어요</CenterTitle>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
        {kind === "quiz" && <Pill><span style={{ color: "var(--fg-3)" }}>푼 문제</span><strong>{info?.used ?? LIMITS.quizDaily}</strong></Pill>}
        <Pill label={`0시에 ${REFILL[kind] || 1} 충전`}>
          <span style={{ color: "var(--point-600)", display: "inline-flex" }}><Ic.Clock size={18}/></span>
          <span style={{ color: "var(--fg-3)" }}>00:00</span><strong>+{REFILL[kind] || 1}</strong>
        </Pill>
      </div>
      <Btn size="lg" style={{ width: "100%", marginTop: 6 }} onClick={toPremium}>이용권으로 이어서 풀기</Btn>
    </Sheet>
  );
};

// ---------- 무료 배지 + 오늘 무료 시트 / 프리미엄 D-day ------------------------
export const UsageBadge = ({ user, onNavigate }) => {
  const [u, setU] = React.useState(getUsage);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const h = () => setU(getUsage());
    window.addEventListener("sqlo_usage_change", h);
    return () => window.removeEventListener("sqlo_usage_change", h);
  }, []);
  const chip = { display: "inline-flex", alignItems: "center", gap: 5, minHeight: 32, whiteSpace: "nowrap", padding: "4px 12px", borderRadius: 999, fontSize: 13, fontWeight: 700, border: "1px solid transparent", cursor: "pointer", fontFamily: "inherit" };
  if (user?.plan === "pro" && user?.proUntil) {
    return (
      <button onClick={() => onNavigate && onNavigate("mypage")} style={{ ...chip, background: "var(--point-100)", color: "var(--point-600)" }} title={`${fmtEnd(user.proUntil)}까지`}>
        프리미엄 D-{daysLeft(user.proUntil)}
      </button>
    );
  }
  const left = freeLeft(u);
  const rows = [
    { k: "기출·모의고사", icon: KIND_ICON.exam, n: left.exam, total: LIMITS.examDaily },
    { k: "이론", icon: KIND_ICON.theory, n: left.theory, total: LIMITS.theoryDaily },
    { k: "랜덤 퀴즈", icon: KIND_ICON.quiz, n: left.quiz, total: LIMITS.quizDaily },
  ];
  return (
    <>
      <button onClick={() => setOpen(true)} aria-label={`오늘 무료 ${left.exam}회, 자세히 보기`} style={{ ...chip, background: "var(--wrong-bg)", color: "var(--wrong-fg)", borderColor: "var(--wrong-border, transparent)" }}>
        <TicketIcon size={16}/>무료 {left.exam}
      </button>
      {open && (
        <Sheet onClose={() => setOpen(false)} label="오늘 무료">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginRight: 36 }}>
            <SheetTitle>오늘 무료</SheetTitle>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, color: "var(--fg-3)" }}><Ic.Clock size={15}/>00:00 충전</span>
          </div>
          <div style={{ background: "var(--bg-muted)", borderRadius: 12, overflow: "hidden" }}>
            {rows.map((r, i) => (
              <div key={r.k} style={{ minHeight: 56, padding: "0 16px", display: "flex", alignItems: "center", gap: 12, borderTop: i ? "1px solid var(--border-subtle)" : 0 }}>
                <span style={{ display: "inline-flex", color: r.n ? "var(--point-600)" : "var(--wrong-fg)", transform: "scale(0.72)", margin: "-4px" }}>{r.icon}</span>
                <span style={{ flexGrow: 1, fontSize: 15, color: "var(--fg-1)" }}>{r.k}</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: r.n ? "var(--fg-1)" : "var(--wrong-fg)" }}>{r.n}<span style={{ fontSize: 13, fontWeight: 500, color: "var(--fg-4)" }}> / {r.total}</span></span>
              </div>
            ))}
          </div>
          {onNavigate && <Btn size="lg" style={{ width: "100%", marginTop: 4 }} onClick={() => { setOpen(false); onNavigate("pricing"); }}>한도 없이 학습하기</Btn>}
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
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 6 }}>
        <Btn variant="ghost" size="lg" onClick={close}>닫기</Btn>
        <Btn size="lg" onClick={extend}>기간 늘리기</Btn>
      </div>
    </Sheet>
  );
  return (
    <Sheet onClose={close} label="프리미엄 종료 안내">
      <SheetTitle>프리미엄 기간이 끝났어요</SheetTitle>
      <SheetText>지금부터는 하루 무료 한도로 풀 수 있어요.</SheetText>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 6 }}>
        <Btn variant="ghost" size="lg" onClick={close}>확인</Btn>
        <Btn size="lg" onClick={extend}>다시 이용하기</Btn>
      </div>
    </Sheet>
  );
};

export const sqloUsage = { getUsage, setUsage, checkLimit, useFree, incQuiz, freeLeft, LIMITS };
