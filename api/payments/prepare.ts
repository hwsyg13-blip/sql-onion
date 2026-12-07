// POST /api/payments/prepare — 결제창을 열기 전에 서버가 주문 번호와 금액을 정해 DB 에 READY 로 적는다.
// 금액은 서버 상수(PRO_PRICE)만 쓴다. 브라우저는 돌려받은 값 그대로 포트원 결제창을 연다.
import { SESSION_COOKIE, getCookie, loginEnabled, readSessionToken, siteOrigin } from '../_lib/session.js';
import { PRO_ORDER_NAME, PRO_PRICE, newPaymentId, paymentsEnabled, sql } from '../_lib/payments.js';

export async function POST(request: Request): Promise<Response> {
  const from = request.headers.get('origin');
  if (from && from !== siteOrigin(request)) return Response.json({ error: 'forbidden' }, { status: 403 });
  if (!loginEnabled() || !paymentsEnabled()) return Response.json({ error: 'off' }, { status: 503 });
  const user = readSessionToken(getCookie(request, SESSION_COOKIE));
  if (!user) return Response.json({ error: 'login' }, { status: 401 });

  const paymentId = newPaymentId();
  await sql`insert into payments (payment_id, user_id, amount, status) values (${paymentId}, ${user.id}, ${PRO_PRICE}, 'READY')`;
  return Response.json(
    { paymentId, orderName: PRO_ORDER_NAME, totalAmount: PRO_PRICE, customerId: user.id },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
