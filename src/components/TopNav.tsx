// @ts-nocheck
// TopNav + mobile nav
import React from 'react';
import { Btn, Ic, OnionMark } from './Atoms';

// SQLD ↔ ADsP 전환 — 같은 성격의 화면끼리 옮긴다 (docs/design/2026-12-09-adsp-pages.md 3장)
export const isAdsp = (route: string) => typeof route === 'string' && route.startsWith('adsp');
const TO_ADSP: Record<string, string> = { home: 'adsp-home', plan: 'adsp-plan', theory: 'adsp-learn', 'theory-detail': 'adsp-learn', exams: 'adsp-exams', cbt: 'adsp-exams', 'cbt-result': 'adsp-exams', mock: 'adsp-quiz', 'mock-exam': 'adsp-quiz', endless: 'adsp-quiz' };
const TO_SQLD: Record<string, string> = { 'adsp-home': 'home', 'adsp-plan': 'plan', 'adsp-learn': 'theory', 'adsp-learn-detail': 'theory', 'adsp-exams': 'exams', 'adsp-cbt': 'exams', 'adsp-quiz': 'mock' };

export const CertSwitch = ({route, onNavigate}: any) => {
  const adsp = isAdsp(route);
  const seg = (on: boolean) => ({
    border: 0, borderRadius: 8, padding: "5px 10px", fontFamily: "inherit", fontSize: 12.5, fontWeight: 800, cursor: on ? "default" : "pointer",
    background: on ? "var(--bg-card)" : "transparent", color: on ? "var(--point-600)" : "var(--fg-3)",
    boxShadow: on ? "var(--shadow-sm)" : "none",
  });
  return (
    <div role="group" aria-label="자격증 선택" style={{display: "inline-flex", gap: 2, padding: 3, borderRadius: 10, background: "var(--bg-muted)", flex: "0 0 auto"}}>
      <button aria-pressed={!adsp} onClick={() => adsp && onNavigate(TO_SQLD[route] || 'home')} style={seg(!adsp)}>SQLD</button>
      <button aria-pressed={adsp} onClick={() => !adsp && onNavigate(TO_ADSP[route] || 'adsp-home')} style={seg(adsp)}>ADsP</button>
    </div>
  );
};

