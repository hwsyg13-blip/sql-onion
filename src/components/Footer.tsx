// @ts-nocheck
// 사이트 푸터 — 법적 링크 + 사업자 정보 (전자상거래법 제10조: 상호·대표자·주소·연락처·사업자번호·통신판매업 신고번호).
// 빈 칸은 화면에 안 나온다. 사업자등록번호·통신판매업 신고번호·전화번호를 받으면 BUSINESS 에 채운다.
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
  name: 'SQLD양파',
  owner: '이혜민',
  address: '경기도 고양시 으뜸로 90 101-605',
  email: 'sqldyangpa@gmail.com',
  bizNo: '',        // 사업자등록번호 000-00-00000
  mailOrderNo: '',  // 통신판매업 신고번호 제0000-경기고양-0000호
  phone: '',
};

const BusinessInfo = () => {
  const parts = [
    `상호 ${BUSINESS.name}`, `대표 ${BUSINESS.owner}`,
    BUSINESS.bizNo && `사업자등록번호 ${BUSINESS.bizNo}`,
    BUSINESS.mailOrderNo && `통신판매업 신고 ${BUSINESS.mailOrderNo}`,
  ].filter(Boolean);
  const parts2 = [`주소 ${BUSINESS.address}`, BUSINESS.phone && `전화 ${BUSINESS.phone}`, `이메일 ${BUSINESS.email}`].filter(Boolean);
  return (
    <address style={{ fontStyle: 'normal', color: 'var(--fg-4)', fontSize: 11.5, lineHeight: 1.75, wordBreak: 'keep-all' }}>
      <div>{parts.join(' · ')}</div>
      <div>{parts2.join(' · ')}</div>
    </address>
  );
};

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
        <FooterLink href="/terms.html#refund">환불 규정</FooterLink>
        <FooterLink href="/privacy.html"><strong style={{ fontWeight: 700 }}>개인정보처리방침</strong></FooterLink>
      </nav>
      <BusinessInfo/>
      <div style={{ color: 'var(--fg-4)', fontSize: 11.5, lineHeight: 1.7 }}>
        © 2026 SQLD양파
      </div>
    </div>
  </footer>
);
