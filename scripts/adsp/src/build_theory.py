"""ADsP 이론 빌드: theory1~3 → scripts/authored/adsp/theory.json

- code.run 이 있는 블록은 Rscript 로 실행해 실제 출력을 code.output 에 넣는다(출력 위조 방지).
- 각 챕터의 pastQuestions 에 회차 문항(챕터 태그 일치)을 'r48-21' 형식으로 연결한다.
"""
import json, os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from theory1 import C as C1
from theory2 import C as C2
from theory3 import C as C3
from theorylib import LAYERS

HERE = os.path.dirname(os.path.abspath(__file__))
AUTH = os.path.join(HERE, '..', '..', 'authored', 'adsp')

def run_r(code):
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

def main():
    chapters = C1 + C2 + C3
    links = {}
    for n in (48, 49, 50, 51):
        for q in json.load(open(os.path.join(AUTH, f'round-{n}.json')))['authored']:
            links.setdefault(q['chapter'].split()[0], []).append(f"r{n}-{q['number']}")
    ids = set(); nsec = 0; ncode = 0
    for c in chapters:
        assert c['id'] not in ids; ids.add(c['id'])
        sids = [s['id'] for s in c['sections']]
        assert len(sids) == len(set(sids)), c['id']
        for s in c['sections']:
            nsec += 1
            code = s.get('code')
            if code and code.pop('run', False):
                code['output'] = run_r(code['text']); ncode += 1
        c['pastQuestions'] = links.get(c['chapterTag'], [])
    doc = {'cert': 'ADSP', 'version': 1, 'layers': LAYERS,
           'notes': '출제 기준과 2026년 48~51회 복원 주제를 바탕으로 새로 쓴 이론. code.output 은 build_theory.py 가 R 4.3 으로 실행한 결과다.',
           'chapters': chapters}
    out = os.path.join(AUTH, 'theory.json')
    with open(out, 'w', encoding='utf-8') as f:
        json.dump(doc, f, ensure_ascii=False, indent=1); f.write('\n')
    print(f'theory.json: 챕터 {len(chapters)}, 섹션 {nsec}, R 실행 {ncode}')
    for c in chapters:
        print(f"  {c['chapterTag']} {c['title']}: 섹션 {len(c['sections'])}, 연결 문항 {len(c['pastQuestions'])}")

if __name__ == '__main__':
    main()
