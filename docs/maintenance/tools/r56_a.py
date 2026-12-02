import json,unicodedata
p='scripts/authored/round-56.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
col=lambda v:[[x] for x in v]
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
Q[('1',7)]['references'][0]['caption']="병원·의사·수술"
q=Q[('1',9)]
q['title']="기본키가 주문번호인 아래 주문 테이블이 만족하는 가장 높은 정규형으로 옳은 것은?"
q['references']=[T("주문",["주문번호","고객번호","고객명","주문일"],[["O1","C1","김","11-01"],["O2","C1","김","11-03"],["O3","C2","이","11-03"],["O4","C3","박","11-05"],["O5","C2","이","11-07"]])]
q['explanation']=("모든 칼럼이 값 하나씩이라 제1정규형이다. 기본키가 주문번호 칼럼 하나라 부분 종속이 생길 수 없어 제2정규형도 만족한다. "
 "그런데 고객명은 주문번호가 아니라 고객번호에 따라 정해진다(C1 은 언제나 김, C2 는 언제나 이). 주문번호 → 고객번호 → 고객명 의 이행 종속이 있어 제3정규형은 아니다. "
 "가장 높은 정규형은 제2정규형이다. 정답은 ②번이다. "
 "제3정규형이 되려면 고객(고객번호, 고객명)을 떼어 내고 주문에는 고객번호만 남겨야 한다. 보이스-코드 정규형은 제3정규형을 만족한 다음 단계라 해당하지 않는다.")
q=Q[('2',13)]
q['title']="아래 TAB1, TAB2 를 V 칼럼으로 INNER, LEFT OUTER, RIGHT OUTER, FULL OUTER JOIN 했을 때 결과 행 수를 차례로 나열한 것은?"
q['references']=[T("TAB1",["V"],col(["A","B","C","C","NULL"])),T("TAB2",["V"],col(["B","C","D","NULL"]))]
q['options']=["4, 5, 5, 6","3, 4, 4, 5","3, 5, 5, 8","3, 5, 5, 7"]; q['correctIndex']=3
q['explanation']=("INNER JOIN 은 값이 같은 행만 잇는다. B 1 행, C 는 TAB1 의 두 행이 TAB2 의 한 행과 이어져 2 행으로 모두 3 행이다. NULL = NULL 은 참이 아니라 NULL 끼리는 이어지지 않는다. "
 "LEFT OUTER JOIN 은 여기에 TAB1 에서 짝이 없는 A, NULL 을 더해 5 행, RIGHT OUTER JOIN 은 TAB2 의 D, NULL 을 더해 5 행이다. "
 "FULL OUTER JOIN 은 INNER 3 행에 양쪽의 짝 없는 행 4 개를 더해 7 행이다. "
 "3, 5, 5, 7 이다. 정답은 ④번이다. "
 "① 은 NULL 끼리 이어진다고 보았다. ② 는 외부 조인에서 NULL 행이 빠진다고 보았다. ③ 은 FULL 을 LEFT 와 RIGHT 의 행 수를 더한 것으로 보아 INNER 부분을 두 번 셌다. "
 "PostgreSQL 16 에서 실행한 결과도 3, 5, 5, 7 이다.")
q=Q[('2',16)]
q['title']="아래 T 테이블에 SQL ㉠, ㉡ 을 실행했을 때 결과로 옳은 것은?"
q['references']=[T("T",["ID","A","B","C"],[["1","NULL","2","3"],["2","NULL","NULL","NULL"],["3","1","NULL","9"],["4","0","5","NULL"],["5","NULL","NULL","4"]]),
 S("-- ㉠\nSELECT COALESCE(A, B, C)\nFROM   T\nORDER  BY ID;\n-- ㉡\nSELECT SUM(COALESCE(A, B, C, 0))\nFROM   T;")]
q['options']=["㉠ 2, NULL, 1, 5, 4\n㉡ 12","㉠ 2, 0, 1, 0, 4\n㉡ 7","㉠ 2, NULL, 1, 0, 4\n㉡ NULL","㉠ 2, NULL, 1, 0, 4\n㉡ 7"]; q['correctIndex']=3
q['explanation']=("COALESCE 는 앞에서부터 처음으로 NULL 이 아닌 값을 돌려준다. "
 "㉠ ID 1 은 B 의 2, ID 2 는 세 값이 모두 NULL 이라 NULL, ID 3 은 A 의 1, ID 4 는 A 의 0(0 은 NULL 이 아니다), ID 5 는 C 의 4 다. "
 "㉡ 은 마지막 인수 0 때문에 ID 2 도 0 이 되어 2 + 0 + 1 + 0 + 4 = 7 이다. 정답은 ④번이다. "
 "① 은 0 을 NULL 처럼 건너뛰어 ID 4 를 5 로 보았다. ② 는 ㉠ 에서도 NULL 이 0 이 된다고 보았다. ③ 은 NULL 이 섞이면 SUM 이 NULL 이 된다고 보았다(SUM 은 NULL 을 빼고 더하고, ㉡ 에는 NULL 도 없다). "
 "PostgreSQL 16 에서 실행한 결과도 2, NULL, 1, 0, 4 와 7 이다.")
