import json,re,sys,unicodedata
sys.path.insert(0,'..'); from mclib import *
LAB='㉠㉡㉢㉣㉤'
def parse(code):
    parts=[];cur=None
    for l in code.split('\n'):
        m=re.match(r'^\s*(?:--\s*)?([㉠-㉤])\s*(.*)$',l)
        if m:
            cur=[m.group(1),[m.group(2)] if m.group(2).strip() else []]; parts.append(cur)
        elif cur is not None:
            cur[1].append(l)
        else: return None
    return [(a,'\n'.join(x for x in b).strip('\n')) for a,b in parts]
def W(code):
    return max(sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l) for l in code.split('\n'))
def build(tname,parts):
    out=[]
    for a,body in parts:
        ls=[l.strip() for l in body.split('\n') if l.strip()]
        first=re.sub(r'(?i)^WHERE\s+','',ls[0])
        rest=[]
        depth=ls[0].count('(')-ls[0].count(')')
        btw=bool(re.search(r'(?i)BETWEEN',ls[0]) and not re.search(r'(?i)BETWEEN.*\bAND\b',ls[0]))
        for l in ls[1:]:
            m=re.match(r'(?i)^(AND|OR)\s+(.*)$',l)
            if m and btw: rest.append('               '+l); btw=False; depth+=l.count('(')-l.count(')'); continue
            if re.search(r'(?i)BETWEEN',l) and not re.search(r'(?i)BETWEEN.*\bAND\b',l): btw=True
            if m and depth<=0: rest.append(f"{m.group(1).upper():<6} {m.group(2)}")
            else: rest.append('         '+l if depth>0 else '       '+l)
            depth+=l.count('(')-l.count(')')
        b='WHERE  '+first+(''.join('\n'+x for x in rest))
        fixed=[]
        for l in (b+';').split('\n'):
            if W(l)>39:
                m=re.match(r'^(WHERE  |OR     |AND    )(.*?) (OR|AND) (.*)$',l)
                if m: fixed+= [m.group(1)+m.group(2), f"{m.group(3):<6} "+m.group(4)]; continue
                m=re.match(r'^(.*? IN) (\(.*)$',l)
                if m: fixed+= [m.group(1), '       '+m.group(2)]; continue
            fixed.append(l)
        out.append(f"-- {a}\nSELECT *\nFROM   {tname}\n"+'\n'.join(fixed))
    return '\n'.join(out)
targets=[x.split('-') for x in sys.argv[2:]]
mode=sys.argv[1]
for r,k in targets:
    p,d,Q=load(int(r)); q=Q[('2',int(k))]
    tt=[x for x in q['references'] if x['type']=='table']
    if not tt: print('## SKIP',r,k,'(표 없음)'); continue
    t=tt[0]['caption'].replace(' 테이블','').strip()
    for x in q['references']:
        if x['type']=='sql':
            ps=parse(x['code'])
            if not ps: continue
            new=build(t,ps)
            print(f'## {r}-{k} [{t}] w={W(new)}'); print(new)
            if mode=='apply': x['code']=new
    if mode=='apply': save(p,d)
