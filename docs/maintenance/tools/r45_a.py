import json,unicodedata,re
p='scripts/authored/round-45.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
Q[('1',4)]['references'][0]['caption']="부서·사원"
Q[('1',7)]['references'][0]['caption']="고객·주문·주문상세"
q=Q[('2',21)]
q['title']="아래 판매 테이블에 SQL 을 실행했을 때 (서울, NULL) 소계 행, (NULL, P1) 소계 행, (NULL, NULL) 합계 행의 G 값을 차례로 나열한 것은?"
for r in q['references']:
    if r['type']=='sql': r['code']=r['code'].split('\n\n-- ㉠')[0]
q=Q[('2',26)]
q['title']="아래 A, B 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수를 차례로 나열한 것은?"
for r in q['references']:
    if r['type']=='sql':
        old="-- ㉢ ㉡ 의 UNION 을 UNION ALL 로"
        assert old in r['code']
        r['code']=r['code'].replace(old,"-- ㉢\nSELECT * FROM A LEFT JOIN B\n    ON A.KEY = B.KEY\nUNION ALL\nSELECT * FROM A RIGHT JOIN B\n    ON A.KEY = B.KEY;")
q=Q[('2',42)]
q['title']="아래 EMP 테이블에 SQL 을 실행했을 때 결과 행 수, 직급이 사원인 소계 행의 AVG(급여), 전체 합계 행의 AVG(급여)를 차례로 나열한 것은?"
q['references'][0]=T("EMP",["부서","직급","급여"],[["영업","사원","300"],["영업","대리","500"],["인사","사원","400"],["인사","과장","600"],["영업","사원","NULL"]])
q['options']=["9, 350, 450","10, 233.3, 450","10, 350, 360","10, 350, 450"]; q['correctIndex']=3
q['explanation']=("CUBE(부서, 직급) 은 (부서, 직급), (부서), (직급), () 네 묶음을 모두 만든다. 실제 (부서, 직급) 조합은 영업·사원, 영업·대리, 인사·사원, 인사·과장 의 4 개, 부서는 2 개, 직급은 사원·대리·과장 3 개라 4 + 2 + 3 + 1 = 10 행이다. "
 "직급이 사원인 소계는 300, 400, NULL 의 평균인데, AVG 는 NULL 을 빼고 (300 + 400) / 2 = 350 이다. "
 "전체 합계 행도 NULL 을 빼고 (300 + 500 + 400 + 600) / 4 = 450 이다. "
 "10, 350, 450 이다. 정답은 ④번이다. "
 "① 은 영업·사원 두 행을 서로 다른 조합으로 셌거나 CUBE 의 묶음을 하나 빠뜨렸다. ② 는 사원 소계에서 NULL 을 0 으로 보아 3 으로 나눴다. ③ 은 전체 평균에서 NULL 을 0 으로 보아 5 로 나눴다. "
 "PostgreSQL 16 에서 실행한 결과도 10 행, 350, 450 이다.")
for k in [('2',21),('2',26)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
