import json,unicodedata
p='scripts/authored/round-52.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
col=lambda v:[[x] for x in v]
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
q=Q[('1',2)]
q['title']="아래 학과·학생 테이블에서 SQL 을 실행한 뒤 학과와 학생 테이블의 행 수로 옳은 것은?"
erd=q['references'][0]; erd['caption']="학과·학생"
q['references']=[erd,T("학과",["학과코드","학과명"],[["CS","컴퓨터공학"],["EE","전자공학"],["ME","기계공학"]]),T("학생",["학번","이름","학과코드"],[["1001","김철수","CS"],["1002","이영희","CS"],["1003","박민수","EE"],["1004","최지우","NULL"],["1005","정하늘","CS"]]),
 S("CREATE TABLE 학생 (\n  학번     VARCHAR2(10) PRIMARY KEY,\n  이름     VARCHAR2(20),\n  학과코드 VARCHAR2(4),\n  CONSTRAINT FK_학생_학과\n    FOREIGN KEY (학과코드)\n    REFERENCES 학과(학과코드)\n    ON DELETE CASCADE);\n\nDELETE FROM 학과\nWHERE  학과코드 = 'CS';")]
q['options']=["학과 2행, 학생 2행","학과 2행, 학생 5행 (CS 학생의 학과코드는 NULL)","학과 3행, 학생 5행 (참조 무결성 오류로 삭제 실패)","학과 2행, 학생 1행"]; q['correctIndex']=0
q['explanation']=("외래키가 ON DELETE CASCADE 라 부모(학과) 행을 지우면 그 행을 참조하던 자식(학생) 행도 함께 지워진다. "
 "학과 CS 가 지워져 학과는 EE, ME 의 2 행이 남는다. 학생은 CS 를 참조하던 1001, 1002, 1005 가 함께 지워져 1003(EE)과 1004(NULL)의 2 행이 남는다. 정답은 ①번이다. "
 "② 는 ON DELETE SET NULL 일 때의 결과다. ③ 은 삭제 옵션이 없을 때처럼 오류가 난다고 보았다. ④ 는 학과코드가 NULL 인 1004 도 지워진다고 보았다. NULL 인 행은 어떤 부모도 참조하지 않으므로 영향을 받지 않는다. "
 "PostgreSQL 16 에서 같은 구조로 실행한 결과도 학과 2 행, 학생 2 행이다.")
Q[('2',26)]['references'][0]['caption']="제품·생산제품·생산라인"
q=Q[('2',32)]
q['references'][0]=T("T",["COL1"],col(["10","NULL","20","NULL","30"]))
q['title']="아래 T 테이블에 대한 SQL 중 결과가 나머지와 다른 것은?"
q['explanation']=("집계 함수는 NULL 을 빼고 계산한다. ① SUM(COL1) 은 10 + 20 + 30 = 60 이다. ② 는 NULL 을 0 으로 바꿔 더해도 60 이다. "
 "③ AVG(COL1) 은 60 / 3 = 20 이고 COUNT(COL1) 은 NULL 을 뺀 3 이라 20 × 3 = 60 이다. "
 "④ COUNT(*) 는 NULL 행까지 센 5 라 20 × 5 = 100 으로 홀로 다르다. 정답은 ④번이다. "
 "PostgreSQL 16 에서 실행한 결과도 60, 60, 60, 100 이다.")
q=Q[('2',37)]
q['title']="아래 세 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 ㉠ 의 행 수, ㉡ 의 행 수, ㉢ 의 결과를 차례로 나열한 것은? (Oracle 기준)"
q=Q[('2',38)]
q['title']="아래 부서·사원·과제 테이블에서 SQL ㉠, ㉡ 을 차례로 실행했을 때 부서 테이블의 행 수, 사원 1 의 부서코드, 부서코드가 NULL 인 과제 수로 옳은 것은? (실패한 문장은 그 문장만 취소된다)"
erd=q['references'][0]
q['references']=[erd,T("부서",["부서코드"],col(["D1","D2","D3"])),T("사원",["사번","부서코드"],[["1","D1"],["2","D3"]]),T("과제",["과제코드","부서코드"],[["P1","D2"],["P2","D2"],["P3","D3"]]),
 S("CREATE TABLE 사원 (\n  사번     NUMBER PRIMARY KEY,\n  부서코드 VARCHAR2(5) NOT NULL\n    REFERENCES 부서(부서코드)\n    ON DELETE SET NULL);\nCREATE TABLE 과제 (\n  과제코드 VARCHAR2(5) PRIMARY KEY,\n  부서코드 VARCHAR2(5)\n    REFERENCES 부서(부서코드)\n    ON DELETE SET NULL);\n-- ㉠\nDELETE FROM 부서\nWHERE  부서코드 = 'D1';\n-- ㉡\nDELETE FROM 부서\nWHERE  부서코드 = 'D2';")]
