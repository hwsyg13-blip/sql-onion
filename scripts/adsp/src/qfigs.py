"""문항용 그림(인라인 SVG).

실제 시험에서 그림·그래프를 보고 푸는 형태로 나온 문항(다출처 교차검증 자료 기준)에
우리 데이터로 그린 그림을 붙인다. 문항 references 의 'html' 블록으로 들어가며,
색은 사이트 디자인 토큰 CSS 변수라 라이트/다크 테마를 따른다.

common.save() 가 저장 직전에 apply() 를 불러 references 를 고친다.
"""
import math
import numpy as np
from svglib import Fig, V

class P:
    """데이터 좌표 → SVG 좌표"""
    def __init__(self, f, x, y, w, h, xr, yr):
        self.f, self.x, self.y, self.w, self.h, self.xr, self.yr = f, x, y, w, h, xr, yr
    def X(self, v): return self.x + (v - self.xr[0]) / (self.xr[1] - self.xr[0]) * self.w
    def Y(self, v): return self.y + self.h - (v - self.yr[0]) / (self.yr[1] - self.yr[0]) * self.h
    def frame(self, xt, yt, xlabel, ylabel, xfmt=str, yfmt=str):
        f = self.f
        f.line(self.x, self.y + self.h, self.x + self.w, self.y + self.h, 'bstr', 1.2)
        f.line(self.x, self.y, self.x, self.y + self.h, 'bstr', 1.2)
        for t in xt:
            f.line(self.X(t), self.y + self.h, self.X(t), self.y + self.h + 4, 'bstr', 1)
            f.text(self.X(t), self.y + self.h + 14, xfmt(t), 10.5, 'fg3')
        for t in yt:
            f.line(self.x - 4, self.Y(t), self.x, self.Y(t), 'bstr', 1)
            f.text(self.x - 7, self.Y(t), yfmt(t), 10.5, 'fg3', anchor='end')
        f.text(self.x + self.w / 2, self.y + self.h + 32, xlabel, 11, 'fg3', 600)
        f.text(self.x - 4, self.y - 14, ylabel, 11, 'fg3', 600, anchor='start')
    def dots(self, xs, ys, r=3.4):
        for a, b in zip(xs, ys):
            self.f.circle(self.X(a), self.Y(b), r, 'strong', sw=1, fill=V['p500'], stroke=V['p600'], opacity=0.75)

# ── 데이터 (verify-adsp.py 가 같은 값으로 수치를 검사한다) ──
BOX48 = [12, 15, 17, 18, 18, 20, 21, 22, 23, 25, 26, 28, 45]

def resid48():
    rng = np.random.default_rng(4829)
    fit = np.sort(rng.uniform(5, 95, 70))
    res = 0.012 * (fit - 50) ** 2 - 9 + rng.normal(0, 3.2, 70)
    return fit, res

def tv50():
    """TV 광고비(백만 원)와 매출액(억 원), 30개 지역. 피어슨 r 이 0.79 로 반올림되도록 고정."""
    rng = np.random.default_rng(5034)
    x = np.round(rng.uniform(10, 300, 30), 0)
    e = rng.normal(0, 1, 30)
    e = e - np.polyval(np.polyfit(x, e, 1), x)          # x 와 무상관인 잡음
    sx = np.std(x)
    r = 0.79
    k = 0.05 * sx * math.sqrt(1 - r * r) / (r * np.std(e))  # 기울기 0.05 기준으로 r 을 맞춘다
    y = np.round(7 + 0.05 * x + k * e, 1)
    return x, y

ACF50 = [0.464, -0.094, -0.251, -0.178, -0.092, -0.046, 0.049, 0.063]
PACF50 = [0.464, -0.395, -0.009, -0.074, -0.068, -0.046, 0.072, -0.060]
LIM50 = 0.139

def s51():
    x = np.arange(-5, 5.01, .5); y = 1 / (1 + np.exp(-1.5 * x))
    return x, y

