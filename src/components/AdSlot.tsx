// @ts-nocheck
// Google AdSense — 매뉴얼 슬롯 배치
// 사용: <AdSlot slot="1234567890" /> — AdSense가 발급한 광고 단위 슬롯 ID
//
// VITE_ADSENSE_CLIENT 가 비어있으면 "광고 영역 (승인 후 노출)" 플레이스홀더 표시
// → 사용자가 레이아웃을 미리 확인할 수 있고, 승인 후 ID 입력하면 자동 전환
import React from 'react';

// 게시자 ID 는 공개값(index.html 의 google-adsense-account 메타, ads.txt 와 같음). 환경변수가 비어 있어도 광고가 나오게 기본값으로 둔다.
const CLIENT = (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined) || 'ca-pub-4723950729614149';

// 프리미엄 이용 중에는 광고를 숨긴다 (App 이 로그인 정보를 보고 setAdFree 를 부른다)
let adFree = false;
const AD_FREE_EVENT = 'sqlo_adfree';
export function setAdFree(v: boolean) {
  if (adFree === v) return;
  adFree = v;
  try { window.dispatchEvent(new Event(AD_FREE_EVENT)); } catch {}
}
function useAdFree() {
  const [v, setV] = React.useState(adFree);
  React.useEffect(() => {
    const h = () => setV(adFree);
    h();
    window.addEventListener(AD_FREE_EVENT, h);
    return () => window.removeEventListener(AD_FREE_EVENT, h);
  }, []);
  return v;
}

let scriptLoaded = false;
function ensureScript() {
  if (scriptLoaded || !CLIENT || typeof document === 'undefined') return;
  if (document.querySelector('script[data-adsense="1"]')) { scriptLoaded = true; return; }
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(CLIENT)}`;
  s.crossOrigin = 'anonymous';
  s.setAttribute('data-adsense', '1');
  document.head.appendChild(s);
  scriptLoaded = true;
}

/** 실제 AdSense 슬롯 ID 는 숫자 문자열 (예: "1234567890"). 그 외 (HOME_BOTTOM 같은 라벨) 는 placeholder. */
const isRealSlotId = (s: string) => /^\d{6,}$/.test(s);

/** ?adsdebug=1 쿼리스트링 있을 때만 점선 placeholder 표시 (개발자 미리보기용) */
function debugMode(): boolean {
  if (typeof window === 'undefined') return false;
  return /[?&]adsdebug=1/.test(window.location.search);
}

// layoutKey: 인피드 광고(format='fluid') 의 data-ad-layout-key — AdSense 가 광고 단위 코드에 같이 준다
export const AdSlot = ({ slot, format = 'auto', layoutKey, style }: { slot: string; format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical'; layoutKey?: string; style?: React.CSSProperties }) => {
  const pushedRef = React.useRef(false);
  const hidden = useAdFree();
  const isLive = Boolean(CLIENT && isRealSlotId(slot)) && !hidden;

  React.useEffect(() => {
    if (!isLive) return;
    ensureScript();
    if (pushedRef.current) return;
    pushedRef.current = true;
    // 스크립트가 아직 안 받아졌어도 adsbygoogle 배열에 쌓아 두면 로드 직후 처리된다 → 기다리지 않고 바로 요청
    try {
      const w: any = window;
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch (e) {
      console.warn('[AdSlot] push failed', e);
    }
  }, [isLive]);

  // 실제 광고 슬롯 ID 가 없으면 사용자에게는 안 보이게 처리
  // (?adsdebug=1 쿼리로 우리만 확인 가능한 점선 박스 표시)
  if (hidden) return null;
  if (!isLive) {
    if (!debugMode()) return null;
    return (
      <div
        aria-hidden
        data-ad-placeholder={slot}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 90,
          background: 'var(--bg-muted)',
          border: '1px dashed var(--border-default)',
          borderRadius: 10,
          color: 'var(--fg-4)',
          fontSize: 12,
          fontWeight: 500,
          letterSpacing: '0.02em',
          ...style,
        }}
      >
        광고 영역 · {slot}
      </div>
    );
  }

  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block', textAlign: 'center', minHeight: 90, ...style }}
      data-ad-client={CLIENT}
      data-ad-slot={slot}
      data-ad-format={format}
      {...(layoutKey ? { 'data-ad-layout-key': layoutKey } : {})}
      {...(format === 'fluid' ? {} : { 'data-full-width-responsive': 'true' })}
    />
  );
};

/**
 * AdSidebar — 우측 사이드바 광고 (PC 와이드 화면 전용)
 * - viewport ≥ 1280px 에서만 노출 (SQLD양파 컨테이너 max-width 1080px + 여유)
 * - position: fixed, top: 80px (TopNav 아래)
 * - 세로형 광고 단위 (160×600 또는 300×600)
 */
export const AdSidebar = ({ slot }: { slot: string }) => {
  const pushedRef = React.useRef(false);
  const hidden = useAdFree();
  const isLive = Boolean(CLIENT && isRealSlotId(slot)) && !hidden;
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const check = () => setShow(window.innerWidth >= 1280);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  React.useEffect(() => {
    if (!isLive || !show) return;
    ensureScript();
    if (pushedRef.current) return;
    pushedRef.current = true;
    try {
      const w: any = window;
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch {}
  }, [isLive, show]);

  if (!show || hidden) return null;

  if (!isLive) {
    if (!debugMode()) return null;
    return (
      <aside
        aria-hidden
        style={{
          position: 'fixed', top: 96, right: 16, width: 160, height: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--bg-muted)', border: '1px dashed var(--border-default)',
          borderRadius: 10, color: 'var(--fg-4)', fontSize: 12, fontWeight: 500,
          zIndex: 30,
        }}
      >
        사이드 광고 · {slot}
      </aside>
    );
  }

  return (
    <aside style={{ position: 'fixed', top: 96, right: 16, width: 160, zIndex: 30 }}>
      <ins
        className="adsbygoogle"
        style={{ display: 'inline-block', width: 160, height: 600 }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
      />
    </aside>
  );
};
