import json,unicodedata
p='scripts/authored/round-57.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
Q[('1',6)]['references'][0]['caption']="고객·계약·납부자"
Q[('1',8)]['title']="아래 ERD 에서 주문상세의 식별자에 대한 설명으로 옳지 않은 것은?"
Q[('2',35)]['references'][0]['caption']="부서·사원"
Q[('2',41)]['title']="아래 TUTOR, CLASS 테이블에 SQL 을 실행했을 때 결과 행 수는?"
for k in [('2',45),('2',50)]: Q[k]['options']=["","","",""]
# 1-3
q=Q[('1',3)]
q['title']="기본키가 (학번, 과목코드)인 아래 수강신청 테이블에 대한 설명으로 옳은 것은?"
q['references']=[T("수강신청",["학번","과목코드","이름","과목명","교수","교수연구실"],[["2101","C1","민수","DB","김교수","301"],["2101","C2","민수","OS","이교수","402"],["2102","C1","영희","DB","김교수","301"],["2103","C3","철수","NW","김교수","301"],["2103","C2","철수","OS","이교수","402"]])]
q['explanation']=("표를 보면 이름은 학번만으로 정해지고(2101 → 민수), 과목명과 교수는 과목코드만으로 정해진다(C2 → OS, 이교수). 교수연구실은 교수에 따라 정해진다(김교수 → 301). "
 "이름은 기본키 (학번, 과목코드) 가운데 학번에만 종속하는 부분 함수 종속이다. 부분 종속이 있으면 제2정규형을 만족하지 않는다. 정답은 ③번이다. "
 "① 원자값과 기본키는 제1정규형의 조건일 뿐이고, 부분·이행 종속이 남아 있어 3정규형이 아니다. "
 "② 교수 → 교수연구실 은 기본키가 아닌 칼럼 사이의 종속(과목코드 → 교수 → 교수연구실)이라 이행 함수 종속이다. "
 "④ 2정규화로 과목(과목코드, 과목명, 교수, 교수연구실)을 떼어 내도 그 안에 교수 → 교수연구실 이 남는다. 이행 종속은 3정규화에서 없앤다.")
# 2-18
q=Q[('2',18)]
q['title']="아래 A, B 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수를 차례로 나열한 것은? (오류가 나면 '오류')"
q['references']=[T("A",["V"],[["1"],["2"],["3"],["3"],["NULL"]]),T("B",["V"],[["2"],["4"],["NULL"]]),
 S("-- ㉠\nSELECT * FROM A\nWHERE  A.V <> (SELECT V FROM B);\n-- ㉡\nSELECT * FROM A\nMINUS\nSELECT * FROM B;\n-- ㉢\nSELECT * FROM A\nWHERE  A.V NOT IN (SELECT V\n                   FROM   B);\n-- ㉣\nSELECT * FROM A\nWHERE  NOT EXISTS (\n         SELECT 1 FROM B\n         WHERE  B.V = A.V);")]
q['options']=["오류, 2, 3, 4","오류, 3, 0, 4","3, 2, 0, 4","오류, 2, 0, 4"]; q['correctIndex']=3
q['explanation']=("㉠ 은 = · <> 같은 단일 행 비교 연산자 오른쪽에 3 행을 돌려주는 서브쿼리를 썼다. 실행하면 오류다(ORA-01427). "
 "㉡ MINUS 는 중복을 없앤 뒤 A 에만 있는 값을 남긴다. 집합 연산은 NULL 끼리를 같은 값으로 보므로 NULL 은 B 에도 있어 빠진다. 1, 3 의 2 행이다. "
 "㉢ NOT IN 목록에 NULL 이 있으면 V <> NULL 이 UNKNOWN 이 되어 어떤 행도 참이 되지 않는다. 0 행이다. "
 "㉣ NOT EXISTS 는 행마다 같은 값이 B 에 있는지만 본다. 2 만 빠지고 1, 3, 3, NULL 의 4 행이다. A 의 NULL 은 B.V = NULL 이 참이 아니라 '없음' 으로 남는다. "
 "오류, 2, 0, 4 다. 정답은 ④번이다. "
 "① 은 ㉢ 에서 B 의 NULL 을 무시했다. ② 는 MINUS 에서 NULL 끼리 다르다고 보았다. ③ 은 ㉠ 이 여러 값과 차례로 비교한다고 보았다. "
 "PostgreSQL 16 에서 ㉡(EXCEPT)·㉢·㉣ 은 2, 0, 4 행이고 ㉠ 은 오류다.")