# ── 그림 ──
def f48_21():
    x = np.array(BOX48, float)
    q1, med, q3 = np.quantile(x, [.25, .5, .75]); iqr = q3 - q1
    hi = q3 + 1.5 * iqr
    inside = x[x <= hi]
    f = Fig(540, 170, '주간 학습 시간 상자그림', 'q48-21')
    p = P(f, 40, 30, 470, 80, (10, 47), (0, 1))
    f.line(40, 120, 510, 120, 'bstr', 1.2)
    for t in range(10, 46, 5):
        f.line(p.X(t), 120, p.X(t), 124, 'bstr', 1); f.text(p.X(t), 135, str(t), 10.5, 'fg3')
    f.text(275, 155, '주간 학습 시간(시간)', 11, 'fg3', 600)
    yc = 70
    f.line(p.X(inside.min()), yc, p.X(q1), yc, 'fg3', 1.5); f.line(p.X(q3), yc, p.X(inside.max()), yc, 'fg3', 1.5)
    for v in (inside.min(), inside.max()): f.line(p.X(v), yc - 12, p.X(v), yc + 12, 'fg3', 1.5)
    f.rect(p.X(q1), yc - 24, p.X(q3) - p.X(q1), 48, 'soft', rx=3, sw=1.6)
    f.line(p.X(med), yc - 24, p.X(med), yc + 24, 'p600', 3)
    f.circle(p.X(45), yc, 5, 'card', sw=1.8, fill=V['card'], stroke=V['fg2'])
    return f.svg()

def f48_29():
    fit, res = resid48()
    f = Fig(540, 280, '잔차도(Residuals vs Fitted)', 'q48-29')
    p = P(f, 56, 34, 450, 190, (0, 100), (-16, 22))
    p.frame(range(0, 101, 20), range(-15, 21, 5), '적합값(fitted)', '잔차(residual)')
    f.line(p.x, p.Y(0), p.x + p.w, p.Y(0), 'bstr', 1, '4 3')
    p.dots(fit, res, 3.2)
    return f.svg()

def f49_38():
    q1, q3 = 40, 60; iqr = q3 - q1
    f = Fig(560, 190, '이상값 울타리', 'q49-38')
    p = P(f, 30, 30, 500, 100, (-40, 140), (0, 1))
    f.line(30, 140, 530, 140, 'bstr', 1.2)
    for t in range(-40, 141, 20):
        f.line(p.X(t), 140, p.X(t), 144, 'bstr', 1); f.text(p.X(t), 155, str(t), 10.5, 'fg3')
    f.rect(p.X(q1), 70, p.X(q3) - p.X(q1), 28, 'soft', rx=3, sw=1.4)
    f.text(p.X(50), 84, 'Q1~Q3', 10.5, 'p600', 700)
    f.line(p.X(q1), 62, p.X(q3), 62, 'ifg', 1.4); f.text(p.X(50), 52, 'IQR', 10.5, 'ifg', 700)
    for v in (-25, 5, 95, 130):
        f.circle(p.X(v), 84, 4.5, 'card', sw=1.8, fill=V['card'], stroke=V['fg2'])
        f.text(p.X(v), 128, str(v), 10.5, 'fg2', 700)
    f.text(280, 176, '울타리(Q1 − 3×IQR, Q3 + 3×IQR)는 직접 구해 본다.', 10.5, 'fg3')
    return f.svg()

def f49_47():
    f = Fig(540, 150, '1차원 데이터와 현재 군집', 'q49-47')
    p = P(f, 30, 30, 480, 60, (0, 15), (0, 1))
    f.line(30, 100, 510, 100, 'bstr', 1.2)
    for t in range(0, 16):
        f.line(p.X(t), 100, p.X(t), 104, 'bstr', 1)
        if t % 1 == 0: f.text(p.X(t), 115, str(t), 10, 'fg4')
    for grp in ([1, 3], [6], [12, 14]):
        a, b = p.X(min(grp)) - 16, p.X(max(grp)) + 16
        f.rect(a, 46, b - a, 40, 'soft', rx=20, sw=1.4)
        f.text((a + b) / 2, 34, '{' + ', '.join(map(str, grp)) + '}', 11.5, 'p600', 700)
        for v in grp: f.circle(p.X(v), 66, 6, 'strong', sw=1, fill=V['p600'], stroke=V['p600'])
    f.text(270, 138, '각 군집의 평균에서 떨어진 정도(오차제곱합)를 비교해 본다.', 10.5, 'fg3')
    return f.svg()

