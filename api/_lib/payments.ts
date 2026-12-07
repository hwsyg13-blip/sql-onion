// 결제 공용 도구 — 서버 함수(api/payments/*, api/auth/me)에서만 쓴다.
//
// 원칙: 금액·상태는 브라우저 말을 믿지 않는다. 서버가 주문(READY)과 금액을 정하고, 결제 뒤에는 포트원 API 로
// 같은 주문을 다시 조회해 '결제 완료 + 그 상품의 금액 + 원화'일 때만 프리미엄 기간을 연다.
//
// 필요한 환경변수 (VITE_ 접두사 없이 — 브라우저에 노출되지 않게):
//   PORTONE_API_SECRET      포트원 콘솔 → 결제 연동 → API Secret (V2)
//   PORTONE_WEBHOOK_SECRET  포트원 콘솔 → 웹훅 → 시크릿 (whsec_...)
//   PORTONE_STORE_ID        (선택) 조회한 결제가 우리 상점 것인지 확인
//   DATABASE_URL            Vercel Storage(Neon) 연결 시 자동으로 들어감
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

// 상품 (가격은 부가세 포함). 가격·기간을 바꾸면 화면(src/screens/PricingScreen.tsx PASSES)도 같이 바꾼다.
export const PLANS = {
  week:  { price: 5500, days: 7,  orderName: 'SQLD양파 프리미엄 7일' },
  month: { price: 9900, days: 30, orderName: 'SQLD양파 프리미엄 30일' },
} as const;
export type PlanId = keyof typeof PLANS;
export function isPlanId(v: unknown): v is PlanId {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(PLANS, v);
}
const DAY = 86400_000;

export function paymentsEnabled(): boolean {
  return Boolean(process.env.PORTONE_API_SECRET && process.env.DATABASE_URL);
}

export function newPaymentId(): string {
  return `pro-${randomUUID()}`;
}

// ---- DB (테스트에서 가짜로 바꿔 끼울 수 있게 함수 하나로 감쌈) ----
export type Sql = (strings: TemplateStringsArray, ...values: unknown[]) => Promise<any[]>;
let sqlImpl: Sql | null = null;
export function setSql(fake: Sql | null) { sqlImpl = fake; }
let schemaReady: Promise<void> | null = null;
export async function sql(strings: TemplateStringsArray, ...values: unknown[]): Promise<any[]> {
  if (!sqlImpl) {
    const { neon } = await import('@neondatabase/serverless');
    const db = neon(process.env.DATABASE_URL as string) as unknown as Sql;
    sqlImpl = db;
    // 테이블이 없으면 만든다 (db/schema.sql 과 같은 내용, 여러 번 실행해도 안전) — 인스턴스마다 한 번
    schemaReady = ensureSchema(db);
  }
  if (schemaReady) await schemaReady;
  return sqlImpl(strings, ...values);
}

async function ensureSchema(db: Sql): Promise<void> {
  await db`create table if not exists payments (
    payment_id text primary key, user_id text not null,
    plan text not null check (plan in ('week','month')), amount integer not null,
    status text not null default 'READY' check (status in ('READY','PAID','CANCELLED','FAILED')),
    pro_starts timestamptz, pro_ends timestamptz, paid_at timestamptz, cancelled_at timestamptz,
    created_at timestamptz not null default now(), updated_at timestamptz not null default now())`;
  await db`create index if not exists payments_user_idx on payments (user_id, status, pro_ends desc)`;
  // 결제 내역·영수증 화면용 (나중에 추가한 칸)
  await db`alter table payments add column if not exists method text`;
  await db`alter table payments add column if not exists receipt_url text`;
}

export type PaymentRow = {
  payment_id: string; user_id: string; plan: string; amount: number; status: string;
  pro_starts: string | null; pro_ends: string | null;
};

/** 현재 Pro 만료 시각(ms). 없으면 null. 취소된 결제는 빼고 가장 늦은 끝 시각. */
export async function proUntil(userId: string, now = Date.now()): Promise<number | null> {
  const rows = await sql`select max(pro_ends) as until from payments where user_id = ${userId} and status = 'PAID'`;
  const until = rows[0]?.until ? new Date(rows[0].until).getTime() : null;
  return until && until > now ? until : null;
}

