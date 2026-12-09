"""ADsP 이론 빌더 공용 함수. 출력 형식은 src/data/theoryS1.ts 의 챕터 구조를 따른다."""
LAYERS = {'L1': '기본 개념', 'L2': '비교·구분', 'L3': '계산·출력 해석'}

def b(t, d):
    return {'t': t, 'd': d}

def tb(headers, rows):
    assert all(len(r) == len(headers) for r in rows), headers
    return {'headers': headers, 'rows': rows}

def sec(id, heading, layer, paragraphs, bullets=None, table=None, code=None, traps=None):
    assert layer in LAYERS
    s = {'id': id, 'heading': heading, 'layer': layer, 'paragraphs': paragraphs}
    if bullets: s['bullets'] = bullets
    if table: s['table'] = table
    if code: s['code'] = code      # {'lang': 'r', 'text': ...}
    if traps: s['traps'] = traps   # 시험 함정
    return s

def ch(id, subjectCode, subjectTitle, chapterNum, title, subtitle, chapterTag, sections):
    return {'id': id, 'subjectCode': subjectCode, 'subjectTitle': subjectTitle, 'chapterNum': chapterNum,
            'title': title, 'subtitle': subtitle, 'chapterTag': chapterTag, 'sections': sections}
