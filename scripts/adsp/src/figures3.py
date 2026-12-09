"""3과목 도식. 곡선·막대·점은 numpy 로 실제 값을 계산해 그린다(모양을 손으로 지어내지 않음)."""
import math
import numpy as np
from svglib import Fig, V

FIGS = {}
def fig(fid, title, caption):
    def deco(fn):
        FIGS[fid] = (title, caption, fn)
        return fn
    return deco

class Panel:
    """데이터 좌표 → SVG 좌표"""
    def __init__(self, f, x, y, w, h, xr, yr):
        self.f, self.x, self.y, self.w, self.h, self.xr, self.yr = f, x, y, w, h, xr, yr
    def X(self, v): return self.x + (v - self.xr[0]) / (self.xr[1] - self.xr[0]) * self.w
    def Y(self, v): return self.y + self.h - (v - self.yr[0]) / (self.yr[1] - self.yr[0]) * self.h
    def axes(self, xlabel=None, ylabel=None, zero=None):
        f = self.f
        f.line(self.x, self.y + self.h, self.x + self.w, self.y + self.h, 'bstr', 1.2)
        f.line(self.x, self.y, self.x, self.y + self.h, 'bstr', 1.2)
        if zero is not None: f.line(self.x, self.Y(zero), self.x + self.w, self.Y(zero), 'bstr', 1, '3 3')
        if xlabel: f.text(self.x + self.w / 2, self.y + self.h + 14, xlabel, 10.5, 'fg3', 600)
        if ylabel: f.text(self.x, self.y - 12, ylabel, 10.5, 'fg3', 600, 'middle')
    def curve(self, xs, ys, color='p600', sw=2, dash=None, fill=None, close_to=None):
        pts = [(self.X(a), self.Y(b)) for a, b in zip(xs, ys)]
        d = 'M' + ' L'.join(f'{a:.1f},{b:.1f}' for a, b in pts)
        if close_to is not None:
            d += f' L{pts[-1][0]:.1f},{self.Y(close_to):.1f} L{pts[0][0]:.1f},{self.Y(close_to):.1f} Z'
            self.f.path(d, None, 0, fill=fill, opacity=None)
        else:
            self.f.path(d, color, sw, dash=dash)
    def dots(self, xs, ys, r=3, tone='strong', fill=None):
        for a, b in zip(xs, ys): self.f.circle(self.X(a), self.Y(b), r, tone, sw=1, fill=fill, stroke=fill)

def npdf(x, m=0, s=1): return np.exp(-((x - m) / s) ** 2 / 2) / (s * math.sqrt(2 * math.pi))

# ───────── 3-1 데이터 분석 개요 ─────────
@fig('boxplot-fences', '상자 그림과 이상값 울타리', '예시 데이터 12, 15, 14, 13, 16, 15, 14, 40 (R quantile 기본값). 울타리 밖의 40만 이상값 점으로 찍힌다.')
def _():
    x = np.array([12, 15, 14, 13, 16, 15, 14, 40.0])
    q1, med, q3 = np.quantile(x, [0.25, 0.5, 0.75]); iqr = q3 - q1
    lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr
    inside = x[(x >= lo) & (x <= hi)]
    f = Fig(560, 200, 'boxplot-fences', 'boxplot-fences')
    P = Panel(f, 30, 40, 500, 90, (8, 42), (0, 1))
    f.line(30, 150, 530, 150, 'bstr', 1.2)
    for t in range(10, 43, 5):
        f.line(P.X(t), 150, P.X(t), 155, 'bstr', 1); f.text(P.X(t), 166, str(t), 10.5, 'fg3')
    yc = 85
    f.rect(P.X(lo), 50, P.X(hi) - P.X(lo), 70, 'wrong', rx=4, dash='4 3', sw=1)
    f.text(P.X(lo), 40, f'아래 울타리 {lo:g}', 10.5, 'wfg', 700); f.text(P.X(hi), 40, f'위 울타리 {hi:g}', 10.5, 'wfg', 700)
    f.line(P.X(inside.min()), yc, P.X(q1), yc, 'fg2', 1.6); f.line(P.X(q3), yc, P.X(inside.max()), yc, 'fg2', 1.6)
    f.line(P.X(inside.min()), yc - 12, P.X(inside.min()), yc + 12, 'fg2', 1.6); f.line(P.X(inside.max()), yc - 12, P.X(inside.max()), yc + 12, 'fg2', 1.6)
    f.rect(P.X(q1), yc - 20, P.X(q3) - P.X(q1), 40, 'strong', rx=3)
    f.line(P.X(med), yc - 20, P.X(med), yc + 20, 'inv', 2)
    f.circle(P.X(40), yc, 6, 'wrong', sw=2, stroke=V['wfg'])
    f.text(P.X(40), yc - 20, '이상값 40', 11, 'wfg', 800)
    f.text(280, 186, f'Q1 = {q1:g},  Q3 = {q3:g},  IQR = {iqr:g}  →  울타리 = Q1 − 1.5·IQR, Q3 + 1.5·IQR', 11.5, 'p600', 700)
    return f

