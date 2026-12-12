// ADsP(데이터분석 준전문가) — 데이터 불러오기 · 시험 일정 · 진도 저장 · 채점
//
// 문항·이론 데이터는 scripts/adsp/src/export_app.py 가 src/data/adsp/*.json 으로 만든다.
// SQLD 화면 번들을 키우지 않도록 ADsP 화면에 들어올 때만 동적 import 로 받는다.

export type AdspQuestion = {
  id: string; round: number; subject: '1과목' | '2과목' | '3과목'; number: number; chapter: string;
  title: string; options: string[]; correctIndex: number; explanation: string;
  references?: any[]; optionReferences?: any[][]; topic: string | null; qtype: string; section: string | null;
};
export type AdspRound = { round: number; date: string; questions: AdspQuestion[] };
export type AdspSection = {
  id: string; heading: string; layer: 'L1' | 'L2' | 'L3'; paragraphs: string[];
  bullets?: { t: string; d: string }[]; table?: { headers: string[]; rows: string[][]; caption?: string };
  tables?: { headers: string[]; rows: string[][]; caption?: string }[];
  code?: any; traps?: string[]; figures?: string[];
  freq?: { count: number; rounds: number; stars: number }; pastQuestions?: string[];
};
export type AdspChapter = {
  id: string; subjectCode: string; subjectTitle: string; chapterNum: string; title: string; subtitle: string;
  chapterTag: string; sections: AdspSection[]; pastQuestions: string[];
};
export type AdspTheory = {
  layers: Record<string, string>; chapters: AdspChapter[];
  figures: Record<string, { title: string; caption: string; svg: string }>;
  trend: { questions: number; rounds?: number[]; topics: { id: string; name: string; section: string; count: number; rounds: number }[]; qtypes?: any };
};

let qPromise: Promise<AdspRound[]> | null = null;
let tPromise: Promise<AdspTheory> | null = null;

export function loadAdspQuestions(): Promise<AdspRound[]> {
  if (!qPromise) qPromise = import('../data/adsp/questions.json').then((m: any) => (m.default || m).rounds);
  return qPromise;
}
export function loadAdspTheory(): Promise<AdspTheory> {
  if (!tPromise) tPromise = import('../data/adsp/theory.json').then((m: any) => m.default || m);
  return tPromise;
}

// 과목 구성 — 50문항 중 1과목 1~10, 2과목 11~20, 3과목 21~50
export const ADSP_SUBJECTS = [
  { code: '1과목', title: '데이터 이해', from: 1, to: 10, pass: 4 },
  { code: '2과목', title: '데이터 분석 기획', from: 11, to: 20, pass: 4 },
  { code: '3과목', title: '데이터 분석', from: 21, to: 50, pass: 12 },
] as const;

// 2027년 시험 일정 — 공식 공고 전이라 '예정'으로 표시한다(비공식 자료 기준).
export const ADSP_EXAMS = [
  { no: 52, date: '2027-02-27', confirmed: false },
];

export function nextAdspExam(today = new Date()) {
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  for (const e of ADSP_EXAMS) {
    const d = new Date(e.date + 'T00:00:00').getTime();
    if (d >= t) return { ...e, dday: Math.round((d - t) / 86400000) };
  }
  return null;
}

// 채점 — 문항당 2점, 60점(30문항) 이상 + 과목별 40% 이상이면 합격
export function gradeAdsp(questions: AdspQuestion[], answers: Record<number, number>) {
  const subj = ADSP_SUBJECTS.map(s => {
    const qs = questions.filter(q => q.subject === s.code);
    const correct = qs.filter(q => answers[q.number] === q.correctIndex).length;
    return { ...s, total: qs.length, correct, fail: correct < s.pass };
  });
  const correct = subj.reduce((a, s) => a + s.correct, 0);
  const score = correct * 2;
  const fail40 = subj.some(s => s.fail);
  return { subj, correct, score, pass: score >= 60 && !fail40, fail40 };
}

// 진도 — 이 기기에만 저장 (SQLD 의 sqlo_progress 와 따로 둔다)
const KEY = 'sqlo_adsp_progress_v1';
type Progress = { answers: Record<string, { ok: boolean; at: number }>; exams: Record<string, { score: number; pass: boolean; at: number }>; sections: Record<string, number>; plan: Record<string, boolean> };
function read(): Progress {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (p && typeof p === 'object') return { answers: {}, exams: {}, sections: {}, plan: {}, ...p };
  } catch {}
  return { answers: {}, exams: {}, sections: {}, plan: {} };
}
function write(p: Progress) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} }

