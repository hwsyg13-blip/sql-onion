// @ts-nocheck
// 마이페이지 — 로그인 전에는 카카오 로그인 카드만, 로그인 후에는 계정 카드 + 메뉴 + 로그아웃.
// 시안: 디자인 캔버스 ② 마이페이지·로그인 전, ③ 마이페이지 + 결제 흐름도 13(이용권·결제 내역)
import React from 'react';
import { Btn, Ic } from '../components/Atoms';
import { signInWithKakao } from '../lib/auth';
import { fmtEnd, daysLeft, PASSES, LIMITS, Sheet } from './PricingScreen';
import { toastAfterReload } from '../components/Toast';

// 결제대행사 사전심사 동안(베타 + 요금제 공개)만 심사용 로그인 링크를 보여 준다
const SHOW_REVIEW_LOGIN = import.meta.env.VITE_BETA_NO_AUTH !== 'false' && import.meta.env.VITE_PRICING_OPEN === 'true';

const KakaoBubble = ({ size = 20 }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 4C6.9 4 3 7.2 3 11.1c0 2.5 1.6 4.7 4.1 5.9l-1 3.6c-.1.3.3.6.6.4l4.2-2.8c.4 0 .7.1 1.1.1 5.1 0 9-3.2 9-7.2S17.1 4 12 4z" fill="#191919"/>
  </svg>
);

// 서버가 로그인 실패 시 /my?login=<사유> 로 돌려보낸다 (api/auth/kakao/callback.ts)
const LOGIN_ERRORS: Record<string, string> = {
  cancel: '로그인을 취소했어요.',
  off: '지금은 로그인을 쓸 수 없어요.',
};

const LoginCard = () => {
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  React.useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const reason = sp.get('login');
      if (!reason) return;
      setError(LOGIN_ERRORS[reason] || '로그인하지 못했어요. 잠시 뒤 다시 시도해 주세요.');
      sp.delete('login');
      const q = sp.toString();
      window.history.replaceState(window.history.state, '', window.location.pathname + (q ? `?${q}` : ''));
    } catch {}
  }, []);
  const start = () => {
    setError('');
    setBusy(true);
    toastAfterReload('카카오 계정으로 로그인했어요');
    signInWithKakao(); // 카카오 동의 화면으로 이동
  };
  return (
    <section aria-label="로그인" style={{
      padding: '36px 20px 24px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
    }}>
      <img src="/assets/onion-mascot.svg" alt="" width="96" height="96" style={{ display: 'block' }}/>
      <h1 style={{ margin: 0, fontSize: 21, fontWeight: 700, lineHeight: 1.45, textAlign: 'center', color: 'var(--fg-1)', wordBreak: 'keep-all' }}>
        학습 기록을 남기고<br/>합격까지 달려보세요!
      </h1>
      <button onClick={start} disabled={busy} style={{
        alignSelf: 'stretch', marginTop: 4, height: 56, border: 0, borderRadius: 12,
        background: '#FEE500', color: '#191919', fontFamily: 'inherit', fontSize: 16, fontWeight: 700,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        cursor: busy ? 'default' : 'pointer', opacity: busy ? 0.7 : 1,
      }}>
        <KakaoBubble/>{busy ? '카카오로 이동하고 있어요' : '카카오로 시작하기'}
      </button>
      {error && <p role="alert" style={{ margin: 0, fontSize: 13, color: 'var(--wrong-fg, #B42318)', textAlign: 'center' }}>{error}</p>}
      {SHOW_REVIEW_LOGIN && (
        <a href="/review-login" style={{ fontSize: 13, color: 'var(--fg-3)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
          심사용 아이디로 로그인
        </a>
      )}
    </section>
  );
};

const MenuRow = ({ icon, label, href, onClick, last }: any) => {
  const style: any = {
    minHeight: 52, padding: '0 16px', display: 'flex', alignItems: 'center', gap: 12,
    fontSize: 15, color: 'var(--fg-1)', textDecoration: 'none', background: 'none', border: 0,
    borderBottom: last ? 0 : '1px solid var(--border-subtle)', width: '100%', fontFamily: 'inherit',
    cursor: 'pointer', textAlign: 'left',
  };
  const inner = (<>{icon}<span style={{ flexGrow: 1 }}>{label}</span><Ic.ChevronRight size={16}/></>);
  return href ? <a href={href} style={style}>{inner}</a> : <button onClick={onClick} style={style}>{inner}</button>;
};

const rowIcon = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--fg-3)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>
);

