"""1·2과목 도식. 각 함수는 Fig 를 돌려준다. FIGS 에 (제목, 캡션, 함수) 로 등록."""
from svglib import Fig, V

FIGS = {}
def fig(fid, title, caption):
    def deco(fn):
        FIGS[fid] = (title, caption, fn)
        return fn
    return deco

# ───────────── 1과목 ─────────────
@fig('dtype-spectrum', '데이터 구조에 따른 분류', '구조 정보가 적을수록 저장·분석 비용이 커진다. 반정형은 "태그·키가 있는 데이터"로 기억하자.')
def _(F=None):
    f = Fig(560, 190, 'dtype-spectrum', 'dtype-spectrum')
    cols = [('정형', 'RDB 테이블\n엑셀 장부', 'strong'), ('반정형', 'JSON · XML\nHTML · 웹 로그', 'point'), ('비정형', '이미지 · 영상\n음성 · 자유 텍스트', 'muted')]
    for i, (a, b, t) in enumerate(cols):
        f.box(20 + i * 180, 40, 160, 96, a, b, t, size=16, subsize=12.5)
    f.arrow(30, 160, 530, 160, color='fg4')
    f.text(30, 176, '구조 정보 많음 · 분석 쉬움', 11.5, 'fg3', 600, 'start')
    f.text(530, 176, '구조 정보 적음 · 처리 비용 큼', 11.5, 'fg3', 600, 'end')
    f.text(280, 20, '"구조"로 나눈 것 — 정성/정량(형태) 분류와 섞지 않는다', 12, 'fg3', 600)
    return f

@fig('dikw', 'DIKW 피라미드', '위로 갈수록 가공·의미 부여가 늘어난다. 시험은 사례를 주고 단계를 묻는다 — "패턴을 일반화해 창의적 아이디어를 낸다"면 지혜.')
def _():
    f = Fig(560, 300, 'dikw', 'dikw')
    layers = [('Wisdom 지혜', '근본 원리로 창의적 판단', 'strong'), ('Knowledge 지식', '정보를 구조화해 예측·규칙', 'soft'),
              ('Information 정보', '데이터를 가공해 관계·의미', 'point'), ('Data 데이터', '가공 전 객관적 사실', 'muted')]
    ex = ['"B 마트는 가격이 늘 싸니\n다른 상품도 B에서 사자"', '"상대적으로 저렴한\nB 마트에서 사야겠다"', '"B 마트 연필이\nA보다 100원 싸다"', '"A 마트 연필 500원,\nB 마트 연필 400원"']
    top, base, cx = 30, 270, 186
    for i, (name, d, tone) in enumerate(layers):
        y1 = top + i * 60; y2 = y1 + 60
        hw1 = 6 + i * 44; hw2 = 6 + (i + 1) * 44
        f.poly([(cx - hw1, y1), (cx + hw1, y1), (cx + hw2, y2), (cx - hw2, y2)], tone)
        f.text(cx, y1 + (30 if i == 0 else 22), name.split()[0], 12 if i == 0 else 13, 'inv' if tone == 'strong' else 'p600' if tone != 'muted' else 'fg1', 800)
        f.text(cx, y1 + (46 if i == 0 else 40), name.split()[1], 11 if i == 0 else 12, 'inv' if tone == 'strong' else 'fg2', 600)
        f.line(cx + (hw1 + hw2) / 2 + 4, y1 + 30, 382, y1 + 30, 'bstr', 1, '3 3')
        f.rect(384, y1 + 6, 170, 50, 'card', rx=8)
        f.text(469, y1 + 31, ex[i], 11, 'fg2')
    f.text(469, 16, '예: 연필 가격', 12, 'fg3', 700)
    f.text(280, 290, '그림 아래에서 위로: 데이터 → 정보 → 지식 → 지혜', 11.5, 'fg3', 600)
    return f

