// @ts-nocheck
import React from 'react';
import { Btn, Tag, Ic, Mascot, MascotGuide, OnionMark, Progress, Divider, CodeBlock, highlightSQL } from '../components/Atoms';
import { ProviderBtn, GoogleGlyph, KakaoGlyph, NaverGlyph } from './LoginScreen';

// PricingScreen — 무료 vs 프리미엄(7일·30일 이용권) 비교 + 결제 흐름
// + Paywall modals (logged-in / not-logged-in variants)
// + Usage helpers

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
  { id: "week",  days: 7,  price: 5500 },
  { id: "month", days: 30, price: 9900, badge: "추천" },
];
const PASS_KEY = "sqlo_pass";
export const getSelectedPass = () => {
  try { const v = sessionStorage.getItem(PASS_KEY); return PASSES.find(p => p.id === v) || PASSES[1]; } catch { return PASSES[1]; }
};
const setSelectedPass = (id) => { try { sessionStorage.setItem(PASS_KEY, id); } catch {} };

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


// ---------- Plan constants -----------------------------------------------
// 혜택 비교 (11-17 디자인 시안 '프리미엄' 표 기준)
export const PLANS = [
  {
    id: "free",
    name: "무료",
    tagline: "매일 조금씩, 00:00 에 충전",
    features: [
      {t: "이론 학습", on: true, hint: "하루 3챕터"},
      {t: "기출·모의고사", on: true, hint: "하루 1회"},
      {t: "랜덤 퀴즈", on: true, hint: "하루 30문제"},
      {t: "광고 없이 학습", on: false},
    ],
    ctaHint: "현재 플랜",
  },
  {
    id: "pro",
    name: "프리미엄",
    tagline: "한도 없이, 합격할 때까지",
    features: [
      {t: "이론 학습", on: true, hint: "무제한"},
      {t: "기출·모의고사", on: true, hint: "무제한"},
      {t: "랜덤 퀴즈", on: true, hint: "무제한"},
      {t: "광고 없이 학습", on: true},
    ],
    ctaHint: "시작하기",
  },
];

