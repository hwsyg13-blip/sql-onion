// @ts-nocheck
// 무료·프리미엄 권한 분기
// - 무료 한도(하루 횟수)는 screens/PricingScreen 의 sqloUsage
// - 지난 연도 기출은 프리미엄 전용: 가장 최근 시행 연도의 회차만 무료(하루 1회)로 연다.
//   새 연도 회차가 추가되면 그 전 연도는 자동으로 프리미엄 전용이 된다.
import { EXAM_SETS } from '../data/quizBank';
import { sqloUsage } from '../screens/PricingScreen';

const yearOf = (set) => Number((String(set?.date || '').match(/(\d{4})년/) || [])[1] || 0);
export const FREE_EXAM_YEAR = Math.max(0, ...EXAM_SETS.map(yearOf));

/** 프리미엄 이용권이 있어야 여는 회차인지 (round-NN) */
export function isPremiumRound(examId: string) {
  const set = EXAM_SETS.find((s) => s.id === examId);
  return Boolean(set) && yearOf(set) < FREE_EXAM_YEAR;
}

export { sqloUsage };