# ───────── 3-4 통계 분석 ─────────
@fig('sampling', '층화추출 vs 군집추출', '층화: 층 안은 비슷(동질), 층끼리는 다름 → 모든 층에서 조금씩. 군집: 군집 안이 섞여 있음(이질) → 군집 몇 개를 통째로.')
def _():
    f = Fig(560, 230, 'sampling', 'sampling')
    rng = np.random.default_rng(7)
    fills = [V['p600'], V['ifg'], V['wfg']]
    f.text(140, 16, '층화추출 Stratified', 13.5, 'p600', 800)
    for g in range(3):
        y = 30 + g * 58
        f.rect(20, y, 240, 50, 'card', rx=8)
        for k in range(8):
            pick = k in (1, 5)
            f.circle(40 + k * 28, y + 25, 9 if pick else 6, 'card', sw=3 if pick else 1, fill=fills[g], stroke=V['fg1'] if pick else fills[g])
    f.text(140, 214, '모든 층에서 뽑음 (● 굵은 테두리 = 표본)', 11, 'fg3', 600)
    f.text(420, 16, '군집추출 Cluster', 13.5, 'p600', 800)
    for c in range(4):
        cx, cy = 318 + (c % 2) * 120, 30 + (c // 2) * 88
        chosen = c in (0, 3)
        f.rect(cx - 8, cy, 110, 80, 'point' if chosen else 'card', rx=8, sw=2.2 if chosen else 1.2)
        for k in range(6):
            c_ = fills[int(rng.integers(0, 3))]; f.circle(cx + 12 + (k % 3) * 35, cy + 22 + (k // 3) * 36, 6, 'card', sw=1, fill=c_, stroke=c_)
    f.text(420, 214, '섞인 군집 몇 개를 통째로 뽑음 (초록 칸)', 11, 'fg3', 600)
    return f

@fig('scales', '척도 4가지 — 할 수 있는 연산', '아래로 갈수록 정보량이 많다. 정보량 순서: 비율 > 구간 > 서열 > 명목.')
def _():
    f = Fig(560, 220, 'scales', 'scales')
    cols = ['구분 =≠', '순서 <>', '차이 +−', '비율 ×÷']
    rows = [('명목', '성별 · 지역', 1), ('서열', '만족도 · 학년', 2), ('구간', '섭씨 온도 · IQ', 3), ('비율', '키 · 매출 · 나이', 4)]
    for j, c in enumerate(cols): f.text(270 + j * 78, 20, c, 11.5, 'fg3', 700)
    for i, (n, ex, k) in enumerate(rows):
        y = 34 + i * 44
        f.box(16, y, 90, 36, n, None, 'strong' if i == 3 else 'point', size=14)
        f.text(170, y + 18, ex, 11.5, 'fg2')
        for j in range(4):
            ok = j < k
            f.circle(270 + j * 78, y + 18, 12, 'point' if ok else 'muted', sw=1)
            f.text(270 + j * 78, y + 18, '✓' if ok else '–', 12, 'p600' if ok else 'fg4', 800)
    f.text(280, 212, '구간척도는 절대 0이 없어 "20℃는 10℃의 2배"라고 말할 수 없다', 11, 'wfg', 600)
    return f

@fig('skew', '왜도와 평균·중앙값·최빈값', '꼬리 쪽으로 평균이 끌려간다. 오른쪽 꼬리(양의 왜도): 최빈값 < 중앙값 < 평균.')
def _():
    f = Fig(560, 194, 'skew', 'skew')
    xs = np.linspace(0, 12, 300)
    from scipy import stats
    a = 3.0
    panels = [('왼쪽 꼬리 (음의 왜도)', -1), ('대칭 (왜도 0)', 0), ('오른쪽 꼬리 (양의 왜도)', 1)]
    for k, (t, sgn) in enumerate(panels):
        P = Panel(f, 16 + k * 184, 34, 168, 110, (0, 12), (0, 0.32))
        if sgn == 0:
            d = stats.norm(6, 1.6); ys = d.pdf(xs); mean = med = mode = 6.0
        else:
            d = stats.gamma(a, scale=1.0); base = xs if sgn > 0 else 12 - xs
            ys = d.pdf(base - 1.0) if sgn > 0 else d.pdf(base - 1.0)
            m0, me0, mo0 = d.mean() + 1, d.median() + 1, (a - 1) + 1
            mean, med, mode = (m0, me0, mo0) if sgn > 0 else (12 - m0, 12 - me0, 12 - mo0)
        P.curve(xs, ys, fill=V['p100'], close_to=0); P.curve(xs, ys, 'p600', 2)
        f.line(P.x, P.y + P.h, P.x + P.w, P.y + P.h, 'bstr', 1.2)
        f.text(P.x + P.w / 2, 18, t, 12, 'p600', 800)
        if sgn == 0:
            f.line(P.X(6), P.y + 8, P.X(6), P.y + P.h, 'fg1', 1.4, '3 2'); f.text(P.X(6), P.y + P.h + 14, '셋 다 같음', 10.5, 'fg2', 700)
        else:
            marks = sorted([(mode, '최빈'), (med, '중앙'), (mean, '평균')])
            for v, lab in marks:
                f.line(P.X(v), P.y + 8, P.X(v), P.y + P.h, {'최빈': 'fg3', '중앙': 'ifg', '평균': 'wfg'}[lab], 1.6, '3 2')
            f.text(P.x + P.w / 2, P.y + P.h + 14, ' < '.join(l for _, l in marks), 11, 'fg1', 700)
    for i, (lab, c) in enumerate([('최빈값', 'fg3'), ('중앙값', 'ifg'), ('평균', 'wfg')]):
        f.line(170 + i * 90, 180, 190 + i * 90, 180, c, 2, '3 2'); f.text(196 + i * 90, 180, lab, 11, c, 700, 'start')
    return f

@fig('errors', '제1종 오류(α)와 제2종 오류(β)', '임계값을 오른쪽으로 옮기면 α는 줄고 β는 커진다. 둘을 동시에 줄이려면 표본 수를 늘린다.')
def _():
    f = Fig(560, 230, 'errors', 'errors')
    xs = np.linspace(-4, 7, 400)
    P = Panel(f, 30, 30, 500, 150, (-4, 7), (0, 0.42))
    crit = 1.645
    y0, y1 = npdf(xs, 0), npdf(xs, 2.5)
    m = xs >= crit; P.curve(xs[m], y0[m], fill=V['wbg'], close_to=0)
    m2 = xs <= crit; P.curve(xs[m2], y1[m2], fill=V['ibg'], close_to=0)
    P.curve(xs, y0, 'p600', 2); P.curve(xs, y1, 'fg3', 2, dash='5 3')
    f.line(30, 180, 530, 180, 'bstr', 1.2)
    f.line(P.X(crit), 34, P.X(crit), 180, 'fg1', 1.6)
    f.text(P.X(crit), 22, '임계값 (기각역 시작)', 11, 'fg1', 700)
    f.text(P.X(-1.3), 70, 'H0가 참일 때', 11.5, 'p600', 800, 'end'); f.text(P.X(3.8), 70, 'H1이 참일 때', 11.5, 'fg3', 800, 'start')
    f.text(P.X(2.3), 164, 'α', 15, 'wfg', 800); f.text(P.X(1.0), 164, 'β', 15, 'ifg', 800)
    f.text(140, 200, 'α: H0가 참인데 기각 (제1종 오류)', 11.5, 'wfg', 700)
    f.text(400, 200, 'β: H0가 거짓인데 채택 (제2종 오류)', 11.5, 'ifg', 700)
    f.text(280, 220, '검정력 = 1 − β (H1 분포에서 임계값 오른쪽 넓이)', 11, 'fg3', 600)
    return f

@fig('test-choose', '어떤 검정을 쓸까 — 선택 순서도', '먼저 변수 유형, 다음 집단 수, 마지막으로 정규성. 같은 대상을 전후로 재면 "대응".')
def _():
    f = Fig(560, 300, 'test-choose', 'test-choose')
    f.box(200, 10, 160, 38, '비교하려는 값은?', None, 'muted', size=13)
    f.box(20, 80, 150, 40, '범주형 × 범주형', '빈도표', 'info', size=12.5, subsize=10)
    f.box(210, 80, 150, 40, '연속형 평균 비교', None, 'point', size=12.5)
    f.box(400, 80, 150, 40, '연속형 × 연속형', '관계', 'info', size=12.5, subsize=10)
    f.arrow(230, 48, 110, 78); f.arrow(280, 48, 285, 78); f.arrow(330, 48, 470, 78)
    f.box(20, 140, 150, 36, '카이제곱 검정', 'chisq.test', 'strong', size=12.5, subsize=9.5)
    f.box(400, 140, 150, 36, '상관 · 회귀', 'cor.test · lm', 'strong', size=12.5, subsize=9.5)
    f.arrow(95, 122, 95, 138); f.arrow(475, 122, 475, 138)
    groups = [(150, '1집단', '단일표본 t', '부호 · 윌콕슨'), (235, '2집단 · 대응', '대응표본 t', '윌콕슨 부호순위'), (320, '2집단 · 독립', '독립표본 t', '만-위트니'), (405, '3집단 이상', '분산분석 ANOVA', '크루스칼-월리스')]
    for i, (x, g, par, non) in enumerate(groups):
        cx = 150 + i * 112
        f.box(cx - 52, 196, 104, 30, g, None, 'point', size=11.5)
        f.arrow(285, 122, cx, 194, color='fg4', sw=1.2)
        f.box(cx - 52, 234, 104, 26, par, None, 'strong', size=10.5)
        f.box(cx - 52, 266, 104, 26, non, None, 'muted', size=10.5)
    f.text(12, 247, '정규성 O', 10.5, 'p600', 800, 'start'); f.text(12, 279, '정규성 X', 10.5, 'fg3', 800, 'start')
    return f

@fig('corr-shapes', '산점도와 상관계수', '상관계수는 직선 관계만 잰다. U자 모양처럼 관계가 뚜렷해도 r ≈ 0이 나올 수 있다.')
def _():
    f = Fig(560, 190, 'corr-shapes', 'corr-shapes')
    seed = next(s_ for s_ in range(200) if abs(np.corrcoef(np.random.default_rng(s_).uniform(-2, 2, 40), np.random.default_rng(s_ + 1000).normal(0, 1.2, 40))[0, 1]) < 0.05)
    rng = np.random.default_rng(seed); x = rng.uniform(-2, 2, 40); rng2 = np.random.default_rng(seed + 1000)
    sets = [('강한 양의 상관', x, 1.2 * x + rng.normal(0, 0.45, 40)), ('음의 상관', x, -0.9 * x + rng.normal(0, 0.9, 40)),
            ('상관 없음', x, rng2.normal(0, 1.2, 40)), ('U자 (비선형)', np.linspace(-2, 2, 40), np.linspace(-2, 2, 40) ** 2 - 1.3 + rng.normal(0, 0.3, 40))]
    for k, (t, a, b) in enumerate(sets):
        r = np.corrcoef(a, b)[0, 1]
        P = Panel(f, 14 + k * 138, 34, 122, 110, (-2.3, 2.3), (-3.6, 3.6))
        f.rect(P.x, P.y, P.w, P.h, 'card', rx=6)
        P.dots(a, b, 2.6, 'strong', fill=V['p600'] if k != 3 else V['wfg'])
        f.text(P.x + P.w / 2, 20, t, 11.5, 'p600', 800)
        f.text(P.x + P.w / 2, 160, f'r = {r + 0.0:.2f}'.replace('-0.00', '0.00'), 12, 'fg1' if k != 3 else 'wfg', 800, mono=True)
    return f

@fig('residuals', '잔차도로 회귀 가정 점검', '가운데 0선 주위로 고르게 흩어져야 정상. 패턴이 보이면 가정 위반이다.')
def _():
    rng = np.random.default_rng(3)
    f = Fig(560, 200, 'residuals', 'residuals')
    fit = np.linspace(0, 10, 50)
    sets = [('무작위 — 정상', rng.normal(0, 1, 50), 'strong', '가정 충족'),
            ('U자 — 선형성 위반', 0.18 * (fit - 5) ** 2 - 1.5 + rng.normal(0, 0.35, 50), 'wrong', '제곱항 추가 · 변수 변환'),
            ('깔때기 — 등분산성 위반', rng.normal(0, 1, 50) * (0.15 + 0.3 * fit), 'wrong', '로그 변환 · 가중회귀')]
    for k, (t, res, tone, fix) in enumerate(sets):
        P = Panel(f, 22 + k * 182, 34, 160, 110, (0, 10), (-4.2, 4.2))
        f.rect(P.x, P.y, P.w, P.h, 'card', rx=6)
        f.line(P.x, P.Y(0), P.x + P.w, P.Y(0), 'fg4', 1, '4 3')
        P.dots(fit, np.clip(res, -4, 4), 2.6, tone, fill=V['p600'] if k == 0 else V['wfg'])
        f.text(P.x + P.w / 2, 20, t, 11.5, 'p600' if k == 0 else 'wfg', 800)
        f.text(P.x + P.w / 2, 158, '적합값 →', 10, 'fg3')
        f.text(P.x + P.w / 2, 180, fix, 11, 'fg2', 700)
    return f

@fig('ridge-lasso', '릿지와 라쏘 — 왜 라쏘만 계수가 0이 되나', '오차 등고선(타원)이 제약 영역에 처음 닿는 점이 해. 라쏘의 마름모는 꼭짓점(축 위)에 닿기 쉬워 계수가 정확히 0이 된다.')
def _():
    A = np.array([[1.0, 0.45], [0.45, 1.6]]); c = np.array([1.0, 2.0])
    lam, vec = np.linalg.eigh(A)
    t = np.linspace(0, 2 * np.pi, 4000)
    f = Fig(560, 270, 'ridge-lasso', 'ridge-lasso')
    for k, (title, kind) in enumerate([('라쏘 (L1)  |β1| + |β2| ≤ t', 'l1'), ('릿지 (L2)  β1² + β2² ≤ t', 'l2')]):
        ox = 50 + k * 270
        P = Panel(f, ox, 34, 179, 198, (-1.3, 3.4), (-1.2, 4.0))
        u = np.stack([np.cos(t), np.sin(t)], 1)
        B = u / np.abs(u).sum(1, keepdims=True) if kind == 'l1' else u
        q = np.einsum('ij,jk,ik->i', B - c, A, B - c); i = q.argmin(); touch, m = B[i], q[i]
        f.line(P.X(-1.3), P.Y(0), P.X(3.4), P.Y(0), 'bstr', 1); f.line(P.X(0), P.Y(-1.2), P.X(0), P.Y(4.0), 'bstr', 1)
        f.text(P.X(3.3), P.Y(0) + 12, 'β1', 10.5, 'fg3', 700); f.text(P.X(0) + 14, P.Y(3.9), 'β2', 10.5, 'fg3', 700)
        if kind == 'l1': f.poly([(P.X(1), P.Y(0)), (P.X(0), P.Y(1)), (P.X(-1), P.Y(0)), (P.X(0), P.Y(-1))], 'soft')
        else: f.circle(P.X(0), P.Y(0), P.X(1) - P.X(0), 'soft')
        for lv, dash in ((m, None), (m * 0.45, '4 3'), (m * 0.12, '4 3')):
            R = vec @ np.diag(1 / np.sqrt(lam)) @ np.stack([np.cos(t), np.sin(t)])
            P.curve(c[0] + math.sqrt(lv) * R[0], c[1] + math.sqrt(lv) * R[1], 'fg3', 1.3 if dash is None else 1, dash=dash)
        f.circle(P.X(c[0]), P.Y(c[1]), 3.5, 'card', stroke=V['fg2'])
        f.text(P.X(c[0]) + 8, P.Y(c[1]) - 10, 'OLS 해', 10, 'fg3', 700, 'start')
        f.circle(P.X(touch[0]), P.Y(touch[1]), 5.5, 'wrong', sw=2, stroke=V['wfg'])
        f.text(P.x + P.w / 2, 18, title, 12, 'p600', 800)
        lab = f'닿는 점 ({touch[0]:.2f}, {touch[1]:.2f}) → β1 = 0' if kind == 'l1' else f'닿는 점 ({touch[0]:.2f}, {touch[1]:.2f}) → 0 아님'
        f.text(P.x + P.w / 2, 254, lab, 11, 'wfg' if kind == 'l1' else 'fg2', 700)
    return f

@fig('acf-pacf', 'AR · MA 모형 판별 — ACF와 PACF', 'AR(p): PACF가 p 이후 끊기고 ACF는 서서히 줄어든다. MA(q): 반대로 ACF가 q 이후 끊긴다. 점선 밖 막대가 유의.')
def _():
    f = Fig(560, 260, 'acf-pacf', 'acf-pacf')
    L = np.arange(1, 9)
    phi = 0.7; acf_ar = phi ** L; pacf_ar = np.r_[phi, np.zeros(7)]
    th = 0.6; acf_ma = np.r_[th / (1 + th ** 2), np.zeros(7)]
    # MA(1) PACF: -(-th)^k (1-th^2)/(1-th^(2(k+1)))
    pacf_ma = np.array([-((-th) ** k) * (1 - th ** 2) / (1 - th ** (2 * (k + 1))) for k in L])
    grid = [('AR(1) · ACF', acf_ar, '지수적 감소'), ('AR(1) · PACF', pacf_ar, '시차 1 이후 절단'), ('MA(1) · ACF', acf_ma, '시차 1 이후 절단'), ('MA(1) · PACF', pacf_ma, '지수적 감소(부호 교대)')]
    for k, (t, vals, note) in enumerate(grid):
        ox, oy = 24 + (k % 2) * 272, 30 + (k // 2) * 116
        P = Panel(f, ox, oy, 240, 76, (0.4, 8.6), (-0.6, 1.0))
        f.line(P.x, P.Y(0), P.x + P.w, P.Y(0), 'bstr', 1.2)
        for b in (0.14, -0.14): f.line(P.x, P.Y(b), P.x + P.w, P.Y(b), 'ifg', 1, '3 3')
        for lag, v in zip(L, vals):
            cut = abs(v) > 0.14
            y1, y2 = P.Y(max(v, 0)), P.Y(min(v, 0))
            f.rect(P.X(lag) - 7, y1, 14, max(y2 - y1, 1), 'strong' if cut else 'muted', rx=2, sw=0.8)
        f.text(ox, oy - 10, t, 12, 'p600', 800, 'start')
        f.text(ox + 240, oy - 10, note, 11, 'wfg' if '절단' in note else 'fg3', 700, 'end')
    return f

@fig('ts-decomp', '시계열 분해 — 추세 · 계절 · 불규칙', '관측값 = 추세 + 계절 + 불규칙(가법). 변동 폭이 수준에 비례해 커지면 승법 모형이나 로그 변환을 쓴다.')
def _():
    rng = np.random.default_rng(5)
    t = np.arange(48)
    trend = 10 + 0.25 * t; season = 3 * np.sin(2 * np.pi * t / 12); noise = rng.normal(0, 0.8, 48)
    f = Fig(560, 250, 'ts-decomp', 'ts-decomp')
    rows = [('관측값', trend + season + noise, (8, 26)), ('추세', trend, (8, 24)), ('계절 (12개월 주기)', season, (-4, 4)), ('불규칙', noise, (-3, 3))]
    for k, (n, y, yr) in enumerate(rows):
        P = Panel(f, 130, 12 + k * 58, 410, 44, (0, 47), yr)
        f.rect(P.x - 4, P.y - 4, P.w + 8, P.h + 8, 'card', rx=6)
        P.curve(t, y, 'p600' if k == 0 else 'fg2' if k < 3 else 'fg3', 1.8 if k < 3 else 1.2)
        f.text(120, P.y + P.h / 2, n, 12, 'p600' if k == 0 else 'fg2', 700, 'end')
    return f

@fig('scree', '스크리 그림 — 주성분 몇 개를 쓸까', 'USArrests 4개 변수(표준화)의 실제 결과. 기울기가 완만해지는 지점(엘보우) 직전까지, 또는 누적 기여율 70~90%.')
def _():
    sd = np.array([1.5749, 0.9949, 0.59713, 0.41645]); pv = sd ** 2 / (sd ** 2).sum(); cum = np.cumsum(pv)
    f = Fig(560, 230, 'scree', 'scree')
    P = Panel(f, 70, 30, 440, 154, (0.4, 4.6), (0, 1.05))
    P.axes('주성분', '분산 비율')
    for v in (0.25, 0.5, 0.75, 1.0):
        f.line(P.x, P.Y(v), P.x + P.w, P.Y(v), 'bsub', 1); f.text(P.x - 6, P.Y(v), f'{v:.2f}', 10, 'fg3', 400, 'end')
    for i, v in enumerate(pv):
        f.rect(P.X(i + 1) - 30, P.Y(v), 60, P.Y(0) - P.Y(v), 'strong' if i < 2 else 'muted', rx=4, sw=1)
        f.text(P.X(i + 1), P.Y(v) - 10, f'{v:.3f}', 11, 'fg1', 700, mono=True)
        f.text(P.X(i + 1), P.y + P.h + 30, f'PC{i + 1}', 11, 'fg2', 700)
    P.curve(np.arange(1, 5), cum, 'wfg', 2)
    for i, c in enumerate(cum):
        f.circle(P.X(i + 1), P.Y(c), 4, 'wrong', stroke=V['wfg'])
    f.text(P.X(2) + 8, P.Y(cum[1]) - 12, f'누적 {cum[1]:.1%}', 11.5, 'wfg', 800, 'start')
    return f

# ───────── 3-5 정형 데이터 마이닝 ─────────
@fig('kfold', 'k-fold 교차검증 (k = 5)', '데이터를 5조각으로 나눠 한 조각씩 돌아가며 평가에 쓴다. 5번의 성능을 평균한다.')
def _():
    f = Fig(560, 200, 'kfold', 'kfold')
    for r in range(5):
        y = 14 + r * 34
        f.text(56, y + 13, f'{r + 1}회차', 11.5, 'fg2', 700, 'end')
        for c in range(5):
            test = c == r
            f.box(70 + c * 78, y, 72, 26, '평가' if test else '학습', None, 'strong' if test else 'point', size=11)
        f.text(486, y + 13, f'→ 성능 {r + 1}', 11, 'fg3', 600, 'start')
    f.text(280, 190, '최종 성능 = 5개 성능의 평균  ·  붓스트랩: 복원추출, 한 번도 안 뽑힐 확률 ≈ 36.8%', 11, 'p600', 700)
    return f

@fig('tree-gini', '의사결정나무 분할과 지니 지수', '지니 = 1 − Σp². 분할 뒤 가중 평균 지니가 작을수록(순도가 높을수록) 좋은 분할이다.')
def _():
    def g(a, b):
        n = a + b; return 1 - (a / n) ** 2 - (b / n) ** 2
    root, L, R = (20, 20), (16, 4), (4, 16)
    gr, gl, grr = g(*root), g(*L), g(*R)
    w = (sum(L) * gl + sum(R) * grr) / sum(root)
    f = Fig(560, 250, 'tree-gini', 'tree-gini')
    def node(x, y, cnt, gv, tone):
        f.rect(x - 80, y, 160, 64, tone, rx=10)
        f.text(x, y + 18, f'이탈 {cnt[0]} · 유지 {cnt[1]}', 12.5, 'fg1' if tone != 'strong' else 'inv', 800)
        bw = 120; frac = cnt[0] / sum(cnt)
        f.rect(x - bw / 2, y + 30, bw * frac, 10, 'wrong', rx=2, sw=0.6, fill=V['wfg']); f.rect(x - bw / 2 + bw * frac, y + 30, bw * (1 - frac), 10, 'info', rx=2, sw=0.6, fill=V['ifg'])
        f.text(x, y + 52, f'지니 = {gv:.2f}', 11.5, 'fg2' if tone != 'strong' else 'inv', 700, mono=True)
    node(280, 12, root, gr, 'muted')
    node(130, 140, L, gl, 'point'); node(430, 140, R, grr, 'point')
    f.arrow(250, 78, 160, 136); f.arrow(310, 78, 400, 136)
    f.text(186, 104, '월 이용 < 10시간', 11, 'fg2', 700, 'end'); f.text(374, 104, '≥ 10시간', 11, 'fg2', 700, 'start')
    f.text(280, 228, f'가중 지니 = (20×{gl:.2f} + 20×{grr:.2f}) / 40 = {w:.2f}  →  지니 감소량 {gr - w:.2f}', 12, 'p600', 800)
    return f

@fig('logistic', '로지스틱 회귀 — S자 곡선', 'log(p/(1−p)) = β0 + β1x. 예: β0 = −4, β1 = 0.8이면 x = 5에서 p = 0.5. exp(β1) ≈ 2.23 → x가 1 늘 때 오즈가 2.23배.')
def _():
    b0, b1 = -4.0, 0.8
    xs = np.linspace(0, 10, 200); p = 1 / (1 + np.exp(-(b0 + b1 * xs)))
    f = Fig(560, 210, 'logistic', 'logistic')
    P = Panel(f, 70, 26, 440, 144, (0, 10), (0, 1))
    P.axes('x', 'p')
    for v in (0, 0.5, 1): f.text(P.x - 6, P.Y(v), f'{v:g}', 10.5, 'fg3', 400, 'end')
    for v in range(0, 11, 2): f.text(P.X(v), P.y + P.h + 12, str(v), 10, 'fg3')
    f.line(P.x, P.Y(0.5), P.X(5), P.Y(0.5), 'wfg', 1, '3 3'); f.line(P.X(5), P.Y(0.5), P.X(5), P.y + P.h, 'wfg', 1, '3 3')
    P.curve(xs, p, 'p600', 2.4)
    f.circle(P.X(5), P.Y(0.5), 4.5, 'wrong', stroke=V['wfg'])
    f.text(P.X(5) + 10, P.Y(0.5) + 14, 'x = −β0/β1 = 5 에서 p = 0.5', 11.5, 'wfg', 800, 'start')
    f.text(P.X(1.5), P.Y(0.85), '예측값은 항상 0~1 사이', 11, 'fg3', 600)
    return f

@fig('bag-boost', '배깅 vs 부스팅', '배깅은 병렬(붓스트랩 표본마다 따로 학습 → 투표), 부스팅은 순차(틀린 관측치에 가중치 ↑).')
def _():
    f = Fig(560, 250, 'bag-boost', 'bag-boost')
    f.text(140, 16, '배깅 Bagging — 분산 ↓', 13, 'p600', 800)
    f.box(90, 30, 100, 30, '원 데이터', None, 'muted', size=12)
    for i in range(3):
        x = 22 + i * 80
        f.box(x, 86, 70, 30, f'표본 {i + 1}', None, 'point', size=11)
        f.box(x, 136, 70, 30, f'모형 {i + 1}', None, 'soft', size=11)
        f.arrow(140, 62, x + 35, 84, color='fg4', sw=1.2); f.arrow(x + 35, 118, x + 35, 134, color='fg4', sw=1.2)
        f.arrow(x + 35, 168, 140, 190, color='fg4', sw=1.2)
    f.box(80, 192, 120, 30, '투표 · 평균', None, 'strong', size=12)
    f.text(140, 238, '랜덤포레스트 = 배깅 + 변수 무작위 선택', 10.5, 'fg3', 600)
    f.text(420, 16, '부스팅 Boosting — 편향 ↓', 13, 'p600', 800)
    for i in range(3):
        y = 36 + i * 62
        f.box(310, y, 90, 34, f'모형 {i + 1}', None, 'point' if i < 2 else 'soft', size=12)
        # 가중치 표시: 점 크기
        for k in range(5):
            r = 3 if (i == 0 or k not in (1, 3)) else 3 + 2.5 * i
            hot = bool(i and k in (1, 3)); f.circle(420 + k * 24, y + 17, r, 'card', sw=1, fill=V['wfg'] if hot else V['fg4'], stroke=V['wfg'] if hot else V['fg4'])
        if i < 2: f.arrow(355, y + 36, 355, y + 58, color='p500', sw=1.6, label='틀린 것 가중↑', lx=430, ly=y + 47, lsize=10.5, lcolor='wfg')
    f.box(310, 222, 230, 24, '가중 결합 (AdaBoost · GBM · XGBoost)', None, 'strong', size=11)
    return f

@fig('confusion', '혼동행렬과 평가 지표', '행 = 실제, 열 = 예측(문제마다 반대로 줄 수 있으니 먼저 확인). 정밀도는 예측 양성 열, 재현율은 실제 양성 행을 분모로.')
def _():
    TP, FN, FP, TN = 40, 10, 20, 130
    f = Fig(560, 270, 'confusion', 'confusion')
    x0, y0, cw, ch = 150, 50, 120, 70
    f.text(x0 + cw, 18, '예측', 12.5, 'fg3', 800)
    f.text(x0 + cw / 2, 38, 'Positive', 11.5, 'fg2', 700); f.text(x0 + cw * 1.5, 38, 'Negative', 11.5, 'fg2', 700)
    f.text(70, y0 + ch, '실제', 12.5, 'fg3', 800)
    f.text(x0 - 12, y0 + ch / 2, 'Positive', 11.5, 'fg2', 700, 'end'); f.text(x0 - 12, y0 + ch * 1.5, 'Negative', 11.5, 'fg2', 700, 'end')
    cells = [(0, 0, 'TP', TP, 'strong'), (1, 0, 'FN', FN, 'wrong'), (0, 1, 'FP', FP, 'wrong'), (1, 1, 'TN', TN, 'point')]
    for i, j, n, v, t in cells:
        f.rect(x0 + i * cw + 2, y0 + j * ch + 2, cw - 4, ch - 4, t, rx=6)
        c = 'inv' if t == 'strong' else 'wfg' if t == 'wrong' else 'p600'
        f.text(x0 + i * cw + cw / 2, y0 + j * ch + 26, n, 13, c, 800); f.text(x0 + i * cw + cw / 2, y0 + j * ch + 48, str(v), 16, c, 800, mono=True)
    # 정밀도: 예측 양성 열
    f.rect(x0 - 2, y0 - 4, cw + 4, ch * 2 + 8, 'card', rx=8, dash='5 3', sw=2, fill='none', stroke=V['ifg'])
    f.rect(x0 - 6, y0 - 2, cw * 2 + 12, ch + 4, 'card', rx=8, dash='2 3', sw=2, fill='none', stroke=V['wfg'])
    f.text(410, 70, '재현율(민감도)', 12, 'wfg', 800, 'start'); f.text(410, 88, f'TP/(TP+FN) = {TP / (TP + FN):.2f}', 11.5, 'wfg', 700, 'start', mono=True)
    f.text(x0 + cw / 2, y0 + ch * 2 + 20, f'정밀도 TP/(TP+FP) = {TP / (TP + FP):.3f}', 11.5, 'ifg', 800)
    f.text(410, 140, '특이도', 12, 'p600', 800, 'start'); f.text(410, 158, f'TN/(TN+FP) = {TN / (TN + FP):.3f}', 11.5, 'p600', 700, 'start', mono=True)
    acc = (TP + TN) / (TP + FN + FP + TN)
    f.text(280, 250, f'정확도 (TP+TN)/전체 = {acc:.2f}  ·  F1 = 2PR/(P+R) = {2 * (TP / (TP + FP)) * (TP / (TP + FN)) / ((TP / (TP + FP)) + (TP / (TP + FN))):.3f}', 12, 'fg1', 700)
    return f

@fig('roc', 'ROC 곡선과 AUC', 'x축 = 1 − 특이도(FPR), y축 = 민감도(TPR). 왼쪽 위로 붙을수록 좋은 모형, 대각선은 무작위(AUC 0.5).')
def _():
    f = Fig(560, 260, 'roc', 'roc')
    P = Panel(f, 150, 16, 220, 200, (0, 1), (0, 1))
    P.axes('1 − 특이도 (FPR)', None)
    f.text(P.x - 30, P.y + P.h / 2, '민감도\n(TPR)', 10.5, 'fg3', 600, 'end')
    xs = np.linspace(0, 1, 100)
    good = xs ** 0.25; mid = xs ** 0.6
    P.curve(xs, good, fill=V['p100'], close_to=0)
    P.curve(xs, good, 'p600', 2.4); P.curve(xs, mid, 'ifg', 2); P.curve([0, 1], [0, 1], 'fg4', 1.4, dash='5 4')
    auc_g = 1 / 1.25; auc_m = 1 / 1.6
    f.text(400, 60, f'좋은 모형 AUC ≈ {auc_g:.2f}', 12, 'p600', 800, 'start')
    f.text(400, 90, f'보통 모형 AUC ≈ {auc_m:.2f}', 12, 'ifg', 800, 'start')
    f.text(400, 120, '무작위 AUC = 0.5', 12, 'fg3', 800, 'start')
    f.text(400, 160, '완벽: (0, 1) 꼭짓점', 11, 'fg2', 600, 'start')
    for v in (0, 0.5, 1):
        f.text(P.X(v), P.y + P.h + 26, f'{v:g}', 10, 'fg3'); f.text(P.x - 6, P.Y(v), f'{v:g}', 10, 'fg3', 400, 'end')
    return f

@fig('distance', '거리 계산 — 유클리드 · 맨해튼 · 체비셰프', 'A(1, 1), B(4, 5): 가로 3, 세로 4. 유클리드 5, 맨해튼 7, 체비셰프 4.')
def _():
    f = Fig(560, 240, 'distance', 'distance')
    P = Panel(f, 40, 16, 220, 200, (0, 5.5), (0, 6))
    for v in range(0, 6):
        f.line(P.X(v), P.Y(0), P.X(v), P.Y(6), 'bsub', 1); f.text(P.X(v), P.Y(0) + 12, str(v), 10, 'fg3')
    for v in range(0, 7):
        f.line(P.X(0), P.Y(v), P.X(5.5), P.Y(v), 'bsub', 1); f.text(P.X(0) - 8, P.Y(v), str(v), 10, 'fg3', 400, 'end')
    A, B = (1, 1), (4, 5)
    f.path(f'M{P.X(1)},{P.Y(1)} L{P.X(4)},{P.Y(1)} L{P.X(4)},{P.Y(5)}', 'ifg', 2.4, dash='6 3')
    f.line(P.X(1), P.Y(1), P.X(4), P.Y(5), V['p600'], 2.6)
    for (x, y), n in ((A, 'A'), (B, 'B')):
        f.circle(P.X(x), P.Y(y), 6, 'strong'); f.text(P.X(x) - 12, P.Y(y) - 10, n, 13, 'fg1', 800)
    f.text(P.X(2.5), P.Y(1) + 12, '3', 11, 'ifg', 800); f.text(P.X(4) + 10, P.Y(3), '4', 11, 'ifg', 800)
    rows = [('유클리드', '√(3² + 4²)', '5', 'p600'), ('맨해튼', '|3| + |4|', '7', 'ifg'), ('체비셰프', 'max(3, 4)', '4', 'fg2'), ('민코프스키', '(Σ|d|ᵐ)^(1/m)', 'm=1 맨해튼, m=2 유클리드', 'fg3')]
    for i, (n, fm, v, c) in enumerate(rows):
        y = 40 + i * 44
        f.text(300, y, n, 13, c, 800, 'start'); f.text(300, y + 18, f'{fm} = {v}' if i < 3 else fm + '  ' + v, 11.5, 'fg2', 600, 'start', mono=i < 3)
    return f

@fig('dendrogram', '계층적 군집 — 덴드로그램', 'A(1,1) B(2,1) C(4,3) D(5,4), 최단연결법(R hclust 결과와 같음). 높이 = 합쳐질 때의 거리. 점선 높이에서 자르면 군집 2개.')
def _():
    pts = {'A': (1, 1), 'B': (2, 1), 'C': (4, 3), 'D': (5, 4)}
    d = lambda p, q: math.dist(pts[p], pts[q])
    hAB, hCD = d('A', 'B'), d('C', 'D'); hTop = min(d(p, q) for p in 'AB' for q in 'CD')
    f = Fig(560, 230, 'dendrogram', 'dendrogram')
    P = Panel(f, 70, 14, 300, 180, (0, 5), (0, 3.2))
    f.line(P.x, P.y, P.x, P.y + P.h, 'bstr', 1.2)
    for v in (0, 1, 2, 3): f.text(P.x - 6, P.Y(v), str(v), 10, 'fg3', 400, 'end')
    f.text(P.x - 30, P.y + P.h / 2, '높이', 10.5, 'fg3', 700)
    xs = {'A': 1, 'B': 2, 'C': 3, 'D': 4}
    def u(x1, x2, h1, h2, h, c='p600'):
        f.path(f'M{P.X(x1)},{P.Y(h1)} V{P.Y(h)} H{P.X(x2)} V{P.Y(h2)}', c, 2.2)
    u(1, 2, 0, 0, hAB); u(3, 4, 0, 0, hCD); u(1.5, 3.5, hAB, hCD, hTop, 'fg2')
    for n, x in xs.items(): f.text(P.X(x), P.y + P.h + 14, n, 13, 'fg1', 800)
    f.line(P.x, P.Y(2.0), P.x + P.w, P.Y(2.0), 'wfg', 1.4, '5 3'); f.text(P.x + P.w + 4, P.Y(2.0) - 2, '여기서 자르면 2개', 10.5, 'wfg', 700, 'start')
    for i, (lab, h) in enumerate([('A–B', hAB), ('C–D', hCD), ('{A,B}–{C,D}', hTop)]):
        f.text(470, 112 + i * 26, f'{lab}: {h:.3f}', 11.5, 'fg2', 700, mono=True)
    f.text(470, 86, '합병 높이', 12, 'p600', 800)
    return f

@fig('kmeans', 'k-평균 군집 — 반복 과정 (k = 2)', '① 중심 2개를 정하고 ② 가까운 중심에 배정 ③ 중심을 평균으로 옮김 → 배정이 안 바뀔 때까지 ②③ 반복.')
def _():
    data = np.array([[1, 2], [1.5, 1.2], [2.2, 2.4], [2.8, 1.6], [6, 5], [6.6, 6.1], [7.2, 5.2], [5.6, 6.4]])
    c0 = np.array([[1, 2], [2.8, 1.6]])
    def assign(c): return np.argmin(((data[:, None, :] - c[None]) ** 2).sum(-1), axis=1)
    a1 = assign(c0); c1 = np.array([data[a1 == k].mean(0) for k in range(2)])
    a2 = assign(c1); c2 = np.array([data[a2 == k].mean(0) for k in range(2)])
    f = Fig(560, 210, 'kmeans', 'kmeans')
    stages = [('① 초기 중심', None, c0), ('② 배정 → ③ 중심 이동', a1, c1), ('반복 후 수렴', a2, c2)]
    tones = ['strong', 'info']
    for k, (t, a, c) in enumerate(stages):
        P = Panel(f, 14 + k * 184, 30, 168, 140, (0, 8), (0, 7.5))
        f.rect(P.x, P.y, P.w, P.h, 'card', rx=6)
        for i, (x, y) in enumerate(data):
            f.circle(P.X(x), P.Y(y), 5, 'muted' if a is None else tones[a[i]], sw=1)
        for j, (x, y) in enumerate(c):
            f.path(f'M{P.X(x) - 7},{P.Y(y) - 7} L{P.X(x) + 7},{P.Y(y) + 7} M{P.X(x) - 7},{P.Y(y) + 7} L{P.X(x) + 7},{P.Y(y) - 7}', 'wfg', 3)
        f.text(P.x + P.w / 2, 18, t, 11.5, 'p600', 800)
    f.text(280, 194, '✕ = 군집 중심. 초기 중심에 따라 결과가 달라질 수 있고 이상값에 민감하다.', 11, 'fg3', 600)
    return f

@fig('dbscan', 'DBSCAN — 밀도 기반 군집', '반경 ε 안에 MinPts 이상이면 핵심점. 핵심점끼리 이어 군집을 만들고, 어디에도 안 닿는 점은 잡음(이상값)으로 남긴다. 군집 수를 미리 정하지 않는다.')
def _():
    f = Fig(560, 200, 'dbscan', 'dbscan')
    core = [(120, 90), (150, 70), (160, 110), (190, 90), (130, 125), (330, 80), (360, 100), (345, 125)]
    border = [(222, 70), (390, 135)]
    noise = [(260, 160), (470, 50)]
    f.circle(160, 110, 38, 'soft', sw=1.2, opacity=0.6)
    f.text(160, 160, 'ε', 13, 'p600', 800)
    f.line(160, 110, 196, 122, 'p600', 1.2, '3 2')
    for x, y in core: f.circle(x, y, 7, 'strong', sw=1)
    for x, y in border: f.circle(x, y, 7, 'point', sw=2)
    for x, y in noise: f.circle(x, y, 7, 'wrong', sw=2, stroke=V['wfg'])
    for i, (lab, tone) in enumerate([('핵심점 (ε 안에 MinPts 이상)', 'strong'), ('경계점 (핵심점의 이웃)', 'point'), ('잡음 (군집에 속하지 않음)', 'wrong')]):
        f.circle(30 + i * 180, 186, 6, tone, sw=1.8, stroke=V['wfg'] if tone == 'wrong' else None); f.text(42 + i * 180, 186, lab, 10.5, 'fg2', 600, 'start')
    f.text(155, 30, '군집 1', 12, 'p600', 800); f.text(355, 40, '군집 2', 12, 'p600', 800)
    return f

@fig('assoc-venn', '연관규칙 지표 — 우유 → 빵', '거래 5건: 우유 4건, 빵 4건, 둘 다 3건. 신뢰도는 높아 보여도 향상도 < 1이면 우유 구매가 빵 구매를 오히려 줄인다.')
def _():
    n, A, B, AB = 5, 4, 4, 3
    sup, conf, lift = AB / n, AB / A, (AB / A) / (B / n)
    f = Fig(560, 230, 'assoc-venn', 'assoc-venn')
    f.rect(16, 16, 250, 190, 'card', rx=10)
    f.text(30, 32, f'전체 거래 {n}건', 11, 'fg3', 700, 'start')
    f.circle(110, 112, 64, 'info', opacity=0.55); f.circle(172, 112, 64, 'point', opacity=0.55)
    f.text(80, 112, f'{A - AB}', 15, 'ifg', 800); f.text(141, 112, f'{AB}', 18, 'fg1', 800); f.text(204, 112, f'{B - AB}', 15, 'p600', 800)
    f.text(96, 190, f'우유 {A}', 12, 'ifg', 800); f.text(188, 190, f'빵 {B}', 12, 'p600', 800)
    rows = [('지지도', 'P(우유∩빵)', f'{AB}/{n} = {sup:.2f}'), ('신뢰도', 'P(빵 | 우유)', f'{AB}/{A} = {conf:.2f}'), ('향상도', '신뢰도 / P(빵)', f'{conf:.2f}/{B / n:.2f} = {lift:.4f}')]
    for i, (a, b, c) in enumerate(rows):
        y = 40 + i * 56
        f.text(290, y, a, 13.5, 'p600' if i < 2 else 'wfg', 800, 'start')
        f.text(360, y, b, 11.5, 'fg3', 600, 'start')
        f.text(290, y + 22, c, 13, 'fg1' if i < 2 else 'wfg', 800, 'start', mono=True)
    f.text(400, 212, '향상도 1 = 독립 · > 1 양의 관계 · < 1 음의 관계', 11, 'fg2', 700)
    return f