export const adspProgress = {
  get: read,
  answer(qid: string, ok: boolean) { const p = read(); p.answers[qid] = { ok, at: Date.now() }; write(p); },
  exam(round: number, score: number, pass: boolean) {
    const p = read(); const k = `round-${round}`; const prev = p.exams[k];
    if (!prev || score >= prev.score) p.exams[k] = { score, pass, at: Date.now() };
    write(p);
  },
  section(key: string) { const p = read(); p.sections[key] = Date.now(); write(p); },
  togglePlan(day: string) { const p = read(); p.plan[day] = !p.plan[day]; write(p); return p.plan[day]; },
};

// 4주 계획 — 이론 0장의 순서를 날짜별 할 일로. sections 는 'a34.s1' 형식, round 는 회차 실전.
export type PlanDay = { day: number; title: string; sections?: string[]; round?: number; review?: boolean };
export const ADSP_PLAN: { week: number; title: string; desc: string; days: PlanDay[] }[] = [
  { week: 1, title: '3과목Ⅰ 통계', desc: '배점이 가장 큰 3과목부터. 계산·R 출력을 손으로 따라 푼다.', days: [
    { day: 1, title: '0장 공부법 · 데이터 분석 개요', sections: ['a00.s1', 'a00.s2', 'a31.s1', 'a31.s2'] },
    { day: 2, title: '표본추출 · 척도', sections: ['a34.s1'] },
    { day: 3, title: '확률 · 확률분포 · 기댓값', sections: ['a34.s2'] },
    { day: 4, title: '가설 검정 · 오류', sections: ['a34.s3', 'a34.s4'] },
    { day: 5, title: '공분산 · 상관분석', sections: ['a34.s5'] },
    { day: 6, title: '회귀분석 출력 읽기', sections: ['a34.s6', 'a34.s7'] },
    { day: 7, title: '1주 복습 · 틀린 문항 다시 풀기', review: true },
  ]},
  { week: 2, title: '3과목Ⅱ 마이닝 · 시계열', desc: '출제 1·2위인 회귀·시계열과 분류 평가를 끝낸다.', days: [
    { day: 8, title: '시계열 · 정상성 · ARIMA', sections: ['a34.s8'] },
    { day: 9, title: '주성분분석 · 다차원척도', sections: ['a34.s9'] },
    { day: 10, title: '데이터 분할 · 분류 평가(혼동행렬·ROC)', sections: ['a35.s1', 'a35.s4'] },
    { day: 11, title: '의사결정나무 · 앙상블 · 신경망', sections: ['a35.s2', 'a35.s3'] },
    { day: 12, title: '군집분석 · 연관분석', sections: ['a35.s5', 'a35.s6'] },
    { day: 13, title: '데이터 마트 · 결측값 · 이상값 · R 기초', sections: ['a33.s1', 'a33.s2', 'a33.s3', 'a33.s4', 'a32.s1', 'a32.s2'] },
    { day: 14, title: '2주 복습 · 계산 6패턴 다시 풀기', review: true },
  ]},
  { week: 3, title: '1·2과목', desc: '범위가 좁다. 짝짓기 표와 2×2 그림으로 외운다.', days: [
    { day: 15, title: '데이터의 이해 (DIKW · SECI · DB)', sections: ['a11.s1', 'a11.s2', 'a11.s3', 'a11.s4'] },
    { day: 16, title: '정보시스템 · 데이터 단위 · 빅데이터 가치', sections: ['a11.s5', 'a11.s6', 'a12.s1', 'a12.s2'] },
    { day: 17, title: '빅데이터 활용 · 위기 요인 · 데이터 사이언티스트', sections: ['a12.s3', 'a12.s4', 'a12.s5', 'a13.s1', 'a13.s2'] },
    { day: 18, title: '분석 주제 유형 · 분석 방법론 (KDD · CRISP-DM)', sections: ['a21.s1', 'a21.s2', 'a21.s3', 'a21.s4'] },
    { day: 19, title: '빅데이터 분석 방법론 · 하향식/상향식 · 프로토타이핑', sections: ['a21.s5', 'a21.s6', 'a21.s7'] },
    { day: 20, title: '마스터플랜 · 우선순위 · 거버넌스', sections: ['a22.s1', 'a22.s2', 'a22.s3', 'a22.s4', 'a22.s5', 'a22.s6'] },
    { day: 21, title: '3주 복습 · 1·2과목 짝짓기 표 다시 보기', review: true },
  ]},
  { week: 4, title: '회차 실전', desc: '하루 한 회차씩 90분을 재고 푼다. 틀린 문항은 이론 섹션으로 돌아간다.', days: [
    { day: 22, title: '48회 실전', round: 48 },
    { day: 23, title: '48회 오답 복습', review: true },
    { day: 24, title: '49회 실전', round: 49 },
    { day: 25, title: '50회 실전', round: 50 },
    { day: 26, title: '51회 실전', round: 51 },
    { day: 27, title: '약한 주제 다시 풀기 (주제별 연습)', review: true },
    { day: 28, title: '0장 함정 5가지 · 많이 나온 주제 다시 보기', sections: ['a00.s5', 'a00.s2'] },
  ]},
];
