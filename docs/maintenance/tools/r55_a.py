import json,unicodedata
p='scripts/authored/round-55.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
col=lambda v:[[x] for x in v]
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
q=Q[('1',4)]
q['title']="주식별자가 (학번, 과목코드)인 아래 수강 테이블에는 아직 아무도 신청하지 않은 새 과목의 과목명을 저장할 수 없다. 이 이상 현상과 이를 해결하는 정규화를 바르게 짝지은 것은?"
q['references']=[T("수강",["학번","과목코드","과목명","성적"],[["S1","C1","SQL","A"],["S2","C1","SQL","B"],["S1","C2","모델링","A"],["S3","C3","튜닝","B+"],["S2","C2","모델링","C"]])]
q['explanation']=("과목명은 과목코드만으로 정해진다(C1 은 언제나 SQL). 주식별자 (학번, 과목코드) 의 일부에만 종속한 부분 종속이다. "
 "새 과목 C4 의 과목명을 넣으려 해도 신청한 학생이 없으면 학번을 채울 수 없어 행을 만들 수 없다. 원하지 않는 값까지 있어야 저장할 수 있는 것이 삽입 이상이다. "
 "부분 종속을 떼어 내 과목(과목코드, 과목명)을 만드는 제2정규화로 해결한다. 정답은 ②번이다. "
 "갱신 이상은 같은 과목명이 여러 행에 있어 일부만 바뀌는 문제, 삭제 이상은 S3 의 수강을 지우면 C3 튜닝 정보까지 사라지는 문제다. 제3정규화는 이행 종속을 없애는 단계라 여기에 해당하지 않는다.")
q=Q[('1',6)]
q['title']="아래 세 테이블은 모두 사원(기본키: 사번)과 식별자 관계다. 기본키가 사원상세는 (사번), 사원경력은 (사번, 경력순번), 사원자격은 (사번, 자격코드)일 때, 사원과 사원상세·사원경력·사원자격의 관계차수를 차례로 나열한 것은?"
q['references']=[T("사원상세",["사번","주소","취미"],[["1001","서울","등산"],["1002","부산","독서"],["1003","대전","NULL"]]),
 T("사원경력",["사번","경력순번","회사명"],[["1001","1","가전자"],["1001","2","나물산"],["1003","1","다상사"]]),
 T("사원자격",["사번","자격코드","취득일"],[["1001","SQLD","2023-05"],["1002","SQLD","2024-03"],["1002","ADsP","2024-11"]])]
q['explanation']=("사원상세의 기본키는 사번 하나다. 한 사원에 사원상세 행이 많아야 하나라 1:1 이다(1001, 1002, 1003 이 한 번씩). "
 "사원경력은 (사번, 경력순번) 이 기본키라 한 사번에 경력순번을 달리해 여러 행을 둘 수 있다(1001 의 1, 2). 1:M 이다. "
 "사원자격도 (사번, 자격코드) 가 기본키라 한 사원이 여러 자격을 가질 수 있다(1002 의 SQLD, ADsP). 1:M 이다. "
 "1:1, 1:M, 1:M 이다. 정답은 ②번이다. "
 "식별자 관계라도 부모의 기본키만으로 자식의 기본키가 끝나면 1:1, 다른 칼럼이 더해지면 1:M 이 된다.")
q=Q[('2',13)]
q['options']=["","","",""]
for refs in q['optionReferences']:
    for r in refs: r.pop('caption',None)
q=Q[('2',20)]
q['title']="아래 T1, T2 를 V 칼럼으로 LEFT, FULL, RIGHT OUTER JOIN 했을 때 결과 행 수로 옳은 것은?"
q['references']=[T("T1",["V"],col(["1","2","3","3","NULL"])),T("T2",["V"],col(["3","4","5","6","NULL"]))]
q['options']=["LEFT 5, FULL 8, RIGHT 6","LEFT 4, FULL 8, RIGHT 5","LEFT 5, FULL 11, RIGHT 6","LEFT 5, FULL 9, RIGHT 6"]; q['correctIndex']=3
q['explanation']=("같은 값으로 이어지는 것은 3 뿐이다. T1 의 3 두 행이 T2 의 3 한 행과 이어져 2 행이 된다. NULL = NULL 은 참이 아니라 NULL 끼리는 이어지지 않는다. "
 "LEFT 는 2 행에 T1 의 짝 없는 1, 2, NULL 을 더해 5 행, RIGHT 는 T2 의 짝 없는 4, 5, 6, NULL 을 더해 6 행이다. FULL 은 2 + 3 + 4 = 9 행이다. 정답은 ④번이다. "
 "① 은 NULL 끼리 이어진다고 보았다. ② 는 T1 의 중복된 3 을 한 번만 셌다. ③ 은 FULL 을 LEFT 와 RIGHT 를 더한 값으로 보아 이어진 2 행을 두 번 셌다. "
 "PostgreSQL 16 에서 실행한 결과도 5, 9, 6 이다.")
