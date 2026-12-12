import json,unicodedata,re
p='scripts/authored/round-47.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
col=lambda v:[[x] for x in v]
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
def cap(k,c): Q[k]['references'][0]['caption']=c
def notext(k,tables):
    q=Q[k]; q['references']=[r for r in q['references'] if r['type']!='text']; q['references'][1:1]=tables
cap(('2',16),"고객·주문"); cap(('2',20),"학생·수강·과목"); cap(('2',30),"부서·사원"); cap(('2',35),"사원")
Q[('2',39)]['title']="아래 ERD 에 대한 설명으로 옳지 않은 것은?"
q=Q[('2',12)]
q['title']="아래 T 테이블에 SQL 을 실행했을 때 결과 행 수, 평가가 NULL 로 보이는 행 수, G 가 1 인 행 수를 차례로 나열한 것은?"
q=Q[('2',16)]
q['title']="아래 고객·주문 테이블에 SQL ㉠~㉣ 을 실행했을 때 ㉠ 의 행 수, ㉡ 의 행 수, ㉢ 의 값, ㉣ 의 값을 차례로 나열한 것은?"
notext(('2',16),[T("고객",["고객번호"],col(["C1","C2","C3"])),T("주문",["주문번호","고객번호"],[["O1","C1"],["O2","C1"],["O3","C2"],["O4","NULL"]])])
for r in q['references']:
    if r['type']=='sql': r['code']=r['code'].replace("-- ㉣ C3 의 주문 수","-- ㉣")
q['explanation']=q['explanation']+" 고객번호가 NULL 인 비회원 주문 O4 는 어느 고객과도 이어지지 않아 ㉠·㉡ 의 행 수에 영향이 없다."
q=Q[('2',20)]
q['title']="아래 학생·과목·수강 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수로 옳은 것은?"
notext(('2',20),[T("학생",["학번"],col(["S1","S2","S3"])),T("과목",["과목코드"],col(["K1","K2"])),T("수강",["학번","과목코드"],[["S1","K1"],["S1","K2"],["S2","K1"]])])
q=Q[('2',30)]
q['title']="아래 부서·사원 테이블에 SQL ㉠, ㉡ 을 실행했을 때 ㉠ 의 행 수, ㉠ 에서 기획 부서의 값, ㉡ 의 행 수를 차례로 나열한 것은?"
notext(('2',30),[T("부서",["부서코드","부서명"],[["D1","영업"],["D2","인사"],["D3","기획"]]),T("사원",["이름","부서코드","급여"],[["김","D1","300"],["이","D1","500"],["박","D2","400"],["최","NULL","600"]])])
q['explanation']=q['explanation']+" 부서코드가 NULL 인 사원 최는 어느 부서에도 속하지 않아 두 SQL 결과에 나오지 않는다."
q=Q[('2',45)]
q['title']="아래 주문·문의 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수로 옳은 것은?"
notext(('2',45),[T("주문",["주문번호","고객번호"],[["O1","C1"],["O2","C1"],["O3","C2"]]),T("문의",["문의번호","고객번호"],[["Q1","C2"],["Q2","C3"]])])
q=Q[('2',31)]
q['title']="아래 T 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과로 옳은 것은? (Oracle 기준)"
q['references']=[T("T",["COL1","COL2"],[["10","1"],["20","1"],["5","0"],["30","NULL"]]),
 S("-- ㉠\nSELECT MAX(COL1)\n       KEEP (DENSE_RANK FIRST\n             ORDER BY COL2 DESC)\nFROM   T;\n-- ㉡\nSELECT MAX(COL1)\n       KEEP (DENSE_RANK FIRST\n             ORDER BY COL2 DESC\n             NULLS LAST)\nFROM   T;\n-- ㉢\nSELECT MIN(COL1)\n       KEEP (DENSE_RANK LAST\n             ORDER BY COL2 DESC)\nFROM   T;")]
q['options']=["20, 20, 5","30, 30, 5","30, 20, 30","30, 20, 5"]; q['correctIndex']=3
q['explanation']=("KEEP (DENSE_RANK FIRST/LAST ORDER BY …) 는 정렬했을 때 맨 앞(또는 맨 뒤) 순위의 행들만 남겨 그 안에서 집계한다. "
 "㉠ Oracle 은 NULL 을 가장 큰 값으로 보아 DESC 정렬에서 COL2 가 NULL 인 행이 맨 앞이다. 첫 순위는 (30, NULL) 하나뿐이라 MAX(COL1) 은 30 이다. "
 "㉡ NULLS LAST 로 NULL 을 뒤로 보내면 첫 순위는 COL2 = 1 인 10, 20 두 행이고 MAX 는 20 이다. "
 "㉢ DESC 정렬의 마지막 순위는 COL2 = 0 인 (5, 0) 이라 MIN(COL1) 은 5 다. "
 "30, 20, 5 다. 정답은 ④번이다. "
 "① 은 정렬에서 NULL 이 빠진다고 보았다. ② 는 NULLS LAST 를 붙여도 NULL 이 앞에 온다고 보았다. ③ 은 DESC 의 마지막 순위가 NULL 행이라고 보았다.")
for k in [('2',31)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
