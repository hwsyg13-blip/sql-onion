# 프리미엄 실결제 운영 전환 체크리스트 (2026-12-07)

> 키·시크릿 값은 이 문서와 대화에 적지 않는다. Vercel 대시보드에만 넣는다.
> 운영 환경변수 변경·배포는 대표 확인 후에 한다 (CLAUDE.md 안전 규칙).

## 0. 지금 상태
- 코드: PR #324(카카오 로그인) → PR #407(결제·환불·화면) 순서로 머지 대기
- 미리보기(pay-preview): KG이니시스 **테스트** 채널로 결제·화면 확인 중
- 운영(sqldyangpa.com): 결제 꺼짐. 아래 환경변수가 없으면 결제·로그인 API 는 503, 화면은 베타 모드 그대로라 머지만 해서는 아무것도 안 바뀐다

## 1. 계약·심사 (대표)
- [x] 사업자등록 (양파제작소, 854-11-03263, 간이과세자, 개업 2026-12-01) → 푸터·약관 반영
- [ ] 통신판매업: 간이과세자는 신고 면제 대상이지만 PG 심사에서 신고증을 요구할 수 있음 → 이니시스에 면제로 진행 가능한지 확인, 안 되면 정부24 신고 후 번호를 `BUSINESS.mailOrderNo` 에
- [ ] 고객센터 전화번호 → `BUSINESS.phone` (전자상거래법 표시 항목)
- [ ] 포트원·이니시스 가입 정보의 상호를 '양파제작소'로 (사업자등록증과 같게)
- [ ] 포트원 콘솔 → 실연동 전환, **KG이니시스 실 MID** 계약 (카드 + 간편결제)
- [ ] 이니시스에 **카카오페이·네이버페이 간편결제 다이렉트 호출** 신청 (안 하면 카카오페이·네이버페이 버튼이 이니시스 통합창으로 열리거나 멈춤)
  - 대안: 카카오페이·네이버페이와 각각 직접 계약 → 채널 키를 `VITE_PORTONE_CHANNEL_KEY_KAKAOPAY` / `_NAVERPAY` 에 넣으면 코드 수정 없이 그 채널로 감
- [ ] PG 심사용 확인: 로그인 없이 볼 수 있는 상품·가격 페이지(프리미엄), 이용약관 제4조(이용권·환불), 개인정보처리방침(결제 위탁·국외 이전), 푸터 사업자 정보

## 2. 외부 콘솔 설정
- [ ] 카카오 디벨로퍼스 → Redirect URI: `https://sqldyangpa.com/api/auth/kakao/callback`, `https://www.sqldyangpa.com/api/auth/kakao/callback`
- [ ] 포트원 콘솔 → 웹훅 URL `https://sqldyangpa.com/api/payments/webhook` (버전 V2), 웹훅 시크릿 발급
- [ ] 포트원 API Secret **새로 발급**(테스트 때 쓴 것 폐기) — 운영에만 넣기
- [ ] Neon: 운영용 DB(또는 브랜치) 연결 → Production 에 `DATABASE_URL`. 테이블은 첫 요청 때 자동 생성 (`db/schema.sql` 과 같음)

## 3. Vercel 환경변수 (Production)
| 이름 | 값 | 비고 |
|---|---|---|
| `VITE_BETA_NO_AUTH` | `false` | 이게 있어야 화면에 로그인·프리미엄이 켜짐 (빌드 때 들어가므로 바꾸면 재배포) |
| `KAKAO_REST_API_KEY`, `KAKAO_CLIENT_SECRET` | 카카오 콘솔 | |
| `SESSION_SECRET` | 32자 이상 무작위 | 미리보기와 다른 값 |
| `DATABASE_URL` | Neon 운영 | |
| `PORTONE_API_SECRET` | 새로 발급한 실연동 Secret | 민감(Sensitive)으로 |
| `PORTONE_WEBHOOK_SECRET` | 포트원 웹훅 시크릿 | 민감 |
| `PORTONE_STORE_ID`, `VITE_PORTONE_STORE_ID` | 상점 ID | 공개값 |
| `VITE_PORTONE_CHANNEL_KEY` | 이니시스 **실** 채널 키 | 공개값 |
| `VITE_PORTONE_PG` | `inicis` | 결제자 이름·휴대폰·이메일 받기 |
| (선택) `VITE_PORTONE_CHANNEL_KEY_KAKAOPAY` / `_NAVERPAY` | 간편결제 직계약 채널 | |

