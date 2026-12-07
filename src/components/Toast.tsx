// @ts-nocheck
// 토스트 — 화면 아래에 잠깐 떴다 사라지는 한 줄 알림 ("로그아웃했어요" 등).
// 사용: import { toast } from '../components/Toast'; toast('로그아웃했어요');  App 에 <ToastHost/> 한 번.
import React from 'react';

const EVENT = 'sqlo_toast';
export function toast(message: string, opts?: { duration?: number }) {
  try { window.dispatchEvent(new CustomEvent(EVENT, { detail: { message, duration: opts?.duration } })); } catch {}
}

// 다른 페이지로 이동(카카오 로그인·결제사 이동) 뒤 돌아와서 띄울 토스트
const NEXT_KEY = 'sqlo_toast_next';
export function toastAfterReload(message: string) {
  try { sessionStorage.setItem(NEXT_KEY, message); } catch {}
}
export function takeToastAfterReload(): string | null {
  try { const m = sessionStorage.getItem(NEXT_KEY); if (m) sessionStorage.removeItem(NEXT_KEY); return m; } catch { return null; }
}

export const ToastHost = () => {
  const [items, setItems] = React.useState<{ id: number; message: string }[]>([]);
  React.useEffect(() => {
    let seq = 0;
    const on = (e: any) => {
      const id = ++seq;
      const message = String(e.detail?.message || '');
      if (!message) return;
      setItems(list => [...list.slice(-1), { id, message }]); // 최대 2개
      setTimeout(() => setItems(list => list.filter(x => x.id !== id)), e.detail?.duration || 2800);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return (
    <div role="status" aria-live="polite" className="sqlo-toasts" style={{
      position: 'fixed', left: 0, right: 0, bottom: 32, zIndex: 900, pointerEvents: 'none',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '0 16px',
    }}>
      {items.map(t => (
        <div key={t.id} className="sqlo-toast" style={{
          maxWidth: 420, padding: '12px 18px', borderRadius: 12,
          background: 'var(--fg-1)', color: 'var(--bg-card)', fontSize: 14.5, fontWeight: 600, lineHeight: 1.45,
          boxShadow: '0 6px 20px rgba(0,0,0,0.18)', textAlign: 'center', wordBreak: 'keep-all',
        }}>{t.message}</div>
      ))}
      <style>{`
        .sqlo-toast{animation:sqlo-toast-in 180ms ease-out}
        @keyframes sqlo-toast-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){.sqlo-toast{animation:none}}
        @media (max-width: 900px){.sqlo-toasts{bottom:calc(84px + env(safe-area-inset-bottom, 0px))!important}}
      `}</style>
    </div>
  );
};