const card: any = { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16 };
const md = (ms: number) => { const d = new Date(ms); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`; };

/** 결제 내역 (서버 /api/payments/history). 결제 기능이 꺼진 배포면 503 → 아무것도 안 보인다 */
function usePaymentHistory(userId: string) {
  const [state, setState] = React.useState<{ items: any[] | null; error: boolean }>({ items: null, error: false });
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    let alive = true;
    fetch('/api/payments/history', { credentials: 'same-origin', cache: 'no-store' })
      .then(async r => {
        if (!alive) return;
        if (r.status === 503) { setState({ items: [], error: false }); return; }
        if (!r.ok) { setState({ items: [], error: true }); return; }
        const d = await r.json();
        setState({ items: Array.isArray(d.items) ? d.items : [], error: false });
      })
      .catch(() => alive && setState({ items: [], error: true }));
    return () => { alive = false; };
  }, [userId, tick]);
  return { ...state, reload: () => setTick(t => t + 1) };
}

const PremiumCard = ({ user, items, onNavigate }: any) => {
  const now = Date.now();
  const until = user.plan === 'pro' ? user.proUntil : null;
  if (!until) return (
    <section aria-label="이용권" style={{ ...card, padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-3)' }}>이용권</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--fg-1)' }}>무료로 쓰는 중</div>
      <div style={{ fontSize: 14, color: 'var(--fg-3)', lineHeight: 1.6, wordBreak: 'keep-all' }}>
        하루에 기출·모의고사 1회, 이론 {LIMITS.theoryDaily}챕터, 랜덤 퀴즈 {LIMITS.quizDaily}문제까지 풀 수 있어요.
      </div>
      {onNavigate && <Btn variant="outline" size="md" style={{ alignSelf: 'flex-start' }} onClick={() => onNavigate('pricing')}>한도 없이 학습하기</Btn>}
    </section>
  );
  // 지금 쓰는 기간의 시작 — 이어 붙인 결제가 있으면 가장 이른 시작부터
  const live = (items || []).filter((i: any) => i.status === 'PAID' && i.proEnds && i.proEnds > now);
  const start = live.length ? Math.min(...live.map((i: any) => i.proStarts || now)) : null;
  const pct = start && until > start ? Math.min(100, Math.max(0, ((now - start) / (until - start)) * 100)) : null;
  const left = daysLeft(until, now);
  return (
    <section aria-label="이용권" style={{ ...card, padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--point-600)' }}>프리미엄 이용 중</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--fg-1)' }}>{fmtEnd(until)}까지</div>
      <div style={{ fontSize: 14, color: left <= 2 ? 'var(--wrong-fg)' : 'var(--fg-3)' }}>{left > 0 ? `${left}일 남았어요` : '오늘 끝나요'}</div>
      {pct != null && (
        <div role="progressbar" aria-label="이용 기간" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}
          style={{ height: 6, borderRadius: 999, background: 'var(--bg-muted)', overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: 'var(--point-600)' }}/>
        </div>
      )}
      {onNavigate && <Btn variant="outline" size="md" style={{ alignSelf: 'flex-start' }} onClick={() => onNavigate('pricing')}>기간 늘리기</Btn>}
    </section>
  );
};

const won = (n: number) => `${Number(n).toLocaleString()}원`;

const HistoryList = ({ items, error, onReload }: any) => {
  if (items == null) return null;
  if (!items.length && !error) return null;
  return (
    <section aria-label="결제 내역" style={{ ...card, overflow: 'hidden' }}>
      <div style={{ padding: '16px 16px 6px', fontSize: 13, fontWeight: 700, color: 'var(--fg-3)' }}>결제 내역</div>
      {error && <p style={{ margin: 0, padding: '8px 16px 16px', fontSize: 14, color: 'var(--fg-3)' }}>결제 내역을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</p>}
      {items.map((it: any, i: number) => {
        const pass = PASSES.find(p => p.id === it.plan);
        const cancelled = it.status === 'CANCELLED';
        return (
          <div key={it.paymentId} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderTop: i === 0 ? 0 : '1px solid var(--border-subtle)' }}>
            <span style={{ flexGrow: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontSize: 15, fontWeight: 600, color: cancelled ? 'var(--fg-3)' : 'var(--fg-1)', textDecoration: cancelled ? 'line-through' : 'none' }}>
                {pass?.name || it.plan} · {Number(it.amount).toLocaleString()}원
              </span>
              <span style={{ display: 'block', fontSize: 12.5, color: 'var(--fg-3)', marginTop: 2 }}>
                {it.paidAt ? md(it.paidAt) : ''}{it.method ? ` · ${it.method}` : ''}{cancelled ? (it.refundAmount ? ` · ${won(it.refundAmount)} 환불` : ' · 취소됨') : ''}
              </span>
            </span>
            {it.receiptUrl && <a href={it.receiptUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13.5, color: 'var(--fg-2)', minHeight: 40, display: 'inline-flex', alignItems: 'center', padding: '0 4px' }}>영수증</a>}
          </div>
        );
      })}
    </section>
  );
};

const AccountView = ({ user, onLogout, onNavigate }: any) => {
  const { items, error, reload } = usePaymentHistory(user.id);
  return (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <section aria-label="계정" style={{
      padding: 20, background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      {user.avatarUrl
        ? <img src={user.avatarUrl} alt="" width="52" height="52" style={{ borderRadius: 999, objectFit: 'cover', flexShrink: 0 }}/>
        : <span style={{
            width: 52, height: 52, flexShrink: 0, borderRadius: 999, background: 'var(--point-050)', color: 'var(--point-600)',
            fontSize: 20, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{user.avatar}</span>}
      <span style={{ flexGrow: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: 17, fontWeight: 700, color: 'var(--fg-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</span>
        {user.email && <span style={{ display: 'block', fontSize: 13, color: 'var(--fg-3)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</span>}
      </span>
      <span aria-label="카카오 계정" title="카카오 계정" style={{
        width: 28, height: 28, borderRadius: 8, background: '#FEE500', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}><KakaoBubble size={16}/></span>
    </section>

    <PremiumCard user={user} items={items} onNavigate={onNavigate}/>
    <HistoryList items={items} error={error} onReload={reload}/>

    <nav aria-label="메뉴" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16, overflow: 'hidden' }}>
      <MenuRow href="/about/" label="문의·오류 제보" icon={rowIcon('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01')}/>
      <MenuRow href="/terms.html" label="이용약관" icon={rowIcon('M7 3h8l4 4v14H7zM10 12h6M10 16h6')}/>
      <MenuRow href="/privacy.html" label="개인정보처리방침" icon={rowIcon('M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z')} last/>
    </nav>

    <button onClick={onLogout} style={{
      alignSelf: 'flex-start', minHeight: 40, padding: '0 4px', border: 0, background: 'transparent',
      fontFamily: 'inherit', fontSize: 14, color: 'var(--fg-3)', cursor: 'pointer',
    }}>로그아웃</button>
  </div>
  );
};

export const MyPageScreen = ({ user, loading, onLogout, onNavigate }: any) => (
  <div style={{ maxWidth: 480, margin: '0 auto', padding: '32px 16px 96px', minHeight: '60vh' }}>
    {loading
      ? <p style={{ textAlign: 'center', color: 'var(--fg-3)', fontSize: 14, marginTop: 80 }}>불러오는 중…</p>
      : user ? <AccountView user={user} onLogout={onLogout} onNavigate={onNavigate}/> : <LoginCard/>}
  </div>
);
