-- 결제·이용권 기록 (Vercel Marketplace Postgres = Neon). Supabase 는 쓰지 않는다.
-- 서버 함수가 처음 DB 를 쓸 때 같은 내용으로 자동 생성한다(api/_lib/payments.ts ensureSchema). 손으로 만들 때는 SQL Editor 에 붙여 넣어도 안전.
-- 브라우저는 이 DB 에 직접 접근하지 않는다. 서버 함수(api/payments/*, api/auth/me)만 DATABASE_URL 로 읽고 쓴다.

create table if not exists payments (
  payment_id   text primary key,                 -- 서버가 만든 주문 번호 (pro-<uuid>)
  user_id      text not null,                    -- 카카오 회원번호
  plan         text not null check (plan in ('week','month')),  -- 프리미엄 7일 / 30일
  amount       integer not null,                 -- 서버가 정한 금액 (api/_lib/payments.ts PLANS, 포트원 조회 금액과 같아야 PAID)
  status       text not null default 'READY'
               check (status in ('READY','PAID','CANCELLED','FAILED')),
  pro_starts   timestamptz,                      -- 이 결제로 열린 프리미엄 기간
  pro_ends     timestamptz,
  paid_at      timestamptz,
  cancelled_at timestamptz,
  method       text,                             -- 결제 수단 이름 (카카오페이, 신한카드 …) — 결제 내역 표시용
  receipt_url  text,                             -- 결제사 영수증 주소
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists payments_user_idx on payments (user_id, status, pro_ends desc);
-- 예전에 만든 테이블에 나중 칸 추가 (자동 생성 코드도 같은 일을 함)
alter table payments add column if not exists method text;
alter table payments add column if not exists receipt_url text;

-- 마이페이지 환불 (일할 계산) — 2026-12-07
alter table payments add column if not exists refund_amount integer;
alter table payments add column if not exists refund_requested_at timestamptz;
