import json,unicodedata
p='scripts/authored/round-53.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
Q[('1',5)]['title']="아래 ERD 에서 주문상세의 주식별자를 인조 식별자(주문상세번호)로 둔 것에 대한 설명으로 옳지 않은 것은?"
Q[('1',7)]['references'][0]['caption']="차량·소유자"
Q[('1',9)]['references'][0]['caption']="주문·주문상세"
q=Q[('2',31)]
q['references']=[r for r in q['references'] if r['type']!='text']
q['references'][0]['caption']="고객·주문"
q['references'][1:1]=[T("고객",["고객번호","고객명"],[["1","김"],["2","이"],["3","박"],["4","최"]]),T("주문",["주문번호","고객번호"],[["O1","1"],["O2","1"],["O3","NULL"],["O4","3"]])]
q['explanation']=("주문한 적이 없는 고객은 2, 4 의 두 명이다. "
 "㉠ MINUS 는 고객의 {1, 2, 3, 4} 에서 주문의 {1, NULL, 3} 을 뺀다. 집합 연산은 NULL 을 하나의 값으로 다룰 뿐 다른 값을 지우지 않아 2, 4 가 남는다. 2 행이다. "
 "㉡ NOT IN 목록에 비회원 주문의 NULL 이 들어 있어 고객번호 <> NULL 이 UNKNOWN 이 되고, 어떤 행도 참이 되지 않는다. 0 행이다. "
 "㉢ NOT EXISTS 는 고객마다 같은 고객번호의 주문이 있는지만 본다. NULL 주문은 어느 고객과도 = 가 참이 아니어서 영향이 없고 2, 4 가 남는다. 2 행이다. "
 "2, 0, 2 다. 정답은 ④번이다. "
 "NOT IN 을 쓰려면 서브쿼리에 WHERE 고객번호 IS NOT NULL 을 붙여야 한다. "
 "PostgreSQL 16 에서 ㉠(EXCEPT)·㉡·㉢ 은 2, 0, 2 행이다.")
q=Q[('2',20)]
q['title']="아래 주문 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과로 옳은 것은?"
q['references']=[T("주문",["회원번호","회원명","주문월"],[["1","홍길동","201001"],["2","김철수","201009"],["1","홍길동","201011"],["3","이영희","NULL"],["2","김철수","201012"]]),
 S("-- ㉠\nSELECT * FROM 주문\nWHERE  주문월 = '201010';\n-- ㉡\nSELECT COUNT(*) FROM 주문\nWHERE  주문월 = '201010';\n-- ㉢\nSELECT NVL(MAX(회원명), '없음')\nFROM   주문\nWHERE  주문월 = '201010';")]
q['options']=["공집합, 0, 공집합","NULL, 0, 없음","공집합, NULL, NULL","공집합, 0, 없음"]; q['correctIndex']=3
q['explanation']=("주문월이 '201010' 인 행은 없다. 주문월이 NULL 인 이영희 행도 = 비교가 UNKNOWN 이라 걸리지 않는다. "
 "㉠ 일반 SELECT 는 행이 없으니 결과도 0 행(공집합)이다. "
 "㉡ GROUP BY 없는 COUNT(*) 는 입력이 비어도 한 행을 돌려주고 값은 0 이다. "
 "㉢ MAX 도 한 행을 돌려주는데 값이 NULL 이고, NVL 이 이를 '없음' 으로 바꾼다. "
 "공집합, 0, 없음 이다. 정답은 ④번이다. "
 "① 은 집계 함수도 행이 없으면 공집합이라고 보았다. ② 는 행이 없는 SELECT 가 NULL 한 행을 돌려준다고 보았다. ③ 은 COUNT 도 NULL 이 된다고 보았다. "
 "PostgreSQL 16 에서 COALESCE 로 바꿔 실행한 결과도 같다.")
q=Q[('2',21)]
q['title']="아래 사원 테이블에서 사원마다 매니저 이름을 조회하되 매니저가 없으면 '사장' 을 표시해 결과 표를 얻으려 한다. ( ? ) 에 들어갈 식으로 옳은 것은?"
q['references']=[T("사원",["사원ID","이름","매니저ID"],[["1","김사장","NULL"],["2","이부장","1"],["3","박과장","2"],["4","최대리","2"],["5","정사원","3"]]),
 S("SELECT E.이름, (  ?  ) AS 상사명\nFROM   사원 E LEFT JOIN 사원 M\n       ON E.매니저ID = M.사원ID\nORDER  BY E.사원ID;"),
 T("결과",["이름","상사명"],[["김사장","사장"],["이부장","김사장"],["박과장","이부장"],["최대리","이부장"],["정사원","박과장"]])]
