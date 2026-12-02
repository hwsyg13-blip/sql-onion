import json,unicodedata
p='scripts/authored/round-56.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
q=Q[('2',36)]
q['title']="아래 TAB1, TAB2 에 SQL ㉠, ㉡ 을 실행했을 때 ㉠ 의 행 수, ㉡ 의 행 수, ㉡ 결과의 칼럼 수를 차례로 나열한 것은?"
q['options']=[o.strip('()') for o in q['options']]
q=Q[('2',40)]
q['title']="아래 MEMBER 테이블에 SQL 을 실행했을 때 결과로 옳은 것은? (표의 행 순서)"
q['references']=[T("MEMBER",["NAME","AGE","DEPT"],[["PARK","30","A"],["KIM","25","B"],["LEE","40","A"],["CHOI","NULL","B"],["JUNG","28","NULL"],["HAN","45","B"],["YOON","33","C"]]),
 S("SELECT NAME\nFROM   MEMBER\nWHERE  AGE < 35 AND DEPT = 'A'\n   OR  DEPT = 'B';")]
q['options']=["PARK, KIM","PARK, KIM, HAN","PARK, KIM, CHOI, HAN","PARK, KIM, CHOI, HAN, YOON"]; q['correctIndex']=2
q['explanation']=("AND 가 OR 보다 먼저 계산되므로 조건은 (AGE < 35 AND DEPT = 'A') OR DEPT = 'B' 다. "
 "앞쪽을 만족하는 행은 PARK 뿐이다(LEE 는 40). 뒤쪽 DEPT = 'B' 는 나이와 상관없이 KIM, CHOI, HAN 을 고른다. CHOI 는 AGE 가 NULL 이라 앞쪽은 UNKNOWN 이지만, OR 의 한쪽이 참이면 전체가 참이다. "
 "PARK, KIM, CHOI, HAN 이다. 정답은 ③번이다. "
 "① 은 AGE < 35 AND (DEPT = 'A' OR DEPT = 'B') 처럼 괄호가 있다고 보았다. ② 는 AGE 가 NULL 인 CHOI 가 빠진다고 보았다. ④ 는 DEPT 가 C 인 YOON 까지 넣었다. "
 "PostgreSQL 16 에서 실행한 결과도 PARK, KIM, CHOI, HAN 이다.")
q=Q[('2',42)]
q['title']="아래 부서·사원 테이블에 SQL 을 실행했을 때 결과의 사원ID 로 옳은 것은?"
q['references']=[T("부서",["부서ID","부서명"],[["10","영업"],["20","인사"]]),T("사원",["사원ID","부서ID","등급"],[["1","10","3"],["2","10","1"],["3","20","2"],["4","NULL","5"],["5","30","4"],["6","20","NULL"]]),
 S("SELECT E.*\nFROM   부서 D, 사원 E\nWHERE  D.부서ID = E.부서ID\nAND    E.등급 >= 2;")]
q['options']=["1, 3, 4, 5","1, 3, 5","1, 3, 6","1, 3"]; q['correctIndex']=3
q['explanation']=("등가 조인은 부서에 같은 부서ID 가 있는 사원만 남긴다. 부서ID 가 NULL 인 4 와, 부서 테이블에 없는 30 의 5 는 빠진다. "
 "남은 1, 2, 3, 6 가운데 등급 >= 2 를 만족하는 것은 1(3)과 3(2)이다. 2 는 등급 1, 6 은 등급이 NULL 이라 비교가 UNKNOWN 이다. "
 "결과는 1, 3 이다. 정답은 ④번이다. "
 "① 은 부서 정보가 없는 사원도 남는 외부 조인처럼 보았다. ② 는 부서 테이블에 없는 부서ID 30 도 이어진다고 보았다. ③ 은 등급이 NULL 인 6 이 조건을 통과한다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 1, 3 이다.")
q=Q[('2',47)]
q['title']="Oracle 에서 아래 SALES 를 매출이 높은 순으로 조회하되 매출이 NULL 인 직원은 맨 뒤에 오게 하는 SQL 로 옳은 것은?"
q['references']=[T("SALES",["직원","매출"],[["김철수","5000"],["이영희","8000"],["박민수","NULL"],["최지은","3000"]])]
q['options']=["SELECT 직원, 매출\nFROM   SALES\nORDER  BY 매출 DESC;","SELECT 직원, 매출\nFROM   SALES\nORDER  BY 매출 NULLS LAST;","SELECT 직원, 매출\nFROM   SALES\nORDER  BY NVL(매출, 0);","SELECT 직원, 매출\nFROM   SALES\nORDER  BY 매출 DESC NULLS LAST;"]; q['correctIndex']=3
q['explanation']=("Oracle 은 정렬할 때 NULL 을 가장 큰 값으로 본다. 오름차순이면 NULL 이 맨 뒤, 내림차순이면 맨 앞에 온다. "
 "④ 는 내림차순(이영희 8000 → 김철수 5000 → 최지은 3000)에 NULLS LAST 를 붙여 박민수를 맨 뒤로 보낸다. 정답은 ④번이다. "
 "① 은 내림차순이라 NULL 인 박민수가 맨 앞에 온다. "
 "② 는 NULL 은 맨 뒤지만 오름차순이라 3000 부터 나온다. "
 "③ 은 NULL 을 0 으로 바꿔 오름차순 정렬하므로 박민수가 맨 앞이다. "
 "PostgreSQL 16 도 NULL 을 가장 큰 값으로 보아 같은 결과(④: 이영희, 김철수, 최지은, 박민수)다.")
q=Q[('2',50)]
q['references']=[r for r in q['references'] if r['type']=='sql']
q['title']="아래 SQL 을 차례로 수행했을 때 마지막 SELECT 의 결과로 옳은 것은?"
for k in [('2',40),('2',42)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
for o in Q[('2',47)]['options']: W(o,'47')
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok', Q[('2',36)]['options'])
