import sys,unicodedata,json; sys.path.insert(0,'..'); from mclib import *
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
L='㉠㉡㉢㉣㉤'
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
def lab(stmts): return '\n'.join(f"-- {L[i]}\n{s}" for i,s in enumerate(stmts))
def dual(e):
    one=f"SELECT {e} FROM DUAL;"
    return one if sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in one)<=39 else f"SELECT {e}\nFROM   DUAL;"
def setrefs(Q,k,refs,title=None):
    q=Q[k]; q['references']=refs
    if title: q['title']=title
    for r in refs:
        if r['type']=='sql': W(r['code'],k)
done=[]
# 62
p,d,Q=load(62)
setrefs(Q,('2',15),[S(lab([dual(e) for e in ["NVL2(NULL, 'A', 'B')","NULLIF('A', 'A')","LENGTH('')","DECODE(NULL, NULL, 'Y')","'A' || NULL"]]))],"Oracle 에서 다음 SQL ㉠~㉤ 중 결과가 NULL 이 아닌 것만 모두 고른 것은?")
save(p,d); done.append('62-2-15')
# 61
p,d,Q=load(61)
setrefs(Q,('2',20),[T("주문",["주문일자","상품코드","수량"],[["D1","P1","10"],["D1","P2","20"],["D2","P1","30"]]),
 S(lab(["SELECT 주문일자, 상품코드, SUM(수량)\nFROM   주문\nGROUP  BY ROLLUP((주문일자,\n                   상품코드));","SELECT 주문일자, 상품코드, SUM(수량)\nFROM   주문\nGROUP  BY ROLLUP(주문일자,\n                  상품코드);","SELECT 주문일자, 상품코드, SUM(수량)\nFROM   주문\nGROUP  BY CUBE((주문일자,\n                 상품코드));"]))],"아래 주문 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과 행 수로 옳은 것은?")
q=Q[('2',39)]
setrefs(Q,('2',39),[T("EMP",["EMPNO","ENAME","SAL"],[["1","김","NULL"],["2","이","0"],["3","박","200"]]),
 S("-- [기준]\nSELECT CASE WHEN SAL IS NULL THEN 100\n            ELSE SAL END\nFROM   EMP;"),
 S(lab(["SELECT NVL(SAL, 100) FROM EMP;","SELECT NVL2(SAL, SAL, 100)\nFROM   EMP;","SELECT NVL2(SAL, 100, SAL)\nFROM   EMP;","SELECT DECODE(SAL, NULL, 100, SAL)\nFROM   EMP;","SELECT COALESCE(NULLIF(SAL, 0), 100)\nFROM   EMP;"]))],"아래 EMP 테이블에서 [기준] SQL 과 모든 행의 결과가 같은 SQL 만 모두 고른 것은? (Oracle 기준)")
save(p,d); done+=['61-2-20','61-2-39']
# 59
p,d,Q=load(59)
setrefs(Q,('2',14),[T("EMP",["EMPNO","ENAME","COMM"],[["1","김","NULL"],["2","이","0"],["3","박","300"]]),
 S(lab(["SELECT NVL2(COMM, COMM * 2, 0)\nFROM   EMP;","SELECT NVL(COMM * 2, 0)\nFROM   EMP;","SELECT COALESCE(COMM, 0) * 2\nFROM   EMP;","SELECT DECODE(COMM, NULL, 0,\n                    COMM * 2)\nFROM   EMP;","SELECT CASE WHEN COMM = NULL THEN 0\n            ELSE COMM * 2 END\nFROM   EMP;"]))],"아래 EMP 테이블에서 'COMM 이 NULL 이면 0, 아니면 COMM 의 2배' 를 돌려주려 한다. SQL ㉠~㉤ 중 항상 원하는 결과를 내는 것만 모두 고른 것은? (Oracle 기준)")