@fig('seci', 'SECI 모델 — 지식 전환 4단계', '암묵지 → 암묵지(공통화) → 형식지(표출화) → 형식지(연결화) → 암묵지(내면화)로 돈다. 표출화와 내면화를 바꿔 낸 보기가 단골.')
def _():
    f = Fig(560, 330, 'seci', 'seci')
    q = [(80, 50, '공통화', 'Socialization', '암묵지 → 암묵지', '함께 일하며 노하우 체득', 'point'),
         (300, 50, '표출화', 'Externalization', '암묵지 → 형식지', '노하우를 매뉴얼로 작성', 'strong'),
         (300, 190, '연결화', 'Combination', '형식지 → 형식지', '매뉴얼을 모아 새 지침서', 'point'),
         (80, 190, '내면화', 'Internalization', '형식지 → 암묵지', '지침서를 익혀 내 것으로', 'soft')]
    for x, y, k, e, a, d, t in q:
        f.rect(x, y, 180, 110, t)
        tc = 'inv' if t == 'strong' else 'p600'
        f.text(x + 90, y + 24, k, 16, tc, 800)
        f.text(x + 90, y + 44, e, 11, 'inv' if t == 'strong' else 'fg3', 600, italic=True)
        f.text(x + 90, y + 68, a, 12.5, 'inv' if t == 'strong' else 'fg1', 700)
        f.text(x + 90, y + 90, d, 11.5, 'inv' if t == 'strong' else 'fg2')
    f.arrow(262, 105, 296, 105, color='p600', sw=2)
    f.arrow(390, 162, 390, 186, color='p600', sw=2)
    f.arrow(298, 245, 264, 245, color='p600', sw=2)
    f.arrow(170, 188, 170, 164, color='p600', sw=2)
    f.text(280, 22, '암묵지 = 머릿속 노하우 · 형식지 = 문서·매뉴얼', 12, 'fg3', 600)
    f.text(280, 318, '두 지식이 상호작용하며 나선형으로 확대된다', 11.5, 'fg3', 600)
    return f

@fig('dw-flow', '운영 시스템에서 분석까지', 'OLTP는 거래를 처리하고, DW는 여러 시스템 데이터를 주제별로 통합한다. DM은 부서용 작은 DW다.')
def _():
    f = Fig(560, 240, 'dw-flow', 'dw-flow')
    for i, s in enumerate(['ERP', 'CRM', 'SCM']):
        f.box(14, 30 + i * 62, 92, 46, s, 'OLTP', 'muted', size=14, subsize=10.5)
    f.box(150, 82, 70, 60, 'ETL', '추출·변환\n적재', 'card', size=13, subsize=10)
    for i in range(3): f.arrow(108, 53 + i * 62, 148, 112, color='fg4')
    f.box(260, 62, 120, 100, 'DW', '주제 지향 · 통합\n시계열 · 비휘발', 'strong', size=18, subsize=11)
    f.arrow(222, 112, 256, 112, color='fg4')
    for i, s in enumerate(['마케팅 DM', '재무 DM']):
        f.box(418, 46 + i * 76, 128, 54, s, 'OLAP 다차원 분석', 'point', size=13, subsize=10)
        f.arrow(382, 112, 414, 73 + i * 76, color='fg4')
    f.text(280, 205, 'DW 4대 특징: 주제 지향성 · 통합성 · 시계열성 · 비휘발성', 12, 'p600', 700)
    f.text(280, 226, 'ERP = 전사 자원 통합 · CRM = 고객 관계 · SCM = 공급망 전체 관리', 11, 'fg3')
    return f

