import json,unicodedata
p='scripts/authored/round-50.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
q=Q[('2',14)]
q['title']="아래 T 테이블에 SQL 을 실행했을 때 행별 A, B, C, D 의 결과(ID 순)로 옳은 것은? (Oracle 기준)"
q['references']=[T("T",["ID","STR"],[["1","SQLD-2026-11"],["2","DB-7-AB"]]),
 S("SELECT SUBSTR(STR,\n         INSTR(STR, '-') + 1, 4) AS A,\n       SUBSTR(STR, -2)          AS B,\n       LENGTH(REPLACE(STR, '-')) AS C,\n       INSTR(STR, '-', 1, 2)    AS D\nFROM   T\nORDER  BY ID;")]
q['options']=["1행 2026, 11, 10, 10\n2행 7, AB, 5, 5","1행 2026, 11, 12, 10\n2행 7-AB, AB, 7, 5","1행 -202, 11, 10, 10\n2행 -7-A, AB, 5, 5","1행 2026, 11, 10, 10\n2행 7-AB, AB, 5, 5"]; q['correctIndex']=3
q['explanation']=("A: INSTR(STR, '-') 는 첫 '-' 의 위치다. 그다음 글자부터 4 글자를 자르므로 1 행은 '2026', 2 행은 4 번째 글자부터 '7-AB' 다. SUBSTR 은 길이만큼 자를 뿐 '-' 에서 멈추지 않는다. "
 "B: SUBSTR(STR, -2) 는 뒤에서 2 글자부터 끝까지라 '11', 'AB' 다. "
 "C: REPLACE(STR, '-') 처럼 바꿀 문자열을 생략하면 '-' 를 지운다. 'SQLD202611' 은 10 글자, 'DB7AB' 는 5 글자다. "
 "D: INSTR(STR, '-', 1, 2) 는 1 번째 글자부터 찾은 두 번째 '-' 의 위치라 10, 5 다. "
 "정답은 ④번이다. "
 "① 은 SUBSTR 이 '-' 에서 멈춘다고 보았다. ② 는 REPLACE 가 아무것도 바꾸지 않는다고 보았다. ③ 은 INSTR 결과에 1 을 더하지 않고 '-' 부터 잘랐다. "
 "PostgreSQL 16 에서 같은 계산(STRPOS·RIGHT·REPLACE)을 해도 같은 값이다.")
q=Q[('2',16)]
q['title']="아래 클래스, 튜터 테이블을 튜터ID = ID 로 INNER JOIN, 클래스 기준 LEFT OUTER JOIN, FULL OUTER JOIN 했을 때 결과 행 수를 차례로 나열한 것은?"
q['references']=[T("클래스",["클래스","튜터ID"],[["수학","T1"],["영어","T2"],["과학","NULL"],["미술","T1"],["음악","T4"]]),T("튜터",["ID","이름"],[["T1","김"],["T2","이"],["T3","박"]])]
q['options']=["3, 5, 5","3, 4, 6","2, 5, 6","3, 5, 6"]; q['correctIndex']=3
q['explanation']=("INNER JOIN 은 튜터가 있는 수학·미술(T1), 영어(T2)의 3 행이다. T1 이 두 클래스를 맡아 김이 두 번 나온다. "
 "클래스 기준 LEFT OUTER JOIN 은 여기에 짝이 없는 과학(NULL)과 음악(T4)을 더해 5 행이다. "
 "FULL OUTER JOIN 은 LEFT 의 5 행에 클래스가 없는 튜터 T3(박)을 더해 6 행이다. "
 "3, 5, 6 이다. 정답은 ④번이다. "
 "① 은 FULL 에서 튜터 쪽에만 있는 T3 을 빠뜨렸다. ② 는 튜터ID 가 NULL 인 과학이 LEFT JOIN 에서 빠진다고 보았다. ③ 은 T1 의 두 클래스를 한 행으로 셌다. "
 "PostgreSQL 16 에서 실행한 결과도 3, 5, 6 이다.")
