"""공부법 장 도식. 출제 통계(stats)를 받아 그린다 — 숫자는 모두 회차 문항에서 센 값."""
from svglib import Fig, V

def weight():
    f = Fig(560, 190, 'weight', 'fig-weight')
    subs = [('1과목', 10, 'point'), ('2과목', 10, 'point'), ('3과목 데이터 분석', 30, 'strong')]
    x = 20; W = 520
    for name, n, tone in subs:
        w = W * n / 50
        f.rect(x, 40, w - 4, 56, tone, rx=8)
        c = 'inv' if tone == 'strong' else 'p600'
        f.text(x + w / 2 - 2, 60, name, 13, c, 800)
        f.text(x + w / 2 - 2, 80, f'{n}문항 · {n * 2}점', 11 if n == 10 else 12, c, 700)
        # 과락선
        cut = x + (w - 4) * 0.4
        f.line(cut, 34, cut, 102, 'wfg', 1.6, '4 3')
        f.text(x + (w - 4) * 0.2, 116, f'과락 {int(n * 2 * 0.4)}점 미만', 10.5, 'wfg', 700)
        x += w
    f.text(280, 18, '50문항 × 2점 = 100점 · 90분 · 4지선다 객관식', 12.5, 'fg1', 800)
    f.line(20 + W * 0.6, 130, 20 + W * 0.6, 150, 'p600', 2)
    f.rect(20, 136, W, 10, 'muted', rx=5, sw=0.8)
    f.rect(20, 136, W * 0.6, 10, 'soft', rx=5, sw=0.8)
    f.text(20 + W * 0.6, 164, '합격선: 총점 60점 이상 + 모든 과목 40% 이상', 12, 'p600', 800)
    f.text(280, 182, '3과목이 60점 — 3과목에서 무너지면 1·2과목을 다 맞아도 불합격', 11, 'fg3', 600)
    return f

def topfreq(rows, nr):
    """rows: [(이름, 문항 수, 출제 회차 수, 과목)] 상위 N"""
    n = len(rows)
    f = Fig(560, 30 + n * 26 + 30, 'topfreq', 'fig-topfreq')
    mx = max(r[1] for r in rows)
    f.text(20, 14, '주제', 11, 'fg3', 700, 'start'); f.text(540, 14, f'{nr}회 중 출제 회차', 11, 'fg3', 700, 'end')
    for i, (name, cnt, rnds, sub) in enumerate(rows):
        y = 26 + i * 26
        tone = 'strong' if sub == 3 else 'point'
        f.text(206, y + 10, name, 11.5, 'fg1', 700 if rnds >= nr - 1 else 500, 'end')
        w = 200 * cnt / mx
        f.rect(214, y, w, 20, tone, rx=4, sw=0.8)
        f.text(214 + w + 6, y + 10, f'{cnt}', 11, 'fg2', 800, 'start', mono=True)
        for k in range(nr):
            f.circle(540 - (nr - 1 - k) * 12, y + 10, 4.5, 'strong' if k < rnds else 'muted', sw=1)
    f.rect(214, 26 + n * 26 + 6, 12, 12, 'strong', rx=3, sw=0.8); f.text(232, 26 + n * 26 + 12, '3과목', 10.5, 'fg2', 600, 'start')
    f.rect(290, 26 + n * 26 + 6, 12, 12, 'point', rx=3, sw=0.8); f.text(308, 26 + n * 26 + 12, '1·2과목', 10.5, 'fg2', 600, 'start')
    return f

def qtypes(tab):
    """tab: {과목번호: {유형: 수}}"""
    order = ['개념 구분', '사례 판단', '계산', 'R 출력 해석']
    tones = {'개념 구분': ('muted', 'fg2'), '사례 판단': ('point', 'p600'), '계산': ('strong', 'inv'), 'R 출력 해석': ('info', 'ifg')}
    f = Fig(560, 200, 'qtypes', 'fig-qtypes')
    for i, sub in enumerate((1, 2, 3)):
        y = 24 + i * 46
        tot = sum(tab[sub].values())
        f.text(84, y + 15, f'{sub}과목 ({tot})', 12, 'fg1', 800, 'end')
        x = 96
        for t in order:
            v = tab[sub].get(t, 0)
            if not v: continue
            w = 440 * v / tot
            tone, tc = tones[t]
            f.rect(x, y, w - 2, 30, tone, rx=4, sw=0.8)
            if w > 34: f.text(x + w / 2 - 1, y + 15, f'{v / tot:.0%}', 11, tc, 800)
            x += w
    for k, t in enumerate(order):
        tone, _ = tones[t]
        f.rect(96 + k * 112, 168, 12, 12, tone, rx=3, sw=0.8); f.text(114 + k * 112, 174, t, 11, 'fg2', 600, 'start')
    return f

def plan():
    f = Fig(560, 250, 'plan', 'fig-plan')
    weeks = [('1주', '3과목 Ⅰ', '통계 기초 · 검정 · 회귀 출력', '확률 · 상관 · 회귀 표 읽기', 'strong'),
             ('2주', '3과목 Ⅱ', '시계열 · PCA · 마이닝', '혼동행렬 · 지니 · 연관 · 거리 계산', 'strong'),
             ('3주', '1·2과목', '짝짓기 표 · 2×2 그림 암기', 'DIKW · SECI · CRISP-DM · 사분면', 'point'),
             ('4주', '회차 실전', '45~51회 시간 재고 풀기', '틀린 문항 → 해당 섹션 복귀', 'soft')]
    for i, (w, t, a, b, tone) in enumerate(weeks):
        y = 14 + i * 56
        f.box(14, y, 70, 46, w, None, tone, size=15)
        f.rect(94, y, 452, 46, 'card', rx=8)
        f.text(108, y + 15, t, 13, 'p600', 800, 'start')
        f.text(190, y + 15, a, 12, 'fg1', 700, 'start')
        f.text(190, y + 33, b, 11, 'fg3', 600, 'start')
    f.text(280, 240, '매일: 전날 틀린 함정 3개 다시 보기 · 계산 문제는 손으로 한 번 더', 11.5, 'wfg', 700)
    return f