q=Q[('2',30)]
q['title']="아래 EMP, DEPT 테이블에 대한 SQL 중 결과 행 수가 나머지와 다른 것은?"
q['references']=[T("EMP",["EMPNO","DEPT_NO","LOC"],[["1","10","서울"],["2","20","부산"],["3","10","부산"],["4","NULL","서울"]]),T("DEPT",["DEPT_NO","DNAME","LOC"],[["10","영업","서울"],["20","인사","부산"],["30","기획","서울"]])]
q['options']=["SELECT *\nFROM   EMP A INNER JOIN DEPT B\n       ON A.DEPT_NO = B.DEPT_NO;","SELECT *\nFROM   EMP A INNER JOIN DEPT B\n       USING (DEPT_NO);","SELECT *\nFROM   EMP A NATURAL JOIN DEPT B;","SELECT *\nFROM   EMP A, DEPT B\nWHERE  A.DEPT_NO = B.DEPT_NO;"]; q['correctIndex']=2
q['explanation']=("①·②·④ 는 모두 DEPT_NO 하나로만 조인한다. 사원 1, 2, 3 이 이어지고 DEPT_NO 가 NULL 인 사원 4 는 빠져 3 행이다(② 는 DEPT_NO 칼럼이 한 번만 나올 뿐 행 수는 같다). "
 "③ NATURAL JOIN 은 이름이 같은 칼럼 DEPT_NO 와 LOC 를 모두 조건으로 쓴다. 사원 3 은 DEPT_NO 가 10 이지만 LOC 가 부산이라 영업(서울)과 이어지지 않는다. 사원 1, 2 의 2 행이다. "
 "결과 행 수가 다른 것은 ③번이다. "
 "PostgreSQL 16 에서 ①·②·④ 는 3 행, ③ 은 2 행이다.")
q=Q[('2',33)]
q['title']="아래 T 테이블에 SQL 을 실행했을 때 결과 행 수와 첫 번째 행의 AAB, BBA 값으로 옳은 것은? (Oracle 기준)"
q['options']=["4행, AAB 2 · BBA 20","6행, AAB 2 · BBA 20","4행, AAB 20 · BBA 2","별칭이 서로 달라 오류가 발생한다"]
q=Q[('2',42)]
q['title']="아래 T 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과로 옳은 것은? (Oracle 기준)"
q['references']=[T("T",["COL1","COL2"],[["0","300"],["300","0"],["100","NULL"],["NULL","50"]]),
 S("-- ㉠\nSELECT COL1 / COL2 FROM T\nWHERE  COL1 = 0 AND COL2 = 300;\n-- ㉡\nSELECT COL1 / COL2 FROM T\nWHERE  COL1 = 300 AND COL2 = 0;\n-- ㉢\nSELECT COL1 / COL2 FROM T\nWHERE  COL1 = 100\nAND    COL2 IS NULL;")]
q['options']=["0, 0, 0","0, 오류, NULL","NULL, 오류, 0","0, NULL, 오류"]
q=Q[('2',44)]
q['title']="아래 수강 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과를 차례로 나열한 것은?"
q['references']=[T("수강",["과목"],col(["물리학","수학","공학개론","학습법","화학","NULL","통계학과"])),
 S("-- ㉠\nSELECT COUNT(*) FROM 수강\nWHERE  과목 LIKE '%학';\n-- ㉡\nSELECT COUNT(*) FROM 수강\nWHERE  과목 LIKE '학%';\n-- ㉢\nSELECT COUNT(*) FROM 수강\nWHERE  과목 LIKE '_학';\n-- ㉣\nSELECT COUNT(*) FROM 수강\nWHERE  과목 LIKE '%학%';")]