// ---- 포트원 API ----
export type PortOnePayment = {
  id: string; status: string; storeId?: string;
  amount?: { total?: number }; currency?: string; paidAt?: string; cancelledAt?: string;
  method?: { type?: string; provider?: string; card?: { name?: string } };
  receiptUrl?: string;
};

const EASY_PAY_NAMES: Record<string, string> = {
  KAKAOPAY: '카카오페이', NAVERPAY: '네이버페이', TOSSPAY: '토스페이', PAYCO: '페이코', SAMSUNGPAY: '삼성페이', APPLEPAY: '애플페이',
};

/** 결제 내역에 보여줄 결제 수단 이름 (예: 카카오페이, 신한카드). 모르면 null. */
export function methodLabel(p: PortOnePayment): string | null {
  const m = p.method;
  if (!m?.type) return null;
  if (m.type === 'PaymentMethodEasyPay') return EASY_PAY_NAMES[m.provider || ''] || '간편결제';
  if (m.type === 'PaymentMethodCard') return m.card?.name || '카드';
  if (m.type === 'PaymentMethodTransfer') return '계좌이체';
  return null;
}

/** receiptUrl 은 결제사 영수증 페이지만 받는다 (https 아닌 값은 버림) */
function safeReceipt(u: unknown): string | null {
  return typeof u === 'string' && /^https:\/\//.test(u) ? u : null;
}

export type HistoryItem = {
  paymentId: string; plan: string; amount: number; status: 'PAID' | 'CANCELLED';
  method: string | null; receiptUrl: string | null;
  paidAt: number | null; proStarts: number | null; proEnds: number | null; cancelledAt: number | null;
};
const ms = (v: unknown) => (v ? new Date(v as string).getTime() : null);

/** 마이페이지 결제 내역 — 결제 완료·취소된 것만, 최근 순 */
export async function paymentHistory(userId: string): Promise<HistoryItem[]> {
  const rows = await sql`select payment_id, plan, amount, status, method, receipt_url, paid_at, pro_starts, pro_ends, cancelled_at
    from payments where user_id = ${userId} and status in ('PAID','CANCELLED') and paid_at is not null
    order by paid_at desc limit 50`;
  return rows.map((r: any) => ({
    paymentId: r.payment_id, plan: r.plan, amount: r.amount, status: r.status,
    method: r.method ?? null, receiptUrl: r.receipt_url ?? null,
    paidAt: ms(r.paid_at), proStarts: ms(r.pro_starts), proEnds: ms(r.pro_ends), cancelledAt: ms(r.cancelled_at),
  }));
}

