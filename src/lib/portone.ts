// @ts-nocheck
// 포트원 V2 결제 (브라우저 쪽).
// 1) /api/payments/prepare — 서버가 주문 번호·금액을 정함 (브라우저가 금액을 정하지 않는다)
// 2) 포트원 결제창 — PC 는 결과가 바로 오고, 모바일은 redirectUrl 로 페이지가 돌아온다
// 3) /api/payments/complete — 서버가 포트원에 다시 조회해 금액·상태를 확인한 뒤 프리미엄 기간을 연다
//
// 결제 수단: 카카오페이 · 네이버페이 · 카드
//   기본은 채널 하나(VITE_PORTONE_CHANNEL_KEY, 지금은 KG이니시스 V2)로 셋 다 연다.
//   - 카드: payMethod CARD
//   - 카카오페이·네이버페이: payMethod EASY_PAY + easyPayProvider (이니시스는 '간편결제 다이렉트 호출' 신청이 돼 있어야 바로 뜬다)
//   카카오페이·네이버페이를 각각 직접 계약해 채널을 따로 받으면 VITE_PORTONE_CHANNEL_KEY_KAKAOPAY / _NAVERPAY 에 넣는다.
//   VITE_PORTONE_PG=inicis 인 채널은 이니시스 규칙상 구매자 이름이 필요하고, PC 결제일 때만 전화·이메일도 필요하다(모바일은 선택).
//   이름은 화면에서 묻지 않고 카카오 프로필 이름을 넘긴다.
//   우리 서버는 이 값을 받지도 저장하지도 않는다 — 결제창에만 넘긴다.
// 결제창 연결용 값(상점 ID·채널 키)은 공개돼도 되는 값이라 VITE_ 로 둔다. API Secret 은 서버에만 있다.
import PortOne from '@portone/browser-sdk/v2';

const env = import.meta.env;
const STORE_ID = env.VITE_PORTONE_STORE_ID as string | undefined;
const MAIN_CHANNEL = (env.VITE_PORTONE_CHANNEL_KEY || env.VITE_PORTONE_CHANNEL_KEY_KAKAO) as string | undefined;
export const PG = (env.VITE_PORTONE_PG === 'inicis' ? 'inicis' : 'kakaopay') as 'inicis' | 'kakaopay';
const PAY_RETURN_PARAM = 'payReturn';

export type PayMethod = 'kakaopay' | 'naverpay' | 'card';
export const PAY_METHODS: { id: PayMethod; label: string }[] = [
  { id: 'kakaopay', label: '카카오페이' },
  { id: 'naverpay', label: '네이버페이' },
  { id: 'card', label: '카드' },
];

type Route = { channelKey: string | undefined; payMethod: 'CARD' | 'EASY_PAY'; provider?: string; inicis: boolean };
function routeFor(method: PayMethod): Route {
  if (method === 'kakaopay' && env.VITE_PORTONE_CHANNEL_KEY_KAKAOPAY) return { channelKey: env.VITE_PORTONE_CHANNEL_KEY_KAKAOPAY, payMethod: 'EASY_PAY', inicis: false };
  if (method === 'naverpay' && env.VITE_PORTONE_CHANNEL_KEY_NAVERPAY) return { channelKey: env.VITE_PORTONE_CHANNEL_KEY_NAVERPAY, payMethod: 'EASY_PAY', inicis: false };
  if (method === 'card') return { channelKey: MAIN_CHANNEL, payMethod: 'CARD', inicis: PG === 'inicis' };
  return {
    channelKey: MAIN_CHANNEL, payMethod: 'EASY_PAY', inicis: PG === 'inicis',
    provider: method === 'naverpay' ? 'EASY_PAY_PROVIDER_NAVERPAY' : 'EASY_PAY_PROVIDER_KAKAOPAY',
  };
}