q['options']=["4, 1, 2, 6","3, 1, 2, 7","3, 1, 3, 6","3, 1, 2, 6"]; q['correctIndex']=3
q['explanation']=("% 는 0 글자 이상, _ 는 정확히 한 글자를 뜻한다. "
 "㉠ '%학' 은 '학' 으로 끝나는 값이라 물리학, 수학, 화학 의 3 이다. 통계학과는 '과' 로 끝나 빠진다. "
 "㉡ '학%' 은 '학' 으로 시작하는 학습법 1 이다. "
 "㉢ '_학' 은 두 글자이면서 '학' 으로 끝나는 수학, 화학 의 2 다. 물리학은 세 글자라 빠진다. "
 "㉣ '%학%' 은 '학' 이 어디든 들어 있으면 되므로 NULL 을 뺀 6 이다. NULL 은 LIKE 비교가 UNKNOWN 이다. "
 "3, 1, 2, 6 이다. 정답은 ④번이다. "
 "① 은 ㉠ 에 통계학과를 넣었다. ② 는 ㉣ 에서 NULL 도 센다고 보았다. ③ 은 _ 를 '한 글자 이상' 으로 보아 물리학을 넣었다. "
 "PostgreSQL 16 에서 실행한 결과도 3, 1, 2, 6 이다.")
q=Q[('2',45)]
q['title']="아래 T 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과를 차례로 나열한 것은?"
q['references']=[T("T",["ID","VAL"],[["1","10"],["2","NULL"],["3","30"],["4","10"],["5","0"]]),
 S("-- ㉠\nSELECT COUNT(*) FROM T\nWHERE  VAL IS NOT NULL;\n-- ㉡\nSELECT COUNT(*) FROM T\nWHERE  VAL <> 10;\n-- ㉢\nSELECT COUNT(*) FROM T\nWHERE  NOT (VAL = 10);\n-- ㉣\nSELECT COUNT(*) FROM T\nWHERE  NVL(VAL, 0) <> 10;")]
q['options']=["4, 3, 3, 3","4, 2, 3, 3","3, 2, 2, 3","4, 2, 2, 3"]; q['correctIndex']=3
q['explanation']=("㉠ NULL 이 아닌 값은 10, 30, 10, 0 의 4 개다. "
 "㉡ VAL <> 10 은 30 과 0 의 2 행이다. NULL 은 비교 결과가 UNKNOWN 이라 빠진다. "
 "㉢ NOT (VAL = 10) 도 NULL 행은 NOT UNKNOWN = UNKNOWN 이라 빠져 ㉡ 과 같은 2 행이다. "
 "㉣ NVL 로 NULL 을 0 으로 바꾸면 ID 2 도 0 <> 10 이 참이 되어 30, 0, 0 의 3 행이다. "
 "4, 2, 2, 3 이다. 정답은 ④번이다. "
 "① 은 NULL 이 <> 비교를 통과한다고 보았다. ② 는 NOT 을 붙이면 NULL 행도 참이 된다고 보았다. ③ 은 ㉠ 에서 0 을 NULL 처럼 뺐다. "
 "PostgreSQL 16 에서 COALESCE 로 바꿔 실행한 결과도 4, 2, 2, 3 이다.")
q=Q[('2',42)]
q['explanation']=("각 SQL 은 조건에 맞는 한 행으로 나눗셈을 한다. "
 "㉠ 0 / 300 은 0 이다. "
 "㉡ 300 / 0 은 0 으로 나누기라 오류가 난다(ORA-01476). WHERE 로 그 행이 골라졌으므로 계산을 피할 수 없다. "
 "㉢ 100 / NULL 처럼 산술 연산에 NULL 이 섞이면 결과는 오류가 아니라 NULL 이다. "
 "0, 오류, NULL 이다. 정답은 ②번이다. "
 "① 은 0 으로 나눠도 0 이 된다고 보았다. ③ 은 ㉠ 과 ㉢ 을 바꿨다. ④ 는 ㉡ 과 ㉢ 을 바꿨다. "
 "PostgreSQL 16 에서도 ㉠ 0, ㉡ division by zero 오류, ㉢ NULL 이다.")
for k in [('2',42),('2',44),('2',45)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
for o in Q[('2',30)]['options']: W(o,'30')
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
