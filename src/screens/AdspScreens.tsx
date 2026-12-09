// @ts-nocheck
// ADsP양파 — 홈 · 4주 계획 · 이론 · 기출 CBT · 주제별 연습
// 화면 구성은 docs/design/2026-12-09-adsp-pages.md 를 따른다. 데이터는 src/lib/adsp.ts 가 동적 import 로 받는다.
import React from 'react';
import { Btn, Tag, Ic, Mascot, Progress } from '../components/Atoms';
import { QuestionBody } from './MockScreens';
import { OMRGrid, ScoreCard } from './CBTScreens';
import { renderInlineMd, OptionReferences } from '../components/QuestionReferences';
import {
  loadAdspQuestions, loadAdspTheory, ADSP_SUBJECTS, ADSP_PLAN, nextAdspExam, gradeAdsp, adspProgress,
} from '../lib/adsp';

const card = { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12, boxShadow: 'var(--shadow-sm)' };
const h2s = { fontSize: 18, fontWeight: 700, color: 'var(--fg-1)', margin: '0 0 12px' };

// 이론 섹션으로 갈 때 스크롤할 섹션 id (주소에는 장 id 만 넣는다)
let pendingSection: string | null = null;
export const goSection = (onNavigate, ref: string | null) => {
  if (!ref) return;
  const [ch, sec] = ref.split('.');
  pendingSection = sec || null;
  onNavigate('adsp-learn-detail', ch);
};

function useAdsp(needTheory = true) {
  const [st, setSt] = React.useState({ rounds: null, theory: null, error: null });
  React.useEffect(() => {
    let alive = true;
    Promise.all([loadAdspQuestions(), needTheory ? loadAdspTheory() : Promise.resolve(null)])
      .then(([rounds, theory]) => alive && setSt({ rounds, theory, error: null }))
      .catch(e => alive && setSt(s => ({ ...s, error: String(e?.message || e) })));
    return () => { alive = false; };
  }, []);
  return st;
}

const Loading = ({ error }) => (
  <div style={{ maxWidth: 1080, margin: '0 auto', padding: '80px 24px', textAlign: 'center', color: 'var(--fg-3)' }}>
    {error ? <>불러오지 못했어요. 새로고침해 주세요.<div style={{ fontSize: 12, marginTop: 8 }}>{error}</div></> : '불러오는 중…'}
  </div>
);

const Page = ({ children, narrow = false }) => (
  <div className="home-page adsp-page" style={{ maxWidth: narrow ? 880 : 1080, margin: '0 auto', padding: '32px 28px 80px' }}>{children}</div>
);

const PageHead = ({ icon: I, eyebrow, title, children }) => (
  <>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--point-600)', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em' }}>
      {I && <I size={14}/>} {eyebrow}
    </div>
    <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--fg-1)', margin: '6px 0 6px', letterSpacing: '-0.02em' }}>{title}</h1>
    <p style={{ fontSize: 14, color: 'var(--fg-3)', lineHeight: 1.7, margin: '0 0 24px', wordBreak: 'keep-all' }}>{children}</p>
  </>
);

const Stars = ({ n }) => n ? <span aria-label={`출제 빈도 ${n}단계`} style={{ color: 'var(--point-600)', letterSpacing: 1, fontSize: 13 }}>{'★'.repeat(n)}<span style={{ color: 'var(--border-default)' }}>{'★'.repeat(3 - n)}</span></span> : null;

const sectionMap = (theory) => {
  const m = {};
  theory?.chapters.forEach(c => c.sections.forEach(s => { m[`${c.id}.${s.id}`] = { ch: c, s }; }));
  return m;
};
const allQuestions = (rounds) => (rounds || []).flatMap(r => r.questions);
const forBody = (q) => ({ ...q, round: undefined, examLabel: `ADsP ${q.round}회 기출` });