# 2-22
q=Q[('2',22)]
q['title']="아래 부서 테이블에 SQL 을 실행했을 때 결과(출력 순서대로)로 옳은 것은?"
q['references']=[T("부서",["부서","상위","부서명"],[["1","NULL","본사"],["10","1","영업본부"],["20","1","기술본부"],["100","10","영업1팀"],["110","10","영업2팀"],["200","20","개발팀"]]),
 S("SELECT 부서명\nFROM   부서\nSTART  WITH 부서 = 100\nCONNECT BY PRIOR 상위 = 부서;")]
q['options']=["영업1팀","본사, 영업본부, 영업1팀","영업1팀, 영업2팀, 영업본부, 본사","영업1팀, 영업본부, 본사"]; q['correctIndex']=3
q['explanation']=("START WITH 로 영업1팀(100)에서 시작한다. CONNECT BY PRIOR 상위 = 부서 는 '앞 행의 상위 값과 부서가 같은 행' 을 다음 행으로 잇는다. 즉 부모 쪽으로 올라가는 역방향 전개다. "
 "100 의 상위 10(영업본부), 10 의 상위 1(본사) 순으로 올라가고, 본사의 상위는 NULL 이라 멈춘다. 영업1팀, 영업본부, 본사 다. 정답은 ④번이다. "
 "① 은 PRIOR 부서 = 상위(순방향, 자식 쪽 전개)일 때의 결과다. 100 의 자식이 없어 영업1팀 하나만 나온다. "
 "② 는 출력 순서를 거꾸로 보았다. 계층 질의는 시작 행부터 전개 순서대로 출력한다. "
 "③ 은 형제인 영업2팀까지 따라간다고 보았다. 역방향 전개는 부모만 따라간다. "
 "PostgreSQL 16 에서 같은 전개를 재귀 CTE 로 실행한 결과도 영업1팀, 영업본부, 본사 다.")
# 2-25
q=Q[('2',25)]
q['title']="아래 T 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과를 차례로 나열한 것은?"
q['references']=[T("T",["COL1","COL2"],[["1","1"],["2","3"],["NULL","NULL"],["5","5"],["NULL","0"],["4","NULL"],["0","0"]]),
 S("-- ㉠\nSELECT COUNT(*) FROM T\nWHERE  COL1 = COL2;\n-- ㉡\nSELECT COUNT(*) FROM T\nWHERE  NVL(COL1, 0) = NVL(COL2, 0);\n-- ㉢\nSELECT COUNT(*) FROM T\nWHERE  COL1 <> COL2;")]
q['options']=["4, 5, 1","3, 5, 3","3, 4, 1","3, 5, 1"]; q['correctIndex']=3
q['explanation']=("㉠ NULL 이 들어간 비교는 UNKNOWN 이라 WHERE 를 통과하지 못한다. (1, 1), (5, 5), (0, 0) 의 3 행이다. "
 "㉡ NVL 로 NULL 을 0 으로 바꾼 뒤 비교한다. ㉠ 의 3 행에 (NULL, NULL) → (0, 0), (NULL, 0) → (0, 0) 이 더해져 5 행이다. (4, NULL) 은 (4, 0) 이라 다르다. "
 "㉢ <> 도 NULL 이 있으면 UNKNOWN 이라 (2, 3) 1 행뿐이다. "
 "3, 5, 1 이다. 정답은 ④번이다. "
 "① 은 NULL = NULL 을 참으로 보았다. ② 는 NULL 과 값을 비교하면 '다르다' 가 참이라고 보았다. ③ 은 NVL 뒤에도 (NULL, 0) 이 다르다고 보았다. "
 "PostgreSQL 16 에서 NVL 을 COALESCE 로 바꿔 실행한 결과도 3, 5, 1 이다.")
