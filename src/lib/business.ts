// 사업자 정보 — 전자상거래법 제10조(사이버몰 운영자 표시)·PG 심사용 푸터 표기.
// 값이 빈 칸인 항목은 푸터에 나오지 않는다. 사업자등록·통신판매업 신고 후 채운다.
export const BUSINESS = {
  name: '',          // 상호 (예: SQLD양파)
  owner: '',         // 대표자
  regNo: '',         // 사업자등록번호 000-00-00000
  mailOrderNo: '',   // 통신판매업 신고번호 (예: 제2026-서울○○-0000호)
  address: '',       // 사업장 소재지
  email: 'sqldyangpa@gmail.com', // 고객 문의 이메일 (개인정보처리방침에 이미 공개된 주소)
  phone: '',         // 고객 문의 전화
};

export const BUSINESS_ROWS: Array<[string, string]> = [
  ['상호', BUSINESS.name],
  ['대표', BUSINESS.owner],
  ['사업자등록번호', BUSINESS.regNo],
  ['통신판매업 신고', BUSINESS.mailOrderNo],
  ['주소', BUSINESS.address],
  ['이메일', BUSINESS.email],
  ['전화', BUSINESS.phone],
].filter(([, v]) => v) as Array<[string, string]>;