## 4. 코드에서 남은 것
- [ ] `vercel.json` CSP 에 네이버페이·카카오 결제창 도메인(`https://*.naver.com`, `https://*.kakao.com`) 추가 — 대표 확인 필요 영역
- [ ] 무료 한도 실제 적용: 이론 하루 3챕터, 랜덤 퀴즈 하루 30문제, 모의고사 하루 1회 (프리미엄 표와 맞추기)
- [ ] (선택) index.html AdSense 자동 광고를 프리미엄에서 끄기

## 5. 열기 순서 (당일)
1. #324 → #407 머지 (24시간 배포 수 80 미만일 때)
2. Production 환경변수 입력 → 재배포
3. 대표 계정으로 **실제 5,500원 결제 → 마이페이지 확인 → 포트원 콘솔에서 전액 취소**(시험 결제라 전액) → 웹훅으로 마이페이지에 '취소됨'·이용권 종료 반영 확인
4. 카카오페이·네이버페이·카드 각각 1번씩 (모바일 1번 포함: 결제 후 돌아오는 화면)
5. 문제 생기면 되돌리기: Production 의 `VITE_BETA_NO_AUTH` 를 지우고 재배포 → 화면은 베타로, `PORTONE_API_SECRET` 를 지우면 결제 API 503 (이미 결제된 사람의 기간은 DB 에 그대로)

## 6. 열고 나서 매일 볼 것
- 포트원 콘솔: 결제 실패율, 웹훅 실패
- Vercel 런타임 로그: `/api/payments/*` 5xx
- DB: 결제 완료(PAID)인데 기간 없음, READY 로 10분 넘게 남은 주문 → CS 대시보드(별도 문서)에서 한 번에 보기

## 환불 요청 처리 (이메일로 접수)
사용자 화면에는 환불 버튼·안내가 없다. 요청이 오면:
1. 주문번호(마이페이지 결제 내역)와 카카오 계정 확인
2. 금액 = 이용약관 제4조 4항: 결제 금액 − 이용 일수 금액(시작일 포함, 1일 미만은 1일) − 나머지 금액의 10%. 이용 시작 전(이어 붙인 이용권)이면 전액
   - 계산은 `api/_lib/payments.ts` 의 `refundQuote()` 와 같다 (예: 7일권 하루 안 4,243원, 30일권 11일째 5,643원)
3. 포트원 콘솔 → 결제 내역 → 해당 주문 **부분 취소**(위 금액) → 웹훅이 이용권을 그 시각에 끝내고 환불 금액을 기록, 뒤에 이어 붙은 이용권은 앞으로 당김
4. 답장: 환불 금액과 카드사 입금까지 3~5영업일


## PG 사전심사 모드 (2026-12-08~)

베타는 그대로 두고 요금제·결제창·심사용 로그인만 연다. 무료 한도·최신 기출 잠금은 꺼진 채.

- Production 환경변수: `VITE_PRICING_OPEN=true`, `VITE_PORTONE_PG`, `VITE_PORTONE_STORE_ID`, `VITE_PORTONE_CHANNEL_KEY`(테스트 채널), `PORTONE_STORE_ID`, `PORTONE_API_SECRET`, `DATABASE_URL`, `SESSION_SECRET`, `REVIEW_LOGIN_ID`, `REVIEW_LOGIN_PASSWORD`(12자 이상)
- 심사 안내: `https://sqldyangpa.com/review-login` 에서 로그인 → 요금제 → 결제
- 서버는 베타 동안 `review:` 계정만 결제 준비를 받는다(`canPay`). 카카오 로그인 사용자는 403
- 심사가 끝나면: `REVIEW_LOGIN_*` 삭제, 테스트 결제 기록(`user_id like 'review:%'`) 정리, 실채널 키로 교체 후 정식 오픈 절차