save(p,d); done.append('59-2-14')
# 58
p,d,Q=load(58)
q=Q[('2',39)]
refs=q['references']; i=[j for j,r in enumerate(refs) if r['type']=='sql'][0]
refs[i]=S(lab(["SELECT COALESCE(휴대폰, 집, 회사)\nFROM   연락처\nWHERE  이름 = '나';","SELECT COALESCE(휴대폰, 집)\nFROM   연락처\nWHERE  이름 = '나';"]))
refs[i+1]['code']=refs[i+1]['code'].replace('-- ','').replace('\n',"\n",0)
refs[i+1]['code']="-- ㉢, ㉣\n"+refs[i+1]['code']
setrefs(Q,('2',39),refs,"아래 연락처 테이블에 SQL 을 실행했을 때 ㉠, ㉡, ㉢, ㉣ 의 값을 차례로 나열한 것은?")
save(p,d); done.append('58-2-39')
# 57
p,d,Q=load(57)
setrefs(Q,('2',12),[S(lab([dual(e) for e in ["SUBSTR('abcdefgh', 0, 3)","SUBSTR('abcdefgh', 9)","SUBSTR('abcdefgh', -3, 2)","SUBSTR('abcdefgh', 8, -2)","SUBSTR('abcdefgh', 3, 0)"]]))],"Oracle 에서 아래 SQL ㉠~㉤ 의 결과가 NULL 인 것만 모두 고른 것은?")
save(p,d); done.append('57-2-12')
# 56
p,d,Q=load(56)
setrefs(Q,('2',22),[T("T",["ID","C","NAME"],[["1","10","가"],["2","NULL","나"]]),
 S(lab(["SELECT CASE C WHEN NULL THEN -1\n              ELSE 0 END\nFROM   T\nWHERE  ID = 2;","SELECT CASE WHEN C IS NULL THEN -1\n            ELSE 0 END\nFROM   T\nWHERE  ID = 2;","SELECT DECODE(C, NULL, -1, 0)\nFROM   T\nWHERE  ID = 2;","SELECT NVL2(C, 0, -1)\nFROM   T\nWHERE  ID = 2;"]))],"아래 T 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과를 차례로 나열한 것은? (Oracle 기준)")
save(p,d); done.append('56-2-22')
# 55
p,d,Q=load(55)
U=lambda a,op,b:f"(SELECT V FROM A\n {op}\n SELECT V FROM B)" if a else ""
def blk(x,op,y): return f"(SELECT V FROM A\n {x}\n SELECT V FROM B)\n{op}\n(SELECT V FROM A\n {y}\n SELECT V FROM B);"
setrefs(Q,('2',41),[T("A",["NO","V","NAME"],[["1","1","가"],["2","2","나"],["3","3","다"]]),T("B",["NO","V","NAME"],[["1","2","갑"],["2","3","을"],["3","4","병"]]),
 S(lab([blk("UNION","UNION ALL","INTERSECT"),blk("UNION","UNION","UNION"),blk("INTERSECT","UNION ALL","MINUS"),blk("UNION","MINUS","INTERSECT")]))],"아래 A, B 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수로 옳은 것은?")
save(p,d); done.append('55-2-41')
# 54
p,d,Q=load(54)
setrefs(Q,('2',28),[T("TAB",["ID","COL","NAME"],[["1","A","가"],["2","B","나"],["3","C","다"],["4","NULL","라"]]),
 S(lab(["SELECT * FROM TAB\nWHERE  COL IN ('A', 'B', NULL);","SELECT * FROM TAB\nWHERE  COL NOT IN ('A', 'B', NULL);","SELECT * FROM TAB\nWHERE  COL NOT IN ('A', 'B');","SELECT * FROM TAB\nWHERE  COL = 'A' OR COL IS NULL;"]))],"아래 TAB 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수로 옳은 것은?")
