# 기출 회차 문항 수정 도우미 (wt-d21 에서 python3 ../patch_X.py 로 실행)
import json
def _path(rn): return f'scripts/authored/round-{rn}.json'
def edit(rn, subj, num, fn):
    p=_path(rn); d=json.load(open(p))
    hit=[q for q in d['authored'] if q['subject']==subj and q['number']==num]
    assert len(hit)==1,(rn,subj,num,len(hit))
    fn(hit[0])
    open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
def T(caption, headers, rows):
    return {"type": "table", "caption": caption, "headers": headers, "rows": rows}
def S(code):
    return {"type": "sql", "code": code}
def X(content):
    return {"type": "text", "content": content}
def setq(q, ci, title, refs, options, expl):
    assert q['correctIndex'] == ci, (q['number'], q['correctIndex'])
    assert len(options)==4
    q['title']=title; q['references']=refs; q['options']=options; q['correctIndex']=ci; q['explanation']=expl
    if q.get('optionReferences'):
        print('  optionReferences 제거:', q['number']); q.pop('optionReferences')