@fig('units', '데이터 크기 단위', '한 단계 올라갈 때마다 1,000배(이진 기준 1,024배). EB와 ZB 사이 순서를 바꿔 내는 문제가 나온다.')
def _():
    f = Fig(560, 150, 'units', 'units')
    u = ['KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
    for i, s in enumerate(u):
        x = 14 + i * 67
        h = 26 + i * 9
        f.rect(x, 112 - h, 56, h, 'strong' if s in ('PB', 'EB', 'ZB') else 'point', rx=6)
        f.text(x + 28, 112 - h / 2, s, 13, 'inv' if s in ('PB', 'EB', 'ZB') else 'p600', 800)
        if i: f.text(x - 5, 124, '×1000', 9.5, 'fg3', 600)
    f.text(280, 140, '페타 · 엑사 · 제타 순서 — "1 EB = 1,000,000 TB"', 11.5, 'fg3', 600)
    return f

@fig('four-changes', '빅데이터가 가져온 4가지 본질적 변화', '왼쪽이 과거, 오른쪽이 빅데이터 시대. "인과관계 → 상관관계"의 방향을 거꾸로 낸 보기에 주의.')
def _():
    f = Fig(560, 236, 'four-changes', 'four-changes')
    rows = [('사전 처리', '사후 처리'), ('표본 조사', '전수 조사'), ('질(정확성)', '양(많은 데이터)'), ('인과관계', '상관관계')]
    f.text(130, 16, '과거', 12, 'fg3', 700); f.text(430, 16, '빅데이터 시대', 12, 'p600', 800)
    for i, (a, b) in enumerate(rows):
        y = 30 + i * 50
        f.box(40, y, 180, 40, a, None, 'muted', size=14)
        f.box(340, y, 180, 40, b, None, 'strong', size=14)
        f.arrow(226, y + 20, 334, y + 20, color='p500', sw=2)
    return f

@fig('risk-control', '빅데이터 위기 요인과 통제 방안', '위기 요인과 통제 방안은 1:1로 짝지어 외운다.')
def _():
    f = Fig(560, 210, 'risk-control', 'risk-control')
    rows = [('사생활 침해', '목적 외 사용', '동의제 → 사용자 책임제'), ('책임 원칙 훼손', '예측만으로 처벌·불이익', '결과 기반 책임 원칙 고수'), ('데이터 오용', '잘못된 지표·알고리즘 맹신', '알고리즈미스트가 알고리즘 접근·해석')]
    f.text(120, 16, '위기 요인', 12, 'wfg', 800); f.text(420, 16, '통제 방안', 12, 'p600', 800)
    for i, (a, s, b) in enumerate(rows):
        y = 30 + i * 60
        f.box(20, y, 200, 48, a, s, 'wrong', size=14, subsize=10.5)
        f.box(290, y, 260, 48, b, None, 'point', size=12.5)
        f.arrow(224, y + 24, 284, y + 24, color='fg3', sw=1.8)
    return f

@fig('paradigm', '데이터 가치 패러다임의 변화', '디지털화 → 연결 → 에이전시 순서. 지금은 연결이 너무 많아 이를 관리하는 에이전시 시대.')
def _():
    f = Fig(560, 150, 'paradigm', 'paradigm')
    st = [('디지털화', 'Digitalization', '아날로그를 디지털로\n(운영체제·워드)'), ('연결', 'Connection', '디지털 정보를 연결\n(검색·포털)'), ('에이전시', 'Agency', '복잡한 연결을\n효과적으로 관리')]
    for i, (a, e, d) in enumerate(st):
        x = 16 + i * 186
        f.rect(x, 20, 160, 110, 'strong' if i == 2 else 'point')
        c = 'inv' if i == 2 else 'p600'
        f.text(x + 80, 44, a, 16, c, 800)
        f.text(x + 80, 64, e, 11, 'inv' if i == 2 else 'fg3', 600, italic=True)
        f.text(x + 80, 98, d, 11.5, 'inv' if i == 2 else 'fg2')
        if i < 2: f.arrow(x + 162, 75, x + 184, 75, color='p500', sw=2)
    return f

@fig('skills', '데이터 사이언티스트의 역량', '하드 스킬 = 이론 지식과 분석 기술. 소프트 스킬 = 통찰력·전달력·협업. "커뮤니케이션"을 하드 스킬로 낸 보기가 오답.')
def _():
    f = Fig(560, 200, 'skills', 'skills')
    f.box(20, 20, 250, 160, '', None, 'muted')
    f.text(145, 44, 'Hard Skill', 16, 'fg1', 800)
    f.text(145, 66, '배워서 익히는 기술', 11.5, 'fg3')
    for i, s in enumerate(['빅데이터 관련 이론적 지식', '분석 기술 숙련도', '(통계·머신러닝·프로그래밍)']):
        f.text(145, 102 + i * 24, s, 12.5, 'fg2', 600 if i < 2 else 400)
    f.box(290, 20, 250, 160, '', None, 'strong')
    f.text(415, 44, 'Soft Skill', 16, 'inv', 800)
    f.text(415, 66, '사람과 맥락을 다루는 능력', 11.5, 'inv')
    for i, s in enumerate(['통찰력 (창의적 사고·호기심)', '설득력 있는 전달 (스토리텔링)', '다분야 간 협력 (커뮤니케이션)']):
        f.text(415, 102 + i * 24, s, 12.5, 'inv', 600)
    return f

# ───────────── 2과목 ─────────────
@fig('ptype-2x2', '분석 주제 유형 — What × How', '대상을 아는가(행) × 방법을 아는가(열). "기법은 있는데 무엇을 분석할지 모른다" → 통찰.')
def _():
    f = Fig(560, 280, 'ptype-2x2', 'ptype-2x2')
    f.text(330, 18, '분석 방법 How', 12.5, 'fg3', 700)
    f.text(240, 42, '알고 있음 (Known)', 12, 'fg2', 700); f.text(420, 42, '모름 (Un-known)', 12, 'fg2', 700)
    f.text(40, 160, '분석 대상\nWhat', 12.5, 'fg3', 700)
    f.text(110, 105, '알고 있음', 12, 'fg2', 700); f.text(110, 215, '모름', 12, 'fg2', 700)
    cells = [(150, 56, '최적화', 'Optimization', '개선 방법을 알고 적용', 'strong'), (330, 56, '솔루션', 'Solution', '대상은 알고 해법을 찾음', 'point'),
             (150, 166, '통찰', 'Insight', '기법은 있고 대상을 찾음', 'point'), (330, 166, '발견', 'Discovery', '둘 다 모름 — 새 대상 발굴', 'soft')]
    for x, y, a, e, d, t in cells:
        f.rect(x, y, 170, 100, t)
        c = 'inv' if t == 'strong' else 'p600'
        f.text(x + 85, y + 30, a, 18, c, 800)
        f.text(x + 85, y + 52, e, 11, 'inv' if t == 'strong' else 'fg3', 600, italic=True)
        f.text(x + 85, y + 76, d, 11.5, 'inv' if t == 'strong' else 'fg2')
    return f

@fig('method-models', '분석 방법론 모델 3가지', '폭포수는 순차(피드백 가능), 프로토타입은 빠른 시제품 반복, 나선형은 반복마다 위험 분석.')
def _():
    f = Fig(560, 210, 'method-models', 'method-models')
    f.text(90, 18, '폭포수', 14, 'p600', 800)
    for i, s_ in enumerate(['기획', '준비', '분석', '구현']):
        f.box(14 + i * 34, 34 + i * 34, 60, 26, s_, None, 'point', size=11, rx=5)
        if i < 3: f.path(f'M{74 + i * 34},{47 + i * 34} H{82 + i * 34} V{66 + i * 34}', 'p500', 1.5, arrow=True)
    f.path('M30,160 Q14,110 24,64', 'fg4', 1.2, dash='3 3', arrow=True)
    f.text(90, 196, '앞 단계 완료 후 다음 · 하향식', 11, 'fg3')
    f.text(280, 18, '프로토타입', 14, 'p600', 800)
    pts = [(280, 60, '시제품'), (340, 130, '평가'), (220, 130, '개선')]
    for x, y, s in pts: f.box(x - 36, y - 18, 72, 36, s, None, 'point', size=13)
    f.arrow(312, 80, 334, 108, color='p500'); f.arrow(302, 130, 260, 130, color='p500'); f.arrow(226, 108, 248, 80, color='p500')
    f.text(280, 196, '요구가 불명확할 때 · 상향식', 11, 'fg3')
    f.text(470, 18, '나선형', 14, 'p600', 800)
    import math
    d = []
    for k in range(0, 300):
        t = k / 300 * 6 * math.pi
        r = 4 + t * 3.6
        d.append(f'{"M" if k == 0 else "L"}{470 + r * math.cos(t):.1f},{105 + r * math.sin(t):.1f}')
    f.path(' '.join(d), 'p500', 1.6)
    f.text(470, 196, '반복마다 위험 분석 · 대규모', 11, 'fg3')
    return f

@fig('crisp', 'CRISP-DM 6단계', '단계 사이를 오가는 반복 구조. "데이터 탐색"은 데이터 이해, "모델 적용성 평가"는 평가 단계.')
def _():
    f = Fig(560, 300, 'crisp', 'crisp')
    import math
    names = [('업무 이해', '목표·계획'), ('데이터 이해', '수집·탐색·품질'), ('데이터 준비', '정제·통합·포맷'), ('모델링', '기법 선택·작성'), ('평가', '비즈니스 관점'), ('전개', '배포·모니터링')]
    cx, cy, R = 280, 150, 112
    pos = []
    for i in range(6):
        a = -math.pi / 2 + i * math.pi / 3
        pos.append((cx + R * 1.55 * math.cos(a), cy + R * math.sin(a)))
    for i, (x, y) in enumerate(pos):
        f.box(x - 68, y - 25, 136, 50, names[i][0], names[i][1], 'strong' if i in (1, 3) else 'point', size=14, subsize=10.5)
    for i in range(6):
        x1, y1 = pos[i]; x2, y2 = pos[(i + 1) % 6]
        dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy)
        f.arrow(x1 + dx / L * 62, y1 + dy / L * 32, x2 - dx / L * 62, y2 - dy / L * 32, color='p500', sw=1.8)
    f.box(cx - 40, cy - 34, 80, 40, '데이터', None, 'muted', size=14)
    f.text(cx, cy + 22, '업무 이해 ⇄ 데이터 이해', 11, 'fg3', 600)
    f.text(cx, cy + 38, '데이터 준비 ⇄ 모델링', 11, 'fg3', 600)
    return f

