import json
def load(n):
    p=f'scripts/authored/round-{n}.json'; d=json.load(open(p)); return p,d,{(q['subject'][0],q['number']):q for q in d['authored']}
def addcols(Q,k,i,left,right,lv=None,rv=None):
    r=Q[k]['references'][i]; assert r['type']=='table' and len(r['headers'])==1,(k,i,r.get('headers'))
    n=len(r['rows']); lv=lv or [[]]*n; rv=rv or [[]]*n
    assert len(lv)==n and len(rv)==n,(k,i,n)
    r['headers']=left+r['headers']+right
    r['rows']=[a+row+b for a,row,b in zip(lv,r['rows'],rv)]
def seq(n,start=1): return [[str(i)] for i in range(start,start+n)]
def pick(vals,n): return [[vals[i%len(vals)]] for i in range(n)]
def save(p,d): open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n')
