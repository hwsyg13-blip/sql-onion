import re
import json, os, math
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'authored', 'adsp')
CH = {
 '1-1':'데이터의 이해','1-2':'데이터의 가치와 미래','1-3':'데이터 사이언스와 전략 인사이트',
 '2-1':'데이터 분석 기획의 이해','2-2':'분석 마스터 플랜',
 '3-1':'데이터 분석 개요','3-2':'R 프로그래밍 기초','3-3':'데이터 마트','3-4':'통계 분석','3-5':'정형 데이터 마이닝',
}
CIRC='①②③④'
def Q(num, ch, title, options, ci, expl, refs=None):
    subj = '1과목' if num<=10 else ('2과목' if num<=20 else '3과목')
    assert ch in CH and ch[0]==subj[0], (num, ch)
    assert len(options)==4 and 0<=ci<4
    assert f'정답은 {CIRC[ci]}번' in expl, (num, 'answer number mismatch in explanation')
    q={'subject':subj,'number':num,'chapter':f'{ch} {CH[ch]}','title':title,'options':options,'correctIndex':ci,'explanation':expl}
    if refs: q['references']=refs
    return q
def R(text, caption='R 실행 결과'): return {'type':'ascii','text':text.strip('\n'),'caption':caption}
def T(headers, rows, caption=None):
    d={'type':'table','headers':headers,'rows':[[str(c) for c in r] for r in rows]}
    if caption: d['caption']=caption
    return d
def X(content, heading=None):
    d={'type':'text','content':content}
    if heading: d['heading']=heading
    return d

# 영문·숫자 뒤 조사 띄어쓰기 정리: "DBMS 가" → "DBMS가", "0.44 다." → "0.44다."
_PARTICLE = re.compile(r'([A-Za-z0-9)\]%]) (이라는|이므로|이지만|이라서|에서도|보다도|이라|이다|이고|이며|이면|이나|에서|으로|로서|로써|보다|까지|부터|처럼|라는|에는|에도|은|는|이|가|을|를|와|과|의|로|에|다|도|만|나|인|라)(?=[\s.,)?!]|$)')
def fix_particles(t):
    return _PARTICLE.sub(r'\1\2', t)

def save(rnd, date, notes, qs):
    assert [q['number'] for q in qs]==list(range(1,51)), 'need 50 sequential'
    import qfigs; qs = qfigs.apply(rnd, qs)
    for q in qs:
        q['title'] = fix_particles(q['title']); q['explanation'] = fix_particles(q['explanation'])
        q['options'] = [fix_particles(o) for o in q['options']]
    os.makedirs(OUT, exist_ok=True)
    cnt=[sum(q['correctIndex']==i for q in qs) for i in range(4)]
    json.dump({'cert':'ADSP','round':rnd,'date':date,'notes':notes,'authored':qs}, open(f'{OUT}/round-{rnd}.json','w'), ensure_ascii=False, indent=2)
    print('saved', rnd, 'answer dist', cnt)
