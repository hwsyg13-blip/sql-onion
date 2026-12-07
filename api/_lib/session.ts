// 카카오 로그인 공용 도구 — 서버 함수(api/auth/*)에서만 쓴다. 파일명이 _ 로 시작하는 폴더라 그 자체로는 함수가 아니다.
//
// 필요한 환경변수 (Vercel → Settings → Environment Variables, 브라우저에 노출되지 않게 VITE_ 접두사 없이):
//   KAKAO_REST_API_KEY   카카오 앱의 REST API 키
//   KAKAO_CLIENT_SECRET  카카오 로그인 Client Secret
//   SESSION_SECRET       로그인 쿠키 서명용 임의 문자열(32자 이상)
// 셋 중 하나라도 없으면 로그인 기능은 꺼진 것으로 본다(enabled: false).
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const SESSION_COOKIE = 'sqlo_session';
export const STATE_COOKIE = 'sqlo_kakao_state';
const SESSION_DAYS = 30;

// 카카오 콘솔에 Redirect URI 로 등록한 주소와 정확히 같아야 하므로 호스트를 아래 목록으로 제한한다
// 미리보기 배포(VERCEL_ENV=preview)에서는 그 배포의 브랜치 주소도 허용한다 (결제·로그인 시험용, 운영에는 영향 없음)
const PREVIEW_HOSTS = process.env.VERCEL_ENV === 'preview'
  ? [process.env.VERCEL_BRANCH_URL, process.env.VERCEL_URL].filter((h): h is string => Boolean(h))
  : [];
const ALLOWED_HOSTS = ['sqldyangpa.com', 'www.sqldyangpa.com', 'localhost:3000', ...PREVIEW_HOSTS];

export type SessionUser = { id: string; name: string; avatarUrl: string; email: string };

export function loginEnabled(): boolean {
  return Boolean(process.env.KAKAO_REST_API_KEY && process.env.KAKAO_CLIENT_SECRET && (process.env.SESSION_SECRET || '').length >= 16);
}

// 결제대행사(PG) 심사용 아이디·비밀번호 로그인 — REVIEW_LOGIN_ID / REVIEW_LOGIN_PASSWORD(12자 이상)를 넣었을 때만 켜진다.
// 이 계정의 사용자 id 는 'review:' 로 시작한다. 심사가 끝나면 두 환경변수를 지우면 꺼진다.
export const REVIEW_PREFIX = 'review:';
export function reviewLoginEnabled(): boolean {
  return Boolean(process.env.REVIEW_LOGIN_ID && (process.env.REVIEW_LOGIN_PASSWORD || '').length >= 12 && (process.env.SESSION_SECRET || '').length >= 16);
}
/** 카카오 로그인 또는 심사용 로그인 중 하나라도 켜져 있으면 로그인 쿠키를 읽는다 */
export function authEnabled(): boolean {
  return loginEnabled() || reviewLoginEnabled();
}
/** 베타 모드(운영 기본값) 동안에는 심사용 계정만 결제할 수 있다 — 결제를 정식으로 열 때 VITE_BETA_NO_AUTH=false */
export function canPay(userId: string): boolean {
  return process.env.VITE_BETA_NO_AUTH === 'false' || userId.startsWith(REVIEW_PREFIX);
}

export function siteOrigin(request: Request): string {
  const url = new URL(request.url);
  const host = request.headers.get('x-forwarded-host') || url.host;
  const safe = ALLOWED_HOSTS.includes(host) ? host : ALLOWED_HOSTS[0];
  const proto = safe.startsWith('localhost') ? 'http' : 'https';
  return `${proto}://${safe}`;
}

export function redirectUri(request: Request): string {
  return `${siteOrigin(request)}/api/auth/kakao/callback`;
}

export function randomState(): string {
  return randomBytes(24).toString('base64url');
}

function sign(body: string): string {
  return createHmac('sha256', process.env.SESSION_SECRET || '').update(body).digest('base64url');
}

/** 로그인 쿠키 값 = base64url(JSON) + '.' + 서명. 카카오 토큰은 저장하지 않는다(필요 없음). */
export function createSessionToken(user: SessionUser, now = Date.now()): string {
  const body = Buffer.from(JSON.stringify({ ...user, exp: now + SESSION_DAYS * 86400_000 })).toString('base64url');
  return `${body}.${sign(body)}`;
}

export function readSessionToken(token: string | undefined, now = Date.now()): SessionUser | null {
  if (!token || !process.env.SESSION_SECRET) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = Buffer.from(sign(body));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (typeof data.exp !== 'number' || data.exp < now || !data.id) return null;
    return { id: String(data.id), name: String(data.name || ''), avatarUrl: String(data.avatarUrl || ''), email: String(data.email || '') };
  } catch {
    return null;
  }
}

export function getCookie(request: Request, name: string): string | undefined {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return undefined;
}

export function cookie(name: string, value: string, maxAgeSec: number, secure: boolean): string {
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${secure ? '; Secure' : ''}`;
}

export function isSecure(request: Request): boolean {
  return !siteOrigin(request).startsWith('http://');
}

export function redirect(location: string, cookies: string[] = []): Response {
  const headers = new Headers({ Location: location, 'Cache-Control': 'no-store' });
  for (const c of cookies) headers.append('Set-Cookie', c);
  return new Response(null, { status: 302, headers });
}
