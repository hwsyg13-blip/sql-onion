import json,unicodedata
p='scripts/authored/round-49.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
q=Q[('1',6)]; import re
q['title']=re.sub(r'\s*\(실선은[^)]*\)','',q['title']); print(q['title'])
q=Q[('2',15)]
q['title']="아래 T 테이블에 SQL 을 실행했을 때 P, Q, R 의 결과로 옳은 것은? (Oracle 기준)"
q['references'][0]=T("T",["A","B"],[["10","NULL"],["NULL","20"],["30","30"],["NULL","NULL"],["5","7"]])
q['options']=["3, 65, 35","2, 65, 43","2, 65, 35","2, 65, 34"]; q['correctIndex']=2
q['explanation']=("P: NULLIF(A, B) 는 A 와 B 가 같으면 NULL, 다르면 A 를 돌려준다. 행별로 10, NULL(A 가 NULL), NULL(30 = 30), NULL, 5 이고 COUNT 는 NULL 을 빼 2 다. "
 "Q: COALESCE(A, B) 는 10, 20, 30, NULL, 5 이고 SUM 은 NULL 을 빼 65 다. "
 "R: NVL2(A, B, -1) 은 A 가 NULL 이 아니면 B, NULL 이면 -1 이다. 행별로 NULL(A 는 있고 B 가 NULL), -1, 30, -1, 7 이라 합은 35 다. "
 "2, 65, 35 다. 정답은 ③번이다. "
 "① 은 NULLIF(NULL, 20) 이 20 이 된다고 보았다. ② 는 NVL2 가 A 가 있으면 A 를 돌려준다고 보았다. ④ 는 NVL2 의 결과로 고른 B 가 NULL 이면 -1 로 바뀐다고 보았다. "
 "PostgreSQL 16 에서 NVL2 를 CASE 로 바꿔 실행한 결과도 2, 65, 35 다.")
q=Q[('2',19)]
q['title']="아래 T1, T2 테이블에 SQL ㉠, ㉡ 을 실행했을 때 결과로 옳은 것은? ('(A, B)' 형식)"
q['references']=[T("T1",["A","B"],[["1","X"],["2","Y"],["3","Z"],["4","NULL"],["5","W"]]),T("T2",["A","B"],[["1","X"],["2","NULL"],["4","W"],["NULL","Z"],["4","NULL"]]),
 S("-- ㉠\nSELECT A, B FROM T1\nWHERE  (A, B) IN\n       (SELECT A, B FROM T2);\n-- ㉡\nSELECT A, B FROM T1\nWHERE  (A, B) NOT IN\n       (SELECT A, B FROM T2);")]
q['options']=["㉠ (1, X)\n㉡ (2, Y), (3, Z), (4, NULL), (5, W)","㉠ (1, X), (4, NULL)\n㉡ (5, W)","㉠ (1, X)\n㉡ 결과 없음","㉠ (1, X)\n㉡ (5, W)"]; q['correctIndex']=3
q['explanation']=("다중 칼럼 비교는 모든 칼럼이 같아야 '같다', 한 칼럼이라도 확실히 다르면 '다르다' 이고, NULL 이 섞여 확정이 안 되면 UNKNOWN 이다. "
 "㉠ IN 은 T2 에 확실히 같은 행이 있어야 한다. (1, X) 만 해당한다. (2, Y)·(3, Z)·(4, NULL) 은 NULL 이 섞인 비교가 UNKNOWN 이라 빠진다. "
 "㉡ NOT IN 은 T2 의 모든 행과 확실히 달라야 한다. (2, Y) 는 (2, NULL) 과, (3, Z) 는 (NULL, Z) 와, (4, NULL) 은 (4, W)·(4, NULL) 과의 비교가 UNKNOWN 이라 빠진다. (5, W) 는 모든 행과 A 또는 B 가 확실히 달라 남는다. "
 "정답은 ④번이다. "
 "① 은 UNKNOWN 을 '다르다' 로 보았다. ② 는 NULL 끼리 같다고 보아 (4, NULL) 을 넣었다. ③ 은 T2 에 NULL 이 있으면 NOT IN 이 늘 0 행이라고 보았다(다른 칼럼이 확실히 다르면 남는다). "
 "PostgreSQL 16 에서 실행한 결과도 ㉠ (1, X), ㉡ (5, W) 다.")
q=Q[('2',31)]
q['title']="빈 테이블 T 에 아래 SQL 을 차례로 수행했을 때 마지막 SELECT 의 결과로 옳은 것은?"
q['references']=[r for r in q['references'] if r['type']=='sql']
q=Q[('2',44)]
q['title']="아래 TBL1, TBL2 에 MERGE 를 실행한 뒤 TBL1 의 내용(ID 순)으로 옳은 것은? (Oracle 기준, 'ID.COL1' 형식)"
q['references']=[T("TBL1",["ID","COL1"],[["1","A"],["2","B"],["5","Z"]]),T("TBL2",["ID","COL2"],[["1","C"],["2","NULL"],["3","E"],["4","F"]]),
 S("MERGE INTO TBL1 T USING TBL2 S\n  ON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.COL1 = S.COL2\n  DELETE WHERE T.COL1 IS NULL\nWHEN NOT MATCHED THEN\n  INSERT (ID, COL1)\n  VALUES (S.ID, S.COL2);")]
q['options']=["1.C 2.NULL 3.E 4.F 5.Z","1.C 3.E 4.F","1.C 2.B 3.E 4.F 5.Z","1.C 3.E 4.F 5.Z"]; q['correctIndex']=3
q['explanation']=("ID 1, 2 가 일치해 UPDATE 된다. 1 은 C, 2 는 SRC 값이 NULL 이라 NULL 로 바뀐다. "
 "DELETE WHERE T.COL1 IS NULL 은 이번에 갱신된 행을 갱신 후 값으로 검사하므로 2 가 삭제된다. "
 "TBL2 에만 있는 3, 4 는 INSERT 되고, TBL1 에만 있는 5 는 MERGE 대상이 아니라 그대로 남는다. "
 "1.C 3.E 4.F 5.Z 다. 정답은 ④번이다. "
 "① 은 DELETE WHERE 를 무시했다. ② 는 TBL2 에 없는 5 도 지워진다고 보았다. ③ 은 NULL 값으로는 UPDATE 되지 않는다고 보았다.")
for k in [('2',19),('2',44)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
