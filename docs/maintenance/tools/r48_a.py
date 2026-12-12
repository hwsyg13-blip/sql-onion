import json,unicodedata
p='scripts/authored/round-48.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
col=lambda v:[[x] for x in v]
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
Q[('1',6)]['references'][0]['caption']="부서·사원·교육이력·구매신청"
# 2-13
q=Q[('2',13)]
q['title']="아래 세 테이블에서 출연료가 8,888 이상인 출연의 영화명, 배우명, 출연료를 조회하는 SQL 로 옳은 것은?"
q['references']=[T("배우",["배우번호","배우명","성별"],[["1","김","남"],["2","이","여"],["3","박","남"]]),T("영화",["영화번호","영화명","제작년도"],[["10","하늘","2020"],["20","바다","2022"]]),T("출연",["배우번호","영화번호","출연료"],[["1","10","9000"],["2","10","8888"],["3","20","5000"],["1","20","8887"]])]
def fmt(sel,conds): return sel+"\nFROM   배우, 영화, 출연\nWHERE  "+conds[0]+"".join("\nAND    "+c for c in conds[1:])+";"
q['options']=[fmt("SELECT 출연.영화명, 영화.배우명,\n       출연.출연료",["출연.출연료 >= 8888","출연.영화번호 = 영화.영화번호","출연.배우번호 = 배우.배우번호"]),
 fmt("SELECT 영화.영화명, 배우.배우명,\n       출연료",["출연료 > 8888","출연.영화번호 = 영화.영화번호","출연.배우번호 = 배우.배우번호"]),
 fmt("SELECT 영화.영화명, 배우.배우명,\n       출연료",["출연료 >= 8888","영화.영화번호 = 출연.영화번호"]),
 fmt("SELECT 영화.영화명, 배우.배우명,\n       출연료",["출연료 >= 8888","출연.영화번호 = 영화.영화번호","출연.배우번호 = 배우.배우번호"])]
q['explanation']=("조회 결과는 출연료 9000 인 (하늘, 김)과 8888 인 (하늘, 이)의 2 행이어야 한다. "
 "④ 는 영화명은 영화, 배우명은 배우, 출연료는 출연에서 가져오고, 출연–영화와 출연–배우 조인 조건을 모두 썼으며 '8,888 이상' 을 >= 로 표현해 이 2 행을 돌려준다. 정답은 ④번이다. "
 "① 의 출연.영화명 은 출연 테이블에 없는 칼럼이라 오류다. "
 "② 는 > 라서 출연료가 정확히 8888 인 (하늘, 이)가 빠진다. "
 "③ 은 출연–배우 조인 조건이 없어 조건을 만족하는 출연 2 행이 배우 3 명과 모두 이어진다(카티션 곱, 6 행).")
# 2-14
q=Q[('2',14)]
q['title']="아래 사원 테이블에 SQL 을 실행했을 때 결과로 옳은 것은?"
q['options']=["","","",""]
for refs in q['optionReferences']:
    for r in refs: r.pop('caption',None)
# 2-29
q=Q[('2',29)]
q['title']="아래 지역·매장·매출 테이블에 SQL ㉠, ㉡ 을 실행했을 때 ㉠ 의 행 수, ㉡ 의 행 수, ㉡ 에서 (부산, D) 행의 합계를 차례로 나열한 것은?"
erd=q['references'][0]; erd['caption']="지역·매장·매출"
sql=[r for r in q['references'] if r['type']=='sql'][0]; sql['code']=sql['code'].replace("-- ㉡ 매출 쪽만 LEFT JOIN 으로 바꿈","-- ㉡")
q['references']=[erd,T("지역",["지역ID","지역명"],[["1","서울"],["2","부산"]]),T("매장",["매장ID","매장명","지역ID"],[["1","A","1"],["2","B","1"],["3","C","2"],["4","D","2"]]),T("매출",["매장ID","금액"],[["1","10"],["1","20"],["2","30"],["3","40"]]),sql]
q['explanation']=q['explanation'].replace(" ERD 에서 매출 쪽이 0건 이상(동그라미)이라 매출 없는 매장이 있을 수 있고, 조인 방식에 따라 집계 결과가 달라진다."," 매출이 없는 매장(D)이 있으면 조인 방식에 따라 집계 결과가 달라진다.")
# 2-32
q=Q[('2',32)]
q['title']="아래 부서·사원·근태 테이블에서 SQL ㉠, ㉡ 을 차례로 실행했을 때 부서, 사원, 근태 테이블의 행 수로 옳은 것은? (실패한 문장은 그 문장만 취소된다)"
erd=q['references'][0]
q['references']=[erd,T("부서",["부서코드"],col(["D1","D2"])),T("사원",["사번","부서코드"],[["1","D1"],["2","D1"],["3","D2"]]),T("근태",["사번","일자"],[["1","11-03"]]),
 S("CREATE TABLE 사원 (\n  사번     NUMBER PRIMARY KEY,\n  부서코드 VARCHAR2(5)\n    REFERENCES 부서(부서코드)\n    ON DELETE CASCADE);\nCREATE TABLE 근태 (\n  사번 NUMBER REFERENCES 사원(사번),\n  일자 VARCHAR2(5));\n-- ㉠\nDELETE FROM 부서\nWHERE  부서코드 = 'D1';\n-- ㉡\nDELETE FROM 부서\nWHERE  부서코드 = 'D2';")]
