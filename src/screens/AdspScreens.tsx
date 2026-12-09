// @ts-nocheck
// ADsP양파 — 홈 · 4주 계획 · 이론 · 기출 CBT · 주제별 연습
// 화면 구성은 docs/design/2026-12-09-adsp-pages.md 를 따른다. 데이터는 src/lib/adsp.ts 가 동적 import 로 받는다.
import React from 'react';
import { Btn, Tag, Ic, Mascot, Progress } from '../components/Atoms';
import { QuestionBody } from './MockScreens';
import { renderInlineMd, OptionReferences } from '../components/QuestionReferences';
import {
  loadAdspQuestions, loadAdspTheory, ADSP_SUBJECTS, ADSP_PLAN, nextAdspExam, gradeAdsp, adspProgress,
} from '../lib/adsp';

const CIRCLED = ['①', '②', '③', '④'];
const card = { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16 };
const h2s = { fontSize: 20, fontWeight: 800, color: 'var(--fg-1)', margin: '0 0 14px', letterSpacing: '-0.01em' };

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

const Stars = ({ n }) => n ? <span aria-label={`출제 빈도 ${n}단계`} style={{ color: 'var(--point-600)', letterSpacing: 1, fontSize: 13 }}>{'★'.repeat(n)}<span style={{ color: 'var(--border-default)' }}>{'★'.repeat(3 - n)}</span></span> : null;

const sectionMap = (theory) => {
  const m = {};
  theory?.chapters.forEach(c => c.sections.forEach(s => { m[`${c.id}.${s.id}`] = { ch: c, s }; }));
  return m;
};
const allQuestions = (rounds) => (rounds || []).flatMap(r => r.questions);
const forBody = (q) => ({ ...q, round: undefined, examLabel: `ADsP ${q.round}회 기출` });

