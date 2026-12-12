import json,unicodedata,re
p='scripts/authored/round-46.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
S=lambda c: {"type":"sql","code":c}
col=lambda v:[[x] for x in v]
def W(code,k):
    for l in code.split('\n'):
        w=sum(2 if unicodedata.east_asian_width(c) in 'WF' else 1 for c in l); assert w<=39,(k,w,l)
def notext(k,tables):
    q=Q[k]; q['references']=[r for r in q['references'] if r['type']!='text']; q['references'][1:1]=tables
q=Q[('1',3)]; q['title']="아래 ERD 에 대한 설명으로 적절하지 않은 것은?"; q['references'][0]['caption']="A·B·C·D"
q=Q[('2',12)]; q['title']="아래 T 테이블의 세 행에 대해 결과가 나머지와 다른 식은?"
q=Q[('2',14)]
q['title']="아래 TAB1, TAB2 를 UNION ALL 과 UNION 으로 합쳤을 때 결과 행 수로 옳은 것은?"
q['references'][0]=T("TAB1",["A","B"],[["1","a"],["1","a"],["2","b"],["NULL","NULL"]])
q['references'][1]=T("TAB2",["A","B"],[["2","b"],["3","c"],["NULL","NULL"],["3","NULL"]])
q['options']=["UNION ALL 8행, UNION 6행","UNION ALL 8행, UNION 4행","UNION ALL 7행, UNION 5행","UNION ALL 8행, UNION 5행"]; q['correctIndex']=3
q['explanation']=("UNION ALL 은 중복을 없애지 않고 그대로 이어 붙여 4 + 4 = 8 행이다. "
 "UNION 은 전체에서 중복을 없앤다. 집합 연산은 NULL 끼리를 같은 값으로 보므로 (NULL, NULL) 두 행은 하나가 된다. TAB1 안의 (1, a) 중복과 양쪽의 (2, b) 도 하나로 합쳐져 (1, a), (2, b), (NULL, NULL), (3, c), (3, NULL) 의 5 행이다. "
 "정답은 ④번이다. "
 "① 은 UNION 에서 NULL 끼리 다르다고 보았다. ② 는 NULL 이 있는 행이 빠진다고 보았다. ③ 은 UNION ALL 도 한 테이블 안의 중복은 없앤다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 8 행, 5 행이다.")
q=Q[('2',18)]
q['title']="아래 T 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과를 차례로 나열한 것은?"
q['references']=[T("T",["COL1"],col(["10","20","NULL"])),
 S("-- ㉠\nSELECT NVL(SUM(COL1), 0) FROM T\nWHERE  1 = 2;\n-- ㉡\nSELECT MIN(COL1) FROM T\nWHERE  1 = 2;\n-- ㉢\nSELECT COUNT(*) FROM T\nWHERE  1 = 2;\n-- ㉣\nSELECT COL1 FROM T\nWHERE  1 = 2;")]
q['options']=["NULL, NULL, 0, 공집합","0, 0, 0, 공집합","0, NULL, 0, NULL","0, NULL, 0, 공집합"]; q['correctIndex']=3
q['explanation']=("WHERE 1 = 2 는 늘 거짓이라 조건을 통과하는 행이 하나도 없다. "
 "GROUP BY 없이 집계 함수만 쓰면 입력이 비어도 결과는 한 행이다. ㉠ SUM 은 NULL 이고 NVL 이 0 으로 바꾼다. ㉡ MIN 은 NULL 이다. ㉢ COUNT(*) 는 0 이다. "
 "㉣ 은 집계 함수가 없는 일반 SELECT 라 행이 없으면 결과도 0 행(공집합)이다. "
 "0, NULL, 0, 공집합 이다. 정답은 ④번이다. "
 "① 은 NVL 을 놓쳤다. ② 는 MIN 도 0 이 된다고 보았다. ③ 은 일반 SELECT 도 NULL 한 행을 돌려준다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 같다.")
q=Q[('2',28)]
q['title']="아래 지점·고객 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과를 차례로 나열한 것은?"
notext(('2',28),[T("지점",["지점코드"],col(["S1","S2","S3"])),T("고객",["고객번호","지점코드"],[["1","S1"],["2","S1"],["3","NULL"],["4","S2"]])])
q['references'][0]['caption']="지점·고객"
q=Q[('2',43)]
q['title']="아래 사원·수당 테이블에 SQL 을 실행했을 때 ㉠, ㉡, ㉢ 의 값을 차례로 나열한 것은?"
q['references'][0]['caption']="사원·수당"
notext(('2',43),[T("사원",["사번","기본급"],[["1","300"],["2","200"],["3","100"]]),T("수당",["사번","금액"],[["1","50"],["3","NULL"]])])
q=Q[('2',49)]
q['title']="아래 부서·사원·참여 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과를 차례로 나열한 것은?"
notext(('2',49),[T("부서",["부서코드"],col(["D1","D2","D3"])),T("사원",["사번","부서코드"],[["1","D1"],["2","D1"],["3","D2"]]),T("참여",["사번","프로젝트"],[["1","P1"],["1","P2"],["3","P1"]])])
for k in [('2',18)]:
    for r in Q[k]['references']:
        if r['type']=='sql': W(r['code'],k)
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
