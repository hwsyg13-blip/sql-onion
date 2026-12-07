// @ts-nocheck
import React from 'react';
import { Btn, Tag, Ic, CodeBlock, Mascot, MascotGuide, OnionMark, Progress, Divider, highlightSQL } from '../components/Atoms';
import { QUIZ_BANK, EXAM_SETS } from '../data/quizBank';
import { QuestionBody } from './MockScreens';
import { renderInlineMd, OptionReferences } from '../components/QuestionReferences';
import { recordExamComplete, recordQuizAttempt } from '../lib/progress';
import { trackEvent, trackAnswer } from '../lib/analytics';
import { loadMermaid } from '../lib/loadMermaid';
import { AdSlot } from '../components/AdSlot';
import { UsageBadge, PremiumTag } from './PricingScreen';
import { isPremiumRound } from '../lib/gating';

// CBT — Exam list, CBT exam screen (sticky OMR), and result.
// Also Mock Exam full mode (50-item with timer) reusing pieces.

export const ExamListScreen = ({onNavigate, user}) => {
  // Group EXAM_SETS by year (parsed from `date` field "2026년 3월" → "2026")
  const byYear: Record<string, typeof EXAM_SETS> = {};
  for (const set of EXAM_SETS) {
    const year = (set.date.match(/(\d{4})년/) || [])[1] || '기타';
    (byYear[year] = byYear[year] || []).push(set);
  }
  const years = Object.keys(byYear).sort((a, b) => Number(b) - Number(a));
  const latestRound = EXAM_SETS[0]?.round; // EXAM_SETS is sorted latest-first

  return (
    <div style={{maxWidth:1080,margin:"0 auto",padding:"32px 28px 80px"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
        <div style={{display:"flex",alignItems:"center",gap:8,color:"var(--point-600)",fontSize:12,fontWeight:700,letterSpacing:"0.04em"}}>
          <Ic.ListChecks size={14}/> SQLD 기출복원 · CBT
        </div>
        {user && <UsageBadge user={user} onNavigate={onNavigate}/>}
      </div>
      <h1 style={{fontSize:32,fontWeight:800,color:"var(--fg-1)",margin:"6px 0 6px",letterSpacing:"-0.02em"}}>기출문제</h1>
      <p style={{fontSize:14,color:"var(--fg-3)",margin:"0 0 28px",wordBreak:"keep-all"}}>2022년부터 2026년 최신 기출을 4지선다형으로 복원했어요.</p>

      {years.map((yr, yi) => (
        <React.Fragment key={yr}>
        {/* 광고 — 연도 묶음 사이사이 (사용자 지시 11-15). 첫 연도 앞에는 두지 않는다 */}
        {yi > 0 && <div style={{margin:"4px 0 28px"}}><AdSlot slot="1114532773" format="auto"/></div>}
        <section style={{marginBottom:28}}>
          <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:12}}>
            <h2 style={{fontSize:18,fontWeight:700,color:"var(--fg-1)",margin:0}}>{yr}년</h2>
            <span style={{fontSize:12,color:"var(--fg-3)"}}>{byYear[yr].length}개 회차</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:12}}>
            {byYear[yr].map((set) => {
              const isLatest = set.round === latestRound;
              return (
                <button key={set.id} onClick={()=>onNavigate("cbt", set.id)} style={{
                  textAlign:"left",background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,
                  padding:"18px 20px",cursor:"pointer",fontFamily:"inherit",boxShadow:"var(--shadow-sm)",
                }}>
                  <div style={{display:"flex",gap:6,marginBottom:10,alignItems:"center",flexWrap:"wrap"}}>
                    <Tag tone="blue" size="sm">{set.label}</Tag>
                    <span style={{fontSize:11,color:"var(--fg-3)"}}>{set.date}</span>
                    {isLatest && <Tag tone="solid" size="sm">최신</Tag>}
                    {isPremiumRound(set.id) && <span style={{marginLeft:"auto"}}><PremiumTag/></span>}
                  </div>
                  <div style={{fontSize:15,fontWeight:700,color:"var(--fg-1)"}}>{set.label} 기출복원</div>
                  <div style={{marginTop:12,display:"flex",justifyContent:"flex-end",fontSize:12}}>
                    <span style={{color:"var(--point-600)",fontWeight:600,display:"inline-flex",alignItems:"center",gap:3}}>시작 <Ic.ArrowRight size={12}/></span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
        </React.Fragment>
      ))}

      {/* 광고 — 사용자 지시(11-15)로 목록·결과 화면에도 홈 디스플레이 광고 단위 */}
      <div style={{marginTop:32}}><AdSlot slot="1114532773" format="auto"/></div>
    </div>
  );
};

// CBT exam — 2-column: left questions, right sticky OMR
// We'll show 50 "questions" — 20 real + 30 synthetic stubs — user picks an answer, submit at end.
export const CBTExam = ({examId = "round-60", onFinish, onNavigate, onExit, mockMode = false}) => {
  const totalQ = 50;
  // Build 50 questions:
  // - 기출 모드: 해당 회차(round-N)의 복원 문제를 우선 사용, 부족하면 다른 회차에서 같은 과목으로 보충
  // - 모의 모드: 전체 풀에서 섞음
  const questions = React.useMemo(() => {
    const targetRound = Number((examId || '').replace('round-', '')) || null;

    const thisRound = targetRound
      ? QUIZ_BANK.filter(q => q.round === targetRound)
      : [];
    const others = QUIZ_BANK.filter(q => q.round !== targetRound);
    const pool = mockMode ? QUIZ_BANK.slice() : [...thisRound, ...others];

    // Shuffle in mock mode
    const rng = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const s1pool = (mockMode ? rng(pool.filter(q => q.subject === '1과목')) : pool.filter(q => q.subject === '1과목'));
    const s2pool = (mockMode ? rng(pool.filter(q => q.subject === '2과목')) : pool.filter(q => q.subject === '2과목'));

    const out = [];
    for (let i = 0; i < 10; i++) {
      const src = s1pool[i % Math.max(1, s1pool.length)] || QUIZ_BANK[0];
      out.push({...src, _seq: i + 1, number: i + 1, subject: '1과목'});
    }
    for (let i = 0; i < 40; i++) {
      const src = s2pool[i % Math.max(1, s2pool.length)] || QUIZ_BANK[0];
      out.push({...src, _seq: 11 + i, number: 11 + i, subject: '2과목'});
    }
    return out;
  }, [examId, mockMode]);

  const [idx, setIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState(() => Array(totalQ).fill(null));
  const [flags, setFlags] = React.useState(() => new Set());
  const [remaining, setRemaining] = React.useState(90*60); // 90 min — 기출·모의 모두
  const [submitConfirm, setSubmitConfirm] = React.useState(false);
  // 채점 후 같은 화면을 review mode 로 재사용:
  //   - 옵션은 정답/오답 색칠 + 해설 카드 inline 노출
  //   - 답안 변경 X, 시간/제출 버튼 X
  //   - 결과 요약은 팝업으로 띄우고, 닫으면 review 만 남음
  const [reviewMode, setReviewMode] = React.useState(false);
  const [resultOpen, setResultOpen] = React.useState(false);

  React.useEffect(() => {
    if (reviewMode) return; // review 중엔 타이머 멈춤
    // 기출·모의 둘 다 90분 카운트다운 표시 (학습용)
    const t = setInterval(() => setRemaining(r => Math.max(0, r-1)), 1000);
    return () => clearInterval(t);
  }, [reviewMode]);

  // ERD 도식 모듈 미리 받기 — 90분 시험 도중 새 배포가 나가면 옛 청크가 사라져
  // 뒤쪽 ERD 문항이 "다이어그램을 불러오지 못했어요"로 깨진다 (R52 1-9, R58 1-8 제보).
  // 시험을 시작할 때 브라우저가 한가한 틈에 한 번 받아 두면 배포와 무관하게 유지된다.
  React.useEffect(() => {
    if (!questions.some(q => [...(q.references || []), ...((q.optionReferences || []).flat().filter(Boolean) as any[])].some((r: any) => r?.type === 'erd'))) return;
    const w = window as any;
    // mermaid 본체만 받으면 erDiagram 모듈(별도 청크)은 첫 ERD 를 그릴 때 받는다. 그 사이 배포가 나가면
    // 그 청크가 404 가 된다 (제보: "Failed to fetch dynamically imported module …/erDiagram-….js").
    // parse 를 한 번 돌려 erDiagram 모듈까지 미리 받아 둔다.
    const run = () => { loadMermaid().then(({ default: m }) => m.parse('erDiagram\n  A ||--o{ B : r')).catch(() => {}); };
    const id = w.requestIdleCallback ? w.requestIdleCallback(run, { timeout: 3000 }) : setTimeout(run, 1500);
    return () => { if (w.cancelIdleCallback && w.requestIdleCallback) w.cancelIdleCallback(id); else clearTimeout(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // GA 이벤트: 시험 시작
  React.useEffect(() => {
    trackEvent('exam_start', {
      mode: mockMode ? 'mock' : 'cbt',
      exam_id: examId,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 키보드 단축키 — 숫자 1~4 답 선택, 화살표 이동, F/B 체크 토글
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (submitConfirm || resultOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      // review 중엔 답 변경 / 체크 토글 비활성. 이전/다음만 동작.
      if (e.key >= '1' && e.key <= '4' && !reviewMode) {
        e.preventDefault();
        setAnswers(a => { const n = [...a]; n[idx] = Number(e.key) - 1; return n; });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIdx(i => Math.min(totalQ - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIdx(i => Math.max(0, i - 1));
      } else if ((e.key === 'f' || e.key === 'F') && !reviewMode) {
        e.preventDefault();
        setFlags(s => { const n = new Set(s); n.has(idx) ? n.delete(idx) : n.add(idx); return n; });
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [idx, submitConfirm, resultOpen, reviewMode, totalQ]);

  const q = questions[idx];
  const answered = answers.filter(a=>a!=null).length;
  // App-level 나가기 인터셉트에서 읽는 전역 — mount/answered 변화 시 업데이트, unmount 시 초기화
  React.useEffect(() => {
    (window as any).__sqlo_cbt_answered = answered;
    return () => { (window as any).__sqlo_cbt_answered = 0; };
  }, [answered]);
  const toggleFlag = (i) => {
    setFlags(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  };
  const pick = (opt) => {
    if (reviewMode) return; // review 중엔 답 변경 X
    setAnswers(a => { const n = [...a]; n[idx] = opt; return n; });
  };
  const doSubmit = () => {
    // 진도 기록 — CBT 완료(점수) + 각 문항 답안
    try {
      let correctCount = 0;
      questions.forEach((q, i) => {
        const chosen = answers[i];
        const isCorrect = chosen != null && chosen === q.correctIndex;
        if (isCorrect) correctCount++;
        recordQuizAttempt(`cbt-${examId}-q${i}`, {
          chosen: chosen ?? -1,
          correct: isCorrect,
          round: q.round,
          subject: q.subject,
          number: q.number,
          context: mockMode ? 'mock' : 'exam',
        });
        trackAnswer(q, chosen, isCorrect, mockMode ? 'mock' : 'exam');
      });
      const score = Math.round((correctCount / questions.length) * 100);
      if (!mockMode && examId) {
        recordExamComplete(examId, score, questions.length);
      }
      // GA 이벤트: 시험 완료 (점수·정답수 포함)
      trackEvent('exam_finish', {
        mode: mockMode ? 'mock' : 'cbt',
        exam_id: examId,
        score,
        correct: correctCount,
        total: questions.length,
        time_used_sec: 90 * 60 - remaining,
      });
    } catch (e) { console.warn('[progress] CBT 기록 실패', e); }

    // 화면 전환 없이 같은 컴포넌트에서 review mode 로 전환 + 결과 팝업.
    setSubmitConfirm(false);
    setReviewMode(true);
    setResultOpen(true);
    setIdx(0);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── 채점 결과 (review mode 일 때만 의미 있음) ──
  const grading = React.useMemo(() => {
    if (!reviewMode) return null;
    const s1Total = 10, s2Total = 40;
    let s1Correct = 0, s2Correct = 0;
    questions.forEach((q, i) => {
      const isCorrect = answers[i] != null && answers[i] === q.correctIndex;
      if (i < s1Total && isCorrect) s1Correct++;
      else if (i >= s1Total && isCorrect) s2Correct++;
    });
    const totalCorrect = s1Correct + s2Correct;
    // 50문항 × 2점 = 100점 만점
    const score = (s1Correct + s2Correct) * 2;
    const s1Rate = (s1Correct / s1Total) * 100;
    const s2Rate = (s2Correct / s2Total) * 100;
    const pass = score >= 60 && s1Rate >= 40 && s2Rate >= 40;
    const fail40 = s1Rate < 40 || s2Rate < 40;
    return { s1Correct, s2Correct, totalCorrect, score, s1Rate, s2Rate, pass, fail40 };
  }, [reviewMode, questions, answers]);

  const mins = Math.floor(remaining/60), secs = remaining%60;
  const timeStr = `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

  return (
    <div style={{background:"var(--bg-page)",minHeight:"calc(100vh - 64px)"}}>
      {/* CBT utility bar — 나가기 + 회차/과목 · 진행 · 제출 을 한 줄로, TopNav 바로 아래 고정 */}
      <div style={{
        background:"var(--bg-card)",borderBottom:"1px solid var(--border-subtle)",
        padding:"10px 20px",display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",
        position:"sticky",top:64,zIndex:20,
      }}>
        {onExit && (
          <button
            onClick={() => {
              // review 중엔 confirm 스킵, 풀이 시작 전에도 스킵
              if (reviewMode || answered === 0) { onExit(); return; }
              if (typeof window === 'undefined' || window.confirm('진행 중인 풀이를 종료하고 나가시겠어요? 답안은 저장되지 않아요.')) {
                onExit();
              }
            }}
            style={{
              background:"var(--bg-muted)",border:"1px solid var(--border-default)",borderRadius:10,
              padding:"6px 11px",fontFamily:"inherit",fontSize:12.5,cursor:"pointer",color:"var(--fg-2)",
              display:"inline-flex",alignItems:"center",gap:6,
            }}
          >
            <Ic.ArrowLeft size={13}/> 나가기
          </button>
        )}
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <Tag tone={mockMode ? "peach" : "blue"}>{mockMode ? "실전 모의고사" : `${EXAM_SETS.find(s=>s.id===examId)?.label || examId} 기출`}</Tag>
          <span style={{fontSize:13,color:"var(--fg-3)"}}>{reviewMode ? "복습 · 해설 보기" : "CBT · 50문항"}</span>
        </div>
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
          {!reviewMode && (
            <>
              <div
                aria-label={`남은 시간 ${mins}분 ${secs}초`}
                title="제한 시간 — 0이 되면 자동 제출돼요"
                style={{
                  display:"inline-flex",alignItems:"center",gap:6,padding:"6px 12px",
                  background: remaining < 300 ? "var(--wrong-bg)" : "var(--point-050)",
                  border:`1px solid ${remaining < 300 ? "var(--wrong-border)" : "var(--point-100)"}`,
                  borderRadius:8,fontFamily:"var(--font-mono)",fontWeight:700,
                  color: remaining < 300 ? "var(--wrong-fg)" : "var(--point-600)",
                  fontSize:15,
                }}>
                <Ic.Clock size={14}/> {timeStr}
              </div>
              <div style={{fontSize:13,color:"var(--fg-3)"}}>진행 <strong style={{color:"var(--fg-1)",fontFamily:"var(--font-mono)"}}>{answered}</strong> / {totalQ}</div>
              <Btn size="sm" variant="primary" onClick={()=>setSubmitConfirm(true)}>제출하기</Btn>
            </>
          )}
          {reviewMode && grading && (
            <>
              <div style={{fontSize:13,color:"var(--fg-3)"}}>
                점수 <strong style={{color: grading.pass ? "var(--point-600)" : "var(--wrong-fg)",fontFamily:"var(--font-mono)"}}>{grading.score}</strong> / 100
              </div>
              <Btn size="sm" variant="outline" onClick={()=>setResultOpen(true)}>결과 다시 보기</Btn>
            </>
          )}
        </div>
      </div>

      <div style={{maxWidth:1280,margin:"0 auto",padding:"24px 28px 60px",display:"grid",gridTemplateColumns:"minmax(0, 1fr) 320px",gap:24}} className="cbt-grid">
        {/* Left — question */}
        <main>
          <div className="question-card" style={{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:16,padding:28,boxShadow:"var(--shadow-sm)"}}>
            {/* QuestionBody 가 태그 + 오류제보 버튼을 한 줄로 렌더 */}
            <QuestionBody q={q} noTags/>
            <ol
              role="radiogroup"
              aria-label={`문항 ${idx+1} 보기`}
              style={{listStyle:"none",padding:0,margin:"18px 0 0",display:"flex",flexDirection:"column",gap:10}}
            >
              {q.options.map((opt, i) => {
                const sel = answers[idx] === i;
                const isCorrect = i === q.correctIndex;
                const isWrongChoice = reviewMode && sel && !isCorrect;
                let bg="var(--bg-card)", br="1px solid var(--border-default)", badgeBg="var(--bg-muted)", badgeFg="var(--fg-3)", optFg="var(--fg-2)";
                if (!reviewMode && sel) {
                  bg="var(--point-100)"; br="2px solid var(--point-600)"; badgeBg="var(--point-600)"; badgeFg="#fff"; optFg="var(--point-600)";
                } else if (reviewMode && isCorrect) {
                  // 정답: 항상 초록 강조 (사용자가 골랐든 안 골랐든)
                  bg="var(--correct-bg)"; br="2px solid var(--point-600)"; badgeBg="var(--point-600)"; badgeFg="#fff"; optFg="var(--correct-fg)";
                } else if (isWrongChoice) {
                  // 사용자가 고른 오답: 빨강 강조
                  bg="var(--wrong-bg)"; br="2px solid var(--wrong-fg)"; badgeBg="var(--wrong-fg)"; badgeFg="#fff"; optFg="var(--wrong-fg)";
                }
                const optRefs = q.optionReferences?.[i];
                const imageOnly = !!optRefs?.length && !String(opt ?? '').trim();
                return (
                  <li key={i}>
                    <div
                      onClick={()=>pick(i)}
                      onKeyDown={(e)=>{ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } }}
                      role="radio"
                      tabIndex={0}
                      aria-checked={sel}
                      aria-label={`${i+1}번 선택. ${typeof opt === 'string' && opt.trim() ? opt : (optRefs || []).map((r: any) => r?.alt || '').join(' ')}`}
                      style={{
                        width:"100%",textAlign:"left",display:"flex",flexDirection:"column",gap:10,padding:"14px 16px",
                        background:bg,border:br,borderRadius:12,
                        cursor:"pointer",fontFamily:"inherit",
                      }}>
                      <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                        <span aria-hidden="true" style={{
                          width:32,height:32,borderRadius:999,background:badgeBg,color:badgeFg,flexShrink:0,
                          fontSize:16,fontWeight:700,fontFamily:"var(--font-mono)",
                          display:"inline-flex",alignItems:"center",justifyContent:"center",marginTop:1,
                        }}>{i+1}</span>
                        {/* 보기가 그림뿐인 문항(글 없이 optionReferences 만)은 번호 옆에 그림을 바로 둔다 */}
                        {imageOnly
                          ? <div style={{flex:1,minWidth:0}}><OptionReferences refs={optRefs}/></div>
                          : <span style={{fontSize:14.5,color:optFg,fontWeight: sel ? 600 : 400,lineHeight:1.65,flex:1,whiteSpace:"pre-line"}}>{renderInlineMd(opt)}</span>}
                      </div>
                      {optRefs && !imageOnly && <OptionReferences refs={optRefs}/>}
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Review 전용 — 정답·해설 카드 (옵션 바로 아래) */}
            {reviewMode && (
              <div style={{marginTop:18,padding:"14px 16px",background:"var(--point-050)",borderLeft:"3px solid var(--point-500)",borderRadius:8}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                  <span style={{
                    width:24,height:24,borderRadius:999,
                    background: answers[idx] === q.correctIndex ? "var(--point-600)" : "var(--wrong-fg)",
                    color:"#fff",display:"inline-flex",alignItems:"center",justifyContent:"center",
                  }}>{answers[idx] === q.correctIndex ? <Ic.Check size={14}/> : <Ic.X size={14}/>}</span>
                  <span style={{fontSize:13,fontWeight:700,color: answers[idx] === q.correctIndex ? "var(--point-600)" : "var(--wrong-fg)"}}>
                    {answers[idx] === q.correctIndex ? "정답" : (answers[idx] == null ? `미응답 — 정답 ${q.correctIndex + 1}번` : `오답 — 내 답 ${answers[idx] + 1}번 / 정답 ${q.correctIndex + 1}번`)}
                  </span>
                </div>
                <div style={{fontSize:13.5,color:"var(--fg-2)",lineHeight:1.7}}>
                  <strong style={{color:"var(--point-600)",marginRight:6}}>해설</strong>
                  {q.explanation || "이 문제는 아직 해설이 없어요. 오류 제보로 알려 주시면 먼저 채워 둘게요."}
                </div>
              </div>
            )}

            {/* 광고 — 복습(채점 후) 화면에서는 해설 바로 아래에 둔다(사용자 지시 11-17: 해설을 읽는 자리라 실제로 보임).
                문항을 넘겨도 다시 불러오지 않도록 key 를 주지 않고, 아래 이전·다음 버튼과는 간격을 둔다 */}
            {reviewMode && (
              <div style={{margin:"24px 0 24px"}}>
                <AdSlot slot="1114532773" format="auto" />
              </div>
            )}
          </div>

          {/* Question number strip — 문제 박스 아래에 (체크 좌 / 진도 중 / 이전·다음 우) */}
          <div style={{display:"flex",gap:6,marginTop:16,flexWrap:"wrap"}}>
            {!reviewMode && (
              <Btn size="sm" variant={flags.has(idx)?"soft":"ghost"} icon={<Ic.Bookmark size={14}/>} onClick={()=>toggleFlag(idx)}>
                {flags.has(idx) ? "체크됨" : "체크"}
              </Btn>
            )}
            <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:"var(--fg-3)",fontFamily:"var(--font-mono)"}}>
              문항 {idx+1} / {totalQ}
            </div>
            <Btn size="sm" variant="ghost" icon={<Ic.ArrowLeft size={14}/>} onClick={()=>setIdx(Math.max(0, idx-1))} disabled={idx===0}>이전</Btn>
            <Btn size="sm" variant="primary" iconRight={<Ic.ArrowRight size={14}/>} onClick={()=>setIdx(Math.min(totalQ-1, idx+1))} disabled={idx===totalQ-1}>다음</Btn>
          </div>

          {/* 광고 — 사용자 지시(11-15)로 문제 푸는 중·복습 모두(기출 CBT·모의고사). 이전·다음 버튼과 붙어 있으면
              잘못 누르기 쉬워(애드센스 정책) 간격을 넉넉히 둔다 */}
          {!reviewMode && (
            <div style={{marginTop:40}}>
              <AdSlot slot="1114532773" format="auto" />
            </div>
          )}
        </main>

        {/* Right — sticky OMR */}
        <aside className="cbt-omr">
          <div style={{position:"sticky",top:132,background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:14,boxShadow:"var(--shadow-sm)",overflow:"hidden"}}>
            <div style={{padding:"14px 16px",borderBottom:"1px solid var(--border-subtle)",background:"var(--bg-muted)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{fontSize:13,fontWeight:700,color:"var(--fg-1)"}}>{reviewMode ? "채점표 · OMR" : "답안지 · OMR"}</div>
                <div style={{fontSize:11,color:"var(--fg-3)",fontFamily:"var(--font-mono)"}}>
                  {reviewMode && grading ? `${grading.totalCorrect}/${totalQ}` : `${answered}/${totalQ}`}
                </div>
              </div>
              <div style={{display:"flex",gap:12,marginTop:8,fontSize:11,color:"var(--fg-3)"}}>
                {reviewMode ? (
                  <>
                    <span style={{display:"inline-flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:3,background:"var(--correct-bg)",border:"1px solid var(--point-600)"}}/> 정답</span>
                    <span style={{display:"inline-flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:3,background:"var(--wrong-bg)",border:"1px solid var(--wrong-fg)"}}/> 오답</span>
                  </>
                ) : (
                  <>
                    <span style={{display:"inline-flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:3,background:"var(--point-600)"}}/> 선택</span>
                    <span style={{display:"inline-flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:3,background:"var(--wrong-bg)",border:"1px solid var(--wrong-border)"}}/> 체크</span>
                    <span style={{display:"inline-flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:3,background:"var(--bg-muted)",border:"1px solid var(--border-default)"}}/> 미응답</span>
                  </>
                )}
              </div>
            </div>
            <div style={{padding:"14px 16px",maxHeight:"calc(100vh - 260px)",overflowY:"auto"}}>
              {/* 1과목 */}
              <div style={{fontSize:11,fontWeight:700,color:"var(--point-600)",letterSpacing:"0.04em",marginBottom:8}}>1과목 · 데이터 모델링</div>
              <OMRGrid start={0} end={10} answers={answers} flags={flags} current={idx} onJump={setIdx} reviewMode={reviewMode} questions={questions}/>
              <div style={{fontSize:11,fontWeight:700,color:"var(--point-600)",letterSpacing:"0.04em",margin:"16px 0 8px"}}>2과목 · SQL 기본 및 활용</div>
              <OMRGrid start={10} end={50} answers={answers} flags={flags} current={idx} onJump={setIdx} reviewMode={reviewMode} questions={questions}/>
            </div>
            {!reviewMode && (
              <div style={{padding:"12px 16px",borderTop:"1px solid var(--border-subtle)",background:"var(--bg-muted)"}}>
                <Btn size="sm" variant="primary" style={{width:"100%"}} onClick={()=>setSubmitConfirm(true)}>
                  <Ic.Send size={12}/> 답안 제출
                </Btn>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Submit modal */}
      {submitConfirm && (
        <div style={{position:"fixed",inset:0,background:"rgba(17,24,39,0.32)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}
             onClick={()=>setSubmitConfirm(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"var(--bg-card)",borderRadius:16,padding:28,maxWidth:440,width:"100%",boxShadow:"var(--shadow-lg)"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
              <Mascot size={44} variant="surprise"/>
              <div>
                <div style={{fontSize:17,fontWeight:700,color:"var(--fg-1)"}}>답안을 제출할까요?</div>
                <div style={{fontSize:13,color:"var(--fg-3)",marginTop:2}}>미응답 {totalQ-answered}문항 · 제출 후 수정할 수 없어요.</div>
              </div>
            </div>
            <div style={{padding:"12px 14px",background:"var(--bg-muted)",borderRadius:10,fontSize:12.5,color:"var(--fg-2)",lineHeight:1.6}}>
              응답 {answered}문항 · 체크 {flags.size}문항{mockMode && ` · 사용 시간 ${Math.floor((90*60-remaining)/60)}분`}
            </div>
            <div style={{display:"flex",gap:10,marginTop:20,justifyContent:"flex-end"}}>
              <Btn variant="ghost" onClick={()=>setSubmitConfirm(false)}>계속 풀기</Btn>
              <Btn onClick={doSubmit}>제출하기</Btn>
            </div>
          </div>
        </div>
      )}

      {/* Result popup — 채점 직후 + 'review 중 결과 다시보기' 버튼에서 호출 */}
      {resultOpen && grading && (
        <div style={{position:"fixed",inset:0,background:"rgba(17,24,39,0.4)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:20,overflow:"auto"}}
             onClick={()=>setResultOpen(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"var(--bg-card)",borderRadius:18,padding:0,maxWidth:480,width:"100%",boxShadow:"var(--shadow-lg)",overflow:"hidden"}}>
            <div style={{
              padding:"28px 28px 20px",
              background: grading.pass
                ? "linear-gradient(180deg, var(--point-050) 0%, var(--bg-card) 100%)"
                : "linear-gradient(180deg, var(--wrong-bg) 0%, var(--bg-card) 100%)",
              borderBottom:`1px solid ${grading.pass ? "var(--point-100)" : "var(--wrong-border)"}`,
              display:"flex",gap:16,alignItems:"center",
            }}>
              <Mascot size={64} variant={grading.pass ? "smile" : "sad"}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:11,fontWeight:700,color:grading.pass?"var(--point-600)":"var(--wrong-fg)",letterSpacing:"0.04em"}}>
                  {mockMode ? "실전 모의고사" : `${EXAM_SETS.find(s=>s.id===examId)?.label || examId} 기출`} · 채점 완료
                </div>
                <div style={{fontSize:20,fontWeight:800,color:"var(--fg-1)",marginTop:4,letterSpacing:"-0.01em"}}>
                  {grading.pass ? "합격 기준 통과" : grading.fail40 ? "과락 발생" : "한 걸음 남았어요"}
                </div>
                <div style={{fontSize:12.5,color:"var(--fg-3)",marginTop:4,lineHeight:1.55}}>
                  {grading.pass
                    ? "60점 이상, 과목별 40% 이상을 모두 넘었어요. 틀린 문제의 해설로 약점을 확인해 보세요."
                    : grading.fail40
                    ? "총점이 60점을 넘어도 한 과목이라도 40% 미만이면 과락이에요. 약한 과목을 다시 공부해 보세요."
                    : "60점까지 조금만 더 올리면 합격이에요. 해설을 보며 약점을 좁혀 보세요."}
                </div>
              </div>
            </div>

            <div style={{padding:"20px 28px",display:"grid",gridTemplateColumns:"1fr auto",gap:16,alignItems:"center",borderBottom:"1px solid var(--border-subtle)"}}>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}>
                  <span style={{color:"var(--fg-3)"}}>1과목 · 데이터 모델링</span>
                  <span style={{fontFamily:"var(--font-mono)",fontWeight:700,color:grading.s1Rate < 40 ? "var(--wrong-fg)" : "var(--fg-1)"}}>
                    {grading.s1Correct}/10 ({grading.s1Rate.toFixed(0)}%) {grading.s1Rate < 40 && <span style={{color:"var(--wrong-fg)"}}>· 과락</span>}
                  </span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:13}}>
                  <span style={{color:"var(--fg-3)"}}>2과목 · SQL 기본·활용</span>
                  <span style={{fontFamily:"var(--font-mono)",fontWeight:700,color:grading.s2Rate < 40 ? "var(--wrong-fg)" : "var(--fg-1)"}}>
                    {grading.s2Correct}/40 ({grading.s2Rate.toFixed(0)}%) {grading.s2Rate < 40 && <span style={{color:"var(--wrong-fg)"}}>· 과락</span>}
                  </span>
                </div>
              </div>
              <div style={{textAlign:"center",padding:"10px 18px",background:"var(--bg-muted)",borderRadius:12}}>
                <div style={{fontSize:11,color:"var(--fg-3)",fontWeight:600}}>총점</div>
                <div style={{fontSize:36,fontWeight:800,color:grading.pass?"var(--point-600)":"var(--wrong-fg)",fontFamily:"var(--font-mono)",lineHeight:1,letterSpacing:"-0.04em",margin:"4px 0"}}>{grading.score}</div>
                <div style={{fontSize:11,color:"var(--fg-3)"}}>/ 100</div>
              </div>
            </div>

            <div style={{padding:"16px 28px 22px",display:"flex",gap:8,flexWrap:"wrap",justifyContent:"flex-end"}}>
              <Btn variant="ghost" onClick={()=>onNavigate("home")}>홈으로</Btn>
              <Btn onClick={()=>setResultOpen(false)} iconRight={<Ic.ArrowRight/>}>해설 보기</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const OMRGrid = ({start, end, answers, flags, current, onJump, reviewMode = false, questions = null}) => (
  <div role="grid" style={{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:4}}>
    {Array.from({length: end-start}).map((_, i) => {
      const qi = start + i;
      const a = answers[qi];
      const flagged = flags.has(qi);
      const isCurrent = qi === current;
      const isCorrect = reviewMode && questions && a != null && a === questions[qi]?.correctIndex;
      const isWrong = reviewMode && !isCorrect; // unanswered 도 오답으로 처리
      const status = reviewMode
        ? (isCorrect ? '정답' : (a == null ? '미응답' : `오답 — 정답 ${(questions[qi]?.correctIndex ?? -1) + 1}번`))
        : (a != null ? `${a + 1}번 응답` : flagged ? '체크 · 미응답' : '미응답');

      let bg = "var(--bg-card)";
      let border = "1px solid var(--border-default)";
      if (reviewMode) {
        if (isCorrect) { bg = "var(--correct-bg)"; border = "1px solid var(--point-600)"; }
        else { bg = "var(--wrong-bg)"; border = "1px solid var(--wrong-fg)"; }
      } else if (flagged) {
        bg = "var(--wrong-bg)";
        border = "1px solid var(--wrong-border)";
      }
      if (isCurrent) border = "2px solid var(--point-600)";

      return (
        <button
          key={qi}
          onClick={()=>onJump(qi)}
          aria-label={`문항 ${qi+1}, ${status}${isCurrent ? ', 현재' : ''}`}
          aria-current={isCurrent ? 'true' : undefined}
          style={{
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            padding:"6px 0",background: bg,
            border, borderRadius:6,cursor:"pointer",fontFamily:"inherit",
            position:"relative",
          }}>
          <span style={{fontSize:10,color:"var(--fg-3)",fontFamily:"var(--font-mono)"}}>{qi+1}</span>
          {reviewMode ? (
            <span style={{
              fontSize:12,fontWeight:700,
              color: isCorrect ? "var(--point-600)" : "var(--wrong-fg)",
              display:"inline-flex",alignItems:"center",
            }}>{isCorrect ? '✓' : '✕'}</span>
          ) : (
            <span style={{
              fontSize:12,fontWeight:700,fontFamily:"var(--font-mono)",
              color: a!=null ? "var(--point-600)" : "var(--fg-4)",
            }}>{a!=null ? a+1 : "·"}</span>
          )}
        </button>
      );
    })}
  </div>
);

// CBT Result — scorecard
export const CBTResult = ({result, onNavigate}) => {
  const {questions, answers, examId, mockMode, timeUsed} = result;
  // Compute scores
  const s1Total = 10, s2Total = 40;
  let s1Correct = 0, s2Correct = 0;
  const perQ = questions.map((q, i) => {
    const correct = answers[i] === q.correctIndex;
    if (i < 10 && correct) s1Correct++;
    else if (i >= 10 && correct) s2Correct++;
    return {q, selected: answers[i], correct, idx: i};
  });
  const totalCorrect = s1Correct + s2Correct;
  const score = (s1Correct * 2) + (s2Correct * 2); // 2점씩 50문항 = 100점
  const s1Rate = s1Correct / s1Total * 100;
  const s2Rate = s2Correct / s2Total * 100;
  const pass = score >= 60 && s1Rate >= 40 && s2Rate >= 40;
  const fail40 = s1Rate < 40 || s2Rate < 40;

  return (
    <div style={{maxWidth:960,margin:"0 auto",padding:"32px 28px 80px"}}>
      {/* Result summary banner */}
      <div style={{
        background: pass ? "linear-gradient(180deg, var(--point-050) 0%, var(--bg-page) 100%)" : "linear-gradient(180deg, var(--wrong-bg) 0%, var(--bg-page) 100%)",
        border: `1px solid ${pass ? "var(--point-100)" : "var(--wrong-border)"}`,
        borderRadius:20,padding:"36px 36px",
        display:"flex",gap:24,alignItems:"center",flexWrap:"wrap",
      }}>
        <Mascot size={128} variant={pass ? "smile" : "sad"}/>
        <div style={{flex:"1 1 320px"}}>
          <div style={{fontSize:12,fontWeight:700,color: pass ? "var(--point-600)" : "var(--wrong-fg)",letterSpacing:"0.04em"}}>
            {mockMode ? "실전 모의고사" : `${EXAM_SETS.find(s=>s.id===examId)?.label || examId} 기출`} · 결과
          </div>
          <h1 style={{fontSize:36,fontWeight:800,color:"var(--fg-1)",margin:"6px 0 6px",letterSpacing:"-0.02em"}}>
            {pass ? "축하해요, 합격 기준 통과!" : fail40 ? "아쉬워요, 과락 발생" : "한 걸음 남았어요"}
          </h1>
          <div style={{fontSize:15,color:"var(--fg-2)",lineHeight:1.6,maxWidth:480}}>
            {pass
              ? "60점 이상 · 과목별 40% 이상을 달성했어요. 오답 해설로 약점을 다지고 다음 회차에 도전해요."
              : fail40
              ? "합격 기준(60점)에는 도달했더라도 과목별 40% 미만이 있으면 과락으로 불합격이에요. 취약 과목을 다시 학습해 보세요."
              : "조금만 더. 전체 점수를 60점까지 끌어올리면 합격이에요. 해설을 다시 보면서 약점을 좁혀가요."}
          </div>
        </div>
        <div style={{flex:"0 0 auto",textAlign:"center",padding:"14px 24px",background:"var(--bg-card)",borderRadius:14,border:"1px solid var(--border-subtle)"}}>
          <div style={{fontSize:12,color:"var(--fg-3)",fontWeight:600}}>총점</div>
          <div style={{fontSize:56,fontWeight:800,color:pass?"var(--point-600)":"var(--wrong-fg)",fontFamily:"var(--font-mono)",lineHeight:1,letterSpacing:"-0.04em",margin:"6px 0"}}>{score}</div>
          <div style={{fontSize:12,color:"var(--fg-3)"}}>/ 100점</div>
        </div>
      </div>

      {/* Breakdown */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:14,marginTop:24}}>
        <ScoreCard label="1과목 · 데이터 모델링" correct={s1Correct} total={s1Total} rate={s1Rate} fail={s1Rate < 40}/>
        <ScoreCard label="2과목 · SQL 기본 및 활용" correct={s2Correct} total={s2Total} rate={s2Rate} fail={s2Rate < 40}/>
        <ScoreCard label="전체 정답" correct={totalCorrect} total={50} rate={totalCorrect/50*100}/>
        {mockMode && (
          <div style={{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,padding:"18px 20px"}}>
            <div style={{fontSize:12,color:"var(--fg-3)",fontWeight:600,marginBottom:6}}>사용 시간</div>
            <div style={{fontSize:28,fontWeight:700,color:"var(--fg-1)",fontFamily:"var(--font-mono)",letterSpacing:"-0.02em"}}>
              {Math.floor(timeUsed/60)}<span style={{fontSize:14,color:"var(--fg-3)",fontWeight:500}}>분</span> {timeUsed%60}<span style={{fontSize:14,color:"var(--fg-3)",fontWeight:500}}>초</span>
            </div>
            <div style={{fontSize:12,color:"var(--fg-3)",marginTop:2}}>제한 90분 / 평균 1.8분 per 문항</div>
          </div>
        )}
      </div>

      {/* 광고 — 사용자 지시(11-15)로 목록·결과 화면에도 홈 디스플레이 광고 단위 */}
      <div style={{marginTop:32}}><AdSlot slot="1114532773" format="auto"/></div>

      {/* Detailed question list with explanations */}
      <section style={{marginTop:28}}>
        <h2 style={{fontSize:20,fontWeight:700,color:"var(--fg-1)",margin:"0 0 14px"}}>문항별 결과 · 해설</h2>
        <div style={{background:"var(--bg-card)",border:"1px solid var(--border-subtle)",borderRadius:12,overflow:"hidden"}}>
          {perQ.map((r, i) => <ResultRow key={i} row={r}/>)}
        </div>
      </section>

      <div style={{display:"flex",gap:10,marginTop:28,justifyContent:"center",flexWrap:"wrap"}}>
        <Btn variant="outline" icon={<Ic.Refresh/>} onClick={()=>onNavigate("cbt", examId)}>다시 풀기</Btn>
        <Btn variant="ghost" onClick={()=>onNavigate("exams")}>다른 회차</Btn>
        <Btn onClick={()=>onNavigate("home")}>홈으로</Btn>
      </div>
    </div>
  );
};

export const ScoreCard = ({label, correct, total, rate, fail}) => (
  <div style={{background:"var(--bg-card)",border:`1px solid ${fail ? "var(--wrong-border)" : "var(--border-subtle)"}`,borderRadius:12,padding:"18px 20px"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
      <div style={{fontSize:12,color:"var(--fg-3)",fontWeight:600}}>{label}</div>
      {fail && <Tag tone="peach" size="sm">과락</Tag>}
    </div>
    <div style={{display:"flex",alignItems:"baseline",gap:6}}>
      <div style={{fontSize:28,fontWeight:700,color:fail?"var(--wrong-fg)":"var(--fg-1)",fontFamily:"var(--font-mono)",letterSpacing:"-0.02em"}}>{correct}</div>
      <div style={{fontSize:14,color:"var(--fg-3)",fontFamily:"var(--font-mono)"}}>/ {total}</div>
      <div style={{marginLeft:"auto",fontSize:14,fontWeight:700,color:fail?"var(--wrong-fg)":"var(--point-600)",fontFamily:"var(--font-mono)"}}>{rate.toFixed(0)}%</div>
    </div>
    <div style={{marginTop:10}}><Progress value={correct} total={total} color={fail?"var(--wrong-fg)":"var(--point-600)"}/></div>
  </div>
);

export const ResultRow = ({row}) => {
  const [open, setOpen] = React.useState(false);
  const {q, selected, correct, idx} = row;
  return (
    <div style={{borderBottom:"1px solid var(--bg-muted)"}}>
      <button onClick={()=>setOpen(!open)} style={{
        width:"100%",display:"flex",alignItems:"center",gap:14,padding:"14px 18px",
        background:"transparent",border:0,cursor:"pointer",fontFamily:"inherit",textAlign:"left",
      }}>
        <div style={{
          width:32,height:32,borderRadius:999,flexShrink:0,
          background: correct ? "var(--correct-bg)" : "var(--wrong-bg)",
          color: correct ? "var(--correct-fg)" : "var(--wrong-fg)",
          display:"flex",alignItems:"center",justifyContent:"center",
        }}>{correct ? <Ic.Check size={16}/> : <Ic.X size={16}/>}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:14,color:"var(--fg-1)",fontWeight:600,textOverflow:"ellipsis",overflow:"hidden",whiteSpace:"nowrap"}}>
            {idx+1}번 · {q.title}
          </div>
          <div style={{fontSize:11.5,color:"var(--fg-3)",marginTop:2,display:"flex",gap:8}}>
            <span>{q.subject} · {q.concept}</span>
            {selected != null && <span>· 내 답 {selected+1}번 / 정답 {q.correctIndex+1}번</span>}
            {selected == null && <span style={{color:"var(--wrong-fg)"}}>· 미응답</span>}
          </div>
        </div>
        <span style={{color:"var(--fg-3)",transform:open?"rotate(180deg)":"none",transition:"transform 200ms"}}><Ic.ChevronDown/></span>
      </button>
      {open && (
        <div style={{padding:"0 18px 18px 64px"}}>
          {q.query && <CodeBlock style={{fontSize:12,padding:"10px 12px"}}>{q.query}</CodeBlock>}
          <div style={{marginTop:10,padding:"12px 14px",background:"var(--point-050)",borderLeft:"3px solid var(--point-500)",borderRadius:6,fontSize:13,color:"var(--fg-2)",lineHeight:1.7}}>
            <strong style={{color:"var(--point-600)"}}>해설</strong> — {q.explanation}
          </div>
        </div>
      )}
    </div>
  );
};

