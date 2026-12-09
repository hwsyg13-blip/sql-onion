"""ADsP 이론 빌더 공용 함수. 출력 형식은 src/data/theoryS1.ts 의 챕터 구조를 따른다."""
LAYERS = {'L1': '기본 개념', 'L2': '비교·구분', 'L3': '계산·출력 해석'}

def b(t, d):
    return {'t': t, 'd': d}

def tb(headers, rows, caption=None):
    assert all(len(r) == len(headers) for r in rows), headers
    t = {'headers': headers, 'rows': rows}
    if caption: t['caption'] = caption
    return t

def sec(id, heading, layer, paragraphs, bullets=None, table=None, code=None, traps=None, figures=None, tables=None):
    assert layer in LAYERS
    s = {'id': id, 'heading': heading, 'layer': layer, 'paragraphs': paragraphs}
    if bullets: s['bullets'] = bullets
    if table: s['table'] = table
    if tables: s['tables'] = tables  # 표가 둘 이상일 때 [{caption, headers, rows}]
    if figures: s['figures'] = figures  # 도식 id 목록 (scripts/authored/adsp/figures/<id>.svg)
    if code: s['code'] = code      # {'lang': 'r', 'text': ...}
    if traps: s['traps'] = traps   # 시험 함정
    return s

def ch(id, subjectCode, subjectTitle, chapterNum, title, subtitle, chapterTag, sections):
    return {'id': id, 'subjectCode': subjectCode, 'subjectTitle': subjectTitle, 'chapterNum': chapterNum,
            'title': title, 'subtitle': subtitle, 'chapterTag': chapterTag, 'sections': sections}
