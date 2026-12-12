import json,unicodedata
p='scripts/authored/round-54.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
Q[('1',6)]['references'][0]['caption']="고객·주문"
q=Q[('2',11)]
q['references']=[r for r in q['references'] if r['type']!='text']
q['references'][0]['caption']="부서·사원"
q['references'][1:1]=[T("부서",["부서코드","부서명"],[["D1","영업"],["D2","인사"]]),T("사원",["사번","부서코드","이름"],[["1","D1","김"],["2","D2","이"]])]
q=Q[('2',20)]
q['title']="아래 T 테이블에 SQL 을 실행했을 때 결과(ID 순)로 옳은 것은? (Oracle 기준)"
q['references']=[T("T",["ID","A","B"],[["1","10","5"],["2","NULL","5"],["3","NULL","NULL"],["4","0","NULL"],["5","NULL","0"]]),S("SELECT COALESCE(A, 50 * B, '50')\nFROM   T\nORDER  BY ID;")]
q['options']=["10, 5, 50, 0, 0","10, 250, NULL, 0, 0","10, 250, 50, 50, 0","10, 250, 50, 0, 0"]; q['correctIndex']=3
q['explanation']=("COALESCE 는 앞에서부터 처음으로 NULL 이 아닌 값을 돌려준다. 첫 인수가 숫자라 문자 '50' 은 숫자 50 으로 바뀌어 쓰인다. "
 "ID 1 은 A 의 10, ID 2 는 A 가 NULL 이라 50 × 5 = 250, ID 3 은 A 도 50 × NULL 도 NULL 이라 마지막의 50 이다. "
 "ID 4 의 A 는 0 이고 0 은 NULL 이 아니므로 0, ID 5 는 50 × 0 = 0 이다. "
 "10, 250, 50, 0, 0 이다. 정답은 ④번이다. "
 "① 은 둘째 인수를 50 × B 가 아닌 B 로 보았다. ② 는 문자 '50' 이 섞여 NULL 이 된다고 보았다. ③ 은 0 을 NULL 처럼 건너뛰었다. "
 "PostgreSQL 16 에서 실행한 결과도 10, 250, 50, 0, 0 이다.")
q=Q[('2',21)]
q['title']="아래 T1, T2 에 SQL 을 실행했을 때 결과의 행 수와 칼럼 수로 옳은 것은?"
q['options']=["3행, 4칼럼","4행, 4칼럼","2행, 4칼럼","3행, 6칼럼"]
q=Q[('2',22)]
q['title']="아래 EMP, DEPT_EMP 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과를 차례로 나열한 것은?"
q['references']=[T("EMP",["EMPNO","ENAME"],[["1","KIM"],["2","LEE"],["3","PARK"],["5","CHOI"]]),T("DEPT_EMP",["EMPNO","DEPT"],[["1","10"],["1","20"],["2","10"],["4","30"],["NULL","40"]]),
 S("-- ㉠\nSELECT COUNT(*)\nFROM   EMP E JOIN DEPT_EMP D\n       ON E.EMPNO = D.EMPNO;\n-- ㉡\nSELECT COUNT(DISTINCT E.EMPNO)\nFROM   EMP E JOIN DEPT_EMP D\n       ON E.EMPNO = D.EMPNO;\n-- ㉢\nSELECT COUNT(*)\nFROM   EMP E LEFT JOIN DEPT_EMP D\n       ON E.EMPNO = D.EMPNO;")]
q['options']=["3, 3, 5","4, 2, 5","3, 2, 6","3, 2, 5"]; q['correctIndex']=3
q['explanation']=("㉠ INNER JOIN 은 EMPNO 가 같은 행만 잇는다. KIM 은 부서가 둘이라 2 행, LEE 1 행으로 3 행이다. DEPT_EMP 의 4 와 NULL 은 EMP 에 짝이 없다. "
 "㉡ 그중 서로 다른 사원은 KIM, LEE 의 2 명이다. "
 "㉢ LEFT JOIN 은 ㉠ 의 3 행에 짝이 없는 PARK, CHOI 를 NULL 로 채워 더해 5 행이다. "
 "3, 2, 5 다. 정답은 ④번이다. "
 "① 은 ㉡ 에서 KIM 을 두 번 셌다. ② 는 EMP 에 없는 4 번도 이어진다고 보았다. ③ 은 LEFT JOIN 에 DEPT_EMP 의 NULL 행까지 더했다(오른쪽에만 있는 행은 LEFT JOIN 에 나오지 않는다). "
 "PostgreSQL 16 에서 실행한 결과도 3, 2, 5 다.")