q=Q[('2',18)]
q['title']="아래 업체 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과를 차례로 나열한 것은?"
q['references']=[T("업체",["번호","물품"],[["1","p"],["2","q"],["3","p"],["4","NULL"],["5","r"],["6","p"],["7","q"]]),
 S("-- ㉠\nSELECT COUNT(DISTINCT 물품) FROM 업체;\n-- ㉡\nSELECT COUNT(*) FROM 업체\nWHERE  물품 IN ('p', NULL);\n-- ㉢\nSELECT COUNT(*) FROM 업체\nWHERE  물품 NOT IN ('p', NULL);")]
q['options']=["4, 3, 0","3, 4, 0","3, 3, 3","3, 3, 0"]; q['correctIndex']=3
q['explanation']=("㉠ COUNT(DISTINCT 물품) 은 NULL 을 빼고 서로 다른 값 p, q, r 을 세어 3 이다. "
 "㉡ IN ('p', NULL) 은 물품 = 'p' OR 물품 = NULL 이다. 뒤쪽은 늘 UNKNOWN 이라 p 인 3 행만 참이 된다. 물품이 NULL 인 4 번도 = NULL 비교라 걸리지 않는다. "
 "㉢ NOT IN ('p', NULL) 은 물품 <> 'p' AND 물품 <> NULL 이다. 뒤쪽이 늘 UNKNOWN 이라 어떤 행도 참이 되지 않아 0 이다. "
 "3, 3, 0 이다. 정답은 ④번이다. "
 "① 은 DISTINCT 가 NULL 도 하나로 센다고 보았다. ② 는 IN 목록의 NULL 이 NULL 행을 찾는다고 보았다. ③ 은 NOT IN 목록의 NULL 을 무시해 q, q, r 을 셌다. "
 "PostgreSQL 16 에서 실행한 결과도 3, 3, 0 이다.")
q=Q[('2',19)]
q['title']="아래 학생·수강 테이블에서 DB 와 OS 를 모두 신청한 학생을 구하려고 SQL ㉠, ㉡, ㉢ 을 작성했다. 각 SQL 의 결과 행 수를 차례로 나열한 것은?"
q['references']=[r for r in q['references'] if r['type']!='text']
q['references'][1:1]=[T("학생",["학번","이름"],[["1","김"],["2","김"],["3","이"],["4","박"]]),T("수강",["학번","과목"],[["1","DB"],["2","OS"],["3","DB"],["3","OS"],["4","DB"],["4","DB"]])]
q['options']=["1, 1, 1","2, 1, 1","2, 2, 2","2, 1, 2"]; q['correctIndex']=3
q['explanation']=("실제로 DB 와 OS 를 모두 신청한 학생은 학번 3(이) 한 명이다. "
 "㉠ 은 이름으로 INTERSECT 한다. DB 쪽 이름은 김(1), 이, 박이고 OS 쪽은 김(2), 이다. 동명이인인 1 번과 2 번의 '김' 이 같은 값으로 겹쳐 김, 이 의 2 행이 나온다. "
 "㉡ 은 학번으로 INTERSECT 해 3 하나만 남아 1 행이다. "
 "㉢ 은 학번별 행 수가 2 인 학생을 고른다. 3 은 DB·OS 로 2 행이지만, 4 는 DB 를 두 번 신청해 역시 2 행이라 함께 걸린다. 2 행이다. "
 "2, 1, 2 다. 정답은 ④번이다. "
 "② 는 ㉢ 의 중복 신청을 놓쳤다. ㉢ 을 바르게 고치려면 HAVING COUNT(DISTINCT 과목) = 2 로 써야 한다. "
 "PostgreSQL 16 에서 실행한 결과도 2, 1, 2 다.")
q=Q[('2',21)]
q['title']="아래 EMP 테이블에 SQL 을 실행했을 때 결과가 4 인 것은?"
q['references']=[T("EMP",["COL1","COL2"],[["1","SMITH"],["2","S_COTT"],["3","ALLEN"],["4","NULL"],["5","KING_"],["6","WARD"],["7","JONES"]])]
q['options']=["SELECT COUNT(*) FROM EMP\nWHERE  COL2 LIKE '%_%';","SELECT COUNT(*) FROM EMP\nWHERE  COL2 NOT LIKE '%_%';","SELECT COUNT(*) FROM EMP\nWHERE  COL2 NOT LIKE '%\\_%'\n       ESCAPE '\\';","SELECT COUNT(*) FROM EMP\nWHERE  COL2 LIKE '%\\_%'\n       ESCAPE '\\';"]; q['correctIndex']=2
q['explanation']=("LIKE 에서 _ 는 '아무 문자 하나' 를 뜻한다. 밑줄 문자 자체를 찾으려면 ESCAPE 로 지정한 문자(여기서는 \\)를 앞에 붙여야 한다. "
 "③ 은 밑줄이 들어 있지 않은 값을 센다. S_COTT, KING_ 과 NULL 이 빠지고 SMITH, ALLEN, WARD, JONES 의 4 다. NULL 은 NOT LIKE 비교도 UNKNOWN 이라 세지 않는다. 정답은 ③번이다. "
 "① '%_%' 는 한 글자 이상인 모든 값이라 NULL 을 뺀 6 이다. "
 "② 는 그 반대라 0 이다. "
 "④ 는 밑줄이 있는 S_COTT, KING_ 의 2 다. "
 "PostgreSQL 16 에서 실행한 결과도 ① 6, ② 0, ③ 4, ④ 2 다.")