q=Q[('2',18)]
q['references'][0]=T("T",["A","B","V"],[["A1","B1","10"],["A1","B2","20"],["A2","B1","30"],["A2","B3","40"],["A3","B1","50"]])
q['options']=["9, 12, 6, 9","8, 12, 6, 8","9, 11, 6, 8","9, 12, 6, 8"]; q['correctIndex']=3
q['explanation']=("실제로 있는 (A, B) 조합은 5 개, A 의 값은 A1·A2·A3 의 3 개, B 의 값은 B1·B2·B3 의 3 개다. "
 "㉠ ROLLUP(A, B) 는 (A, B) 5 + (A) 3 + 전체 1 = 9 행이다. "
 "㉡ CUBE(A, B) 는 여기에 (B) 3 행이 더해져 12 행이다. "
 "㉢ GROUPING SETS(A, B) 는 (A) 3 + (B) 3 = 6 행이다. "
 "㉣ ROLLUP(A), B 는 B 가 늘 묶음에 들어가 (A, B) 5 + (B) 3 = 8 행이다. 전체 합계는 없다. "
 "9, 12, 6, 8 이다. 정답은 ④번이다. "
 "① 은 ㉣ 에도 전체 합계가 있다고 보았다. ② 는 ROLLUP 의 전체 합계를 빠뜨렸다. ③ 은 CUBE 의 (B) 소계를 2 개로 셌다. "
 "PostgreSQL 16 에서 실행한 결과도 9, 12, 6, 8 이다.")
q=Q[('2',38)]
q['title']="아래 세 테이블에서 출연료가 8,888 이상인 출연의 영화명, 배우명, 출연료를 조회하는 SQL 로 옳은 것은?"
q['references']=[T("배우",["배우번호","배우명","성별"],[["1","김","남"],["2","이","여"],["3","박","남"]]),T("영화",["영화번호","영화명","제작년도"],[["10","하늘","2020"],["20","바다","2022"]]),T("출연",["배우번호","영화번호","출연료"],[["1","10","9000"],["2","10","8888"],["3","20","5000"],["1","20","8887"]])]
def fmt(sel,where):
    return sel+"\nFROM   배우, 영화, 출연\nWHERE  "+where[0]+"\nAND    "+where[1]+"\nAND    "+where[2]+";"
q['options']=[fmt("SELECT 출연.영화명, 영화.배우명,\n       출연.출연료",["출연.출연료 >= 8888","출연.영화번호 = 영화.영화번호","출연.배우번호 = 배우.배우번호"]),
 fmt("SELECT 영화.영화명, 배우.배우명,\n       출연료",["출연료 > 8888","출연.영화번호 = 영화.영화번호","출연.배우번호 = 배우.배우번호"]),
 fmt("SELECT 영화명, 배우명, 출연료",["출연료 >= 8888","출연.영화번호 = 영화.영화번호","배우번호 = 배우.배우번호"]),
 fmt("SELECT 영화.영화명, 배우.배우명,\n       출연료",["출연료 >= 8888","출연.영화번호 = 영화.영화번호","출연.배우번호 = 배우.배우번호"])]
q['explanation']=("조회 결과는 출연료 9000 인 (하늘, 김)과 8888 인 (하늘, 이)의 2 행이어야 한다. "
 "④ 는 칼럼을 가진 테이블로 한정하고 출연–영화, 출연–배우 조인 조건을 모두 썼으며 '8,888 이상' 을 >= 로 표현해 이 2 행을 돌려준다. 정답은 ④번이다. "
 "① 의 출연.영화명 은 출연 테이블에 없는 칼럼이라 오류다. "
 "② 는 > 라서 출연료가 정확히 8888 인 (하늘, 이)가 빠진다. "
 "③ 은 조인 조건의 배우번호 를 한정하지 않았는데, 배우번호 는 배우·출연 두 테이블에 모두 있어 '열의 정의가 애매하다' 는 오류가 난다(ORA-00918). 영화명·배우명·출연료 는 한 테이블에만 있어 한정하지 않아도 된다.")
q=Q[('2',43)]
q['title']="아래 주문 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과를 차례로 나열한 것은?"
q['references']=[r for r in q['references'] if r['type']=='table']+[S("-- ㉠\nSELECT SUM(금액) / COUNT(*)\nFROM   주문;\n-- ㉡\nSELECT AVG(금액) FROM 주문;\n-- ㉢\nSELECT SUM(금액) / COUNT(물건)\nFROM   주문;")]
q['options']=["150, 150, 200","200, 200, 200","150, 200, 150","150, 200, 200"]; q['correctIndex']=3
q['explanation']=("SUM(금액) 은 NULL 을 빼고 100 + 200 + 300 = 600 이다. "
 "㉠ COUNT(*) 는 NULL 과 상관없이 4 행을 세어 600 / 4 = 150 이다. "
 "㉡ AVG(금액) 은 금액이 NULL 이 아닌 3 행으로 나눠 200 이다. "
 "㉢ COUNT(물건) 은 물건이 NULL 인 행을 빼 3 이라 600 / 3 = 200 이다. "
 "150, 200, 200 이다. 정답은 ④번이다. "
 "① 은 AVG 도 전체 행 수로 나눈다고 보았다. ② 는 COUNT(*) 도 NULL 행을 뺀다고 보았다. ③ 은 COUNT(물건) 이 NULL 을 센다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 150, 200, 200 이다.")
for k in [('2',14),('2',43)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