@fig('bdm-5', '빅데이터 분석 방법론 5단계', '단계(Phase) → 태스크(Task) → 스텝(Step)의 3계층. 단위·통합 테스트는 "시스템 구현".')
def _():
    f = Fig(560, 200, 'bdm-5', 'bdm-5')
    st = [('분석 기획', '범위·계획\n위험 계획'), ('데이터 준비', '데이터 정의\n수집·정합성'), ('데이터 분석', 'EDA·텍스트\n모델링·검증'), ('시스템 구현', '설계·구현\n단위·통합 테스트'), ('평가 및 전개', '모델 발전 계획\n프로젝트 평가')]
    for i, (a, b) in enumerate(st):
        x = 8 + i * 110
        f.box(x, 40, 98, 96, a, b, 'strong' if i == 2 else 'point', size=13.5, subsize=10.5)
        if i < 4: f.arrow(x + 99, 88, x + 109, 88, color='p500', sw=2)
    f.path('M330,138 Q280,176 228,138', 'fg4', 1.4, dash='3 3', arrow=True)
    f.text(280, 186, '분석 결과가 부족하면 데이터 준비로 되돌아감(피드백)', 11, 'fg3')
    f.text(280, 20, '보고서로 끝나는 과제면 "시스템 구현"은 생략 가능', 11.5, 'fg3', 600)
    return f

