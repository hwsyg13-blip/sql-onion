import json,unicodedata
p='scripts/authored/round-51.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
col=lambda v:[[x] for x in v]
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
q=Q[('2',17)]
q['title']="아래 판매 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과로 옳은 것은? (㉡ 은 ID 순)"
q['references']=[T("판매",["ID","금액","수량"],[["1","100","4"],["2","50","0"],["3","30","NULL"],["4","60","3"],["5","NULL","2"]]),
 S("-- ㉠\nSELECT 금액 / 수량 FROM 판매;\n-- ㉡\nSELECT 금액 / NULLIF(수량, 0)\nFROM   판매\nORDER  BY ID;\n-- ㉢\nSELECT AVG(금액 / NULLIF(수량, 0))\nFROM   판매;")]
c="㉡ 25, NULL, NULL, 20, NULL"
q['options']=["㉠ 25, 0, NULL, 20, NULL\n"+c+"\n㉢ 22.5","㉠ 오류\n㉡ 25, 0, NULL, 20, NULL\n㉢ 9","㉠ 오류\n"+c+"\n㉢ 9","㉠ 오류\n"+c+"\n㉢ 22.5"]; q['correctIndex']=3
q['explanation']=("㉠ 은 ID 2 의 50 / 0 에서 0 으로 나누기 오류가 나 문장 전체가 실패한다(ORA-01476). "
 "㉡ NULLIF(수량, 0) 은 수량이 0 이면 NULL 을 돌려준다. ID 1 은 25, ID 2 는 50 / NULL 이라 NULL, ID 3 은 수량이 NULL 이라 NULL, ID 4 는 20, ID 5 는 금액이 NULL 이라 NULL 이다. "
 "㉢ AVG 는 NULL 을 빼고 25 와 20 만으로 평균을 내 22.5 다. "
 "정답은 ④번이다. "
 "① 은 0 으로 나누면 0 이 된다고 보았다. ② 는 NULLIF 가 0 을 그대로 둔다고 보았다. ③ 은 AVG 가 NULL 행까지 5 로 나눈다고 보았다. "
 "PostgreSQL 16 에서 ㉠ 은 division by zero 오류, ㉡ 25, NULL, NULL, 20, NULL, ㉢ 22.5 다.")
q=Q[('2',20)]
q['title']="아래 TAB1 에 데이터가 들어 있을 때 오류 없이 실행되는 DDL 은? (Oracle 기준)"
data=[r for r in q['references'] if r['type']=='table'][1]; data['caption']="TAB1"
q['references']=[S("CREATE TABLE TAB1 (\n  COL1 NUMBER,\n  COL2 VARCHAR2(10) DEFAULT '000',\n  COL3 DATE,\n  COL4 VARCHAR2(10));"),data]
q=Q[('2',34)]
q['title']="빈 테이블 T 에 아래 SQL 을 차례로 수행했을 때 마지막 SELECT 의 결과로 옳은 것은?"
q['references']=[S("INSERT INTO T VALUES (1);\nINSERT INTO T VALUES (2);\nINSERT INTO T VALUES (3);\nSAVEPOINT P1;\nINSERT INTO T VALUES (4);\nSAVEPOINT P2;\nDELETE FROM T WHERE VAL = 1;\nROLLBACK TO SAVEPOINT P2;\nUPDATE T SET VAL = VAL * 10\nWHERE  VAL > 2;\nROLLBACK TO SAVEPOINT P1;\nINSERT INTO T VALUES (5);\nCOMMIT;\n\nSELECT * FROM T ORDER BY VAL;")]
q['options']=["1, 2, 3, 5","1, 2, 3, 4, 5","1, 2, 30, 40, 5","5"]; q['correctIndex']=0
q['explanation']=("ROLLBACK TO SAVEPOINT 는 그 저장점 이후의 작업만 되돌리고 앞의 작업은 남긴다. "
 "P1 시점의 T 는 1, 2, 3 이다. 그 뒤의 INSERT 4, DELETE(이미 P2 로 되돌림), UPDATE 는 ROLLBACK TO P1 으로 모두 취소된다. "
 "이어서 5 를 넣고 COMMIT 하므로 결과는 1, 2, 3, 5 다. 정답은 ①번이다. "
 "② 는 P1 이후의 INSERT 4 가 남는다고 보았다. ③ 은 UPDATE 가 되돌려지지 않는다고 보았다. ④ 는 ROLLBACK TO 가 트랜잭션 전체를 되돌린다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 1, 2, 3, 5 다.")
q=Q[('2',37)]
q['title']="아래 TAB 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과 건수를 차례로 나열한 것은?"
q['references']=[T("TAB",["COL1"],col(["100","200","300","100","NULL","400"])),
 S("-- ㉠\nSELECT * FROM TAB\nWHERE  COL1 IN (100, 200, 100);\n-- ㉡\nSELECT * FROM TAB\nWHERE  COL1 NOT IN (100, 200, NULL);\n-- ㉢\nSELECT * FROM TAB\nWHERE  COL1 NOT IN (100, 200);")]
q['options']=["4, 0, 2","3, 2, 2","3, 0, 3","3, 0, 2"]; q['correctIndex']=3
q['explanation']=("㉠ IN 목록의 중복(100 두 번)은 결과를 늘리지 않는다. 각 행이 목록 중 하나와 같으면 한 번 나온다. 100 두 행과 200 으로 3 건이다. "
 "㉡ NOT IN 목록에 NULL 이 있으면 COL1 <> NULL 이 UNKNOWN 이라 어떤 행도 참이 되지 않아 0 건이다. "
 "㉢ NOT IN (100, 200) 은 300, 400 의 2 건이다. COL1 이 NULL 인 행은 비교가 UNKNOWN 이라 빠진다. "
 "3, 0, 2 다. 정답은 ④번이다. "
 "① 은 목록의 중복만큼 결과가 늘어난다고 보았다. ② 는 목록의 NULL 을 무시했다. ③ 은 ㉢ 에 NULL 행을 넣었다. "
 "PostgreSQL 16 에서 실행한 결과도 3, 0, 2 다.")
q=Q[('2',40)]
q['title']="A 에는 있고 B 에는 없는 행을 조회하는 아래 세 SQL 에 대한 설명으로 옳은 것은? (비교 칼럼 COL1 에는 NULL 이 없다)"
q['references']=[r for r in q['references'] if r['type']!='text']
for k in [('2',17),('2',20),('2',34),('2',37)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok', Q[('2',40)]['options'])
