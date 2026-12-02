import json,unicodedata
p='scripts/authored/round-57.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
# 2-36
q=Q[('2',36)]
q['title']="아래 SQL ㄱ~ㄹ 중 실행하면 오류가 나는 것의 개수는?"
q['references']=[S("-- ㄱ\nSELECT DEPTNO, SUM(SAL)\nFROM   EMP\nGROUP  BY DEPTNO;\n-- ㄴ\nSELECT DEPTNO, SAL\nFROM   EMP\nGROUP  BY DEPTNO;\n-- ㄷ\nSELECT DEPTNO, SUM(SAL)\nFROM   EMP;\n-- ㄹ\nSELECT DEPTNO, AVG(SAL)\nFROM   EMP\nGROUP  BY DEPTNO\nORDER  BY AVG(SAL);")]
# 2-44
q=Q[('2',44)]
q['title']="아래 EMP 에 SQL 을 실행해 결과 표를 얻으려 할 때 ( ? ) 에 들어갈 절로 옳은 것은? (정렬은 무시)"
q['references']=[T("EMP",["DEPT","JOB","SAL"],[["10","CLERK","1000"],["10","MGR","2000"],["10","CLERK","500"],["20","CLERK","3000"],["20","ANAL","4000"],["30","MGR","1500"]]),
 S("SELECT DEPT, JOB, SUM(SAL)\nFROM   EMP\n(   ?   );"),
 T("결과",["DEPT","JOB","SUM(SAL)"],[["10","CLERK","1500"],["10","MGR","2000"],["10","NULL","3500"],["20","ANAL","4000"],["20","CLERK","3000"],["20","NULL","7000"],["30","MGR","1500"],["30","NULL","1500"],["NULL","NULL","12000"]])]
q['explanation']=("결과에는 (DEPT, JOB) 별 합계 5 행, 부서별 소계(JOB 이 NULL) 3 행, 전체 합계(둘 다 NULL) 1 행이 있다. JOB 별 소계(DEPT 만 NULL)는 없다. "
 "ROLLUP(DEPT, JOB) 은 (DEPT, JOB) → (DEPT) → () 순으로 오른쪽부터 하나씩 빼며 묶으므로 정확히 이 9 행을 만든다. 정답은 ①번이다. "
 "② GROUPING SETS(DEPT, JOB) 은 부서별 3 행과 JOB 별 3 행만 만들고 (DEPT, JOB) 행과 전체 합계가 없다(6 행). "
 "③ GROUP BY DEPT, JOB 은 소계 없이 5 행이다. "
 "④ CUBE(DEPT, JOB) 는 JOB 별 소계(CLERK 4500, MGR 3500, ANAL 4000)까지 더해 12 행이다. "
 "PostgreSQL 16 에서 ROLLUP 9 행, GROUPING SETS 6 행, CUBE 12 행이다.")
# 2-46
q=Q[('2',46)]
q['title']="아래 SQL 의 ( 목록 ) 에 ㉠~㉥ 을 각각 넣어 실행할 때 오류가 나는 것을 모두 고른 것은?"
txt=[r for r in q['references'] if r['type']=='text'][0]
q['references']=[S("SELECT ( 목록 )\nFROM   EMP\nGROUP  BY JOB, DEPT;"),txt]
# 2-47
q=Q[('2',47)]
q['title']="아래 회원 테이블에서 NAME 이 같은 회원 중 ID 가 가장 작은 행만 남기려 한다. 실행 결과가 아래 표와 같아지는 SQL 로 옳은 것은?"
q['references']=[T("회원",["ID","NAME"],[["1","홍길동"],["2","김철수"],["3","홍길동"],["4","홍길동"],["5","김철수"]]),T("결과",["ID","NAME"],[["1","홍길동"],["2","김철수"]])]
q['options']=["DELETE FROM 회원\nWHERE ID NOT IN (SELECT MIN(ID)\n                 FROM   회원\n                 GROUP  BY NAME);",
 "DELETE FROM 회원\nWHERE ID IN (SELECT MAX(ID)\n             FROM   회원\n             GROUP  BY NAME);",
 "DELETE FROM 회원\nWHERE ID NOT IN (SELECT MAX(ID)\n                 FROM   회원\n                 GROUP  BY NAME);",
 "DELETE FROM 회원\nWHERE ID NOT IN (SELECT MIN(ID)\n                 FROM   회원\n                 GROUP  BY ID);"]; q['correctIndex']=0
q['explanation']=("NAME 별로 묶어 MIN(ID) 를 구하면 홍길동 1, 김철수 2 다. ① 은 이 목록에 없는 ID(3, 4, 5)를 지워 1, 2 만 남긴다. 정답은 ①번이다. "
 "② 는 NAME 별 가장 큰 ID(4, 5)만 지운다. 홍길동이 1, 3 두 행 남아 1, 2, 3 이 된다. "
 "③ 은 가장 큰 ID 를 남기는 쪽이라 4, 5 가 남는다. "
 "④ 는 ID 로 묶어 서브쿼리가 모든 ID 를 돌려주므로 아무 행도 지우지 않는다. "
 "PostgreSQL 16 에서 실행한 뒤 남은 ID 는 ① 1, 2 / ② 1, 2, 3 / ③ 4, 5 / ④ 1~5 다.")
# 2-48
q=Q[('2',48)]
q['title']="아래 SQL 과 실행 결과가 같은 SQL 은?"
q['references']=[T("회원",["회원ID","회원명"],[["M001","김철수"],["M002","이영희"],["M003","박민수"],["M004","최지우"],["M005","정하늘"]]),T("탈퇴",["회원ID"],[["M002"],["NULL"],["M004"]]),
 S("SELECT M.*\nFROM   회원 M\nWHERE  NOT EXISTS\n       (SELECT 'X'\n        FROM   탈퇴 T\n        WHERE  T.회원ID = M.회원ID);")]
q['options']=["SELECT M.*\nFROM   회원 M\nWHERE  M.회원ID NOT IN\n       (SELECT T.회원ID FROM 탈퇴 T);",
 "SELECT M.*\nFROM   회원 M\nWHERE  EXISTS\n       (SELECT 1 FROM 탈퇴 T\n        WHERE  T.회원ID = M.회원ID);",
 "SELECT M.*\nFROM   회원 M LEFT JOIN 탈퇴 T\n       ON T.회원ID = M.회원ID\nWHERE  T.회원ID IS NULL;",
 "SELECT M.*\nFROM   회원 M\nWHERE  M.회원ID <> ALL\n       (SELECT T.회원ID FROM 탈퇴 T);"]; q['correctIndex']=2
q['explanation']=("주어진 SQL 은 탈퇴에 같은 회원ID 가 없는 회원, 곧 M001, M003, M005 를 돌려준다. 탈퇴의 NULL 행은 T.회원ID = M.회원ID 가 참이 되지 않아 결과에 영향이 없다. "
 "③ 은 LEFT JOIN 으로 짝이 없는 회원의 T.회원ID 를 NULL 로 채운 뒤 그 행만 고르므로 같은 3 행이다. 정답은 ③번이다. "
 "① NOT IN 과 ④ <> ALL 은 목록에 NULL 이 있으면 비교가 UNKNOWN 이 되어 0 행이다. "
 "② EXISTS 는 반대로 탈퇴한 M002, M004 를 돌려준다. "
 "PostgreSQL 16 에서 ③ 은 M001, M003, M005, ①·④ 는 0 행, ② 는 M002, M004 다.")
for k in [('2',36),('2',44),('2',46),('2',48)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
for k in [('2',47),('2',48)]:
    for o in Q[k]['options']: W(o,k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