@fig('diverge-converge', '하향식 vs 상향식 — 디자인 사고', '상향식으로 넓게 발산(Diverge)해 기회를 찾고, 하향식으로 수렴(Converge)해 과제를 확정한다.')
def _():
    f = Fig(560, 230, 'diverge-converge', 'diverge-converge')
    f.poly([(40, 115), (270, 30), (270, 200)], 'point', opacity=None)
    f.poly([(290, 30), (290, 200), (520, 115)], 'strong')
    f.text(190, 100, '발산 Diverge', 15, 'p600', 800)
    f.text(190, 122, '상향식 (Bottom-up)', 12, 'fg2', 700)
    f.text(190, 142, '데이터 → 패턴 발견', 11.5, 'fg3')
    f.text(370, 100, '수렴 Converge', 15, 'inv', 800)
    f.text(370, 122, '하향식 (Top-down)', 12, 'inv', 700)
    f.text(370, 142, '문제 정의 → 해법', 11.5, 'inv')
    f.text(140, 218, 'What: 있는 그대로 보고 가능성 탐색 · 비지도 학습', 11, 'fg3')
    f.text(420, 218, 'Why: 문제가 주어짐 · 타당성 검토', 11, 'fg3')
    return f

@fig('topdown-steps', '하향식 접근 4단계', '타당성 검토(경제적·데이터·기술적)는 해결 방안이 나온 뒤에야 할 수 있다.')
def _():
    f = Fig(560, 130, 'topdown-steps', 'topdown-steps')
    st = [('문제 탐색', '비즈니스 모델 캔버스\n외부 벤치마킹'), ('문제 정의', '비즈니스 문제를\n데이터 문제로 변환'), ('해결 방안 탐색', '분석 역량·기법\n× 시스템 고려'), ('타당성 검토', '경제적·데이터\n기술적 타당성')]
    for i, (a, b) in enumerate(st):
        x = 8 + i * 138
        f.box(x, 22, 124, 88, a, b, 'strong' if i == 3 else 'point', size=13.5, subsize=10.5)
        if i < 3: f.arrow(x + 125, 66, x + 136, 66, color='p500', sw=2)
    return f