q=Q[('2',24)]
q['title']="아래 TAB1 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과를 차례로 나열한 것은?"
q['references']=[T("TAB1",["COL1"],col(["a","b","c","NULL","b"])),
 S("-- ㉠\nSELECT COL1 FROM TAB1\nWHERE  COL1 = 'z';\n-- ㉡\nSELECT MAX(COL1) FROM TAB1\nWHERE  COL1 = 'z';\n-- ㉢\nSELECT COUNT(*) FROM TAB1\nWHERE  COL1 = 'z';\n-- ㉣\nSELECT MAX(COL1) FROM TAB1\nWHERE  COL1 = 'z'\nGROUP  BY COL1;")]
q['options']=["공집합, NULL, 0, NULL","공집합, 공집합, 0, 공집합","NULL, NULL, NULL, NULL","공집합, NULL, 0, 공집합"]; q['correctIndex']=3
q['explanation']=("조건을 만족하는 행이 하나도 없다. "
 "㉠ 일반 SELECT 는 행이 없으니 결과도 0 행(공집합)이다. "
 "㉡ GROUP BY 없이 집계 함수만 쓰면 입력이 비어도 결과는 한 행이고, MAX 의 값은 NULL 이다. "
 "㉢ COUNT(*) 도 한 행을 돌려주고 값은 0 이다. "
 "㉣ GROUP BY 가 있으면 그룹이 하나도 만들어지지 않아 결과가 공집합이다. "
 "공집합, NULL, 0, 공집합 이다. 정답은 ④번이다. "
 "① 은 GROUP BY 가 있어도 한 행이 나온다고 보았다. ② 는 집계 함수도 행이 없으면 공집합이라고 보았다. ③ 은 조건에 맞는 행이 없으면 모두 NULL 이라고 보았다. "
 "PostgreSQL 16 에서 ㉡ 은 NULL 한 행, ㉢ 은 0, ㉣ 은 0 행이다.")
q=Q[('2',32)]
q['title']="아래 TAB1, TAB2 에 SQL 을 실행했을 때 결과로 옳은 것은? ('COL1 COL2' 형식)"
q['references']=[T("TAB1",["COL1","COL2"],[["A","10"],["B","20"],["C","30"],["D","40"]]),T("TAB2",["COL1","COL2"],[["A","20"],["B","20"],["C","NULL"],["NULL","40"]]),
 S("SELECT *\nFROM   TAB1\nWHERE  (COL1, COL2) NOT IN\n       (SELECT COL1, COL2\n        FROM   TAB2);")]
q['options']=["A 10, C 30, D 40","A 10, C 30","결과가 없다 (0 행)","A 10"]; q['correctIndex']=3
q['explanation']=("다중 칼럼 NOT IN 은 TAB2 의 모든 행과 '다르다' 가 확실해야 참이다. 한 칼럼이라도 확실히 다르면 그 행과는 다르다고 판단하고, 비교에 NULL 이 섞여 확정이 안 되면 UNKNOWN 이다. "
 "(A, 10) 은 (A, 20)·(B, 20) 과 COL2 또는 COL1 이 다르고, (C, NULL) 과는 COL1 이, (NULL, 40) 과는 COL2 가 확실히 달라 결과에 남는다. "
 "(B, 20) 은 TAB2 에 같은 행이 있어 빠진다. "
 "(C, 30) 은 (C, NULL) 과 COL1 이 같고 COL2 는 30 과 NULL 비교라 UNKNOWN 이므로 빠진다. "
 "(D, 40) 도 (NULL, 40) 과 COL2 가 같고 COL1 이 UNKNOWN 이라 빠진다. "
 "결과는 A 10 한 행이다. 정답은 ④번이다. "
 "①·② 는 NULL 이 섞인 비교를 '다르다' 로 보았다. ③ 은 TAB2 에 NULL 이 하나라도 있으면 0 행이 된다고 보았다(단일 칼럼 NOT IN 과 달리 다른 칼럼이 확실히 다르면 남는다). "
 "PostgreSQL 16 에서 실행한 결과도 A 10 이다.")
for k in [('2',16),('2',18),('2',24),('2',32)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
for o in Q[('2',21)]['options']: W(o,'21')
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
