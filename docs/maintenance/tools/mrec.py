import json,sys
R,N,S,extra=sys.argv[1],int(sys.argv[2]),sys.argv[3],(sys.argv[4] if len(sys.argv)>4 else '')
p='docs/maintenance/state.json'; s=json.load(open(p))
s['last_merge']=f'2026-12-02 #{N} squash {S} ({R}회 1칼럼 표 → 3칼럼), prod success'
s['merged_prs'].append(N); s['multicol_sweep']['done'].append(int(R))
open(p,'w').write(json.dumps(s,ensure_ascii=False,indent=2)+'\n')
p='docs/maintenance/backlog.md'; b=open(p).read()
import re
b=re.sub(r'(\| 36 \| 1칼럼 표 3칼럼화 스윕[^|]*\| )([^|]*)(\|)',lambda m:m.group(1)+f'{",".join(map(str,s["multicol_sweep"]["done"]))} 완료, 다음 {int(R)-1} → 45 '+m.group(3),b)
open(p,'w').write(b)
p='docs/maintenance/handoff.md'; t=open(p).read()
key='- **12-02 밤 (1칼럼 스윕 2번째)**'
line=f'- **12-02 14시 정기 실행 (1칼럼 스윕 {R}회)**: #{N} squash {S}, 운영 배포 success. {extra}\n'
t=t.replace(key,line+key,1); open(p,'w').write(t)
