import json,sys
rn=sys.argv[1]; want=set(sys.argv[2:])
for q in json.load(open(f'scripts/authored/round-{rn}.json'))['authored']:
    k=f"{q['subject'][0]}-{q['number']}"
    if k in want:
        print(f"## {k} {q['title']}\n opts={q['options']} ci={q['correctIndex']}")
        for r in q.get('references') or []:
            if r['type']=='table': print('  T',r.get('caption'),r['headers'],r['rows'])
            elif r['type']=='sql': print('  SQL',r['code'].replace('\n',' ⏎ '))
            else: print(' ',r['type'],(r.get('content') or r.get('caption','')).replace('\n',' / ')[:300])