// ───────────────────────── 문항 카드 (보기·채점·해설) ─────────────────────────
// 보기·정답·해설 모양은 SQLD CBT(CBTScreens)와 같게 둔다: 숫자 배지, 선택 시 point-100 + 2px 테두리, 해설은 왼쪽 막대 카드
export const AdspQuestionCard = ({ q, picked, onPick, reveal, theory, onNavigate, compact = false }) => {
  const sm = theory ? sectionMap(theory) : {};
  const sec = q.section && sm[q.section];
  const right = picked === q.correctIndex;
  return (
    <div>
      <QuestionBody q={forBody(q)} noTags={compact}/>
      <ol role="radiogroup" aria-label={`문항 ${q.number} 보기`} style={{ listStyle: 'none', padding: 0, margin: '18px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {q.options.map((opt, i) => {
          const sel = picked === i, isAns = i === q.correctIndex;
          let bg = 'var(--bg-card)', br = '1px solid var(--border-default)', badgeBg = 'var(--bg-muted)', badgeFg = 'var(--fg-3)', optFg = 'var(--fg-2)';
          if (!reveal && sel) { bg = 'var(--point-100)'; br = '2px solid var(--point-600)'; badgeBg = 'var(--point-600)'; badgeFg = '#fff'; optFg = 'var(--point-600)'; }
          else if (reveal && isAns) { bg = 'var(--correct-bg)'; br = '2px solid var(--point-600)'; badgeBg = 'var(--point-600)'; badgeFg = '#fff'; optFg = 'var(--correct-fg)'; }
          else if (reveal && sel) { bg = 'var(--wrong-bg)'; br = '2px solid var(--wrong-fg)'; badgeBg = 'var(--wrong-fg)'; badgeFg = '#fff'; optFg = 'var(--wrong-fg)'; }
          const optRefs = q.optionReferences?.[i];
          const pick = () => { if (!reveal && onPick) onPick(i); };
          return (
            <li key={i}>
              <div role="radio" tabIndex={0} aria-checked={sel} aria-label={`${i + 1}번 선택. ${opt}`}
                onClick={pick} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } }}
                style={{ width: '100%', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 16px', background: bg, border: br, borderRadius: 12, cursor: reveal ? 'default' : 'pointer', fontFamily: 'inherit' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 999, background: badgeBg, color: badgeFg, flexShrink: 0, fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>{i + 1}</span>
                  <span style={{ fontSize: 14.5, color: optFg, fontWeight: sel ? 600 : 400, lineHeight: 1.65, flex: 1, minWidth: 0, whiteSpace: 'pre-line', wordBreak: 'keep-all', overflowWrap: 'anywhere' }}>{renderInlineMd(opt)}</span>
                </div>
                {optRefs && <OptionReferences refs={optRefs}/>}
              </div>
            </li>
          );
        })}
      </ol>
      {reveal && (
        <div style={{ marginTop: 18, padding: '14px 16px', background: 'var(--point-050)', borderLeft: '3px solid var(--point-500)', borderRadius: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <span style={{ width: 24, height: 24, borderRadius: 999, background: right ? 'var(--point-600)' : 'var(--wrong-fg)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{right ? <Ic.Check size={14}/> : <Ic.X size={14}/>}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: right ? 'var(--point-600)' : 'var(--wrong-fg)' }}>
              {right ? '정답' : picked == null ? `미응답 — 정답 ${q.correctIndex + 1}번` : `오답 — 내 답 ${picked + 1}번 / 정답 ${q.correctIndex + 1}번`}
            </span>
            <Tag size="sm">{q.qtype}</Tag>
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--fg-2)', lineHeight: 1.7, wordBreak: 'keep-all' }}>
            <strong style={{ color: 'var(--point-600)', marginRight: 6 }}>해설</strong>
            {renderInlineMd(q.explanation)}
          </div>
          {sec && onNavigate && (
            <button onClick={() => goSection(onNavigate, q.section)} style={{
              marginTop: 10, background: 'none', border: 0, padding: 0, cursor: 'pointer', fontFamily: 'inherit',
              color: 'var(--point-600)', fontWeight: 600, fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 3,
            }}>이론 보기 · {sec.s.heading} <Ic.ArrowRight size={12}/></button>
          )}
        </div>
      )}
    </div>
  );
};

// ───────────────────────── 홈 ─────────────────────────
export const AdspHome = ({ onNavigate }) => {
  const { rounds, theory, error } = useAdsp(true);
  if (!rounds || !theory) return <Loading error={error}/>;
  const exam = nextAdspExam();
  const prog = adspProgress.get();
  const qs = allQuestions(rounds);
  const solved = qs.filter(q => prog.answers[q.id]);
  const correct = solved.filter(q => prog.answers[q.id].ok).length;
  const topics = theory.trend.topics.slice(0, 10);
  const maxC = Math.max(...topics.map(t => t.count));
  const firstRound = rounds[0]?.round;
  return (
    <Page>
      <section className="home-hero" style={{
        ...card, borderRadius: 24, padding: '40px 44px', display: 'flex', gap: 32, alignItems: 'center',
        background: 'linear-gradient(135deg, var(--point-050), var(--bg-card))', marginBottom: 20,
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
            <Tag tone="solid">ADsP · 데이터분석 준전문가</Tag>
            {exam && <Tag tone="outline">제{exam.no}회 {exam.date.slice(5).replace('-', '/')} {exam.confirmed ? '' : '(예정)'} · D-{exam.dday}</Tag>}
          </div>
          <h1 className="home-hero-title" style={{ fontSize: 40, fontWeight: 800, color: 'var(--fg-1)', letterSpacing: '-0.02em', lineHeight: 1.18, margin: '0 0 12px' }}>
            ADsP 4주 합격 루틴
          </h1>
          <p className="home-hero-text" style={{ fontSize: 16, color: 'var(--fg-2)', lineHeight: 1.7, margin: '0 0 22px', maxWidth: 520, wordBreak: 'keep-all' }}>
            2026년 기출 {rounds.length}회분 {qs.length}문항을 계산·R 출력·상황 판단 문제로 다시 만들었어요. 배점이 큰 3과목부터, 많이 나온 주제부터 공부해요.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Btn size="lg" onClick={() => onNavigate('adsp-cbt', `round-${firstRound}`)} iconRight={<Ic.ArrowRight size={16}/>}>{firstRound}회 기출 CBT 풀기</Btn>
            <Btn size="lg" variant="outline" onClick={() => onNavigate('adsp-learn-detail', 'a00')}>공부법 먼저 보기</Btn>
          </div>
        </div>
        <div className="home-hero-mascot" style={{ flex: '0 0 auto' }}><Mascot size={150}/></div>
      </section>

      <div className="adsp-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 28 }}>
        {[
          { icon: Ic.ListChecks, t: '기출 CBT', d: `${rounds.map(r => r.round).join('·')}회 · 50문항 90분`, to: () => onNavigate('adsp-exams') },
          { icon: Ic.Target, t: '주제별 연습', d: `${theory.trend.topics.length}개 주제 · 바로 채점`, to: () => onNavigate('adsp-quiz') },
          { icon: Ic.Calendar, t: '4주 공부 계획', d: '하루 할 일과 확인 문항', to: () => onNavigate('adsp-plan') },
        ].map(x => (
          <button key={x.t} onClick={x.to} style={{ ...card, padding: '18px 18px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--point-100)', color: 'var(--point-600)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}><x.icon size={20}/></span>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 700, color: 'var(--fg-1)', fontSize: 15 }}>{x.t}</span>
              <span style={{ display: 'block', color: 'var(--fg-3)', fontSize: 13, marginTop: 2 }}>{x.d}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, marginBottom: 28 }}>
        <section style={{ ...card, padding: '22px 22px' }}>
          <h2 style={h2s}>많이 나온 주제 <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-3)' }}>{rounds.length}회분 {qs.length}문항 기준</span></h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {topics.map(t => (
              <button key={t.id} onClick={() => onNavigate('adsp-quiz', t.id)} title="이 주제 연습하기" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 46px', gap: 10, alignItems: 'center', background: 'none', border: 0, padding: 0, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--fg-2)', marginBottom: 4, gap: 8 }}>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.name}</span>
                    <span style={{ color: 'var(--fg-3)', flex: '0 0 auto' }}>{t.rounds === rounds.length ? `${rounds.length}회 모두` : `${rounds.length}회 중 ${t.rounds}회`}</span>
                  </span>
                  <span style={{ display: 'block', height: 8, borderRadius: 99, background: 'var(--bg-muted)', overflow: 'hidden' }}>
                    <span style={{ display: 'block', height: '100%', width: `${(t.count / maxC) * 100}%`, background: t.rounds === rounds.length ? 'var(--point-600)' : 'var(--point-500)', borderRadius: 99 }}/>
                  </span>
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-1)', textAlign: 'right' }}>{t.count}문항</span>
              </button>
            ))}
          </div>
        </section>
        <section style={{ ...card, padding: '22px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ ...h2s, margin: 0 }}>내 학습 현황</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Stat label="푼 문항" value={`${solved.length}`} sub={`/ ${qs.length}`}/>
            <Stat label="정답률" value={solved.length ? `${Math.round(correct / solved.length * 100)}%` : '–'}/>
          </div>
          <Progress value={solved.length} total={qs.length}/>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {rounds.map(r => {
              const e = prog.exams[`round-${r.round}`];
              return (
                <div key={r.round} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: 'var(--fg-2)' }}>
                  <span>{r.round}회 CBT</span>
                  <span style={{ fontWeight: 700, color: e ? (e.pass ? 'var(--correct-fg)' : 'var(--wrong-fg)') : 'var(--fg-4)' }}>{e ? `${e.score}점 ${e.pass ? '합격' : '불합격'}` : '아직 안 풀었어요'}</span>
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: 12, color: 'var(--fg-4)' }}>기록은 이 기기에만 저장돼요.</div>
        </section>
      </div>

      <section style={{ marginBottom: 28 }}>
        <h2 style={h2s}>4주 로드맵</h2>
        <div className="home-roadmap" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {ADSP_PLAN.map(w => (
            <button key={w.week} onClick={() => onNavigate('adsp-plan')} style={{ ...card, padding: '18px 18px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--point-600)', marginBottom: 6 }}>{w.week}주차</div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--fg-1)', marginBottom: 6 }}>{w.title}</div>
              <div style={{ fontSize: 13, color: 'var(--fg-3)', lineHeight: 1.55, wordBreak: 'keep-all' }}>{w.desc}</div>
            </button>
          ))}
        </div>
      </section>

      <section style={{ ...card, padding: '20px 22px', display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ fontWeight: 700, color: 'var(--fg-1)', fontSize: 16, marginBottom: 4 }}>SQLD도 함께 준비한다면</div>
          <div style={{ fontSize: 14, color: 'var(--fg-3)', lineHeight: 1.6, wordBreak: 'keep-all' }}>ADsP 시험이 SQLD보다 약 2주 먼저예요. 데이터 마트·결측값은 SQLD의 집계·NULL과 겹쳐요.</div>
        </div>
        <Btn variant="outline" onClick={() => onNavigate('home')}>SQLD양파로 가기</Btn>
      </section>
    </Page>
  );
};

