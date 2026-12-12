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
// SQLD 홈(HomeScreen)과 같은 틀: 히어로 · 바로가기 3칸 · 내 학습 현황 + 시험 정보 · 학습 순서. 장식용 그래프는 두지 않는다.
const hoverOn = (e) => { e.currentTarget.style.borderColor = 'var(--point-500)'; };
const hoverOff = (e) => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; };

export const AdspHome = ({ onNavigate }) => {
  const { rounds, error } = useAdsp(false);
  if (!rounds) return <Loading error={error}/>;
  const exam = nextAdspExam();
  const prog = adspProgress.get();
  const qs = allQuestions(rounds);
  const solved = qs.filter(q => prog.answers[q.id]);
  const correct = solved.filter(q => prog.answers[q.id].ok).length;
  const planDone = Object.values(prog.plan || {}).filter(Boolean).length;
  const nextDay = Math.min(28, planDone + 1);
  const dDayValue = !exam ? '미정' : exam.dday === 0 ? 'D-DAY' : `D-${exam.dday}`;
  const dDayUnit = !exam ? '일정 발표 예정' : exam.confirmed ? '남음' : '남음 (예정)';
  return (
    <div className="home-page" style={{ maxWidth: 1080, margin: '0 auto', padding: '32px 28px 80px' }}>
      <section className="home-hero" style={{ borderRadius: 20, padding: '44px 44px', display: 'flex', gap: 36, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: '2 1 360px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: 'var(--point-600)', fontWeight: 600, letterSpacing: '0.04em' }}>ADsP · 4주 합격 루틴</span>
          </div>
          <h1 className="home-hero-title" style={{ fontSize: 44, fontWeight: 800, color: 'var(--fg-1)', letterSpacing: '-0.02em', lineHeight: 1.15, margin: '0 0 14px' }}>
            ADsP, <span style={{ color: 'var(--point-600)' }}>양파처럼</span> 한 겹씩.
          </h1>
          <p className="home-hero-text" style={{ fontSize: 16, color: 'var(--fg-2)', lineHeight: 1.7, maxWidth: 460, margin: 0 }}>
            배점이 큰 3과목부터, 매일 1시간씩 4주만에 완성하는 ADsP 자격증. 기출 {rounds.length}회분 {qs.length}문항을 풀어 봐요.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
            <Btn size="lg" onClick={() => onNavigate('adsp-plan')} iconRight={<Ic.ArrowRight/>}>4주 계획</Btn>
            <Btn size="lg" variant="outline" onClick={() => onNavigate('adsp-learn')}>이론 보기</Btn>
          </div>
        </div>
        <div className="home-hero-mascot" style={{ flex: '1 1 220px', display: 'flex', justifyContent: 'center' }}>
          <Mascot size={168}/>
        </div>
      </section>

      <section style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
        {[
          { to: () => onNavigate('adsp-exams'), tone: 'point', title: '기출문제 CBT', sub: '실제 시험처럼 OMR 답안지로', icon: Ic.ListChecks, cta: '회차 선택' },
          { to: () => onNavigate('adsp-quiz'), tone: 'blue', title: '주제별 연습', sub: '주제를 골라 한 문제씩 · 즉시 채점', badge: '추천', icon: Ic.Target, cta: '시작하기' },
          { to: () => onNavigate('adsp-learn-detail', 'a00'), tone: 'peach', title: '출제 경향·공부법', sub: '많이 나온 주제와 4주 공부 순서', icon: Ic.Book, cta: '읽어보기' },
        ].map(c => {
          const I = c.icon;
          const accent = c.tone === 'point' ? 'var(--point-600)' : c.tone === 'blue' ? 'var(--info-fg)' : 'var(--wrong-fg)';
          const accentBg = c.tone === 'point' ? 'var(--point-100)' : c.tone === 'blue' ? 'var(--info-bg)' : 'var(--wrong-bg)';
          return (
            <button key={c.title} onClick={c.to} onMouseEnter={hoverOn} onMouseLeave={hoverOff} style={{
              textAlign: 'left', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: 16, padding: '22px 22px', cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: 14, transition: 'border-color 150ms, transform 150ms',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: accentBg, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><I size={22}/></div>
                {c.badge && <Tag tone={c.tone === 'point' ? 'green' : c.tone === 'blue' ? 'blue' : 'peach'} size="sm">{c.badge}</Tag>}
              </div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--fg-1)', marginBottom: 4 }}>{c.title}</div>
                <div style={{ fontSize: 13, color: 'var(--fg-3)', lineHeight: 1.55 }}>{c.sub}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: accent, fontSize: 13, fontWeight: 600, marginTop: 'auto' }}>{c.cta} <Ic.ArrowRight size={14}/></div>
            </button>
          );
        })}
      </section>

      <section style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }} className="dashboard-grid">
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16, padding: '22px 24px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-1)', margin: 0 }}>내 학습 현황</h3>
            <button onClick={() => onNavigate('adsp-plan')} style={{ background: 'none', border: 0, color: 'var(--point-600)', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>4주 계획 보기 →</button>
          </div>
          <div className="home-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
            {[
              { l: '학습 진도', v: String(planDone), u: '/ 28일', c: 'var(--point-600)' },
              { l: '푼 문항', v: String(solved.length), u: '문항', c: 'var(--info-fg)' },
              { l: '정답률', v: String(solved.length ? Math.round(correct / solved.length * 100) : 0), u: '%', c: 'var(--point-600)' },
              { l: '시험까지', v: dDayValue, u: dDayUnit, c: exam && exam.dday <= 7 ? 'var(--wrong-fg)' : 'var(--point-600)' },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontSize: 12, color: 'var(--fg-3)', fontWeight: 600, marginBottom: 6 }}>{s.l}</div>
                <div style={{ display: 'flex', gap: 4, alignItems: 'baseline' }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: s.c, fontFamily: 'var(--font-mono)', letterSpacing: '-0.02em' }}>{s.v}</div>
                  <div style={{ fontSize: 12, color: 'var(--fg-3)' }}>{s.u}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--fg-3)', marginBottom: 6 }}>
              <span>{nextDay}일차 · {Math.ceil(nextDay / 7)}주차 {((nextDay - 1) % 7) + 1}일째</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{planDone} / 28일</span>
            </div>
            <Progress value={planDone} total={28}/>
          </div>
        </div>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 16, padding: '22px 24px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-1)', margin: '0 0 14px' }}>시험 정보</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13.5 }}>
            {[
              { l: '출제', v: '4지선다 · 50문항' },
              { l: '시간', v: '90분' },
              { l: '합격', v: '60점 이상' },
              { l: '과락', v: '과목별 40% 미만' },
            ].map(r => (
              <div key={r.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--fg-3)' }}>{r.l}</span>
                <span style={{ color: 'var(--fg-1)', fontWeight: 600 }}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ marginTop: 28 }}>
        <div style={{ marginBottom: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--fg-1)', margin: 0 }}>학습 순서</h3>
        </div>
        <ol className="home-roadmap" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            { n: 1, icon: Ic.Calendar, title: '4주 계획 따라가기', sub: '1~2주차: 배점이 큰 3과목 통계·마이닝', to: () => onNavigate('adsp-plan') },
            { n: 2, icon: Ic.Target, title: '틈틈이 주제별 연습', sub: '자투리 시간에 한 문제씩 풀며 감 유지', to: () => onNavigate('adsp-quiz') },
            { n: 3, icon: Ic.ListChecks, title: '마지막 주 실전 정리', sub: `22~28일차: 기출 ${rounds.length}회를 90분씩`, to: () => onNavigate('adsp-exams') },
            { n: 4, icon: Ic.Sparkles, title: '시험 전 총정리', sub: '이론에서 자주 나온 섹션만 다시 읽기', to: () => onNavigate('adsp-learn') },
          ].map(st => {
            const I = st.icon;
            return (
              <li key={st.n}>
                <button onClick={st.to} onMouseEnter={hoverOn} onMouseLeave={hoverOff} style={{
                  width: '100%', height: '100%', textAlign: 'left', fontFamily: 'inherit', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                  borderRadius: 14, padding: '16px 18px', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', transition: 'border-color 150ms, transform 150ms',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--point-600)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, fontFamily: 'var(--font-mono)', flexShrink: 0 }}>{st.n}</div>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--point-050)', color: 'var(--point-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><I size={18}/></div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-1)', lineHeight: 1.4 }}>{st.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--fg-3)', lineHeight: 1.55, marginTop: '-4px' }}>{st.sub}</div>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};

// ───────────────────────── 4주 계획 ─────────────────────────
// SQLD 3주 계획(PlanScreen)과 같은 틀: 주차 탭 · 타임라인 · 날짜 카드 · 바로가기 버튼
const PLAN_SUBJ = ['3과목', '3과목', '1·2과목', '기출'];
const PLAN_TAB = ['3과목', '3과목', '1·2과목', '실전'];

const PlanAction = ({ icon, label, onClick }) => (
  <button onClick={onClick}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--point-500)'; e.currentTarget.style.color = 'var(--point-600)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-default)'; e.currentTarget.style.color = 'var(--fg-2)'; }}
    style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 11px', background: 'var(--bg-card)', border: '1px solid var(--border-default)',
      borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, color: 'var(--fg-2)', textAlign: 'left',
      flex: '1 1 auto', minWidth: 0, transition: 'border-color 150ms, color 150ms',
    }}>
    <span style={{ color: 'var(--point-600)', flexShrink: 0, display: 'inline-flex' }}>{icon}</span>
    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
    <span style={{ marginLeft: 'auto', flexShrink: 0, opacity: 0.6, display: 'inline-flex' }}><Ic.ArrowRight size={11}/></span>
  </button>
);