q=Q[('2',23)]
q['title']="아래 EMP, DEPT_EMP 테이블에 SQL ㉠, ㉡ 을 실행했을 때 결과로 옳은 것은?"
q['references']=[T("EMP",["EMPNO","ENAME"],[["1","KIM"],["2","SMITH"],["3","LEE"],["4","PARK"]]),T("DEPT_EMP",["EMPNO","DEPT"],[["1","10"],["1","20"],["3","20"],["4","10"],["5","10"]]),
 S("-- ㉠\nSELECT E.ENAME, D.DEPT\nFROM   EMP E\nLEFT   JOIN DEPT_EMP D\n  ON   E.EMPNO = D.EMPNO\n AND   D.DEPT = 10;\n-- ㉡\nSELECT E.ENAME, D.DEPT\nFROM   EMP E\nLEFT   JOIN DEPT_EMP D\n  ON   E.EMPNO = D.EMPNO\nWHERE  D.DEPT = 10;")]
q['options']=["㉠ 5행 (DEPT 가 NULL 인 행 2개)\n㉡ 2행","㉠ 2행\n㉡ 2행","㉠ 4행 (DEPT 가 NULL 인 행 2개)\n㉡ 4행","㉠ 4행 (DEPT 가 NULL 인 행 2개)\n㉡ 2행"]; q['correctIndex']=3
q['explanation']=("㉠ 은 D.DEPT = 10 이 ON 절에 있어 '부서 10 인 행과만 잇는다' 는 조인 조건이 된다. KIM 은 10 과, PARK 은 10 과 이어지고, 부서 10 이 없는 SMITH, LEE 는 왼쪽 행이 그대로 남아 DEPT 가 NULL 이다. 4 행, 그중 NULL 2 행이다. "
 "㉡ 은 먼저 LEFT JOIN 한 결과(KIM 10·20, SMITH NULL, LEE 20, PARK 10)에서 WHERE 로 DEPT = 10 만 남긴다. NULL 은 조건을 통과하지 못해 KIM, PARK 의 2 행이다. "
 "정답은 ④번이다. "
 "① 은 ㉠ 에서 KIM 의 부서 20 행도 남는다고 보았다. ② 는 ON 의 조건과 WHERE 의 조건이 같은 결과를 낸다고 보았다. ③ 은 WHERE 조건이 외부 조인으로 남은 행을 지우지 않는다고 보았다. "
 "PostgreSQL 16 에서 ㉠ 4 행(NULL 2), ㉡ 2 행이다.")
q=Q[('2',37)]
q['title']="아래 EMP_TEST 테이블에 UPDATE 를 실행한 뒤 SALARY 값(EMPLOYEE_ID 순)으로 옳은 것은?"
q['options']=["5500, 4400, 3000, 3500","5500, 4400, 3300, 3850","5500, 4400, NULL, NULL","오류가 나서 변경되지 않는다"]; q['correctIndex']=2
q['explanation']=("UPDATE 에 WHERE 절이 없어 네 행이 모두 갱신 대상이다. 각 행의 새 SALARY 는 상관 서브쿼리 결과다. "
 "100, 101 은 부서 60 이라 서브쿼리가 자기 행을 찾아 5000 × 1.1 = 5500, 4000 × 1.1 = 4400 이 된다. "
 "102, 103 은 B.DEPARTMENT_ID = 60 조건 때문에 서브쿼리가 행을 찾지 못한다. 행이 없는 스칼라 서브쿼리는 NULL 이므로 SALARY 가 NULL 로 바뀐다. "
 "5500, 4400, NULL, NULL 이다. 정답은 ③번이다. "
 "① 은 서브쿼리가 행을 못 찾으면 원래 값이 유지된다고 보았다. ② 는 부서 조건을 무시했다. ④ 는 상관 서브쿼리 UPDATE 를 오류로 보았다. "
 "부서 60 만 바꾸려면 UPDATE 에도 WHERE DEPARTMENT_ID = 60 을 붙여야 한다. "
 "PostgreSQL 16 에서 실행한 결과도 5500, 4400, NULL, NULL 이다.")
q=Q[('2',38)]
q['title']="아래 SQL 을 차례로 수행한 뒤 마지막 SELECT 의 결과로 옳은 것은? (실패한 문장은 그 문장만 취소된다)"
q['references']=[S("CREATE TABLE T (\n  COL1 NUMBER PRIMARY KEY,\n  COL2 NUMBER\n       CHECK (COL2 < 500));\n\nINSERT INTO T VALUES (1, 380);\nUPDATE T SET COL2 = 600\nWHERE  COL1 = 1;\nINSERT INTO T VALUES (1, 200);\nINSERT INTO T VALUES (2, 390);\n\nSELECT SUM(COL2) FROM T;")]
q=Q[('2',40)]
q['title']="아래 T 테이블에 SQL 을 실행했을 때 S, S2 의 값(COL1 이 A, B, C 순)으로 옳은 것은?"
q['references']=[T("T",["COL1","COL2","COL3"],[["A","10","1"],["A","20","NULL"],["B","20","NULL"],["C","NULL","3"],["C","5","5"]]),
 S("SELECT COL1,\n       SUM(COL2 + COL3)      AS S,\n       SUM(COL2) + SUM(COL3) AS S2\nFROM   T\nGROUP  BY COL1\nORDER  BY COL1;")]
