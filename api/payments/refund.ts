// POST /api/payments/refund {paymentId, confirm} — 마이페이지 환불.
// confirm 없이 부르면 돌려받을 금액만 계산해 준다. 금액은 서버가 계산한다(이용약관의 일할 계산).
import { SESSION_COOKIE, getCookie, loginEnabled, readSessionToken, siteOrigin } from '../_lib/session.js';
import { paymentsEnabled, refundPayment } from '../_lib/payments.js';

export async function POST(request: Request): Promise<Response> {
  const from = request.headers.get('origin');
  if (from && from !== siteOrigin(request)) return Response.json({ error: 'forbidden' }, { status: 403 });
  if (!loginEnabled() || !paymentsEnabled()) return Response.json({ error: 'off' }, { status: 503 });
  const user = readSessionToken(getCookie(request, SESSION_COOKIE));
  if (!user) return Response.json({ error: 'login' }, { status: 401 });

  let paymentId = '', confirm = false;
  try { const b = await request.json(); paymentId = String(b?.paymentId || ''); confirm = b?.confirm === true; } catch {}
  if (!/^pro-[0-9a-f-]{36}$/.test(paymentId)) return Response.json({ error: 'bad-request' }, { status: 400 });
  try {
    const r = await refundPayment(paymentId, user.id, confirm);
    return Response.json(r.body, { status: r.status, headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'server' }, { status: 502 });
  }
}
