// Final merge:  PDF + blog-full + authored overrides
// → src/data/rounds/round-XX.ts (one file per round)
// → src/data/quizBank.ts (index, re-exports QUIZ_BANK + EXAM_SETS)
//
// Sources per (round, subject, number), highest priority wins:
//   1. scripts/authored/round-NN.json  (hand-authored)
//   2. PDF extraction
//   3. Blog extraction (only questions with 4 full options)

import { readFileSync, writeFileSync, readdirSync, existsSync, rmSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const PDF_TEXT = 'C:/Users/hwsyg/AppData/Local/Temp/design/sql/project/uploads/sqld_text.txt';
const BLOG_RAW = 'scripts/blog-questions-raw.json';
const AUTHORED_DIR = 'scripts/authored';
const AI_MOCK_FILE = 'scripts/authored/ai-mock.json';
const CBT_MOCK_FILE = 'scripts/authored/cbt-mock.json';
const SQLD_1140_FILE = 'scripts/authored/sqld-quiz-1140.json';
const HARD_MOCK_FILE = 'scripts/authored/hard-mock.json';
const ROUNDS_DIR = 'src/data/rounds';
const INDEX_FILE = 'src/data/quizBank.ts';

const ROUND_DATES = {
  45: '2022년 5월', 46: '2022년 9월', 47: '2022년 11월',
  48: '2023년 3월', 49: '2023년 6월', 50: '2023년 9월', 51: '2023년 11월',
  52: '2024년 3월', 53: '2024년 5월', 54: '2024년 8월', 55: '2024년 11월',
  56: '2025년 3월', 57: '2025년 5월', 58: '2025년 8월', 59: '2025년 11월',
  60: '2026년 3월', 61: '2026년 5월', 62: '2026년 8월', 63: '2026년 11월',
};

const CIRCLED = { '①': 0, '②': 1, '③': 2, '④': 3 };

function parsePdf() {
  // 원본 PDF 추출 텍스트는 임시 폴더에 있어 사라질 수 있음 — 없으면 authored/blog 데이터만으로 빌드
  if (!existsSync(PDF_TEXT)) {
    console.warn(`[build-quiz-bank] PDF 텍스트 없음 (${PDF_TEXT}) — authored/blog 데이터만 사용`);
    return {};
  }
  const raw = readFileSync(PDF_TEXT, 'utf8');
  const lines = raw.split(/\r?\n/).filter(l => !/^-- \d+ of \d+ --\s*$/.test(l));
  const sections = [];
  let cur = null;
  for (const l of lines) {
    const m = /^제(\d+)회 SQLD 기출복원$/.exec(l.trim());
    if (m) { if (cur) sections.push(cur); cur = { round: Number(m[1]), body: [] }; continue; }
    if (cur) cur.body.push(l);
  }
  if (cur) sections.push(cur);

  const out = {};
  for (const s of sections) {
    out[s.round] = [];
    let subject = null, q = null;
    const flush = () => { if (q && q.options.length === 4 && q.correctIndex != null) out[s.round].push(q); q = null; };
    for (const raw of s.body) {
      const line = raw.trim();
      if (!line) continue;
      let m = line.match(/^\[(\d)과목\]/);
      if (m) { flush(); subject = `${m[1]}과목`; continue; }
      if (/^시험일:/.test(line)) continue;
      m = line.match(/^\[정답:\s*([①②③④])/);
      if (m && q) { q.correctIndex = CIRCLED[m[1]]; continue; }
      if (/^※/.test(line) && q) { q.explanation = (q.explanation?q.explanation+' ':'')+line.replace(/^※\s*/,''); continue; }
      m = line.match(/^([①②③④])\s*(.*)$/);
      if (m && q) { q.options[CIRCLED[m[1]]] = (m[2]||'').trim(); continue; }
      m = line.match(/^(\d+)\.\s+(.*)$/);
      if (m && subject) { flush(); q = { round: s.round, subject, number: Number(m[1]), title: m[2].trim(), options: [], correctIndex: null, explanation: '' }; continue; }
      if (q && q.options.length === 0) q.title += ' ' + line;
      else if (q && q.correctIndex == null) q.options[q.options.length-1] += ' ' + line;
      else if (q && q.explanation) q.explanation += ' ' + line;
    }
    flush();
  }
  return out;
}

const pdf = parsePdf();
const blog = JSON.parse(readFileSync(BLOG_RAW, 'utf8'));

// Authored overrides
const authored = {};
if (existsSync(AUTHORED_DIR)) {
  for (const f of readdirSync(AUTHORED_DIR)) {
    const m = f.match(/^round-(\d+)\.json$/);
    if (!m) continue;
    const round = Number(m[1]);
    const data = JSON.parse(readFileSync(resolve(AUTHORED_DIR, f), 'utf8'));
    authored[round] = data.authored || [];
  }
}

// AI mock (기출 변형) — 회차에 속하지 않는 별도 풀
let aiMock = [];
if (existsSync(AI_MOCK_FILE)) {
  const data = JSON.parse(readFileSync(AI_MOCK_FILE, 'utf8'));
  aiMock = data.authored || [];
}

// CBT mock (영진닷컴 이기적 CBT 등 외부 모의고사 PDF) — ai-mock 풀에 합쳐 노출
let cbtMock = [];
if (existsSync(CBT_MOCK_FILE)) {
  const data = JSON.parse(readFileSync(CBT_MOCK_FILE, 'utf8'));
  cbtMock = data.authored || [];
}

// SQLD 1140 외부 출처 모의고사 — ai-mock 풀에 합쳐 노출 (이미지는 public/sqld-images/ 에서 path 로 참조)
let sqld1140 = [];
if (existsSync(SQLD_1140_FILE)) {
  const data = JSON.parse(readFileSync(SQLD_1140_FILE, 'utf8'));
  sqld1140 = data.authored || [];
}

// 61회형 심화 세트 (신규 창작 문항) — 기존 문제 ID 가 밀리지 않도록 풀의 맨 뒤에 추가
let hardMock = [];
if (existsSync(HARD_MOCK_FILE)) {
  const data = JSON.parse(readFileSync(HARD_MOCK_FILE, 'utf8'));
  hardMock = data.authored || [];
}

const rounds = Object.keys(ROUND_DATES).map(Number).sort((a,b)=>b-a);
const merged = {};
for (const r of rounds) {
  // authored 파일이 ≥10 문항이면 EXCLUSIVELY 사용 (PDF/blog 혼합 금지 — 번호·정답 정합성 보존)
  if (authored[r] && authored[r].length >= 10) {
    merged[r] = authored[r].map(a => ({
      round: r, subject: a.subject, number: a.number,
      title: a.title, options: a.options, correctIndex: a.correctIndex,
      explanation: a.explanation,
      references: a.references,           // 질문 보기
      optionReferences: a.optionReferences, // 선택지별 보기
      source: 'authored',
    })).sort((a,b) => a.subject.localeCompare(b.subject) || a.number - b.number);
    continue;
  }
  // 그 외 회차 — PDF + blog + 부분 authored 합집합
  const map = new Map();
  for (const q of (pdf[r] || [])) map.set(`${q.subject}-${q.number}`, { ...q, source: 'pdf' });
  for (const q of (blog[r] || [])) {
    if (!q.fullOptions) continue;
    const k = `${q.subject}-${q.number}`;
    if (map.has(k)) continue;
    map.set(k, { round: r, subject: q.subject, number: q.number, title: q.title, options: q.options, correctIndex: q.correctIndex, explanation: q.explanation, source: 'blog' });
  }
  for (const a of (authored[r] || [])) {
    map.set(`${a.subject}-${a.number}`, { round: r, subject: a.subject, number: a.number, title: a.title, options: a.options, correctIndex: a.correctIndex, explanation: a.explanation, source: 'authored' });
  }
  merged[r] = Array.from(map.values()).sort((a,b) => {
    if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
    return a.number - b.number;
  });
}

// Wipe + recreate rounds dir
rmSync(ROUNDS_DIR, { recursive: true, force: true });
mkdirSync(ROUNDS_DIR, { recursive: true });

// Write per-round file
let nextId = 10000;
const roundFileNames = [];
let totalCount = 0;
// 제60회 이하는 기존 ID(10000~) 를 그대로 유지해야 진도·오답 기록이 깨지지 않는다.
// 제61회 이후는 10000 바로 아래 블록(61회 = 9950~9999, 62회 = 9900~9949 ...)을 회차당 50개씩 할당.
const LEGACY_MAX_ROUND = 60;
for (const r of rounds) {
  let newRoundId = r > LEGACY_MAX_ROUND ? 10000 - (r - LEGACY_MAX_ROUND) * 50 : null;
  const qs = merged[r].map(q => {
    const entry = {
      id: newRoundId !== null ? newRoundId++ : nextId++,
      examSetId: `round-${r}`,
      examLabel: `제${r}회 (${ROUND_DATES[r] || ''})`,
      round: r,
      subject: q.subject,
      number: q.number,
      title: q.title,
      options: q.options.slice(0, 4),
      correctIndex: q.correctIndex,
      explanation: q.explanation || '',
      _source: q.source,
    };
    if (q.references && q.references.length) entry.references = q.references;
    if (q.optionReferences && q.optionReferences.some(r => r && r.length)) {
      entry.optionReferences = q.optionReferences;
    }
    return entry;
  });
  totalCount += qs.length;

  const varName = `ROUND_${r}`;
  const body = `// Auto-generated from PDF + blog + scripts/authored/round-${r}.json
// 제${r}회 — ${ROUND_DATES[r] || ''} · ${qs.length}문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ${varName}: QuizQuestion[] = ${JSON.stringify(qs, null, 2)};
`;
  const fname = `round-${r}.ts`;
  writeFileSync(resolve(ROUNDS_DIR, fname), body, 'utf8');
  roundFileNames.push({ r, varName, fname });
}

// AI mock 풀 별도 파일 생성 (UI에서 자동 노출 — 기출 회차 시험은 round 필터로 제외, 모의고사 모드는 통합 풀에서 셔플)
// ai-mock.json + cbt-mock.json + sqld-quiz-1140.json 세 출처를 병합. UI 에서는 단일 모의고사 풀로 노출.
const combinedMockRaw = [
  ...aiMock.map(q => ({ ...q, _pool: 'ai-mock' })),
  ...cbtMock.map(q => ({ ...q, _pool: 'cbt-mock' })),
  ...sqld1140.map(q => ({ ...q, _pool: 'sqld-1140' })),
  ...hardMock.map(q => ({ ...q, _pool: 'hard-mock' }))
];

// 외부 출처(sqld-1140, cbt-mock) 일부에 options 가 빈 채로 import 된 항목 다수 (이미지로 옵션이 그려진 원본을
// 텍스트 추출 시 누락). 풀 수 없는 문제라 노출 단계에서 제외. 향후 vision 변환으로 복원되면 자동 복귀.
function hasUsableOptions(q) {
  if (!Array.isArray(q.options) || q.options.length === 0) return false;
  return q.options.every(o => typeof o === 'string' && o.trim() !== '');
}
const skippedEmpty = combinedMockRaw.filter(q => !hasUsableOptions(q));
const combinedMock = combinedMockRaw.filter(hasUsableOptions);
if (skippedEmpty.length > 0) {
  console.log(`\n[빈 options 제외] ${skippedEmpty.length} 문항 (전체 ${combinedMockRaw.length} 중) — 모의고사 풀에서 누락:`);
  const byPool = {};
  for (const q of skippedEmpty) (byPool[q._pool] ||= []).push(q._id);
  for (const [pool, ids] of Object.entries(byPool)) console.log(`  ${pool}: ${ids.length}건`);
}

// ── 현행 출제 범위 밖 문항 제외 (2026-11-03) ─────────────────────────────────
// 2024년 개편 후 SQLD 출제기준(dataq)에는 SQL 최적화(옵티마이저·실행 계획·인덱스 튜닝·NL/Hash/Sort Merge 조인)와
// 분산 데이터베이스·성능 데이터 모델링이 없다. 모의고사에서 범위 밖 문제에 시간을 쓰지 않도록 풀에서 뺀다.
// 기출(회차) 문항은 실제 출제 기록이라 그대로 둔다. 원본 JSON 은 그대로이므로 목록에서 지우면 되돌아온다.
const OUT_OF_SCOPE = new Set([
  'cbt-030',  // M79 설계 단계 성능 고려 절차(성능 데이터 모델링)
  'cbt-080', 'cbt-196', 'sqld-0263', 'sqld-1077', 'sqld-1129', 'sqld-1249',  // M125 · M237 · M454 · M1082 · M1121 · M1226 (인덱스 액세스·SQL 트레이스 튜닝, 자료가 달라 사본 판정에서 빠진 복합 인덱스 문항)
  'sqld-1093',  // M1095 (M1068 의 사본 — 선택도·인덱스)
  'cbt-013', 'cbt-016', 'cbt-021', 'cbt-027', 'cbt-038', 'cbt-090',  // M63 · M66 · M71 · M76 · M87 · M134
  'cbt-094', 'cbt-116', 'cbt-140', 'cbt-143', 'cbt-145', 'cbt-162',  // M138 · M158 · M182 · M185 · M187 · M204
  'cbt-170', 'cbt-190', 'sqld-0030', 'sqld-0032', 'sqld-0157', 'sqld-0164',  // M212 · M231 · M277 · M279 · M372 · M376
  'sqld-0269', 'sqld-0285', 'sqld-0327', 'sqld-0336', 'sqld-0337', 'sqld-0453',  // M459 · M471 · M507 · M514 · M515 · M611
  'sqld-0482', 'sqld-0984', 'sqld-1056', 'sqld-1057', 'sqld-1058', 'sqld-1059',  // M634 · M1006 · M1066 · M1067 · M1068 · M1069
  'sqld-1060', 'sqld-1109', 'sqld-1225', 'sqld-1345',  // M1070 · M1106 · M1204 · M1308
  'cbt-192',  // M233 (행 1건이면 Table Full Scan 이 유리 — 인덱스 스캔 방식, 최적화 범위)
  'sqld-0312', 'sqld-0319',  // M494 · M501 (데이터베이스 파티션 기법 — 성능 데이터 모델링 범위)
]);

// ── 같은 문제 중복 제거 (2026-11-01) ─────────────────────────────────────────
// 출처가 다른 풀(cbt-mock ↔ sqld-1140 등)에 같은 문제가 들어 있어 한 모의고사에서 같은 문제를 두 번 만날 수 있었다.
// 제목(기계적으로 붙은 앞 문구 제외)·보기 집합·참고자료가 모두 같으면 같은 문제로 보고, 해설이 더 긴 쪽 하나만 남긴다.
// 원본 JSON 은 그대로 두므로 이 블록을 지우면 되돌릴 수 있다.
const FILLER_PREFIX = /^(출제 포인트를 복합적으로 적용하면|데이터 구조의 목적을 생각하면|설계 원칙을 기준으로 판단하면|업무 규칙과 제약조건을 함께 고려하면|실무 적용 관점에서 보면|표와 관계를 함께 읽으면|SQL문을 단계별로 해석하면|식과 절의 반환 규칙을 적용하면|문장을 그대로 평가하면|조건식과 함수 의미를 함께 고려하면|SQL 표현식 결과를 계산하면|엔터티와 데이터 분포를 함께 보면|제시된 표를 바탕으로 SQL문을 그대로 평가하면|제시된 그림만 근거로 판단하면|그림에 제시된 구조와 값을 기준으로 보면|그림의 각 행과 관계선을 기준으로 해석하면|처리 순서를 끝까지 반영하면|중간 저장점과 취소 지점까지 고려하면|명령이 수행된 순서를 따라가면|COMMIT\/ROLLBACK 시점을 기준으로 보면|트랜잭션 흐름을 단계별로 해석하면), /;
// 제목 표현만 조금 다른 같은 문제 (보기·자료·정답이 같음, 2026-11-03 직접 대조). 같은 값끼리 한 문제로 본다.
const SAME_QUESTION = {
  'cbt-004': 'self-join', 'sqld-0111': 'self-join',          // M54 · M339 SELF JOIN 이 필요한 경우
  'cbt-026': 'isleaf', 'sqld-0208': 'isleaf',                // M75 · M408 CONNECT_BY_ISLEAF
  'cbt-177': 'table-basic', 'sqld-0172': 'table-basic',      // M219 · M382 테이블 기본 개념
  'sqld-0171': 'erd-order', 'sqld-0447': 'erd-order',        // M381 · M607 ERD 작성 순서
  'sqld-0622': 'entity-when', 'sqld-0821': 'entity-when',    // M738 · M875 발생(생성)시점 분류
  'sqld-0291': 'window-frame', 'sqld-0417': 'window-frame', 'sqld-0500': 'window-frame', // M476 · M581 · M648 잘못된 윈도우 절
  'sqld-0085': 'exec-order', 'sqld-0282': 'exec-order', 'sqld-0325': 'exec-order',       // M324 · M469 · M506 SELECT 실행 순서
  'sqld-0118': 'subq-desc', 'sqld-0652': 'subq-desc',        // M345 · M755 서브쿼리 설명
  'cbt-055': 'scalar-subq', 'sqld-0228': 'scalar-subq',      // M102 · M426 한 행·한 칼럼 서브쿼리
  'cbt-068': 'union-perf', 'sqld-0242': 'union-perf',        // M113 · M437 옳지 않은 것(UNION 성능)
  'cbt-084': 'case-else', 'sqld-0225': 'case-else',          // M129 · M423 CASE ELSE 생략
  'cbt-125': 'cumm-rank', 'sqld-0189': 'cumm-rank', 'cbt-203': 'cumm-rank', // M167 · M396 · M244 CUMM_RANK
  'ai-mock-033': 'norm-wrong', 'ai-mock-055': 'norm-wrong',  // M28 · M47 정규화 틀린 설명
  'sqld-0961': 'grant-cascade', 'sqld-1004': 'grant-cascade', 'sqld-1112': 'grant-cascade', // M985 · M1024 · M1109 WITH GRANT OPTION 연쇄 회수
  'sqld-0378': 'acid', 'sqld-0411': 'acid',                  // M548 · M575 트랜잭션 특성이 아닌 것
};
const refKey = q => (q.references || []).map(r =>
  r.type === 'table' ? JSON.stringify(r.rows) : r.type === 'sql' ? r.code : r.type === 'text' ? r.content
  : r.type === 'erd' ? r.mermaid : (r.src || '')).join('#');
// 보기는 하나씩 공백·쉼표·마침표를 지우고 소문자로 바꾼 뒤 정렬한다 — 정렬 후에 지우면 'NULL * NULL' 과 'NULL*NULL' 의
// 정렬 위치가 달라 같은 문제가 다른 키가 된다 (M140·M444, 2026-11-03).
const normOpt = o => String(o).replace(/[\s,.]+/g, '').toLowerCase();
const dupKey = q => (q.title.replace(FILLER_PREFIX, '') + '|' + q.options.map(normOpt).sort().join('|') + '|' + refKey(q))
  .replace(/[\s,.]+/g, '').toLowerCase();
// 범위 밖 제외 — 목록의 문항과 같은 문제(dupKey 가 같은 사본)도 함께 뺀다.
const outKeys = new Set(combinedMock.filter(q => OUT_OF_SCOPE.has(q._id)).map(dupKey));
const outOfScope = combinedMock.filter(q => OUT_OF_SCOPE.has(q._id) || outKeys.has(dupKey(q)));
if (outOfScope.length) console.log(`[범위 밖 제외] ${outOfScope.length} 문항 — 현행 출제기준에 없는 최적화·분산DB·성능 모델링 (사본 포함)`);
for (let i = combinedMock.length - 1; i >= 0; i--) if (OUT_OF_SCOPE.has(combinedMock[i]._id) || outKeys.has(dupKey(combinedMock[i]))) combinedMock.splice(i, 1);

// SAME_QUESTION 에 적힌 문항의 키를 같은 그룹 이름으로 묶는다 (그 문항과 제목까지 같은 사본도 함께 따라온다).
const keyAlias = new Map(combinedMock.filter(q => SAME_QUESTION[q._id]).map(q => [dupKey(q), 'same:' + SAME_QUESTION[q._id]]));
const keptByKey = new Map();
for (const q of combinedMock) {
  const k = keyAlias.get(dupKey(q)) || dupKey(q);
  const prev = keptByKey.get(k);
  if (!prev || (q.explanation || '').length > (prev.explanation || '').length) keptByKey.set(k, q);
}
const keptSet = new Set(keptByKey.values());
const droppedDup = combinedMock.filter(q => !keptSet.has(q));
const uniqueMock = combinedMock.filter(q => keptSet.has(q));
if (droppedDup.length) console.log(`[중복 제외] ${droppedDup.length} 문항 — 같은 문제의 사본 (남은 풀 ${uniqueMock.length})`);

// ── 모의고사 번호 고정 (2026-11-01) ───────────────────────────────────────────
// 번호는 오류 제보·문의 시트가 '모의고사 1209번' 처럼 참조한다. 예전에는 필터 뒤 순번(i + 1)이라
// 문항을 빼거나 되살리면 뒤 번호가 모두 밀렸다. scripts/mock-numbers.json(_id → 번호)에 고정하고,
// 새 문항만 가장 큰 번호 다음을 받는다. id 도 번호에서 정한다(10799 + 번호, 기존 값과 같음).
const NUM_FILE = 'scripts/mock-numbers.json';
const mockNumbers = existsSync(NUM_FILE) ? JSON.parse(readFileSync(NUM_FILE, 'utf8')) : {};
let maxNumber = Math.max(0, ...Object.values(mockNumbers));
let newNumbers = 0;
for (const q of uniqueMock) if (!(q._id in mockNumbers)) { mockNumbers[q._id] = ++maxNumber; newNumbers++; }
if (newNumbers) {
  writeFileSync(NUM_FILE, JSON.stringify(mockNumbers, null, 0).replace(/,"/g, ',\n"') + '\n', 'utf8');
  console.log(`[모의고사 번호] 새 문항 ${newNumbers}개에 번호 부여 (최대 ${maxNumber})`);
}
const MOCK_ID_BASE = 10799;
if (nextId > MOCK_ID_BASE + 1) throw new Error(`기출 문항 id(${nextId})가 모의고사 고정 id 범위(${MOCK_ID_BASE + 1}~)와 겹친다. MOCK_ID_BASE 를 올리고 mock-numbers 정책을 다시 정할 것`);

const aiMockEntries = uniqueMock.map(q => {
  const entry = {
    id: MOCK_ID_BASE + mockNumbers[q._id],
    examSetId: 'ai-mock',
    examLabel: '모의고사',
    subject: q.subject,
    number: mockNumbers[q._id],
    title: q.title,
    options: q.options.slice(0, 4),
    correctIndex: q.correctIndex,
    explanation: q.explanation || '',
    chapter: q.chapter,
    _source: q._pool || 'ai-mock',
    _origId: q._id,
  };
  if (q._pool === 'cbt-mock') {
    // 영진닷컴 license_no=73 JSON (v2) — _origNo 사용. PDF 추출 시절의 _pdf/_pdfNumber 는 폐기.
    entry._cbtOrigNo = q._origNo;
  }
  if (q._pool === 'sqld-1140') {
    entry._category = q._category;
    entry._correctRate = q._correctRate;
  }
  if (q.references && q.references.length) entry.references = q.references;
  if (q.optionReferences && q.optionReferences.some(r => r && r.length)) {
    entry.optionReferences = q.optionReferences;
  }
  return entry;
}).sort((a, b) => a.number - b.number);

writeFileSync(resolve(ROUNDS_DIR, 'ai-mock.ts'), `// Auto-generated from scripts/authored/ai-mock.json
// AI 생성 모의고사 풀 (기출 변형) · ${aiMockEntries.length}문항
// ⚠ 직접 편집 금지. ai-mock.json 수정 후 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const AI_MOCK: QuizQuestion[] = ${JSON.stringify(aiMockEntries, null, 2)};
`, 'utf8');

// Index file
const examSets = rounds.map(r => ({
  id: `round-${r}`,
  round: r,
  label: `제${r}회`,
  date: ROUND_DATES[r] || '',
  count: merged[r].length,
}));

const importLines = roundFileNames.map(({ r, varName }) => `import { ${varName} } from './rounds/round-${r}';`).join('\n')
  + `\nimport { AI_MOCK } from './rounds/ai-mock';`;
const bankJoin = roundFileNames.map(({ varName }) => `  ...${varName},`).join('\n');

const indexBody = `// Auto-generated index. Do not edit by hand — re-run scripts/build-quiz-bank.mjs.
// 총 ${totalCount}문항, 제45회 ~ 제${Math.max(...rounds)}회

/** 문항에 딸린 보기(지문·표·SQL·ERD 도식) 블록 */
export type QuestionReference =
  | { type: 'text';  content: string; heading?: string }
  | { type: 'sql';   code: string; caption?: string }
  | { type: 'table'; headers: string[]; rows: string[][]; caption?: string }
  | { type: 'ascii'; text: string; caption?: string }
  | { type: 'html';  html: string; caption?: string }
  | { type: 'entity-diagram'; entityName: string; preText: string; headers: string[]; rows: string[][] };

export type QuizQuestion = {
  id: number;
  examSetId: string;
  examLabel: string;
  /** 기출 회차 번호. ai-mock 등 회차에 속하지 않는 풀은 undefined. */
  round?: number;
  subject: '1과목' | '2과목';
  number: number;
  title: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  /** 문항에 포함되는 보기(지문·표·SQL·도식) 블록들. 없으면 생략. */
  references?: QuestionReference[];
  /** 선택지별 보기 블록. 인덱스가 options 와 일치. 빈 배열은 보기 없음. */
  optionReferences?: (QuestionReference[] | undefined)[];
  /** SQLD 챕터 메타태그 (ai-mock 항목에 부여). UI 노출 가능. */
  chapter?: string;
  /** 내부 출처 태그 ('pdf' | 'blog' | 'authored' | 'ai-mock'). UI 에 노출하지 말 것. */
  _source?: string;
  /** AI 모의 원본 ID (ai-mock-001 등). 추적용. */
  _origId?: string;
};

${importLines}

export const EXAM_SETS: { id: string; round: number; label: string; date: string; count: number }[] = ${JSON.stringify(examSets, null, 2)};

/** 기출 회차 풀 (45회~60회) — 회차 시험·모의고사 출제 풀 */
export const QUIZ_BANK_EXAM: QuizQuestion[] = [
${bankJoin}
];

/** AI 생성 변형 풀 — 기출 회차에 속하지 않는 별도 풀 */
export const QUIZ_BANK_AI_MOCK: QuizQuestion[] = [...AI_MOCK];

/** 통합 풀 (기출 + AI 변형) — 모의고사·랜덤 퀴즈 모드 출제용. 기출 회차 CBT 는 round 필터로 ai-mock 자동 제외됨. */
export const QUIZ_BANK: QuizQuestion[] = [
  ...QUIZ_BANK_EXAM,
  ...QUIZ_BANK_AI_MOCK,
];
`;

writeFileSync(INDEX_FILE, indexBody, 'utf8');

console.log('회차별 파일:');
for (const r of rounds) {
  const bySource = merged[r].reduce((o, q) => ((o[q.source] = (o[q.source]||0)+1), o), {});
  console.log(`  ${ROUNDS_DIR}/round-${r}.ts (${merged[r].length}) ${JSON.stringify(bySource)}`);
}
console.log(`  ${ROUNDS_DIR}/ai-mock.ts (${aiMockEntries.length}) {"ai-mock":${aiMockEntries.length}}`);
console.log('---');
console.log(`total: ${totalCount + aiMockEntries.length}문항 (기출 ${totalCount} + AI 변형 ${aiMockEntries.length})`);
console.log(`wrote ${INDEX_FILE} + ${rounds.length} round files + 1 ai-mock file`);