# 2-33
q=Q[('2',33)]
q['title']="아래 판매 테이블에 SQL 을 실행했을 때 결과(출력 순서대로, '구분 합' 형식)로 옳은 것은? (Oracle 기준)"
q['references'][0]=T("판매",["지역","금액"],[["서울","10"],["NULL","5"],["부산","7"],["서울","3"],["NULL","2"],["대구","NULL"]])
q['options']=["대구 NULL, 부산 7, 서울 13, 미상 7, 미상 27","대구 NULL, 부산 7, 서울 13, 합계 7, 합계 27","대구 0, 부산 7, 서울 13, 미상 7, 합계 27","대구 NULL, 부산 7, 서울 13, 미상 7, 합계 27"]; q['correctIndex']=3
q['explanation']=("ROLLUP(지역) 은 지역별 행과 전체 합계 한 행을 만든다. 지역이 NULL 인 두 판매도 하나의 그룹(5 + 2 = 7)이 된다. "
 "GROUPING(지역) 은 전체 합계 행에서만 1 이다. 그래서 전체 합계 행은 '합계', 원래 지역이 NULL 인 그룹은 GROUPING 이 0 이라 NVL 로 '미상' 이 된다. "
 "대구는 금액이 NULL 하나뿐이라 SUM 도 NULL 이다. 전체 합계는 10 + 5 + 7 + 3 + 2 = 27 이다. "
 "정렬은 GROUPING 값(0 → 1) 다음 지역 오름차순이고, Oracle 은 NULL 을 가장 큰 값으로 보아 미상 그룹이 맨 뒤(합계 앞)에 온다. "
 "정답은 ④번이다. "
 "① 은 GROUPING 없이 NVL 만 쓴 것처럼 합계 행도 '미상' 으로 보았다. ② 는 지역이 NULL 인 그룹도 GROUPING 이 1 이라고 보았다. ③ 은 NULL 만 더한 SUM 을 0 으로 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 같다.")
# 2-39
q=Q[('2',39)]
q['title']="아래 사원·과정·신청 테이블에서 아직 신청하지 않은 (사원, 과정) 조합을 찾으려 한다. SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은?"
q['references']=[r for r in q['references'] if r['type']!='text']
q['references'][1:1]=[T("사원",["이름"],col(["김","이","박"])),T("과정",["과정명"],col(["SQL","DB"])),T("신청",["이름","과정명"],[["김","SQL"],["이","DB"],["김","DB"]])]
q['options']=["6, 4, 2","5, 3, 3","6, 3, 6","6, 3, 3"]; q['correctIndex']=3
q['explanation']=("㉠ CROSS JOIN 은 조인 조건 없이 모든 조합을 만들어 사원 3 명 × 과정 2 개 = 6 행이다. "
 "㉡ 은 이 6 개 조합 가운데 신청에 같은 (이름, 과정명) 이 있는 3 건을 NOT EXISTS 로 빼서, 아직 신청하지 않은 (이, SQL), (박, SQL), (박, DB) 의 3 행이 남는다. "
 "㉢ 은 신청을 거쳐 이어지는 실제 신청 내역이라 3 행이다. "
 "6, 3, 3 이다. 정답은 ④번이다. "
 "① 은 신청이 2 건이라고 보았다(김의 DB 신청을 놓침). ② 는 CROSS JOIN 을 행 수의 합으로 보았다. ③ 은 ㉢ 도 모든 조합을 만든다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 6, 3, 3 이다.")
# 2-45
q=Q[('2',45)]
q['references']=[r for r in q['references'] if r['type']!='text']
q['references'][1:1]=[T("부서",["부서코드"],col(["D1","D2","D3"])),T("사원",["사번","부서코드","이름"],[["1","D1","김"],["2","D1","이"],["3","D2","박"],["4","NULL","최"]])]
q['explanation']=q['explanation'].replace("서브쿼리 결과 {D1, D1, D2} 에 들어 있는지만 보므로","서브쿼리 결과 {D1, D1, D2, NULL} 에 들어 있는지만 보므로(목록의 NULL 은 IN 결과에 영향이 없다)")
for k in [('2',32)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
