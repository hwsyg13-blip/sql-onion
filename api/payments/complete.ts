// POST /api/payments/complete {paymentId} — 결제창이 닫힌 뒤(또는 모바일 결제 후 돌아온 뒤) 브라우저가 부른다.
// 서버가 포트원에 같은 주문을 다시 조회해 금액·상태를 확인하고 나서야 Pro 기간을 연다.
import { SESSION_COOKIE, getCookie, loginEnabled, readSessionToken, siteOrigin } from '../_lib/session.js';
import { paymentsEnabled, sql, syncPayment } from '../_lib/payments.js';

export async function POST(request: Request): Promise<Response> {
  const from = request.headers.get('origin');
  if (from && from !== siteOrigin(request)) return Response.json({ error: 'forbidden' }, { status: 403 });
  if (!loginEnabled() || !paymentsEnabled()) return Response.json({ error: 'off' }, { status: 503 });
  const user = readSessionToken(getCookie(request, SESSION_COOKIE));
  if (!user) return Response.json({ error: 'login' }, { status: 401 });

  let paymentId = '';
  try { paymentId = String((await request.json())?.paymentId || ''); } catch {}
  if (!/^pro-[0-9a-f-]{36}$/.test(paymentId)) return Response.json({ error: 'bad-request' }, { status: 400 });

  // 다른 사람 주문은 확인해 주지 않는다
  const rows = await sql`select user_id from payments where payment_id = ${paymentId}`;
  if (!rows.length || rows[0].user_id !== user.id) return Response.json({ error: 'not-found' }, { status: 404 });

  try {
    const r = await syncPayment(paymentId);
    return Response.json(r, { status: r.ok ? 200 : 409, headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ ok: false, error: 'portone' }, { status: 502 });
  }
}
