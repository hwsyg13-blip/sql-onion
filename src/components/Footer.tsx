// @ts-nocheck
// 사이트 푸터 — 법적 링크 + 연락처.
// 사업자 정보는 src/lib/business.ts 에서 채운 항목만 표시.
import React from 'react';
import { BUSINESS_ROWS } from '../lib/business';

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

export const Footer = () => (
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
        <FooterLink href="/about/">소개·문의</FooterLink>
        <FooterLink href="/terms.html">이용약관</FooterLink>
        <FooterLink href="/refund.html">환불정책</FooterLink>
        <FooterLink href="/privacy.html">개인정보처리방침</FooterLink>
      </nav>
      {BUSINESS_ROWS.length > 0 && (
        <div style={{ color: 'var(--fg-4)', fontSize: 11.5, lineHeight: 1.7, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 12 }}>
          {BUSINESS_ROWS.map(([k, v]) => <span key={k}>{k} {v}</span>)}
        </div>
      )}
      <div style={{ color: 'var(--fg-4)', fontSize: 11.5, lineHeight: 1.7 }}>
        © 2026 SQLD양파
      </div>
    </div>
  </footer>
);