export const AdspPlan = ({ onNavigate }) => {
  const { theory, error } = useAdsp(true);
  const [, force] = React.useReducer(x => x + 1, 0);
  const plan = adspProgress.get().plan;
  const firstOpen = ADSP_PLAN.flatMap(w => w.days).find(d => !plan[`d${d.day}`])?.day ?? 28;
  const [week, setWeek] = React.useState(Math.ceil(firstOpen / 7));
  if (!theory) return <Loading error={error}/>;
  const sm = sectionMap(theory);
  const exam = nextAdspExam();
  const W = ADSP_PLAN.find(w => w.week === week);
  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '32px 28px 80px' }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--point-600)', fontSize: 12, fontWeight: 700, letterSpacing: '0.04em' }}>
          <Ic.Calendar size={14}/> 4-WEEK ROUTINE
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--fg-1)', margin: '6px 0 6px', letterSpacing: '-0.02em' }}>4주 공부계획</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--fg-3)', flexWrap: 'wrap' }}>
          {exam ? <>
            <span>제{exam.no}회 시험 : {Number(exam.date.slice(5, 7))}월 {Number(exam.date.slice(8))}일{exam.confirmed ? '' : ' (예정)'}</span>
            <span style={{ color: 'var(--border-strong)' }}>·</span>
            <strong style={{ color: exam.dday <= 7 ? 'var(--wrong-fg)' : 'var(--point-600)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>D-{exam.dday}</strong>
          </> : <strong style={{ color: 'var(--point-600)' }}>다음 시험 일정 발표 예정</strong>}
        </div>
      </div>

      <div className="plan-week-tabs" style={{ marginTop: 8, display: 'flex', gap: 0, borderBottom: '1px solid var(--border-subtle)' }}>
        {ADSP_PLAN.map(w => {
          const active = week === w.week;
          const doneW = w.days.filter(d => plan[`d${d.day}`]).length;
          return (
            <button key={w.week} onClick={() => setWeek(w.week)} className="plan-week-tab" style={{
              flex: 1, padding: '12px 8px', background: 'none', border: 0, cursor: 'pointer', fontFamily: 'inherit',
              fontSize: 14, fontWeight: active ? 700 : 500, color: active ? 'var(--fg-1)' : 'var(--fg-3)',
              borderBottom: active ? '2px solid var(--point-600)' : '2px solid transparent', marginBottom: -1,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, whiteSpace: 'nowrap',
            }}>
              <span>{w.week}주차 · {PLAN_TAB[w.week - 1]}</span>
              <Tag tone={doneW === w.days.length ? 'green' : 'neutral'} size="sm">{doneW}/{w.days.length}</Tag>
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 20, position: 'relative', paddingLeft: 36 }}>
        <div style={{ position: 'absolute', left: 14, top: 12, bottom: 12, width: 2, background: 'var(--border-subtle)' }}/>
        {W.days.map(d => {
          const k = `d${d.day}`, done = !!plan[k], current = d.day === firstOpen && !done;
          const names = (d.sections || []).map(r => sm[r]?.s.heading).filter(Boolean);
          return (
            <div key={d.day} style={{ position: 'relative', marginBottom: 12 }}>
              <button onClick={() => { adspProgress.togglePlan(k); force(); }} aria-label={`${d.day}일차 ${done ? '완료 취소' : '완료 표시'}`} aria-pressed={done} title={done ? '완료 취소' : '다 했으면 눌러서 완료 표시'} style={{
                position: 'absolute', left: -30, top: 18, width: 30, height: 30, borderRadius: 999, cursor: 'pointer', padding: 0,
                background: done ? 'var(--point-600)' : current ? 'var(--bg-card)' : 'var(--bg-muted)',
                border: current || done ? '2.5px solid var(--point-600)' : '2px solid var(--border-default)',
                color: done ? '#fff' : current ? 'var(--point-600)' : 'var(--fg-3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-mono)',
              }}>{done ? <Ic.Check size={14}/> : d.day}</button>
              <div style={{ background: 'var(--bg-card)', border: current ? '2px solid var(--point-600)' : '1px solid var(--border-subtle)', borderRadius: 12, padding: '16px 20px' }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <Tag tone={d.round ? 'blue' : 'green'} size="sm">{d.round ? '기출' : d.review ? '복습' : PLAN_SUBJ[w0(d.day)]}</Tag>
                  {current && <Tag tone="solid" size="sm">To-Do</Tag>}
                  {done && <Tag tone="neutral" size="sm">완료</Tag>}
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}><Ic.Clock size={12}/> {d.round ? 90 : 60}분</span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg-1)', marginBottom: 6 }}>Day {d.day} · {d.title}</div>
                {names.length > 0 && <div style={{ fontSize: 12, color: 'var(--fg-3)', marginBottom: 10 }}>{names.join(' · ')}</div>}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: names.length ? 0 : 10 }}>
                  {(d.sections || []).filter(r => sm[r]).map(r => <PlanAction key={r} icon={<Ic.Book size={12}/>} label={sm[r].s.heading} onClick={() => goSection(onNavigate, r)}/>)}
                  {d.round && <PlanAction icon={<Ic.ListChecks size={12}/>} label={`제${d.round}회 기출 CBT`} onClick={() => onNavigate('adsp-cbt', `round-${d.round}`)}/>}
                  {d.review && <PlanAction icon={<Ic.Target size={12}/>} label="주제별 연습으로 복습" onClick={() => onNavigate('adsp-quiz')}/>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 16, fontSize: 12, color: 'var(--fg-4)' }}>왼쪽 동그라미를 누르면 그날을 완료로 표시해요. 기록은 이 기기에만 저장돼요.</div>
    </div>
  );
};
const w0 = (day) => Math.min(3, Math.floor((day - 1) / 7));

const chip = { background: 'var(--bg-muted)', border: '1px solid var(--border-default)', color: 'var(--fg-2)', borderRadius: 10, padding: '7px 12px', fontSize: 13, lineHeight: 1.2, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 };

// ───────────────────────── 이론 목록 ─────────────────────────
// SQLD 이론 목록(TheoryListScreen)과 같은 틀: 과목 태그 + 제목 → 단순 카드(제목 + 한 줄)
const ChapterCard = ({ title, sub, onClick }) => (
  <button onClick={onClick} onMouseEnter={hoverOn} onMouseLeave={hoverOff} style={{
    textAlign: 'left', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: '14px 16px',
    cursor: 'pointer', fontFamily: 'inherit', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: 6, transition: 'border-color 150ms',
  }}>
    <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--fg-1)' }}>{title}</div>
    <div style={{ fontSize: 12, color: 'var(--fg-3)', lineHeight: 1.5 }}>{sub}</div>
  </button>
);

export const AdspLearnList = ({ onNavigate }) => {
  const { theory, error } = useAdsp(true);
  if (!theory) return <Loading error={error}/>;
  const intro = theory.chapters.find(c => c.id === 'a00');
  const groups = [
    { code: '1과목', title: '데이터 이해' },
    { code: '2과목', title: '데이터 분석 기획' },
    { code: '3과목', title: '데이터 분석' },
  ];
  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 28px 80px' }}>
      <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--fg-1)', margin: '0 0 6px', letterSpacing: '-0.02em' }}>이론</h1>
      <p style={{ fontSize: 14, color: 'var(--fg-3)', margin: '0 0 28px' }}>과목 → 장 → 절 단위로, 기본 개념부터 계산까지 한 겹씩 익혀봐요</p>
      {intro && (
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--point-600)', margin: '0 0 10px', letterSpacing: '-0.01em' }}>먼저 읽기</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 10 }}>
            <ChapterCard title={intro.title} sub={intro.subtitle} onClick={() => onNavigate('adsp-learn-detail', 'a00')}/>
          </div>
        </section>
      )}
      {groups.map(g => (
        <section key={g.code} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 18 }}>
            <Tag tone="green">{g.code}</Tag>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--fg-1)', margin: 0 }}>{g.title}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 10 }}>
            {theory.chapters.filter(c => c.subjectCode === g.code).map(c => (
              <ChapterCard key={c.id} title={c.title} sub={c.subtitle} onClick={() => onNavigate('adsp-learn-detail', c.id)}/>
            ))}
          </div>
        </section>
      ))}
    </div>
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
        {s.freq?.count > 0 && <span style={{ fontSize: 12.5, color: 'var(--fg-3)', display: 'inline-flex', gap: 6, alignItems: 'center' }}>{theory.trend.rounds?.length ?? 4}회 중 {s.freq.rounds}회 · {s.freq.count}문항</span>}
      </div>
      <h2 style={{ fontSize: 21, fontWeight: 700, color: 'var(--fg-1)', margin: '0 0 12px', letterSpacing: '-0.01em', wordBreak: 'keep-all' }}>{s.heading}</h2>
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
  const [popup, setPopup] = React.useState(false); // 제출 직후 채점 창 (SQLD와 같은 흐름)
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
    setPopup(true);
  };
  React.useEffect(() => { if (remaining === 0 && r && !result) doSubmit(); }, [remaining]);
  if (!r || !theory) return <Loading error={error}/>;
  const qs = r.questions;
  const totalQ = qs.length;
  const q = qs[idx];
  if (result && !popup) return <AdspResult r={r} answers={answers} g={result} theory={theory} onNavigate={onNavigate} onRetry={() => { setAnswers({}); setFlags(new Set()); setIdx(0); setRemaining(90 * 60); setResult(null); setPopup(false); }}/>;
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

      {result && popup && (() => { const c = resultCopy(result.pass, result.fail40); return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.4)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, overflow: 'auto' }}>
          <div role="dialog" aria-label="채점 결과" style={{ background: 'var(--bg-card)', borderRadius: 18, maxWidth: 480, width: '100%', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' }}>
            <div style={{ padding: '28px 28px 20px', display: 'flex', gap: 16, alignItems: 'center',
              background: result.pass ? 'linear-gradient(180deg, var(--point-050) 0%, var(--bg-card) 100%)' : 'linear-gradient(180deg, var(--bg-muted) 0%, var(--bg-card) 100%)',
              borderBottom: `1px solid ${result.pass ? 'var(--point-100)' : 'var(--border-subtle)'}` }}>
              <Mascot size={64} variant={result.pass ? 'smile' : 'wink'}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--point-600)', letterSpacing: '0.04em' }}>ADsP 제{r.round}회 기출 · 채점 완료</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--fg-1)', marginTop: 4, letterSpacing: '-0.01em', wordBreak: 'keep-all' }}>{c.title}</div>
                <div style={{ fontSize: 12.5, color: 'var(--fg-3)', marginTop: 4, lineHeight: 1.55, wordBreak: 'keep-all' }}>{c.desc}</div>
              </div>
            </div>
            <div style={{ padding: '20px 28px', display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'center', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {result.subj.map(s => (
                  <div key={s.code} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13 }}>
                    <span style={{ color: 'var(--fg-3)', minWidth: 0 }}>{s.code} · {s.title}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--fg-1)', whiteSpace: 'nowrap' }}>{s.correct}/{s.total} ({Math.round(s.correct / s.total * 100)}%)</span>
                  </div>
                ))}
              </div>
              <div style={{ textAlign: 'center', padding: '10px 16px', background: 'var(--bg-muted)', borderRadius: 12 }}>
                <div style={{ fontSize: 11, color: 'var(--fg-3)', fontWeight: 600 }}>총점</div>
                <div style={{ fontSize: 32, fontWeight: 800, color: result.pass ? 'var(--point-600)' : 'var(--fg-1)', fontFamily: 'var(--font-mono)', lineHeight: 1.1 }}>{result.score}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-3)' }}>/ 100</div>
              </div>
            </div>
            <div style={{ padding: '16px 28px', display: 'flex', justifyContent: 'flex-end' }}>
              <Btn iconRight={<Ic.ArrowRight/>} onClick={() => { setPopup(false); window.scrollTo({ top: 0 }); }}>해설 보기</Btn>
            </div>
          </div>
        </div>
      ); })()}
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

