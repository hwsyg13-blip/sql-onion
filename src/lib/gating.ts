// @ts-nocheck
// 무료·프리미엄 권한 분기
// - 무료 한도(하루 횟수)는 screens/PricingScreen 의 sqloUsage
// - 최신 연도 기출(지금 2026년)은 프리미엄 전용. 그 전 연도 회차는 무료 하루 1회로 연다.
//   2027년 회차가 추가되면 2027년이 프리미엄 전용이 되고 2026년은 무료 쪽으로 넘어간다.
import { EXAM_SETS } from '../data/quizBank';

const yearOf = (set) => Number((String(set?.date || '').match(/(\d{4})년/) || [])[1] || 0);
export const PREMIUM_EXAM_YEAR = Math.max(0, ...EXAM_SETS.map(yearOf));

/** 프리미엄 이용권이 있어야 여는 회차인지 (round-NN) */
export function isPremiumRound(examId: string) {
  const set = EXAM_SETS.find((s) => s.id === examId);
  return Boolean(set) && yearOf(set) >= PREMIUM_EXAM_YEAR;
}

/** 로그인 전에도 열어 주는 맛보기 회차: 무료 회차 중 가장 최근 것 */
export const SAMPLE_ROUND = (EXAM_SETS.find((s) => yearOf(s) < PREMIUM_EXAM_YEAR) || EXAM_SETS[0])?.id;
