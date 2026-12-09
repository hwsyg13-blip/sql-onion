"""ADsP 콘텐츠를 앱(src/data/adsp)에서 읽는 JSON 두 개로 내보낸다.

- questions.json: 회차별 문항 + 문항마다 주제(topic)·유형(qtype)·이론 섹션 연결
- theory.json: 이론(장·섹션) + 도식 SVG 본문을 넣은 것, 출제 경향

실행: python3 scripts/adsp/src/export_app.py  (저장소 루트에서)
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import topics as T

ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
AUTH = os.path.join(ROOT, 'scripts', 'authored', 'adsp')
OUT = os.path.join(ROOT, 'src', 'data', 'adsp')
os.makedirs(OUT, exist_ok=True)

TOPIC_NAME = {t[0]: t[1] for t in T.TOPICS}
TOPIC_SEC = {t[0]: t[2] for t in T.TOPICS}

theory = json.load(open(os.path.join(AUTH, 'theory.json')))
trend = json.load(open(os.path.join(AUTH, 'trend-2026.json')))

# 문항 id → 이론 섹션 ('a34.s6')
q2sec = {}
for c in theory['chapters']:
    for s in c['sections']:
        for qid in s.get('pastQuestions') or []:
            q2sec.setdefault(qid, f"{c['id']}.{s['id']}")

rounds = []
for n in (45, 46, 47, 48, 49, 50, 51):
    p = os.path.join(AUTH, f'round-{n}.json')
    if not os.path.exists(p):
        continue
    d = json.load(open(p))
    qs = []
    for q in d['authored']:
        qid = f"r{n}-{q['number']}"
        tid = T.classify(q, n)
        o = {k: q[k] for k in ('subject', 'number', 'chapter', 'title', 'options', 'correctIndex', 'explanation') if k in q}
        for k in ('references', 'optionReferences'):
            if q.get(k): o[k] = q[k]
        # 발문 아래 (가)~(라)·가.~라. 목록은 제목에서 떼어 보기 블록으로 둔다 (SQLD 문항과 같은 모양, 모바일 가독성)
        if '\n' in o['title']:
            head, rest = o['title'].split('\n', 1)
            o['title'] = head.strip()
            o['references'] = [{'type': 'text', 'content': rest.strip()}] + list(o.get('references') or [])
        o.update(id=qid, round=n, topic=tid, qtype=T.qtype(q), section=q2sec.get(qid) or TOPIC_SEC.get(tid))
        qs.append(o)
    assert len(qs) == 50, (n, len(qs))
    rounds.append({'round': n, 'date': d.get('date'), 'questions': qs})

figs = {}
for fid, f in theory['figures'].items():
    svg = open(os.path.join(AUTH, f['file'])).read()
    svg = svg[svg.index('<svg'):]
    figs[fid] = {'title': f.get('title'), 'caption': f.get('caption'), 'svg': svg}

topic_list = [dict(t, name=t.get('name') or TOPIC_NAME.get(t['id'])) for t in trend['topics']]

json.dump({'rounds': rounds}, open(os.path.join(OUT, 'questions.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump({'layers': theory['layers'], 'chapters': theory['chapters'], 'figures': figs,
           'trend': {'questions': trend['questions'], 'rounds': trend.get('rounds'), 'topics': topic_list, 'qtypes': trend.get('qtypes')}},
          open(os.path.join(OUT, 'theory.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('rounds', [r['round'] for r in rounds], 'figures', len(figs),
      'sizes', {f: os.path.getsize(os.path.join(OUT, f)) for f in ('questions.json', 'theory.json')})
