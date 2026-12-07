// POST /api/payments/prepare — 결제창을 열기 전에 서버가 주문 번호와 금액을 정해 DB 에 READY 로 적는다.
// 브라우저는 상품(week|month)만 고른다. 금액은 서버 상수(PLANS)로 정하고, 브라우저는 돌려받은 값 그대로 결제창을 연다.
import { SESSION_COOKIE, authEnabled, canPay, getCookie, readSessionToken, siteOrigin } from '../_lib/session.js';
import { PLANS, isPlanId, newPaymentId, paymentsEnabled, sql } from '../_lib/payments.js';

export async function POST(request: Request): Promise<Response> {
  const from = request.headers.get('origin');
  if (from && from !== siteOrigin(request)) return Response.json({ error: 'forbidden' }, { status: 403 });
  if (!authEnabled() || !paymentsEnabled()) return Response.json({ error: 'off' }, { status: 503 });
  const user = readSessionToken(getCookie(request, SESSION_COOKIE));
  if (!user) return Response.json({ error: 'login' }, { status: 401 });
  if (!canPay(user.id)) return Response.json({ error: 'not-open' }, { status: 403 });

  let plan: unknown = '';
  try { plan = (await request.json())?.plan; } catch {}
  if (!isPlanId(plan)) return Response.json({ error: 'bad-plan' }, { status: 400 });
  const { price, orderName } = PLANS[plan];

  const paymentId = newPaymentId();
  await sql`insert into payments (payment_id, user_id, plan, amount, status) values (${paymentId}, ${user.id}, ${plan}, ${price}, 'READY')`;
  return Response.json(
    { paymentId, orderName, totalAmount: price, customerId: user.id },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
