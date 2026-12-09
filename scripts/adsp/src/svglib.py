"""이론 도식용 SVG 헬퍼.

색은 사이트 디자인 토큰(src/index.css)의 CSS 변수를 쓰고, 변수가 없을 때를 위해 라이트 테마 값을 대체값으로 둔다.
그래서 사이트 안에서는 라이트/다크 테마를 자동으로 따르고, 단독으로 열어도 보인다.
"""
from xml.sax.saxutils import escape

V = {
    'card': 'var(--bg-card,#FFFFFF)', 'muted': 'var(--bg-muted,#F3F5F3)', 'code': 'var(--bg-code,#EEF1EE)',
    'p600': 'var(--point-600,#2E7D32)', 'p500': 'var(--point-500,#4CAF50)', 'p300': 'var(--point-300,#A5D6A7)',
    'p100': 'var(--point-100,#EBF5EC)', 'p050': 'var(--point-050,#F0F7F1)',
    'fg1': 'var(--fg-1,#1F2320)', 'fg2': 'var(--fg-2,#333333)', 'fg3': 'var(--fg-3,#6B7280)', 'fg4': 'var(--fg-4,#9CA3AF)',
    'inv': 'var(--fg-inverse,#FFFFFF)',
    'bsub': 'var(--border-subtle,#EEF1EE)', 'bdef': 'var(--border-default,#E5E7EB)', 'bstr': 'var(--border-strong,#D1D5DB)',
    'wfg': 'var(--wrong-fg,#A9562E)', 'wbg': 'var(--wrong-bg,#FCEEE5)', 'wbd': 'var(--wrong-border,#F1D6C1)',
    'ifg': 'var(--info-fg,#2F5D80)', 'ibg': 'var(--info-bg,#E9F0F6)',
    'cfg': 'var(--correct-fg,#256B29)', 'cbg': 'var(--correct-bg,#E6F3E7)', 'cbd': 'var(--correct-border,#BFDFC2)',
}
# 톤: (채움, 테두리, 글자)
TONE = {
    'point': (V['p050'], V['p500'], V['p600']),
    'strong': (V['p600'], V['p600'], V['inv']),
    'soft': (V['p100'], V['p300'], V['p600']),
    'muted': (V['muted'], V['bstr'], V['fg2']),
    'card': (V['card'], V['bdef'], V['fg2']),
    'wrong': (V['wbg'], V['wbd'], V['wfg']),
    'info': (V['ibg'], V['ifg'], V['ifg']),
}

def _a(**kw):
    out = []
    for k, v in kw.items():
        if v is None: continue
        k = k.rstrip('_').replace('_', '-')
        out.append(f'{k}="{v}"')
    return ' '.join(out)

