// @ts-nocheck
// 사이트 푸터 — 법적 링크(요금제·이용약관·개인정보처리방침).
// 사업자 정보(상호·대표자·사업자등록번호·주소·이메일)는 푸터에 두지 않고, 푸터의 '이용약관' 링크로 가는
// 이용약관 맨 아래 '사업자 정보'(public/terms.html#business)에서만 보여 준다 (전자상거래법 제10조 단서: 연결화면).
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
      <div style={{ color: 'var(--fg-4)', fontSize: 11.5, lineHeight: 1.7 }}>
        © 2026 SQLD양파
      </div>
    </div>
  </footer>
);