@fig('priority-quad', '분석 과제 우선순위 사분면', '어느 기준이든 Ⅲ사분면(현재·쉬움)이 1순위, Ⅱ사분면(미래·어려움)이 마지막이다.')
def _():
    f = Fig(560, 310, 'priority-quad', 'priority-quad')
    x0, y0, W, H = 120, 30, 340, 220
    f.text(x0 + W / 2, 18, '난이도', 12.5, 'fg3', 700)
    f.text(x0 - 60, y0 + H / 2, '시급성', 12.5, 'fg3', 700)
    f.text(x0 - 22, y0 + H * 0.25, '현재', 12, 'fg2', 700); f.text(x0 - 22, y0 + H * 0.75, '미래', 12, 'fg2', 700)
    f.text(x0 + W * 0.25, y0 + H + 16, '어려움', 12, 'fg2', 700); f.text(x0 + W * 0.75, y0 + H + 16, '쉬움', 12, 'fg2', 700)
    q = [(0, 0, 'Ⅰ', '현재 · 어려움', 'point'), (1, 0, 'Ⅲ', '현재 · 쉬움', 'strong'), (0, 1, 'Ⅱ', '미래 · 어려움', 'muted'), (1, 1, 'Ⅳ', '미래 · 쉬움', 'point')]
    for i, j, n, d, t in q:
        x, y = x0 + i * W / 2, y0 + j * H / 2
        f.rect(x + 3, y + 3, W / 2 - 6, H / 2 - 6, t, rx=8)
        c = 'inv' if t == 'strong' else 'p600' if t == 'point' else 'fg2'
        f.text(x + W / 4, y + H / 4 - 12, n, 24, c, 800)
        f.text(x + W / 4, y + H / 4 + 18, d, 12, c, 700)
    f.text(280, 296, '시급성 우선: Ⅲ → Ⅳ → Ⅱ     난이도 우선: Ⅲ → Ⅰ → Ⅱ', 12.5, 'p600', 800)
    return f

@fig('ready-mature', '분석 준비도 × 성숙도 4유형', '정착형(준비도 낮고 성숙도 높음)과 도입형(준비도 높고 성숙도 낮음)을 거꾸로 외우기 쉽다.')
def _():
    f = Fig(560, 280, 'ready-mature', 'ready-mature')
    x0, y0, W, H = 130, 34, 330, 200
    f.text(x0 + W / 2, 16, '분석 성숙도 →', 12.5, 'fg3', 700)
    f.text(56, y0 + H / 2, '분석\n준비도\n↑', 12.5, 'fg3', 700)
    c = [(0, 0, '도입형', '준비도 높음 · 성숙도 낮음\n바로 도입 가능', 'point'), (1, 0, '확산형', '6개 요소 모두 갖춤\n지속 확산', 'strong'),
         (0, 1, '준비형', '둘 다 낮음\n사전 준비 필요', 'muted'), (1, 1, '정착형', '준비도 낮음 · 성숙도 높음\n내부에서 쓰는 중 · 정착 필요', 'soft')]
    for i, j, a, d, t in c:
        x, y = x0 + i * W / 2, y0 + j * H / 2
        f.rect(x + 3, y + 3, W / 2 - 6, H / 2 - 6, t, rx=8)
        col = 'inv' if t == 'strong' else 'p600' if t in ('point', 'soft') else 'fg2'
        f.text(x + W / 4, y + 32, a, 17, col, 800)
        f.text(x + W / 4, y + 66, d, 11, 'inv' if t == 'strong' else 'fg2')
    f.text(280, 258, '성숙도 4단계: 도입 → 활용 → 확산 → 최적화 (비즈니스 · 조직·역량 · IT 3부문)', 11.5, 'fg3', 600)
    return f

