"""ADsP 이론 빌드: theory0~3 → scripts/authored/adsp/theory.json + figures/*.svg

- 회차 문항을 주제(topics.py)로 분류해 섹션마다 출제 빈도(freq)와 연결 문항(pastQuestions)을 단다.
- 0장(공부법)의 숫자와 그림은 같은 통계로 만든다.
- code.run 이 있는 블록은 Rscript 로 실행해 실제 출력을 code.output 에 넣는다(출력 위조 방지).
- 도식은 figures/<id>.svg 로 쓰고, theory.json 의 figures 에 제목·캡션·파일을 적는다.
"""
import collections, json, os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from theory0 import make as make0
from theory1 import C as C1
from theory2 import C as C2
from theory3 import C as C3
from theorylib import LAYERS
import topics, figures0, figures12, figures3

HERE = os.path.dirname(os.path.abspath(__file__))
AUTH = os.path.join(HERE, '..', '..', 'authored', 'adsp')
FIGDIR = os.path.join(AUTH, 'figures')

SECTION_FIGS = {
    'a11.s1': ['dtype-spectrum'], 'a11.s2': ['dikw'], 'a11.s3': ['seci'], 'a11.s5': ['dw-flow'], 'a11.s6': ['units'],
    'a12.s2': ['four-changes'], 'a12.s4': ['risk-control'], 'a12.s5': ['paradigm'], 'a13.s1': ['skills'],
    'a21.s1': ['ptype-2x2'], 'a21.s3': ['method-models'], 'a21.s4': ['crisp'], 'a21.s5': ['bdm-5'],
    'a21.s6': ['diverge-converge', 'topdown-steps'],
    'a22.s2': ['priority-quad'], 'a22.s3': ['ready-mature'], 'a22.s4': ['org-structures'], 'a22.s5': ['governance'],
    'a33.s4': ['boxplot-fences'],
    'a34.s1': ['sampling', 'scales'], 'a34.s2': ['skew'], 'a34.s3': ['errors'], 'a34.s4': ['test-choose'],
    'a34.s5': ['corr-shapes'], 'a34.s6': ['residuals'], 'a34.s7': ['ridge-lasso'], 'a34.s8': ['ts-decomp', 'acf-pacf'],
    'a34.s9': ['scree'],
    'a35.s1': ['kfold'], 'a35.s2': ['tree-gini', 'logistic'], 'a35.s3': ['bag-boost'], 'a35.s4': ['confusion', 'roc'],
    'a35.s5': ['distance', 'dendrogram', 'kmeans', 'dbscan'], 'a35.s6': ['assoc-venn'],
}
SIX = {'prob', 'reg', 'cm', 'assoc', 'tree', 'dist'}


# 출제 경향을 세는 회차. 45~47회(2025년) 작성이 끝나면 7회분으로 넓히고 0장 문구·★ 기준을 함께 고친다.
TREND = tuple(range(45, 52))   # 2025~2026년 45~51회
NR = len(TREND)

R_WIDTH = 44  # 휴대폰 코드 상자 한 줄에 들어가는 글자 수 — R 이 이 폭으로 줄을 접어 출력

def run_r(code, echo=False):
    code = f'options(width = {R_WIDTH})\n' + code
    if echo:  # 콘솔처럼 명령과 결과를 번갈아 보여 줌
        out = subprocess.run(['R', '--vanilla', '--quiet', '--no-save'], input=code + '\n', capture_output=True, text=True,
                             env={**os.environ, 'LANG': 'C.UTF-8'}, timeout=120)
        if out.returncode != 0:
            raise SystemExit('R 실행 실패:\n' + code + '\n' + out.stderr)
        lines = [l for l in out.stdout.rstrip('\n').split('\n')]
        while lines and lines[-1].strip() in ('>', ''): lines.pop()
        if lines and lines[0].startswith('> options(width'): lines.pop(0)
        return '\n'.join(lines)
    with tempfile.NamedTemporaryFile('w', suffix='.R', delete=False) as f:
        f.write(code + '\n'); path = f.name
    try:
        out = subprocess.run(['Rscript', '--vanilla', path], capture_output=True, text=True,
                             env={**os.environ, 'LANG': 'C.UTF-8'}, timeout=120)
    finally:
        os.unlink(path)
    if out.returncode != 0:
        raise SystemExit('R 실행 실패:\n' + code + '\n' + out.stderr)
    return out.stdout.rstrip('\n')