q=Q[('2',28)]
q['title']="아래 A, B 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과 행 수를 차례로 나열한 것은?"
q['references']=[T("A",["ID","COL1"],[["1","X"],["2","Y"],["3","NULL"],["4","Z"]]),T("B",["ID","COL1"],[["1","Y"],["2","Y"],["3","NULL"],["5","Z"]]),
 S("-- ㉠\nSELECT * FROM A NATURAL JOIN B;\n-- ㉡\nSELECT * FROM A JOIN B USING (ID);\n-- ㉢\nSELECT * FROM A JOIN B USING (COL1);")]
q['options']=["2, 3, 3","1, 3, 2","0, 3, 3","1, 3, 3"]; q['correctIndex']=3
q['explanation']=("㉠ NATURAL JOIN 은 이름이 같은 ID, COL1 이 모두 같아야 잇는다. (2, Y) 하나뿐이다. (3, NULL) 은 NULL = NULL 이 참이 아니라 빠진다. 1 행이다. "
 "㉡ USING (ID) 는 ID 만 비교해 1, 2, 3 이 이어져 3 행이다. "
 "㉢ USING (COL1) 은 COL1 만 비교한다. A 의 Y(2) 가 B 의 Y 두 행(1, 2)과 이어져 2 행, Z 가 1 행으로 3 행이다. X 는 B 에 없고 NULL 은 이어지지 않는다. "
 "1, 3, 3 이다. 정답은 ④번이다. "
 "① 은 NULL 끼리도 이어진다고 보았다. ② 는 ㉢ 에서 Y 를 한 번만 셌다. ③ 은 NATURAL JOIN 이 같은 이름 칼럼이 둘 이상이면 아무 행도 잇지 못한다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 1, 3, 3 이다.")
q=Q[('2',37)]
q['references'][0]=T("실적",["이름","Q1","Q2","Q3"],[["김","10","NULL","30"],["이","NULL","NULL","20"],["박","NULL","NULL","NULL"]])
q['options']=["3, 6","9, 9","4, 9","3, 9"]; q['correctIndex']=3
q['explanation']=("UNPIVOT 은 Q1~Q3 세 칼럼을 (분기, 값) 행으로 펼친다. 세 사원이라 펼치면 모두 9 칸이다. "
 "㉠ 기본값은 EXCLUDE NULLS 라 값이 NULL 인 칸은 행으로 만들지 않는다. 김 2 행(Q1, Q3), 이 1 행(Q3), 박 0 행으로 3 행이다. "
 "㉡ INCLUDE NULLS 는 NULL 칸도 행으로 남겨 3 × 3 = 9 행이다. "
 "3, 9 다. 정답은 ④번이다. "
 "① 은 값이 모두 NULL 인 박을 ㉡ 에서도 뺐다. ② 는 기본값이 NULL 을 포함한다고 보았다. ③ 은 값이 모두 NULL 인 사원도 ㉠ 에서 한 행은 남는다고 보았다. "
 "PostgreSQL 16 에서 LATERAL VALUES 로 같은 펼치기를 하면 NULL 을 뺀 3 행, 포함한 9 행이다.")
q=Q[('2',48)]
q['title']="아래 T 테이블에 SQL 을 실행했을 때 결과로 옳은 것은?"
q['references'][0]=T("T",["COLB","COLC","SCORE"],[["5","10","NULL"],["10","NULL","NULL"],["NULL","20","7"],["3","NULL","NULL"]])
q['options']=["27","30","NULL","37"]; q['correctIndex']=1
q['explanation']=("집계 함수는 NULL 을 빼고 계산한다. MIN(COLB) 는 5, 10, 3 중 3, MAX(COLC) 는 10, 20 중 20 이다. "
 "SUM(NVL(SCORE, 0)) 은 NULL 을 0 으로 바꿔 0 + 0 + 7 + 0 = 7 이다. "
 "3 + 20 + 7 = 30 이다. 정답은 ②번이다. "
 "① 은 MIN 이 NULL 을 0 으로 보아 가장 작다고 계산했다. ③ 은 칼럼에 NULL 이 있으면 집계 결과가 NULL 이 된다고 보았다. ④ 는 MIN(COLB) 자리에 가장 큰 값 10 을 넣었다. "
 "PostgreSQL 16 에서 COALESCE 로 바꿔 실행한 결과도 30 이다.")
for k in [('2',20),('2',21),('2',28)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