q['options']=["S  31, 20, 13\nS2 31, 20, 13","S  11, NULL, 10\nS2 31, 20, 13","S  NULL, NULL, NULL\nS2 31, NULL, 13","S  11, NULL, 10\nS2 31, NULL, 13"]; q['correctIndex']=3
q['explanation']=("S 는 행마다 COL2 + COL3 를 먼저 계산한 뒤 더한다. 한쪽이 NULL 이면 그 행의 합은 NULL 이고, SUM 은 NULL 을 빼고 더한다. "
 "A 는 11 과 NULL 이라 11, B 는 NULL 한 행뿐이라 NULL, C 는 NULL 과 10 이라 10 이다. "
 "S2 는 칼럼별로 먼저 합친 뒤 더한다. A 는 30 + 1 = 31, C 는 5 + 8 = 13 이다. B 는 SUM(COL3) 이 NULL(값이 하나도 없음)이라 20 + NULL = NULL 이다. "
 "정답은 ④번이다. "
 "① 은 NULL 을 0 처럼 더했다. ② 는 B 의 S2 에서 SUM(COL3) 를 0 으로 보았다. ③ 은 그룹 안에 NULL 이 하나라도 있으면 SUM 이 NULL 이 된다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 S 11, NULL, 10 / S2 31, NULL, 13 이다.")
q=Q[('2',42)]
q['title']="아래 주문, 주문내역 테이블에 SQL 을 실행했을 때 결과의 주문.번호 순서로 옳은 것은? (Oracle 기준)"
q['references']=[T("주문",["번호","고객명","계좌번호"],[["1","홍길동","A100"],["2","김철수","A200"],["3","이영희","A150"],["4","박민수","NULL"],["5","최지우","A150"]]),
 T("주문내역",["번호","상품","수량"],[["1","노트북","1"],["2","마우스","2"],["3","키보드","1"],["4","모니터","1"],["5","USB","3"]]),
 S("SELECT *\nFROM   주문 JOIN 주문내역\n       ON 주문.번호 = 주문내역.번호\nORDER  BY 계좌번호 DESC, 주문.번호;")]
q['options']=["2, 3, 5, 1, 4","1, 3, 5, 2, 4","4, 2, 5, 3, 1","4, 2, 3, 5, 1"]; q['correctIndex']=3
q['explanation']=("Oracle 은 NULL 을 가장 큰 값으로 정렬한다. 내림차순이면 계좌번호가 NULL 인 4 가 맨 앞에 온다. "
 "그다음 A200(2), A150(3, 5), A100(1) 순이다. A150 이 같은 3 과 5 는 두 번째 정렬 키 주문.번호 오름차순으로 3, 5 가 된다. "
 "4, 2, 3, 5, 1 이다. 정답은 ④번이다. "
 "① 은 NULL 이 내림차순에서도 맨 뒤라고 보았다. ② 는 오름차순으로 정렬했다. ③ 은 두 번째 키까지 내림차순으로 적용했다. "
 "PostgreSQL 16 도 NULL 을 가장 큰 값으로 보아 같은 순서(4, 2, 3, 5, 1)다.")
q=Q[('2',50)]
q['title']="아래 T1, T2 에 SQL 을 실행했을 때 결과의 T1.COL1 로 옳은 것은?"
q['references']=[T("T1",["COL1","COL2","COL3"],[["가","A","2"],["나","B","3"],["다","C","NULL"],["라","A","5"],["마","C","3"]]),T("T2",["COL1","COL2"],[["2","A"],["3","C"],["4","B"]]),
 S("SELECT *\nFROM   T1 INNER JOIN T2\n       ON T1.COL2 = T2.COL2\nWHERE  1 = 1\nAND    T1.COL3 >= 3\nAND    T2.COL2 IN ('A', 'B');")]
q['options']=["라","나, 라, 마","가, 나, 라","나, 라"]; q['correctIndex']=3
q['explanation']=("먼저 COL2 로 조인하면 가·라(A), 나(B), 다·마(C) 가 모두 T2 와 이어진다. "
 "WHERE 의 T1.COL3 >= 3 으로 가(2)와 다(NULL)가 빠지고, T2.COL2 IN ('A', 'B') 로 C 인 마가 빠진다. WHERE 1 = 1 은 늘 참이라 영향이 없다. "
 "나, 라 가 남는다. 정답은 ④번이다. "
 "① 은 T2 에 B 가 있다는 것을 놓쳤다. ② 는 IN 조건을 무시했다. ③ 은 COL3 조건을 무시했다. "
 "PostgreSQL 16 에서 실행한 결과도 나, 라 다.")
for k in [('2',20),('2',22),('2',23),('2',38),('2',40),('2',42),('2',50)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