def stars(cnt, rounds):
    if cnt == 0: return 0
    if rounds >= NR - 1 or cnt >= 10: return 3
    if rounds >= 3: return 2
    return 1

def stats():
    rows = topics.load(AUTH)
    meta = {t[0]: t for t in topics.TOPICS}
    by_topic = collections.defaultdict(list); by_sec = collections.defaultdict(list)
    qt = {1: collections.Counter(), 2: collections.Counter(), 3: collections.Counter()}
    six = collections.Counter()
    linked = collections.defaultdict(list)
    for rnd, q in rows:
        tid = topics.classify(q, rnd); assert tid, (rnd, q['number'])
        qid = f"r{rnd}-{q['number']}"
        linked[meta[tid][2]].append(qid)
        if rnd not in TREND: continue   # 출제 경향(빈도·★·그래프)은 TREND 회차로만 센다
        by_topic[tid].append(rnd); by_sec[meta[tid][2]].append((qid, rnd))
        sub = 1 if q['number'] <= 10 else 2 if q['number'] <= 20 else 3
        qt[sub][topics.qtype(q)] += 1
        if tid in SIX: six[rnd] += 1
    def sub_of(tid):
        return int(meta[tid][2][1])  # a11 → 1, a2x → 2, a3x → 3
    top = sorted(((meta[t][1], len(v), len(set(v)), sub_of(t)) for t, v in by_topic.items()), key=lambda r: (-r[1], -r[2]))
    return {'nr': NR, 'linked': linked, 'n': sum(1 for r, _ in rows if r in TREND), 'ntopics': len(by_topic), 'top': top[:16], 'qtypes': qt, 'by_sec': by_sec,
            'six_min': min(six.values()), 'six_max': max(six.values()), 'six_avg': sum(six.values()) / len(six),
            'topic_rows': [(t, meta[t][1], meta[t][2], len(v), len(set(v))) for t, v in by_topic.items()]}