// ---------- PricingScreen -------------------------------------------------
export const PricingScreen = ({onNavigate, user, onSubscribe, onCancel}) => {
  const currentPlan = user?.plan || "free";
  const [showCancel, setShowCancel] = React.useState(false);
  const [pass, setPass] = React.useState(getSelectedPass);
  const [pg, setPg] = React.useState({ needsBuyerInfo: false, label: "카카오페이" });
  const [buyer, setBuyer] = React.useState({ fullName: user?.name || "", phoneNumber: "", email: user?.email || "" });
  React.useEffect(() => {
    import('../lib/portone').then(m => setPg({ needsBuyerInfo: m.needsBuyerInfo, label: m.PG === 'inicis' ? "카드 · 간편결제" : "카카오페이" }));
  }, []);
  const buyerOk = !pg.needsBuyerInfo || Boolean(buyer.fullName.trim() && /^01[0-9]-?\d{3,4}-?\d{4}$/.test(buyer.phoneNumber.trim()) && /^\S+@\S+\.\S+$/.test(buyer.email.trim()));
  const choosePass = (p) => { setPass(p); setSelectedPass(p.id); };

  return (
    <div style={{maxWidth:1080, margin:"0 auto", padding:"40px 28px 80px"}}>
      <div style={{textAlign:"center", marginBottom:40}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,color:"var(--point-600)",fontSize:12,fontWeight:700,letterSpacing:"0.04em"}}>
          <Ic.Sparkles size={14}/> 요금제
        </div>
        <h1 style={{fontSize:40,fontWeight:800,color:"var(--fg-1)",margin:"10px 0 10px",letterSpacing:"-0.025em"}}>
          합격할 때까지, <span style={{color:"var(--point-600)"}}>한 겹씩</span>
        </h1>
        <p style={{fontSize:15,color:"var(--fg-3)",margin:0,lineHeight:1.6}}>
          매일 무료로 조금씩. 한도 없이 달리고 싶을 땐 프리미엄으로.
        </p>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))", gap:20, maxWidth:800, margin:"0 auto"}}>
        {PLANS.map(p => {
          const isCurrent = p.id === currentPlan;
          const isPro = p.id === "pro";
          return (
            <div key={p.id} style={{
              background:"var(--bg-card)",
              border: isPro ? "2px solid var(--point-600)" : "1px solid var(--border-subtle)",
              borderRadius: 20, padding: "32px 28px 28px",
              boxShadow: isPro ? "var(--shadow-lg)" : "var(--shadow-sm)",
              position: "relative", display:"flex", flexDirection:"column",
            }}>
              {isCurrent && (
                <div style={{
                  position:"absolute", top:16, right:16,
                  background:"var(--point-100)", color:"var(--point-600)", fontSize:11, fontWeight:700,
                  padding:"4px 10px", borderRadius:999, display:"inline-flex",alignItems:"center",gap:4,
                }}><Ic.Check size={12}/> 현재 플랜</div>
              )}
              <div style={{fontSize:18,fontWeight:800,color:"var(--fg-1)",marginBottom:4}}>{p.name}</div>
              <div style={{fontSize:13,color:"var(--fg-3)",marginBottom:20}}>{p.tagline}</div>
              {isPro ? (
                <div role="radiogroup" aria-label="이용 기간" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
                  {PASSES.map(ps => {
                    const sel = ps.id === pass.id;
                    return (
                      <button key={ps.id} role="radio" aria-checked={sel} onClick={()=>choosePass(ps)} style={{
                        position:"relative", textAlign:"left", padding:"12px 14px", borderRadius:12, cursor:"pointer", fontFamily:"inherit",
                        background: sel ? "var(--point-100)" : "var(--bg-card)",
                        border: sel ? "2px solid var(--point-600)" : "1px solid var(--border-default)",
                        display:"flex", flexDirection:"column", gap:6,
                      }}>
                        <span style={{fontSize:13,fontWeight:sel?700:500,color: sel ? "var(--point-600)" : "var(--fg-3)"}}>
                          {ps.days}일{ps.badge && <span style={{marginLeft:6,fontSize:10.5,fontWeight:700,color:"#fff",background:"var(--point-600)",padding:"2px 7px",borderRadius:999}}>{ps.badge}</span>}
                        </span>
                        <span style={{fontSize:22,fontWeight:800,color:"var(--fg-1)",letterSpacing:"-0.02em",fontFamily:"var(--font-mono)"}}>₩{ps.price.toLocaleString()}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div style={{display:"flex",alignItems:"baseline",gap:6,marginBottom:4}}>
                  <span style={{fontSize:40,fontWeight:800,color:"var(--fg-1)",letterSpacing:"-0.03em",fontFamily:"var(--font-mono)"}}>₩0</span>
                </div>
              )}
              <div style={{fontSize:12,color:"var(--fg-3)",marginBottom:22}}>{isPro ? "부가세 포함 · 카카오페이 · 자동 결제 없음" : "평생 무료"}</div>

              <div style={{marginBottom:22}}>
                {isCurrent ? (
                  p.id === "pro" ? (
                    <Btn variant="ghost" size="lg" style={{width:"100%"}} disabled>
                      {user?.proUntil ? `${new Date(user.proUntil).toLocaleDateString("ko")}까지 이용 중` : "이용 중"}
                    </Btn>
                  ) : (
                    <Btn variant="ghost" size="lg" style={{width:"100%"}} disabled>{p.ctaHint}</Btn>
                  )
                ) : p.id === "pro" ? (
                  <Btn size="lg" style={{width:"100%"}} onClick={()=>onSubscribe(pass.id)} iconRight={<Ic.ArrowRight size={14}/>}>
                    {user ? `프리미엄 ${pass.days}일 시작하기` : "카카오로 로그인하고 결제"}
                  </Btn>
                ) : (
                  <Btn variant="outline" size="lg" style={{width:"100%"}} onClick={()=>onCancel && onCancel()}>
                    무료 플랜 유지
                  </Btn>
                )}
              </div>

              <ul style={{listStyle:"none",margin:0,padding:0,display:"flex",flexDirection:"column",gap:10}}>
                {p.features.map((f,i)=>(
                  <li key={i} style={{display:"flex",gap:10,alignItems:"flex-start",fontSize:13.5,color: f.on ? "var(--fg-2)" : "var(--fg-4)",lineHeight:1.5}}>
                    <span style={{
                      flexShrink:0, width:18, height:18, borderRadius:"50%",
                      background: f.on ? "var(--point-100)" : "var(--bg-muted)",
                      color: f.on ? "var(--point-600)" : "var(--fg-4)",
                      display:"flex",alignItems:"center",justifyContent:"center",marginTop:1,
                    }}>
                      {f.on ? <Ic.Check size={12}/> : <Ic.X size={12}/>}
                    </span>
                    <span>
                      {f.t}
                      {f.hint && <span style={{color:"var(--fg-4)",fontSize:12,marginLeft:6}}>· {f.hint}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div style={{marginTop:56, maxWidth:720, margin:"56px auto 0"}}>
        <h3 style={{fontSize:18,fontWeight:700,color:"var(--fg-1)",margin:"0 0 16px",textAlign:"center"}}>자주 묻는 질문</h3>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {[
            {q:"자동으로 다시 결제되나요?", a:"아니요. 프리미엄은 7일·30일 이용권이라 기간이 끝나면 무료 플랜으로 돌아가고, 추가 결제는 없어요. 기간이 남았을 때 다시 구매하면 남은 기간 뒤로 이어져요."},
            {q:"합격 후에도 계속 결제되나요?", a:"아니요. 자동 결제가 없어서 따로 해지할 필요가 없어요."},
            {q:"무료 플랜으로도 합격할 수 있나요?", a:"매일 이론 3챕터, 기출·모의고사 1회, 랜덤 퀴즈 30문제를 무료로 풀 수 있어요. 시험이 가까워 몰아서 풀고 싶을 때 프리미엄을 쓰면 좋아요."},
            {q:"결제를 취소하고 싶어요", a:"마이페이지의 문의·오류 제보로 연락 주시면 관련 법령에 따라 처리해 드려요."},
          ].map((f,i)=>(
            <details key={i} style={{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,padding:"14px 18px",cursor:"pointer"}}>
              <summary style={{fontSize:14,fontWeight:600,color:"var(--fg-1)",listStyle:"none",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span>{f.q}</span>
                <Ic.ChevronDown size={16}/>
              </summary>
              <div style={{fontSize:13.5,color:"var(--fg-3)",marginTop:10,lineHeight:1.7}}>{f.a}</div>
            </details>
          ))}
        </div>
      </div>

      {showCancel && (
        <ConfirmModal
          title="구독을 해지할까요?"
          body="이용 기간이 끝날 때까지 프리미엄 혜택을 계속 사용할 수 있어요. 학습 데이터는 그대로 유지됩니다."
          confirmLabel="해지하기" danger
          cancelLabel="유지하기"
          onConfirm={()=>{ setShowCancel(false); onCancel && onCancel(); }}
          onClose={()=>setShowCancel(false)}
        />
      )}
    </div>
  );
};

// ---------- Subscribe flow (mock Stripe/Toss-like checkout) ---------------
export const SubscribeFlow = ({user, onComplete, onCancel}) => {
  const [step, setStep] = React.useState("checkout"); // checkout | processing | success | error
  const [card, setCard] = React.useState({number:"", name:"", expiry:"", cvc:""});
  const [method, setMethod] = React.useState("kakao");
  const [errorMsg, setErrorMsg] = React.useState("");
  const [agreed, setAgreed] = React.useState(false);
  const [pass, setPass] = React.useState(getSelectedPass);
  const [pg, setPg] = React.useState({ needsBuyerInfo: false, label: "카카오페이" });
  const [buyer, setBuyer] = React.useState({ fullName: user?.name || "", phoneNumber: "", email: user?.email || "" });
  React.useEffect(() => {
    import('../lib/portone').then(m => setPg({ needsBuyerInfo: m.needsBuyerInfo, label: m.PG === 'inicis' ? "카드 · 간편결제" : "카카오페이" }));
  }, []);
  const buyerOk = !pg.needsBuyerInfo || Boolean(buyer.fullName.trim() && /^01[0-9]-?\d{3,4}-?\d{4}$/.test(buyer.phoneNumber.trim()) && /^\S+@\S+\.\S+$/.test(buyer.email.trim()));
  const [proEnds, setProEnds] = React.useState(null);

  const pay = async () => {
    setStep("processing");
    try {
      const { payProWithKakao, portoneConfigured } = await import('../lib/portone');
      if (!portoneConfigured) {
        throw new Error('결제가 아직 연결되지 않았어요.');
      }
      const r = await payProWithKakao(pass.id, pg.needsBuyerInfo ? { fullName: buyer.fullName.trim(), phoneNumber: buyer.phoneNumber.trim().replace(/-/g, ""), email: buyer.email.trim() } : undefined);
      setProEnds(r?.proEnds || null);
      setStep("success");
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err?.message || "결제 중 오류가 발생했어요.");
      setStep("error");
    }
  };

  if (step === "error") {
    return (
      <div style={{maxWidth:520,margin:"80px auto",padding:"0 24px",textAlign:"center"}}>
        <div style={{width:72,height:72,borderRadius:"50%",background:"var(--wrong-bg)",color:"var(--wrong-fg)",display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
          <Ic.X size={36}/>
        </div>
        <h1 style={{fontSize:24,fontWeight:800,color:"var(--fg-1)",margin:"0 0 10px"}}>결제 실패</h1>
        <p style={{fontSize:14,color:"var(--fg-3)",margin:"0 0 24px"}}>{errorMsg}</p>
        <Btn onClick={() => setStep("checkout")}>다시 시도</Btn>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div style={{maxWidth:520,margin:"80px auto",padding:"0 24px",textAlign:"center"}}>
        <div style={{
          width:80,height:80,borderRadius:"50%",background:"var(--point-100)",color:"var(--point-600)",
          display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:20,
        }}><Ic.Check size={40}/></div>
        <h1 style={{fontSize:30,fontWeight:800,color:"var(--fg-1)",margin:"0 0 10px",letterSpacing:"-0.02em"}}>결제가 완료됐어요</h1>
        <p style={{fontSize:15,color:"var(--fg-3)",lineHeight:1.7,margin:"0 0 28px"}}>
          {user?.name}님, 이제 한도 없이 학습할 수 있어요.<br/>
          {proEnds && <>이용 기간: <b style={{color:"var(--fg-1)"}}>{new Date(proEnds).toLocaleDateString("ko")}</b>까지 · 자동으로 다시 결제되지 않아요</>}
        </p>
        <Btn size="lg" onClick={onComplete} iconRight={<Ic.ArrowRight size={14}/>}>학습 계속하기</Btn>
      </div>
    );
  }

  if (step === "processing") {
    return (
      <div style={{minHeight:"calc(100vh - 120px)",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:18}}>
        <div style={{width:52,height:52,borderRadius:"50%",border:"3px solid var(--point-100)",borderTopColor:"var(--point-600)",animation:"spin 900ms linear infinite"}}/>
        <div style={{fontSize:15,color:"var(--fg-2)",fontWeight:600}}>결제 처리 중...</div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{maxWidth:960,margin:"0 auto",padding:"36px 28px 80px",display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:32}} className="subscribe-grid">
      <div>
        <button onClick={onCancel} style={{background:"none",border:0,color:"var(--fg-3)",fontSize:13,fontWeight:600,cursor:"pointer",padding:0,display:"inline-flex",alignItems:"center",gap:6,marginBottom:18,fontFamily:"inherit"}}>
          <Ic.ArrowLeft size={14}/> 요금제로 돌아가기
        </button>
        <h1 style={{fontSize:28,fontWeight:800,color:"var(--fg-1)",margin:"0 0 8px",letterSpacing:"-0.02em"}}>결제 정보</h1>
        <p style={{fontSize:14,color:"var(--fg-3)",margin:"0 0 24px"}}>결제한 때부터 {pass.days}일 동안 프리미엄을 이용해요. 기간이 끝나도 자동으로 다시 결제되지 않아요.</p>

        <div style={{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:14,padding:"20px 22px",marginBottom:18}}>
          <div style={{fontSize:13,fontWeight:700,color:"var(--fg-2)",marginBottom:12}}>결제 수단</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr",gap:8}}>
            {[{id:"kakao",l:pg.label}].map(m=>(
              <button key={m.id} disabled={m.id !== "kakao"} onClick={()=>m.id === "kakao" && setMethod(m.id)} style={{
                padding:"12px 0",borderRadius:10,fontFamily:"inherit",fontSize:13,fontWeight:600,cursor:"pointer",
                background: method===m.id ? "var(--point-100)" : "var(--bg-muted)",
                color: method===m.id ? "var(--point-600)" : "var(--fg-3)",
                border: method===m.id ? "1.5px solid var(--point-600)" : "1px solid var(--border-default)",
              }}>{m.l}</button>
            ))}
          </div>
        </div>

        {pg.needsBuyerInfo ? (
          <div style={{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:14,padding:"20px 22px",display:"flex",flexDirection:"column",gap:12}}>
            <div style={{fontSize:13,fontWeight:700,color:"var(--fg-2)"}}>구매자 정보 <span style={{fontWeight:500,color:"var(--fg-3)"}}>· 결제대행사(KG이니시스) 필수 항목</span></div>
            {[
              {k:"fullName", l:"이름", type:"text", ac:"name", ph:"홍길동"},
              {k:"phoneNumber", l:"휴대전화", type:"tel", ac:"tel", ph:"010-0000-0000"},
              {k:"email", l:"이메일", type:"email", ac:"email", ph:"you@example.com"},
            ].map(f => (
              <label key={f.k} style={{display:"flex",flexDirection:"column",gap:6,fontSize:12.5,color:"var(--fg-3)"}}>
                {f.l}
                <input type={f.type} autoComplete={f.ac} placeholder={f.ph} value={buyer[f.k]} onChange={e=>setBuyer(b=>({...b,[f.k]:e.target.value}))}
                  style={{height:44,padding:"0 12px",borderRadius:10,border:"1px solid var(--border-default)",background:"var(--bg-page)",color:"var(--fg-1)",fontSize:14,fontFamily:"inherit"}}/>
              </label>
            ))}
          </div>
        ) : (
          <div style={{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:14,padding:"32px 22px",textAlign:"center",color:"var(--fg-3)",fontSize:13.5}}>
            결제하기를 누르면 카카오페이 앱 또는 웹 결제창이 열려요.
          </div>
        )}
      </div>

      <aside style={{alignSelf:"start",position:"sticky",top:88}}>
        <div style={{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:14,padding:"22px 24px",boxShadow:"var(--shadow-sm)"}}>
          <div style={{fontSize:13,fontWeight:700,color:"var(--fg-3)",letterSpacing:"0.04em",marginBottom:12}}>주문 요약</div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",padding:"12px 0",borderBottom:"1px solid var(--border-subtle)"}}>
            <div>
              <div style={{fontSize:15,fontWeight:700,color:"var(--fg-1)"}}>프리미엄 {pass.days}일</div>
              <div style={{fontSize:12,color:"var(--fg-3)",marginTop:2}}>이용 기간: 오늘 ~ {new Date(Date.now() + pass.days * 864e5).toLocaleDateString("ko")}</div>
            </div>
            <div style={{fontSize:15,fontWeight:700,color:"var(--fg-1)",fontFamily:"var(--font-mono)"}}>₩{pass.price.toLocaleString()}</div>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",padding:"14px 0 6px",borderTop:"1px solid var(--border-subtle)"}}>
            <span style={{fontSize:14,fontWeight:700,color:"var(--fg-1)"}}>총 결제액 <span style={{fontSize:11.5,fontWeight:500,color:"var(--fg-3)"}}>부가세 포함</span></span>
            <span style={{fontSize:20,fontWeight:800,color:"var(--point-600)",fontFamily:"var(--font-mono)"}}>₩{pass.price.toLocaleString()}</span>
          </div>
          <label style={{display:"flex",gap:8,alignItems:"flex-start",marginTop:14,fontSize:12,color:"var(--fg-2)",lineHeight:1.6,cursor:"pointer"}}>
            <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} style={{marginTop:3,accentColor:"var(--point-600)"}}/>
            <span>
              상품정보와 <a href="/terms.html" target="_blank" rel="noopener" style={{color:"var(--fg-2)"}}>이용약관</a>을 확인했어요 (필수).
              프리미엄을 쓰기 시작하면 디지털콘텐츠 특성상 청약철회가 제한될 수 있어요.
            </span>
          </label>
          <Btn size="lg" style={{width:"100%",marginTop:12}} onClick={pay} disabled={!agreed || !buyerOk}>{pg.needsBuyerInfo ? "" : "카카오페이로 "}₩{pass.price.toLocaleString()} 결제</Btn>
        </div>
      </aside>

      <style>{`@media(max-width:820px){.subscribe-grid{grid-template-columns:1fr !important;}}`}</style>
    </div>
  );
};

export const PayInput = ({label, value, onChange, placeholder}) => (
  <label style={{display:"flex",flexDirection:"column",gap:6}}>
    <span style={{fontSize:12,color:"var(--fg-3)",fontWeight:600}}>{label}</span>
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{
      height:42, padding:"0 14px", border:"1px solid var(--border-default)", borderRadius:10,
      fontFamily:"inherit", fontSize:14, background:"var(--bg-page)", color:"var(--fg-1)",
    }}/>
  </label>
);

// ---------- Generic confirm modal ----------------------------------------
export const ConfirmModal = ({title, body, confirmLabel="확인", cancelLabel="취소", danger, onConfirm, onClose}) => (
  <div onClick={onClose} style={{
    position:"fixed", inset:0, background:"rgba(20,24,26,0.5)", zIndex:600,
    display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(2px)",
  }}>
    <div onClick={e=>e.stopPropagation()} style={{
      width:"100%",maxWidth:420,background:"var(--bg-card)",borderRadius:16,
      padding:"24px 24px 20px",boxShadow:"var(--shadow-lg)",border:"1px solid var(--border-subtle)",
    }}>
      <h3 style={{fontSize:18,fontWeight:800,color:"var(--fg-1)",margin:"0 0 8px"}}>{title}</h3>
      <p style={{fontSize:14,color:"var(--fg-3)",lineHeight:1.7,margin:"0 0 20px"}}>{body}</p>
      <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
        <Btn variant="ghost" onClick={onClose}>{cancelLabel}</Btn>
        <Btn variant={danger ? "danger" : "primary"} onClick={onConfirm}>{confirmLabel}</Btn>
      </div>
    </div>
  </div>
);

// ---------- Paywall modal (limit hit) -------------------------------------
// variant: "not-logged-in" | "free-limit"
export const Paywall = ({variant, kind, user, info, onClose, onNavigate, onLogin}) => {
  const isAnon = variant === "not-logged-in";

  const titles = {
    "mock": isAnon ? "로그인하고 오늘의 학습을 저장하세요" : "오늘 학습 한도에 도달했어요",
    "exam": isAnon ? "기출문제는 로그인 후 이용할 수 있어요" : "오늘 학습 한도에 도달했어요",
  };
  const bodies = {
    "mock": isAnon
      ? "로그인하면 풀이 기록이 저장되고, 매일 무료 한도만큼 풀 수 있어요. 프리미엄은 한도 없이 풀 수 있어요."
      : "무료 한도는 매일 00:00 에 충전돼요. 지금 더 풀고 싶다면 프리미엄으로 한도 없이 학습할 수 있어요.",
    "exam": isAnon
      ? "로그인하면 기출을 하루 1회 무료로 풀 수 있어요. 프리미엄은 제45~63회 전 회차를 한도 없이 풀 수 있어요."
      : "무료 기출은 하루 1회예요. 00:00 에 충전되고, 프리미엄은 한도 없이 풀 수 있어요.",
  };

  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, background:"rgba(20,24,26,0.55)", zIndex:700,
      display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(2px)",
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        width:"100%",maxWidth:460,background:"var(--bg-card)",borderRadius:20,
        padding:"32px 32px 28px",boxShadow:"var(--shadow-lg)",border:"1px solid var(--border-subtle)",
        position:"relative",
      }}>
        <button onClick={onClose} style={{
          position:"absolute",top:14,right:14,width:32,height:32,border:0,background:"transparent",
          cursor:"pointer",color:"var(--fg-3)",borderRadius:8,display:"inline-flex",alignItems:"center",justifyContent:"center",
        }}><Ic.X size={18}/></button>

        <div style={{display:"flex",justifyContent:"center",marginBottom:18}}>
          <div style={{
            width:64,height:64,borderRadius:"50%",
            background: isAnon ? "var(--info-bg)" : "var(--point-100)",
            color: isAnon ? "var(--info-fg)" : "var(--point-600)",
            display:"flex",alignItems:"center",justifyContent:"center",
          }}>
            {isAnon ? <Ic.User size={28}/> : <Ic.Sparkles size={28}/>}
          </div>
        </div>

        <h2 style={{fontSize:20,fontWeight:800,color:"var(--fg-1)",textAlign:"center",margin:"0 0 10px",letterSpacing:"-0.01em",lineHeight:1.35}}>
          {titles[kind]}
        </h2>
        <p style={{fontSize:14,color:"var(--fg-3)",lineHeight:1.7,textAlign:"center",margin:"0 0 22px"}}>
          {bodies[kind]}
        </p>

        {!isAnon && kind === "mock" && info && (
          <div style={{background:"var(--bg-muted)",borderRadius:10,padding:"10px 14px",textAlign:"center",marginBottom:18,fontSize:12.5,color:"var(--fg-3)"}}>
            오늘 푼 문제 <span style={{color:"var(--fg-1)",fontWeight:700,fontFamily:"var(--font-mono)"}}>{info.used || LIMITS.mockDaily}</span> / {LIMITS.mockDaily} · 내일 0시에 초기화
          </div>
        )}

        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {isAnon ? (
            <>
              <Btn size="lg" style={{width:"100%"}} onClick={()=>{onClose(); onNavigate("login");}}>로그인 / 회원가입</Btn>
              <Btn variant="ghost" size="lg" style={{width:"100%"}} onClick={()=>{onClose(); onNavigate("pricing");}}>요금제 보기</Btn>
            </>
          ) : (
            <>
              <Btn size="lg" style={{width:"100%"}} onClick={()=>{onClose(); onNavigate("pricing");}} iconRight={<Ic.ArrowRight size={14}/>}>
                한도 없이 계속하기
              </Btn>
              <Btn variant="ghost" size="lg" style={{width:"100%"}} onClick={onClose}>나중에</Btn>
            </>
          )}
        </div>

        <div style={{display:"flex",gap:18,justifyContent:"center",marginTop:18,fontSize:11.5,color:"var(--fg-4)"}}>
          <span style={{display:"inline-flex",alignItems:"center",gap:4}}><Ic.Check size={12}/> 자동 결제 없음</span>
          <span style={{display:"inline-flex",alignItems:"center",gap:4}}><Ic.Check size={12}/> 7일 5,500원부터</span>
        </div>
      </div>
    </div>
  );
};

// ---------- Usage badge (for Home / mock) ---------------------------------
export const UsageBadge = ({user}) => {
  const [u, setU] = React.useState(getUsage());
  React.useEffect(() => {
    const h = () => setU(getUsage());
    window.addEventListener("sqlo_usage_change", h);
    return () => window.removeEventListener("sqlo_usage_change", h);
  }, []);
  if (user?.plan === "pro") {
    return (
      <div style={{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 10px",background:"var(--point-100)",color:"var(--point-600)",borderRadius:999,fontSize:11.5,fontWeight:700}}>
        <Ic.Sparkles size={12}/> 프리미엄 · 무제한
      </div>
    );
  }
  const mockUsed = u.mockToday || 0;
  return (
    <div style={{display:"inline-flex",alignItems:"center",gap:10,fontSize:11.5,color:"var(--fg-3)"}}>
      <span>오늘 모의고사 <b style={{color:"var(--fg-1)",fontFamily:"var(--font-mono)"}}>{mockUsed}/{LIMITS.mockDaily}</b></span>
      <span style={{width:1,height:10,background:"var(--border-default)"}}/>
      <span>오늘 기출 <b style={{color:"var(--fg-1)",fontFamily:"var(--font-mono)"}}>{(u.examsToday || []).length}/{LIMITS.examDaily}</b></span>
    </div>
  );
};


export const sqloUsage = { getUsage, setUsage, incMock, markExamDone, checkLimit, LIMITS };