def f49_48():
    f = Fig(420, 330, '두 점 사이의 거리', 'q49-48')
    p = P(f, 50, 24, 300, 260, (0, 10), (0, 10))
    for t in range(0, 11):
        f.line(p.X(t), p.y, p.X(t), p.y + p.h, 'bsub', 1); f.line(p.x, p.Y(t), p.x + p.w, p.Y(t), 'bsub', 1)
    p.frame(range(0, 11, 2), range(0, 11, 2), 'x', 'y')
    ax, ay, bx, by = 1, 1, 7, 9
    f.path(f'M{p.X(ax)},{p.Y(ay)} L{p.X(bx)},{p.Y(ay)} L{p.X(bx)},{p.Y(by)}', 'ifg', 2.4, dash='6 4')
    f.line(p.X(ax), p.Y(ay), p.X(bx), p.Y(by), 'p600', 2.4)
    f.text((p.X(ax) + p.X(bx)) / 2, p.Y(ay) + 13, '가로 6', 10.5, 'ifg', 700)
    f.text(p.X(bx) + 8, (p.Y(ay) + p.Y(by)) / 2, '세로 8', 10.5, 'ifg', 700, anchor='start')
    f.text((p.X(ax) + p.X(bx)) / 2 - 16, (p.Y(ay) + p.Y(by)) / 2 - 10, '직선', 10.5, 'p600', 700, anchor='end')
    for (x, y, nm) in ((ax, ay, '(1, 1)'), (bx, by, '(7, 9)')):
        f.circle(p.X(x), p.Y(y), 5.5, 'strong', sw=1, fill=V['p600'], stroke=V['p600'])
        f.text(p.X(x) - 8, p.Y(y) - 12, nm, 11, 'fg1', 700, anchor='end' if x == ax else 'middle')
    return f.svg()

def f50_34():
    x, y = tv50()
    f = Fig(540, 290, 'TV 광고비와 매출액 산점도', 'q50-34')
    p = P(f, 56, 34, 450, 200, (0, 320), (0, 30))
    p.frame(range(0, 321, 80), range(0, 31, 10), 'TV 광고비(백만 원)', '매출액(억 원)')
    p.dots(x, y)
    return f.svg()

def f50_47():
    f = Fig(560, 230, 'ACF와 PACF', 'q50-47')
    for k, (vals, name, x0) in enumerate(((ACF50, 'ACF', 50), (PACF50, 'PACF', 320))):
        p = P(f, x0, 34, 210, 140, (0.4, 8.6), (-0.5, 0.6))
        f.line(p.x, p.y, p.x, p.y + p.h, 'bstr', 1.2)
        f.line(p.x, p.Y(0), p.x + p.w, p.Y(0), 'bstr', 1.2)
        for t in (-0.4, 0, 0.4):
            f.text(p.x - 6, p.Y(t), f'{t:g}', 10, 'fg3', anchor='end')
        for s in (LIM50, -LIM50):
            f.line(p.x, p.Y(s), p.x + p.w, p.Y(s), 'ifg', 1.2, '5 3')
        for i, v in enumerate(vals, start=1):
            out = abs(v) > LIM50
            f.line(p.X(i), p.Y(0), p.X(i), p.Y(v), 'p600' if out else 'fg4', 5 if out else 4)
            f.text(p.X(i), p.y + p.h + 12, str(i), 10, 'fg3')
        f.text(p.x + p.w / 2, p.y - 14, name, 12, 'fg1', 700)
        f.text(p.x + p.w / 2, p.y + p.h + 28, '시차(lag)', 10.5, 'fg3', 600)
    f.text(280, 220, '파란 점선: 95% 신뢰한계 ±0.139', 10.5, 'ifg', 600)
    return f.svg()

def f51_35():
    x, y = s51()
    f = Fig(540, 270, 'S자 곡선 산점도', 'q51-35')
    p = P(f, 56, 34, 450, 180, (-5.5, 5.5), (-0.05, 1.05))
    p.frame(range(-5, 6, 1), [0, 0.5, 1], 'x', 'y', yfmt=lambda t: f'{t:g}')
    xs = np.linspace(-5, 5, 101)
    b1, b0 = np.polyfit(x, y, 1)
    xa = max(-5.5, (-0.05 - b0) / b1); xb = min(5.5, (1.05 - b0) / b1)
    f.line(p.X(xa), p.Y(b0 + xa * b1), p.X(xb), p.Y(b0 + xb * b1), 'fg4', 1.4, '5 4')
    p.dots(x, y)
    lx = -2.4
    f.text(p.X(lx) - 6, p.Y(b0 + lx * b1) - 14, '직선 적합', 10, 'fg3', 600, anchor='end')
    return f.svg()