def main():
    st = stats()
    chapters = [make0(st)] + C1 + C2 + C3
    # 도식
    figs = {}
    for mod in (figures12, figures3):
        for fid, (title, cap, fn) in mod.FIGS.items(): figs[fid] = (title, cap, fn)
    figs['fig-weight'] = ('시험 구조와 과락선', '과목마다 40% 미만이면 총점과 관계없이 불합격', figures0.weight)
    figs['fig-topfreq'] = (f'45~51회 {NR}회분 주제별 출제 수 (상위 16)', f'막대 = 문항 수, 동그라미 = {NR}회 중 출제 회차 수. 진한 막대가 3과목', lambda: figures0.topfreq(st['top'], NR))
    figs['fig-qtypes'] = ('과목별 문항 유형', '3과목은 계산·R 출력 해석이 큰 몫을 차지함', lambda: figures0.qtypes(st['qtypes']))
    figs['fig-plan'] = ('4주 학습 계획', '점수 비중이 큰 3과목 계산부터, 범위가 좁은 1·2과목은 뒤로', figures0.plan)
    os.makedirs(FIGDIR, exist_ok=True)
    used = set()
    for c in chapters:
        for s in c['sections']:
            extra = SECTION_FIGS.get(f"{c['id']}.{s['id']}", [])
            if extra: s['figures'] = s.get('figures', []) + extra
            used.update(s.get('figures', []))
    missing = used - set(figs); assert not missing, missing
    unused = set(figs) - used; assert not unused, unused
    fig_meta = {}
    for fid in sorted(used):
        title, cap, fn = figs[fid]
        svg = fn().svg()
        with open(os.path.join(FIGDIR, f'{fid}.svg'), 'w', encoding='utf-8') as f: f.write(svg + '\n')
        fig_meta[fid] = {'title': title, 'caption': cap, 'file': f'figures/{fid}.svg'}
    # 섹션 빈도·연결 문항, R 실행
    ids = set(); nsec = ncode = 0
    for c in chapters:
        assert c['id'] not in ids; ids.add(c['id'])
        sids = [s['id'] for s in c['sections']]; assert len(sids) == len(set(sids)), c['id']
        cq = []
        for s in c['sections']:
            nsec += 1
            code = s.get('code')
            if code and code.pop('run', False):
                code['output'] = run_r(code['text'], code.get('echo', False)); ncode += 1
            qs = st['by_sec'].get(f"{c['id']}.{s['id']}", [])
            if c['id'] != 'a00':
                s['freq'] = {'count': len(qs), 'rounds': len({r for _, r in qs}), 'stars': stars(len(qs), len({r for _, r in qs}))}
                s['pastQuestions'] = st['linked'].get(f"{c['id']}.{s['id']}", [])
            cq += st['linked'].get(f"{c['id']}.{s['id']}", [])
        c['pastQuestions'] = cq
    # 영문·숫자 뒤 조사 띄어쓰기 정리 (문항과 같은 규칙, 코드·출력은 제외)
    from common import fix_particles
    from eum import to_eum  # 이론은 본문까지 음슴체(~음·~함·~임)
    def _fp(o):
        if isinstance(o, dict):
            return {k: (v if k in ('code', 'id', 'figures', 'pastQuestions') else
                        [to_eum(_fp(x)) for x in v] if k == 'paragraphs' else _fp(v)) for k, v in o.items()}
        if isinstance(o, list): return [_fp(x) for x in o]
        if isinstance(o, str): return fix_particles(o).replace('Qu. 로 ', 'Qu.로 ')
        return o
    chapters = [_fp(c) for c in chapters]
    doc = {'cert': 'ADSP', 'version': 2, 'layers': LAYERS,
           'notes': '출제 기준과 2025~2026년 45~51회(7회분) 문항 분석을 바탕으로 새로 쓴 이론. freq 는 회차 문항을 주제로 분류해 센 값(★3: 7회 중 6회 이상 또는 10문항 이상, ★2: 3회 이상, ★1: 1~2회). code.output 은 build_theory.py 가 R 로 실행한 결과, figures 는 build_theory.py 가 그린 SVG(사이트 디자인 토큰 CSS 변수 사용).',
           'figures': fig_meta, 'chapters': chapters}
    with open(os.path.join(AUTH, 'theory.json'), 'w', encoding='utf-8') as f:
        json.dump(doc, f, ensure_ascii=False, indent=1); f.write('\n')
    # 출제 분석 표 (docs 용)
    with open(os.path.join(AUTH, 'trend-2026.json'), 'w', encoding='utf-8') as f:
        json.dump({'questions': st['n'], 'rounds': list(TREND), 'topics': [{'id': t, 'name': n, 'section': sref, 'count': cnt, 'rounds': r}
                   for t, n, sref, cnt, r in sorted(st['topic_rows'], key=lambda x: (-x[3], -x[4]))],
                   'qtypes': {str(k): dict(v) for k, v in st['qtypes'].items()}}, f, ensure_ascii=False, indent=1); f.write('\n')
    print(f'theory.json: 챕터 {len(chapters)}, 섹션 {nsec}, 도식 {len(fig_meta)}, R 실행 {ncode}')
    for c in chapters:
        s3 = sum(1 for s in c['sections'] if s.get('freq', {}).get('stars') == 3)
        print(f"  {c['chapterTag']} {c['title']}: 섹션 {len(c['sections'])}, 도식 {sum(len(s.get('figures', [])) for s in c['sections'])}, 문항 {len(c['pastQuestions'])}, ★3 섹션 {s3}")

if __name__ == '__main__':
    main()
