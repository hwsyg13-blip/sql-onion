// Auto-generated from PDF + blog + scripts/authored/round-57.json
// 제57회 — 2025년 5월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_57: QuizQuestion[] = [
  {
    "id": 10150,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 1,
    "title": "아래 세 가지 산출물을 3층 스키마 구조에 맞게 짝지은 것은?",
    "options": [
      "㉠ 외부 ㉡ 개념 ㉢ 내부",
      "㉠ 개념 ㉡ 외부 ㉢ 내부",
      "㉠ 외부 ㉡ 내부 ㉢ 개념",
      "㉠ 내부 ㉡ 개념 ㉢ 외부"
    ],
    "correctIndex": 0,
    "explanation": "외부 스키마는 사용자나 응용 프로그램이 보는 관점이라 VIEW 가 해당하고, 개념 스키마는 조직 전체가 공유하는 단 하나의 통합 설계도라 전사 ERD 가 해당한다. 내부 스키마는 실제 저장 구조를 다루므로 테이블스페이스·인덱스·파티션 설계가 여기에 속한다. ② 는 ㉠·㉡ 을, ③ 은 ㉡·㉢ 을, ④ 는 ㉠·㉢ 을 서로 바꾼 짝이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 사용자별로 필요한 컬럼만 보여주기 위해 만든 VIEW\n㉡ 전사가 공유하는 통합 ERD\n㉢ 테이블스페이스·인덱스·파티션 설계서"
      }
    ]
  },
  {
    "id": 10151,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 2,
    "title": "은행 업무의 엔터티를 발생 시점에 따라 바르게 분류한 것은?",
    "options": [
      "고객-중심, 계좌-기본, 입출금내역-행위",
      "고객-기본, 계좌-행위, 입출금내역-중심",
      "고객-기본, 계좌-중심, 입출금내역-행위",
      "고객-기본, 계좌-중심, 입출금내역-사건"
    ],
    "correctIndex": 2,
    "explanation": "발생 시점에 따른 분류는 기본·중심·행위 엔터티다. 고객은 다른 엔터티 없이 먼저 존재하는 기본 엔터티, 계좌는 고객으로부터 생겨 업무의 중심이 되는 중심 엔터티, 입출금내역은 계좌에서 일어나는 행위가 쌓이는 행위 엔터티다. 정답은 ③번이다. ① 은 고객과 계좌를 바꿨고, ② 는 계좌와 입출금내역을 바꿨다. ④ 의 사건 엔터티는 유무형(유형·개념·사건)에 따른 분류라 발생 시점 분류에 섞어 쓸 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "고객: 은행과 거래하는 사람\n계좌: 고객이 개설한 예금 계좌\n입출금내역: 계좌에 돈이 들고 날 때마다 쌓이는 기록"
      }
    ]
  },
  {
    "id": 10152,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 3,
    "title": "기본키가 (학번, 과목코드)인 아래 수강신청 테이블에 대한 설명으로 옳은 것은?",
    "options": [
      "모든 값이 원자값이고 기본키가 있으므로 이미 3정규형이다.",
      "교수 → 연구실 은 기본키 일부에만 종속된 부분 함수 종속이다.",
      "이름이 기본키의 일부인 학번에만 종속되므로 2정규형을 만족하지 않는다.",
      "2정규형으로 분해하면 연구실의 이행 함수 종속도 함께 없어진다."
    ],
    "correctIndex": 2,
    "explanation": "표를 보면 이름은 학번만으로 정해지고(2101 → 민수), 과목명과 교수는 과목코드만으로 정해진다(C2 → OS, 이교수). 연구실은 교수에 따라 정해진다(김교수 → 301). 이름은 기본키 (학번, 과목코드) 가운데 학번에만 종속하는 부분 함수 종속이다. 부분 종속이 있으면 제2정규형을 만족하지 않는다. 정답은 ③번이다. ① 원자값과 기본키는 제1정규형의 조건일 뿐이고, 부분·이행 종속이 남아 있어 3정규형이 아니다. ② 교수 → 연구실 은 기본키가 아닌 칼럼 사이의 종속(과목코드 → 교수 → 연구실)이라 이행 함수 종속이다. ④ 2정규화로 과목(과목코드, 과목명, 교수, 연구실)을 떼어 내도 그 안에 교수 → 연구실 이 남는다. 이행 종속은 3정규화에서 없앤다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "수강신청",
        "headers": [
          "학번",
          "과목코드",
          "이름",
          "과목명",
          "교수",
          "연구실"
        ],
        "rows": [
          [
            "2101",
            "C1",
            "민수",
            "DB",
            "김교수",
            "301"
          ],
          [
            "2101",
            "C2",
            "민수",
            "OS",
            "이교수",
            "402"
          ],
          [
            "2102",
            "C1",
            "영희",
            "DB",
            "김교수",
            "301"
          ],
          [
            "2103",
            "C3",
            "철수",
            "NW",
            "김교수",
            "301"
          ],
          [
            "2103",
            "C2",
            "철수",
            "OS",
            "이교수",
            "402"
          ]
        ]
      }
    ]
  },
  {
    "id": 10153,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 4,
    "title": "아래 ㉠~㉣ 중 파생 속성(또는 계산해 저장해 두는 값)을 두기에 알맞은 경우만 모두 고른 것은?",
    "options": [
      "㉠",
      "㉠, ㉡",
      "㉠, ㉡, ㉢",
      "㉠, ㉢"
    ],
    "correctIndex": 3,
    "explanation": "계산한 값을 저장해 두는 것은 계산 비용이 크고 자주 조회되거나, 나중에 다시 계산할 수 없는 값을 남겨야 할 때 알맞다. ㉠ 은 조회마다 수백만 건을 더하면 느리고, 거래가 생길 때만 잔액을 고치면 되므로 알맞다. ㉢ 은 단가가 바뀐 뒤에는 다시 계산해도 주문 당시 금액이 나오지 않으므로 주문할 때 금액을 저장해 둬야 한다. ㉡ 의 나이는 해마다 저절로 바뀌어 저장한 값이 곧 틀려지고, ㉣ 은 매번 계산해도 빨라 중복을 둘 이유가 없다. 정답은 ④번이다. ① 은 주문 당시 금액처럼 다시 계산할 수 없는 값을 놓쳤다. ② 와 ③ 은 시간이 지나면 저절로 틀려지는 나이를 저장 대상으로 보았다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 수백만 건의 거래를 모두 더해야 나오는 계좌 잔액을 조회 화면마다 보여 줘야 한다.\n㉡ 회원의 나이를 생년월일에서 계산해 칼럼으로 저장해 둔다.\n㉢ 상품 단가가 나중에 바뀌어도 주문 당시 금액(수량 × 그때 단가)을 그대로 보여 줘야 한다.\n㉣ 상품이 20개뿐인 가게에서 재고 합계를 칼럼으로 저장해 둔다."
      }
    ]
  },
  {
    "id": 10154,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 5,
    "title": "아래 두 테이블에 ㉠~㉢ 을 실행한 결과로 옳은 것은?",
    "options": [
      "오류, 성공, 두 번 모두 성공",
      "성공, 성공, 두 번 모두 성공",
      "오류, 오류, 두 번 모두 성공",
      "오류, 성공, 두 번째는 오류"
    ],
    "correctIndex": 0,
    "explanation": "기본키(주식별자)는 값이 반드시 있어야 하므로, 여러 칼럼으로 된 기본키라도 각 칼럼에 NULL 을 넣을 수 없다. 그래서 ㉠ 은 B 가 NULL 이라 오류다. UNIQUE 는 값이 있는 것끼리만 중복을 막고 NULL 은 허용한다. ㉡ 은 성공하고, 모든 칼럼이 NULL 인 행은 서로 같다고 보지 않아 ㉢ 은 두 번 모두 성공한다. 정답은 ①번이다. ② 는 기본키에도 NULL 이 들어간다고 본 것, ③ 은 UNIQUE 도 NULL 을 막는다고 본 것, ④ 는 NULL 끼리 중복으로 본 것이다. 기본키 = UNIQUE + NOT NULL 이라고 기억하면 된다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T1 (\n  A CHAR(2), B CHAR(2),\n  PRIMARY KEY (A, B)\n);\nCREATE TABLE T2 (\n  A CHAR(2), B CHAR(2),\n  UNIQUE (A, B)\n);\n-- ㉠\nINSERT INTO T1 VALUES ('O1', NULL);\n-- ㉡\nINSERT INTO T2 VALUES ('O1', NULL);\n-- ㉢ (두 번 실행)\nINSERT INTO T2 VALUES (NULL, NULL);"
      }
    ]
  },
  {
    "id": 10155,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 6,
    "title": "아래 ERD 해석에 대한 설명 중 옳지 않은 것은?",
    "options": [
      "계약은 고객과 납부자 사이의 이벤트성 엔터티이다.",
      "계약은 고객과 납부 사이의 관계 테이블이다.",
      "한 명의 고객이 여러 개의 계약을 가입할 경우 납부자로부터 식별자를 상속받아야 한다.",
      "고객이 계약하고 납부하면 고객 테이블과 납부자 테이블을 합칠 수 있다."
    ],
    "correctIndex": 3,
    "explanation": "ERD 에서 계약은 고객과 납부자 양쪽과 1:N 으로 연결되어, 두 엔터티 사이에서 발생하는 이벤트성(행위) 엔터티이자 둘을 잇는 관계 엔터티로 볼 수 있다(①②). 고객과 납부자는 서로 다른 역할의 독립된 엔터티이고, 고객과 납부자가 다른 사람일 수 있으므로 계약이 발생했다고 두 테이블을 합칠 수는 없다. 따라서 ④ 가 옳지 않다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·계약·납부자",
        "mermaid": "erDiagram\n    고객 ||--o{ 계약 : \"체결\"\n    납부자 ||--o{ 계약 : \"납부\""
      }
    ]
  },
  {
    "id": 10156,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 7,
    "title": "아래 반정규화 사례 ㉠~㉣ 중 '테이블 추가' 기법에 해당하지 않는 것만 모두 고른 것은?",
    "options": [
      "㉢",
      "㉣",
      "㉠, ㉢",
      "㉢, ㉣"
    ],
    "correctIndex": 3,
    "explanation": "테이블 반정규화는 병합, 분할, 추가로 나뉘고, 추가에는 중복·통계·이력·부분·진행 테이블 추가가 있다. ㉠ 은 미리 집계해 둔 통계 테이블 추가, ㉡ 은 같은 데이터를 한 벌 더 두는 중복 테이블 추가다. ㉢ 은 있던 테이블을 칼럼 단위로 나눈 수직 분할이라 '분할' 이고, ㉣ 은 테이블이 아니라 칼럼을 중복시킨 칼럼 반정규화다. 정답은 ④번이다. ①·② 는 둘 중 하나만 본 것, ③ 은 미리 계산한 합계 테이블을 추가가 아니라고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 매일 밤 지점별 월 매출 합계를 계산해 따로 저장하고, 보고서는 그것만 읽는다.\n㉡ 원격 서버의 상품 테이블을 매번 원격 조인하지 않도록 같은 테이블을 로컬에 하나 더 둔다.\n㉢ 칼럼이 100개인 회원 테이블에서 자주 읽는 5개 칼럼만 떼어 별도 테이블로 나눈다.\n㉣ 주문 테이블에 고객명 칼럼을 복사해 둔다."
      }
    ]
  },
  {
    "id": 10157,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 8,
    "title": "아래 ERD 에서 주문상세의 식별자에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "주문상세의 주식별자(주문번호 + 상세순번)는 복합식별자다.",
      "상품번호는 주식별자에 들어가지 않으므로 내부식별자다.",
      "주문번호는 주문 엔터티에서 받아 온 외부식별자다.",
      "주문번호는 식별자 관계로 받아 와 주문상세의 주식별자 일부가 되었다."
    ],
    "correctIndex": 1,
    "explanation": "내부식별자는 엔터티 안에서 스스로 만든 식별자이고, 외부식별자는 다른 엔터티와의 관계로 받아 온 식별자(외래키)다. 이 구분은 주식별자에 들어가는지와는 상관이 없다. 상품번호는 상품과의 관계로 받아 온 외래키라 주식별자에 들어가지 않아도 외부식별자다. 그래서 ② 가 옳지 않다. 정답은 ②번이다. 주식별자가 두 속성으로 되어 있으니 복합식별자이고(①), 주문번호는 주문에서 받은 외부식별자이며(③), 실선(식별자 관계)이라 주식별자의 일부가 되었다(④).",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "주문·주문상세·상품 ERD",
        "mermaid": "erDiagram\n    주문 ||--|{ 주문상세 : \"포함\"\n    상품 ||..o{ 주문상세 : \"담김\"\n    주문 {\n        string 주문번호 PK\n    }\n    주문상세 {\n        string 주문번호 PK, FK\n        int 상세순번 PK\n        string 상품번호 FK\n    }\n    상품 {\n        string 상품번호 PK\n    }"
      }
    ]
  },
  {
    "id": 10158,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 9,
    "title": "아래 ERD 에 대한 해석으로 옳지 않은 것은?",
    "options": [
      "한 학생이 같은 과목을 다른 학기에 다시 들은 기록을 따로 남길 수 있다.",
      "담당 교수가 아직 정해지지 않은 과목도 등록할 수 있다.",
      "수강 신청이 한 건도 없는 과목도 존재할 수 있다.",
      "모든 교수는 한 과목 이상을 반드시 담당해야 한다."
    ],
    "correctIndex": 3,
    "explanation": "교수와 과목 사이 선은 과목 쪽이 o{(0개 이상), 교수 쪽이 |o(0 또는 1)다. 한 교수가 담당하는 과목은 0개일 수도 있으므로 '반드시 한 과목 이상' 이라는 ④ 가 틀렸다. 정답은 ④번이다. ① 수강의 PK 가 (학번, 과목코드, 학기) 라 학기가 다르면 같은 학생·과목 조합도 다른 행이 된다. ② 교수 쪽이 |o 이고 과목의 교수번호가 NULL 허용이라, 담당 교수 없이 과목을 넣을 수 있다. ③ 과목과 수강 사이 선은 수강 쪽이 o{ 라 수강이 0건인 과목도 있을 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "학생·수강·과목·교수 ERD",
        "mermaid": "erDiagram\n    학생 ||--o{ 수강 : \"신청\"\n    과목 ||--o{ 수강 : \"개설\"\n    교수 |o--o{ 과목 : \"담당\"\n    학생 {\n        string 학번 PK\n    }\n    과목 {\n        string 과목코드 PK\n        string 교수번호 FK \"NULL 허용\"\n    }\n    수강 {\n        string 학번 PK, FK\n        string 과목코드 PK, FK\n        string 학기 PK\n        number 성적\n    }\n    교수 {\n        string 교수번호 PK\n    }"
      }
    ]
  },
  {
    "id": 10159,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "1과목",
    "number": 10,
    "title": "아래 ERD 에 대한 해석으로 옳지 않은 것은?",
    "options": [
      "주문항목이 하나도 없는 주문도 정상적인 데이터로 저장될 수 있다.",
      "한 번도 주문되지 않은 상품도 등록될 수 있다.",
      "주문 한 건은 반드시 한 명의 고객에게 속한다.",
      "주문항목의 PK 가 (주문번호, 상품번호) 이므로 같은 주문에 같은 상품이 두 행으로 들어갈 수 없다."
    ],
    "correctIndex": 0,
    "explanation": "주문과 주문항목 사이 선은 주문항목 쪽이 |{(1개 이상)다. 주문 한 건에는 주문항목이 최소 하나 있어야 하므로 ① 이 틀렸다. 정답은 ①번이다. ② 상품과 주문항목 사이는 주문항목 쪽이 o{(0개 이상)라 주문되지 않은 상품도 있을 수 있다. ③ 고객 쪽이 ||(정확히 하나)이고 주문의 고객번호가 NOT NULL 이라 주문은 반드시 한 고객에게 속한다. ④ 주문항목의 PK 가 (주문번호, 상품번호) 라 같은 조합은 한 번만 들어간다. 같은 상품을 더 사면 수량을 늘린다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문항목·상품 ERD",
        "mermaid": "erDiagram\n    고객 ||--o{ 주문 : \"한다\"\n    주문 ||--|{ 주문항목 : \"포함\"\n    상품 ||--o{ 주문항목 : \"대상\"\n    고객 {\n        string 고객번호 PK\n    }\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK \"NOT NULL\"\n    }\n    주문항목 {\n        string 주문번호 PK, FK\n        string 상품번호 PK, FK\n        number 수량\n    }\n    상품 {\n        string 상품번호 PK\n    }"
      }
    ]
  },
  {
    "id": 10160,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 11,
    "title": "아래 TAB1 테이블에서 ㉠~㉢ 의 결과 행 수를 차례로 나열한 것은? (Oracle 12c 이상)",
    "options": [
      "2, 4, 2",
      "2, 2, 2",
      "2, 4, 5",
      "4, 4, 2"
    ],
    "correctIndex": 0,
    "explanation": "점수 내림차순은 90, 85, 85, 80, 80, 80, 70, 60 이다. ㉠ 은 앞의 두 행(90, 85)을 건너뛰고 다음 두 행(85, 80)만 가져오므로 2행이다. ㉡ 의 WITH TIES 는 마지막으로 가져온 행(80)과 정렬 값이 같은 행을 모두 더 붙인다. 85, 80 다음에 80 두 행이 더 붙어 4행이다. ㉢ 은 여섯 행을 건너뛰면 70, 60 두 행만 남아, FETCH 가 5행을 요청해도 2행만 나온다. 정답은 ①번이다. ② 는 WITH TIES 를 ONLY 와 같게 본 값이다. ③ 은 FETCH NEXT 5 ROWS 가 항상 5행을 채운다고 생각하면 나오는 값이다. ④ 는 ONLY 도 동점 행을 함께 가져온다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1",
        "headers": [
          "NO",
          "SCORE"
        ],
        "rows": [
          [
            "1",
            "90"
          ],
          [
            "2",
            "85"
          ],
          [
            "3",
            "85"
          ],
          [
            "4",
            "80"
          ],
          [
            "5",
            "80"
          ],
          [
            "6",
            "80"
          ],
          [
            "7",
            "70"
          ],
          [
            "8",
            "60"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT NO FROM TAB1\nORDER BY SCORE DESC\nOFFSET 2 ROWS\nFETCH NEXT 2 ROWS ONLY;\n-- ㉡\nSELECT NO FROM TAB1\nORDER BY SCORE DESC\nOFFSET 2 ROWS\nFETCH NEXT 2 ROWS WITH TIES;\n-- ㉢\nSELECT NO FROM TAB1\nORDER BY SCORE DESC\nOFFSET 6 ROWS\nFETCH NEXT 5 ROWS ONLY;"
      }
    ]
  },
  {
    "id": 10161,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 12,
    "title": "Oracle 에서 아래 SQL ㉠~㉤ 의 결과가 NULL 인 것만 모두 고른 것은?",
    "options": [
      "㉡, ㉣",
      "㉠, ㉡, ㉣",
      "㉡, ㉣, ㉤",
      "㉣"
    ],
    "correctIndex": 2,
    "explanation": "Oracle 의 SUBSTR(문자, 시작, 길이) 규칙은 다섯 가지다. 시작이 0 이면 1 로 보고, 음수면 뒤에서부터 센다. 시작이 글자 수보다 크거나 길이가 1 보다 작으면 결과가 없고, Oracle 은 빈 문자열을 NULL 로 다룬다. ㉠ 은 1번째부터 3글자 'abc', ㉢ 은 뒤에서 3번째(f)부터 2글자 'fg' 다. ㉡ 은 8글자인데 9번째부터라 NULL, ㉣ 은 길이가 음수, ㉤ 은 길이가 0 이라 둘 다 NULL 이다. 정답은 ③번이다. ① 과 ④ 는 길이 0 도 빈 결과(NULL)라는 점을 놓쳤다. ② 는 시작 0 을 잘못된 위치로 보아 NULL 이라고 착각한 결과다. PostgreSQL 의 SUBSTR 은 시작 0·음수를 다르게 처리하므로, Oracle 규칙을 그대로 옮긴 함수를 만들어 실행해 'abc', NULL, 'fg', NULL, NULL 을 확인했다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT SUBSTR('abcdefgh', 0, 3)\nFROM   DUAL;\n-- ㉡\nSELECT SUBSTR('abcdefgh', 9) FROM DUAL;\n-- ㉢\nSELECT SUBSTR('abcdefgh', -3, 2)\nFROM   DUAL;\n-- ㉣\nSELECT SUBSTR('abcdefgh', 8, -2)\nFROM   DUAL;\n-- ㉤\nSELECT SUBSTR('abcdefgh', 3, 0)\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10162,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 13,
    "title": "T 테이블에 ID 1, 값 100 인 행이 있다. 두 세션이 아래 순서로 실행할 때 ㉠ 시점의 세션2 상태와 ㉡ 의 결과로 옳은 것은? (Oracle 기본 설정)",
    "options": [
      "㉠ 바로 실행됨 / ㉡ 110",
      "㉠ 오류 / ㉡ 110",
      "㉠ 세션1 이 끝날 때까지 기다림 / ㉡ 220",
      "㉠ 세션1 이 끝날 때까지 기다림 / ㉡ 200"
    ],
    "correctIndex": 2,
    "explanation": "세션1 이 UPDATE 한 행에는 COMMIT 이나 ROLLBACK 전까지 잠금이 걸린다. 그래서 같은 행을 고치려는 세션2 의 ㉠ 은 오류가 아니라 세션1 이 끝날 때까지 기다린다. 세션1 이 COMMIT 하면 값이 110 으로 확정되고, 기다리던 세션2 는 확정된 110 을 다시 읽어 두 배인 220 으로 바꾼다. 세션2 도 COMMIT 하므로 ㉡ 은 220 이다. 정답은 ③번이다. ①·② 는 잠금을 놓친 것, ④ 는 세션2 가 처음 본 100 으로 계산한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- 세션1\nUPDATE T SET 값 = 값 + 10\nWHERE  ID = 1;\n-- 세션2\nUPDATE T SET 값 = 값 * 2\nWHERE  ID = 1;           -- ㉠\n-- 세션1\nCOMMIT;\n-- 세션2\nCOMMIT;\nSELECT 값 FROM T\nWHERE  ID = 1;           -- ㉡"
      }
    ]
  },
  {
    "id": 10163,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 14,
    "title": "C 값이 10, NULL, 30, NULL 인 4행짜리 T 테이블에 아래 SQL 을 실행한 결과로 옳은 것은?",
    "options": [
      "40, 4, 4, 10, 10",
      "40, 4, 2, 20, 10",
      "NULL, 4, 2, 20, 10",
      "40, 2, 2, 20, 20"
    ],
    "correctIndex": 1,
    "explanation": "집계 함수는 NULL 을 빼고 계산한다. SUM(C) 는 10 + 30 = 40 이고, NULL 이 섞여 있어도 결과가 NULL 이 되지 않는다. COUNT(*) 는 행 자체를 세어 4, COUNT(C) 는 값이 있는 행만 세어 2 다. AVG(C) 는 40 / 2 = 20 이고, NVL 로 NULL 을 0 으로 바꾸면 네 행 모두 계산에 들어가 40 / 4 = 10 이다. 정답은 ②번이다. ① 은 COUNT(C) 도 NULL 을 센다고 본 것, ③ 은 NULL 이 섞이면 SUM 이 NULL 이 된다고 본 것, ④ 는 COUNT(*) 도 NULL 행을 뺀다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SUM(C), COUNT(*), COUNT(C),\n       AVG(C), AVG(NVL(C, 0))\nFROM   T;"
      }
    ]
  },
  {
    "id": 10164,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 15,
    "title": "빈 테이블 T 에 INSERT 한 뒤, 아래 ㉠~㉣ 중 하나를 실행하고 ROLLBACK 했다. INSERT 한 행이 그대로 남는 경우만 모두 고른 것은? (Oracle 기준, ㉠~㉣ 은 모두 성공한다고 가정)",
    "options": [
      "㉡",
      "㉡, ㉢",
      "㉠, ㉡, ㉢",
      "㉣"
    ],
    "correctIndex": 1,
    "explanation": "Oracle 에서 DDL 과 DCL 은 실행 전후로 자동 COMMIT 된다. COMMENT ON 은 DDL, GRANT 는 DCL 이라 ㉡·㉢ 을 실행하는 순간 앞의 INSERT 도 확정되어 ROLLBACK 해도 남는다. MERGE(㉠)는 DML 이라 INSERT 와 같은 트랜잭션에 묶여 함께 취소되고, SAVEPOINT(㉣)는 되돌릴 지점만 표시하는 TCL 이라 ROLLBACK 하면 INSERT 까지 사라진다. 정답은 ②번이다. ① 은 GRANT 는 자동 COMMIT 이 아니라고 본 것, ③ 은 MERGE 를 DDL 로 본 것, ④ 는 SAVEPOINT 가 그때까지의 작업을 저장한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "INSERT INTO T VALUES (1);\n\n-- ㉠\nMERGE INTO T2 USING T\n  ON (T2.C = T.C)\n  WHEN NOT MATCHED THEN\n    INSERT VALUES (T.C);\n-- ㉡\nCOMMENT ON TABLE T IS '주문';\n-- ㉢\nGRANT SELECT ON T TO U;\n-- ㉣\nSAVEPOINT S1;\n\nROLLBACK;"
      }
    ]
  },
  {
    "id": 10165,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 16,
    "title": "A 의 값이 1, 1, 2, NULL 이고 B 의 값이 1, 1, NULL 일 때, 아래 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은?",
    "options": [
      "2, 2, 2, 2",
      "1, 2, 4, 2",
      "2, 2, 4, 2",
      "2, 1, 4, 1"
    ],
    "correctIndex": 2,
    "explanation": "㉠ INTERSECT 는 교집합이면서 중복을 없애고, 집합 연산에서는 NULL 끼리도 같은 값으로 봐 1, NULL 의 2행이다. ㉡ IN 과 ㉣ EXISTS 는 A 의 행을 남길지만 정하므로 A 의 1 두 행이 그대로 남아 2행이고, NULL 은 = 비교가 UNKNOWN 이라 빠진다. ㉢ 조인은 A 의 1 두 행이 B 의 1 두 행과 각각 짝이 되어 2 × 2 = 4행이다. 정답은 ③번이다. ① 은 조인이 행을 늘린다는 점을 놓친 것, ② 는 INTERSECT 가 NULL 을 뺀다고 본 것, ④ 는 IN·EXISTS 도 중복을 없앤다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT V FROM A\nINTERSECT\nSELECT V FROM B;\n-- ㉡\nSELECT V FROM A\nWHERE  V IN (SELECT V FROM B);\n-- ㉢\nSELECT A.V FROM A JOIN B\n  ON A.V = B.V;\n-- ㉣\nSELECT V FROM A\nWHERE  EXISTS (SELECT 1 FROM B\n               WHERE B.V = A.V);"
      }
    ]
  },
  {
    "id": 10166,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 17,
    "title": "아래 SQL 에 사용된 서브쿼리의 유형과 결과 행 수로 옳은 것은?",
    "options": [
      "다중 행 서브쿼리, 3행",
      "연관 서브쿼리, 2행",
      "다중 컬럼 서브쿼리, 2행",
      "다중 컬럼 서브쿼리, 3행"
    ],
    "correctIndex": 2,
    "explanation": "서브쿼리가 (DEPTNO, MAX(SAL)) 두 칼럼을 돌려주고 바깥에서 두 칼럼을 쌍으로 비교하므로 다중 컬럼 서브쿼리다. 서브쿼리 결과는 (10, 500), (20, 400) 이고, 이 쌍과 똑같은 행은 EMPNO 2, 3 두 행이다. 정답은 ③번이다. ④ 의 3행은 DEPTNO IN (10, 20) AND SAL IN (500, 400) 처럼 따로 비교했을 때 나온다. 이 경우 10번 부서의 400(EMPNO 1)도 걸린다. 서브쿼리가 바깥 칼럼을 참조하지 않으므로 연관 서브쿼리도 아니다.",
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
            "400"
          ],
          [
            "2",
            "10",
            "500"
          ],
          [
            "3",
            "20",
            "400"
          ],
          [
            "4",
            "20",
            "300"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   EMP\nWHERE  (DEPTNO, SAL) IN\n       ( SELECT DEPTNO, MAX(SAL)\n           FROM EMP\n          GROUP BY DEPTNO );"
      }
    ]
  },
  {
    "id": 10167,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 18,
    "title": "아래 A, B 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수를 차례로 나열한 것은? (오류가 나면 '오류')",
    "options": [
      "오류, 2, 3, 4",
      "오류, 3, 0, 4",
      "3, 2, 0, 4",
      "오류, 2, 0, 4"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 은 = · <> 같은 단일 행 비교 연산자 오른쪽에 3 행을 돌려주는 서브쿼리를 썼다. 실행하면 오류다(ORA-01427). ㉡ MINUS 는 V 값만 비교하며, 중복을 없앤 뒤 A 에만 있는 값을 남긴다. 집합 연산은 NULL 끼리를 같은 값으로 보므로 NULL 은 B 에도 있어 빠진다. 1, 3 의 2 행이다. ㉢ NOT IN 목록에 NULL 이 있으면 V <> NULL 이 UNKNOWN 이 되어 어떤 행도 참이 되지 않는다. 0 행이다. ㉣ NOT EXISTS 는 행마다 같은 값이 B 에 있는지만 본다. 2 만 빠지고 1, 3, 3, NULL 의 4 행이다. A 의 NULL 은 B.V = NULL 이 참이 아니라 '없음' 으로 남는다. 오류, 2, 0, 4 다. 정답은 ④번이다. ① 은 ㉢ 에서 B 의 NULL 을 무시했다. ② 는 MINUS 에서 NULL 끼리 다르다고 보았다. ③ 은 ㉠ 이 여러 값과 차례로 비교한다고 보았다. PostgreSQL 16 에서 ㉡(EXCEPT)·㉢·㉣ 은 2, 0, 4 행이고 ㉠ 은 오류다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "V",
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
            "3",
            "라"
          ],
          [
            "5",
            "NULL",
            "마"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "V",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "2",
            "갑"
          ],
          [
            "2",
            "4",
            "을"
          ],
          [
            "3",
            "NULL",
            "병"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM A\nWHERE  A.V <> (SELECT V FROM B);\n-- ㉡\nSELECT V FROM A\nMINUS\nSELECT V FROM B;\n-- ㉢\nSELECT * FROM A\nWHERE  A.V NOT IN (SELECT V\n                   FROM   B);\n-- ㉣\nSELECT * FROM A\nWHERE  NOT EXISTS (\n         SELECT 1 FROM B\n         WHERE  B.V = A.V);"
      }
    ]
  },
  {
    "id": 10168,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 19,
    "title": "아래 SQL 의 결과(A, B, C)로 옳은 것은? (Oracle 기준)",
    "options": [
      "2, 12, colour",
      "3, 12, color",
      "3, 345, color",
      "3, 345, colour"
    ],
    "correctIndex": 3,
    "explanation": "+ 는 앞 글자가 1번 이상, {2,} 는 2번 이상, ? 는 0번 또는 1번 나온다는 수량자다. A 의 'a+b' 는 a 가 하나 이상 있고 b 로 끝나는 부분이라 aab, aaab, ab 의 3개다. 맨 끝의 b 는 앞에 a 가 없어 빠진다. B 는 숫자가 2개 이상 이어진 부분 중 두 번째라, '12' 다음의 '345' 다. 6 은 한 자리라 해당하지 않는다. C 의 'colou?r' 는 u 가 있어도 없어도 되므로 color, colour 가 차례로 맞고, 두 번째는 colour 다. colr 는 o 가 없어 맞지 않는다. 정답은 ④번이다. ① 은 + 를 2번 이상으로 본 것, ② 는 n번째 인자를 무시하고 첫 일치만 본 것, ③ 은 C 에서 첫 일치를 고른 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  REGEXP_COUNT('aab aaab ab b', 'a+b')\n    AS A,\n  REGEXP_SUBSTR('x12y345z6',\n                '[0-9]{2,}', 1, 2)\n    AS B,\n  REGEXP_SUBSTR('color colour colr',\n                'colou?r', 1, 2)\n    AS C\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 10169,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 20,
    "title": "아래 데이터에 대한 윈도우 함수 COUNT 결과(CNT 컬럼, ID 순)로 옳은 것은? (Oracle 기준)",
    "options": [
      "1, 2, 5, 4, 3",
      "3, 3, 4, 4, 3",
      "3, 3, 5, 4, 3",
      "5, 5, 5, 5, 5"
    ],
    "correctIndex": 2,
    "explanation": "OVER 안에 ORDER BY 만 있고 범위를 적지 않으면 기본 범위는 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW 다. RANGE 는 ORDER BY 값이 같은 행을 한꺼번에 묶는다. VAL 오름차순은 3, 3, 3(ID 1·2·5) → 5(ID 4) → NULL(ID 3) 순이다(Oracle 은 NULL 을 가장 큰 값으로 봐 오름차순 맨 뒤). 그래서 VAL 3 인 세 행은 모두 3, VAL 5 는 4, NULL 행은 5 다. ID 순으로 3, 3, 5, 4, 3 이다(③). ① 은 ROWS 처럼 같은 값을 한 행씩 따로 센 결과, ② 는 COUNT(VAL) 처럼 NULL 을 빼고 센 결과(NULL 행이 4), ④ 는 ORDER BY 가 없을 때의 전체 건수다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "ID",
          "VAL"
        ],
        "rows": [
          [
            "1",
            "3"
          ],
          [
            "2",
            "3"
          ],
          [
            "3",
            "NULL"
          ],
          [
            "4",
            "5"
          ],
          [
            "5",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID,\n       COUNT(*) OVER (ORDER BY VAL)\n         AS CNT\nFROM   T\nORDER BY ID;"
      }
    ]
  },
  {
    "id": 10170,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 21,
    "title": "VAL 값이 10, 30, 30, 20 인 T 테이블에서 '가장 큰 값을 가진 행' 을 찾으려는 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은? (Oracle 12c 이상)",
    "options": [
      "4, 2, 2, 1",
      "1, 2, 2, 1",
      "4, 2, 1, 1",
      "2, 2, 2, 2"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 의 >= ANY 는 서브쿼리 값 중 하나 이상보다 크거나 같으면 참이다. 모든 값은 최소값 10 이상이라 4행이 모두 나와 최고값을 찾는 데 쓸 수 없다. ㉡ 의 >= ALL 은 모든 값보다 크거나 같아야 해 30 인 2행, ㉢ 의 RANK 는 동점에 같은 순위를 줘 1위 2행이다. ㉣ 의 FETCH FIRST 1 ROW ONLY 는 동점이 있어도 1행만 가져온다. 정답은 ①번이다. ② 는 ANY 를 ALL 처럼 본 것, ③ 은 RANK 가 동점을 하나만 1위로 준다고 본 것, ④ 는 FETCH 도 동점을 함께 가져온다고 본 것이다(그러려면 WITH TIES 를 쓴다).",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM T\nWHERE VAL >= ANY (SELECT VAL FROM T);\n-- ㉡\nSELECT * FROM T\nWHERE VAL >= ALL (SELECT VAL FROM T);\n-- ㉢\nSELECT * FROM\n (SELECT T.*, RANK() OVER\n    (ORDER BY VAL DESC) AS RK\n  FROM T)\nWHERE RK = 1;\n-- ㉣\nSELECT * FROM T\nORDER BY VAL DESC\nFETCH FIRST 1 ROW ONLY;"
      }
    ]
  },
  {
    "id": 10171,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 22,
    "title": "아래 부서 테이블에 SQL 을 실행했을 때 결과(출력 순서대로)로 옳은 것은?",
    "options": [
      "영업1팀",
      "본사, 영업본부, 영업1팀",
      "영업1팀, 영업2팀, 영업본부, 본사",
      "영업1팀, 영업본부, 본사"
    ],
    "correctIndex": 3,
    "explanation": "START WITH 로 영업1팀(100)에서 시작한다. CONNECT BY PRIOR 상위 = 부서 는 '앞 행의 상위 값과 부서가 같은 행' 을 다음 행으로 잇는다. 즉 부모 쪽으로 올라가는 역방향 전개다. 100 의 상위 10(영업본부), 10 의 상위 1(본사) 순으로 올라가고, 본사의 상위는 NULL 이라 멈춘다. 영업1팀, 영업본부, 본사 다. 정답은 ④번이다. ① 은 PRIOR 부서 = 상위(순방향, 자식 쪽 전개)일 때의 결과다. 100 의 자식이 없어 영업1팀 하나만 나온다. ② 는 출력 순서를 거꾸로 보았다. 계층 질의는 시작 행부터 전개 순서대로 출력한다. ③ 은 형제인 영업2팀까지 따라간다고 보았다. 역방향 전개는 부모만 따라간다. PostgreSQL 16 에서 같은 전개를 재귀 CTE 로 실행한 결과도 영업1팀, 영업본부, 본사 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "부서",
        "headers": [
          "부서",
          "상위",
          "부서명"
        ],
        "rows": [
          [
            "1",
            "NULL",
            "본사"
          ],
          [
            "10",
            "1",
            "영업본부"
          ],
          [
            "20",
            "1",
            "기술본부"
          ],
          [
            "100",
            "10",
            "영업1팀"
          ],
          [
            "110",
            "10",
            "영업2팀"
          ],
          [
            "200",
            "20",
            "개발팀"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 부서명\nFROM   부서\nSTART  WITH 부서 = 100\nCONNECT BY PRIOR 상위 = 부서;"
      }
    ]
  },
  {
    "id": 10172,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 23,
    "title": "아래 EMP 테이블에서 ㉠ 과 ㉡ 의 결과 행 수로 옳은 것은? (㉡ 은 ㉠ 의 ALL 을 ANY 로만 바꾼 것)",
    "options": [
      "㉠ 1행, ㉡ 2행",
      "㉠ 1행, ㉡ 3행",
      "㉠ 0행, ㉡ 0행",
      "㉠ 0행, ㉡ 2행"
    ],
    "correctIndex": 3,
    "explanation": "서브쿼리는 부서별 평균이라 10번 4000, 20번 3500, 30번은 급여가 모두 NULL 이라 NULL 이다. ㉠ 의 >= ALL 은 목록의 모든 값과 비교해 전부 참이어야 한다. 그런데 목록에 NULL 이 있으면 그 비교가 UNKNOWN 이 되어 어떤 부서도 참이 될 수 없으므로 0행이다. ㉡ 의 >= ANY 는 하나라도 참이면 된다. 10번(4000 >= 3500)과 20번(3500 >= 3500)은 참이 되지만, 30번은 자기 평균이 NULL 이라 모든 비교가 UNKNOWN 이다. 그래서 2행, 정답은 ④번이다. ① 은 ALL 목록의 NULL 을 무시하고 평균이 가장 높은 10번이 나온다고 본 값이다. ② 는 거기에 30번까지 ANY 를 통과한다고 생각하면 나오는 값이다. ③ 은 NULL 하나 때문에 ANY 도 결과가 사라진다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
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
            "2500"
          ],
          [
            "4",
            "20",
            "4500"
          ],
          [
            "5",
            "30",
            "NULL"
          ],
          [
            "6",
            "30",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT DEPTNO, MAX(SAL)\nFROM   EMP\nGROUP BY DEPTNO\nHAVING AVG(SAL) >= ALL (\n         SELECT AVG(SAL)\n         FROM   EMP\n         GROUP BY DEPTNO);\n-- ㉡ ALL → ANY"
      }
    ]
  },
  {
    "id": 10173,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 24,
    "title": "아래 매출 테이블에 대한 SQL 에서 월이 1, 3, 5 인 행의 S 값으로 옳은 것은?",
    "options": [
      "30, 90, 90",
      "60, 90, 120",
      "10, 60, 150",
      "10, 50, 90"
    ],
    "correctIndex": 0,
    "explanation": "ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING 은 행 기준으로 앞 1행, 현재 행, 뒤 1행을 묶는다. 1월은 앞 행이 없어 1월과 2월만 더해 30 이다. 3월은 2·3·4월이라 90, 5월은 뒤 행이 없어 4·5월만 더해 90 이다. 정답은 ①번이다. ② 는 처음과 끝에서도 늘 3행을 채운다고 본 것, ③ 은 처음부터 현재 행까지의 누적 합으로 본 것, ④ 는 1 FOLLOWING 을 빼고 앞 행과 현재 행만 더한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "매출",
        "headers": [
          "월",
          "금액"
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
          ],
          [
            "5",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 월,\n       SUM(금액) OVER (\n         ORDER BY 월\n         ROWS BETWEEN 1 PRECEDING\n                  AND 1 FOLLOWING\n       ) AS S\nFROM   매출;"
      }
    ]
  },
  {
    "id": 10174,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 25,
    "title": "아래 T 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과를 차례로 나열한 것은?",
    "options": [
      "4, 5, 1",
      "3, 5, 3",
      "3, 4, 1",
      "3, 5, 1"
    ],
    "correctIndex": 3,
    "explanation": "㉠ NULL 이 들어간 비교는 UNKNOWN 이라 WHERE 를 통과하지 못한다. (1, 1), (5, 5), (0, 0) 의 3 행이다. ㉡ NVL 로 NULL 을 0 으로 바꾼 뒤 비교한다. ㉠ 의 3 행에 (NULL, NULL) → (0, 0), (NULL, 0) → (0, 0) 이 더해져 5 행이다. (4, NULL) 은 (4, 0) 이라 다르다. ㉢ <> 도 NULL 이 있으면 UNKNOWN 이라 (2, 3) 1 행뿐이다. 3, 5, 1 이다. 정답은 ④번이다. ① 은 NULL = NULL 을 참으로 보았다. ② 는 NULL 과 값을 비교하면 '다르다' 가 참이라고 보았다. ③ 은 NVL 뒤에도 (NULL, 0) 이 다르다고 보았다. PostgreSQL 16 에서 NVL 을 COALESCE 로 바꿔 실행한 결과도 3, 5, 1 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "1"
          ],
          [
            "2",
            "3"
          ],
          [
            "NULL",
            "NULL"
          ],
          [
            "5",
            "5"
          ],
          [
            "NULL",
            "0"
          ],
          [
            "4",
            "NULL"
          ],
          [
            "0",
            "0"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM T\nWHERE  COL1 = COL2;\n-- ㉡\nSELECT COUNT(*) FROM T\nWHERE  NVL(COL1, 0) = NVL(COL2, 0);\n-- ㉢\nSELECT COUNT(*) FROM T\nWHERE  COL1 <> COL2;"
      }
    ]
  },
  {
    "id": 10175,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 26,
    "title": "아래 테이블을 만든 뒤 INSERT ㉠~㉤ 을 차례로 실행했을 때, 오류가 나는 것만 모두 고른 것은? (Oracle)",
    "options": [
      "㉣, ㉤",
      "㉣",
      "㉢, ㉣",
      "㉢, ㉣, ㉤"
    ],
    "correctIndex": 0,
    "explanation": "기본키(PRIMARY KEY)는 UNIQUE 와 NOT NULL 이 합쳐진 제약이라 중복도 NULL 도 안 된다. UNIQUE 는 같은 값의 중복만 막고, NULL 은 값이 없다는 뜻이라 서로 같다고 보지 않아 여러 행에 들어갈 수 있다. ㉠·㉡ 은 문제없이 들어가고, ㉢ 도 EMAIL 이 NULL 이라 ㉡ 의 NULL 과 겹쳐도 오류가 나지 않는다. ㉣ 은 EMAIL 'a@x.com' 이 ㉠ 과 겹쳐 UNIQUE 위반, ㉤ 은 기본키 ID 에 NULL 을 넣어 오류다. 정답은 ①번이다. ② 는 기본키에 NULL 이 들어갈 수 있다고 본 것, ③·④ 는 UNIQUE 칼럼에 NULL 이 하나만 들어간다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T (\n  ID    NUMBER PRIMARY KEY,\n  EMAIL VARCHAR2(50) UNIQUE\n);\n\n-- ㉠\nINSERT INTO T VALUES (1, 'a@x.com');\n-- ㉡\nINSERT INTO T VALUES (2, NULL);\n-- ㉢\nINSERT INTO T VALUES (3, NULL);\n-- ㉣\nINSERT INTO T VALUES (4, 'a@x.com');\n-- ㉤\nINSERT INTO T VALUES (NULL, 'b@x.com');"
      }
    ]
  },
  {
    "id": 10176,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 27,
    "title": "아래 정규표현식 조건으로 조회되지 않는 값은?",
    "options": [
      "Tuesday",
      "Sunday",
      "Friday",
      "Saturday"
    ],
    "correctIndex": 2,
    "explanation": "패턴 'u[a-z]*day$' 는 소문자 u 가 나온 뒤 소문자가 0 개 이상 이어지고 문자열이 day 로 끝나는 값을 찾는다. ① Tuesday(T-u-esday), ④ Saturday(Sat-u-rday), ② Sunday(S-u-nday) 는 모두 u 뒤에 day 로 끝나는 형태라 조회된다. 반면 Friday 에는 u 가 없어 조회되지 않으므로 정답은 ③ 이다. (Monday·Wednesday 도 같은 이유로 조회되지 않는다.)",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "요일테이블",
        "headers": [
          "번호",
          "요일",
          "영업"
        ],
        "rows": [
          [
            "1",
            "Monday",
            "Y"
          ],
          [
            "2",
            "Tuesday",
            "Y"
          ],
          [
            "3",
            "Wednesday",
            "Y"
          ],
          [
            "4",
            "Thursday",
            "Y"
          ],
          [
            "5",
            "Friday",
            "Y"
          ],
          [
            "6",
            "Saturday",
            "N"
          ],
          [
            "7",
            "Sunday",
            "N"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 요일\nFROM   요일테이블\nWHERE  REGEXP_LIKE(요일,\n         'u[a-z]*day$');"
      }
    ]
  },
  {
    "id": 10177,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 28,
    "title": "데이터가 들어 있는 상품 테이블(금액 NUMBER(5) 에 최대 999 저장, 비고에 NULL 행 있음, 코드에 중복 값 있음)에 ㉠~㉣ 을 각각 실행한 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "성공, 오류, 성공(기존 NULL 행은 그대로), 오류",
      "성공, 성공, 성공(기존 NULL 행도 '없음'), 오류",
      "성공, 오류, 성공(기존 NULL 행도 '없음'), 성공",
      "오류, 오류, 성공(기존 NULL 행은 그대로), 오류"
    ],
    "correctIndex": 0,
    "explanation": "Oracle 에서 숫자 칼럼의 자릿수를 늘리는 것(㉠)은 데이터가 있어도 되지만, 줄이는 것(㉡)은 값이 들어가더라도 칼럼이 비어 있어야 해 오류다. DEFAULT 는 앞으로 들어올 행에만 적용되므로 ㉢ 은 성공하고 기존 NULL 행은 그대로 NULL 이다. DEFAULT 를 둔다고 성능이 떨어지지는 않는다. 중복 값이 있는 칼럼에는 기본키를 걸 수 없어 ㉣ 은 오류다. 정답은 ①번이다. ② 는 자릿수를 줄여도 된다고 보고 DEFAULT 가 기존 행까지 바꾼다고 본 것, ③ 은 중복이 있어도 기본키를 걸 수 있다고 본 것, ④ 는 자릿수를 늘리는 것도 안 된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nALTER TABLE 상품\n  MODIFY (금액 NUMBER(8));\n-- ㉡\nALTER TABLE 상품\n  MODIFY (금액 NUMBER(3));\n-- ㉢\nALTER TABLE 상품\n  MODIFY (비고 DEFAULT '없음');\n-- ㉣\nALTER TABLE 상품\n  ADD PRIMARY KEY (코드);"
      }
    ]
  },
  {
    "id": 10178,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 29,
    "title": "급여가 500, NULL, 400, 400, 300 인 사원 테이블에 아래 SQL 을 실행했다. 300 행의 RK·DR 값과 500 행의 RK 값으로 옳은 것은? (Oracle 기준)",
    "options": [
      "5, 4, 2",
      "4, 3, 1",
      "4, 4, 1",
      "5, 5, 2"
    ],
    "correctIndex": 0,
    "explanation": "Oracle 은 NULL 을 가장 큰 값으로 보므로 내림차순에서 NULL 이 맨 앞에 와 1위를 받는다. 그래서 500 은 2위다. 400 두 명은 공동 3위이고, RANK 는 공동 순위만큼 건너뛰어 300 이 5위, DENSE_RANK 는 건너뛰지 않아 300 이 4위다. 정답은 ①번이다. ② 는 NULL 이 맨 뒤로 간다고 본 것, ③ 은 NULL 이 뒤로 가고 RANK 도 건너뛰지 않는다고 본 것, ④ 는 DENSE_RANK 도 순위를 건너뛴다고 본 것이다. NULL 을 순위에서 빼려면 ORDER BY 급여 DESC NULLS LAST 처럼 써야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT 급여,\n       RANK()       OVER\n         (ORDER BY 급여 DESC) AS RK,\n       DENSE_RANK() OVER\n         (ORDER BY 급여 DESC) AS DR\nFROM   사원;"
      }
    ]
  },
  {
    "id": 10179,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 30,
    "title": "아래 EMP 테이블에 대한 계층형 SQL 의 결과에 나오는 사원을 모두 고른 것은? (Oracle)",
    "options": [
      "A, C",
      "C, D",
      "A, C, D",
      "A, B, C, D, E, F"
    ],
    "correctIndex": 2,
    "explanation": "계층형 SQL 의 WHERE 절은 START WITH 와 CONNECT BY 로 트리를 모두 전개한 뒤에 적용된다. 먼저 A 를 뿌리로 A → B, C, B → D, E, C → F 의 여섯 행이 모두 전개되고, 그다음 부서 = 10 인 A, C, D 만 남는다. D 의 관리자 B 는 부서가 20 이지만, WHERE 는 가지를 잘라 내지 않으므로 D 는 그대로 남는다. 정답은 ③번이다. ① 은 부서 조건을 CONNECT BY 에 넣었을 때(CONNECT BY PRIOR 사번 = 관리자 AND 부서 = 10)처럼 B 아래 가지까지 잘린다고 본 값이다. ② 는 START WITH 로 시작한 A 는 결과에서 빠진다고 본 값, ④ 는 WHERE 를 무시한 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "사번",
          "이름",
          "관리자",
          "부서"
        ],
        "rows": [
          [
            "1",
            "A",
            "NULL",
            "10"
          ],
          [
            "2",
            "B",
            "1",
            "20"
          ],
          [
            "3",
            "C",
            "1",
            "10"
          ],
          [
            "4",
            "D",
            "2",
            "10"
          ],
          [
            "5",
            "E",
            "2",
            "20"
          ],
          [
            "6",
            "F",
            "3",
            "20"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름\nFROM   EMP\nWHERE  부서 = 10\nSTART WITH 관리자 IS NULL\nCONNECT BY PRIOR 사번 = 관리자;"
      }
    ]
  },
  {
    "id": 10180,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 31,
    "title": "아래 T 테이블에 대한 SQL 의 결과(A, B, C)로 옳은 것은? (Oracle 기준)",
    "options": [
      "4, 1, 3",
      "4, 2, 3",
      "4, 1, 1",
      "3, 1, 3"
    ],
    "correctIndex": 0,
    "explanation": "COUNT(*) 는 4행을 모두 센다. COUNT(DISTINCT 부서) 는 NULL 을 빼고 서로 다른 값만 세므로 'A' 하나라 1 이다. Oracle 의 CONCAT 은 (|| 연산자와 마찬가지로) NULL 을 빈 문자열처럼 이어 붙인다. 그래서 네 행은 'AX', 'A', 'X', 'AX' 가 되고, 서로 다른 값은 3개다. 정답은 ①번이다. ② 는 NULL 도 하나의 값으로 센 것, ③ 은 NULL 과 이으면 결과가 NULL 이 되는 표준 SQL 방식으로 계산한 것, ④ 는 COUNT(*) 에서 중복 행을 뺀 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "부서",
          "직급"
        ],
        "rows": [
          [
            "A",
            "X"
          ],
          [
            "A",
            "NULL"
          ],
          [
            "NULL",
            "X"
          ],
          [
            "A",
            "X"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)              AS A,\n       COUNT(DISTINCT 부서)   AS B,\n       COUNT(DISTINCT\n         CONCAT(부서, 직급))  AS C\nFROM   T;"
      }
    ]
  },
  {
    "id": 10181,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 32,
    "title": "아래 두 테이블 TAB1, TAB2 를 V 칼럼으로 LEFT·RIGHT·FULL OUTER·INNER JOIN 했을 때 결과 행 수의 총합은?",
    "options": [
      "14",
      "15",
      "16",
      "17"
    ],
    "correctIndex": 2,
    "explanation": "공통 행은 G 하나. INNER 1건, LEFT(TAB1 기준) 4건, RIGHT(TAB2 기준) 4건, FULL OUTER 7건(매칭 1 + 미매칭 3 + 3). 합계 = 1 + 4 + 4 + 7 = 16. ① 14 는 FULL OUTER JOIN 을 5건으로, ② 15 는 6건으로 센 값, ④ 17 은 FULL OUTER JOIN 을 LEFT + RIGHT = 8건으로 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1 테이블",
        "headers": [
          "ID",
          "V",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "A",
            "가"
          ],
          [
            "2",
            "B",
            "나"
          ],
          [
            "3",
            "C",
            "다"
          ],
          [
            "4",
            "G",
            "라"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TAB2 테이블",
        "headers": [
          "ID",
          "V",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "E",
            "갑"
          ],
          [
            "2",
            "F",
            "을"
          ],
          [
            "3",
            "D",
            "병"
          ],
          [
            "4",
            "G",
            "정"
          ]
        ]
      }
    ]
  },
  {
    "id": 10182,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 33,
    "title": "아래 EMP 테이블에서 '급여 상위 N명' 을 구하려고 SQL ㉠~㉣ 을 실행했다. 각 결과의 행 수를 차례대로 나열한 것은? (Oracle 12c 이상)",
    "options": [
      "2, 2, 3, 2",
      "2, 3, 3, 2",
      "3, 3, 4, 3",
      "2, 3, 4, 3"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 은 정렬을 끝낸 인라인 뷰에서 ROWNUM 으로 앞의 2행만 자른다. 나와 다의 급여가 같아도 둘 중 하나만 들어가 2행이다. ㉡ RANK 는 500 이 1위, 400 두 명이 공동 2위, 300 은 4위다. R <= 2 이면 3행이다. ㉢ DENSE_RANK 는 순위를 건너뛰지 않아 300 이 3위가 된다. R <= 3 이면 4명 모두 4행이다. ㉣ 의 WITH TIES 는 2번째 행과 정렬 값이 같은 행까지 함께 내므로 400 두 명이 모두 들어가 3행이다. 정답은 ④번이다. ① 은 RANK 와 WITH TIES 가 동점을 잘라낸다고 본 것이고, ② 는 ㉢ 과 ㉣ 을 ROWNUM 처럼 센 것, ③ 은 ROWNUM 도 동점을 함께 낸다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "이름",
          "급여"
        ],
        "rows": [
          [
            "가",
            "500"
          ],
          [
            "나",
            "400"
          ],
          [
            "다",
            "400"
          ],
          [
            "라",
            "300"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM\n  (SELECT * FROM EMP\n    ORDER BY 급여 DESC)\nWHERE ROWNUM <= 2;\n-- ㉡\nSELECT * FROM\n  (SELECT E.*, RANK() OVER\n     (ORDER BY 급여 DESC) R\n   FROM EMP E)\nWHERE R <= 2;\n-- ㉢\nSELECT * FROM\n  (SELECT E.*, DENSE_RANK() OVER\n     (ORDER BY 급여 DESC) R\n   FROM EMP E)\nWHERE R <= 3;\n-- ㉣\nSELECT * FROM EMP\nORDER BY 급여 DESC\nFETCH FIRST 2 ROWS WITH TIES;"
      }
    ]
  },
  {
    "id": 10183,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 34,
    "title": "아래 T 테이블(X 가 모두 NULL)에 대한 ㉠~㉤ 중 결과가 0 인 것을 모두 고른 것은?",
    "options": [
      "㉠, ㉡",
      "㉠, ㉡, ㉢",
      "㉡, ㉤",
      "㉠, ㉡, ㉤"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 은 NULL 을 먼저 0 으로 바꿔 더하므로 0 이다. ㉡ 은 SUM(X) 가 NULL(더할 값이 없음)이고 그것을 NVL 로 0 으로 바꿔 0 이다. ㉢ 은 NULL 만 있어 SUM 이 NULL 이다. ㉣ 은 NVL 로 두 값이 모두 0 이 되어 NULL 이 아니므로 COUNT 는 2 다. ㉤ 은 대상 행이 없어도 COUNT(*) 가 0 을 돌려주고, 0 은 NULL 이 아니라 NVL 이 바꾸지 않으므로 0 이다. 정답은 ④번이다. ① 은 ㉤ 에서 COUNT 가 NULL 이 되어 9999 가 나온다고 본 것이다. ② 는 SUM 이 NULL 을 0 으로 계산한다고 생각한 것이다. ③ 은 NVL 을 SUM 안에 넣으면 결과가 달라진다고 착각한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "X",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "NULL",
            "가"
          ],
          [
            "2",
            "NULL",
            "나"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT SUM(NVL(X, 0)) FROM T;\n-- ㉡\nSELECT NVL(SUM(X), 0) FROM T;\n-- ㉢\nSELECT SUM(X) FROM T;\n-- ㉣\nSELECT COUNT(NVL(X, 0)) FROM T;\n-- ㉤\nSELECT NVL(COUNT(*), 9999) FROM T\nWHERE  1 = 2;"
      }
    ]
  },
  {
    "id": 10184,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 35,
    "title": "아래 부서·사원 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "3, 3, 3",
      "0, 0, 3",
      "4, 3, 3",
      "0, 3, 3"
    ],
    "correctIndex": 3,
    "explanation": "㉠ NATURAL JOIN 은 이름이 같은 칼럼을 모두 조인 조건으로 쓴다. 부서와 사원에는 부서코드와 이름이 함께 있어 두 칼럼이 모두 같아야 한다. 부서 이름(영업 등)과 사원 이름(김 등)이 같은 행이 없어 0 행이다. ㉡ USING (부서코드) 는 부서코드만 비교한다. 사원 1, 2, 3 이 이어져 3 행이다. 부서코드가 NULL 인 사원 4 와 사원이 없는 D3 은 빠진다. ㉢ ON 조건도 부서코드만 비교해 3 행이다. 0, 3, 3 이다. 정답은 ④번이다. ① 은 NATURAL JOIN 이 부서코드만 쓴다고 보았다. ② 는 USING 도 같은 이름 칼럼을 모두 쓴다고 보았다. ③ 은 부서코드가 NULL 인 사원도 이어진다고 보았다. PostgreSQL 16 에서 실행한 결과도 0, 3, 3 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    부서 {\n        string 부서코드 PK\n        string 이름\n    }\n    사원 {\n        int 사번 PK\n        string 부서코드 FK\n        string 이름\n    }"
      },
      {
        "type": "table",
        "caption": "부서",
        "headers": [
          "부서코드",
          "이름"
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "부서코드",
          "이름"
        ],
        "rows": [
          [
            "1",
            "D1",
            "김"
          ],
          [
            "2",
            "D2",
            "이"
          ],
          [
            "3",
            "D1",
            "박"
          ],
          [
            "4",
            "NULL",
            "최"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM 부서 NATURAL JOIN 사원;\n-- ㉡\nSELECT * FROM 부서\nJOIN 사원 USING (부서코드);\n-- ㉢\nSELECT * FROM 부서 D JOIN 사원 E\n  ON D.부서코드 = E.부서코드;"
      }
    ]
  },
  {
    "id": 10185,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 36,
    "title": "아래 SQL ㄱ~ㄹ 중 실행하면 오류가 나는 것의 개수는?",
    "options": [
      "2개",
      "1개",
      "3개",
      "4개"
    ],
    "correctIndex": 0,
    "explanation": "ㄴ은 GROUP BY 에 없는 일반 컬럼 SAL 을 선택하여 오류, ㄷ은 집계와 일반 컬럼 혼용으로 GROUP BY 필요 오류이다. ㄱ·ㄹ은 정상 실행된다. ② 1개·③ 3개·④ 4개 는 오류 개수를 잘못 센 값이다. ㄹ 처럼 ORDER BY 에 집계 함수를 쓰는 것은 정상이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㄱ\nSELECT DEPTNO, SUM(SAL)\nFROM   EMP\nGROUP  BY DEPTNO;\n-- ㄴ\nSELECT DEPTNO, SAL\nFROM   EMP\nGROUP  BY DEPTNO;\n-- ㄷ\nSELECT DEPTNO, SUM(SAL)\nFROM   EMP;\n-- ㄹ\nSELECT DEPTNO, AVG(SAL)\nFROM   EMP\nGROUP  BY DEPTNO\nORDER  BY AVG(SAL);"
      }
    ]
  },
  {
    "id": 10186,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 37,
    "title": "C 값이 1, 1, 2, NULL, NULL 인 T 테이블에 아래 SQL 을 실행했다. C 가 NULL 인 그룹 행의 CNT_ALL·CNT_C 값과 결과 행 수로 옳은 것은? (순서대로)",
    "options": [
      "0, 0, 2",
      "2, 0, 3",
      "2, 2, 3",
      "2, 0, 2"
    ],
    "correctIndex": 1,
    "explanation": "GROUP BY 는 NULL 도 하나의 그룹으로 모으므로 결과는 1, 2, NULL 의 3행이다. NULL 그룹에서 COUNT(*) 는 행 자체를 세어 2 지만, COUNT(C) 는 NULL 을 세지 않아 0 이다. 정답은 ②번이다. ① 은 NULL 그룹의 행도 세지 않는다고 본 것, ③ 은 COUNT(C) 도 NULL 을 센다고 본 것, ④ 는 GROUP BY 가 NULL 그룹을 만들지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT C,\n       COUNT(*) AS CNT_ALL,\n       COUNT(C) AS CNT_C\nFROM   T\nGROUP  BY C;"
      }
    ]
  },
  {
    "id": 10187,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 38,
    "title": "아래 NAME 테이블에 대한 ㉠~㉣ 의 결과 행 수를 차례로 나열한 것은? (SQL Server, 대소문자를 구분하는 정렬 규칙)",
    "options": [
      "2, 5, 3, 6",
      "2, 6, 3, 7",
      "2, 5, 4, 7",
      "2, 5, 3, 7"
    ],
    "correctIndex": 3,
    "explanation": "SQL Server 의 LIKE 에서 [ ] 는 그 안의 한 글자, [^ ] 는 그 밖의 한 글자, [A-K] 는 범위 안의 한 글자를 뜻한다. ㉠ 은 첫 글자가 J 나 K 이고 뒤가 im 인 세 글자라 Jim, Kim 2행이다. ㉡ 은 첫 글자가 J 가 아닌 세 글자 ?im 이라 Kim, Tim, kim, Aim, Lim 5행이다. Jimmy 는 다섯 글자라 빠진다. ㉢ 은 첫 글자가 A~K 인 대문자라 Jim, Kim, Aim 3행이다. 대소문자를 구분하므로 소문자 k 로 시작하는 kim 은 빠진다. ㉣ 은 둘째·셋째 글자가 im 이고 뒤에 아무 글자나 와도 되므로 7행 모두다. 정답은 ④번이다. ① 은 % 가 뒤 글자를 허용한다는 점을 놓쳐 Jimmy 를 뺀 값이다. ② 는 [^J] 를 '아무 글자' 로 보고 Jim 까지 센 값이다. ③ 은 대소문자를 구분하지 않는다고 보고 kim 을 넣은 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "NAME",
        "headers": [
          "id",
          "name",
          "dept"
        ],
        "rows": [
          [
            "1",
            "Jim",
            "A"
          ],
          [
            "2",
            "Kim",
            "B"
          ],
          [
            "3",
            "Tim",
            "A"
          ],
          [
            "4",
            "kim",
            "C"
          ],
          [
            "5",
            "Aim",
            "B"
          ],
          [
            "6",
            "Jimmy",
            "A"
          ],
          [
            "7",
            "Lim",
            "C"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM NAME\nWHERE  name LIKE '[JK]im';\n-- ㉡\nSELECT COUNT(*) FROM NAME\nWHERE  name LIKE '[^J]im';\n-- ㉢\nSELECT COUNT(*) FROM NAME\nWHERE  name LIKE '[A-K]im';\n-- ㉣\nSELECT COUNT(*) FROM NAME\nWHERE  name LIKE '_im%';"
      }
    ]
  },
  {
    "id": 10188,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 39,
    "title": "SYSDATE 가 2025-08-15 13:00 일 때 아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준, 날짜만 YY.M.D 로 표시)",
    "options": [
      "25.1.1, 26.1.1, 25.8.1, 25.8.16",
      "25.1.1, 25.1.1, 25.9.1, 25.8.15",
      "25.1.1, 26.1.1, 25.9.1, 25.8.16",
      "24.12.31, 26.1.1, 25.8.1, 25.8.15"
    ],
    "correctIndex": 0,
    "explanation": "날짜의 TRUNC 는 지정한 단위의 처음으로 잘라 A 는 2025-01-01 이다. ROUND 는 단위의 절반을 넘으면 다음 단위로 올린다. 연(YYYY)은 7월 1일부터 올리므로 8월 15일인 B 는 2026-01-01, 월(MM)은 16일부터 올리므로 15일인 C 는 2025-08-01, 일(DD)은 정오(12:00)부터 올리므로 13시인 D 는 2025-08-16 이다. 정답은 ①번이다. ② 는 연은 내리고 월은 15일에 올린 것, ③ 은 15일을 월의 절반을 넘은 것으로 본 것, ④ 는 TRUNC 를 전날로 보고 13시를 내린 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT TRUNC(SYSDATE, 'YYYY') AS A,\n       ROUND(SYSDATE, 'YYYY') AS B,\n       ROUND(SYSDATE, 'MM')   AS C,\n       ROUND(SYSDATE, 'DD')   AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10189,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 40,
    "title": "아래 사원 테이블의 급여 칼럼이 VARCHAR2 일 때 ㉠, ㉡ 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "㉠ 3, ㉡ 3",
      "㉠ 5, ㉡ 5",
      "㉠ 5, ㉡ 3",
      "㉠ 4, ㉡ 3"
    ],
    "correctIndex": 2,
    "explanation": "㉠ 은 문자끼리 비교라 숫자 크기가 아니라 앞 글자부터 차례로 비교한다. '1200' 이상 '1400' 이하인 문자열은 '1200', '1300', '1400' 에 더해, '12'·'13' 으로 시작하는 '1250000' 과 '13' 도 들어간다. '13' 은 앞 두 글자 '13' 이 '12' 보다 크고 '14' 보다 작기 때문이다. 그래서 5건이다. '900' 은 첫 글자 9 가 1 보다 커서, '15000' 은 '15' 가 '14' 보다 커서 빠진다. ㉡ 은 숫자로 바꿔 비교하므로 1200, 1300, 1400 3건이다. 정답은 ③번이다. ① 은 문자 칼럼도 숫자처럼 비교된다고 본 값이다. ② 는 TO_NUMBER 로 바꿔도 결과가 같다고 생각하면 나오는 값이다. ④ 는 '13' 처럼 짧은 문자열은 범위에 못 든다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원 (급여 VARCHAR2(10))",
        "headers": [
          "이름",
          "급여"
        ],
        "rows": [
          [
            "A",
            "900"
          ],
          [
            "B",
            "1200"
          ],
          [
            "C",
            "1300"
          ],
          [
            "D",
            "1400"
          ],
          [
            "E",
            "13"
          ],
          [
            "F",
            "1250000"
          ],
          [
            "G",
            "15000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM 사원\nWHERE  급여 BETWEEN '1200' AND '1400';\n-- ㉡\nSELECT COUNT(*) FROM 사원\nWHERE  TO_NUMBER(급여)\n       BETWEEN 1200 AND 1400;"
      }
    ]
  },
  {
    "id": 10190,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 41,
    "title": "아래 TUTOR, CLASS 테이블에 SQL 을 실행했을 때 결과 행 수는?",
    "options": [
      "3건",
      "5건",
      "6건",
      "7건"
    ],
    "correctIndex": 1,
    "explanation": "LEFT OUTER JOIN 은 왼쪽(TUTOR) 행을 모두 남기되, 오른쪽에 짝이 여러 개면 짝마다 한 행씩 만든다. T1 은 수학·영어·미술 3행, T2 는 과학 1행, T3 는 짝이 없어 NAME 이 NULL 인 1행이라 모두 5건이다(②). CLASS 의 역사(T4)와 음악(NULL)은 왼쪽에 짝이 없어 나오지 않는다. ① 3건은 \"LEFT 조인이면 왼쪽 행 수 그대로\" 라고 본 값, ③ 6건은 CLASS 행 수, ④ 7건은 FULL OUTER JOIN 의 결과(5건 + 역사 + 음악)다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TUTOR 테이블",
        "headers": [
          "ID",
          "이름",
          "경력"
        ],
        "rows": [
          [
            "T1",
            "김",
            "3"
          ],
          [
            "T2",
            "이",
            "5"
          ],
          [
            "T3",
            "박",
            "1"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "CLASS 테이블",
        "headers": [
          "NAME",
          "TUTOR_ID"
        ],
        "rows": [
          [
            "수학",
            "T1"
          ],
          [
            "영어",
            "T1"
          ],
          [
            "과학",
            "T2"
          ],
          [
            "역사",
            "T4"
          ],
          [
            "음악",
            "NULL"
          ],
          [
            "미술",
            "T1"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT T.ID, C.NAME\nFROM   TUTOR T\nLEFT OUTER JOIN CLASS C\n  ON T.ID = C.TUTOR_ID;"
      }
    ]
  },
  {
    "id": 10191,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 42,
    "title": "아래 TGT, SRC 테이블에 MERGE 문을 수행한 뒤 TGT 의 내용(ID 순)으로 옳은 것은? (Oracle 기준, 'ID.VAL' 형식)",
    "options": [
      "1.b 2.a 3.NULL 4.c",
      "1.b 2.a 3.a 4.c 5.d",
      "1.b 3.a 4.c",
      "1.b 2.a 3.a 4.c"
    ],
    "correctIndex": 3,
    "explanation": "ID 1, 3 이 일치(MATCHED)한다. UPDATE 에 WHERE S.VAL IS NOT NULL 이 붙어 있어 1 만 b 로 바뀌고, SRC 값이 NULL 인 3 은 a 그대로다. SRC 에만 있는 4, 5 는 NOT MATCHED 인데, INSERT 의 WHERE S.ID < 5 때문에 4 만 들어간다. TGT 에만 있는 2 는 MERGE 대상이 아니라 그대로 남는다. 1.b 2.a 3.a 4.c 다. 정답은 ④번이다. ① 은 UPDATE 의 WHERE 를 무시했다. ② 는 INSERT 의 WHERE 를 무시했다. ③ 은 SRC 에 없는 TGT 행이 지워진다고 보았다. PostgreSQL 16 에서 WHEN MATCHED AND … / WHEN NOT MATCHED AND … 로 같은 조건을 걸어 실행한 결과도 1.b 2.a 3.a 4.c 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TGT",
        "headers": [
          "ID",
          "VAL"
        ],
        "rows": [
          [
            "1",
            "a"
          ],
          [
            "2",
            "a"
          ],
          [
            "3",
            "a"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "SRC",
        "headers": [
          "ID",
          "VAL"
        ],
        "rows": [
          [
            "1",
            "b"
          ],
          [
            "3",
            "NULL"
          ],
          [
            "4",
            "c"
          ],
          [
            "5",
            "d"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "MERGE INTO TGT T\nUSING SRC S ON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.VAL = S.VAL\n  WHERE  S.VAL IS NOT NULL\nWHEN NOT MATCHED THEN\n  INSERT (ID, VAL)\n  VALUES (S.ID, S.VAL)\n  WHERE  S.ID < 5;"
      }
    ]
  },
  {
    "id": 10192,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 43,
    "title": "아래 MONTHLY 테이블에 대한 SQL 결과에 포함되는 월로 옳은 것은?",
    "options": [
      "2022년 12월과 2023년 2월",
      "2022년 11월과 2023년 4월",
      "2023년 3월과 2023년 4월",
      "2022년 11월, 12월 / 2023년 3월, 5월"
    ],
    "correctIndex": 3,
    "explanation": "`BETWEEN '2022-11' AND '2023-05'` 로 7 개월(2022-11, 12, 2023-01, 02, 03, 04, 05) 이 후보가 된다. `EXTRACT(MONTH ...) NOT IN (1, 2, 4)` 로 1·2·4 월을 제거하면 남는 건 2022-11, 2022-12, 2023-03, 2023-05 의 4 개월. ① 에는 제외되는 2월이, ② 와 ③ 에는 제외되는 4월이 들어 있어 틀리다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "YM",
          "매출",
          "건수"
        ],
        "rows": [
          [
            "2022-11",
            "120",
            "12"
          ],
          [
            "2022-12",
            "150",
            "14"
          ],
          [
            "2023-01",
            "90",
            "8"
          ],
          [
            "2023-02",
            "80",
            "7"
          ],
          [
            "2023-03",
            "130",
            "11"
          ],
          [
            "2023-04",
            "110",
            "10"
          ],
          [
            "2023-05",
            "160",
            "15"
          ]
        ],
        "caption": "MONTHLY 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   MONTHLY\nWHERE  YM BETWEEN '2022-11'\n              AND '2023-05'\nAND    EXTRACT(MONTH FROM\n         TO_DATE(YM, 'YYYY-MM'))\n       NOT IN (1, 2, 4);"
      }
    ]
  },
  {
    "id": 10193,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 44,
    "title": "아래 EMP 에 SQL 을 실행해 결과 표를 얻으려 할 때 ( ? ) 에 들어갈 절로 옳은 것은? (정렬은 무시)",
    "options": [
      "GROUP BY ROLLUP(DEPT, JOB)",
      "GROUP BY GROUPING SETS(DEPT, JOB)",
      "GROUP BY DEPT, JOB",
      "GROUP BY CUBE(DEPT, JOB)"
    ],
    "correctIndex": 0,
    "explanation": "결과에는 (DEPT, JOB) 별 합계 5 행, 부서별 소계(JOB 이 NULL) 3 행, 전체 합계(둘 다 NULL) 1 행이 있다. JOB 별 소계(DEPT 만 NULL)는 없다. ROLLUP(DEPT, JOB) 은 (DEPT, JOB) → (DEPT) → () 순으로 오른쪽부터 하나씩 빼며 묶으므로 정확히 이 9 행을 만든다. 정답은 ①번이다. ② GROUPING SETS(DEPT, JOB) 은 부서별 3 행과 JOB 별 3 행만 만들고 (DEPT, JOB) 행과 전체 합계가 없다(6 행). ③ GROUP BY DEPT, JOB 은 소계 없이 5 행이다. ④ CUBE(DEPT, JOB) 는 JOB 별 소계(CLERK 4500, MGR 3500, ANAL 4000)까지 더해 12 행이다. PostgreSQL 16 에서 ROLLUP 9 행, GROUPING SETS 6 행, CUBE 12 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "DEPT",
          "JOB",
          "SAL"
        ],
        "rows": [
          [
            "10",
            "CLERK",
            "1000"
          ],
          [
            "10",
            "MGR",
            "2000"
          ],
          [
            "10",
            "CLERK",
            "500"
          ],
          [
            "20",
            "CLERK",
            "3000"
          ],
          [
            "20",
            "ANAL",
            "4000"
          ],
          [
            "30",
            "MGR",
            "1500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT DEPT, JOB, SUM(SAL)\nFROM   EMP\n(   ?   );"
      },
      {
        "type": "table",
        "caption": "결과",
        "headers": [
          "DEPT",
          "JOB",
          "SUM(SAL)"
        ],
        "rows": [
          [
            "10",
            "CLERK",
            "1500"
          ],
          [
            "10",
            "MGR",
            "2000"
          ],
          [
            "10",
            "NULL",
            "3500"
          ],
          [
            "20",
            "ANAL",
            "4000"
          ],
          [
            "20",
            "CLERK",
            "3000"
          ],
          [
            "20",
            "NULL",
            "7000"
          ],
          [
            "30",
            "MGR",
            "1500"
          ],
          [
            "30",
            "NULL",
            "1500"
          ],
          [
            "NULL",
            "NULL",
            "12000"
          ]
        ]
      }
    ]
  },
  {
    "id": 10194,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 45,
    "title": "아래 매출 테이블에 UNPIVOT 을 수행한 결과로 가장 적절한 것은?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 0,
    "explanation": "UNPIVOT 은 가로로 펼쳐진 컬럼(1월, 2월)을 세로 행으로 접는다. IN 목록의 컬럼 이름이 새 컬럼 '월' 의 값이 되고, 그 칸의 값이 '매출' 이 된다. 지점 2행 × 컬럼 2개 = 4행이고 값은 그대로 옮겨지므로 ① 이다. ② 처럼 NULL 행이 생길 이유가 없고(원본에 NULL 없음), ③ 은 월 값이 비어 있으며, ④ 는 매출을 누적해 원본 값과 다르다. ※ 복원 자료에는 보기가 그림 번호(①~④)만 남아 있어, 해설의 설명대로 각 보기를 결과 행으로 복원했다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "매출 테이블",
        "headers": [
          "지점",
          "1월",
          "2월"
        ],
        "rows": [
          [
            "서울",
            "100",
            "200"
          ],
          [
            "부산",
            "300",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 지점, 월, 매출\nFROM   매출\nUNPIVOT (매출 FOR 월\n         IN (\"1월\", \"2월\"));"
      }
    ],
    "optionReferences": [
      [
        {
          "type": "table",
          "headers": [
            "지점",
            "월",
            "매출"
          ],
          "rows": [
            [
              "서울",
              "1월",
              "100"
            ],
            [
              "서울",
              "2월",
              "200"
            ],
            [
              "부산",
              "1월",
              "300"
            ],
            [
              "부산",
              "2월",
              "400"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "지점",
            "월",
            "매출"
          ],
          "rows": [
            [
              "서울",
              "1월",
              "100"
            ],
            [
              "서울",
              "2월",
              "NULL"
            ],
            [
              "부산",
              "1월",
              "300"
            ],
            [
              "부산",
              "2월",
              "NULL"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "지점",
            "월",
            "매출"
          ],
          "rows": [
            [
              "서울",
              "NULL",
              "100"
            ],
            [
              "서울",
              "NULL",
              "200"
            ],
            [
              "부산",
              "NULL",
              "300"
            ],
            [
              "부산",
              "NULL",
              "400"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "지점",
            "월",
            "매출"
          ],
          "rows": [
            [
              "서울",
              "1월",
              "50"
            ],
            [
              "서울",
              "2월",
              "100"
            ],
            [
              "부산",
              "1월",
              "150"
            ],
            [
              "부산",
              "2월",
              "200"
            ]
          ]
        }
      ]
    ]
  },
  {
    "id": 10195,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 46,
    "title": "아래 SQL 의 ( 목록 ) 에 ㉠~㉥ 을 각각 넣어 실행할 때 오류가 나는 것을 모두 고른 것은?",
    "options": [
      "㉢, ㉤",
      "㉡, ㉢, ㉤",
      "㉢, ㉣, ㉤",
      "㉢, ㉤, ㉥"
    ],
    "correctIndex": 0,
    "explanation": "GROUP BY 를 쓰면 SELECT 에는 그룹마다 값이 하나로 정해지는 것만 올 수 있다. GROUP BY 에 쓴 칼럼(JOB, DEPT)과 그 칼럼만으로 만든 식, 집계 함수, 상수가 여기에 해당한다. ㉢ 의 EMPNO 와 ㉤ 의 SAL 은 그룹 안에 여러 값이 있어 하나로 정할 수 없으므로 오류다. 같은 칼럼이라도 AVG(SAL) 처럼 집계 함수 안에 넣으면 된다. 정답은 ①번이다. ② 는 그룹 칼럼을 이어 붙인 식(㉡)도 안 된다고 본 것이고, ③ 은 그룹 칼럼에 함수를 씌운 식(㉣)도 안 된다고 본 것이다. ④ 는 상수 'X'(㉥)도 GROUP BY 에 없어서 안 된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT ( 목록 )\nFROM   EMP\nGROUP  BY JOB, DEPT;"
      },
      {
        "type": "text",
        "content": "㉠ JOB, COUNT(EMPNO)\n㉡ DEPT || '-' || JOB, MAX(SAL)\n㉢ EMPNO, COUNT(*)\n㉣ UPPER(JOB), SUM(SAL)\n㉤ SAL, AVG(SAL)\n㉥ 'X', COUNT(*)"
      }
    ]
  },
  {
    "id": 10196,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 47,
    "title": "아래 회원 테이블에서 NAME 이 같은 회원 중 ID 가 가장 작은 행만 남기려 한다. 실행 결과가 아래 표와 같아지는 SQL 로 옳은 것은?",
    "options": [
      "DELETE FROM 회원\nWHERE ID NOT IN (SELECT MIN(ID)\n                 FROM   회원\n                 GROUP  BY NAME);",
      "DELETE FROM 회원\nWHERE ID IN (SELECT MAX(ID)\n             FROM   회원\n             GROUP  BY NAME);",
      "DELETE FROM 회원\nWHERE ID NOT IN (SELECT MAX(ID)\n                 FROM   회원\n                 GROUP  BY NAME);",
      "DELETE FROM 회원\nWHERE ID NOT IN (SELECT MIN(ID)\n                 FROM   회원\n                 GROUP  BY ID);"
    ],
    "correctIndex": 0,
    "explanation": "NAME 별로 묶어 MIN(ID) 를 구하면 홍길동 1, 김철수 2 다. ① 은 이 목록에 없는 ID(3, 4, 5)를 지워 1, 2 만 남긴다. 정답은 ①번이다. ② 는 NAME 별 가장 큰 ID(4, 5)만 지운다. 홍길동이 1, 3 두 행 남아 1, 2, 3 이 된다. ③ 은 가장 큰 ID 를 남기는 쪽이라 4, 5 가 남는다. ④ 는 ID 로 묶어 서브쿼리가 모든 ID 를 돌려주므로 아무 행도 지우지 않는다. PostgreSQL 16 에서 실행한 뒤 남은 ID 는 ① 1, 2 / ② 1, 2, 3 / ③ 4, 5 / ④ 1~5 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "ID",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "홍길동"
          ],
          [
            "2",
            "김철수"
          ],
          [
            "3",
            "홍길동"
          ],
          [
            "4",
            "홍길동"
          ],
          [
            "5",
            "김철수"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "결과",
        "headers": [
          "ID",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "홍길동"
          ],
          [
            "2",
            "김철수"
          ]
        ]
      }
    ]
  },
  {
    "id": 10197,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 48,
    "title": "아래 SQL 과 실행 결과가 같은 SQL 은?",
    "options": [
      "SELECT M.*\nFROM   회원 M\nWHERE  M.회원ID NOT IN\n       (SELECT T.회원ID FROM 탈퇴 T);",
      "SELECT M.*\nFROM   회원 M\nWHERE  EXISTS\n       (SELECT 1 FROM 탈퇴 T\n        WHERE  T.회원ID = M.회원ID);",
      "SELECT M.*\nFROM   회원 M LEFT JOIN 탈퇴 T\n       ON T.회원ID = M.회원ID\nWHERE  T.회원ID IS NULL;",
      "SELECT M.*\nFROM   회원 M\nWHERE  M.회원ID <> ALL\n       (SELECT T.회원ID FROM 탈퇴 T);"
    ],
    "correctIndex": 2,
    "explanation": "주어진 SQL 은 탈퇴에 같은 회원ID 가 없는 회원, 곧 M001, M003, M005 를 돌려준다. 탈퇴의 NULL 행은 T.회원ID = M.회원ID 가 참이 되지 않아 결과에 영향이 없다. ③ 은 LEFT JOIN 으로 짝이 없는 회원의 T.회원ID 를 NULL 로 채운 뒤 그 행만 고르므로 같은 3 행이다. 정답은 ③번이다. ① NOT IN 과 ④ <> ALL 은 목록에 NULL 이 있으면 비교가 UNKNOWN 이 되어 0 행이다. ② EXISTS 는 반대로 탈퇴한 M002, M004 를 돌려준다. PostgreSQL 16 에서 ③ 은 M001, M003, M005, ①·④ 는 0 행, ② 는 M002, M004 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "회원ID",
          "회원명"
        ],
        "rows": [
          [
            "M001",
            "김철수"
          ],
          [
            "M002",
            "이영희"
          ],
          [
            "M003",
            "박민수"
          ],
          [
            "M004",
            "최지우"
          ],
          [
            "M005",
            "정하늘"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "탈퇴",
        "headers": [
          "회원ID",
          "탈퇴일",
          "사유"
        ],
        "rows": [
          [
            "M002",
            "2025-03-02",
            "이사"
          ],
          [
            "NULL",
            "2025-04-10",
            "NULL"
          ],
          [
            "M004",
            "2025-05-21",
            "기타"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT M.*\nFROM   회원 M\nWHERE  NOT EXISTS\n       (SELECT 'X'\n        FROM   탈퇴 T\n        WHERE  T.회원ID = M.회원ID);"
      }
    ]
  },
  {
    "id": 10198,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 49,
    "title": "아래 EMP 테이블에 대한 SQL 의 출력 레이블 가공으로 가장 적절한 CASE-GROUPING 조합은?",
    "options": [
      "GROUPING(DEPT) = 1 AND GROUPING(JOB) = 1 → '전체총계', GROUPING(JOB) = 1 → '부서별 소계'",
      "GROUPING(DEPT) = 0 AND GROUPING(JOB) = 0 → '전체총계', GROUPING(JOB) = 1 → '부서별 소계'",
      "GROUPING 함수는 CUBE 절과만 결합 가능하므로 ROLLUP 결과에 적용할 수 없다.",
      "GROUPING 함수는 ROLLUP 절과만 결합 가능하므로 CUBE·GROUPING SETS 결과에 적용할 수 없다."
    ],
    "correctIndex": 0,
    "explanation": "GROUPING(컬럼) 은 그 컬럼이 소계·총계 때문에 비어 있으면 1, 실제 값으로 묶인 행이면 0 이다. ROLLUP(DEPT, JOB) 결과에서 전체 총계 행은 GROUPING(DEPT) = 1, GROUPING(JOB) = 1 이고, 부서별 소계 행은 GROUPING(DEPT) = 0, GROUPING(JOB) = 1 이다. 그래서 둘 다 1 이면 '전체총계', JOB 만 1 이면 '부서별 소계' 로 붙이는 ① 이 맞다(CASE 는 위에서부터 판단하므로 총계 조건을 먼저 둔다). ② 는 둘 다 0 인 상세 행을 총계라고 붙였고, ③④ GROUPING 은 ROLLUP·CUBE·GROUPING SETS 어디서나 쓸 수 있다. ※ 복원 자료의 보기 ① 은 부서 소계 조건이 GROUPING(DEPT) = 1 로 되어 있어 소계 라벨이 붙지 않고, ELSE DEPT(숫자)와 문자 라벨이 섞여 Oracle 에서 타입 오류가 나므로 GROUPING(JOB) = 1, TO_CHAR(DEPT) 로 바로잡았다.",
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
            "CLERK",
            "2000"
          ],
          [
            "20",
            "MGR",
            "4500"
          ],
          [
            "20",
            "CLERK",
            "1500"
          ],
          [
            "30",
            "ANAL",
            "3000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT CASE\n         ( ? )\n         ELSE TO_CHAR(DEPT)\n       END AS DEPT_LBL,\n       SUM(SAL)\nFROM   EMP\nGROUP BY ROLLUP(DEPT, JOB);"
      }
    ]
  },
  {
    "id": 10199,
    "examSetId": "round-57",
    "examLabel": "제57회 (2025년 5월)",
    "round": 57,
    "subject": "2과목",
    "number": 50,
    "title": "아래 사원 테이블에 대한 SQL 의 실행 결과로 가장 적절한 것은?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 2,
    "explanation": "인라인 뷰 X 에서 각 사원에 부서별 최고 연봉이 매핑된다. Y 와 조인하면서 사원ID 가 같고 '본인 연봉 = 부서 최고 연봉' 조건까지 만족하는 행만 남는다. 부서 100은 002(강감찬, 3000), 200은 003(김유신, 4500), 300은 006(변사또, 4500) 이 반환된다. ① 은 부서 100 을 빠뜨렸고, ② 는 부서별 최저 연봉자를, ④ 는 부서 200 만 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "사원ID",
          "부서ID",
          "사원명",
          "연봉"
        ],
        "rows": [
          [
            "001",
            "100",
            "홍길동",
            "2500"
          ],
          [
            "002",
            "100",
            "강감찬",
            "3000"
          ],
          [
            "003",
            "200",
            "김유신",
            "4500"
          ],
          [
            "004",
            "200",
            "김선달",
            "3000"
          ],
          [
            "005",
            "200",
            "유학생",
            "2500"
          ],
          [
            "006",
            "300",
            "변사또",
            "4500"
          ],
          [
            "007",
            "300",
            "박문수",
            "3000"
          ]
        ],
        "caption": "사원 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT Y.사원ID, Y.부서ID,\n       Y.사원명, Y.연봉\nFROM   (SELECT 사원ID,\n               MAX(연봉) OVER (\n                 PARTITION BY 부서ID)\n               AS 최고연봉\n        FROM   사원) X,\n       사원 Y\nWHERE  X.사원ID = Y.사원ID\nAND    X.최고연봉 = Y.연봉;"
      }
    ],
    "optionReferences": [
      [
        {
          "type": "table",
          "headers": [
            "사원ID",
            "부서ID",
            "사원명",
            "연봉"
          ],
          "rows": [
            [
              "003",
              "200",
              "김유신",
              "4500"
            ],
            [
              "006",
              "300",
              "변사또",
              "4500"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "사원ID",
            "부서ID",
            "사원명",
            "연봉"
          ],
          "rows": [
            [
              "001",
              "100",
              "홍길동",
              "2500"
            ],
            [
              "005",
              "200",
              "유학생",
              "2500"
            ],
            [
              "007",
              "300",
              "박문수",
              "3000"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "사원ID",
            "부서ID",
            "사원명",
            "연봉"
          ],
          "rows": [
            [
              "002",
              "100",
              "강감찬",
              "3000"
            ],
            [
              "003",
              "200",
              "김유신",
              "4500"
            ],
            [
              "006",
              "300",
              "변사또",
              "4500"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "사원ID",
            "부서ID",
            "사원명",
            "연봉"
          ],
          "rows": [
            [
              "003",
              "200",
              "김유신",
              "4500"
            ]
          ]
        }
      ]
    ]
  }
];
