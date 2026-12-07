// GET /api/payments/history — 마이페이지 결제 내역 (로그인한 본인 것만)
import { SESSION_COOKIE, getCookie, loginEnabled, readSessionToken } from '../_lib/session.js';
import { paymentHistory, paymentsEnabled } from '../_lib/payments.js';

export async function GET(request: Request): Promise<Response> {
  if (!loginEnabled() || !paymentsEnabled()) return Response.json({ error: 'off' }, { status: 503 });
  const user = readSessionToken(getCookie(request, SESSION_COOKIE));
  if (!user) return Response.json({ error: 'login' }, { status: 401 });
  try {
    const items = await paymentHistory(user.id);
    return Response.json({ items }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'db' }, { status: 502 });
  }
}
