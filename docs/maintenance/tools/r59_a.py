import json,unicodedata
p='scripts/authored/round-59.json'; d=json.load(open(p)); Q={(q['subject'],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
q=Q[('2과목',17)]
q['title']="아래 두 테이블에서 수강 내역이 있는 학생의 SID, NAME 을 한 번씩만 조회하는 SQL 로 옳은 것은?"
q['references']=[T("STUDENT",["SID","NAME"],[["1","A"],["2","B"],["3","C"],["4","D"],["5","E"]]),T("LECTURE",["SID","COURSE"],[["1","DB"],["3","OS"],["1","AI"],["5","DB"],["NULL","NW"],["3","DB"]])]
q['options']=["SELECT S.SID, S.NAME FROM STUDENT S, LECTURE L WHERE S.SID = L.SID;","SELECT * FROM STUDENT S WHERE NOT EXISTS (SELECT 1 FROM LECTURE L WHERE L.SID = S.SID);","SELECT * FROM STUDENT S WHERE EXISTS (SELECT 1 FROM LECTURE L WHERE L.SID = S.SID);","SELECT SID FROM STUDENT INTERSECT SELECT SID FROM LECTURE;"]; q['correctIndex']=2
q['explanation']=("③ 의 EXISTS 는 학생마다 LECTURE 에 같은 SID 가 하나라도 있는지만 확인하고 학생 행을 늘리지 않는다. A(1), C(3), E(5) 가 한 번씩 나온다. 정답은 ③번이다. "
 "① 은 조인이라 수강 과목 수만큼 학생 행이 늘어 A·C 가 두 번씩, 모두 5 행이 나온다. "
 "② 의 NOT EXISTS 는 반대로 수강 내역이 없는 B, D 를 고른다. "
 "④ 의 INTERSECT 는 중복 없이 1, 3, 5 를 돌려주지만 SID 만 나오고 NAME 이 없다. "
 "LECTURE 의 SID 가 NULL 인 행은 어느 학생과도 = 비교가 참이 되지 않아 결과에 영향이 없다. "
 "PostgreSQL 16 에서 실행하면 ① 5 행, ② B·D, ③ A·C·E 다.")
q=Q[('2과목',29)]
q['references']=[T("T",["ID","V1","V2","V3"],[["1","30","NULL","60"],["2","NULL","60","90"],["3","NULL","NULL","60"],["4","NULL","NULL","NULL"],["5","0","NULL","40"]]),S("SELECT COALESCE(V1, V2, V3)\nFROM   T\nORDER  BY ID;")]
q['options']=["30 60 60 NULL 40","30 60 60 0 0","30 90 60 NULL 0","30 60 60 NULL 0"]; q['correctIndex']=3
q['explanation']=("COALESCE 는 인수를 앞에서부터 보며 처음으로 NULL 이 아닌 값을 돌려준다. "
 "ID 1 은 V1 = 30, ID 2 는 V1 이 NULL 이라 V2 = 60, ID 3 은 V1·V2 가 NULL 이라 V3 = 60 이다. ID 4 는 세 칸이 모두 NULL 이라 결과도 NULL 이다. ID 5 의 V1 은 0 인데, 0 은 NULL 이 아니므로 0 이다. "
 "30 60 60 NULL 0 이다. 정답은 ④번이다. "
 "① 은 0 을 NULL 처럼 건너뛰었다. ② 는 모두 NULL 이면 0 을 돌려준다고 보았다. ③ 은 NULL 이 아닌 값 중 마지막 값을 고른다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 30, 60, 60, NULL, 0 이다.")
q=Q[('2과목',30)]
q['title']="아래 세 테이블에 SQL 을 실행했을 때 결과로 옳은 것은? (순서 무관)"
q['references']=[T("T1",["V"],[["A"],["B"],["B"],["C"],["NULL"]]),T("T2",["V"],[["B"],["C"],["NULL"]]),T("T3",["V"],[["C"],["NULL"],["D"]]),S("SELECT V FROM T1\nUNION\n(SELECT V FROM T2\n INTERSECT\n SELECT V FROM T3);")]
q['options']=["A, B, C, NULL","C, NULL","A, B, B, C, NULL","A, B, C"]; q['correctIndex']=0
q['explanation']=("괄호가 있으면 괄호 안을 먼저 계산한다. T2 INTERSECT T3 는 양쪽에 다 있는 C 와 NULL 이다(집합 연산자는 NULL 끼리를 같은 값으로 본다). "
 "T1 과 이 결과를 UNION 하면 중복을 없애 A, B, C, NULL 의 4 행이다. 정답은 ①번이다. "
 "② 는 괄호를 무시하고 위에서부터 (T1 UNION T2) INTERSECT T3 로 계산한 결과다. ③ 은 UNION 이 T1 의 중복 B 를 그대로 둔다고 보았다(그것은 UNION ALL). ④ 는 NULL 이 집합 연산에서 빠진다고 보았다. "
 "PostgreSQL 16 에서 실행하면 괄호가 있을 때 A, B, C, NULL, 괄호를 앞쪽에 바꿔 치면 C, NULL 이다.")
q=Q[('2과목',33)]
q['references'][0]=T("주문",["월","고객","금액"],[["1","A","10"],["1","B","20"],["2","A","30"],["3","C","15"],["3","A","5"]])
q['options']=["6, 12, 9","7, 12, 12","7, 10, 9","7, 12, 9"]; q['correctIndex']=3
q['explanation']=("월은 1·2·3 세 가지, 고객은 A·B·C 세 가지이고, 실제로 있는 (월, 고객) 조합은 5 가지다. "
 "㉠ GROUPING SETS((월), (고객), ()) 는 월별 3 행, 고객별 3 행, 전체 합계 1 행으로 7 행이다. "
 "㉡ CUBE(월, 고객) 는 (월, 고객) 5 행, 월별 3 행, 고객별 3 행, 전체 1 행으로 12 행이다. "
 "㉢ ROLLUP(월, 고객) 는 (월, 고객) 5 행, 월별 3 행, 전체 1 행으로 9 행이다. 정답은 ④번이다. "
 "① 은 GROUPING SETS 의 () 가 전체 합계라는 점을 놓쳤다. ② 는 ROLLUP 도 고객별 소계를 만든다고 보았다. ③ 은 CUBE 의 (월, 고객) 조합을 있을 수 있는 9 가지가 아니라 3 가지로 잘못 셌다. "
 "PostgreSQL 16 에서 실행한 행 수도 7, 12, 9 다.")
for k in [('2과목',n) for n in (17,29,30,33)]:
    Q[k].pop('optionReferences',None)
    for r in Q[k]['references']:
        if r['type']=='sql':
            for l in r['code'].split('\n'):
                w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
