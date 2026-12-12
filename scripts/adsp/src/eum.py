"""'~다.' 문장 끝을 '~음/~함' 체로 바꾼다."""
import re
B, L, T = 0xAC00, 21*28, 28
def dec(ch):
    c = ord(ch) - B
    if not 0 <= c < 11172: return None
    return c // L, (c % L) // T, c % T
def comp(i, m, f): return chr(B + i*L + m*T + f)
JM_N, JM_M, JM_B, JM_RH = 4, 16, 17, 8   # ㄴ ㅁ ㅂ ㄹ
ADJ_VOWEL = set('크싸쁘르리프하되')  # 크다·싸다·나쁘다·다르다·느리다·아프다 등 (모음 끝 용언)
COPULA_EXC = {'아니'}
B_IRR = set('롭렵쉽깝겁볍갑엽맵춥덥')
def pred(w):
    """w: '다' 로 끝나는 어절(마침표 없음) → 명사형"""
    if w == '이다': return '임'
    if w.endswith(')다'): return w[:-1] + '임'
    if w.endswith('든다'): return w[:-2] + '듦'
    if w.endswith('돈다'): return w[:-2] + '돎'
    if w.endswith('아니다'): return w[:-3] + '아님'
    if w.endswith('이다') and len(w) > 2: return w[:-2] + '임'
    if w.endswith('는다'): return w[:-2] + '음'
    st = w[:-1]
    if not st: return w
    last = st[-1]; d = dec(last)
    if d is None: return st + '임'
    i, m, f = d
    if f == JM_N:   # ㄴ다: 나온다 → 나옴
        return st[:-1] + comp(i, m, JM_M)
    if f == 0:
        if last in ADJ_VOWEL and len(st) >= 1: return st[:-1] + comp(i, m, JM_M)
        return st + '임'   # 명사+다(서술격 생략): 데이터다 → 데이터임
    if f == JM_B and last in B_IRR:   # 쉽다 → 쉬움
        return st[:-1] + comp(i, m, 0) + '움'
    if f == JM_RH:  # 길다 → 김
        return st[:-1] + comp(i, m, JM_M)
    return st + '음'   # 많다 → 많음, 있다 → 있음, 했다 → 했음
SENT = re.compile(r'([^\s"“(]*?)다((?:\s*\([^()]*\))?)(\.?)(?=\s|$|")')
def convert(text):
    out = []; changed = False
    parts = re.split(r'(?<=다\.)\s+|(?<=다\))\.\s+', text.strip())
    res = []
    for p in parts:
        m = re.search(r'(\S*?다)((?:\s*\([^()]*\))?)\.?$', p)
        if m and not p.endswith('다고') :
            w = m.group(1)
            # 따옴표·괄호로 시작하는 어절은 앞부분 유지
            pre = ''
            mm = re.match(r'^(.*["”])([^"”]*다)$', w)
            if mm: pre, w = mm.group(1), mm.group(2)
            new = pre + pred(w) + m.group(2)
            p = p[:m.start()] + new
        res.append(p.rstrip('.'))
    return '. '.join(res)
if __name__ == '__main__':
    for t in ['센서가 자동으로 쌓는 숫자도 정량적 데이터다. "자동 수집 = 비정형"이 아니다.', 'JSON·XML·웹 로그는 반정형이다. 비정형으로 고르면 틀린다.',
              '회귀분석, 시계열, 군집분석, 인공신경망 순으로 많다. 정의보다 출력·계산을 묻는 비중이 높다', '가운데 0선 주위로 고르게 흩어져야 정상. 패턴이 보이면 가정 위반이다.',
              '임계값을 오른쪽으로 옮기면 α는 줄고 β는 커진다. 둘을 동시에 줄이려면 표본 수를 늘린다.', '이상값에 민감하다', '계산이 쉽다', '결과가 다르다', '평균을 쓴다(예: 3개).']:
        print(convert(t))


# ── 이론 본문용: 기본 변환 + 보정 ──
_FIX = {'라이브러림': '라이브러리임'}
_MID = re.compile(r'(\S+?다)(\([^()]*\))\.(?=\s)')
_JA = [('말자', '말 것'), ('보자', '볼 것'), ('하자', '할 것')]


def to_eum(text):
    """이론 본문 문단의 '~다.' 문장 끝을 음슴체로. 예문(따옴표 안)은 건드리지 않음."""
    if not re.search(r'다[.)]|다$|자[.]?$', text):
        return text
    t = _MID.sub(lambda m: pred(m.group(1)) + m.group(2) + '.', text)
    t = convert(t)
    t = re.sub(r'아니다\)', '아님)', t)
    for a, b in _JA:
        t = re.sub(a + r'(?=\.|$)', b, t)
    for a, b in _FIX.items():
        t = t.replace(a, b)
    return t
