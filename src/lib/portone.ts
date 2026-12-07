// @ts-nocheck
// 포트원 V2 결제 (브라우저 쪽). 채널은 환경변수로 고른다:
//   VITE_PORTONE_PG=kakaopay (기본) — 카카오페이 직접 채널, 구매자 정보 없이 간편결제
//   VITE_PORTONE_PG=inicis          — KG이니시스 V2 채널(카드·간편결제), 이니시스 규칙상 구매자 이름·전화·이메일 필수
// 1) /api/payments/prepare — 서버가 주문 번호·금액을 정함 (브라우저가 금액을 정하지 않는다)
// 2) 포트원 결제창 — PC 는 팝업으로 결과가 바로 오고, 모바일은 redirectUrl 로 페이지가 돌아온다
// 3) /api/payments/complete — 서버가 포트원에 다시 조회해 금액·상태를 확인한 뒤 프리미엄 기간을 연다
// 결제창 연결용 값(상점 ID·채널 키)은 공개돼도 되는 값이라 VITE_ 로 둔다. API Secret 은 서버에만 있다.
import PortOne from '@portone/browser-sdk/v2';

const STORE_ID = import.meta.env.VITE_PORTONE_STORE_ID as string | undefined;
const CHANNEL_KEY = (import.meta.env.VITE_PORTONE_CHANNEL_KEY || import.meta.env.VITE_PORTONE_CHANNEL_KEY_KAKAO) as string | undefined;
export const PG = (import.meta.env.VITE_PORTONE_PG === 'inicis' ? 'inicis' : 'kakaopay') as 'inicis' | 'kakaopay';
/** 이니시스 채널이면 결제 화면에서 구매자 이름·전화·이메일을 받아야 한다 */
export const needsBuyerInfo = PG === 'inicis';
const PAY_RETURN_PARAM = 'payReturn';

export const portoneConfigured = Boolean(STORE_ID && CHANNEL_KEY);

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

async function complete(paymentId: string) {
  const { status, data } = await post('/api/payments/complete', { paymentId });
  if (status === 200 && data?.ok) return { paymentId, proEnds: data.proEnds as number };
  if (status === 401) throw new Error('로그인이 풀렸어요. 다시 로그인한 뒤 마이페이지에서 결제 상태를 확인해 주세요.');
  throw new Error('결제 확인이 아직 안 됐어요. 결제가 됐다면 잠시 뒤 자동으로 반영돼요. 계속 안 되면 문의해 주세요.');
}

type Buyer = { fullName: string; phoneNumber: string; email: string };

/** plan: 'week'(7일 5,500원) | 'month'(30일 9,900원). 금액은 서버가 정한다. buyer: 이니시스 채널일 때만 필요. */
export async function payProWithKakao(plan: 'week' | 'month', buyer?: Buyer) {
  if (needsBuyerInfo && !(buyer?.fullName && buyer?.phoneNumber && buyer?.email)) throw new Error('구매자 이름·전화번호·이메일을 입력해 주세요.');
  if (!portoneConfigured) throw new Error('결제 설정이 아직 없어요.');
  const { status, data } = await post('/api/payments/prepare', { plan });
  if (status === 401) throw new Error('결제하려면 먼저 카카오로 로그인해 주세요.');
  if (status !== 200 || !data?.paymentId) throw new Error('결제를 시작하지 못했어요. 잠시 뒤 다시 시도해 주세요.');

  const back = new URL(window.location.href);
  back.searchParams.set(PAY_RETURN_PARAM, '1');
  const result = await PortOne.requestPayment({
    storeId: STORE_ID!,
    channelKey: CHANNEL_KEY!,
    paymentId: data.paymentId,
    orderName: data.orderName,
    totalAmount: data.totalAmount,
    currency: 'CURRENCY_KRW',
    payMethod: PG === 'inicis' ? 'CARD' : 'EASY_PAY',
    customer: PG === 'inicis'
      ? { customerId: data.customerId, fullName: buyer!.fullName, phoneNumber: buyer!.phoneNumber, email: buyer!.email }
      : { customerId: data.customerId },
    redirectUrl: back.toString(), // 모바일: 결제 후 이 주소로 돌아옴 (?paymentId=...&code=...)
  });
  if (!result) throw new Error('결제창을 열지 못했어요.');
  if (result.code) throw new Error(result.message || '결제가 취소되었어요.');
  return complete(data.paymentId);
}

/** 모바일 결제 후 돌아온 페이지에서 한 번 부른다. 돌아온 경우가 아니면 null. */
export async function finishRedirectPayment(): Promise<null | { ok: true; proEnds: number } | { ok: false; message: string }> {
  const url = new URL(window.location.href);
  if (url.searchParams.get(PAY_RETURN_PARAM) !== '1') return null;
  const paymentId = url.searchParams.get('paymentId') || '';
  const code = url.searchParams.get('code');
  const message = url.searchParams.get('message');
  for (const k of [PAY_RETURN_PARAM, 'paymentId', 'code', 'message', 'pgCode', 'pgMessage', 'transactionType', 'txId']) url.searchParams.delete(k);
  window.history.replaceState(window.history.state, '', url.toString());
  if (code) return { ok: false, message: message || '결제가 취소되었어요.' };
  try {
    const r = await complete(paymentId);
    return { ok: true, proEnds: r.proEnds };
  } catch (e: any) {
    return { ok: false, message: e.message };
  }
}
