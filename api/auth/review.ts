// POST /api/auth/review — 결제대행사 심사용 아이디·비밀번호 로그인. 성공하면 카카오 로그인과 같은 로그인 쿠키를 준다.
// REVIEW_LOGIN_ID / REVIEW_LOGIN_PASSWORD 가 없으면 404 (꺼짐).
import { createHash, timingSafeEqual } from 'node:crypto';
import { REVIEW_PREFIX, SESSION_COOKIE, cookie, createSessionToken, isSecure, reviewLoginEnabled, siteOrigin } from '../_lib/session.js';

const same = (a: string, b: string) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

export async function POST(request: Request): Promise<Response> {
  if (!reviewLoginEnabled()) return Response.json({ error: 'off' }, { status: 404 });
  const from = request.headers.get('origin');
  if (from && from !== siteOrigin(request)) return Response.json({ error: 'forbidden' }, { status: 403 });
  let id = '', password = '';
  try { const b = await request.json(); id = String(b?.id || ''); password = String(b?.password || ''); } catch {}
  const okId = same(id, process.env.REVIEW_LOGIN_ID as string);
  const okPw = same(password, process.env.REVIEW_LOGIN_PASSWORD as string);
  if (!okId || !okPw) {
    await new Promise((r) => setTimeout(r, 800)); // 대입 시도를 늦춘다
    return Response.json({ error: 'wrong' }, { status: 401 });
  }
  const token = createSessionToken({ id: REVIEW_PREFIX + id, name: '김양파', avatarUrl: '', email: '' });
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Set-Cookie': cookie(SESSION_COOKIE, token, 30 * 86400, isSecure(request)) },
  });
}