// 결과 문구 — 합격이 아니어도 다음 행동을 권하는 말투 (SQLD 결과와 같은 문구)
const resultCopy = (pass, fail40) => pass
  ? { title: '합격 기준을 넘었어요!', desc: '60점 이상, 과목별 40% 이상을 모두 넘었어요. 틀린 문제만 다시 보면 더 단단해져요.' }
  : fail40
  ? { title: '괜찮아요, 차근차근 해봐요', desc: '40%에 못 미친 과목이 있어요. 틀린 문제부터 하나씩 확인해 볼까요?' }
  : { title: '거의 다 왔어요', desc: '60점까지 조금만 더 올리면 돼요. 틀린 문제부터 하나씩 확인해 볼까요?' };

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
        background: pass ? 'linear-gradient(180deg, var(--point-050) 0%, var(--bg-page) 100%)' : 'linear-gradient(180deg, var(--bg-muted) 0%, var(--bg-page) 100%)',
        border: `1px solid ${pass ? 'var(--point-100)' : 'var(--border-subtle)'}`,
        borderRadius: 20, padding: '36px 36px', display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap',
      }} className="result-hero">
        <Mascot size={128} variant={pass ? 'smile' : 'wink'}/>
        <div style={{ flex: '1 1 320px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--point-600)', letterSpacing: '0.04em' }}>ADsP 제{r.round}회 기출 · 결과 · {Math.floor(g.used / 60)}분 사용</div>
          <h1 style={{ fontSize: 36, fontWeight: 800, color: 'var(--fg-1)', margin: '6px 0 6px', letterSpacing: '-0.02em', wordBreak: 'keep-all' }}>
            {resultCopy(pass, fail40).title}
          </h1>
          <div style={{ fontSize: 15, color: 'var(--fg-2)', lineHeight: 1.6, maxWidth: 480, wordBreak: 'keep-all' }}>
            {resultCopy(pass, fail40).desc}
          </div>
        </div>
        <div style={{ flex: '0 0 auto', textAlign: 'center', padding: '14px 24px', background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12, color: 'var(--fg-3)', fontWeight: 600 }}>총점</div>
          <div style={{ fontSize: 56, fontWeight: 800, color: pass ? 'var(--point-600)' : 'var(--fg-1)', fontFamily: 'var(--font-mono)', lineHeight: 1, letterSpacing: '-0.04em', margin: '6px 0' }}>{g.score}</div>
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
        {list.length === 0 && <div style={{ padding: 18, color: 'var(--fg-3)', fontSize: 14 }}>틀린 문항이 없어요.</div>}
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
          return (
            <button key={t.id} onClick={() => setSel(t.id)} style={{ display: 'flex', width: '100%', gap: 12, padding: '14px 18px', background: 'none', border: 0, borderTop: i ? '1px solid var(--border-subtle)' : 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', alignItems: 'center' }}>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', color: 'var(--fg-1)', fontWeight: 700, fontSize: 14.5 }}>{t.name}</span>
                <span style={{ display: 'block', color: 'var(--fg-3)', fontSize: 12.5, marginTop: 2 }}>{t.count}문항 · {theory.trend.rounds?.length ?? 4}회 중 {t.rounds}회{done.length ? ` · 푼 문항 ${done.length} (정답 ${ok})` : ''}</span>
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
