// @ts-nocheck
// 사이트 푸터 — 법적 링크 + 사업자 정보.
// 전자상거래법 제10조 단서(일부 사항은 연결화면으로 볼 수 있게 함)에 따라 푸터에는 상호와 '사업자 정보' 연결만 두고,
// 대표자·사업자등록번호·주소·이메일은 이용약관 맨 아래 '사업자 정보'(public/terms.html#business)에서 보여 준다.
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

export const BUSINESS = { name: '양파제작소' };

const BusinessInfo = () => (
  <address style={{ fontStyle: 'normal', color: 'var(--fg-4)', fontSize: 11.5, lineHeight: 1.75, display: 'flex', columnGap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
    <span style={{ whiteSpace: 'nowrap' }}>상호 {BUSINESS.name}</span>
    <a href="/terms.html#business" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3, whiteSpace: 'nowrap' }}>사업자 정보</a>
  </address>
);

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
