// POST /api/payments/webhook — 포트원이 결제 완료·취소를 알려 주는 곳 (포트원 콘솔 웹훅 URL 에 등록).
// 브라우저가 결제 직후 창을 닫아 complete 를 못 불러도 여기서 반영된다. 본문 내용은 믿지 않고
// 서명 확인 → paymentId 만 꺼내 → 포트원 API 로 다시 조회해서 반영한다.
import { syncPayment, verifyWebhook } from '../_lib/payments.js';

export async function POST(request: Request): Promise<Response> {
  const secret = process.env.PORTONE_WEBHOOK_SECRET || '';
  const body = await request.text();
  if (!verifyWebhook(body, request.headers, secret)) return new Response('invalid signature', { status: 401 });

  let paymentId = '';
  try { paymentId = String(JSON.parse(body)?.data?.paymentId || ''); } catch {}
  if (!paymentId.startsWith('pro-')) return new Response('ignored', { status: 200 }); // 다른 상품·테스트 핑

  try {
    await syncPayment(paymentId);
    return new Response('ok', { status: 200 });
  } catch {
    return new Response('retry', { status: 500 }); // 포트원이 다시 보내 준다
  }
}
