import json,unicodedata
p='scripts/authored/round-59.json'; d=json.load(open(p)); Q={(q['subject'],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
col=lambda v:[[x] for x in v]
q=Q[('2과목',36)]
q['title']="아래 세 테이블에 SQL 을 실행했을 때 결과로 옳은 것은? (순서 무관)"
q['references']=[T("T1",["V"],col(["A","B","C","B","NULL","D"])),T("T2",["V"],col(["B","D","NULL"])),T("T3",["V"],col(["C","D","NULL"])),
 S("SELECT V FROM T1\nUNION ALL\nSELECT V FROM T2\nWHERE  V NOT IN (SELECT V\n                 FROM   T3);")]
q['options']=["A, B, B, C, D, NULL, B","A, B, B, C, D, NULL","A, B, C, D, NULL","결과 없음 (0 행)"]; q['correctIndex']=1
q['explanation']=("WHERE 절은 바로 앞의 두 번째 SELECT(T2)에만 붙는다. T1 의 6 행은 조건 없이 모두 나온다. "
 "T2 쪽은 V NOT IN (C, D, NULL) 인데, 목록에 NULL 이 있으면 V <> NULL 비교가 UNKNOWN 이 되어 어떤 행도 참이 되지 않는다. T2 에서는 한 행도 나오지 않는다. "
 "결과는 T1 그대로 A, B, B, C, D, NULL 의 6 행이다. 정답은 ②번이다. "
 "① 은 NOT IN 목록의 NULL 을 무시하고 T2 의 B 를 더했다. ③ 은 UNION ALL 이 중복을 없앤다고 보았다(그것은 UNION). ④ 는 WHERE 절이 두 SELECT 를 합친 결과 전체에 걸린다고 보았다. "
 "PostgreSQL 16 에서 실행하면 6 행이 나오고, T3 에서 NULL 을 빼면 T2 의 B 가 더해져 7 행이 된다.")
q=Q[('2과목',44)]
q['title']="아래 SQL 을 차례로 수행한 뒤 PARENT, CHILD, GCHILD 의 행 수와 GCHILD 에서 CH_ID 가 NULL 인 행 수를 차례로 나열한 것은?"
q['references']=[T("PARENT",["ID","NAME"],[["1","A"],["2","B"],["3","C"]]),T("CHILD",["ID","PAR_ID"],[["10","1"],["11","1"],["12","2"],["13","NULL"]]),T("GCHILD",["ID","CH_ID"],[["100","10"],["101","12"],["102","13"]]),
 S("CREATE TABLE PARENT (\n  ID   NUMBER PRIMARY KEY,\n  NAME VARCHAR2(10));\nCREATE TABLE CHILD (\n  ID     NUMBER PRIMARY KEY,\n  PAR_ID NUMBER\n    REFERENCES PARENT(ID)\n    ON DELETE CASCADE);\nCREATE TABLE GCHILD (\n  ID    NUMBER PRIMARY KEY,\n  CH_ID NUMBER\n    REFERENCES CHILD(ID)\n    ON DELETE SET NULL);\n-- 위 표의 데이터 입력 후\nDELETE FROM PARENT\nWHERE  ID IN (1, 3);")]
q['options']=["1, 2, 2, 0","1, 1, 2, 1","1, 2, 3, 1","3, 4, 3, 0"]; q['correctIndex']=2
q['explanation']=("PARENT 에서 ID 1, 3 이 지워져 1 행(ID 2)이 남는다. "
 "CHILD 는 ON DELETE CASCADE 라 PAR_ID 가 1 인 10, 11 이 함께 지워진다. PAR_ID 가 3 인 행은 없고, 12(PAR_ID 2)와 13(PAR_ID NULL)은 남아 2 행이다. "
 "GCHILD 는 ON DELETE SET NULL 이라 지워진 CHILD 10 을 가리키던 100 의 CH_ID 만 NULL 로 바뀌고 행은 지워지지 않는다. 3 행이 남고 그중 CH_ID 가 NULL 인 행은 1 개다. "
 "1, 2, 3, 1 이다. 정답은 ③번이다. "
 "① 은 CASCADE 가 GCHILD 까지 이어져 100 이 지워진다고 보았다. ② 는 PAR_ID 가 NULL 인 13 도 함께 지워진다고 보았다. ④ 는 자식 행이 있어 삭제가 실패한다고 보았다(옵션이 없을 때의 동작). "
 "PostgreSQL 16 에서 같은 구조로 실행한 결과도 1, 2, 3, 1 이다.")
q=Q[('2과목',48)]
q['title']="아래 T 에 SQL 을 실행했을 때 GRADE 의 결과(ID 순)로 옳은 것은?"
q['references']=[T("T",["ID","SCORE"],[["1","95"],["2","85"],["3","55"],["4","NULL"],["5","80"],["6","60"]]),
 S("SELECT ID,\n       CASE WHEN SCORE >= 60 THEN 'C'\n            WHEN SCORE >= 80 THEN 'B'\n            WHEN SCORE >= 90 THEN 'A'\n            ELSE 'F'\n       END AS GRADE\nFROM   T\nORDER  BY ID;")]
q['options']=["A, B, F, F, B, C","C, C, F, NULL, C, C","C, C, NULL, NULL, C, C","C, C, F, F, C, C"]; q['correctIndex']=3
q['explanation']=("검색형 CASE 는 WHEN 을 위에서부터 차례로 검사하고, 처음 참이 되는 WHEN 의 값을 돌려준 뒤 멈춘다. "
 "첫 조건이 SCORE >= 60 이라 95, 85, 80, 60 은 모두 첫 줄에서 'C' 가 된다. 아래의 >= 80, >= 90 조건에는 도달하지 못한다. "
 "55 는 어떤 WHEN 도 참이 아니라 ELSE 의 'F' 다. SCORE 가 NULL 인 ID 4 는 비교 결과가 UNKNOWN 이라 역시 ELSE 의 'F' 다. "
 "C, C, F, F, C, C 이다. 정답은 ④번이다. "
 "① 은 가장 잘 맞는 조건을 고른다고 보았다(조건을 >= 90, >= 80, >= 60 순으로 써야 그렇게 된다). ② 는 NULL 이 ELSE 로 가지 않는다고 보았다. ③ 은 ELSE 가 없는 것처럼 계산했다. "
 "PostgreSQL 16 에서 실행한 결과도 C, C, F, F, C, C 다.")
for n in (36,44,48):
    k=('2과목',n); Q[k].pop('optionReferences',None)
    for r in Q[k]['references']:
        if r['type']=='sql':
            for l in r['code'].split('\n'):
                w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
