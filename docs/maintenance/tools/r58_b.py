import json
p='scripts/authored/round-58.json'; d=json.load(open(p)); Q={(q['subject'][0],q['number']):q for q in d['authored']}
T=lambda c,h,r: {"type":"table","caption":c,"headers":h,"rows":r}
q=Q[('2',27)]
q['title']="아래 응시 테이블에 SQL 을 실행했을 때 ㉠, ㉡, ㉢ 칼럼의 값(이름 순)으로 옳은 것은?"
q['references'][0]=T("응시",["이름","점수"],[["A","NULL"],["B","0"],["C","5"],["D","3"],["E","8"]])
a="㉠ 미응시, 응시, 응시, 응시, 응시"; b="㉡ 응시, 응시, 응시, 응시, 응시"; c="㉢ NULL, 보통, 우수, 보통, 우수"
q['options']=["\n".join(["㉠ 미응시, 응시, 우수, 응시, 우수",b,c]),"\n".join([a,"㉡ 미응시, 응시, 응시, 응시, 응시",c]),"\n".join([a,b,c]),"\n".join([a,b,"㉢ 보통, 보통, 우수, 보통, 우수"])]; q['correctIndex']=2
q['explanation']=("㉠ 검색형 CASE 는 위에서부터 처음 참이 되는 WHEN 에서 멈춘다. A 는 점수 IS NULL 이라 '미응시' 다. 나머지는 모두 점수 >= 0 에서 '응시' 가 되고, 아래의 >= 5 조건까지 가지 않는다. "
 "㉡ 단순형 CASE 점수 WHEN NULL 은 점수 = NULL 로 비교한다. 이 비교는 늘 UNKNOWN 이라 A 도 ELSE 의 '응시' 가 된다. "
 "㉢ A 의 NULL 은 > 3 과 <= 3 어느 쪽도 참이 아니고 ELSE 가 없어 NULL 이다. B(0)·D(3)는 '보통', C(5)·E(8)는 '우수' 다. 정답은 ③번이다. "
 "① 은 ㉠ 에서 가장 잘 맞는 조건을 고른다고 보았다. ② 는 ㉡ 의 WHEN NULL 이 NULL 과 일치한다고 보았다. ④ 는 ㉢ 에서 NULL 이 0 처럼 '보통' 이 된다고 보았다. "
 "PostgreSQL 16 에서 실행한 결과도 같다.")
q=Q[('2',36)]
q['title']="아래 두 테이블에 MERGE 를 실행한 뒤 회원 테이블의 내용으로 옳은 것은? (Oracle 기준, 'ID 포인트' 형식)"
q['references'][0]=T("회원",["ID","포인트"],[["1","100"],["2","200"],["3","300"],["5","0"]])
q['references'][1]=T("적립",["ID","점수"],[["2","50"],["3","-300"],["4","70"],["6","0"]])
q['options']=["1 100, 2 250, 4 70","1 100, 2 250, 3 0, 4 70, 5 0, 6 0","1 100, 2 250, 4 70, 5 0, 6 0","1 100, 2 250, 4 70, 6 0"]; q['correctIndex']=2
q['explanation']=("ID 가 같은 2, 3 이 WHEN MATCHED 로 갱신된다. 2 는 200 + 50 = 250, 3 은 300 - 300 = 0 이다. "
 "Oracle 의 UPDATE … DELETE WHERE 는 이번 MERGE 로 갱신된 행에만, 갱신 후 값으로 조건을 검사한다. 3 은 0 이 되어 삭제된다. "
 "적립에만 있는 4, 6 은 WHEN NOT MATCHED 로 들어간다. 6 은 포인트가 0 이지만 새로 넣은 행이라 DELETE WHERE 의 대상이 아니다. "
 "회원에만 있는 1, 5 는 MERGE 대상이 아니라 그대로 남는다. 5 의 포인트가 원래 0 이어도 삭제되지 않는다. "
 "결과는 1 100, 2 250, 4 70, 5 0, 6 0 이다. 정답은 ③번이다. "
 "① 은 포인트가 0 인 행을 모두 지웠다. ② 는 DELETE WHERE 를 무시했다. ④ 는 갱신되지 않은 5 도 조건에 걸려 지워진다고 보았다.")
q=Q[('2',37)]
q['title']="아래 T 테이블에 SQL 을 실행했을 때 ㉠, ㉡ 칼럼의 값(표의 행 순서)으로 옳은 것은? (Oracle 기준)"
q['references'][0]=T("T",["ID","X"],[["1","1"],["2","NULL"],["3","2"]])
q['references'][1]={"type":"sql","code":"SELECT ID,\n  DECODE(X, NULL, 'N',\n            1,    'one',\n                  'etc') AS ㉠,\n  CASE X WHEN NULL THEN 'N'\n         WHEN 1    THEN 'one'\n         ELSE           'etc'\n  END AS ㉡\nFROM T\nORDER BY ID;"}
q['options']=["㉠ one, N, etc\n㉡ one, N, etc","㉠ one, etc, etc\n㉡ one, etc, etc","㉠ one, N, etc\n㉡ one, NULL, etc","㉠ one, N, etc\n㉡ one, etc, etc"]; q['correctIndex']=3
q['explanation']=("Oracle DECODE 는 NULL 과 NULL 을 같은 값으로 본다. ID 2 의 X 는 NULL 이라 'N', ID 1 은 'one', ID 3 의 2 는 어느 값과도 같지 않아 기본값 'etc' 다. ㉠ 은 one, N, etc 다. "
 "단순형 CASE X WHEN NULL 은 X = NULL 로 비교하는데, 이 비교는 늘 UNKNOWN 이라 참이 되지 않는다. ID 2 는 ELSE 의 'etc' 다. ㉡ 은 one, etc, etc 다. 정답은 ④번이다. "
 "① 은 CASE 도 DECODE 처럼 NULL 을 찾는다고 보았다. ② 는 DECODE 도 NULL 을 찾지 못한다고 보았다. ③ 은 ELSE 가 있는데도 NULL 이 나온다고 보았다. "
 "NULL 을 CASE 로 가려내려면 CASE WHEN X IS NULL THEN 'N' … 처럼 검색형으로 써야 한다.")
open(p,'w').write(json.dumps(d,ensure_ascii=False,indent=2)+'\n'); print('ok')