setrefs(Q,('2',44),[T("T",["ID","분류","품명"],[["1","A","볼펜"],["2","B","노트"],["3","C","가위"],["4","NULL","풀"]]),
 S(lab(["SELECT CASE WHEN 분류 IN ('A', 'B')\n            THEN '취급'\n            ELSE '취급안함' END\nFROM   T;","SELECT CASE WHEN 분류 NOT IN ('A', 'B')\n            THEN '취급안함'\n            ELSE '취급' END\nFROM   T;","SELECT DECODE(분류, 'A', '취급',\n                    'B', '취급',\n                    '취급안함')\nFROM   T;"]))],"아래 T 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 '취급안함' 이 나오는 행 수로 옳은 것은? (Oracle 기준)")
save(p,d); done+=['54-2-28','54-2-44']
# 53
p,d,Q=load(53)
setrefs(Q,('2',15),[S(lab([dual(e) for e in ["SUBSTR('ABC', 5)","LENGTH('')","CONCAT('A', NULL)","DECODE('X', 'Y', 1)","INSTR('ABC', 'Z')"]]))],"아래 SQL ㉠~㉤ 중 Oracle 에서 NULL 을 반환하는 것만 모두 고른 것은?")
rg=lambda s,pat,extra='':f"SELECT REGEXP_SUBSTR(\n         '{s}',\n         '{pat}'{extra})\nFROM   DUAL;"
setrefs(Q,('2',38),[S(lab([rg('kim@mail.co.kr','@[^.]+\\.[a-z.]+'),rg('lee@nodot','@[^.]+\\.[a-z.]+'),rg('kim@mail.co.kr','[^@]+$'),rg('kim@mail.co.kr','[a-z]+',', 1, 3')]))],"다음 SQL ㉠~㉣ 의 결과를 차례대로 나열한 것은? (Oracle 기준)")
save(p,d); done+=['53-2-15','53-2-38']
# 52
p,d,Q=load(52)
t=[r for r in Q[('2',35)]['references'] if r['type']=='table'][0]
setrefs(Q,('2',35),[t,S(lab([f"SELECT A, B, C, SUM(V)\nFROM   T\nGROUP  BY {g};" for g in ["ROLLUP(A, B, C)","ROLLUP(A, (B, C))","ROLLUP((A, B), C)","GROUPING SETS((A, B, C),\n                        ())"]]))],"아래 T 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수를 차례로 나열한 것은?")
save(p,d); done.append('52-2-35')
# 51
p,d,Q=load(51)
setrefs(Q,('2',41),[S(lab([dual(e) for e in ["TO_DATE('2023', 'YYYY')","TO_DATE('202307', 'YYYYMM')","TO_DATE('15', 'DD')","TRUNC(SYSDATE, 'MM')"]]))],"SYSDATE 가 2023-05-10 일 때 아래 SQL ㉠~㉣ 의 결과로 옳은 것은? (Oracle 기준, 모두 2023년이라 월-일만 표시)")
save(p,d); done.append('51-2-41')
# 50
p,d,Q=load(50)
t=[r for r in Q[('2',18)]['references'] if r['type']=='table'][0]
setrefs(Q,('2',18),[t,S(lab([f"SELECT A, B, SUM(V)\nFROM   T\nGROUP  BY {g};" for g in ["ROLLUP(A, B)","CUBE(A, B)","GROUPING SETS(A, B)","ROLLUP(A), B"]]))],"아래 T 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수를 차례로 나열한 것은?")
save(p,d); done.append('50-2-18')
# 48
p,d,Q=load(48)
setrefs(Q,('2',34),[T("성적",["학번","이름","점수"],[["2101","김","95"],["2102","이","85"],["2103","박","72"],["2104","최","55"]]),
 S("SELECT 이름,\n       CASE WHEN 점수 >= 60 THEN 'C'\n            WHEN 점수 >= 80 THEN 'B'\n            WHEN 점수 >= 90 THEN 'A'\n            ELSE 'F'\n       END AS 등급\nFROM   성적\nORDER  BY 점수 DESC;")],"아래 성적 테이블에 SQL 을 실행했을 때 등급의 결과(점수 높은 순)로 옳은 것은?")
save(p,d); done.append('48-2-34')
print(done)