def f51_50():
    f = Fig(460, 220, '군집 {A, B}와 관측치 C', 'q51-50')
    A, B, C = (110, 80), (120, 150), (360, 110)
    f.rect(70, 44, 92, 140, 'soft', rx=40, sw=1.4)
    f.text(116, 32, '군집 {A, B}', 11.5, 'p600', 700)
    f.line(*A, *C, 'ifg', 2, '6 4'); f.line(*B, *C, 'wfg', 2, '6 4')
    f.text((A[0] + C[0]) / 2, (A[1] + C[1]) / 2 - 12, 'd(A, C) = 4', 11.5, 'ifg', 700)
    f.text((B[0] + C[0]) / 2, (B[1] + C[1]) / 2 + 16, 'd(B, C) = 7', 11.5, 'wfg', 700)
    for (x, y), nm in ((A, 'A'), (B, 'B'), (C, 'C')):
        f.circle(x, y, 15, 'strong', sw=1, fill=V['p600'], stroke=V['p600'])
        f.text(x, y, nm, 12.5, 'inv', 700)
    f.text(230, 206, '선 길이는 실제 거리 비율과 다르다.', 10.5, 'fg3')
    return f.svg()

BOX47 = dict(lo=40, q1=60, med=75, q3=80, hi=88, out=[22])
EV47 = [3.310, 2.393, 1.712, 0.997, 0.360, 0.300, 0.277, 0.244, 0.220, 0.186]

def f47_29():
    b = BOX47
    f = Fig(540, 170, '수학 점수 상자그림', 'q47-29')
    p = P(f, 40, 30, 470, 80, (15, 95), (0, 1))
    f.line(40, 120, 510, 120, 'bstr', 1.2)
    for t in range(20, 91, 10):
        f.line(p.X(t), 120, p.X(t), 124, 'bstr', 1); f.text(p.X(t), 135, str(t), 10.5, 'fg3')
    f.text(275, 155, '수학 점수(점)', 11, 'fg3', 600)
    yc = 70
    f.line(p.X(b['lo']), yc, p.X(b['q1']), yc, 'fg3', 1.5); f.line(p.X(b['q3']), yc, p.X(b['hi']), yc, 'fg3', 1.5)
    for v in (b['lo'], b['hi']): f.line(p.X(v), yc - 12, p.X(v), yc + 12, 'fg3', 1.5)
    f.rect(p.X(b['q1']), yc - 24, p.X(b['q3']) - p.X(b['q1']), 48, 'soft', rx=3, sw=1.6)
    f.line(p.X(b['med']), yc - 24, p.X(b['med']), yc + 24, 'p600', 3)
    for v in b['out']: f.circle(p.X(v), yc, 5, 'card', sw=1.8, fill=V['card'], stroke=V['fg2'])
    return f.svg()