export const TopNav = ({route, onNavigate, dark, onToggleDark, user, onLogout, betaNoAuth = false, loginEnabled = false}: any) => {
  const adsp = isAdsp(route);
  const links = adsp ? [
    {id: "adsp-home",  label: "홈"},
    {id: "adsp-plan",  label: "4주 공부계획"},
    {id: "adsp-learn", label: "이론"},
    {id: "adsp-quiz",  label: "주제별 연습"},
    {id: "adsp-exams", label: "기출문제"},
  ] : [
    {id: "home",   label: "홈"},
    {id: "plan",   label: "3주 공부계획"},
    {id: "theory", label: "이론"},
    {id: "mock",   label: "모의고사"},
    {id: "exams",  label: "기출문제"},
    ...(betaNoAuth ? [] : [{id: "pricing", label: "요금제"}]),
  ];
  const isActive = (id: string) => {
    if (adsp) return id === route || (id === "adsp-learn" && route === "adsp-learn-detail") || (id === "adsp-exams" && route === "adsp-cbt");
    if (id === "home" && route === "home") return true;
    if (id === "theory" && (route === "theory" || route === "theory-detail")) return true;
    if (id === "exams" && (route === "exams" || route === "cbt" || route === "cbt-result")) return true;
    if (id === "mock" && (route === "mock" || route === "mock-exam" || route === "endless")) return true;
    if (id === "plan" && route === "plan") return true;
    if (id === "pricing" && (route === "pricing" || route === "subscribe")) return true;
    return false;
  };
  return (
    <header className="topnav" style={{
      height: 64, background: "var(--bg-card)",
      borderBottom: "1px solid var(--border-subtle)",
      display: "flex", alignItems: "center", padding: "0 28px", gap: 20,
      position: "sticky", top: 0, zIndex: 50,
    }}>
      <button onClick={() => onNavigate(adsp ? "adsp-home" : "home")} aria-label={adsp ? "ADsP양파 홈으로" : "SQLD양파 홈으로"} style={{
        background: "none", border: 0, cursor: "pointer", padding: 0,
        display: "inline-flex", alignItems: "center", gap: 6, flex: "0 0 auto",
      }}>
        {adsp
          ? <><OnionMark size={30}/><span style={{fontSize: 19, fontWeight: 800, color: "var(--fg-1)", letterSpacing: "-0.02em"}}>ADsP<span style={{color: "var(--point-600)"}}>양파</span></span></>
          : <img src={dark ? "/assets/logo-dark.svg" : "/assets/logo.svg"} height="28" alt="SQLD양파"/>}
      </button>
      <CertSwitch route={route} onNavigate={onNavigate}/>
      <nav style={{display: "flex", gap: 24, marginLeft: 12}} className="topnav-links">
        {links.map(l => {
          const active = isActive(l.id);
          return (
            <button key={l.id} onClick={() => onNavigate(l.id)} style={{
              background: "none", border: 0, padding: "8px 0", cursor: "pointer",
              fontFamily: "inherit", fontSize: 14, position: "relative",
              fontWeight: active ? 700 : 500,
              color: active ? "var(--fg-1)" : "var(--fg-3)",
            }}>
              {l.label}
              <span style={{
                position: "absolute", left: 0, right: 0, bottom: -22,
                height: 2, background: active ? "var(--point-600)" : "transparent",
              }}/>
            </button>
          );
        })}
      </nav>
      <div style={{marginLeft: "auto", display: "flex", gap: 10, alignItems: "center"}}>
        <button onClick={onToggleDark} title={dark ? "라이트 모드" : "다크 모드"} style={{
          width: 36, height: 36, display: "inline-flex", alignItems: "center", justifyContent: "center",
          background: "transparent", border: "1px solid var(--border-default)",
          borderRadius: 10, color: "var(--fg-2)", cursor: "pointer",
        }}>{dark ? <Ic.Sun/> : <Ic.Moon/>}</button>
        {loginEnabled
          ? <button onClick={() => onNavigate("mypage")} aria-label="마이페이지" title="마이페이지" style={{
              width: 36, height: 36, display: "inline-flex", alignItems: "center", justifyContent: "center",
              background: user ? "var(--point-050)" : "transparent",
              border: `1px solid ${route === "mypage" ? "var(--point-600)" : "var(--border-default)"}`,
              borderRadius: 10, color: route === "mypage" ? "var(--point-600)" : "var(--fg-2)", cursor: "pointer",
              fontFamily: "inherit", fontSize: 14, fontWeight: 700, padding: 0, overflow: "hidden",
            }}>{user
              ? (user.avatarUrl
                  ? <img src={user.avatarUrl} alt="" width="34" height="34" style={{objectFit: "cover"}}/>
                  : <span style={{color: "var(--point-600)"}}>{user.avatar}</span>)
              : <Ic.User size={18}/>}</button>
          : <span
              title="베타 버전 — 사용자 피드백을 받으며 다듬는 중이에요 🧅"
              aria-label="베타 버전"
              className="topnav-beta"
              style={{fontSize:11,color:"var(--fg-3)",padding:"6px 10px",background:"var(--bg-muted)",borderRadius:999,fontWeight:600,cursor:"help"}}
            >BETA</span>
        }
      </div>
    </header>
  );
};

// Mobile bottom tabs
export const MobileNav = ({route, onNavigate}: any) => {
  // 모바일 네비 — 사용 빈도 순서: 3주계획·이론·홈(중앙)·모의고사·기출
  const tabs = isAdsp(route) ? [
    {id: "adsp-plan",  label: "4주계획", icon: Ic.Calendar},
    {id: "adsp-learn", label: "이론",    icon: Ic.Book},
    {id: "adsp-home",  label: "홈",     icon: Ic.Home},
    {id: "adsp-quiz",  label: "연습",    icon: Ic.Target},
    {id: "adsp-exams", label: "기출",    icon: Ic.ListChecks},
  ] : [
    {id: "plan",   label: "3주계획", icon: Ic.Calendar},
    {id: "theory", label: "이론",    icon: Ic.Book},
    {id: "home",   label: "홈",     icon: Ic.Home},
    {id: "mock",   label: "모의고사", icon: Ic.Sparkles},
    {id: "exams",  label: "기출",    icon: Ic.ListChecks},
  ];
  const active = (id: string) => route === id
    || (id === "adsp-learn" && route === "adsp-learn-detail")
    || (id === "adsp-exams" && route === "adsp-cbt")
    || (id === "theory" && route === "theory-detail")
    || (id === "mock" && (route === "mock-exam" || route === "endless"))
    || (id === "exams" && (route === "cbt" || route === "cbt-result"));
  return (
    <div className="mobile-nav" style={{
      position: "fixed", left: 0, right: 0, bottom: 0, height: 64,
      background: "var(--bg-card)", borderTop: "1px solid var(--border-subtle)",
      display: "none", zIndex: 40,
    }}>
      {tabs.map(t => {
        const I = t.icon;
        const a = active(t.id);
        return (
          <button key={t.id} onClick={() => onNavigate(t.id)} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            gap: 3, background: "transparent", border: 0, cursor: "pointer", fontFamily: "inherit",
            color: a ? "var(--point-600)" : "var(--fg-3)",
          }}>
            <I size={20}/>
            <span style={{fontSize: 10.5, fontWeight: a ? 700 : 500}}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};