export async function fetchPortOnePayment(paymentId: string, f: typeof fetch = fetch): Promise<PortOnePayment | null> {
  const res = await f(`https://api.portone.io/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `PortOne ${process.env.PORTONE_API_SECRET}` },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`portone ${res.status}`);
  return (await res.json()) as PortOnePayment;
}

/** 포트원 조회 결과가 우리 주문과 맞는지. 맞지 않으면 이유 문자열. */
export function checkPaid(p: PortOnePayment, row: PaymentRow): string | null {
  if (p.id !== row.payment_id) return 'id';
  if (p.status !== 'PAID') return `status:${p.status}`;
  if (!isPlanId(row.plan)) return 'plan';
  if (p.amount?.total !== row.amount || row.amount !== PLANS[row.plan].price) return 'amount';
  if (p.currency && p.currency !== 'KRW') return 'currency';
  const store = process.env.PORTONE_STORE_ID;
  if (store && p.storeId && p.storeId !== store) return 'store';
  return null;
}

/**
 * 주문 하나를 포트원 상태에 맞춰 DB 에 반영한다. complete(브라우저)와 webhook(포트원) 둘 다 이걸 부르므로
 * 몇 번 불려도 결과가 같아야 한다(이미 PAID 면 기간을 다시 늘리지 않음).
 */
export async function syncPayment(paymentId: string, f: typeof fetch = fetch, now = Date.now()):
  Promise<{ ok: boolean; status: string; reason?: string; proEnds?: number }> {
  const rows = await sql`select * from payments where payment_id = ${paymentId}`;
  const row = rows[0] as PaymentRow | undefined;
  if (!row) return { ok: false, status: 'UNKNOWN', reason: 'no-order' };

  const p = await fetchPortOnePayment(paymentId, f);
  if (!p) return { ok: false, status: row.status, reason: 'not-found' };

  if (p.status === 'CANCELLED' || p.status === 'PARTIAL_CANCELLED') {
    if (row.status === 'PAID') {
      // 환불(결제 취소)하면 그 시점에 이 결제로 열린 프리미엄이 끝난다
      const ends = new Date(Math.min(now, row.pro_ends ? new Date(row.pro_ends).getTime() : now));
      await sql`update payments set status = 'CANCELLED', cancelled_at = now(), pro_ends = ${ends.toISOString()}, updated_at = now() where payment_id = ${paymentId}`;
    } else if (row.status === 'READY') {
      await sql`update payments set status = 'CANCELLED', cancelled_at = now(), updated_at = now() where payment_id = ${paymentId}`;
    }
    return { ok: false, status: 'CANCELLED' };
  }

  if (row.status === 'PAID') {
    return { ok: true, status: 'PAID', proEnds: row.pro_ends ? new Date(row.pro_ends).getTime() : undefined };
  }
  if (row.status !== 'READY') return { ok: false, status: row.status, reason: 'state' };

  const bad = checkPaid(p, row);
  if (bad) {
    if (p.status === 'FAILED') await sql`update payments set status = 'FAILED', updated_at = now() where payment_id = ${paymentId}`;
    return { ok: false, status: row.status, reason: bad };
  }

  // 이미 프리미엄 기간이 남아 있으면 그 뒤에 이어 붙인다 (checkPaid 가 plan 을 확인함)
  const current = await proUntil(row.user_id, now);
  const starts = Math.max(now, current ?? 0);
  const ends = starts + PLANS[row.plan as PlanId].days * DAY;
  const updated = await sql`
    update payments set status = 'PAID', paid_at = now(),
      pro_starts = ${new Date(starts).toISOString()}, pro_ends = ${new Date(ends).toISOString()},
      method = ${methodLabel(p)}, receipt_url = ${safeReceipt(p.receiptUrl)}, updated_at = now()
    where payment_id = ${paymentId} and status = 'READY' returning pro_ends`;
  if (!updated.length) {
    // complete 와 webhook 이 동시에 들어와 다른 쪽이 먼저 반영함
    const again = await sql`select pro_ends from payments where payment_id = ${paymentId}`;
    return { ok: true, status: 'PAID', proEnds: again[0]?.pro_ends ? new Date(again[0].pro_ends).getTime() : undefined };
  }
  return { ok: true, status: 'PAID', proEnds: ends };
}

// ---- 웹훅 서명 (포트원 V2 = Standard Webhooks) ----
const TOLERANCE_SEC = 5 * 60;

export function verifyWebhook(body: string, headers: Headers, secret: string, nowSec = Math.floor(Date.now() / 1000)): boolean {
  const id = headers.get('webhook-id');
  const ts = headers.get('webhook-timestamp');
  const sigHeader = headers.get('webhook-signature');
  if (!id || !ts || !sigHeader || !secret) return false;
  const t = Number(ts);
  if (!Number.isFinite(t) || Math.abs(nowSec - t) > TOLERANCE_SEC) return false;
  const key = Buffer.from(secret.startsWith('whsec_') ? secret.slice(6) : secret, 'base64');
  const expected = createHmac('sha256', key).update(`${id}.${ts}.${body}`).digest();
  return sigHeader.split(' ').some(part => {
    const [ver, sig] = part.split(',');
    if (ver !== 'v1' || !sig) return false;
    const given = Buffer.from(sig, 'base64');
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}