// ───────────────────────── 문항 카드 (보기·채점·해설) ─────────────────────────
export const AdspQuestionCard = ({ q, picked, onPick, reveal, theory, onNavigate, compact = false }) => {
  const sm = theory ? sectionMap(theory) : {};
  const sec = q.section && sm[q.section];
  return (
    <div>
      <QuestionBody q={forBody(q)} noTags={compact}/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
        {q.options.map((o, i) => {
          const isPick = picked === i, isAns = i === q.correctIndex;
          let bg = 'var(--bg-card)', bd = 'var(--border-default)', fg = 'var(--fg-1)';
          if (reveal && isAns) { bg = 'var(--correct-bg)'; bd = 'var(--correct-border)'; fg = 'var(--correct-fg)'; }
          else if (reveal && isPick) { bg = 'var(--wrong-bg)'; bd = 'var(--wrong-border)'; fg = 'var(--wrong-fg)'; }
          else if (isPick) { bg = 'var(--point-050)'; bd = 'var(--point-600)'; }
          return (
            <button key={i} onClick={() => !reveal && onPick?.(i)} disabled={reveal && !onPick} style={{
              display: 'flex', gap: 12, alignItems: 'flex-start', textAlign: 'left', width: '100%',
              padding: '14px 16px', borderRadius: 12, border: `1.5px solid ${bd}`, background: bg, color: fg,
              fontFamily: 'inherit', fontSize: 15, lineHeight: 1.6, cursor: reveal ? 'default' : 'pointer',
            }}>
              <span style={{ fontWeight: 800, fontSize: 17, lineHeight: 1.4, flex: '0 0 auto', color: isPick || (reveal && isAns) ? 'inherit' : 'var(--fg-3)' }}>{CIRCLED[i]}</span>
              <span style={{ flex: 1, minWidth: 0, wordBreak: 'keep-all', overflowWrap: 'anywhere' }}>
                {renderInlineMd(o)}
                {q.optionReferences?.[i] && <OptionReferences refs={q.optionReferences[i]}/>}
              </span>
              {reveal && isAns && <span style={{ flex: '0 0 auto' }}><Ic.Check size={18}/></span>}
            </button>
          );
        })}
      </div>
      {reveal && (
        <div style={{ marginTop: 18, padding: '18px 20px', borderRadius: 14, background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <strong style={{ color: picked === q.correctIndex ? 'var(--correct-fg)' : picked == null ? 'var(--fg-1)' : 'var(--wrong-fg)', fontSize: 15 }}>
              {picked == null ? `정답 ${CIRCLED[q.correctIndex]}` : picked === q.correctIndex ? '정답이에요' : `오답 · 정답은 ${CIRCLED[q.correctIndex]}`}
            </strong>
            <Tag size="sm">{q.qtype}</Tag>
          </div>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.8, color: 'var(--fg-2)', wordBreak: 'keep-all' }}>{renderInlineMd(q.explanation)}</p>
          {sec && onNavigate && (
            <button onClick={() => goSection(onNavigate, q.section)} style={{
              marginTop: 12, background: 'none', border: 0, padding: 0, cursor: 'pointer', fontFamily: 'inherit',
              color: 'var(--point-600)', fontWeight: 700, fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>이론 보기 · {sec.s.heading} <Ic.ChevronRight size={14}/></button>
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
              <span style={{ display: 'block', fontWeight: 800, color: 'var(--fg-1)', fontSize: 15 }}>{x.t}</span>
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
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--point-600)', marginBottom: 6 }}>{w.week}주차</div>
              <div style={{ fontSize: 15.5, fontWeight: 800, color: 'var(--fg-1)', marginBottom: 6 }}>{w.title}</div>
              <div style={{ fontSize: 13, color: 'var(--fg-3)', lineHeight: 1.55, wordBreak: 'keep-all' }}>{w.desc}</div>
            </button>
          ))}
        </div>
      </section>

      <section style={{ ...card, padding: '20px 22px', display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ fontWeight: 800, color: 'var(--fg-1)', fontSize: 16, marginBottom: 4 }}>SQLD도 함께 준비한다면</div>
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
    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--fg-1)' }}>{value}<span style={{ fontSize: 13, color: 'var(--fg-3)', fontWeight: 600 }}> {sub}</span></div>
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
      <h1 style={{ fontSize: 30, fontWeight: 800, color: 'var(--fg-1)', margin: '0 0 8px' }}>4주 공부 계획</h1>
      <p style={{ color: 'var(--fg-3)', fontSize: 15, lineHeight: 1.7, margin: '0 0 18px', wordBreak: 'keep-all' }}>
        3과목(30문항) → 1·2과목 → 회차 실전 순서예요. 하루 칸의 이론을 읽고 끝나면 체크하세요.
        {exam && <> 제{exam.no}회 시험{exam.confirmed ? '' : '(예정)'}까지 <strong style={{ color: 'var(--fg-1)' }}>D-{exam.dday}</strong>.</>}
      </p>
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
const chip = { background: 'var(--bg-muted)', border: '1px solid var(--border-subtle)', color: 'var(--fg-2)', borderRadius: 999, padding: '5px 11px', fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 };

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
      <h1 style={{ fontSize: 30, fontWeight: 800, color: 'var(--fg-1)', margin: '0 0 8px' }}>ADsP 이론</h1>
      <p style={{ color: 'var(--fg-3)', fontSize: 15, lineHeight: 1.7, margin: '0 0 18px', wordBreak: 'keep-all' }}>
        섹션마다 L1 기본 개념 → L2 비교·구분 → L3 계산·출력 해석 순서로 깊어져요. ★는 2026년 기출 4회 중 몇 번, 몇 문항 나왔는지예요.
      </p>
      {intro && (
        <button onClick={() => onNavigate('adsp-learn-detail', 'a00')} style={{ ...card, width: '100%', padding: '20px 22px', marginBottom: 18, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', gap: 16, alignItems: 'center', background: 'var(--point-050)', borderColor: 'var(--point-100)' }}>
          <span style={{ fontSize: 28 }}>🧭</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: 'block', fontSize: 12, fontWeight: 800, color: 'var(--point-600)' }}>먼저 읽기 · 0장</span>
            <span style={{ display: 'block', fontSize: 17, fontWeight: 800, color: 'var(--fg-1)', margin: '2px 0' }}>{intro.title}</span>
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
                    <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--point-600)' }}>{c.chapterTag}</span>
                    <Stars n={stars}/>
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--fg-1)' }}>{c.title}</span>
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
const chipOn = { background: 'var(--point-600)', color: '#fff', borderColor: 'var(--point-600)' };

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
      <h2 style={{ fontSize: 21, fontWeight: 800, color: 'var(--fg-1)', margin: '0 0 12px', letterSpacing: '-0.01em' }}>{s.heading}</h2>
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
            <thead><tr>{t.headers.map((h, i) => <th key={i} style={{ textAlign: 'left', padding: '10px 12px', background: 'var(--point-050)', color: 'var(--fg-1)', fontWeight: 800, borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap' }}>{h}</th>)}</tr></thead>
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
          <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--wrong-fg)', marginBottom: 6 }}>시험 함정</div>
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
  const all = [51, 50, 49, 48, 47, 46, 45];
  return (
    <Page narrow>
      <h1 style={{ fontSize: 30, fontWeight: 800, color: 'var(--fg-1)', margin: '0 0 8px' }}>ADsP 기출문제</h1>
      <p style={{ color: 'var(--fg-3)', fontSize: 15, lineHeight: 1.7, margin: '0 0 20px', wordBreak: 'keep-all' }}>
        공개된 복원 자료로 출제 주제를 확인하고 문장·보기·데이터는 새로 썼어요. 실제 시험처럼 50문항 90분, 60점 이상이면서 과목별 40% 이상이면 합격이에요.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {all.map(n => {
          const r = rounds.find(x => x.round === n);
          const e = prog.exams[`round-${n}`];
          return (
            <div key={n} style={{ ...card, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', opacity: have.has(n) ? 1 : 0.6 }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--fg-1)' }}>제{n}회</span>
                  {r?.date && <span style={{ fontSize: 13, color: 'var(--fg-3)' }}>{r.date.length === 10 ? r.date.replace(/-/g, '.') : r.date}</span>}
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg-3)' }}>
                  {have.has(n) ? '1과목 10 · 2과목 10 · 3과목 30' : '12월 중 추가 예정'}
                  {e && <span style={{ marginLeft: 8, fontWeight: 700, color: e.pass ? 'var(--correct-fg)' : 'var(--wrong-fg)' }}>최고 {e.score}점</span>}
                </div>
              </div>
              {have.has(n) ? <Btn onClick={() => onNavigate('adsp-cbt', `round-${n}`)} iconRight={<Ic.Play size={14}/>}>{e ? '다시 풀기' : 'CBT 시작'}</Btn> : <Tag>준비 중</Tag>}
            </div>
          );
        })}
      </div>
    </Page>
  );
};

// ───────────────────────── 회차 CBT + 결과 ─────────────────────────
export const AdspCBT = ({ roundId, onNavigate, onExit }) => {
  const { rounds, theory, error } = useAdsp(true);
  const n = Number(String(roundId || '').replace('round-', ''));
  const r = rounds?.find(x => x.round === n) || rounds?.[0];
  const [cur, setCur] = React.useState(0);
  const [answers, setAnswers] = React.useState({});
  const [flags, setFlags] = React.useState(new Set());
  const [remaining, setRemaining] = React.useState(90 * 60);
  const [result, setResult] = React.useState(null);
  const [showGrid, setShowGrid] = React.useState(false);
  React.useEffect(() => {
    if (result) return;
    const t = setInterval(() => setRemaining(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [result]);
  React.useEffect(() => { (window as any).__sqlo_cbt_answered = result ? 0 : Object.keys(answers).length; }, [answers, result]);
  React.useEffect(() => () => { (window as any).__sqlo_cbt_answered = 0; }, []);
  if (!r || !theory) return <Loading error={error}/>;
  const qs = r.questions;
  const q = qs[cur];
  const submit = () => {
    const left = qs.length - Object.keys(answers).length;
    if (left > 0 && !window.confirm(`아직 ${left}문항을 풀지 않았어요. 제출할까요?`)) return;
    const g = gradeAdsp(qs, answers);
    qs.forEach(x => answers[x.number] != null && adspProgress.answer(x.id, answers[x.number] === x.correctIndex));
    adspProgress.exam(r.round, g.score, g.pass);
    setResult({ ...g, used: 90 * 60 - remaining });
    window.scrollTo({ top: 0 });
  };
  if (result) return <AdspResult r={r} answers={answers} g={result} theory={theory} onNavigate={onNavigate} onRetry={() => { setAnswers({}); setFlags(new Set()); setCur(0); setRemaining(90 * 60); setResult(null); }}/>;
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0'), ss = String(remaining % 60).padStart(2, '0');
  const grid = (
    <div>
      {ADSP_SUBJECTS.map(s => (
        <div key={s.code} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--point-600)', marginBottom: 8 }}>{s.code} · {s.title}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {qs.filter(x => x.number >= s.from && x.number <= s.to).map(x => {
              const i = x.number - 1, a = answers[x.number] != null, on = i === cur, fl = flags.has(x.number);
              return (
                <button key={x.number} onClick={() => { setCur(i); setShowGrid(false); }} style={{
                  height: 34, borderRadius: 8, fontFamily: 'inherit', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', position: 'relative',
                  border: `1.5px solid ${on ? 'var(--point-600)' : 'var(--border-default)'}`,
                  background: a ? 'var(--point-100)' : 'var(--bg-card)', color: a ? 'var(--point-600)' : 'var(--fg-2)',
                }}>{x.number}{fl && <span style={{ position: 'absolute', top: 2, right: 3, width: 6, height: 6, borderRadius: 9, background: 'var(--wrong-fg)' }}/>}</button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
  return (
    <div style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 24px 80px' }}>
      <div style={{ ...card, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, position: 'sticky', top: 72, zIndex: 5, flexWrap: 'wrap' }}>
        <Btn variant="text" size="sm" onClick={onExit} icon={<Ic.ArrowLeft size={14}/>}>나가기</Btn>
        <strong style={{ color: 'var(--fg-1)', fontSize: 15 }}>ADsP 제{r.round}회</strong>
        <span style={{ fontSize: 13, color: 'var(--fg-3)' }}>{Object.keys(answers).length}/50 응답</span>
        <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: remaining < 600 ? 'var(--wrong-fg)' : 'var(--fg-1)' }}><Ic.Clock size={16}/>{mm}:{ss}</span>
        <Btn size="sm" onClick={submit}>제출</Btn>
      </div>
      <div className="cbt-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 260px', gap: 20, alignItems: 'start' }}>
        <div style={{ ...card, padding: '26px 26px', minWidth: 0 }}>
          <AdspQuestionCard q={q} picked={answers[q.number]} onPick={(k) => setAnswers(a => ({ ...a, [q.number]: k }))} reveal={false} theory={null} onNavigate={null}/>
          <div style={{ display: 'flex', gap: 8, marginTop: 22, alignItems: 'center', flexWrap: 'wrap' }}>
            <Btn variant="ghost" onClick={() => setCur(c => Math.max(0, c - 1))} disabled={cur === 0} icon={<Ic.ArrowLeft size={14}/>}>이전</Btn>
            <Btn variant="text" onClick={() => setFlags(f => { const s = new Set(f); s.has(q.number) ? s.delete(q.number) : s.add(q.number); return s; })}>
              {flags.has(q.number) ? '체크 해제' : '나중에 다시 보기'}
            </Btn>
            <button className="adsp-grid-toggle" onClick={() => setShowGrid(v => !v)} style={{ ...chip, display: 'none' }}>문항 목록</button>
            <span style={{ marginLeft: 'auto' }}/>
            {cur < qs.length - 1
              ? <Btn onClick={() => setCur(c => c + 1)} iconRight={<Ic.ArrowRight size={14}/>}>다음</Btn>
              : <Btn onClick={submit}>제출하기</Btn>}
          </div>
          {showGrid && <div style={{ marginTop: 18 }}>{grid}</div>}
        </div>
        <aside className="cbt-omr" style={{ ...card, padding: '18px 16px', position: 'sticky', top: 140 }}>{grid}</aside>
      </div>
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
  const verdict = g.pass ? '합격 기준 통과' : g.fail40 ? '과락이 있어요' : '한 걸음 남았어요';
  return (
    <Page narrow>
      <div style={{ ...card, padding: '28px 28px', marginBottom: 18, textAlign: 'center' }}>
        <div style={{ fontSize: 14, color: 'var(--fg-3)', marginBottom: 6 }}>ADsP 제{r.round}회 · {Math.floor(g.used / 60)}분 사용</div>
        <div style={{ fontSize: 46, fontWeight: 800, color: g.pass ? 'var(--correct-fg)' : 'var(--fg-1)', letterSpacing: '-0.02em' }}>{g.score}<span style={{ fontSize: 20, color: 'var(--fg-3)' }}>점</span></div>
        <div style={{ fontSize: 17, fontWeight: 800, color: g.pass ? 'var(--correct-fg)' : 'var(--wrong-fg)', margin: '4px 0 6px' }}>{verdict}</div>
        <div style={{ fontSize: 13.5, color: 'var(--fg-3)', wordBreak: 'keep-all' }}>50문항 중 {g.correct}문항 정답 · 60점 이상이면서 과목별 40% 이상이면 합격</div>
      </div>
      <section style={{ ...card, padding: '22px 22px', marginBottom: 18 }}>
        <h2 style={h2s}>과목별 점수</h2>
        {g.subj.map(s => (
          <div key={s.code} style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6, gap: 8 }}>
              <span style={{ color: 'var(--fg-2)' }}>{s.code} · {s.title}</span>
              <span style={{ fontWeight: 800, color: s.fail ? 'var(--wrong-fg)' : 'var(--fg-1)' }}>{s.correct}/{s.total}{s.fail && ' · 과락'}</span>
            </div>
            <div style={{ position: 'relative', height: 10, borderRadius: 99, background: 'var(--bg-muted)' }}>
              <div style={{ height: '100%', width: `${s.correct / s.total * 100}%`, borderRadius: 99, background: s.fail ? 'var(--wrong-fg)' : 'var(--point-600)' }}/>
              <div title={`과락선 ${s.pass}문항`} style={{ position: 'absolute', top: -3, bottom: -3, left: `${s.pass / s.total * 100}%`, width: 2, background: 'var(--fg-2)' }}/>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-4)', marginTop: 4 }}>과락선 {s.pass}문항 (40%)</div>
          </div>
        ))}
      </section>
      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
        <section style={{ ...card, padding: '20px 20px' }}>
          <h2 style={{ ...h2s, fontSize: 17 }}>유형별 정답률</h2>
          {Object.entries(byType).map(([t, v]) => (
            <div key={t} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '6px 0', color: 'var(--fg-2)' }}>
              <span>{t}</span><strong style={{ color: 'var(--fg-1)' }}>{v.ok}/{v.n} · {Math.round(v.ok / v.n * 100)}%</strong>
            </div>
          ))}
        </section>
        <section style={{ ...card, padding: '20px 20px' }}>
          <h2 style={{ ...h2s, fontSize: 17 }}>많이 틀린 주제</h2>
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
        <h2 style={{ ...h2s, margin: '0 8px 0 0' }}>문항 다시 보기</h2>
        <button onClick={() => setFilter('wrong')} style={{ ...chip, ...(filter === 'wrong' ? chipOn : {}) }}>틀린 문항 {50 - g.correct}</button>
        <button onClick={() => setFilter('all')} style={{ ...chip, ...(filter === 'all' ? chipOn : {}) }}>전체 50</button>
      </div>
      <div style={{ ...card, overflow: 'hidden', marginBottom: 20 }}>
        {list.map((q, i) => {
          const ok = answers[q.number] === q.correctIndex, open = openQ === q.number;
          return (
            <div key={q.number} style={{ borderTop: i ? '1px solid var(--border-subtle)' : 0 }}>
              <button onClick={() => setOpenQ(open ? null : q.number)} style={{ display: 'flex', gap: 10, width: '100%', padding: '13px 16px', background: 'none', border: 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', alignItems: 'center' }}>
                <span style={{ width: 22, height: 22, borderRadius: 99, flex: '0 0 auto', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, background: ok ? 'var(--correct-bg)' : 'var(--wrong-bg)', color: ok ? 'var(--correct-fg)' : 'var(--wrong-fg)' }}>{ok ? 'O' : 'X'}</span>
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
        <Btn variant="ghost" onClick={onRetry} icon={<Ic.Refresh size={14}/>}>다시 풀기</Btn>
        <Btn onClick={() => onNavigate('adsp-exams')}>다른 회차 보기</Btn>
      </div>
    </Page>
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
      <h1 style={{ fontSize: 30, fontWeight: 800, color: 'var(--fg-1)', margin: '0 0 8px' }}>주제별 연습</h1>
      <p style={{ color: 'var(--fg-3)', fontSize: 15, lineHeight: 1.7, margin: '0 0 18px', wordBreak: 'keep-all' }}>
        주제를 고르면 그 주제의 기출을 한 문제씩 풀고 바로 해설을 봐요. 많이 나온 주제가 위에 있어요.
      </p>
      <button onClick={() => setSel('__all')} style={{ ...card, width: '100%', padding: '16px 18px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}>
        <Ic.Shuffle size={20}/>
        <span style={{ flex: 1, fontWeight: 800, color: 'var(--fg-1)' }}>전체 무작위 <span style={{ color: 'var(--fg-3)', fontWeight: 500, fontSize: 13 }}>{qs.length}문항</span></span>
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
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--fg-1)', margin: 0 }}>{name}</h1>
        <span style={{ fontSize: 13.5, color: 'var(--fg-3)' }}>{Math.min(i + 1, list.length)} / {list.length} · 정답 {score.ok}/{score.n}</span>
      </div>
      <div style={{ marginBottom: 16 }}><Progress value={Math.min(i + (picked != null ? 1 : 0), list.length)} total={list.length}/></div>
      {finished ? (
        <div style={{ ...card, padding: '30px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--fg-1)', marginBottom: 6 }}>{list.length}문항을 다 풀었어요</div>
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
