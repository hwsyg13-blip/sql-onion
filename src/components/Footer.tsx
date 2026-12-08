// @ts-nocheck
// 사이트 푸터 — 법적 링크 + 사업자 정보.
// 전자상거래법 제10조 단서(일부 사항은 연결화면으로 대체)에 따라 푸터에는 상호·대표자·사업자등록번호만 두고,
// 주소·이메일 등 나머지는 이용약관 맨 아래 '사업자 정보'(public/terms.html)에서 보여 준다.
import React from 'react';

const linkStyle: React.CSSProperties = {
  color: 'var(--fg-3)', textDecoration: 'none', transition: 'color 150ms',
};

const FooterLink = ({ href, children }: any) => (
  <a
    href={href}
    style={linkStyle}
    onMouseEnter={e => (e.currentTarget.style.color = 'var(--point-600)')}
    onMouseLeave={e => (e.currentTarget.style.color = 'var(--fg-3)')}
  >{children}</a>
);

export const BUSINESS = {
  name: '양파제작소',
  owner: '이혜민',
  bizNo: '854-11-03263',
};

const BusinessInfo = () => {
  const parts = [`상호 ${BUSINESS.name}`, `대표 ${BUSINESS.owner}`, `사업자등록번호 ${BUSINESS.bizNo}`];
  // 항목 하나는 한 줄에 붙여 두고, 줄바꿈은 항목 사이에서만 일어나게 한다 (줄 끝에 · 가 남지 않게 점 대신 간격)
  const line = (items) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 12 }}>
      {items.map((t, i) => <span key={i} style={{ whiteSpace: 'nowrap' }}>{t}</span>)}
    </div>
  );
  return (
    <address style={{ fontStyle: 'normal', color: 'var(--fg-4)', fontSize: 11.5, lineHeight: 1.75 }}>
      {line(parts)}
    </address>
  );
};

export const Footer = ({ pricingOpen = false }) => (
  <footer style={{
    borderTop: '1px solid var(--border-subtle)',
    padding: '24px 28px 40px',
    marginTop: 48,
    fontSize: 12,
    color: 'var(--fg-3)',
    background: 'var(--bg-page)',
  }}>
    <div style={{
      maxWidth: 1080, margin: '0 auto',
      display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', textAlign: 'center',
    }}>
      <nav style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
        {pricingOpen && <FooterLink href="/pricing">요금제</FooterLink>}
        <FooterLink href="/terms.html">이용약관</FooterLink>
        <FooterLink href="/privacy.html"><strong style={{ fontWeight: 700 }}>개인정보처리방침</strong></FooterLink>
      </nav>
      <BusinessInfo/>
      <div style={{ color: 'var(--fg-4)', fontSize: 11.5, lineHeight: 1.7 }}>
        © 2026 SQLD양파
      </div>
    </div>
  </footer>
);