@fig('org-structures', '분석 조직 구조 3가지', '진한 칸 = 분석 인력(DSCoE). 위치만 보면 구조가 보인다.')
def _():
    f = Fig(560, 230, 'org-structures', 'org-structures')
    titles = [('집중 구조', '전담 조직이 전사 과제 수행'), ('기능 구조', '각 부서가 직접 분석'), ('분산 구조', '분석 인력을 현업에 배치')]
    for k, (t, d) in enumerate(titles):
        ox = 10 + k * 184
        f.text(ox + 82, 16, t, 14, 'p600', 800)
        f.box(ox + 52, 30, 60, 28, 'CEO', None, 'muted', size=12)
        depts = [ox + 6, ox + 62, ox + 118]
        for dx in depts:
            f.box(dx, 104, 46, 30, '현업', None, 'card', size=11)
            f.line(ox + 82, 58, dx + 23, 104, 'bstr', 1)
        if k == 0:
            f.box(ox + 112, 64, 52, 28, 'DSCoE', None, 'strong', size=10.5)
            f.line(ox + 112, 52, ox + 138, 64, 'bstr', 1)
        if k == 1:
            for dx in depts: f.rect(dx + 10, 140, 26, 18, 'soft', rx=4)
            f.text(ox + 82, 170, '부서 안 분석', 10.5, 'fg3')
        if k == 2:
            f.box(ox + 112, 64, 52, 28, 'DSCoE', None, 'strong', size=10.5)
            for dx in depts:
                f.rect(dx + 10, 140, 26, 18, 'strong', rx=4)
                f.line(ox + 138, 92, dx + 23, 140, 'p500', 1, '3 2')
        f.text(ox + 82, 196, d, 11, 'fg2', 600)
    f.text(98, 216, '단점: 현업과 업무 이원화', 10.5, 'wfg', 600)
    f.text(282, 216, '단점: 전사 관점 분석 어려움', 10.5, 'wfg', 600)
    f.text(466, 216, '단점: 역할 분담 혼선 가능', 10.5, 'wfg', 600)
    return f

@fig('governance', '분석 거버넌스 체계 5요소', '조직·프로세스·시스템·데이터·인력(교육). "비용"은 체계 요소가 아니다.')
def _():
    f = Fig(560, 220, 'governance', 'governance')
    import math
    items = [('조직', 'Organization'), ('프로세스', 'Process'), ('시스템', 'System'), ('데이터', 'Data'), ('인력·교육', 'Human Resource')]
    cx, cy, R = 280, 112, 84
    f.circle(cx, cy, 42, 'strong'); f.text(cx, cy - 8, '분석', 14, 'inv', 800); f.text(cx, cy + 10, '거버넌스', 12, 'inv', 700)
    for i, (a, e) in enumerate(items):
        ang = -math.pi / 2 + i * 2 * math.pi / 5
        x, y = cx + R * 1.9 * math.cos(ang), cy + R * math.sin(ang)
        f.line(cx + 42 * math.cos(ang), cy + 42 * math.sin(ang), x - 50 * math.cos(ang), y - 18 * math.sin(ang), 'p300', 1.4)
        f.box(x - 58, y - 20, 116, 40, a, e, 'point', size=13, subsize=9.5)
    return f
