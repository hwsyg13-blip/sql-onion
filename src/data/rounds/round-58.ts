// Auto-generated from PDF + blog + scripts/authored/round-58.json
// 제58회 — 2025년 8월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_58: QuizQuestion[] = [
  {
    "id": 10100,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 1,
    "title": "프로젝트 관리 시스템의 엔터티를 아래처럼 정리했다. 기본 엔터티(키 엔터티)에 해당하지 않는 것은?",
    "options": [
      "사원",
      "프로젝트투입",
      "회사",
      "고객"
    ],
    "correctIndex": 1,
    "explanation": "기본 엔터티는 다른 엔터티에 기대지 않고 업무에 원래 있는 것으로, 자기 고유의 주식별자를 가진다. 사원·회사·고객은 스스로 생기고 자기 식별자로 구별된다. 프로젝트투입은 사원과 프로젝트가 만나야 생기고, 주식별자도 부모들의 키를 받아 만든다. 이렇게 두 개 이상의 부모에서 생기는 것은 행위 엔터티다. 정답은 ②번이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "사원: 회사에 입사한 사람. 사번으로 구별한다.\n프로젝트투입: 사원이 프로젝트에 들어갈 때마다 생긴다. 사번 + 프로젝트번호 + 투입일로 구별한다.\n회사: 거래하는 회사. 사업자번호로 구별한다.\n고객: 서비스를 쓰는 사람. 고객번호로 구별한다."
      }
    ]
  },
  {
    "id": 10101,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 2,
    "title": "기본키가 사번인 아래 사원 테이블을 제3정규형으로 바르게 나눈 것은?",
    "options": [
      "사원(사번, 이름, 부서코드) + 부서(부서코드, 부서명, 부서위치)",
      "사원(사번, 이름, 부서명) + 부서(부서명, 부서코드, 부서위치)",
      "사원(사번, 이름) + 부서(부서코드, 부서명, 부서위치)",
      "사원(사번, 이름, 부서코드, 부서명) + 부서(부서코드, 부서위치)"
    ],
    "correctIndex": 0,
    "explanation": "기본키가 칼럼 하나(사번)라 부분 종속은 없고 제2정규형이다. 그런데 부서명과 부서위치는 사번이 아니라 부서코드에 따라 정해진다. D10 이면 언제나 영업부·서울, D20 이면 인사부·부산이라 같은 값이 사원 수만큼 반복된다. 사번 → 부서코드 → 부서명, 부서위치 의 이행 종속이다. 제3정규화는 이 종속을 떼어 내 부서(부서코드, 부서명, 부서위치)를 만들고, 사원에는 연결용 부서코드만 외래키로 남긴다. 정답은 ①번이다. ② 는 부서명을 연결 칼럼으로 삼았다. 부서코드가 부서명을 정하므로 부서명은 부서 테이블의 식별자로 맞지 않다. ③ 은 사원에 부서코드가 없어 어느 사원이 어느 부서인지 알 수 없다(정보 손실). ④ 는 부서명이 여전히 사원에 남아 이행 종속이 그대로다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "이름",
          "부서코드",
          "부서명",
          "부서위치"
        ],
        "rows": [
          [
            "1001",
            "민수",
            "D10",
            "영업부",
            "서울"
          ],
          [
            "1002",
            "영희",
            "D20",
            "인사부",
            "부산"
          ],
          [
            "1003",
            "철수",
            "D10",
            "영업부",
            "서울"
          ],
          [
            "1004",
            "최지우",
            "D30",
            "기획부",
            "서울"
          ],
          [
            "1005",
            "정하늘",
            "D20",
            "인사부",
            "부산"
          ]
        ]
      }
    ]
  },
  {
    "id": 10102,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 3,
    "title": "쇼핑몰을 모델링하면서 한 작업 ㉠, ㉡, ㉢ 을 데이터 모델링의 세 관점에 차례대로 짝지은 것으로 옳은 것은?",
    "options": [
      "데이터 관점, 상관 관점, 프로세스 관점",
      "프로세스 관점, 데이터 관점, 상관 관점",
      "데이터 관점, 프로세스 관점, 기술 관점",
      "데이터 관점, 프로세스 관점, 상관 관점"
    ],
    "correctIndex": 3,
    "explanation": "데이터 모델링은 세 관점으로 본다. 데이터 관점(What)은 업무에 필요한 데이터와 그 관계(㉠), 프로세스 관점(How)은 업무가 실제로 하는 일(㉡), 상관 관점(Interaction)은 업무가 데이터에 주는 영향, 즉 어떤 프로세스가 어떤 데이터를 생성·조회·수정·삭제하는지(㉢, CRUD 매트릭스)다. 정답은 ④번이다. ① 과 ② 는 관점을 서로 바꿔 짝지은 것이고, ③ 의 기술 관점은 세 관점에 들어가지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 고객·주문·상품 엔터티와 속성을 정한다.\n㉡ 주문 접수 → 결제 → 배송으로 이어지는 업무 절차를 정리한다.\n㉢ '주문 등록' 업무가 주문을 생성(C)하고 상품 재고를 수정(U)하는지 표로 정리한다."
      }
    ]
  },
  {
    "id": 10103,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 4,
    "title": "아래 사례 ㉠~㉢ 이 각각 데이터 모델링의 어떤 유의점을 어긴 것인지 바르게 짝지은 것은?",
    "options": [
      "중복성, 비유연성, 비일관성",
      "비일관성, 비유연성, 중복성",
      "중복성, 비일관성, 비유연성",
      "비유연성, 중복성, 비일관성"
    ],
    "correctIndex": 0,
    "explanation": "중복성은 같은 정보를 여러 곳에 저장하는 것, 비유연성은 작은 업무 변화에도 모델 구조를 자주 고쳐야 하는 것, 비일관성은 서로 연관된 데이터가 맞지 않게 되는 것이다. ㉠ 은 같은 주소를 세 곳에 둔 중복성, ㉡ 은 결제 수단이 늘 때마다 칼럼을 고쳐야 하는 비유연성, ㉢ 은 중복된 값이 서로 달라진 비일관성이다. 정답은 ①번이다. ㉢ 은 ㉠ 의 중복에서 생긴 결과라 둘을 헷갈리기 쉽다. 저장 방식의 문제가 중복성, 값이 어긋난 상태가 비일관성이다. ② 는 ㉠ 과 ㉢ 을, ③ 은 ㉡ 과 ㉢ 을, ④ 는 ㉠ 과 ㉡ 을 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 고객 주소를 고객·배송·청구 세 테이블에 따로 저장했다.\n㉡ 결제 수단이 하나 생길 때마다 '카드결제금액', '계좌결제금액' 처럼 칼럼을 추가하도록 설계했다.\n㉢ 고객 주소를 고객 테이블에서만 고치고 배송 테이블은 그대로 두어 두 값이 달라졌다."
      }
    ]
  },
  {
    "id": 10104,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 5,
    "title": "아래 컴퓨터·마더보드 ERD 에 대한 해석으로 가장 적절한 것은?",
    "options": [
      "마더보드는 반드시 어떤 컴퓨터에 장착되어 있어야 한다.",
      "컴퓨터에 장착되지 않은 마더보드 재고도 저장할 수 있다.",
      "한 컴퓨터에 마더보드 두 개가 연결될 수 있다.",
      "컴퓨터를 등록하려면 마더보드가 먼저 등록되어 있어야 한다."
    ],
    "correctIndex": 1,
    "explanation": "관계선 양 끝이 모두 |o(0 또는 1)라 컴퓨터도 마더보드도 상대 없이 존재할 수 있다. 외래키는 마더보드 쪽에 있고 NULL 을 허용하므로, 컴퓨터번호를 비워 둔 재고 마더보드를 저장할 수 있다. 정답은 ②번이다. ① 은 FK 가 NULL 허용이고 컴퓨터 쪽이 |o 라 틀렸다. ③ 은 FK 에 UNIQUE 가 걸려 같은 컴퓨터번호를 두 마더보드가 가질 수 없으므로 틀렸다. 그래서 1:1 이 된다. ④ 는 외래키가 컴퓨터가 아니라 마더보드에 있으므로, 컴퓨터는 마더보드 없이 먼저 등록할 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "컴퓨터·마더보드 ERD",
        "mermaid": "erDiagram\n    컴퓨터 |o--o| 마더보드 : \"장착\"\n    컴퓨터 {\n        string 컴퓨터번호 PK\n    }\n    마더보드 {\n        string 시리얼번호 PK\n        string 컴퓨터번호 FK \"UNIQUE, NULL 허용\"\n    }"
      }
    ]
  },
  {
    "id": 10105,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 6,
    "title": "비식별자 관계(Non-identifying Relationship)에 의해 속성을 생성하는 경우로 가장 적절하지 않은 것은?",
    "options": [
      "여러 엔터티가 하나의 엔터티로 통합되었더라도 각 엔터티가 별도의 관계를 가지는 경우",
      "각 엔터티의 데이터 생명주기(Life Cycle)를 동일하게 관리하는 경우",
      "자식 엔터티에서 받은 속성(FK)이 반드시 필수가 아니어도 무방한 경우",
      "자식 엔터티에서 주식별자의 사용이 가능하더라도 별도의 주식별자를 생성하는 경우"
    ],
    "correctIndex": 1,
    "explanation": "비식별자 관계는 부모의 식별자를 자식의 일반 속성(FK)으로만 전이하여 두 엔터티가 독립적인 생명주기를 갖도록 할 때 선택한다. 부모와 자식의 생명주기를 동일하게 관리해야 하는 경우는 오히려 식별자 관계를 선택하는 기준이므로 ②가 적절하지 않다. ① 통합된 엔터티가 각각 관계를 가질 때, ③ FK 가 필수가 아니어도 될 때, ④ 자식이 별도 주식별자를 둘 때는 모두 비식별자 관계를 고르는 기준이다.",
    "_source": "authored"
  },
  {
    "id": 10106,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 7,
    "title": "주식별자가 (학번, 과목)인 아래 수강신청 테이블을 제3정규형까지 만들 때, 각 단계에서 없애는 함수 종속을 바르게 짝지은 것은?",
    "options": [
      "2정규화: 학과코드 → 학과명 / 3정규화: 학번 → 이름",
      "2정규화: (학번, 과목) → 성적 / 3정규화: 학번 → 학과코드",
      "2정규화: 학번 → 이름, 학과코드 / 3정규화: 학과코드 → 학과명",
      "2정규화: 학과코드 → 학과명 / 3정규화: (학번, 과목) → 성적"
    ],
    "correctIndex": 2,
    "explanation": "성적은 같은 학번이라도 과목마다 달라 (학번, 과목) 전체에 종속한다. 이름과 학과코드는 과목와 상관없이 학번만으로 정해진다(2101 은 언제나 민수·CS). 주식별자 일부에만 종속한 부분 종속이므로, 제2정규화에서 학번 → 이름, 학과코드 를 학생 테이블로 떼어 낸다. 학과명은 학번이 아니라 학과코드에 따라 정해진다(CS → 컴공과). 학번 → 학과코드 → 학과명 의 이행 종속이므로, 제3정규화에서 학과코드 → 학과명 을 학과 테이블로 떼어 낸다. 정답은 ③번이다. ① 과 ④ 는 2정규화와 3정규화가 없애는 종속의 종류(부분 종속, 이행 종속)를 바꿔 놓았다. ② 의 (학번, 과목) → 성적 은 완전 종속이라 없앨 대상이 아니다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "수강신청",
        "headers": [
          "학번",
          "과목",
          "이름",
          "학과코드",
          "학과명",
          "성적"
        ],
        "rows": [
          [
            "2101",
            "DB01",
            "민수",
            "CS",
            "컴공과",
            "A"
          ],
          [
            "2101",
            "OS02",
            "민수",
            "CS",
            "컴공과",
            "B+"
          ],
          [
            "2102",
            "DB01",
            "영희",
            "EE",
            "전자과",
            "B"
          ],
          [
            "2103",
            "DB01",
            "철수",
            "CS",
            "컴공과",
            "A"
          ],
          [
            "2103",
            "NW03",
            "철수",
            "CS",
            "컴공과",
            "C"
          ]
        ]
      }
    ]
  },
  {
    "id": 10107,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 8,
    "title": "'차량의 소유자는 법인 또는 개인 중 정확히 하나' 라는 업무 규칙을 ERD 와 테이블로 나타내는 방법으로 가장 적절한 것은?",
    "options": [
      "차량에 법인번호·개인번호 외래키를 두고 둘 다 NULL 을 허용하며, 다른 제약은 두지 않는다.",
      "차량-법인, 차량-개인 두 관계를 모두 필수(반드시 있음) 관계로 그린다.",
      "두 관계선 끝을 원(o)으로 표시하면 상호배타 관계를 뜻한다.",
      "두 관계선을 반원(Arc)으로 묶어 상호배타 관계로 표시하고, 테이블에서는 두 외래키 중 정확히 하나만 값이 있도록 CHECK 제약을 둔다."
    ],
    "correctIndex": 3,
    "explanation": "한 엔터티가 여러 엔터티 중 반드시 하나와만 관계를 맺는 것은 상호배타(Arc) 관계다. ERD 에서는 갈라지는 두 관계선을 반원으로 가로질러 표시한다. 외래키 두 개로 구현하면 DBMS 가 '하나만' 을 알아서 지켜 주지 않으므로 CHECK ((법인번호 IS NULL) <> (개인번호 IS NULL)) 같은 제약으로 보완한다. 정답은 ④번이다. ① 은 둘 다 비었거나 둘 다 채워진 차량을 막지 못한다. ② 는 법인과 개인을 모두 가져야 한다는 뜻이 된다. ③ 원(o)은 관계가 없을 수도 있다는 선택 표시일 뿐이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "차량(차량번호, 법인번호, 개인번호, ...)\n법인(법인번호, ...)\n개인(개인번호, ...)"
      }
    ]
  },
  {
    "id": 10108,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 9,
    "title": "아래 학생·수강 ERD에 대한 설명 중 옳지 않은 것은?",
    "options": [
      "수강번호는 중복되지 않는다.",
      "학생 테이블에 등록된 학생은 반드시 수강목록에 존재해야 한다.",
      "수강 테이블의 학생ID는 학생 테이블의 학생ID를 참조하는 외래키이다.",
      "하나의 학생은 여러 개의 수강 이력을 가질 수 있다."
    ],
    "correctIndex": 1,
    "explanation": "ERD 에서 학생 쪽에서 수강으로 가는 관계는 선택(o) 표기라, 수강을 하나도 하지 않은 학생도 있을 수 있다. 그래서 '학생은 반드시 수강목록에 있어야 한다' 는 ② 가 옳지 않다. ① 수강번호는 수강의 기본키라 중복되지 않고, ③ 수강.학생ID 는 학생을 참조하는 외래키이며, ④ 학생 1 : 수강 N 이라 한 학생이 여러 수강 이력을 가질 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "학생·수강·과목",
        "mermaid": "erDiagram\n    학생 ||..o{ 수강 : \"수강\"\n    과목 ||..o{ 수강 : \"개설\"\n    수강 {\n        string 수강번호 PK\n        string 학생ID FK\n        string 과목코드 FK\n    }",
        "instanceTable": {
          "of": "수강",
          "headers": [
            "수강번호",
            "학생ID",
            "과목코드"
          ],
          "rows": [
            [
              "S001",
              "1001",
              "DB"
            ],
            [
              "S002",
              "1001",
              "OS"
            ],
            [
              "S003",
              "1002",
              "DB"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": 10109,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "1과목",
    "number": 10,
    "title": "계좌 이체 트랜잭션에서 아래 요구 ㉠~㉣ 이 각각 보장하려는 트랜잭션 특성으로 바르게 짝지은 것은?",
    "options": [
      "원자성, 일관성, 고립성, 영속성",
      "일관성, 원자성, 고립성, 영속성",
      "원자성, 일관성, 영속성, 고립성",
      "원자성, 고립성, 일관성, 영속성"
    ],
    "correctIndex": 0,
    "explanation": "원자성은 트랜잭션의 작업이 모두 반영되거나 하나도 반영되지 않아야 한다는 것(㉠), 일관성은 트랜잭션 전후로 데이터가 규칙에 맞는 상태여야 한다는 것(㉡)이다. 고립성은 실행 중인 트랜잭션의 중간 결과를 다른 트랜잭션이 볼 수 없다는 것(㉢), 영속성은 COMMIT 된 결과가 장애가 나도 남는다는 것(㉣)이다. 정답은 ①번이다. ② 는 원자성과 일관성을, ③ 은 고립성과 영속성을, ④ 는 일관성과 고립성을 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 출금만 되고 입금 전에 서버가 꺼지면, 출금도 없었던 일이 되어야 한다.\n㉡ 이체 전후로 두 계좌 잔액의 합이 같고, 잔액이 음수가 되면 안 된다.\n㉢ 이체가 끝나기 전에는 다른 사용자가 중간 잔액을 볼 수 없어야 한다.\n㉣ COMMIT 이 끝난 뒤 정전이 나도 이체 결과는 남아 있어야 한다."
      }
    ]
  },
  {
    "id": 10110,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 11,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "'SQL', 'SQL', 'SQL', 'SQL'",
      "'SQLx', 'xSQL', 'SQL', 'xSQLx'",
      "'SQLx', 'xSQL', 'SQL', 'SQL'",
      "'SQL', 'xSQL', 'SQL', 'SQL'"
    ],
    "correctIndex": 2,
    "explanation": "LTRIM·RTRIM 의 두 번째 인자는 문자열이 아니라 '지울 문자들의 모음' 이다. LTRIM 은 왼쪽에서 x 나 y 가 아닌 문자가 나올 때까지 지워 'SQLx' 가 되고, 오른쪽의 x 는 남는다. RTRIM 은 오른쪽에서 지워 'xSQL' 이다. TRIM('x' FROM …) 은 양쪽의 x 를 모두 지워 'SQL' 이다. REPLACE 에 바꿀 문자열을 주지 않으면 찾은 문자열을 지우므로 D 도 'SQL' 이다. 정답은 ③번이다. ①·④ 는 LTRIM·RTRIM 이 양쪽을 다 지운다고 본 것, ② 는 인자 두 개짜리 REPLACE 가 아무것도 바꾸지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT LTRIM('xyxSQLx', 'xy')    AS A,\n       RTRIM('xSQLyxy', 'xy')    AS B,\n       TRIM('x' FROM 'xxSQLxx')  AS C,\n       REPLACE('xSQLx', 'x')     AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10111,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 12,
    "title": "아래 T 테이블에 대한 두 LIKE 패턴의 실행 결과 차이로 옳은 것은?",
    "options": [
      "둘 다 1건을 반환한다.",
      "둘 다 4건을 반환한다.",
      "㉠은 4건, ㉡은 1건을 반환한다.",
      "㉠은 3건, ㉡은 6건을 반환한다."
    ],
    "correctIndex": 2,
    "explanation": "㉠ `LIKE '%a_c%'` 의 `_` 는 임의 한 문자를 의미하는 와일드카드라 모든 4행이 매칭된다. ㉡ `LIKE '%a\\_c%' ESCAPE '\\'` 는 `\\` 다음의 `_` 를 리터럴 밑줄로 해석하므로 \"a_c\" 문자열만 매칭 → 1건. ① 은 ㉠ 의 _ 도 밑줄 문자로만 본 결과, ② 는 ㉡ 의 ESCAPE 를 무시한 결과이고, ④ 는 표에 4행뿐이라 나올 수 없는 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "ID",
          "COL",
          "비고"
        ],
        "rows": [
          [
            "1",
            "a_c",
            "가"
          ],
          [
            "2",
            "abc",
            "나"
          ],
          [
            "3",
            "aXc",
            "다"
          ],
          [
            "4",
            "a c",
            "라"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM T\nWHERE  COL LIKE '%a_c%';\n-- ㉡\nSELECT * FROM T\nWHERE  COL LIKE '%a\\_c%'\n       ESCAPE '\\';"
      }
    ]
  },
  {
    "id": 10112,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 13,
    "title": "다음 정규표현식 `^\\w*$` 에 매칭되지 않는 문자열은?",
    "options": [
      "ER-123",
      "abcde",
      "SQL2025",
      "test_01"
    ],
    "correctIndex": 0,
    "explanation": "`\\w` 는 영문자·숫자·밑줄(_) 만 매칭한다. 하이픈 `-` 은 `\\w` 에 포함되지 않으므로 'ER-123' 은 전체 매칭되지 않는다. ②③④ 는 모두 영숫자·밑줄로만 구성되어 매칭된다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- 각 문자열이 패턴과 일치하면\n-- 한 행이 나온다\nSELECT 'ER-123' FROM DUAL\nWHERE REGEXP_LIKE('ER-123', '^\\w*$');\nSELECT 'abcde' FROM DUAL\nWHERE REGEXP_LIKE('abcde', '^\\w*$');\nSELECT 'SQL2025' FROM DUAL\nWHERE REGEXP_LIKE('SQL2025', '^\\w*$');\nSELECT 'test_01' FROM DUAL\nWHERE REGEXP_LIKE('test_01', '^\\w*$');"
      }
    ]
  },
  {
    "id": 10113,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 14,
    "title": "아래 GRANT/REVOKE 수행 결과로 R 테이블에 대해 SELECT 권한을 보유한 사용자의 집합은?",
    "options": [
      "DBA, U1",
      "DBA",
      "DBA, U1, U3",
      "DBA, U1, U2, U3"
    ],
    "correctIndex": 3,
    "explanation": "RESTRICT 옵션은 권한을 다시 부여한 사용자(U3)가 존재하면 REVOKE를 거부하여 오류가 발생한다. 따라서 네 사용자의 SELECT 권한이 모두 그대로 유지된다. CASCADE 였다면 U2 와 U2 가 재부여한 U3 의 권한이 함께 회수되어 ① 이 된다. ② 는 U1 의 권한까지 사라진다고 본 결과, ③ 은 U2 만 회수된다고 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "DBA : GRANT SELECT, INSERT, DELETE\n        ON R TO U1;\nDBA : GRANT SELECT ON R TO U2\n        WITH GRANT OPTION;\nU2  : GRANT SELECT ON R TO U3;\nDBA : REVOKE SELECT ON R FROM U2\n        RESTRICT;"
      }
    ]
  },
  {
    "id": 10114,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 15,
    "title": "아래 TAB1, TAB2 에 SQL ㄱ~ㄷ 을 실행했을 때 결과를 차례로 나열한 것은?",
    "options": [
      "20, 4, 6",
      "12, 3, 5",
      "20, 3, 5",
      "20, 3, 7"
    ],
    "correctIndex": 3,
    "explanation": "ㄱ CROSS JOIN 은 조건 없이 모든 조합을 만든다. ID 가 NULL 인 행도 포함해 5 × 4 = 20 행이다. ㄴ INNER JOIN 은 ID 가 같은 행만 잇는다. ID 1 은 TAB1 의 두 행이 TAB2 의 한 행과 이어져 2 행, ID 2 가 1 행으로 모두 3 행이다. NULL = NULL 은 참이 아니라 NULL 행끼리는 이어지지 않는다. ㄷ FULL OUTER JOIN 은 ㄴ 의 3 행에 짝이 없는 행을 양쪽에서 더한다. TAB1 의 3(라)·NULL(마), TAB2 의 4(Z)·NULL(W) 의 4 행이 더해져 7 행이다. 20, 3, 7 이다. 정답은 ④번이다. ① 은 NULL 끼리 같다고 보고 이었다. ② 는 ID 가 NULL 인 행을 처음부터 빼고 계산했다. ③ 은 FULL OUTER JOIN 에서 ID 가 NULL 인 행이 빠진다고 보았다. PostgreSQL 16 에서 실행한 결과도 20, 3, 7 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1",
        "headers": [
          "ID",
          "V"
        ],
        "rows": [
          [
            "1",
            "가"
          ],
          [
            "1",
            "나"
          ],
          [
            "2",
            "다"
          ],
          [
            "3",
            "라"
          ],
          [
            "NULL",
            "마"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TAB2",
        "headers": [
          "ID",
          "V"
        ],
        "rows": [
          [
            "1",
            "X"
          ],
          [
            "2",
            "Y"
          ],
          [
            "4",
            "Z"
          ],
          [
            "NULL",
            "W"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㄱ. CROSS JOIN\nSELECT COUNT(*) FROM TAB1, TAB2;\n\n-- ㄴ. INNER JOIN\nSELECT COUNT(*)\nFROM TAB1 A INNER JOIN TAB2 B\n  ON A.ID = B.ID;\n\n-- ㄷ. FULL OUTER JOIN\nSELECT COUNT(*)\nFROM TAB1 A FULL OUTER JOIN TAB2 B\n  ON A.ID = B.ID;"
      }
    ]
  },
  {
    "id": 10115,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 16,
    "title": "SAL·COMM 이 (100, NULL), (200, 50), (300, 0) 인 EMP 테이블에 아래 SQL 을 실행한 결과(A, B, C)로 옳은 것은?",
    "options": [
      "650, 650, 650",
      "550, 650, 650",
      "550, 550, 650",
      "NULL, 650, 650"
    ],
    "correctIndex": 1,
    "explanation": "A 는 행마다 SAL + COMM 을 먼저 계산하는데, 첫 행은 100 + NULL = NULL 이라 SUM 에서 빠지고 250 + 300 = 550 이다. B 는 칼럼별로 먼저 합해 600 + 50 = 650 이다. SUM(COMM) 은 NULL 을 빼고 더하므로 NULL 이 되지 않는다. C 는 NULL 을 0 으로 바꾼 뒤 더해 650 이다. 정답은 ②번이다. ① 은 행 단위 덧셈에서도 NULL 이 0 처럼 처리된다고 본 것, ③ 은 B 도 NULL 행이 빠진다고 본 것, ④ 는 NULL 이 하나라도 있으면 SUM 전체가 NULL 이 된다고 본 것이다. 그래서 NULL 이 있을 수 있는 칼럼을 더할 때는 C 처럼 NVL 로 먼저 처리한다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SUM(SAL + COMM)          AS A,\n       SUM(SAL) + SUM(COMM)     AS B,\n       SUM(SAL + NVL(COMM, 0))  AS C\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 10116,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 17,
    "title": "아래 조직 테이블에 대한 계층형 SQL 에서, 리프 여부(LEAF)가 1 인 사람과 D 의 경로(PATH)로 옳은 것은?",
    "options": [
      "C, D / /A/B/D",
      "D / /A/B/D",
      "A / /A/B/D",
      "C, D / A/B/D"
    ],
    "correctIndex": 0,
    "explanation": "A 에서 시작해 자식으로 내려가므로 A(LEVEL 1) 아래 B·C(LEVEL 2), B 아래 D(LEVEL 3)가 펼쳐진다. CONNECT_BY_ISLEAF 는 자식이 없는 행에서 1 이다. 아래에 아무도 없는 C 와 D 가 1 이다. SYS_CONNECT_BY_PATH 는 루트부터 현재 행까지 구분자를 앞에 붙여 이어 붙이므로 D 는 '/A/B/D' 다. 정답은 ①번이다. ② 는 가장 깊은 행만 리프라고 본 것, ③ 은 루트를 리프로 본 것, ④ 는 경로 맨 앞에도 구분자가 붙는다는 것을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "조직",
        "headers": [
          "ID",
          "상위ID",
          "이름"
        ],
        "rows": [
          [
            "1",
            "NULL",
            "A"
          ],
          [
            "2",
            "1",
            "B"
          ],
          [
            "3",
            "1",
            "C"
          ],
          [
            "4",
            "2",
            "D"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름, LEVEL,\n       CONNECT_BY_ISLEAF AS LEAF,\n       SYS_CONNECT_BY_PATH(이름, '/')\n         AS PATH\nFROM   조직\nSTART  WITH 상위ID IS NULL\nCONNECT BY PRIOR ID = 상위ID;"
      }
    ]
  },
  {
    "id": 10117,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 18,
    "title": "아래 데이터에 대한 `SUM(VAL)`, `AVG(VAL)`, `AVG(NVL(VAL, 0))` 의 결과로 옳은 것은?",
    "options": [
      "10, 10, 10",
      "60, 20, 12",
      "10, 20, 20",
      "60, 15, 15"
    ],
    "correctIndex": 1,
    "explanation": "VAL = (10, NULL, 20, NULL, 30). `SUM(VAL)` = 10 + 20 + 30 = 60 (NULL 제외). `AVG(VAL)` = 60 / 3 = 20 (분모는 NULL 아닌 3건). `AVG(NVL(VAL, 0))` = (10 + 0 + 20 + 0 + 30) / 5 = 60 / 5 = 12 (NVL 로 NULL → 0 변환 후 분모는 5건). 정답은 `60, 20, 12`. ①·③·④ 는 모두 두 AVG 를 같은 값으로 적었는데, AVG(VAL) 은 NULL 을 분모에서도 빼고(60 ÷ 3) NVL 을 쓰면 NULL 이 0 이 되어 분모에 들어가므로(60 ÷ 5) 두 값은 다를 수밖에 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "ID",
          "VAL"
        ],
        "rows": [
          [
            "1",
            "10"
          ],
          [
            "2",
            "(NULL)"
          ],
          [
            "3",
            "20"
          ],
          [
            "4",
            "(NULL)"
          ],
          [
            "5",
            "30"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT SUM(VAL), AVG(VAL),\n       AVG(NVL(VAL, 0))\nFROM T;"
      }
    ]
  },
  {
    "id": 10118,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 19,
    "title": "아래 A, B 테이블로 결과 표를 얻으려 할 때 SQL 의 빈칸에 들어갈 조인으로 옳은 것은?",
    "options": [
      "RIGHT OUTER JOIN",
      "LEFT OUTER JOIN",
      "FULL OUTER JOIN",
      "INNER JOIN"
    ],
    "correctIndex": 0,
    "explanation": "결과에는 B 의 네 행이 모두 있고, A 에 짝이 없는 B 의 3, 4 행은 A.ID 가 NULL 이다. 반면 A 에만 있는 ID 5 는 결과에 없다. 오른쪽 테이블(B)의 행을 모두 남기는 RIGHT OUTER JOIN 이다. 정답은 ①번이다. ② LEFT OUTER JOIN 은 A 의 1, 2, 5 를 남겨 (5, NULL) 이 나오고 B 의 30, 40 은 빠진다. ③ FULL OUTER JOIN 은 양쪽을 다 남겨 (5, NULL) 까지 5 행이 된다. ④ INNER JOIN 은 짝이 있는 1, 2 의 2 행뿐이다. PostgreSQL 16 에서 RIGHT 는 결과 표와 같은 4 행, FULL 은 (5, NULL) 이 더해진 5 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "NAME",
          "DEPT"
        ],
        "rows": [
          [
            "1",
            "김",
            "영업"
          ],
          [
            "2",
            "이",
            "인사"
          ],
          [
            "5",
            "박",
            "기획"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "V"
        ],
        "rows": [
          [
            "1",
            "10"
          ],
          [
            "2",
            "20"
          ],
          [
            "3",
            "30"
          ],
          [
            "4",
            "40"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A.ID, B.V\nFROM   A  (   ?   )  B\nON     A.ID = B.ID\nORDER  BY B.V;"
      },
      {
        "type": "table",
        "caption": "결과",
        "headers": [
          "A.ID",
          "B.V"
        ],
        "rows": [
          [
            "1",
            "10"
          ],
          [
            "2",
            "20"
          ],
          [
            "NULL",
            "30"
          ],
          [
            "NULL",
            "40"
          ]
        ]
      }
    ]
  },
  {
    "id": 10119,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 20,
    "title": "아래 부서·사원 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과를 차례로 나열한 것은? (오류가 나면 '오류', 아니면 결과 행 수)",
    "options": [
      "3, 3, 3, 2",
      "오류, 4, 4, 2",
      "오류, 오류, 3, 2",
      "오류, 3, 3, 2"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 은 GROUP BY 에 D.부서코드만 있는데 SELECT 에 D.부서명을 그대로 썼다. 그룹 함수로 감싸지 않은 칼럼은 GROUP BY 에 있어야 하므로 오류다(Oracle ORA-00979). ㉡ 은 부서명까지 GROUP BY 에 넣어 정상이다. 조인은 짝이 있는 사원만 남기므로 D1(3명), D2(2명), D3(1명)의 3 행이다. 사원이 없는 D4 와 부서코드가 NULL 인 사원 7 은 빠진다. ㉢ 은 부서명을 MAX 로 감싸 오류 없이 ㉡ 과 같은 3 행이다. ㉣ 은 HAVING COUNT(*) >= 2 로 D1, D2 만 남아 2 행이다. 오류, 3, 3, 2 이다. 정답은 ④번이다. ① 은 ㉠ 이 오류가 아니라고 보았다. ② 는 조인 결과에 사원이 없는 D4 도 남는다고 보았다. ③ 은 부서명을 GROUP BY 에 넣어도 오류라고 보았다. PostgreSQL 16 에서 ㉡·㉢ 은 3 행, ㉣ 은 2 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원 ERD",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    부서 {\n        string 부서코드 PK\n        string 부서명\n    }\n    사원 {\n        int 사번 PK\n        string 부서코드 FK\n    }"
      },
      {
        "type": "table",
        "caption": "부서",
        "headers": [
          "부서코드",
          "부서명"
        ],
        "rows": [
          [
            "D1",
            "영업"
          ],
          [
            "D2",
            "인사"
          ],
          [
            "D3",
            "기획"
          ],
          [
            "D4",
            "총무"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "부서코드"
        ],
        "rows": [
          [
            "1",
            "D1"
          ],
          [
            "2",
            "D1"
          ],
          [
            "3",
            "D2"
          ],
          [
            "4",
            "D1"
          ],
          [
            "5",
            "D2"
          ],
          [
            "6",
            "D3"
          ],
          [
            "7",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT D.부서코드, D.부서명,\n       COUNT(*)\nFROM 부서 D, 사원 E\nWHERE E.부서코드 = D.부서코드\nGROUP BY D.부서코드;\n-- ㉡\nSELECT D.부서코드, D.부서명,\n       COUNT(*)\nFROM 부서 D, 사원 E\nWHERE E.부서코드 = D.부서코드\nGROUP BY D.부서코드, D.부서명;\n-- ㉢\nSELECT D.부서코드,\n       MAX(D.부서명), COUNT(*)\nFROM 부서 D, 사원 E\nWHERE E.부서코드 = D.부서코드\nGROUP BY D.부서코드;\n-- ㉣\nSELECT D.부서코드,\n       MAX(D.부서명), COUNT(*)\nFROM 부서 D, 사원 E\nWHERE E.부서코드 = D.부서코드\nGROUP BY D.부서코드\nHAVING COUNT(*) >= 2;"
      }
    ]
  },
  {
    "id": 10120,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 21,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 결과 행 수와 SUM(SAL) 값(나오는 순서)으로 옳은 것은?",
    "options": [
      "4행: 8000 / 7000 / 2000 / 17000",
      "5행: 8000 / 7000 / 2000 / 2000 / 17000",
      "3행: 8000 / 7000 / 17000",
      "7행: 8000 / 7000 / 2000 / 9500 / 5500 / 2000 / 17000"
    ],
    "correctIndex": 0,
    "explanation": "ROLLUP(DEPT, JOB) 은 왼쪽부터 하나씩 줄여 가며 (DEPT, JOB) → (DEPT) → () 순으로 묶는다. HAVING 의 GROUPING 합이 0 보다 큰 행은 JOB 이나 DEPT 가 집계로 지워진 행, 즉 부서 소계와 전체 합계뿐이다. 부서 소계는 10번 8000, 20번 7000, 30번 2000 이고 전체 합계는 17000 이라 4행이 나온다. 정답은 ①번이다. ② 는 30번 부서의 원래 행(JOB 이 실제로 NULL)도 소계로 본 결과다. 이 행은 화면에 NULL 로 보이지만 GROUPING(JOB) 이 0 이라 HAVING 에서 빠진다. ③ 은 JOB 이 NULL 인 30번 부서가 소계에서도 빠진다고 착각했다. ④ 는 CUBE 일 때의 결과로, 직무별 합계 MGR 9500, DEV 5500 과 JOB 이 NULL 인 묶음 2000 이 더 붙는다. PostgreSQL 16 에서 ROLLUP 은 8000, 7000, 2000, 17000 의 4행, CUBE 는 7행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "DEPT",
          "JOB",
          "SAL"
        ],
        "rows": [
          [
            "10",
            "MGR",
            "5000"
          ],
          [
            "10",
            "DEV",
            "3000"
          ],
          [
            "20",
            "MGR",
            "4500"
          ],
          [
            "20",
            "DEV",
            "2500"
          ],
          [
            "30",
            "NULL",
            "2000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT DEPT, JOB, SUM(SAL)\nFROM   EMP\nGROUP BY ROLLUP(DEPT, JOB)\nHAVING GROUPING(DEPT)\n     + GROUPING(JOB) > 0\nORDER BY GROUPING(DEPT), DEPT;"
      }
    ]
  },
  {
    "id": 10121,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 22,
    "title": "아래 데이터에 SQL 을 실행했을 때 GRP 값(부서·ID 순)으로 옳은 것은?",
    "options": [
      "1, 1, 2, 2, 3, 1, 2",
      "1, 2, 2, 3, 3, 1, 2",
      "1, 1, 1, 2, 2, 3, 3",
      "1, 1, 2, 2, 3, 1, 3"
    ],
    "correctIndex": 0,
    "explanation": "NTILE 은 부서마다 따로 행을 세어 나눈다. A 부서는 5행을 3묶음으로 나누면 5 = 2 + 2 + 1 이고, 남는 행은 앞 묶음부터 하나씩 더 받는다. 그래서 ID 3·4 가 1, ID 5·6 이 2, ID 7 이 3 이다. B 부서는 2행뿐이라 묶음 3개를 다 채우지 못하고 ID 1 이 1, ID 2 가 2 로 끝난다. 부서·ID 순으로 늘어놓으면 1, 1, 2, 2, 3, 1, 2 다. 정답은 ①번이다. ② 는 남는 행을 뒤 묶음에 붙였다. ③ 은 PARTITION BY 를 빼고 7행 전체를 3묶음(3 + 2 + 2)으로 나눈 결과다. ④ 는 행이 모자랄 때 첫 묶음과 마지막 묶음에 나눠 준다고 착각했다. PostgreSQL 16 에서 실행한 결과도 1, 1, 2, 2, 3, 1, 2 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "ID",
          "DEPT"
        ],
        "rows": [
          [
            "1",
            "B"
          ],
          [
            "2",
            "B"
          ],
          [
            "3",
            "A"
          ],
          [
            "4",
            "A"
          ],
          [
            "5",
            "A"
          ],
          [
            "6",
            "A"
          ],
          [
            "7",
            "A"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT DEPT, ID,\n       NTILE(3) OVER (\n         PARTITION BY DEPT\n         ORDER BY ID) AS GRP\nFROM   T\nORDER BY DEPT, ID;"
      }
    ]
  },
  {
    "id": 10122,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 23,
    "title": "아래 두 테이블 A, B 로 결과 C 를 얻는 SQL 은?",
    "options": [
      "SELECT A.A, B.B FROM A LEFT OUTER JOIN B ON A.A + 4 >= B.B;",
      "SELECT A.A, B.B FROM A CROSS JOIN B WHERE A.A + 4 >= B.B;",
      "SELECT A.A, B.B FROM A INNER JOIN B ON A.A + 4 = B.B;",
      "SELECT A.A, B.B FROM A CROSS JOIN B;"
    ],
    "correctIndex": 1,
    "explanation": "결과 C 는 A + 4 >= B 를 만족하는 조합만 모은 5 행이다. A = 2 는 6 하나, 3 과 4 는 6·7 과 이어진다(4 + 4 = 8 은 9 보다 작다). ② 는 모든 조합(5 × 3 = 15 행)을 만든 뒤 WHERE 로 조건을 걸러 이 5 행을 얻는다. 정답은 ②번이다. ① LEFT OUTER JOIN 은 짝이 없는 A 의 1 과 NULL 도 B 를 NULL 로 채워 남기므로 7 행이 된다. ③ 은 A + 4 = B 인 (2, 6), (3, 7) 의 2 행뿐이다. ④ 는 조건 없이 15 행이다. A 가 NULL 인 행은 NULL + 4 가 NULL 이라 어떤 B 와도 조건이 참이 되지 않는다. PostgreSQL 16 에서 ② 는 결과 C 와 같은 5 행, ① 은 7 행, ③ 은 2 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "A",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "1",
            "가"
          ],
          [
            "2",
            "2",
            "나"
          ],
          [
            "3",
            "3",
            "다"
          ],
          [
            "4",
            "NULL",
            "라"
          ],
          [
            "5",
            "4",
            "마"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "B",
          "CODE",
          "QTY"
        ],
        "rows": [
          [
            "6",
            "X",
            "1"
          ],
          [
            "7",
            "Y",
            "2"
          ],
          [
            "9",
            "Z",
            "3"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "결과 C",
        "headers": [
          "A",
          "B"
        ],
        "rows": [
          [
            "2",
            "6"
          ],
          [
            "3",
            "6"
          ],
          [
            "3",
            "7"
          ],
          [
            "4",
            "6"
          ],
          [
            "4",
            "7"
          ]
        ]
      }
    ]
  },
  {
    "id": 10123,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 24,
    "title": "아래 두 테이블에 대한 SQL ㉠~㉣ 의 결과(COUNT)로 옳은 것은?",
    "options": [
      "3, 4, 3, 1",
      "2, 4, 3, 2",
      "2, 3, 3, 1",
      "2, 4, 3, 1"
    ],
    "correctIndex": 3,
    "explanation": "㉠ NATURAL JOIN 은 이름이 같은 칼럼 ID 와 지역이 모두 같아야 잇는다. A 의 (1, 서울) 이 B 의 (1, 서울) 두 행과 이어져 2 행이다. A 의 (2, 부산) 은 지역이 다르고, (4, NULL) 은 NULL = NULL 이 참이 아니라 빠진다. ㉡ USING (ID) 는 ID 만 비교한다. ID 1 이 2 행, ID 2 가 1 행, ID 4 가 1 행으로 4 행이다. ㉢ IN 은 A 의 행을 늘리지 않고 B 에 같은 ID 가 있는지만 본다. ID 1, 2, 4 의 3 행이다. ㉣ EXISTS 는 ID 와 지역이 모두 같은 B 행이 있는지 본다. (1, 서울) 1 행뿐이다. 2, 4, 3, 1 이다. 정답은 ④번이다. ① 은 NATURAL JOIN 에서 NULL 끼리도 같다고 보았다. ② 는 ㉣ 에서 NULL 지역의 ID 4 도 같은 행으로 셌다. ③ 은 USING 에서도 NULL 이 있는 ID 4 가 빠진다고 보았다(ID 는 4 = 4 로 같다). PostgreSQL 16 에서 실행한 결과도 2, 4, 3, 1 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "지역"
        ],
        "rows": [
          [
            "1",
            "서울"
          ],
          [
            "2",
            "부산"
          ],
          [
            "3",
            "서울"
          ],
          [
            "4",
            "NULL"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "지역"
        ],
        "rows": [
          [
            "1",
            "서울"
          ],
          [
            "1",
            "서울"
          ],
          [
            "2",
            "서울"
          ],
          [
            "4",
            "NULL"
          ],
          [
            "5",
            "대구"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM A NATURAL JOIN B;\n-- ㉡\nSELECT COUNT(*)\nFROM   A JOIN B USING (ID);\n-- ㉢\nSELECT COUNT(*) FROM A\nWHERE  ID IN (SELECT ID FROM B);\n-- ㉣\nSELECT COUNT(*) FROM A\nWHERE  EXISTS\n       (SELECT 1 FROM B\n        WHERE  B.ID = A.ID\n        AND    B.지역 = A.지역);"
      }
    ]
  },
  {
    "id": 10124,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 25,
    "title": "아래 두 테이블에 대한 SQL의 결과 값은?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Tbl_B에서 E='E'인 D는 y, z 이다. Tbl_A에서 C가 y 또는 z인 행은 (2,a,z,1), (2,a,y,2), (3,b,y,2) 이며, (A,B) DISTINCT 결과는 (2,a), (3,b) 의 2건이다. ③ 3 은 DISTINCT 를 무시하고 행 수를 센 값, ④ 4 는 IN 조건을 무시한 Tbl_A 전체 행 수다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "Tbl_A",
        "headers": [
          "A",
          "B",
          "C",
          "D"
        ],
        "rows": [
          [
            "1",
            "a",
            "x",
            "1"
          ],
          [
            "2",
            "a",
            "z",
            "1"
          ],
          [
            "2",
            "a",
            "y",
            "2"
          ],
          [
            "3",
            "b",
            "y",
            "2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "Tbl_B",
        "headers": [
          "D",
          "E",
          "F"
        ],
        "rows": [
          [
            "x",
            "D",
            "5"
          ],
          [
            "y",
            "E",
            "6"
          ],
          [
            "z",
            "E",
            "9"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM (\n  SELECT DISTINCT A, B\n  FROM Tbl_A\n  WHERE C IN (\n    SELECT D\n    FROM   Tbl_B\n    WHERE  UPPER(E) = 'E'\n  )\n) X;"
      }
    ]
  },
  {
    "id": 10125,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 26,
    "title": "C 값이 'A', NULL, 'X', 'B' 인 T 테이블에 대한 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은?",
    "options": [
      "3, 0, 2, 3",
      "3, 3, 3, 3",
      "3, 0, 3, 3",
      "3, 1, 2, 2"
    ],
    "correctIndex": 0,
    "explanation": "NULL 이 아닌 행을 고르는 정확한 방법은 IS NOT NULL 이라 ㉠ 은 3행이다. ㉡ 처럼 <> NULL 로 비교하면 모든 행에서 UNKNOWN 이 되어 0행이다. ㉢ 은 NULL 을 'X' 로 바꿔 빼는데, 원래 값이 'X' 인 행까지 함께 빠져 'A', 'B' 의 2행만 남는다. ㉣ 의 LENGTH(NULL) 은 NULL 이라 비교가 UNKNOWN 이 되어 NULL 행이 빠지고 3행이다. 정답은 ①번이다. ② 는 <> NULL 과 NVL 방식도 정확하다고 본 것, ③ 은 ㉢ 에서 진짜 'X' 행이 빠지는 것을 놓친 것, ④ 는 <> NULL 이 NULL 행을 잡고 LENGTH 가 NULL 행만 뺀다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM T WHERE C IS NOT NULL;\n-- ㉡\nSELECT * FROM T WHERE C <> NULL;\n-- ㉢\nSELECT * FROM T\nWHERE  NVL(C, 'X') <> 'X';\n-- ㉣\nSELECT * FROM T WHERE LENGTH(C) > 0;"
      }
    ]
  },
  {
    "id": 10126,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 27,
    "title": "아래 응시 테이블에 SQL 을 실행했을 때 ㉠, ㉡, ㉢ 칼럼의 값(이름 순)으로 옳은 것은?",
    "options": [
      "㉠ 미응시, 응시, 우수, 응시, 우수\n㉡ 응시, 응시, 응시, 응시, 응시\n㉢ NULL, 보통, 우수, 보통, 우수",
      "㉠ 미응시, 응시, 응시, 응시, 응시\n㉡ 미응시, 응시, 응시, 응시, 응시\n㉢ NULL, 보통, 우수, 보통, 우수",
      "㉠ 미응시, 응시, 응시, 응시, 응시\n㉡ 응시, 응시, 응시, 응시, 응시\n㉢ NULL, 보통, 우수, 보통, 우수",
      "㉠ 미응시, 응시, 응시, 응시, 응시\n㉡ 응시, 응시, 응시, 응시, 응시\n㉢ 보통, 보통, 우수, 보통, 우수"
    ],
    "correctIndex": 2,
    "explanation": "㉠ 검색형 CASE 는 위에서부터 처음 참이 되는 WHEN 에서 멈춘다. A 는 점수 IS NULL 이라 '미응시' 다. 나머지는 모두 점수 >= 0 에서 '응시' 가 되고, 아래의 >= 5 조건까지 가지 않는다. ㉡ 단순형 CASE 점수 WHEN NULL 은 점수 = NULL 로 비교한다. 이 비교는 늘 UNKNOWN 이라 A 도 ELSE 의 '응시' 가 된다. ㉢ A 의 NULL 은 > 3 과 <= 3 어느 쪽도 참이 아니고 ELSE 가 없어 NULL 이다. B(0)·D(3)는 '보통', C(5)·E(8)는 '우수' 다. 정답은 ③번이다. ① 은 ㉠ 에서 가장 잘 맞는 조건을 고른다고 보았다. ② 는 ㉡ 의 WHEN NULL 이 NULL 과 일치한다고 보았다. ④ 는 ㉢ 에서 NULL 이 0 처럼 '보통' 이 된다고 보았다. PostgreSQL 16 에서 실행한 결과도 같다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "응시",
        "headers": [
          "이름",
          "점수"
        ],
        "rows": [
          [
            "A",
            "NULL"
          ],
          [
            "B",
            "0"
          ],
          [
            "C",
            "5"
          ],
          [
            "D",
            "3"
          ],
          [
            "E",
            "8"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름,\n  CASE WHEN 점수 IS NULL\n         THEN '미응시'\n       WHEN 점수 >= 0 THEN '응시'\n       WHEN 점수 >= 5 THEN '우수'\n  END AS ㉠,\n  CASE 점수 WHEN NULL\n         THEN '미응시'\n       ELSE '응시'\n  END AS ㉡,\n  CASE WHEN 점수 > 3 THEN '우수'\n       WHEN 점수 <= 3 THEN '보통'\n  END AS ㉢\nFROM 응시\nORDER BY 이름;"
      }
    ]
  },
  {
    "id": 10127,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 28,
    "title": "아래 SQL의 결과로 옳은 것은?",
    "options": [
      "12 NULL / 11 1004 / 11 1002",
      "NULL 1003 / 12 NULL / 11 1004",
      "12 NULL / 11 1002 / 11 1004",
      "11 1004 / 11 1002 / 10 1002"
    ],
    "correctIndex": 0,
    "explanation": "첫 기준 EMPNO 내림차순에 NULLS LAST 를 붙였으므로 EMPNO 가 NULL 인 행(1003)은 맨 뒤로 간다: 12, 11, 11, 10, 10, NULL. EMPNO 가 같은 11 두 행은 두 번째 기준 DEPTNO 내림차순이라 1004 가 먼저다. 앞 3행은 (12, NULL), (11, 1004), (11, 1002) 다(①). ② 는 Oracle 의 DESC 기본값(NULLS FIRST)대로 NULL 을 맨 앞에 둔 결과로, NULLS LAST 를 무시했다. ③ 은 두 번째 기준을 오름차순으로 본 결과, ④ 는 NULLS LAST 가 DEPTNO 가 NULL 인 행(12)까지 뒤로 보낸다고 본 결과다. NULLS LAST 는 바로 앞의 정렬 기준(EMPNO)에만 적용된다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "EMPNO",
          "DEPTNO"
        ],
        "rows": [
          [
            "11",
            "1002"
          ],
          [
            "10",
            "1002"
          ],
          [
            "11",
            "1004"
          ],
          [
            "(NULL)",
            "1003"
          ],
          [
            "10",
            "1001"
          ],
          [
            "12",
            "(NULL)"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT EMPNO, DEPTNO\nFROM   EMP\nORDER BY EMPNO DESC NULLS LAST,\n         DEPTNO DESC\nFETCH FIRST 3 ROWS ONLY;"
      }
    ]
  },
  {
    "id": 10128,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 29,
    "title": "아래 두 테이블에 대한 SQL ㉠, ㉡, ㉢ 에서 인사 부서 행의 개수 값으로 옳은 것은?",
    "options": [
      "0, 0, 0",
      "1, 1, 0",
      "1, 0, 0",
      "0, 0, NULL"
    ],
    "correctIndex": 2,
    "explanation": "LEFT JOIN 에서 사원이 없는 인사 부서는 사원 칼럼이 모두 NULL 인 1행으로 남는다. ㉠ 의 COUNT(*) 는 그 1행을 그대로 세어 1 이고, ㉡ 의 COUNT(E.이름) 은 NULL 을 빼고 세어 0 이다. ㉢ 의 스칼라 서브쿼리는 인사 부서 사원을 세는데 해당 행이 없으니 COUNT(*) 가 0 을 돌려준다. 정답은 ③번이다. ① 은 외부 조인으로 생긴 NULL 행을 COUNT(*) 가 세지 않는다고 본 것, ② 는 COUNT(칼럼) 도 NULL 행을 센다고 본 것, ④ 는 행이 없는 COUNT 가 NULL 을 돌려준다고 본 것이다. 부서번호가 NULL 인 최는 어느 부서와도 이어지지 않아 세 SQL 결과에 영향이 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "부서",
        "headers": [
          "부서번호",
          "부서명"
        ],
        "rows": [
          [
            "10",
            "영업"
          ],
          [
            "20",
            "개발"
          ],
          [
            "30",
            "인사"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "부서번호",
          "직급"
        ],
        "rows": [
          [
            "김",
            "10",
            "대리"
          ],
          [
            "이",
            "10",
            "사원"
          ],
          [
            "박",
            "20",
            "과장"
          ],
          [
            "최",
            "NULL",
            "사원"
          ],
          [
            "정",
            "10",
            "부장"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT D.부서명, COUNT(*)\nFROM   부서 D LEFT JOIN 사원 E\n       ON D.부서번호 = E.부서번호\nGROUP  BY D.부서명;\n-- ㉡\nSELECT D.부서명, COUNT(E.이름)\nFROM   부서 D LEFT JOIN 사원 E\n       ON D.부서번호 = E.부서번호\nGROUP  BY D.부서명;\n-- ㉢\nSELECT D.부서명,\n       (SELECT COUNT(*) FROM 사원 E\n        WHERE  E.부서번호 =\n               D.부서번호)\nFROM   부서 D;"
      }
    ]
  },
  {
    "id": 10129,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 30,
    "title": "아래 MERGE 문 수행 결과에 대한 설명으로 옳은 것은?",
    "options": [
      "MATCHED와 NOT MATCHED 절 중 하나만 사용할 수 있다.",
      "INSERT, UPDATE, DELETE를 하나의 문장으로 결합할 수 있다.",
      "MERGE 문은 반드시 트랜잭션 외부에서 실행되어야 한다.",
      "ON 조건에 상수 FALSE를 주면 오류가 발생한다."
    ],
    "correctIndex": 1,
    "explanation": "MERGE 문은 ON 조건의 매칭 여부에 따라 WHEN MATCHED(기존 행 UPDATE/DELETE)와 WHEN NOT MATCHED(신규 행 INSERT)를 한 문장에 결합할 수 있다. 따라서 INSERT·UPDATE·DELETE를 단일 문장으로 처리할 수 있다는 ②가 옳다. ① 두 절은 함께 사용 가능하고, ③ 트랜잭션 내부에서 정상 실행되며, ④ ON 조건이 항상 거짓이어도 오류 없이 NOT MATCHED 분기만 수행된다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "MERGE INTO TGT T\nUSING SRC S ON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.V = S.V\nWHEN NOT MATCHED THEN\n  INSERT (ID, V) VALUES (S.ID, S.V);"
      }
    ]
  },
  {
    "id": 10130,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 31,
    "title": "행이 있는 EMP 테이블과 DUAL 에 대한 SQL ㉠~㉣ 의 결과로 옳은 것은?",
    "options": [
      "0, 1, 공집합, 공집합",
      "공집합, 1, 공집합, NULL",
      "공집합, 1, 0, 공집합",
      "공집합, 1, 0, NULL"
    ],
    "correctIndex": 3,
    "explanation": "GROUP BY 없이 HAVING 을 쓰면 테이블 전체가 하나의 그룹이 되고, HAVING 조건이 거짓이면 그 그룹이 빠져 공집합이 된다. ㉠ 은 COUNT(*) 가 1 이라 > 4 가 거짓이어서 공집합, ㉡ 은 참이라 1 이다. WHERE 로 행이 모두 걸러져도 집계 그룹은 하나 남아 COUNT(*) 는 0, MAX(SAL) 은 NULL 이다. 그래서 ㉢ 은 0 = 0 이 참이라 0 이 나오고, ㉣ 도 NULL IS NULL 이 참이라 NULL 이 담긴 1행이다. 정답은 ④번이다. ① 은 HAVING 이 거짓이면 0 이 나온다고 본 것, ②·③ 은 행이 없으면 집계 그룹도 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM DUAL\nHAVING COUNT(*) > 4;\n-- ㉡\nSELECT COUNT(*) FROM DUAL\nHAVING COUNT(*) = 1;\n-- ㉢\nSELECT COUNT(*) FROM EMP\nWHERE  1 = 0\nHAVING COUNT(*) = 0;\n-- ㉣\nSELECT MAX(SAL) FROM EMP\nWHERE  1 = 0\nHAVING MAX(SAL) IS NULL;"
      }
    ]
  },
  {
    "id": 10131,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 32,
    "title": "아래 SQL ㉠~㉣ 중 결과가 같은 쌍은?",
    "options": [
      "㉠과 ㉡",
      "㉠과 ㉢",
      "㉡과 ㉣",
      "㉢과 ㉣"
    ],
    "correctIndex": 0,
    "explanation": "㉠ NVL(NULL, 'X')와 ㉡ COALESCE(NULL, 'X')는 NULL 대체 기능이 동일하므로 모두 'X'를 반환한다. ㉢ NULLIF('X', 'X')는 두 인자가 같으므로 NULL을 반환하고, ㉣ NVL('Y', 'X')는 첫 번째 인자가 NULL이 아니므로 'Y'를 반환한다. 따라서 결과가 같은 쌍은 ㉠과 ㉡뿐이다. ② ㉠('X')과 ㉢(NULL), ③ ㉡('X')과 ㉣('Y'), ④ ㉢(NULL)과 ㉣('Y') 은 값이 다르다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT NVL(NULL, 'X') FROM DUAL;\n-- ㉡\nSELECT COALESCE(NULL, 'X') FROM DUAL;\n-- ㉢\nSELECT NULLIF('X', 'X') FROM DUAL;\n-- ㉣\nSELECT NVL('Y', 'X') FROM DUAL;"
      }
    ]
  },
  {
    "id": 10132,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 33,
    "title": "아래 ROLLUP 결과에 대한 설명으로 옳은 것은?",
    "options": [
      "A A A A B B NULL",
      "A A B B NULL",
      "A A B B",
      "A B"
    ],
    "correctIndex": 1,
    "explanation": "HAVING GROUPING(ID) + GROUPING(TYPE) != 1 조건은 (ID, TYPE) 세부 집계 네 건과 전체 총계 한 건만 남긴다. 결과 ID 컬럼은 A, A, B, B, NULL 순으로 출력된다. ③ 은 총계 행(NULL)을 빠뜨린 결과, ④ 는 세부 행 대신 ID 소계만 남긴 결과, ① 은 7행이라 세부 4행 + 총계 1행 = 5행과 맞지 않는다. GROUPING(ID) + GROUPING(TYPE) 이 1 인 행이 ID 소계(A, B)라 그 두 행만 빠진다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "ID",
          "TYPE",
          "AMT"
        ],
        "rows": [
          [
            "A",
            "1",
            "10"
          ],
          [
            "A",
            "1",
            "15"
          ],
          [
            "A",
            "2",
            "20"
          ],
          [
            "A",
            "2",
            "30"
          ],
          [
            "B",
            "1",
            "25"
          ],
          [
            "B",
            "2",
            "10"
          ]
        ],
        "caption": "TBL 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT ID, TYPE, SUM(AMT)\nFROM   TBL\nGROUP BY ROLLUP(ID, TYPE)\nHAVING GROUPING(ID)\n     + GROUPING(TYPE) != 1;"
      }
    ]
  },
  {
    "id": 10133,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 34,
    "title": "아래 매출 테이블에 대한 SQL 결과에서 '미지정' 행과 '합계' 행의 SUM(금액) 으로 옳은 것은?",
    "options": [
      "미지정 행 없음, 합계 65",
      "미지정 5, 합계 65",
      "미지정 5, 합계 60",
      "미지정 65, 합계 65"
    ],
    "correctIndex": 1,
    "explanation": "GROUPING SETS((지역), ()) 는 지역별 그룹과 전체 합계 그룹을 함께 만든다. 지역이 NULL 인 행도 하나의 지역 그룹이 되는데, 이 행은 GROUPING(지역) 이 0 이라 NVL 에 의해 '미지정' 으로 보이고 합은 5 다. 전체 합계 행은 지역 칸이 집계로 생긴 NULL 이라 GROUPING(지역) 이 1 이 되어 '합계' 로 보이고 10 + 20 + 5 + 30 = 65 다. 정답은 ②번이다. GROUPING 함수는 데이터 자체의 NULL 과 소계·합계 행의 NULL 을 구분할 때 쓴다. ① 은 데이터의 NULL 그룹이 합계 행과 합쳐진다고 본 것, ③ 은 합계에서 NULL 지역의 금액을 뺀 것, ④ 는 '미지정' 을 합계로 착각한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "매출",
        "headers": [
          "지역",
          "금액"
        ],
        "rows": [
          [
            "서울",
            "10"
          ],
          [
            "서울",
            "20"
          ],
          [
            "NULL",
            "5"
          ],
          [
            "부산",
            "30"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT CASE WHEN GROUPING(지역) = 1\n            THEN '합계'\n            ELSE NVL(지역, '미지정')\n       END AS 구분,\n       SUM(금액)\nFROM   매출\nGROUP BY GROUPING SETS ((지역), ());"
      }
    ]
  },
  {
    "id": 10134,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 35,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "ABCXYZ, A, 1, EMPTY",
      "NULL, A, 1, (빈 문자열)",
      "ABCXYZ, NULL, NULL, EMPTY",
      "ABC NULL XYZ, A, 2, EMPTY"
    ],
    "correctIndex": 0,
    "explanation": "Oracle 의 || 와 CONCAT 은 NULL 을 빈 문자열처럼 이어 붙여 A 는 'ABCXYZ', B 는 'A' 다. 또 Oracle 은 빈 문자열 '' 을 NULL 로 다룬다. 그래서 C 는 'A' 에 아무것도 붙지 않아 길이 1 이고, D 는 '' 이 NULL 이므로 NVL 이 'EMPTY' 로 바꾼다. 정답은 ①번이다. ② 는 || 가 NULL 을 만나면 NULL 이 된다고 보고 '' 을 값으로 본 것, ③ 은 CONCAT 이 NULL 을 돌려준다고 본 것, ④ 는 NULL 을 글자 그대로 붙인다고 본 것이다. PostgreSQL 에서는 || 에 NULL 이 섞이면 NULL 이고 '' 은 NULL 이 아니라 결과가 다르다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT 'ABC' || NULL || 'XYZ' AS A,\n       CONCAT('A', '')          AS B,\n       LENGTH('A' || '')        AS C,\n       NVL('', 'EMPTY')         AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10135,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 36,
    "title": "아래 두 테이블에 MERGE 를 실행한 뒤 회원 테이블의 내용으로 옳은 것은? (Oracle 기준, 'ID 포인트' 형식)",
    "options": [
      "1 100, 2 250, 4 70",
      "1 100, 2 250, 3 0, 4 70, 5 0, 6 0",
      "1 100, 2 250, 4 70, 5 0, 6 0",
      "1 100, 2 250, 4 70, 6 0"
    ],
    "correctIndex": 2,
    "explanation": "ID 가 같은 2, 3 이 WHEN MATCHED 로 갱신된다. 2 는 200 + 50 = 250, 3 은 300 - 300 = 0 이다. Oracle 의 UPDATE … DELETE WHERE 는 이번 MERGE 로 갱신된 행에만, 갱신 후 값으로 조건을 검사한다. 3 은 0 이 되어 삭제된다. 적립에만 있는 4, 6 은 WHEN NOT MATCHED 로 들어간다. 6 은 포인트가 0 이지만 새로 넣은 행이라 DELETE WHERE 의 대상이 아니다. 회원에만 있는 1, 5 는 MERGE 대상이 아니라 그대로 남는다. 5 의 포인트가 원래 0 이어도 삭제되지 않는다. 결과는 1 100, 2 250, 4 70, 5 0, 6 0 이다. 정답은 ③번이다. ① 은 포인트가 0 인 행을 모두 지웠다. ② 는 DELETE WHERE 를 무시했다. ④ 는 갱신되지 않은 5 도 조건에 걸려 지워진다고 보았다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "ID",
          "포인트"
        ],
        "rows": [
          [
            "1",
            "100"
          ],
          [
            "2",
            "200"
          ],
          [
            "3",
            "300"
          ],
          [
            "5",
            "0"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "적립",
        "headers": [
          "ID",
          "점수"
        ],
        "rows": [
          [
            "2",
            "50"
          ],
          [
            "3",
            "-300"
          ],
          [
            "4",
            "70"
          ],
          [
            "6",
            "0"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "MERGE INTO 회원 T\nUSING 적립 S\nON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.포인트 =\n             T.포인트 + S.점수\n  DELETE WHERE T.포인트 = 0\nWHEN NOT MATCHED THEN\n  INSERT (ID, 포인트)\n  VALUES (S.ID, S.점수);"
      }
    ]
  },
  {
    "id": 10136,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 37,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 ㉠, ㉡ 칼럼의 값(표의 행 순서)으로 옳은 것은? (Oracle 기준)",
    "options": [
      "㉠ one, N, etc\n㉡ one, N, etc",
      "㉠ one, etc, etc\n㉡ one, etc, etc",
      "㉠ one, N, etc\n㉡ one, NULL, etc",
      "㉠ one, N, etc\n㉡ one, etc, etc"
    ],
    "correctIndex": 3,
    "explanation": "Oracle DECODE 는 NULL 과 NULL 을 같은 값으로 본다. ID 2 의 X 는 NULL 이라 'N', ID 1 은 'one', ID 3 의 2 는 어느 값과도 같지 않아 기본값 'etc' 다. ㉠ 은 one, N, etc 다. 단순형 CASE X WHEN NULL 은 X = NULL 로 비교하는데, 이 비교는 늘 UNKNOWN 이라 참이 되지 않는다. ID 2 는 ELSE 의 'etc' 다. ㉡ 은 one, etc, etc 다. 정답은 ④번이다. ① 은 CASE 도 DECODE 처럼 NULL 을 찾는다고 보았다. ② 는 DECODE 도 NULL 을 찾지 못한다고 보았다. ③ 은 ELSE 가 있는데도 NULL 이 나온다고 보았다. NULL 을 CASE 로 가려내려면 CASE WHEN X IS NULL THEN 'N' … 처럼 검색형으로 써야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "X"
        ],
        "rows": [
          [
            "1",
            "1"
          ],
          [
            "2",
            "NULL"
          ],
          [
            "3",
            "2"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID,\n  DECODE(X, NULL, 'N',\n            1,    'one',\n                  'etc') AS ㉠,\n  CASE X WHEN NULL THEN 'N'\n         WHEN 1    THEN 'one'\n         ELSE           'etc'\n  END AS ㉡\nFROM T\nORDER BY ID;"
      }
    ]
  },
  {
    "id": 10137,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 38,
    "title": "아래 SQL ㉠, ㉡, ㉢ 의 결과로 옳은 것은? (Oracle 기준, T 는 2행짜리 테이블)",
    "options": [
      "2, 10, 4",
      "1, 10, 4",
      "2, 10, 6",
      "2, 4, 6"
    ],
    "correctIndex": 2,
    "explanation": "PRIOR 없이 CONNECT BY LEVEL <= n 을 쓰면 행마다 조건을 만족하는 모든 행을 자식으로 붙여 나간다. DUAL 은 1행이라 LEVEL 1, 2, … 가 하나씩 생겨 ㉠ 은 2행이고, ㉡ 은 1 + 2 + 3 + 4 = 10 이다. ㉢ 처럼 행이 2개인 테이블에 쓰면 LEVEL 1 에서 2행, 그 2행이 각각 2행씩을 자식으로 붙여 LEVEL 2 에서 4행이 생겨 모두 6행이다. 정답은 ③번이다. ①·② 는 행이 여러 개여도 LEVEL 마다 한 번씩만 늘어난다고 본 것, ④ 는 SUM 대신 행 수를 센 것이다. 숫자 행을 만들 때는 1행짜리 DUAL 로 쓰는 이유다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM DUAL\nCONNECT BY LEVEL <= 2;\n-- ㉡\nSELECT SUM(LEVEL) FROM DUAL\nCONNECT BY LEVEL <= 4;\n-- ㉢\nSELECT COUNT(*) FROM T\nCONNECT BY LEVEL <= 2;"
      }
    ]
  },
  {
    "id": 10138,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 39,
    "title": "아래 연락처 테이블에 SQL 을 실행했을 때 ㉠, ㉡, ㉢, ㉣ 의 값을 차례로 나열한 것은?",
    "options": [
      "031-2, 031-2, 3, 1",
      "031-2, NULL, 3, 1",
      "031-2, NULL, 4, 1",
      "031-2, NULL, 3, 3"
    ],
    "correctIndex": 1,
    "explanation": "COALESCE 는 인자를 왼쪽부터 보며 처음으로 NULL 이 아닌 값을 돌려주고, 모두 NULL 이면 NULL 이다. 나 는 휴대폰·집이 NULL 이고 회사만 있어 ㉠ 은 '031-2' 다. ㉡ 은 회사를 인자로 넣지 않았으므로 휴대폰·집 모두 NULL 이라 NULL 이다. ㉢ 은 행마다 COALESCE 결과(010-1, 031-2, 02-3, NULL) 중 NULL 이 아닌 것만 세어 3 이다. 라 는 세 칼럼이 모두 NULL 이라 빠진다. ㉣ 의 NVL2(휴대폰, 1, NULL) 은 휴대폰이 있으면 1, 없으면 NULL 이라 가 한 명만 세어져 1 이다. 정답은 ②번이다. ① 은 ㉡ 에 없는 회사 칼럼까지 본 것이고, ③ 은 COUNT 가 NULL 결과도 센다고 본 것, ④ 는 NVL2 의 인자 순서를 반대로 읽어 휴대폰이 없는 3명을 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "연락처",
        "headers": [
          "이름",
          "휴대폰",
          "집",
          "회사"
        ],
        "rows": [
          [
            "가",
            "010-1",
            "NULL",
            "02-1"
          ],
          [
            "나",
            "NULL",
            "NULL",
            "031-2"
          ],
          [
            "다",
            "NULL",
            "02-3",
            "NULL"
          ],
          [
            "라",
            "NULL",
            "NULL",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COALESCE(휴대폰, 집, 회사)\nFROM   연락처\nWHERE  이름 = '나';\n-- ㉡\nSELECT COALESCE(휴대폰, 집)\nFROM   연락처\nWHERE  이름 = '나';"
      },
      {
        "type": "sql",
        "code": "-- ㉢, ㉣\nSELECT\n  COUNT(COALESCE(휴대폰, 집, 회사))\n    AS ㉢,\n  COUNT(NVL2(휴대폰, 1, NULL))\n    AS ㉣\nFROM 연락처;"
      }
    ]
  },
  {
    "id": 10139,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 40,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "3, 6, 5, 2",
      "3, 9, 6, 2",
      "3, 6, 6, 2",
      "3, 6, 6, 3"
    ],
    "correctIndex": 2,
    "explanation": "REGEXP_INSTR 은 패턴이 처음 나오는 위치를 돌려줘 '312' 는 3번째 글자에서 시작하므로 A 는 3 이다. 네 번째 인자는 몇 번째로 나온 것을 찾을지라, B 는 두 번째 '312' 의 시작 위치 6 이다. 다섯 번째 인자가 1 이면 시작 위치 대신 일치한 부분 바로 다음 위치를 돌려줘, 첫 '312'(3~5번째) 다음인 C 는 6 이다. REGEXP_COUNT 는 겹치지 않게 세어 3·6번째의 2번이다(9번째부터는 '3' 한 글자뿐). 정답은 ③번이다. ① 은 C 를 일치한 마지막 글자 위치로 본 것, ② 는 B 를 세 번째 위치로 본 것, ④ 는 끝의 '3' 까지 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  REGEXP_INSTR('123123123', '312')\n    AS A,\n  REGEXP_INSTR('123123123', '312',\n               1, 2)      AS B,\n  REGEXP_INSTR('123123123', '312',\n               1, 1, 1)   AS C,\n  REGEXP_COUNT('123123123', '312')\n    AS D\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 10140,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 41,
    "title": "아래 EMP 테이블에 대한 SQL 의 서브쿼리 유형은?",
    "options": [
      "단순 스칼라 서브쿼리",
      "인라인 뷰",
      "연관 서브쿼리",
      "독립 서브쿼리"
    ],
    "correctIndex": 2,
    "explanation": "서브쿼리 내부의 `WHERE DEPTNO = E.DEPTNO` 가 외부 쿼리 별칭 `E` 의 DEPTNO 를 참조하므로 연관(Correlated) 서브쿼리. 외부 행마다 서브쿼리가 다시 실행된다. ① 은 단일 값 반환 + 외부 참조 X, ② 는 FROM 절 인라인 뷰, ④ 는 외부 참조 없는 독립 실행.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "EMPNO",
          "DEPTNO",
          "SAL"
        ],
        "rows": [
          [
            "1",
            "10",
            "3000"
          ],
          [
            "2",
            "10",
            "5000"
          ],
          [
            "3",
            "20",
            "4000"
          ],
          [
            "4",
            "20",
            "4500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT E.EMPNO\nFROM   EMP E\nWHERE  E.SAL >\n       (SELECT AVG(SAL) FROM EMP\n         WHERE DEPTNO = E.DEPTNO);"
      }
    ]
  },
  {
    "id": 10141,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 42,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "It's, ', 1, It's",
      "It''s, '', 2, [It's]",
      "It's, ', 3, It's",
      "It's, '', 2, It's"
    ],
    "correctIndex": 0,
    "explanation": "문자열 안에 작은따옴표를 넣으려면 작은따옴표를 두 번 연달아 쓴다. 'It''s' 는 It's, '''' 는 바깥 따옴표 둘 사이에 '' 가 있어 작은따옴표 한 글자 ' 다. 그래서 LENGTH('''') 는 1 이다. Oracle 의 q'[ … ]' 표기는 대괄호 안의 내용을 그대로 문자열로 쓰는 방법이라, 안의 작은따옴표를 두 번 쓰지 않아도 되고 D 도 It's 다. 정답은 ①번이다. ② 는 두 번 쓴 따옴표가 그대로 남는다고 보고 대괄호까지 출력된다고 본 것, ③ 은 따옴표 4개를 모두 센 것, ④ 는 B 를 따옴표 두 개로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT 'It''s'       AS A,\n       ''''          AS B,\n       LENGTH('''') AS C,\n       q'[It's]'     AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10142,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 43,
    "title": "아래 T1(부모)·T2(자식) 테이블에 ㉠ → ㉣ 을 차례로 실행했을 때 성공한 문장 수와 마지막 T2 의 행 수로 옳은 것은? (Oracle 기준, T1.ID·T2.ID 는 기본키, T2.T1_ID 는 T1.ID 를 참조하는 외래키이며 삭제 옵션 없음)",
    "options": [
      "3문장 성공, T2 4행",
      "2문장 성공, T2 4행",
      "2문장 성공, T2 1행",
      "1문장 성공, T2 3행"
    ],
    "correctIndex": 1,
    "explanation": "㉠ 은 T2 의 (10, 1) 이 ID 1 을 참조하고 있고 삭제 옵션이 없으므로 오류가 난다. ㉡ TRUNCATE 는 행 하나하나를 지우는 DELETE 와 달리, 다른 테이블의 외래키가 참조하고 있는 테이블이면 실제 참조 행이 있든 없든 실행되지 않는다. ㉢ 의 CASCADE CONSTRAINTS 는 T1 을 지우면서 T1 을 참조하던 T2 의 외래키 제약조건만 함께 지운다. T2 의 행은 그대로 3행이다. ㉣ 은 외래키가 사라졌으므로 T1 에 없는 99 를 넣어도 성공한다. 성공은 ㉢·㉣ 두 문장, T2 는 4행이라 정답은 ②번이다. ① 은 TRUNCATE 가 외래키와 상관없이 된다고 본 값이다. ③ 은 CASCADE CONSTRAINTS 가 자식 행까지 지운다고 생각하면 나오는 값이다. ④ 는 부모가 없어진 뒤에도 외래키가 남아 ㉣ 이 거부된다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "ID",
          "NAME",
          "LOC"
        ],
        "rows": [
          [
            "1",
            "영업",
            "서울"
          ],
          [
            "2",
            "인사",
            "부산"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "ID",
          "T1_ID",
          "QTY"
        ],
        "rows": [
          [
            "10",
            "1",
            "5"
          ],
          [
            "20",
            "2",
            "3"
          ],
          [
            "30",
            "NULL",
            "7"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nDELETE FROM T1 WHERE ID = 1;\n-- ㉡\nTRUNCATE TABLE T1;\n-- ㉢\nDROP TABLE T1 CASCADE CONSTRAINTS;\n-- ㉣\nINSERT INTO T2 VALUES (40, 99, 1);"
      }
    ]
  },
  {
    "id": 10143,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 44,
    "title": "아래 사원 테이블에 대한 SQL 에서 개발 행의 합, 순위, 전체 값으로 옳은 것은?",
    "options": [
      "600, 2, 2200",
      "600, 3, 2200",
      "600, 3, 600",
      "GROUP BY 와 함께 써서 오류"
    ],
    "correctIndex": 1,
    "explanation": "윈도우 함수는 GROUP BY 가 끝난 결과에 적용되므로 함께 쓸 수 있다. 부서별 합은 영업 800, 개발 600, 인사 800 이다. RANK 는 합 800 인 영업·인사가 공동 1위이고 다음 순위를 건너뛰므로 개발은 3위다. SUM(SUM(급여)) OVER () 는 부서별 합을 다시 전체에 대해 더해 2200 이다. 정답은 ②번이다. ① 은 RANK 를 DENSE_RANK 처럼 계산한 것, ③ 은 OVER () 가 그 행 하나만 본다고 본 것, ④ 는 GROUP BY 와 윈도우 함수를 함께 쓸 수 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "부서",
          "급여"
        ],
        "rows": [
          [
            "영업",
            "300"
          ],
          [
            "영업",
            "500"
          ],
          [
            "개발",
            "400"
          ],
          [
            "개발",
            "200"
          ],
          [
            "인사",
            "800"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 부서,\n       SUM(급여) AS 합,\n       RANK() OVER (\n         ORDER BY SUM(급여) DESC\n       ) AS 순위,\n       SUM(SUM(급여)) OVER () AS 전체\nFROM   사원\nGROUP  BY 부서;"
      }
    ]
  },
  {
    "id": 10144,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 45,
    "title": "아래 SQL 의 결과로 옳은 것은? (A, B, C, D 순서)",
    "options": [
      "120, 123.4, 130, -100",
      "120, 123.5, 130, -200",
      "130, 123.4, 120, -100",
      "120, 123.4, 120, -200"
    ],
    "correctIndex": 0,
    "explanation": "두 번째 인자는 남길 자리를 뜻한다. 양수면 소수점 아래 그 자리까지, 음수면 정수부의 그 자리(-1 은 일의 자리, -2 는 십의 자리)까지 0 으로 만든다. A 는 일의 자리를 버려 120, B 는 소수 첫째 자리까지 남기고 버려 123.4 다. TRUNC 는 반올림하지 않으므로 123.5 가 되지 않는다. C 는 일의 자리 5 에서 반올림해 130 이다. D 는 십의 자리 아래를 버리는데, TRUNC 는 0 쪽으로 자르므로 음수도 -100 이 된다(-200 이 아님). 정답은 ①번이다. ② 는 B 를 반올림하고 D 를 FLOOR 처럼 내린 것이고, ③ 은 A 와 C 를 바꿔 본 것, ④ 는 ROUND 도 버린다고 보고 D 를 내린 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT TRUNC(123.456, -1)  AS A,\n       TRUNC(123.456, 1)   AS B,\n       ROUND(125, -1)      AS C,\n       TRUNC(-123.456, -2) AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10145,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 46,
    "title": "C 값이 0, NULL, 5 인 T 테이블에 대한 SQL ㉠~㉣ 의 결과(COUNT)로 옳은 것은? (Oracle 기준)",
    "options": [
      "1, 1, 1, 1",
      "2, 2, 1, 2",
      "2, 1, 1, 2",
      "2, 2, 2, 1"
    ],
    "correctIndex": 1,
    "explanation": "㉠ 은 NULL 을 0 으로 바꿔 비교하므로 원래 0 인 행과 NULL 행, 2행이다. ㉡ 의 NULLIF(C, 0) 은 C 가 0 이면 NULL 을 돌려주고, C 가 NULL 이면 그대로 NULL 이라 두 행이 IS NULL 에 걸려 2행이다. ㉢ 은 NULL 을 -1 로 바꿔 0 보다 큰 5 만 남아 1행이다. ㉣ 의 NVL2(C, C, 1) 은 C 가 NULL 이 아니면 C, NULL 이면 1 이라 값이 0, 1, 5 가 되고 0 보다 큰 것은 2행이다. 정답은 ②번이다. ① 은 NULL 행이 어디에도 걸리지 않는다고 본 것, ③ 은 NULLIF 가 NULL 행을 잡지 못한다고 본 것, ④ 는 ㉢ 과 ㉣ 을 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM T\nWHERE  NVL(C, 0) = 0;\n-- ㉡\nSELECT COUNT(*) FROM T\nWHERE  NULLIF(C, 0) IS NULL;\n-- ㉢\nSELECT COUNT(*) FROM T\nWHERE  COALESCE(C, -1) > 0;\n-- ㉣\nSELECT COUNT(*) FROM T\nWHERE  NVL2(C, C, 1) > 0;"
      }
    ]
  },
  {
    "id": 10146,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 47,
    "title": "아래 EMP 테이블에 대한 계층형 SQL 의 결과(출력 순서대로 ENAME(LEVEL))로 옳은 것은?",
    "options": [
      "SMITH(1), FORD(2), KING(4)",
      "SMITH(1), FORD(2)",
      "SMITH(1), FORD(2), KING(3)",
      "KING(1), FORD(3), SMITH(4)"
    ],
    "correctIndex": 0,
    "explanation": "PRIOR MGR = EMPNO 는 앞 행의 관리자 번호를 가진 사원을 다음 행으로 찾으므로 아래에서 위로 올라간다. SMITH(7369)에서 시작해 FORD(7902) → JONES(7566) → KING(7839) 순으로 LEVEL 1~4 가 매겨진다. WHERE 절은 계층 전개가 끝난 뒤 걸러내는 단계라, JONES 행만 결과에서 빠지고 그 위의 KING 까지 전개는 계속되며 LEVEL 도 그대로 4 다. 정답은 ①번이다. ② 는 WHERE 에 걸린 JONES 에서 전개가 멈춘다고 본 결과다. 전개를 멈추게 하려면 조건을 CONNECT BY 절에 넣어야 한다. ③ 은 JONES 가 빠지면 LEVEL 이 다시 매겨진다고 본 결과다. ④ 는 KING 부터 위에서 아래로 전개된다고 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "ENAME",
          "MGR"
        ],
        "rows": [
          [
            "7839",
            "KING",
            "(NULL)"
          ],
          [
            "7566",
            "JONES",
            "7839"
          ],
          [
            "7902",
            "FORD",
            "7566"
          ],
          [
            "7369",
            "SMITH",
            "7902"
          ],
          [
            "7698",
            "BLAKE",
            "7839"
          ],
          [
            "7499",
            "ALLEN",
            "7698"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ENAME, LEVEL\nFROM   EMP\nWHERE  ENAME <> 'JONES'\nSTART WITH EMPNO = 7369\nCONNECT BY PRIOR MGR = EMPNO;"
      }
    ]
  },
  {
    "id": 10147,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 48,
    "title": "아래 SQL의 결과 행 수로 옳은 것은?",
    "options": [
      "5",
      "9",
      "11",
      "12"
    ],
    "correctIndex": 3,
    "explanation": "CUBE(A, B) 는 (A, B), (A), (B), () 네 가지 묶음을 모두 만든다. (A, B): X-1, X-2, Y-1, Y-NULL, Z-NULL 5행(원래 값이 NULL 인 B 도 하나의 그룹이다). (A): X, Y, Z 3행. (B): 1, 2, NULL 3행. (): 총계 1행. 합계 5 + 3 + 3 + 1 = 12 행이다(④). ① 5 는 GROUP BY A, B 만의 결과, ② 9 는 ROLLUP(A, B) 로 본 값(5 + 3 + 1), ③ 11 은 B 가 NULL 인 그룹을 (B) 소계에서 빼고 센 값이다. 원래 데이터의 NULL 그룹과 소계 행의 NULL 은 GROUPING 함수로 구분한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "A",
          "B"
        ],
        "rows": [
          [
            "X",
            "1"
          ],
          [
            "X",
            "2"
          ],
          [
            "Y",
            "1"
          ],
          [
            "Y",
            "NULL"
          ],
          [
            "Z",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A, B, COUNT(*)\nFROM   T\nGROUP BY CUBE(A, B);"
      }
    ]
  },
  {
    "id": 10148,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 49,
    "title": "아래 판매 테이블에 대한 PIVOT SQL 의 결과로 옳은 것은? (Oracle)",
    "options": [
      "2025: Q1 15, Q2 20 / 2026: Q1 30, Q2 0",
      "2025: Q1 10, Q2 20 / 2026: Q1 30, Q2 NULL",
      "2025: Q1 15, Q2 20 / 2026: Q1 30, Q2 NULL",
      "2025: Q1 15, Q2 20, Q3 NULL / 2026: Q1 30, Q2 NULL, Q3 40"
    ],
    "correctIndex": 2,
    "explanation": "PIVOT 은 FOR 뒤 칼럼(분기)의 값 중 IN 목록에 적은 'Q1', 'Q2' 만 열로 만들고, 나머지 칼럼(년도)으로 행을 묶어 집계 함수를 적용한다. 2025년 Q1 은 10 + 5 = 15, Q2 는 20 이다. 2026년 Q1 은 30 이고 Q2 에 해당하는 행이 없어 SUM 결과가 NULL 이다. 2026년 Q3 의 40 은 IN 목록에 없어 어떤 열에도 들어가지 않는다. 정답은 ③번이다. ① 은 값이 없는 칸을 0 으로 본 것, ② 는 SUM 없이 첫 행 값만 가져온 것, ④ 는 IN 목록에 없는 값도 열이 생긴다고 본 것이다. PIVOT 에는 SUM 같은 집계 함수가 반드시 들어가야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "판매",
        "headers": [
          "년도",
          "분기",
          "금액"
        ],
        "rows": [
          [
            "2025",
            "Q1",
            "10"
          ],
          [
            "2025",
            "Q1",
            "5"
          ],
          [
            "2025",
            "Q2",
            "20"
          ],
          [
            "2026",
            "Q1",
            "30"
          ],
          [
            "2026",
            "Q3",
            "40"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM  (SELECT 년도, 분기, 금액\n         FROM 판매)\nPIVOT (SUM(금액)\n       FOR 분기 IN ('Q1' AS Q1,\n                   'Q2' AS Q2))\nORDER BY 년도;"
      }
    ]
  },
  {
    "id": 10149,
    "examSetId": "round-58",
    "examLabel": "제58회 (2025년 8월)",
    "round": 58,
    "subject": "2과목",
    "number": 50,
    "title": "아래 EMP 테이블에 대한 SQL 의 실행 결과로 옳은 것은?",
    "options": [
      "DEPTNO=10 의 전체 사원",
      "DEPTNO=10 의 최대 급여보다 높은 급여를 받는 사원",
      "DEPTNO=10 의 평균 급여보다 높은 급여를 받는 사원",
      "전체 사원"
    ],
    "correctIndex": 1,
    "explanation": "`SAL > ALL (집합)` 은 집합의 모든 원소보다 커야 한다는 의미 = 집합의 최대값보다 큰 값. 본 SQL 은 DEPTNO=10 사원들의 SAL 모두 보다 큰 사원 = DEPTNO=10 의 최대 급여(5000) 초과인 사원만 선택. 본 데이터에서는 6000 인 BLAKE 한 명이 결과. ① 은 IN 과 헷갈린 결과, ③ 은 평균과 비교한다고 본 결과(ALL 은 최댓값 기준), ④ 는 조건을 무시한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "EMPNO",
          "ENAME",
          "DEPTNO",
          "SAL"
        ],
        "rows": [
          [
            "7839",
            "KING",
            "10",
            "5000"
          ],
          [
            "7782",
            "CLARK",
            "10",
            "2450"
          ],
          [
            "7698",
            "BLAKE",
            "20",
            "6000"
          ],
          [
            "7566",
            "JONES",
            "20",
            "2975"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   EMP\nWHERE  SAL > ALL (SELECT SAL FROM EMP\n                   WHERE DEPTNO = 10);"
      }
    ]
  }
];