# 2-35
q=Q[('2',35)]
q['title']="아래 부서·사원 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과 행 수로 옳은 것은?"
q['references']=[r for r in q['references'] if r['type']!='text']
q['references'][1:1]=[T("부서",["부서코드","이름"],[["D1","영업"],["D2","인사"],["D3","기획"]]),T("사원",["사번","부서코드","이름"],[["1","D1","김"],["2","D2","이"],["3","D1","박"],["4","NULL","최"]])]
q['options']=["3, 3, 3","0, 0, 3","4, 3, 3","0, 3, 3"]; q['correctIndex']=3
q['explanation']=("㉠ NATURAL JOIN 은 이름이 같은 칼럼을 모두 조인 조건으로 쓴다. 부서와 사원에는 부서코드와 이름이 함께 있어 두 칼럼이 모두 같아야 한다. 부서 이름(영업 등)과 사원 이름(김 등)이 같은 행이 없어 0 행이다. "
 "㉡ USING (부서코드) 는 부서코드만 비교한다. 사원 1, 2, 3 이 이어져 3 행이다. 부서코드가 NULL 인 사원 4 와 사원이 없는 D3 은 빠진다. "
 "㉢ ON 조건도 부서코드만 비교해 3 행이다. "
 "0, 3, 3 이다. 정답은 ④번이다. "
 "① 은 NATURAL JOIN 이 부서코드만 쓴다고 보았다. ② 는 USING 도 같은 이름 칼럼을 모두 쓴다고 보았다. ③ 은 부서코드가 NULL 인 사원도 이어진다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 0, 3, 3 이다.")
# 2-42
q=Q[('2',42)]
q['title']="아래 TGT, SRC 테이블에 MERGE 문을 수행한 뒤 TGT 의 내용(ID 순)으로 옳은 것은? (Oracle 기준, 'ID.VAL' 형식)"
q['references']=[T("TGT",["ID","VAL"],[["1","a"],["2","a"],["3","a"]]),T("SRC",["ID","VAL"],[["1","b"],["3","NULL"],["4","c"],["5","d"]]),
 S("MERGE INTO TGT T\nUSING SRC S ON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.VAL = S.VAL\n  WHERE  S.VAL IS NOT NULL\nWHEN NOT MATCHED THEN\n  INSERT (ID, VAL)\n  VALUES (S.ID, S.VAL)\n  WHERE  S.ID < 5;")]
q['options']=["1.b 2.a 3.NULL 4.c","1.b 2.a 3.a 4.c 5.d","1.b 3.a 4.c","1.b 2.a 3.a 4.c"]; q['correctIndex']=3
q['explanation']=("ID 1, 3 이 일치(MATCHED)한다. UPDATE 에 WHERE S.VAL IS NOT NULL 이 붙어 있어 1 만 b 로 바뀌고, SRC 값이 NULL 인 3 은 a 그대로다. "
 "SRC 에만 있는 4, 5 는 NOT MATCHED 인데, INSERT 의 WHERE S.ID < 5 때문에 4 만 들어간다. "
 "TGT 에만 있는 2 는 MERGE 대상이 아니라 그대로 남는다. 1.b 2.a 3.a 4.c 다. 정답은 ④번이다. "
 "① 은 UPDATE 의 WHERE 를 무시했다. ② 는 INSERT 의 WHERE 를 무시했다. ③ 은 SRC 에 없는 TGT 행이 지워진다고 보았다. "
 "PostgreSQL 16 에서 WHEN MATCHED AND … / WHEN NOT MATCHED AND … 로 같은 조건을 걸어 실행한 결과도 1.b 2.a 3.a 4.c 다.")
for k in [('2',18),('2',22),('2',25),('2',42)]:
    for r in Q[k]['references']:
        if r['type']=='sql':
            for l in r['code'].split('\n'):
                w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