class Fig:
    def __init__(self, w, h, title='', fid='f'):
        self.w, self.h, self.title, self.fid = w, h, title, fid
        self.els = []
        self._mk = False

    # ── 기본 도형 ──
    def rect(self, x, y, w, h, tone='card', rx=10, dash=None, sw=1.4, fill=None, stroke=None):
        f, s, _ = TONE[tone]
        st = f'fill:{fill or f};stroke:{stroke or s};stroke-width:{sw}' + (f';stroke-dasharray:{dash}' if dash else '')
        self.els.append(f'<rect {_a(x=x, y=y, width=w, height=h, rx=rx)} style="{st}"/>')

    def text(self, x, y, s, size=13, color='fg2', weight=400, anchor='middle', italic=False, mono=False):
        c = V.get(color, color)
        fam = 'var(--font-mono,monospace)' if mono else 'var(--font-sans,sans-serif)'
        st = f'fill:{c};font-size:{size}px;font-weight:{weight};font-family:{fam}' + (';font-style:italic' if italic else '')
        lines = s.split('\n') if isinstance(s, str) else s
        lh = size * 1.32
        y0 = y - (len(lines) - 1) * lh / 2
        for i, ln in enumerate(lines):
            self.els.append(f'<text {_a(x=x, y=round(y0 + i * lh, 1), text_anchor=anchor, dominant_baseline="central")} style="{st}">{escape(ln)}</text>')

    def box(self, x, y, w, h, label, sub=None, tone='point', size=14, subsize=11.5, rx=10, dash=None, weight=700):
        self.rect(x, y, w, h, tone, rx=rx, dash=dash)
        _, _, tc = TONE[tone]
        if sub:
            nl = len(label.split('\n')); ns = len(sub.split('\n'))
            tot = nl * size * 1.32 + ns * subsize * 1.32 + 2
            ty = y + h / 2 - tot / 2 + nl * size * 1.32 / 2
            sy = ty + nl * size * 1.32 / 2 + 2 + ns * subsize * 1.32 / 2
            self.text(x + w / 2, ty, label, size, tc, weight)
            self.text(x + w / 2, sy, sub, subsize, 'fg3' if tone not in ('strong',) else 'inv')
        else:
            self.text(x + w / 2, y + h / 2, label, size, tc, weight)

    def line(self, x1, y1, x2, y2, color='fg4', sw=1.5, dash=None):
        st = f'stroke:{V.get(color, color)};stroke-width:{sw};fill:none' + (f';stroke-dasharray:{dash}' if dash else '')
        self.els.append(f'<line {_a(x1=x1, y1=y1, x2=x2, y2=y2)} style="{st}"/>')

    def path(self, d, color='fg4', sw=1.5, fill='none', dash=None, arrow=False, opacity=None):
        st = f'stroke:{V.get(color, color) if color else "none"};stroke-width:{sw};fill:{V.get(fill, fill)}' + (f';stroke-dasharray:{dash}' if dash else '') + (f';opacity:{opacity}' if opacity else '')
        mk = f' marker-end="url(#ah-{self.fid})"' if arrow else ''
        if arrow: self._mk = True
        self.els.append(f'<path d="{d}" style="{st}"{mk}/>')

    def arrow(self, x1, y1, x2, y2, label=None, color='fg3', sw=1.6, dash=None, lx=None, ly=None, lsize=11.5, lcolor='fg3', curve=0):
        if curve:
            mx, my = (x1 + x2) / 2, (y1 + y2) / 2
            dx, dy = x2 - x1, y2 - y1
            cx, cy = mx - dy * curve, my + dx * curve
            self.path(f'M{x1},{y1} Q{cx},{cy} {x2},{y2}', color, sw, dash=dash, arrow=True)
        else:
            self.path(f'M{x1},{y1} L{x2},{y2}', color, sw, dash=dash, arrow=True)
        if label:
            self.text(lx if lx is not None else (x1 + x2) / 2, ly if ly is not None else (y1 + y2) / 2 - 9, label, lsize, lcolor, 600)

    def circle(self, cx, cy, r, tone='point', sw=1.4, fill=None, stroke=None, opacity=None):
        f, s, _ = TONE[tone]
        st = f'fill:{fill or f};stroke:{stroke or s};stroke-width:{sw}' + (f';fill-opacity:{opacity}' if opacity else '')
        self.els.append(f'<circle {_a(cx=cx, cy=cy, r=r)} style="{st}"/>')

    def poly(self, pts, tone='point', sw=1.4, fill=None, stroke=None, opacity=None):
        f, s, _ = TONE[tone]
        st = f'fill:{fill or f};stroke:{stroke or s};stroke-width:{sw}' + (f';fill-opacity:{opacity}' if opacity else '')
        p = ' '.join(f'{x},{y}' for x, y in pts)
        self.els.append(f'<polygon points="{p}" style="{st}"/>')

    def pill(self, x, y, label, tone='strong', size=11, padx=8, h=20):
        w = len(label) * size * 0.62 + padx * 2 + sum(0.35 * size for ch in label if ord(ch) > 0x1100)
        self.rect(x - w / 2, y - h / 2, w, h, tone, rx=h / 2, sw=1)
        self.text(x, y, label, size, TONE[tone][2], 700)
        return w

    def svg(self):
        defs = ''
        if self._mk:
            defs = (f'<defs><marker id="ah-{self.fid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
                    f'<path d="M0,0 L10,5 L0,10 z" style="fill:{V["fg3"]}"/></marker></defs>')
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="100%" '
                f'style="max-width:{self.w}px;display:block;margin:0 auto" role="img" aria-label="{escape(self.title)}">')
        return head + f'<title>{escape(self.title)}</title>' + defs + ''.join(self.els) + '</svg>'