q['options']=["1, NULL, 2","3, D1, 0","2, D1, 0","2, D1, 2"]; q['correctIndex']=3
q['explanation']=("ON DELETE SET NULL 은 부모 행을 지울 때 자식의 외래키를 NULL 로 바꾼다. 그런데 사원.부서코드 는 NOT NULL 이다. "
 "㉠ 으로 D1 을 지우면 사원 1 의 부서코드를 NULL 로 바꿔야 하는데 NOT NULL 에 걸려 문장 전체가 실패한다. D1 도 지워지지 않고 사원 1 은 D1 그대로다. "
 "㉡ 으로 D2 를 지우면 D2 를 참조하는 것은 과제 P1, P2 뿐이고, 과제.부서코드 는 NULL 을 허용하므로 둘 다 NULL 로 바뀌며 삭제가 성공한다. "
 "부서는 D1, D3 의 2 행, 사원 1 의 부서코드는 D1, 부서코드가 NULL 인 과제는 2 개다. 정답은 ④번이다. "
 "① 은 ㉠ 도 성공한다고 보았다. ② 는 ㉡ 도 실패한다고 보았다. ③ 은 SET NULL 을 CASCADE 처럼 자식 행을 지우는 것으로 보았다. "
 "PostgreSQL 16 에서 같은 구조로 실행하면 ㉠ 은 not-null 제약 오류, 결과는 2, D1, 2 다.")
q=Q[('2',39)]
lst=[r for r in q['references'] if r['type']=='text'][-1]
erd,sql=q['references'][0],[r for r in q['references'] if r['type']=='sql'][0]
q['references']=[erd,T("매장",["매장코드","지역"],[["S1","서울"],["S2","서울"],["B1","부산"],["B2","부산"]]),T("매출",["매장코드","금액"],[["S1","100"],["S1","50"],["S2","70"],["B1","40"]]),sql,lst]
q=Q[('2',46)]
q['title']="아래 TGT, SRC 테이블에 MERGE 를 실행한 뒤 TGT 의 내용(ID 순)으로 옳은 것은? (Oracle 기준, 'ID.V' 형식)"
q['references']=[T("TGT",["ID","V"],[["1","a"],["2","a"],["3","a"]]),T("SRC",["ID","V"],[["1","b"],["2","a"],["4","c"],["5","NULL"]]),
 S("MERGE INTO TGT T USING SRC S\n  ON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.V = S.V\n  WHERE  T.V <> S.V\nWHEN NOT MATCHED THEN\n  INSERT (ID, V) VALUES (S.ID, S.V)\n  WHERE  S.V IS NOT NULL;")]
q['options']=["1.b 2.a 4.c","1.b 2.a 3.a 4.c 5.NULL","1.b 2.a 3.NULL 4.c","1.b 2.a 3.a 4.c"]; q['correctIndex']=3
q['explanation']=("ID 1, 2 가 일치한다. UPDATE 의 WHERE T.V <> S.V 에 따라 값이 다른 1 만 b 로 바뀌고, 2 는 값이 같아 갱신 대상에서 빠진다(값은 a 그대로). "
 "SRC 에만 있는 4, 5 중 INSERT 의 WHERE S.V IS NOT NULL 을 만족하는 4 만 들어간다. "
 "TGT 에만 있는 3 은 MERGE 대상이 아니라 그대로 남는다. 1.b 2.a 3.a 4.c 다. 정답은 ④번이다. "
 "① 은 SRC 에 없는 3 이 지워진다고 보았다. ② 는 INSERT 의 WHERE 를 무시했다. ③ 은 SRC 에 없는 행이 NULL 로 바뀐다고 보았다. "
 "PostgreSQL 16 에서 WHEN MATCHED AND … / WHEN NOT MATCHED AND … 로 실행한 결과도 1.b 2.a 3.a 4.c 다.")
for k in [('1',2),('2',38),('2',46)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