def f47_46():
    f = Fig(540, 280, '스크리 도표', 'q47-46')
    p = P(f, 56, 34, 450, 190, (0.5, 10.5), (0, 3.6))
    p.frame(range(1, 11), [0, 1, 2, 3], '주성분 번호', '고유값', yfmt=lambda t: f'{t:g}')
    f.line(p.x, p.Y(1), p.x + p.w, p.Y(1), 'ifg', 1.2, '5 3')
    f.text(p.x + p.w - 4, p.Y(1) - 9, '고유값 = 1', 10.5, 'ifg', 600, anchor='end')
    pts = [(p.X(i), p.Y(v)) for i, v in enumerate(EV47, start=1)]
    f.path('M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts), 'p600', 1.8)
    p.dots(range(1, 11), EV47, 3.8)
    return f.svg()

ROC46 = [(0, 0), (0.2, 0.6), (0.5, 0.8), (1, 1)]

def f46_43():
    f = Fig(380, 340, 'ROC 곡선', 'q46-43')
    p = P(f, 60, 34, 270, 250, (0, 1), (0, 1))
    p.frame([0, 0.2, 0.5, 1], [0, 0.6, 0.8, 1], 'FPR (1 − 특이도)', 'TPR (민감도)', xfmt=lambda t: f'{t:g}', yfmt=lambda t: f'{t:g}')
    f.line(p.X(0), p.Y(0), p.X(1), p.Y(1), 'fg4', 1.2, '5 3')
    f.text(p.X(0.72), p.Y(0.6), '무작위 분류', 10.5, 'fg3', anchor='start')
    pts = [(p.X(a), p.Y(b)) for a, b in ROC46]
    f.path('M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts), 'p600', 2)
    p.dots([a for a, _ in ROC46], [b for _, b in ROC46], 3.8)
    return f.svg()

# 덴드로그램: (왼쪽, 오른쪽, 높이). 잎은 a~g 순서
DEN45 = [('a', 'b', 0.4), ('d', 'e', 0.6), ('f', 'g', 0.9), ('c', 'de', 1.2), ('ab', 'cde', 2.1), ('abcde', 'fg', 3.0)]

def f45_44():
    f = Fig(460, 300, '덴드로그램', 'q45-44')
    p = P(f, 56, 30, 370, 220, (-0.5, 6.5), (0, 3.3))
    f.line(p.x, p.y, p.x, p.y + p.h, 'bstr', 1.2)
    for t in [0, 1, 2, 3]:
        f.line(p.x - 4, p.Y(t), p.x, p.Y(t), 'bstr', 1)
        f.text(p.x - 7, p.Y(t), str(t), 10.5, 'fg3', anchor='end')
    f.text(p.x - 4, p.y - 14, 'Height', 11, 'fg3', 600, anchor='start')
    pos = {c: (i, 0.0) for i, c in enumerate('abcdefg')}
    for a, b, h in DEN45:
        (xa, ya), (xb, yb) = pos[a], pos[b]
        f.line(p.X(xa), p.Y(ya), p.X(xa), p.Y(h), 'p600', 1.8)
        f.line(p.X(xb), p.Y(yb), p.X(xb), p.Y(h), 'p600', 1.8)
        f.line(p.X(xa), p.Y(h), p.X(xb), p.Y(h), 'p600', 1.8)
        pos[a + b] = ((xa + xb) / 2, h)
    for c in 'abcdefg':
        f.text(p.X(pos[c][0]), p.Y(0) + 16, c, 12, 'fg2', 600)
    f.line(p.x, p.Y(1.5), p.x + p.w, p.Y(1.5), 'fg3', 1.3, '6 4')
    f.text(p.x + p.w, p.Y(1.5) - 8, 'Height = 1.5', 10.5, 'fg3', 600, anchor='end')
    return f.svg()

def H(svg, caption):
    return {'type': 'html', 'html': svg, 'caption': caption}

# (회차, 번호) → (방식, 만드는 함수, 캡션). 방식: append | prepend | replace(첫 ascii 를 바꿈)
SPEC = {
    (48, 21): ('prepend', f48_21, '그림: 위 데이터의 상자그림'),
    (48, 29): ('replace', f48_29, '그림: 잔차도'),
    (49, 38): ('append', f49_38, '그림: 사분위 범위와 관측값 위치'),
    (49, 47): ('append', f49_47, '그림: 현재 군집'),
    (49, 48): ('append', f49_48, '그림: 두 점과 경로'),
    (50, 34): ('append', f50_34, '그림: 지역별 TV 광고비와 매출액 (30개 지역)'),
    (50, 47): ('prepend', f50_47, '그림: ACF·PACF 막대그래프'),
    (51, 35): ('prepend', f51_35, '그림: 데이터 산점도'),
    (51, 50): ('append', f51_50, '그림: 거리 관계'),
    (47, 29): ('append', f47_29, '그림: 수학 점수 상자그림 (30명)'),
    (45, 44): ('append', f45_44, '그림: 덴드로그램 (점선: Height = 1.5)'),
    (46, 43): ('prepend', f46_43, '그림: ROC 곡선 (회색 점선: 무작위 분류)'),
    (47, 46): ('prepend', f47_46, '그림: 스크리 도표 (파란 점선: 고유값 1)'),
}

def apply(rnd, qs):
    for q in qs:
        key = (rnd, q['number'])
        if key not in SPEC: continue
        mode, fn, cap = SPEC[key]
        ref = H(fn(), cap)
        refs = list(q.get('references', []))
        if mode == 'append': refs.append(ref)
        elif mode == 'prepend': refs.insert(0, ref)
        else:
            i = next(i for i, r in enumerate(refs) if r['type'] == 'ascii')
            refs[i] = ref
        q['references'] = refs
    return qs