export type BuyerField = 'fullName' | 'phoneNumber' | 'email';
// 포트원 SDK 처럼 UA 로 PC/모바일을 나눈다 (iPadOS 데스크톱 UA 는 양쪽 다 PC 로 본다)
const isMobileUA = () => typeof navigator !== 'undefined' && /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
/** 이 결제 수단에서 결제사가 꼭 받으라고 하는 구매자 정보. 필요 없으면 빈 배열 */
export function buyerFields(method: PayMethod): BuyerField[] {
  if (!routeFor(method).inicis) return [];
  return isMobileUA() ? ['fullName'] : ['fullName', 'phoneNumber', 'email'];
}
export const portoneConfigured = Boolean(STORE_ID && MAIN_CHANNEL);

/** 결제가 끝나지 않았을 때 화면이 구분해서 보여줄 수 있게 종류를 붙인 오류 */
export class PayError extends Error {
  kind: 'cancel' | 'fail' | 'pending' | 'login';
  paymentId?: string;
  constructor(kind: PayError['kind'], message: string, paymentId?: string) {
    super(message); this.kind = kind; this.paymentId = paymentId;
  }
}

async function post(path: string, body?: any) {
  const res = await fetch(path, {
    method: 'POST', credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data: any = null;
  try { data = await res.json(); } catch {}
  return { status: res.status, data };
}

// 서버가 결과를 아직 모르는 경우(포트원 조회 실패, 결제사 쪽 처리 중)만 'pending'.
// 결제 실패·금액 불일치처럼 결제가 안 된 게 확실하면 'fail' 로 보낸다.
const WAITS = [0, 1500, 3000, 5000];
const UNKNOWN_PG = /^status:(READY|PENDING|VIRTUAL_ACCOUNT_ISSUED)$/;
async function complete(paymentId: string, waits = WAITS) {
  for (const w of waits) {
    if (w) await new Promise(res => setTimeout(res, w));
    let r: { status: number; data: any };
    try { r = await post('/api/payments/complete', { paymentId }); } catch { continue; }
    if (r.status === 200 && r.data?.ok) return { paymentId, proEnds: r.data.proEnds as number };
    if (r.data?.status === 'CANCELLED') throw new PayError('cancel', '', paymentId);
    if (r.status === 401) throw new PayError('login', '로그인이 풀렸어요. 다시 로그인하면 마이페이지에서 결제 상태를 볼 수 있어요.', paymentId);
    const reason = String(r.data?.reason || '');
    if (r.status === 409 && reason && reason !== 'not-found' && !UNKNOWN_PG.test(reason)) {
      throw new PayError('fail', reason.startsWith('status:') ? '' : '결제 정보가 맞지 않아 이용권을 열지 못했어요. 돈이 빠져나갔다면 주문번호와 함께 문의해 주세요.', paymentId);
    }
  }
  throw new PayError('pending', '', paymentId);
}

/** 확인이 늦어진 주문을 다시 확인한다 (확인 대기 화면의 '다시 확인') */
export const recheckPayment = (paymentId: string) => complete(paymentId, [0]);

/** 결제창에서 돌아온 실패 결과를 사용자 취소와 결제 실패로 나눈다 */
function failureOf(code: string, message?: string, paymentId?: string) {
  const msg = message || '';
  const cancelled = /취소|cancel/i.test(msg) || /CANCEL/i.test(code);
  return cancelled ? new PayError('cancel', '', paymentId) : new PayError('fail', msg, paymentId);
}

type Buyer = { fullName: string; phoneNumber?: string; email?: string };

/** 모바일에서 결제창으로 넘어갔다 돌아왔을 때 이어서 보여줄 정보 */
const PENDING_KEY = 'sqlo_pay_pending';
export function readPendingPay(): null | { plan: string; method: PayMethod } {
  try { return JSON.parse(sessionStorage.getItem(PENDING_KEY) || 'null'); } catch { return null; }
}

/**
 * plan: 'week'(7일 5,500원) | 'month'(30일 9,900원). 금액은 서버가 정한다.
 * onWindow: 결제창이 열리기 직전에 부른다 (화면을 '결제창에서 결제를 마쳐 주세요' 로 바꾸는 데 씀)
 * onVerify: 결제창에서 결제가 끝나 서버 확인을 시작할 때 부른다
 */
export async function payPremium(plan: 'week' | 'month', method: PayMethod, buyer?: Buyer, hooks?: { onWindow?: () => void; onVerify?: () => void }) {
  const route = routeFor(method);
  if (!STORE_ID || !route.channelKey) throw new PayError('fail', '지금은 결제를 받을 수 없어요. 잠시 뒤 다시 시도해 주세요.');
  if (buyerFields(method).some(k => !buyer?.[k])) throw new PayError('fail', '결제자 정보를 입력해 주세요.');
  const { status, data } = await post('/api/payments/prepare', { plan });
  if (status === 401) throw new PayError('login', '결제하려면 카카오 로그인이 필요해요.');
  if (status !== 200 || !data?.paymentId) throw new PayError('fail', '결제를 시작하지 못했어요. 잠시 뒤 다시 시도해 주세요.');

  try { sessionStorage.setItem(PENDING_KEY, JSON.stringify({ plan, method })); } catch {}
  const back = new URL(window.location.href);
  back.searchParams.set(PAY_RETURN_PARAM, '1');
  hooks?.onWindow?.();
  const result = await PortOne.requestPayment({
    storeId: STORE_ID,
    channelKey: route.channelKey,
    paymentId: data.paymentId,
    orderName: data.orderName,
    totalAmount: data.totalAmount,
    currency: 'CURRENCY_KRW',
    payMethod: route.payMethod,
    ...(route.provider ? { easyPay: { easyPayProvider: route.provider } } : {}),
    customer: {
      customerId: data.customerId,
      ...(route.inicis && buyer?.fullName ? { fullName: buyer.fullName } : {}),
      ...(route.inicis && buyer?.phoneNumber ? { phoneNumber: buyer.phoneNumber } : {}),
      ...(route.inicis && buyer?.email ? { email: buyer.email } : {}),
    },
    redirectUrl: back.toString(), // 모바일: 결제 후 이 주소로 돌아옴 (?paymentId=...&code=...)
  });
  if (!result) throw new PayError('fail', '결제창을 열지 못했어요. 브라우저의 팝업 차단을 확인해 주세요.', data.paymentId);
  if (result.code) throw failureOf(result.code, result.message, data.paymentId);
  hooks?.onVerify?.();
  try { return await complete(data.paymentId); } finally { try { sessionStorage.removeItem(PENDING_KEY); } catch {} }
}

/** 모바일 결제 후 돌아온 주소인지 (App 이 첫 화면을 결제 화면으로 고를 때 씀) */
export function isPayReturn(): boolean {
  try { return new URL(window.location.href).searchParams.get(PAY_RETURN_PARAM) === '1'; } catch { return false; }
}

/** 모바일 결제 후 돌아온 페이지에서 한 번 부른다. 돌아온 경우가 아니면 null. */
export async function finishRedirectPayment(): Promise<null | { paymentId: string; proEnds: number }> {
  const url = new URL(window.location.href);
  if (url.searchParams.get(PAY_RETURN_PARAM) !== '1') return null;
  const paymentId = url.searchParams.get('paymentId') || '';
  const code = url.searchParams.get('code');
  const message = url.searchParams.get('message');
  for (const k of [PAY_RETURN_PARAM, 'paymentId', 'code', 'message', 'pgCode', 'pgMessage', 'transactionType', 'txId']) url.searchParams.delete(k);
  window.history.replaceState(window.history.state, '', url.toString());
  try {
    if (code) throw failureOf(code, message || '', paymentId);
    return await complete(paymentId);
  } finally {
    try { sessionStorage.removeItem(PENDING_KEY); } catch {}
  }
}

// 예전 이름 (다른 곳에서 부르던 것)
export const payProWithKakao = (plan: 'week' | 'month', buyer?: Buyer) => payPremium(plan, 'kakaopay', buyer);