const Stat = ({ label, value, sub }) => (
  <div style={{ background: 'var(--bg-muted)', borderRadius: 12, padding: '12px 14px' }}>
    <div style={{ fontSize: 12, color: 'var(--fg-3)', marginBottom: 4 }}>{label}</div>
    <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--fg-1)' }}>{value}<span style={{ fontSize: 13, color: 'var(--fg-3)', fontWeight: 600 }}> {sub}</span></div>
  </div>
);

// ───────────────────────── 4주 계획 ─────────────────────────
export const AdspPlan = ({ onNavigate }) => {
  const { theory, error } = useAdsp(true);
  const [, force] = React.useReducer(x => x + 1, 0);
  if (!theory) return <Loading error={error}/>;
  const sm = sectionMap(theory);
  const plan = adspProgress.get().plan;
  const done = Object.values(plan).filter(Boolean).length;
  const exam = nextAdspExam();
  return (
    <Page narrow>
      <PageHead icon={Ic.Calendar} eyebrow="ADsP · 4주 계획" title="4주 공부 계획">
        3과목(30문항) → 1·2과목 → 회차 실전 순서예요. 하루 칸의 이론을 읽고 끝나면 체크하세요.
        {exam && <> 제{exam.no}회 시험{exam.confirmed ? '' : '(예정)'}까지 <strong style={{ color: 'var(--fg-1)' }}>D-{exam.dday}</strong>.</>}
      </PageHead>
      <div style={{ ...card, padding: '14px 18px', marginBottom: 22, display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontWeight: 700, color: 'var(--fg-1)', fontSize: 14, flex: '0 0 auto' }}>{done} / 28일</span>
        <div style={{ flex: 1 }}><Progress value={done} total={28}/></div>
      </div>
      {ADSP_PLAN.map(w => (
        <section key={w.week} style={{ marginBottom: 26 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
            <h2 style={{ ...h2s, margin: 0 }}>{w.week}주차 · {w.title}</h2>
            <span style={{ fontSize: 13, color: 'var(--fg-3)' }}>{w.desc}</span>
          </div>
          <div style={{ ...card, overflow: 'hidden' }}>
            {w.days.map((d, i) => {
              const k = `d${d.day}`, ok = !!plan[k];
              return (
                <div key={d.day} style={{ display: 'flex', gap: 12, padding: '14px 16px', borderTop: i ? '1px solid var(--border-subtle)' : 0, alignItems: 'flex-start' }}>
                  <button onClick={() => { adspProgress.togglePlan(k); force(); }} aria-label={`${d.day}일차 완료 표시`} aria-pressed={ok} style={{
                    width: 26, height: 26, borderRadius: 8, flex: '0 0 auto', marginTop: 1, cursor: 'pointer',
                    border: `1.5px solid ${ok ? 'var(--point-600)' : 'var(--border-default)'}`,
                    background: ok ? 'var(--point-600)' : 'var(--bg-card)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  }}>{ok && <Ic.Check size={15}/>}</button>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: ok ? 'var(--fg-3)' : 'var(--fg-1)', textDecoration: ok ? 'line-through' : 'none' }}>
                      <span style={{ color: 'var(--point-600)', marginRight: 8 }}>{d.day}일</span>{d.title}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                      {(d.sections || []).map(ref => sm[ref] && (
                        <button key={ref} onClick={() => goSection(onNavigate, ref)} style={chip}>{sm[ref].s.heading}</button>
                      ))}
                      {d.round && <button onClick={() => onNavigate('adsp-cbt', `round-${d.round}`)} style={{ ...chip, background: 'var(--point-600)', color: '#fff', borderColor: 'var(--point-600)' }}>{d.round}회 CBT 시작</button>}
                      {d.review && <button onClick={() => onNavigate('adsp-quiz')} style={chip}>주제별 연습으로 복습</button>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </Page>
  );
};
// SQLD 의 Btn size="sm" variant="ghost" 와 같은 모양 (알약형 칩은 SQLD 에 없다)
const chip = { background: 'var(--bg-muted)', border: '1px solid var(--border-default)', color: 'var(--fg-2)', borderRadius: 10, padding: '7px 12px', fontSize: 13, lineHeight: 1.2, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 };

// ───────────────────────── 이론 목록 ─────────────────────────
export const AdspLearnList = ({ onNavigate }) => {
  const { theory, error } = useAdsp(true);
  const [hot, setHot] = React.useState(false);
  if (!theory) return <Loading error={error}/>;
  const intro = theory.chapters.find(c => c.id === 'a00');
  const groups = [
    { code: '1과목', title: '데이터 이해', share: '10문항' },
    { code: '2과목', title: '데이터 분석 기획', share: '10문항' },
    { code: '3과목', title: '데이터 분석', share: '30문항' },
  ];
  const seen = adspProgress.get().sections;
  const hotList = theory.chapters.flatMap(c => c.sections.filter(s => s.freq?.stars === 3).map(s => ({ c, s })));
  return (
    <Page>
      <PageHead icon={Ic.Book} eyebrow="ADsP · 이론" title="이론">
        섹션마다 L1 기본 개념 → L2 비교·구분 → L3 계산·출력 해석 순서로 깊어져요. ★는 2026년 기출 4회 중 몇 번, 몇 문항 나왔는지예요.
      </PageHead>
      {intro && (
        <button onClick={() => onNavigate('adsp-learn-detail', 'a00')} style={{ ...card, width: '100%', padding: '20px 22px', marginBottom: 18, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', gap: 16, alignItems: 'center', background: 'var(--point-050)', borderColor: 'var(--point-100)' }}>
          <span style={{ fontSize: 28 }}>🧭</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--point-600)' }}>먼저 읽기 · 0장</span>
            <span style={{ display: 'block', fontSize: 17, fontWeight: 700, color: 'var(--fg-1)', margin: '2px 0' }}>{intro.title}</span>
            <span style={{ display: 'block', fontSize: 13.5, color: 'var(--fg-3)', wordBreak: 'keep-all' }}>{intro.subtitle}</span>
          </span>
          <Ic.ChevronRight size={18}/>
        </button>
      )}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        <button onClick={() => setHot(false)} style={{ ...chip, ...(hot ? {} : chipOn) }}>장별로 보기</button>
        <button onClick={() => setHot(true)} style={{ ...chip, ...(hot ? chipOn : {}) }}>★★★ 섹션만 ({hotList.length})</button>
      </div>
      {hot ? (
        <div style={{ ...card, overflow: 'hidden' }}>
          {hotList.map(({ c, s }, i) => (
            <button key={c.id + s.id} onClick={() => goSection(onNavigate, `${c.id}.${s.id}`)} style={{ display: 'flex', width: '100%', gap: 12, padding: '14px 18px', background: 'none', border: 0, borderTop: i ? '1px solid var(--border-subtle)' : 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', alignItems: 'center' }}>
              <Tag size="sm">{c.subjectCode}</Tag>
              <span style={{ flex: 1, minWidth: 0, color: 'var(--fg-1)', fontWeight: 700, fontSize: 14.5 }}>{s.heading} <span style={{ color: 'var(--fg-3)', fontWeight: 500 }}>· {c.title}</span></span>
              <span style={{ fontSize: 12.5, color: 'var(--fg-3)', flex: '0 0 auto' }}>{s.freq.count}문항</span>
            </button>
          ))}
        </div>
      ) : groups.map(g => (
        <section key={g.code} style={{ marginBottom: 24 }}>
          <h2 style={{ ...h2s, display: 'flex', gap: 8, alignItems: 'baseline' }}>{g.code} · {g.title} <span style={{ fontSize: 13, color: 'var(--fg-3)', fontWeight: 600 }}>{g.share}</span></h2>
          <div className="adsp-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {theory.chapters.filter(c => c.subjectCode === g.code).map(c => {
              const stars = Math.max(0, ...c.sections.map(s => s.freq?.stars || 0));
              const lc = { L1: 0, L2: 0, L3: 0 }; c.sections.forEach(s => lc[s.layer]++);
              const read = c.sections.filter(s => seen[`${c.id}.${s.id}`]).length;
              return (
                <button key={c.id} onClick={() => onNavigate('adsp-learn-detail', c.id)} style={{ ...card, padding: '18px 18px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--point-600)' }}>{c.chapterTag}</span>
                    <Stars n={stars}/>
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-1)' }}>{c.title}</span>
                  <span style={{ fontSize: 13, color: 'var(--fg-3)', lineHeight: 1.55, wordBreak: 'keep-all', flex: 1 }}>{c.subtitle}</span>
                  <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                    <Tag size="sm">기출 {c.pastQuestions.length}</Tag>
                    {(['L1', 'L2', 'L3']).filter(l => lc[l]).map(l => <Tag key={l} size="sm" tone="outline">{l} {lc[l]}</Tag>)}
                    {read > 0 && <Tag size="sm" tone="green">읽음 {read}/{c.sections.length}</Tag>}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </Page>
  );
};
const chipOn = { background: 'var(--point-100)', color: 'var(--point-600)', borderColor: 'transparent' };

// ───────────────────────── 이론 상세 ─────────────────────────
const LAYER_TONE = { L1: 'green', L2: 'blue', L3: 'peach' };

export const AdspLearnDetail = ({ chapterId, onNavigate }) => {
  const { rounds, theory, error } = useAdsp(true);
  const [layer, setLayer] = React.useState('all');
  const [zoom, setZoom] = React.useState(null);
  React.useEffect(() => {
    if (!theory) return;
    const sec = pendingSection; pendingSection = null;
    if (sec) setTimeout(() => document.getElementById(`sec-${sec}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }, [theory, chapterId]);
  if (!theory || !rounds) return <Loading error={error}/>;
  const idx = theory.chapters.findIndex(c => c.id === chapterId);
  const ch = theory.chapters[idx] || theory.chapters[0];
  const prev = theory.chapters[idx - 1], next = theory.chapters[idx + 1];
  const qmap = {}; allQuestions(rounds).forEach(q => { qmap[q.id] = q; });
  const sections = ch.sections.filter(s => layer === 'all' || s.layer === layer);
  return (
    <Page>
      <button onClick={() => onNavigate('adsp-learn')} style={{ background: 'none', border: 0, padding: 0, color: 'var(--fg-3)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: 14 }}><Ic.ArrowLeft size={14}/> 이론 목록</button>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
        <Tag tone="green">{ch.subjectCode} · {ch.subjectTitle}</Tag>
        <span style={{ fontSize: 13, color: 'var(--fg-3)', fontWeight: 700 }}>{ch.chapterTag}</span>
      </div>
      <h1 style={{ fontSize: 30, fontWeight: 800, color: 'var(--fg-1)', margin: '0 0 8px', letterSpacing: '-0.02em' }}>{ch.title}</h1>
      <p style={{ fontSize: 15, color: 'var(--fg-3)', margin: '0 0 18px', lineHeight: 1.7, wordBreak: 'keep-all' }}>{ch.subtitle}</p>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
        {[['all', '전체'], ['L1', 'L1 기본'], ['L2', 'L2 비교'], ['L3', 'L3 계산·출력']].map(([k, label]) => (
          <button key={k} onClick={() => setLayer(k)} style={{ ...chip, ...(layer === k ? chipOn : {}) }}>{label}</button>
        ))}
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--fg-4)', marginBottom: 22 }}>
        {layer === 'all' ? '처음엔 L1만, 두 번째 볼 때 L2·L3까지 읽으면 좋아요.' : theory.layers[layer]}
      </div>

      <div className="theory-detail-grid" style={{ display: 'grid', gridTemplateColumns: '220px minmax(0, 1fr)', gap: 28, alignItems: 'start' }}>
        <nav className="adsp-toc" style={{ position: 'sticky', top: 84, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {ch.sections.map(s => (
            <button key={s.id} onClick={() => document.getElementById(`sec-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              disabled={layer !== 'all' && s.layer !== layer}
              style={{ textAlign: 'left', background: 'none', border: 0, padding: '7px 10px', borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, color: layer !== 'all' && s.layer !== layer ? 'var(--fg-4)' : 'var(--fg-2)', lineHeight: 1.45 }}>
              {s.heading}
            </button>
          ))}
        </nav>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}>
          {sections.map(s => <SectionCard key={s.id} ch={ch} s={s} theory={theory} qmap={qmap} onNavigate={onNavigate} onZoom={setZoom}/>)}
          {sections.length === 0 && <div style={{ color: 'var(--fg-3)', padding: 20 }}>이 장에는 {layer} 섹션이 없어요.</div>}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
            {prev ? <Btn variant="ghost" onClick={() => onNavigate('adsp-learn-detail', prev.id)} icon={<Ic.ArrowLeft size={14}/>}>{prev.title}</Btn> : <span/>}
            {next && <Btn variant="outline" onClick={() => onNavigate('adsp-learn-detail', next.id)} iconRight={<Ic.ArrowRight size={14}/>}>{next.title}</Btn>}
          </div>
        </div>
      </div>
      {zoom && (
        <div role="dialog" aria-label={zoom.title} onClick={() => setZoom(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div onClick={e => e.stopPropagation()} style={{ ...card, padding: 18, width: 'min(960px, 100%)', maxHeight: '92vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 10 }}>
              <strong style={{ color: 'var(--fg-1)' }}>{zoom.title}</strong>
              <button onClick={() => setZoom(null)} aria-label="닫기" style={{ background: 'none', border: 0, cursor: 'pointer', color: 'var(--fg-2)' }}><Ic.X size={20}/></button>
            </div>
            <div className="adsp-fig adsp-fig-zoom" style={{ minWidth: 640 }} dangerouslySetInnerHTML={{ __html: zoom.svg }}/>
            <p style={{ fontSize: 13.5, color: 'var(--fg-3)', margin: '10px 0 0', lineHeight: 1.6 }}>{zoom.caption}</p>
          </div>
        </div>
      )}
    </Page>
  );
};

const SectionCard = ({ ch, s, theory, qmap, onNavigate, onZoom }) => {
  const [open, setOpen] = React.useState(false);
  const key = `${ch.id}.${s.id}`;
  React.useEffect(() => { adspProgress.section(key); }, [key]);
  const qs = (s.pastQuestions || []).map(id => qmap[id]).filter(Boolean);
  const tables = s.tables || (s.table ? [s.table] : []);
  return (
    <section id={`sec-${s.id}`} style={{ ...card, padding: '24px 24px', scrollMarginTop: 80 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 10 }}>
        <Tag tone={LAYER_TONE[s.layer]} size="sm">{s.layer} · {theory.layers[s.layer]}</Tag>
        {s.freq?.count > 0 && <span style={{ fontSize: 12.5, color: 'var(--fg-3)', display: 'inline-flex', gap: 6, alignItems: 'center' }}><Stars n={s.freq.stars}/> 4회 중 {s.freq.rounds}회 · {s.freq.count}문항</span>}
      </div>
      <h2 style={{ fontSize: 21, fontWeight: 700, color: 'var(--fg-1)', margin: '0 0 12px', letterSpacing: '-0.01em' }}>{s.heading}</h2>
      {s.paragraphs.map((p, i) => <p key={i} style={{ fontSize: 15.5, lineHeight: 1.85, color: 'var(--fg-2)', margin: '0 0 10px', wordBreak: 'keep-all' }}>{renderInlineMd(p)}</p>)}
      {s.bullets && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '12px 0' }}>
          {s.bullets.map((b, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, padding: '12px 14px', borderRadius: 12, background: 'var(--bg-muted)' }}>
              <strong style={{ color: 'var(--fg-1)', flex: '0 0 auto', fontSize: 14 }}>{b.t}</strong>
              <span style={{ color: 'var(--fg-2)', fontSize: 14, lineHeight: 1.6, wordBreak: 'keep-all' }}>{renderInlineMd(b.d)}</span>
            </div>
          ))}
        </div>
      )}
      {tables.map((t, ti) => (
        <div key={ti} style={{ overflowX: 'auto', margin: '14px 0', border: '1px solid var(--border-subtle)', borderRadius: 12 }}>
          {t.caption && <div style={{ fontSize: 12.5, color: 'var(--fg-3)', padding: '8px 12px 0', fontWeight: 700 }}>{t.caption}</div>}
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 14, minWidth: t.headers.length > 3 ? 560 : 0 }}>
            <thead><tr>{t.headers.map((h, i) => <th key={i} style={{ textAlign: 'left', padding: '10px 12px', background: 'var(--point-050)', color: 'var(--fg-1)', fontWeight: 700, borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap' }}>{h}</th>)}</tr></thead>
            <tbody>{t.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci} style={{ padding: '10px 12px', borderTop: ri ? '1px solid var(--border-subtle)' : 0, color: ci ? 'var(--fg-2)' : 'var(--fg-1)', fontWeight: ci ? 400 : 700, verticalAlign: 'top', lineHeight: 1.6, wordBreak: 'keep-all' }}>{renderInlineMd(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      ))}
      {s.code && (
        <div style={{ margin: '14px 0', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-3)', padding: '8px 12px', background: 'var(--bg-muted)' }}>R 코드</div>
          <pre style={preS}>{s.code.text}</pre>
          {s.code.output && <>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--fg-3)', padding: '8px 12px', background: 'var(--bg-muted)', borderTop: '1px solid var(--border-subtle)' }}>실행 결과</div>
            <pre style={{ ...preS, background: 'var(--bg-card)' }}>{s.code.output}</pre>
          </>}
          {s.code.note && <div style={{ padding: '10px 12px', fontSize: 13.5, color: 'var(--fg-2)', borderTop: '1px solid var(--border-subtle)', lineHeight: 1.6 }}>{renderInlineMd(s.code.note)}</div>}
        </div>
      )}
      {(s.figures || []).map(fid => {
        const f = theory.figures[fid]; if (!f) return null;
        return (
          <figure key={fid} style={{ margin: '16px 0', padding: '14px', borderRadius: 14, border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}>
            <figcaption style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <strong style={{ fontSize: 14, color: 'var(--fg-1)' }}>{f.title}</strong>
              <button onClick={() => onZoom({ ...f })} style={{ ...chip, padding: '3px 9px', fontSize: 12 }}>크게 보기</button>
            </figcaption>
            <div className="adsp-fig" onClick={() => onZoom({ ...f })} style={{ cursor: 'zoom-in' }} dangerouslySetInnerHTML={{ __html: f.svg }}/>
            <p style={{ fontSize: 13, color: 'var(--fg-3)', margin: '8px 0 0', lineHeight: 1.6, wordBreak: 'keep-all' }}>{f.caption}</p>
          </figure>
        );
      })}
      {s.traps?.length > 0 && (
        <div style={{ marginTop: 14, padding: '14px 16px', borderRadius: 12, background: 'var(--wrong-bg)', border: '1px solid var(--wrong-border)' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--wrong-fg)', marginBottom: 6 }}>시험 함정</div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {s.traps.map((t, i) => <li key={i} style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--fg-1)', wordBreak: 'keep-all' }}>{renderInlineMd(t)}</li>)}
          </ul>
        </div>
      )}
      {qs.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <Btn variant={open ? 'ghost' : 'soft'} onClick={() => setOpen(o => !o)} icon={<Ic.ListChecks size={16}/>}>
            {open ? '기출 접기' : `이 섹션 기출 ${qs.length}문항 바로 풀기`}
          </Btn>
          {open && <InlineDrill qs={qs} theory={theory} onNavigate={onNavigate}/>}
        </div>
      )}
    </section>
  );
};
const preS = { margin: 0, padding: '12px 14px', fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.6, background: 'var(--bg-code, var(--bg-muted))', color: 'var(--fg-1)', overflowX: 'auto', whiteSpace: 'pre' };

// 섹션 안에서 한 문제씩 풀기
const InlineDrill = ({ qs, theory, onNavigate }) => {
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState(null);
  const q = qs[i];
  const pick = (k) => { setPicked(k); adspProgress.answer(q.id, k === q.correctIndex); };
  return (
    <div style={{ marginTop: 14, padding: '18px', borderRadius: 14, border: '1px solid var(--border-default)', background: 'var(--bg-page, var(--bg-card))' }}>
      <div style={{ fontSize: 12.5, color: 'var(--fg-3)', marginBottom: 10, fontWeight: 700 }}>{i + 1} / {qs.length}</div>
      <AdspQuestionCard q={q} picked={picked} onPick={pick} reveal={picked != null} theory={null} onNavigate={null} compact/>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 14 }}>
        {i > 0 && <Btn variant="ghost" size="sm" onClick={() => { setI(i - 1); setPicked(null); }}>이전</Btn>}
        {i < qs.length - 1 && <Btn size="sm" onClick={() => { setI(i + 1); setPicked(null); }} disabled={picked == null}>다음 문제</Btn>}
      </div>
    </div>
  );
};

// ───────────────────────── 기출 목록 ─────────────────────────
export const AdspExamList = ({ onNavigate }) => {
  const { rounds, error } = useAdsp(false);
  if (!rounds) return <Loading error={error}/>;
  const prog = adspProgress.get();
  const have = new Set(rounds.map(r => r.round));
  return (
    <Page>
      <PageHead icon={Ic.ListChecks} eyebrow="ADsP · CBT" title="기출문제">
        공개된 복원 자료로 출제 주제를 확인하고 문장·보기·데이터는 새로 썼어요. 실제 시험처럼 50문항 90분, 60점 이상이면서 과목별 40% 이상이면 합격이에요.
      </PageHead>
      {/* SQLD 기출 목록과 같은 연도별 카드 그리드 */}
      {[['2026년', [51, 50, 49, 48]], ['2025년', [47, 46, 45]]].map(([yr, list]) => (
        <section key={yr} style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--fg-1)', margin: 0 }}>{yr}</h2>
            <span style={{ fontSize: 12, color: 'var(--fg-3)' }}>{list.length}개 회차</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            {list.map(n => {
              const r = rounds.find(x => x.round === n);
              const e = prog.exams[`round-${n}`];
              const ready = have.has(n);
              return (
                <button key={n} disabled={!ready} onClick={() => onNavigate('adsp-cbt', `round-${n}`)} style={{
                  textAlign: 'left', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12,
                  padding: '18px 20px', cursor: ready ? 'pointer' : 'default', fontFamily: 'inherit', boxShadow: 'var(--shadow-sm)', opacity: ready ? 1 : 0.6,
                }}>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12, color: 'var(--fg-3)' }}>{r?.date ? (r.date.length === 10 ? `${Number(r.date.slice(5, 7))}월 ${Number(r.date.slice(8))}일` : `${Number(r.date.slice(5, 7))}월`) : '12월 중 추가'}</span>
                    {n === 51 && <Tag tone="solid" size="sm">최신</Tag>}
                    {e && <span style={{ marginLeft: 'auto' }}><Tag tone={e.pass ? 'green' : 'peach'} size="sm">최고 {e.score}점</Tag></span>}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-1)' }}>제{n}회</div>
                  <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end', fontSize: 12 }}>
                    {ready
                      ? <span style={{ color: 'var(--point-600)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 3 }}>{e ? '다시 풀기' : '시작'} <Ic.ArrowRight size={12}/></span>
                      : <span style={{ color: 'var(--fg-4)', fontWeight: 600 }}>준비 중</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </Page>
  );
};

// ───────────────────────── 회차 CBT + 결과 ─────────────────────────
// 화면 틀은 SQLD CBT(CBTScreens.CBTExam)와 같다: TopNav 아래 고정 바 · 문제 카드 · 아래 체크/이전/다음 · 오른쪽 OMR · 제출 확인 창
export const AdspCBT = ({ roundId, onNavigate, onExit }) => {
  const { rounds, theory, error } = useAdsp(true);
  const n = Number(String(roundId || '').replace('round-', ''));
  const r = rounds?.find(x => x.round === n) || rounds?.[0];
  const [idx, setIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState({}); // 문항 번호 → 고른 보기(0~3)
  const [flags, setFlags] = React.useState(new Set()); // 문항 index
  const [remaining, setRemaining] = React.useState(90 * 60);
  const [result, setResult] = React.useState(null);
  const [submitConfirm, setSubmitConfirm] = React.useState(false);
  const [showGrid, setShowGrid] = React.useState(false);
  const answered = Object.keys(answers).length;
  React.useEffect(() => {
    if (result) return;
    const t = setInterval(() => setRemaining(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [result]);
  React.useEffect(() => { (window as any).__sqlo_cbt_answered = result ? 0 : answered; }, [answered, result]);
  React.useEffect(() => () => { (window as any).__sqlo_cbt_answered = 0; }, []);
  const doSubmit = () => {
    const qs = r.questions;
    const g = gradeAdsp(qs, answers);
    qs.forEach(x => answers[x.number] != null && adspProgress.answer(x.id, answers[x.number] === x.correctIndex));
    adspProgress.exam(r.round, g.score, g.pass);
    setSubmitConfirm(false);
    setResult({ ...g, used: 90 * 60 - remaining });
    window.scrollTo({ top: 0 });
  };
  React.useEffect(() => { if (remaining === 0 && r && !result) doSubmit(); }, [remaining]);
  if (!r || !theory) return <Loading error={error}/>;
  const qs = r.questions;
  const totalQ = qs.length;
  const q = qs[idx];
  if (result) return <AdspResult r={r} answers={answers} g={result} theory={theory} onNavigate={onNavigate} onRetry={() => { setAnswers({}); setFlags(new Set()); setIdx(0); setRemaining(90 * 60); setResult(null); }}/>;
  const timeStr = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
  const ansIdx = qs.map(x => answers[x.number]);
  const toggleFlag = (i) => setFlags(f => { const s = new Set(f); s.has(i) ? s.delete(i) : s.add(i); return s; });
  const jump = (i) => { setIdx(i); setShowGrid(false); };
  const omr = ADSP_SUBJECTS.map((s, si) => (
    <React.Fragment key={s.code}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--point-600)', letterSpacing: '0.04em', margin: si ? '16px 0 8px' : '0 0 8px' }}>{s.code} · {s.title}</div>
      <OMRGrid start={s.from - 1} end={s.to} answers={ansIdx} flags={flags} current={idx} onJump={jump}/>
    </React.Fragment>
  ));
  return (
    <div style={{ background: 'var(--bg-page)', minHeight: 'calc(100vh - 64px)' }}>
      <div style={{
        background: 'var(--bg-card)', borderBottom: '1px solid var(--border-subtle)',
        padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
        position: 'sticky', top: 64, zIndex: 20,
      }}>
        <button onClick={() => {
          if (answered === 0 || window.confirm('진행 중인 풀이를 종료하고 나가시겠어요? 답안은 저장되지 않아요.')) onExit();
        }} style={{
          background: 'var(--bg-muted)', border: '1px solid var(--border-default)', borderRadius: 10,
          padding: '6px 11px', fontFamily: 'inherit', fontSize: 12.5, cursor: 'pointer', color: 'var(--fg-2)',
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}><Ic.ArrowLeft size={13}/> 나가기</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Tag tone="blue">ADsP 제{r.round}회 기출</Tag>
          <span style={{ fontSize: 13, color: 'var(--fg-3)' }}>CBT · 50문항</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div aria-label={`남은 시간 ${Math.floor(remaining / 60)}분 ${remaining % 60}초`} title="제한 시간 — 0이 되면 자동 제출돼요" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px',
            background: remaining < 300 ? 'var(--wrong-bg)' : 'var(--point-050)',
            border: `1px solid ${remaining < 300 ? 'var(--wrong-border)' : 'var(--point-100)'}`,
            borderRadius: 8, fontFamily: 'var(--font-mono)', fontWeight: 700,
            color: remaining < 300 ? 'var(--wrong-fg)' : 'var(--point-600)', fontSize: 15,
          }}><Ic.Clock size={14}/> {timeStr}</div>
          <div style={{ fontSize: 13, color: 'var(--fg-3)' }}>진행 <strong style={{ color: 'var(--fg-1)', fontFamily: 'var(--font-mono)' }}>{answered}</strong> / {totalQ}</div>
          <Btn size="sm" variant="primary" onClick={() => setSubmitConfirm(true)}>제출하기</Btn>
        </div>
      </div>

      <div className="cbt-grid" style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 28px 60px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 320px', gap: 24 }}>
        <main>
          <div className="question-card" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16, padding: 28, boxShadow: 'var(--shadow-sm)' }}>
            <AdspQuestionCard q={q} picked={answers[q.number]} onPick={(k) => setAnswers(a => ({ ...a, [q.number]: k }))} reveal={false} theory={null} onNavigate={null} compact/>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 16, flexWrap: 'wrap' }}>
            <Btn size="sm" variant={flags.has(idx) ? 'soft' : 'ghost'} icon={<Ic.Bookmark size={14}/>} onClick={() => toggleFlag(idx)}>{flags.has(idx) ? '체크됨' : '체크'}</Btn>
            {/* 가운데 "문항 n / 50" — 모바일(OMR 이 숨는 폭)에서는 눌러서 답안지를 펼친다 */}
            <button onClick={() => setShowGrid(v => !v)} aria-expanded={showGrid} aria-label="답안지 펼치기" className="adsp-qcount" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 13, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)', background: 'none', border: 0, padding: 0, cursor: 'pointer' }}>
              문항 {idx + 1} / {totalQ}<span className="adsp-grid-toggle" style={{ display: 'none', alignItems: 'center' }}>{showGrid ? <Ic.ChevronDown size={14}/> : <Ic.ChevronRight size={14}/>}</span>
            </button>
            <Btn size="sm" variant="ghost" icon={<Ic.ArrowLeft size={14}/>} onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0}>이전</Btn>
            <Btn size="sm" variant="primary" iconRight={<Ic.ArrowRight size={14}/>} onClick={() => setIdx(Math.min(totalQ - 1, idx + 1))} disabled={idx === totalQ - 1}>다음</Btn>
          </div>
          {showGrid && (
            <div style={{ marginTop: 12, background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 14, boxShadow: 'var(--shadow-sm)', padding: '14px 16px' }}>{omr}</div>
          )}
        </main>

        <aside className="cbt-omr">
          <div style={{ position: 'sticky', top: 132, background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 14, boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-muted)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--fg-1)' }}>답안지 · OMR</div>
                <div style={{ fontSize: 11, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>{answered}/{totalQ}</div>
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 8, fontSize: 11, color: 'var(--fg-3)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--point-600)' }}/> 선택</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--wrong-bg)', border: '1px solid var(--wrong-border)' }}/> 체크</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--bg-muted)', border: '1px solid var(--border-default)' }}/> 미응답</span>
              </div>
            </div>
            <div style={{ padding: '14px 16px', maxHeight: 'calc(100vh - 260px)', overflowY: 'auto' }}>{omr}</div>
            <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-muted)' }}>
              <Btn size="sm" variant="primary" style={{ width: '100%' }} onClick={() => setSubmitConfirm(true)}><Ic.Send size={12}/> 답안 제출</Btn>
            </div>
          </div>
        </aside>
      </div>

      {submitConfirm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.32)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={() => setSubmitConfirm(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'var(--bg-card)', borderRadius: 16, padding: 28, maxWidth: 440, width: '100%', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <Mascot size={44} variant="surprise"/>
              <div>
                <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--fg-1)' }}>답안을 제출할까요?</div>
                <div style={{ fontSize: 13, color: 'var(--fg-3)', marginTop: 2 }}>미응답 {totalQ - answered}문항 · 제출 후 수정할 수 없어요.</div>
              </div>
            </div>
            <div style={{ padding: '12px 14px', background: 'var(--bg-muted)', borderRadius: 10, fontSize: 12.5, color: 'var(--fg-2)', lineHeight: 1.6 }}>
              응답 {answered}문항 · 체크 {flags.size}문항 · 사용 시간 {Math.floor((90 * 60 - remaining) / 60)}분
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' }}>
              <Btn variant="ghost" onClick={() => setSubmitConfirm(false)}>계속 풀기</Btn>
              <Btn onClick={doSubmit}>제출하기</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AdspResult = ({ r, answers, g, theory, onNavigate, onRetry }) => {
  const [filter, setFilter] = React.useState('wrong');
  const [openQ, setOpenQ] = React.useState(null);
  const qs = r.questions;
  const sm = sectionMap(theory);
  const byType = {};
  qs.forEach(q => { const t = byType[q.qtype] || (byType[q.qtype] = { n: 0, ok: 0 }); t.n++; if (answers[q.number] === q.correctIndex) t.ok++; });
  const weak = {};
  qs.forEach(q => { if (answers[q.number] !== q.correctIndex && q.topic) (weak[q.topic] = weak[q.topic] || { n: 0, section: q.section }).n++; });
  const topicName = Object.fromEntries(theory.trend.topics.map(t => [t.id, t.name]));
  const weakList = Object.entries(weak).sort((a, b) => b[1].n - a[1].n).slice(0, 6);
  const list = qs.filter(q => filter === 'all' || answers[q.number] !== q.correctIndex);
  const pass = g.pass, fail40 = g.fail40;
  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 28px 80px' }}>
      {/* 결과 배너 — SQLD CBTResult 와 같은 틀 */}
      <div style={{
        background: pass ? 'linear-gradient(180deg, var(--point-050) 0%, var(--bg-page) 100%)' : 'linear-gradient(180deg, var(--wrong-bg) 0%, var(--bg-page) 100%)',
        border: `1px solid ${pass ? 'var(--point-100)' : 'var(--wrong-border)'}`,
        borderRadius: 20, padding: '36px 36px', display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap',
      }} className="result-hero">
        <Mascot size={128} variant={pass ? 'smile' : 'sad'}/>
        <div style={{ flex: '1 1 320px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: pass ? 'var(--point-600)' : 'var(--wrong-fg)', letterSpacing: '0.04em' }}>ADsP 제{r.round}회 기출 · 결과 · {Math.floor(g.used / 60)}분 사용</div>
          <h1 style={{ fontSize: 36, fontWeight: 800, color: 'var(--fg-1)', margin: '6px 0 6px', letterSpacing: '-0.02em' }}>
            {pass ? '축하해요, 합격 기준 통과!' : fail40 ? '아쉬워요, 과락 발생' : '한 걸음 남았어요'}
          </h1>
          <div style={{ fontSize: 15, color: 'var(--fg-2)', lineHeight: 1.6, maxWidth: 480, wordBreak: 'keep-all' }}>
            {pass
              ? '60점 이상 · 과목별 40% 이상을 달성했어요. 아래 많이 틀린 주제부터 이론으로 다져요.'
              : fail40
              ? '총점이 60점을 넘어도 한 과목이라도 40% 미만이면 과락이에요. 3과목은 30문항 중 12문항이 기준이에요.'
              : '조금만 더. 전체 점수를 60점까지 끌어올리면 합격이에요. 많이 틀린 주제부터 다시 봐요.'}
          </div>
        </div>
        <div style={{ flex: '0 0 auto', textAlign: 'center', padding: '14px 24px', background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12, color: 'var(--fg-3)', fontWeight: 600 }}>총점</div>
          <div style={{ fontSize: 56, fontWeight: 800, color: pass ? 'var(--point-600)' : 'var(--wrong-fg)', fontFamily: 'var(--font-mono)', lineHeight: 1, letterSpacing: '-0.04em', margin: '6px 0' }}>{g.score}</div>
          <div style={{ fontSize: 12, color: 'var(--fg-3)' }}>/ 100점</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, margin: '24px 0 18px' }}>
        {g.subj.map(s => <ScoreCard key={s.code} label={`${s.code} · ${s.title}`} correct={s.correct} total={s.total} rate={s.correct / s.total * 100} fail={s.fail}/>)}
        <ScoreCard label="전체 정답" correct={g.correct} total={50} rate={g.correct / 50 * 100}/>
      </div>
      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
        <section style={{ ...card, borderRadius: 12, padding: '18px 20px' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-1)', margin: '0 0 12px' }}>유형별 정답률</h2>
          {Object.entries(byType).map(([t, v]) => (
            <div key={t} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '6px 0', color: 'var(--fg-2)' }}>
              <span>{t}</span><strong style={{ color: 'var(--fg-1)' }}>{v.ok}/{v.n} · {Math.round(v.ok / v.n * 100)}%</strong>
            </div>
          ))}
        </section>
        <section style={{ ...card, borderRadius: 12, padding: '18px 20px' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-1)', margin: '0 0 12px' }}>많이 틀린 주제</h2>
          {weakList.length === 0 ? <div style={{ fontSize: 14, color: 'var(--fg-3)' }}>틀린 문항이 없어요.</div> : weakList.map(([tid, v]) => (
            <div key={tid} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', fontSize: 14 }}>
              <span style={{ flex: 1, minWidth: 0, color: 'var(--fg-2)' }}>{topicName[tid] || tid} <span style={{ color: 'var(--wrong-fg)', fontWeight: 700 }}>{v.n}</span></span>
              {v.section && sm[v.section] && <button onClick={() => goSection(onNavigate, v.section)} style={{ ...chip, padding: '3px 9px' }}>이론</button>}
              <button onClick={() => onNavigate('adsp-quiz', tid)} style={{ ...chip, padding: '3px 9px' }}>연습</button>
            </div>
          ))}
        </section>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--fg-1)', margin: '0 8px 0 0' }}>문항별 결과 · 해설</h2>
        <button onClick={() => setFilter('wrong')} style={{ ...chip, ...(filter === 'wrong' ? chipOn : {}) }}>틀린 문항 {50 - g.correct}</button>
        <button onClick={() => setFilter('all')} style={{ ...chip, ...(filter === 'all' ? chipOn : {}) }}>전체 50</button>
      </div>
      <div style={{ ...card, overflow: 'hidden', marginBottom: 20 }}>
        {list.map((q, i) => {
          const ok = answers[q.number] === q.correctIndex, open = openQ === q.number;
          return (
            <div key={q.number} style={{ borderTop: i ? '1px solid var(--border-subtle)' : 0 }}>
              <button onClick={() => setOpenQ(open ? null : q.number)} style={{ display: 'flex', gap: 10, width: '100%', padding: '13px 16px', background: 'none', border: 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', alignItems: 'center' }}>
                <span style={{ width: 22, height: 22, borderRadius: 99, flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, background: ok ? 'var(--correct-bg)' : 'var(--wrong-bg)', color: ok ? 'var(--correct-fg)' : 'var(--wrong-fg)' }}>{ok ? 'O' : 'X'}</span>
                <span style={{ fontSize: 13, color: 'var(--fg-3)', flex: '0 0 auto', width: 34 }}>{q.number}번</span>
                <span style={{ flex: 1, minWidth: 0, fontSize: 14, color: 'var(--fg-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{q.title}</span>
                <Ic.ChevronDown size={16}/>
              </button>
              {open && <div style={{ padding: '4px 18px 20px' }}><AdspQuestionCard q={q} picked={answers[q.number]} reveal theory={theory} onNavigate={onNavigate} compact/></div>}
            </div>
          );
        })}
        {list.length === 0 && <div style={{ padding: 18, color: 'var(--fg-3)', fontSize: 14 }}>틀린 문항이 없어요. 🎉</div>}
      </div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Btn variant="outline" icon={<Ic.Refresh/>} onClick={onRetry}>다시 풀기</Btn>
        <Btn variant="ghost" onClick={() => onNavigate('adsp-exams')}>다른 회차</Btn>
        <Btn onClick={() => onNavigate('adsp-home')}>홈으로</Btn>
      </div>
    </div>
  );
};

// ───────────────────────── 주제별 연습 ─────────────────────────
export const AdspQuiz = ({ topic, onNavigate }) => {
  const { rounds, theory, error } = useAdsp(true);
  const [sel, setSel] = React.useState(topic || null);
  React.useEffect(() => { setSel(topic || null); }, [topic]);
  if (!rounds || !theory) return <Loading error={error}/>;
  const qs = allQuestions(rounds);
  const prog = adspProgress.get();
  if (sel) return <QuizRun key={sel} topic={sel} qs={qs} theory={theory} onNavigate={onNavigate} onBack={() => onNavigate('adsp-quiz', null)}/>;
  const counts = {}; qs.forEach(q => { if (q.topic) counts[q.topic] = (counts[q.topic] || 0) + 1; });
  const topics = theory.trend.topics.filter(t => counts[t.id]);
  return (
    <Page narrow>
      <PageHead icon={Ic.Target} eyebrow="ADsP · 연습" title="주제별 연습">
        주제를 고르면 그 주제의 기출을 한 문제씩 풀고 바로 해설을 봐요. 많이 나온 주제가 위에 있어요.
      </PageHead>
      <button onClick={() => setSel('__all')} style={{ ...card, width: '100%', padding: '16px 18px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}>
        <Ic.Shuffle size={20}/>
        <span style={{ flex: 1, fontWeight: 700, color: 'var(--fg-1)' }}>전체 무작위 <span style={{ color: 'var(--fg-3)', fontWeight: 500, fontSize: 13 }}>{qs.length}문항</span></span>
        <Ic.ChevronRight size={16}/>
      </button>
      <div style={{ ...card, overflow: 'hidden' }}>
        {topics.map((t, i) => {
          const tq = qs.filter(q => q.topic === t.id);
          const done = tq.filter(q => prog.answers[q.id]);
          const ok = done.filter(q => prog.answers[q.id].ok).length;
          const stars = t.rounds >= 4 && t.count >= 6 ? 3 : t.rounds >= 3 ? 2 : 1;
          return (
            <button key={t.id} onClick={() => setSel(t.id)} style={{ display: 'flex', width: '100%', gap: 12, padding: '14px 18px', background: 'none', border: 0, borderTop: i ? '1px solid var(--border-subtle)' : 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', alignItems: 'center' }}>
              <Stars n={stars}/>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', color: 'var(--fg-1)', fontWeight: 700, fontSize: 14.5 }}>{t.name}</span>
                <span style={{ display: 'block', color: 'var(--fg-3)', fontSize: 12.5, marginTop: 2 }}>{t.count}문항 · 4회 중 {t.rounds}회{done.length ? ` · 푼 문항 ${done.length} (정답 ${ok})` : ''}</span>
              </span>
              <Ic.ChevronRight size={16}/>
            </button>
          );
        })}
      </div>
    </Page>
  );
};

const QuizRun = ({ topic, qs, theory, onNavigate, onBack }) => {
  const list = React.useMemo(() => {
    const src = topic === '__all' ? qs : qs.filter(q => q.topic === topic);
    const a = src.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }, [topic]);
  const [i, setI] = React.useState(0);
  const [picked, setPicked] = React.useState(null);
  const [score, setScore] = React.useState({ n: 0, ok: 0 });
  const name = topic === '__all' ? '전체 무작위' : theory.trend.topics.find(t => t.id === topic)?.name || topic;
  const q = list[i];
  const pick = (k) => {
    setPicked(k);
    const ok = k === q.correctIndex;
    adspProgress.answer(q.id, ok);
    setScore(s => ({ n: s.n + 1, ok: s.ok + (ok ? 1 : 0) }));
  };
  const finished = i >= list.length;
  return (
    <Page narrow>
      <button onClick={onBack} style={{ background: 'none', border: 0, padding: 0, color: 'var(--fg-3)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: 12 }}><Ic.ArrowLeft size={14}/> 주제 목록</button>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--fg-1)', margin: 0 }}>{name}</h1>
        <span style={{ fontSize: 13.5, color: 'var(--fg-3)' }}>{Math.min(i + 1, list.length)} / {list.length} · 정답 {score.ok}/{score.n}</span>
      </div>
      <div style={{ marginBottom: 16 }}><Progress value={Math.min(i + (picked != null ? 1 : 0), list.length)} total={list.length}/></div>
      {finished ? (
        <div style={{ ...card, padding: '30px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--fg-1)', marginBottom: 6 }}>{list.length}문항을 다 풀었어요</div>
          <div style={{ fontSize: 15, color: 'var(--fg-3)', marginBottom: 18 }}>정답 {score.ok} / {score.n}</div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Btn variant="ghost" onClick={onBack}>다른 주제 고르기</Btn>
            {list[0]?.section && <Btn onClick={() => goSection(onNavigate, list[0].section)}>이론 다시 보기</Btn>}
          </div>
        </div>
      ) : (
        <div style={{ ...card, padding: '24px 24px' }}>
          <AdspQuestionCard q={q} picked={picked} onPick={pick} reveal={picked != null} theory={theory} onNavigate={onNavigate}/>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 18 }}>
            <Btn onClick={() => { setI(i + 1); setPicked(null); window.scrollTo({ top: 0 }); }} disabled={picked == null} iconRight={<Ic.ArrowRight size={14}/>}>{i < list.length - 1 ? '다음 문제' : '결과 보기'}</Btn>
          </div>
        </div>
      )}
    </Page>
  );
};
