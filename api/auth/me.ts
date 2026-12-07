// GET /api/auth/me — 로그인 기능이 켜졌는지(enabled), 지금 로그인한 사용자(user), Pro 만료 시각(proUntil, ms)을 돌려준다.
import { SESSION_COOKIE, authEnabled, getCookie, loginEnabled, readSessionToken } from '../_lib/session.js';
import { paymentsEnabled, proUntil } from '../_lib/payments.js';

export async function GET(request: Request): Promise<Response> {
  const user = authEnabled() ? readSessionToken(getCookie(request, SESSION_COOKIE)) : null;
  // 카카오 로그인이 꺼져 있어도 심사용 계정으로 로그인했으면 로그인 화면(마이페이지 등)을 보여 준다
  const enabled = loginEnabled() || Boolean(user);
  let until: number | null = null;
  if (user && paymentsEnabled()) {
    try { until = await proUntil(user.id); } catch { until = null; } // DB 장애여도 로그인은 유지
  }
  return Response.json(
    { enabled, payments: enabled && paymentsEnabled(), user: user ? { ...user, proUntil: until } : null },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
