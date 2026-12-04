// Auto-generated from PDF + blog + scripts/authored/round-49.json
// 제49회 — 2023년 6월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_49: QuizQuestion[] = [
  {
    "id": 10550,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 1,
    "title": "아래 ㉠, ㉡ 처럼 테이블을 나눈 것은 각각 어느 정규화 단계인가? (순서대로)",
    "options": [
      "제1정규화, 제2정규화",
      "제2정규화, 제3정규화",
      "제3정규화, 제2정규화",
      "제2정규화, BCNF"
    ],
    "correctIndex": 1,
    "explanation": "㉠ 의 과목명은 기본키의 일부인 과목코드만으로 정해진다. 기본키 일부에 종속된 속성을 떼어 내는 것은 부분 함수 종속을 없애는 제2정규화다. ㉡ 은 기본키가 사번 하나라 부분 종속이 생길 수 없다. 대신 사번 → 부서코드 → 부서명 처럼 키가 아닌 속성을 거쳐 종속되는 이행 함수 종속이 있어, 이를 떼어 내는 제3정규화다. 정답은 ②번이다. ① 은 다중값이 없는데 제1정규화로 본 것, ③ 은 두 경우를 바꿔 본 것, ④ 는 키가 아닌 속성이 결정자라는 점만 보고 BCNF 로 본 것이다(이행 종속을 없애는 단계가 먼저인 제3정규화다).",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 수강(학번, 과목코드, 성적, 과목명)\n    기본키: 학번 + 과목코드\n    → 수강(학번, 과목코드, 성적)\n    → 과목(과목코드, 과목명)\n㉡ 사원(사번, 이름, 부서코드, 부서명)\n    기본키: 사번\n    → 사원(사번, 이름, 부서코드)\n    → 부서(부서코드, 부서명)"
      }
    ]
  },
  {
    "id": 10551,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 2,
    "title": "아래 세 속성이 모두 같은 규칙을 따르게 하려 한다. 규칙을 한 번 정의해 두고 여러 속성에 함께 적용하는 것은?",
    "options": [
      "관계",
      "식별자",
      "도메인",
      "인스턴스"
    ],
    "correctIndex": 2,
    "explanation": "도메인은 속성이 가질 수 있는 값의 범위(데이터 타입·길이·허용 값·NULL 여부)를 정의한 것이다. 표의 세 속성은 엔터티는 다르지만 같은 규칙을 따르므로, '수량' 도메인 하나를 정의해 세 속성에 붙이면 규칙이 한곳에서 관리된다. 정답은 ③번이다. ① 관계는 엔터티와 엔터티 사이의 연관이다. ② 식별자는 인스턴스를 하나씩 구별하는 속성이다. ④ 인스턴스는 엔터티에 속한 개별 행(예: 주문상세 한 건)이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "속성 정의서 (일부)",
        "headers": [
          "엔터티",
          "속성",
          "타입",
          "최솟값",
          "NULL"
        ],
        "rows": [
          [
            "주문상세",
            "주문수량",
            "NUMBER(5)",
            "0",
            "불가"
          ],
          [
            "재고",
            "재고수량",
            "NUMBER(5)",
            "0",
            "불가"
          ],
          [
            "입고",
            "입고수량",
            "NUMBER(5)",
            "0",
            "불가"
          ]
        ]
      }
    ]
  },
  {
    "id": 10552,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 3,
    "title": "학생 엔터티에서 학번만으로 모든 학생이 구별되는데, 주식별자를 '학번 + 이름' 으로 정했다. 이 주식별자가 어긴 특성은?",
    "options": [
      "대표성",
      "유일성",
      "최소성",
      "불변성"
    ],
    "correctIndex": 2,
    "explanation": "최소성은 주식별자를 이루는 속성이 유일성을 만족하는 데 꼭 필요한 만큼만 있어야 한다는 특성이다. 학번만으로 이미 모든 행이 구별되므로 이름을 더한 '학번 + 이름' 은 이름을 빼도 유일성이 유지되어 최소성을 어긴다. 정답은 ③번이다. 학번 + 이름 은 여전히 모든 학생을 구별하므로 유일성은 만족하고(②), 대표성(①)·불변성(④)과도 관계가 없다. 이름은 김처럼 겹칠 수 있어 혼자서는 식별자가 될 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "학생",
        "headers": [
          "학번",
          "이름",
          "학과"
        ],
        "rows": [
          [
            "2501",
            "김",
            "컴공"
          ],
          [
            "2502",
            "이",
            "경영"
          ],
          [
            "2503",
            "김",
            "컴공"
          ]
        ]
      }
    ]
  },
  {
    "id": 10553,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 4,
    "title": "아래 ERD 해석 중 옳지 않은 것은? (IE 표기법)",
    "options": [
      "담당 과목이 없는 교수가 있을 수 있다.",
      "학생은 반드시 한 과목 이상을 수강해야 한다.",
      "수강생이 없는 과목은 존재할 수 없다.",
      "학과에 소속되지 않은 학생이 있을 수 있다."
    ],
    "correctIndex": 2,
    "explanation": "관계선 끝의 기호는 그 끝에 붙은 엔터티가 상대 한 건당 몇 개 올 수 있는지를 나타낸다. 세로선(|)은 반드시 있어야 한다는 뜻, 동그라미(o)는 없어도 된다는 뜻, 까마귀발은 여러 개라는 뜻이다. 과목과 수강 사이에서 수강 쪽 끝이 o{ 이므로 한 과목에 수강이 0건일 수 있어, 수강생이 없는 과목도 존재할 수 있다. 그래서 ③ 이 옳지 않다. ① 교수와 과목 사이의 과목 쪽 끝이 o{ 라 담당 과목이 없는 교수가 있을 수 있다. ② 학생과 수강 사이의 수강 쪽 끝이 |{ 라 학생은 수강을 한 건 이상 가져야 한다. ④ 학과와 학생 사이의 학과 쪽 끝이 |o 라 학과에 속하지 않은 학생도 있을 수 있다. 수강은 학생과 과목의 M:N 관계를 풀기 위해 둔 엔터티다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "학과·학생·수강·과목·교수 ERD",
        "mermaid": "erDiagram\n    학과 |o..o{ 학생 : \"소속\"\n    학생 ||--|{ 수강 : \"신청\"\n    과목 ||--o{ 수강 : \"개설\"\n    교수 ||..o{ 과목 : \"담당\"\n    학생 {\n        string 학번 PK\n        string 학과코드 FK\n    }\n    수강 {\n        string 학번 PK,FK\n        string 과목코드 PK,FK\n        string 수강학기 PK\n    }\n    과목 {\n        string 과목코드 PK\n        string 교수번호 FK\n    }"
      }
    ]
  },
  {
    "id": 10554,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 5,
    "title": "도메인 '점수' 를 정의할 때 도메인에 함께 정할 수 있는 항목만 모두 고른 것은?",
    "options": [
      "㉠, ㉡",
      "㉠, ㉡, ㉢",
      "㉠, ㉡, ㉢, ㉣",
      "㉠, ㉡, ㉢, ㉤"
    ],
    "correctIndex": 3,
    "explanation": "도메인은 속성이 가질 수 있는 값의 범위로, 데이터 타입과 길이, 허용 값의 범위(CHECK), NULL 허용 여부, 기본값까지 정할 수 있다. 같은 도메인을 쓰는 속성은 이 규칙을 모두 따른다. 외래키는 값의 범위가 아니라 테이블 사이의 관계(참조 무결성)를 정하는 제약이라 도메인에 들지 않는다. 정답은 ④번이다. ①·② 는 NULL 허용 여부나 기본값을 빠뜨린 것, ③ 은 외래키까지 도메인으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 데이터 타입과 길이 (NUMBER(3))\n㉡ 허용 범위 (0 이상 100 이하)\n㉢ NULL 허용 여부\n㉣ 학생 테이블의 학번을 참조하는 외래키\n㉤ 기본값 (0)"
      }
    ]
  },
  {
    "id": 10555,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 6,
    "title": "아래 ERD 에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "주문상품의 주식별자는 주문과 상품의 주식별자를 모두 물려받은 복합 식별자다.",
      "주문은 고객과 비식별자 관계라 고객번호가 주문의 주식별자에 들어가지 않는다.",
      "배송은 주문과 식별자 관계라 주문 없이 배송만 존재할 수 없다.",
      "고객과 주문을 식별자 관계로 바꾸면 주문의 주식별자는 (고객번호, 주문번호)가 되고, 주문상품의 주식별자는 지금처럼 두 속성 그대로다."
    ],
    "correctIndex": 3,
    "explanation": "식별자 관계(실선)는 부모의 주식별자가 자식의 주식별자에 들어가고, 비식별자 관계(점선)는 일반 속성(FK)으로만 들어간다. 고객과 주문을 식별자 관계로 바꾸면 주문의 주식별자는 (고객번호, 주문번호)가 되고, 주문과 식별자 관계인 주문상품도 이를 물려받아 (고객번호, 주문번호, 상품코드) 세 속성이 된다. 주문상품이 그대로 두 속성이라는 ④ 가 옳지 않다. 식별자 관계만으로 이어 가면 아래로 내려갈수록 주식별자 속성이 늘어나 조인 조건이 길어지는데, 이것이 비식별자 관계를 쓰는 이유 중 하나다. ① 주문상품은 주문·상품과 모두 실선이라 두 부모의 주식별자를 합친 복합 식별자다. ② 고객과 주문은 점선이라 고객번호는 주문의 일반 속성(FK)이다. ③ 배송은 주문번호를 주식별자로 물려받으므로 주문 없이 존재할 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상품·상품·배송 ERD",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"한다\"\n    주문 ||--|{ 주문상품 : \"포함\"\n    상품 ||--o{ 주문상품 : \"대상\"\n    주문 ||--o| 배송 : \"배송\"\n    고객 {\n        string 고객번호 PK\n        string 고객명\n    }\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK\n        date 주문일자\n    }\n    주문상품 {\n        string 주문번호 PK,FK\n        string 상품코드 PK,FK\n        int 수량\n    }\n    상품 {\n        string 상품코드 PK\n        string 상품명\n    }\n    배송 {\n        string 주문번호 PK,FK\n        date 배송일자\n    }"
      }
    ]
  },
  {
    "id": 10556,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 7,
    "title": "아래 주문 테이블의 속성을 특성(기본·설계·파생 속성)으로 나눌 때 설계 속성만 모두 고른 것은?",
    "options": [
      "주문번호, 주문금액",
      "주문번호, 상태코드",
      "상태코드, 주문금액",
      "주문번호, 주문일자, 상태코드"
    ],
    "correctIndex": 1,
    "explanation": "기본 속성은 업무에 원래 있는 값, 설계 속성은 업무에는 없지만 모델링하면서 규칙을 세우려고 새로 만든 값, 파생 속성은 다른 속성으로 계산해 얻는 값이다. 주문서에 원래 있는 주문일자·상품명·수량·단가는 기본 속성이고, 주문금액은 계산 값이라 파생 속성이다. 시스템이 새로 붙이는 주문번호와, 상태를 코드로 정한 상태코드는 설계 속성이다. 정답은 ②번이다. ①·③ 은 계산 값을 설계 속성으로 본 것, ④ 는 주문서에 있는 날짜까지 설계 속성으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "주문번호: 시스템이 날짜 + 일련번호로 붙인다.\n주문일자, 상품명, 수량, 단가: 주문서에 적힌 값이다.\n주문금액: 수량 × 단가 로 계산해 저장한다.\n상태코드: 01 접수, 02 배송, 03 완료 로 정해 쓴다."
      }
    ]
  },
  {
    "id": 10557,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 8,
    "title": "아래 쇼핑몰 ERD 에서 발생 시점에 따른 행위 엔터티와 그 근거를 바르게 짝지은 것은?",
    "options": [
      "회원 — 부모 엔터티 없이 생기고 주문의 부모가 된다.",
      "상품 — 상품분류라는 부모 엔터티에서 생긴다.",
      "주문상세 — 주문과 상품 두 부모에서 생기고, 주문할 때마다 행이 늘어난다.",
      "상품분류 — 행이 거의 늘지 않고 내용도 잘 바뀌지 않는다."
    ],
    "correctIndex": 2,
    "explanation": "행위 엔터티는 두 개 이상의 부모 엔터티에서 업무 행위의 결과로 생기며, 내용이 자주 바뀌거나 데이터가 계속 늘어난다. 주문상세는 주문과 상품 두 부모에서 생기고 주문마다 쌓이므로 행위 엔터티다. 정답은 ③번이다. ① 회원과 ④ 상품분류는 다른 엔터티 없이 먼저 존재하는 기본 엔터티의 특징이다. ② 상품은 부모가 하나(상품분류)이고 주문상세의 부모가 되므로 행위 엔터티의 근거가 되지 않는다. 주문은 회원에서 생겨 주문상세의 부모가 되는 중심 엔터티다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "쇼핑몰 ERD",
        "mermaid": "erDiagram\n    회원 ||..o{ 주문 : \"주문함\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    상품 ||..o{ 주문상세 : \"담김\"\n    상품분류 ||..o{ 상품 : \"분류\""
      }
    ]
  },
  {
    "id": 10558,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 9,
    "title": "아래 엔터티별 주식별자 ㉠~㉣ 중 본질식별자만 모두 고른 것은?",
    "options": [
      "㉠",
      "㉠, ㉡",
      "㉠, ㉡, ㉢",
      "㉠, ㉢, ㉣"
    ],
    "correctIndex": 2,
    "explanation": "본질식별자는 업무에서 원래 만들어져 쓰이는 식별자이고, 인조식별자는 업무와 상관없이 구별하려고 시스템이 새로 붙인 식별자다. ISBN, 사업자등록번호, 차대번호는 모두 업무 세계에서 이미 정해져 쓰이는 번호라 본질식별자다. 게시글 번호는 DB 가 순서대로 붙인 값이라 인조식별자다. 정답은 ③번이다. ①·② 는 외부 기관이 정한 번호까지 인조로 본 것, ④ 는 자동 증가 번호를 본질식별자로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 도서.ISBN\n㉡ 거래처.사업자등록번호\n㉢ 차량.차대번호\n㉣ 게시글.글번호 (DB 가 글을 저장할 때 1씩 올려 붙인다)"
      }
    ]
  },
  {
    "id": 10559,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "1과목",
    "number": 10,
    "title": "아래 데이터처럼 한 부서에는 사원이 여러 명 있을 수 있고, 사원은 한 부서에만 속한다. 이 업무 규칙이 정하는 관계의 요소는?",
    "options": [
      "관계선택사양(Optionality)",
      "관계차수(Cardinality)",
      "관계명(Relationship Name)",
      "관계속성(Relationship Attribute)"
    ],
    "correctIndex": 1,
    "explanation": "관계차수(Cardinality) 는 한 엔터티의 인스턴스 하나에 다른 엔터티의 인스턴스가 몇 개 대응하는지(1:1, 1:M, M:N) 를 정한다. D10 영업부에 김민수·이서연 두 명이 있듯 부서 하나에 사원이 여럿, 사원 하나는 부서 하나이므로 부서:사원 = 1:M 이다. 정답은 ②번이다. ① 관계선택사양은 관계가 반드시 있어야 하는지(필수/선택), 예를 들어 사원 없는 부서를 허용하는지를 정한다. ③ 관계명은 관계를 부르는 이름(예: 소속된다) 이다. ④ 관계속성은 관계 자체가 갖는 속성으로, 관계의 요소(관계명·차수·선택사양) 에 들지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "부서",
        "headers": [
          "부서코드",
          "부서명",
          "위치"
        ],
        "rows": [
          [
            "D10",
            "영업부",
            "서울"
          ],
          [
            "D20",
            "개발부",
            "판교"
          ],
          [
            "D30",
            "인사부",
            "서울"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사원번호",
          "이름",
          "부서코드"
        ],
        "rows": [
          [
            "1001",
            "김민수",
            "D10"
          ],
          [
            "1002",
            "이서연",
            "D10"
          ],
          [
            "1003",
            "박지훈",
            "D20"
          ],
          [
            "1004",
            "최유진",
            "D20"
          ],
          [
            "1005",
            "정하늘",
            "D30"
          ]
        ]
      }
    ]
  },
  {
    "id": 10560,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 11,
    "title": "아래 PLAYER 테이블에 SQL 을 실행했을 때 출력되는 선수명 순서로 옳은 것은?",
    "options": [
      "김, 박, 이, 최",
      "박, 김, 이, 최",
      "이, 박, 김, 최",
      "박, 이, 김, 최"
    ],
    "correctIndex": 1,
    "explanation": "ORDER BY 의 숫자는 SELECT 목록의 순서를 뜻해, 2 는 팀명, 3 은 연봉이다. 정렬 방향은 칼럼마다 따로 정하므로 팀명은 오름차순(기본값), 연봉만 내림차순이다. 팀 A 의 박(500)·김(300), 팀 B 의 이(500)·최(100) 순서가 되어 박, 김, 이, 최 다. 정답은 ②번이다. ① 은 DESC 가 연봉에도 적용되지 않는다고 본 것, ③ 은 DESC 가 팀명에도 적용된다고 본 것, ④ 는 연봉을 먼저 정렬한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "PLAYER",
        "headers": [
          "선수명",
          "팀명",
          "연봉"
        ],
        "rows": [
          [
            "김",
            "A",
            "300"
          ],
          [
            "이",
            "B",
            "500"
          ],
          [
            "박",
            "A",
            "500"
          ],
          [
            "최",
            "B",
            "100"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 선수명, 팀명, 연봉\nFROM   PLAYER\nORDER  BY 2, 3 DESC;"
      }
    ]
  },
  {
    "id": 10561,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 12,
    "title": "아래 명령 ㉠~㉤ 중 DDL 만 모두 고른 것은?",
    "options": [
      "㉠, ㉡",
      "㉡, ㉢, ㉤",
      "㉠, ㉢, ㉤",
      "㉠, ㉡, ㉤"
    ],
    "correctIndex": 3,
    "explanation": "DDL 은 객체의 구조나 정의를 다루는 명령이다. 이름을 바꾸는 RENAME(㉠), 테이블을 비우고 저장 공간까지 초기화하는 TRUNCATE(㉡), 객체에 설명을 다는 COMMENT(㉤)가 DDL 이다. MERGE(㉢)는 행을 넣거나 고치는 DML 이고, SAVEPOINT(㉣)는 트랜잭션 안의 지점을 표시하는 TCL 이다. 정답은 ④번이다. TRUNCATE 는 행을 지우지만 DELETE 와 달리 DDL 이라 자동 COMMIT 되고 ROLLBACK 할 수 없다는 점이 자주 나온다. ① 은 COMMENT 를, ②·③ 은 MERGE 를 잘못 분류한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ RENAME 주문 TO 주문_old\n㉡ TRUNCATE TABLE 로그\n㉢ MERGE INTO 재고 USING 입고 …\n㉣ SAVEPOINT S1\n㉤ COMMENT ON TABLE 주문 IS '주문 정보'"
      }
    ]
  },
  {
    "id": 10562,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 13,
    "title": "T 테이블에 ID 가 1, 값이 100 인 행 하나가 있다. 두 세션이 아래 순서로 실행할 때 ㉠, ㉡, ㉢ 의 결과로 옳은 것은? (Oracle 기본 설정)",
    "options": [
      "200, 200, 210",
      "100, 100, 110",
      "100, 200, 200",
      "100, 200, 210"
    ],
    "correctIndex": 3,
    "explanation": "COMMIT 하지 않은 변경은 다른 세션에서 보이지 않는다. 그래서 ㉠ 시점의 세션2 는 변경 전 값 100 을 읽는다. 세션1 이 COMMIT 한 뒤에는 변경이 확정되어 ㉡ 은 200 이다. 세션2 가 200 에 10 을 더해 COMMIT 했으므로 ㉢ 에서 세션1 은 210 을 읽는다. 정답은 ④번이다. ① 은 커밋 전 변경도 보인다고 본 것, ② 는 세션2 가 처음 읽은 값만 계속 본다고 본 것, ③ 은 다른 세션이 커밋한 변경이 세션1 에 안 보인다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- 세션1\nUPDATE T SET 값 = 200 WHERE ID = 1;\n-- 세션2\nSELECT 값 FROM T WHERE ID = 1;   -- ㉠\n-- 세션1\nCOMMIT;\n-- 세션2\nSELECT 값 FROM T WHERE ID = 1;   -- ㉡\nUPDATE T SET 값 = 값 + 10 WHERE ID = 1;\nCOMMIT;\n-- 세션1\nSELECT 값 FROM T WHERE ID = 1;   -- ㉢"
      }
    ]
  },
  {
    "id": 10563,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 14,
    "title": "아래 EMP 에 대한 계층형 쿼리와 그 결과를 바르게 설명한 것은? (Oracle 기준)",
    "options": [
      "START WITH MANAGER_NO IS NULL CONNECT BY PRIOR EMP_NO = MANAGER_NO — KING 부터 아래로 4행, LEVEL 은 최대 3",
      "START WITH MANAGER_NO IS NULL CONNECT BY PRIOR MANAGER_NO = EMP_NO — KING 부터 아래로 4행",
      "START WITH EMP_NO = 3 CONNECT BY PRIOR EMP_NO = MANAGER_NO — SCOTT 부터 위로 KING 까지 3행",
      "START WITH MANAGER_NO = 1 CONNECT BY PRIOR EMP_NO = MANAGER_NO — KING 을 포함해 4행"
    ],
    "correctIndex": 0,
    "explanation": "PRIOR 가 붙은 쪽이 이미 찾은(부모) 행이다. PRIOR EMP_NO = MANAGER_NO 는 앞 행의 사원번호를 관리자로 둔 행을 찾아 아래로 내려가는 순방향이다. KING(1) → JONES·BLAKE(2) → SCOTT(3) 으로 4행, LEVEL 최대 3 이다. 정답은 ①번이다. ② 는 역방향이라 KING 의 관리자를 찾는데 없으므로 KING 1행뿐이다. ③ 은 순방향이라 SCOTT 아래를 찾는데 부하가 없어 1행이다. ④ 는 시작 행이 MANAGER_NO = 1 인 JONES, BLAKE 라 KING 은 빠지고 SCOTT 까지 3행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMP_NO",
          "ENAME",
          "MANAGER_NO"
        ],
        "rows": [
          [
            "1",
            "KING",
            "NULL"
          ],
          [
            "2",
            "JONES",
            "1"
          ],
          [
            "3",
            "SCOTT",
            "2"
          ],
          [
            "4",
            "BLAKE",
            "1"
          ]
        ]
      }
    ]
  },
  {
    "id": 10564,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 15,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 P, Q, R 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "3, 65, 35",
      "2, 65, 43",
      "2, 65, 35",
      "2, 65, 34"
    ],
    "correctIndex": 2,
    "explanation": "P: NULLIF(A, B) 는 A 와 B 가 같으면 NULL, 다르면 A 를 돌려준다. 행별로 10, NULL(A 가 NULL), NULL(30 = 30), NULL, 5 이고 COUNT 는 NULL 을 빼 2 다. Q: COALESCE(A, B) 는 10, 20, 30, NULL, 5 이고 SUM 은 NULL 을 빼 65 다. R: NVL2(A, B, -1) 은 A 가 NULL 이 아니면 B, NULL 이면 -1 이다. 행별로 NULL(A 는 있고 B 가 NULL), -1, 30, -1, 7 이라 합은 35 다. 2, 65, 35 다. 정답은 ③번이다. ① 은 NULLIF(NULL, 20) 이 20 이 된다고 보았다. ② 는 NVL2 가 A 가 있으면 A 를 돌려준다고 보았다. ④ 는 NVL2 의 결과로 고른 B 가 NULL 이면 -1 로 바뀐다고 보았다. PostgreSQL 16 에서 NVL2 를 CASE 로 바꿔 실행한 결과도 2, 65, 35 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "A",
          "B"
        ],
        "rows": [
          [
            "10",
            "NULL"
          ],
          [
            "NULL",
            "20"
          ],
          [
            "30",
            "30"
          ],
          [
            "NULL",
            "NULL"
          ],
          [
            "5",
            "7"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(NULLIF(A, B))      AS P,\n       SUM(COALESCE(A, B))       AS Q,\n       SUM(NVL2(A, B, -1))       AS R\nFROM   T;"
      }
    ]
  },
  {
    "id": 10565,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 16,
    "title": "아래 SQL 의 실행 결과로 옳은 것은? (Oracle 기준, 출력 순서대로)",
    "options": [
      "100, 999, NULL",
      "999, 100, NULL",
      "999, 100",
      "NULL, 999, 100"
    ],
    "correctIndex": 1,
    "explanation": "GROUP BY 는 NULL 도 하나의 그룹으로 묶는다. ID 별 건수는 100 이 2, 200 이 3, 999 가 2, NULL 이 2 라 HAVING COUNT(*) = 2 를 통과하는 그룹은 100, 999, NULL 이다. 정렬 키는 999 면 0, 아니면 ID 그대로인데, NULL 행은 ID = 999 비교가 UNKNOWN 이라 ELSE 로 가서 키도 NULL 이다. Oracle 은 오름차순에서 NULL 을 맨 뒤에 두므로 999(0) → 100(100) → NULL 순이다(②). ① 은 CASE 식을 무시하고 ID 로 정렬한 결과, ③ 은 NULL 그룹이 GROUP BY 에서 빠진다고 본 결과, ④ 는 NULL 이 오름차순 맨 앞에 온다고 본 결과(SQL Server 방식)다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL 테이블",
        "headers": [
          "ID",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "100",
            "가",
            "1"
          ],
          [
            "100",
            "나",
            "2"
          ],
          [
            "200",
            "다",
            "3"
          ],
          [
            "200",
            "라",
            "4"
          ],
          [
            "200",
            "마",
            "5"
          ],
          [
            "999",
            "바",
            "6"
          ],
          [
            "999",
            "사",
            "7"
          ],
          [
            "NULL",
            "아",
            "8"
          ],
          [
            "NULL",
            "자",
            "9"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID FROM TBL\nGROUP BY ID\nHAVING COUNT(*) = 2\nORDER BY (CASE WHEN ID = 999 THEN 0\n               ELSE ID END);"
      }
    ]
  },
  {
    "id": 10566,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 17,
    "title": "아래 두 테이블에 대해 Oracle 에서 오류가 발생하는 SQL 은?",
    "options": [
      "SELECT * FROM TEAM A JOIN STADIUM B ON A.ID = B.ID;",
      "SELECT ID, A.COL1 FROM TEAM A JOIN STADIUM B USING (ID);",
      "SELECT * FROM TEAM A NATURAL JOIN STADIUM B;",
      "SELECT A.ID FROM TEAM A JOIN STADIUM B USING (ID);"
    ],
    "correctIndex": 3,
    "explanation": "USING 이나 NATURAL JOIN 으로 묶은 칼럼은 두 테이블의 칼럼이 하나로 합쳐지므로 Oracle 에서는 테이블 별칭을 붙일 수 없다. ④ 의 A.ID 는 오류다(ORA-25154). 정답은 ④번이다. ② 는 USING 칼럼 ID 에 별칭을 붙이지 않았고, COL1 은 USING 칼럼이 아니라 A.COL1 처럼 별칭을 붙여도 된다. ③ 은 이름이 같은 ID 하나로 조인한다. ① 은 ON 절의 일반 조인이다. PostgreSQL 은 USING 칼럼에도 별칭을 허용해 ④ 가 실행된다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TEAM",
        "headers": [
          "ID",
          "COL1"
        ],
        "rows": [
          [
            "1",
            "A"
          ],
          [
            "2",
            "B"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "STADIUM",
        "headers": [
          "ID",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "A"
          ],
          [
            "2",
            "B"
          ]
        ]
      }
    ]
  },
  {
    "id": 10567,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 18,
    "title": "아래 SQL 에서 매니저의 연봉이 3,000 이하인 결과를 조회하는 SQL 이 아닌 것은?",
    "options": [
      "SELECT A.* FROM EMP A WHERE EXISTS (SELECT 1 FROM EMP B WHERE A.MGR_NO = B.EMP_NO AND B.SAL <= 3000);",
      "SELECT A.* FROM EMP A WHERE A.MGR_NO IN (SELECT B.EMP_NO FROM EMP B WHERE B.SAL <= 3000);",
      "SELECT A.* FROM EMP A INNER JOIN EMP B ON A.MGR_NO = B.EMP_NO WHERE B.SAL <= 3000;",
      "SELECT A.* FROM EMP A WHERE NOT EXISTS (SELECT 1 FROM EMP B WHERE A.MGR_NO = B.EMP_NO AND B.SAL > 3000);"
    ],
    "correctIndex": 3,
    "explanation": "①②③ 은 사원의 매니저 행(B)을 찾아 그 매니저의 SAL 이 3,000 이하인 사원만 남긴다. KING 의 SAL 이 5000 이라 KING 을 매니저로 둔 SMITH·ALLEN·JONES·FORD 는 빠지고, 매니저가 JONES(2800)인 WARD 한 명만 나온다. ④ 의 NOT EXISTS 는 'SAL 이 3,000 을 넘는 매니저가 없는' 사원을 찾는다. 매니저가 아예 없는 KING 도 서브쿼리 결과가 0건이라 조건을 통과하므로, 결과가 KING, WARD 두 명이 된다. 그래서 ④ 만 결과가 다르다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMP_NO",
          "ENAME",
          "MGR_NO",
          "SAL"
        ],
        "rows": [
          [
            "7001",
            "KING",
            "NULL",
            "5000"
          ],
          [
            "7002",
            "SMITH",
            "7001",
            "1000"
          ],
          [
            "7003",
            "ALLEN",
            "7001",
            "1500"
          ],
          [
            "7004",
            "WARD",
            "7005",
            "2500"
          ],
          [
            "7005",
            "JONES",
            "7001",
            "2800"
          ],
          [
            "7006",
            "FORD",
            "7001",
            "3500"
          ]
        ]
      },
      {
        "type": "sql",
        "caption": "가",
        "code": "SELECT A.EMP_NO, A.ENAME\nFROM   EMP A\nWHERE  EXISTS\n       (SELECT 'X' FROM EMP B\n         WHERE A.MGR_NO = B.EMP_NO\n           AND B.SAL <= 3000);"
      },
      {
        "type": "sql",
        "caption": "나",
        "code": "SELECT A.EMP_NO, A.ENAME\nFROM   EMP A\nWHERE  A.MGR_NO IN\n       (SELECT B.EMP_NO FROM EMP B\n         WHERE B.SAL <= 3000);"
      },
      {
        "type": "sql",
        "caption": "다",
        "code": "SELECT A.EMP_NO, A.ENAME\nFROM   EMP A\n       INNER JOIN EMP B\n         ON A.MGR_NO = B.EMP_NO\nWHERE  B.SAL <= 3000;"
      },
      {
        "type": "sql",
        "caption": "라",
        "code": "SELECT A.EMP_NO, A.ENAME\nFROM   EMP A\nWHERE  NOT EXISTS\n       (SELECT 'X' FROM EMP B\n         WHERE A.MGR_NO = B.EMP_NO\n           AND B.SAL > 3000);"
      }
    ]
  },
  {
    "id": 10568,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 19,
    "title": "아래 T1, T2 테이블에 SQL ㉠, ㉡ 을 실행했을 때 결과로 옳은 것은? ('(A, B)' 형식)",
    "options": [
      "㉠ (1, X)\n㉡ (2, Y), (3, Z), (4, NULL), (5, W)",
      "㉠ (1, X), (4, NULL)\n㉡ (5, W)",
      "㉠ (1, X)\n㉡ 결과 없음",
      "㉠ (1, X)\n㉡ (5, W)"
    ],
    "correctIndex": 3,
    "explanation": "다중 칼럼 비교는 모든 칼럼이 같아야 '같다', 한 칼럼이라도 확실히 다르면 '다르다' 이고, NULL 이 섞여 확정이 안 되면 UNKNOWN 이다. ㉠ IN 은 T2 에 확실히 같은 행이 있어야 한다. (1, X) 만 해당한다. (2, Y)·(3, Z)·(4, NULL) 은 NULL 이 섞인 비교가 UNKNOWN 이라 빠진다. ㉡ NOT IN 은 T2 의 모든 행과 확실히 달라야 한다. (2, Y) 는 (2, NULL) 과, (3, Z) 는 (NULL, Z) 와, (4, NULL) 은 (4, W)·(4, NULL) 과의 비교가 UNKNOWN 이라 빠진다. (5, W) 는 모든 행과 A 또는 B 가 확실히 달라 남는다. 정답은 ④번이다. ① 은 UNKNOWN 을 '다르다' 로 보았다. ② 는 NULL 끼리 같다고 보아 (4, NULL) 을 넣었다. ③ 은 T2 에 NULL 이 있으면 NOT IN 이 늘 0 행이라고 보았다(다른 칼럼이 확실히 다르면 남는다). PostgreSQL 16 에서 실행한 결과도 ㉠ (1, X), ㉡ (5, W) 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "A",
          "B"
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
            "3",
            "Z"
          ],
          [
            "4",
            "NULL"
          ],
          [
            "5",
            "W"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "A",
          "B"
        ],
        "rows": [
          [
            "1",
            "X"
          ],
          [
            "2",
            "NULL"
          ],
          [
            "4",
            "W"
          ],
          [
            "NULL",
            "Z"
          ],
          [
            "4",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT A, B FROM T1\nWHERE  (A, B) IN\n       (SELECT A, B FROM T2);\n-- ㉡\nSELECT A, B FROM T1\nWHERE  (A, B) NOT IN\n       (SELECT A, B FROM T2);"
      }
    ]
  },
  {
    "id": 10569,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 20,
    "title": "아래 주문 테이블에 대한 SQL ㉠, ㉡ 의 결과 행 수로 옳은 것은?",
    "options": [
      "8, 7",
      "7, 8",
      "8, 8",
      "10, 10"
    ],
    "correctIndex": 0,
    "explanation": "ROLLUP(X, Y) 는 (X, Y) 별 집계, X 별 소계, 전체 합계를 만든다. 칼럼 순서에 따라 소계의 기준이 달라진다. ㉠ 은 (회원, 상품) 조합 4행 + 회원별 소계 3행(A·B·C) + 합계 1행 = 8행이다. ㉡ 은 (상품, 회원) 조합 4행 + 상품별 소계 2행(P1·P2) + 합계 1행 = 7행이다. 정답은 ①번이다. ② 는 두 결과를 바꿔 본 것, ③ 은 ROLLUP 의 칼럼 순서가 결과에 영향이 없다고 본 것, ④ 는 회원별·상품별 소계를 모두 만드는 CUBE 로 계산한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "회원",
          "상품",
          "금액"
        ],
        "rows": [
          [
            "A",
            "P1",
            "10"
          ],
          [
            "A",
            "P2",
            "20"
          ],
          [
            "B",
            "P1",
            "30"
          ],
          [
            "C",
            "P1",
            "40"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 회원, 상품, SUM(금액)\nFROM   주문\nGROUP  BY ROLLUP(회원, 상품);\n-- ㉡\nSELECT 회원, 상품, SUM(금액)\nFROM   주문\nGROUP  BY ROLLUP(상품, 회원);"
      }
    ]
  },
  {
    "id": 10570,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 21,
    "title": "아래 학생 테이블에서 SQL 의 ㉮ 자리에 ㉠, ㉡, ㉢ 을 각각 넣었을 때 결과 행 수를 차례대로 나열한 것은?",
    "options": [
      "7, 7, 5",
      "8, 7, 5",
      "7, 8, 5",
      "7, 8, 7"
    ],
    "correctIndex": 2,
    "explanation": "(학과, 학년) 조합은 CS-1, CS-2, CS-3, EE-1 의 4개다(학번 1 과 5 는 같은 조합). ㉠ 은 (학과, 학년) 4행 + 학과 소계 2행(CS, EE) + 전체 1행 = 7행이다. ㉡ 은 순서가 바뀌어 (학년, 학과) 4행 + 학년 소계 3행(1, 2, 3학년) + 전체 1행 = 8행이다. 같은 칼럼이라도 ROLLUP 은 앞에 쓴 칼럼 기준으로 소계를 내므로 순서에 따라 결과가 달라진다. ㉢ GROUPING SETS(학과, 학년) 은 학과별 2행과 학년별 3행만 내고 상세 행과 전체 합계는 없어 5행이다. 정답은 ③번이다. ① 은 ROLLUP 의 순서가 결과에 영향이 없다고 본 것, ② 는 두 순서의 소계를 바꿔 센 것, ④ 는 GROUPING SETS 도 ROLLUP 처럼 전체 합계와 상세 행을 낸다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "학생",
        "headers": [
          "학번",
          "학과",
          "학년"
        ],
        "rows": [
          [
            "1",
            "CS",
            "1"
          ],
          [
            "2",
            "CS",
            "2"
          ],
          [
            "3",
            "CS",
            "3"
          ],
          [
            "4",
            "EE",
            "1"
          ],
          [
            "5",
            "CS",
            "1"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 학과, 학년, COUNT(*)\nFROM 학생\nGROUP BY ㉮;"
      },
      {
        "type": "text",
        "content": "㉠ ROLLUP(학과, 학년)\n㉡ ROLLUP(학년, 학과)\n㉢ GROUPING SETS(학과, 학년)"
      }
    ]
  },
  {
    "id": 10571,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 22,
    "title": "아래 T 테이블에 대한 두 SQL 의 결과로 옳은 것은?",
    "options": [
      "(가) 출력 없음(공집합), (나) 0 한 행",
      "(가) 0 한 행, (나) 출력 없음(공집합)",
      "(가)·(나) 모두 출력 없음",
      "(가)·(나) 모두 0 한 행"
    ],
    "correctIndex": 0,
    "explanation": "(가) 는 GROUP BY 가 있다. ID 별 그룹은 A 2건, B 2건, C 1건, NULL 1건으로 모두 3 이하라 HAVING 을 통과하는 그룹이 하나도 없고, 그룹이 없으니 출력 행도 없다(공집합). (나) 는 GROUP BY 없이 테이블 전체를 한 덩어리로 집계한다. WHERE 를 통과한 행이 0건이어도 전체 집계는 항상 한 행을 만들고 COUNT(*) 는 0 이다. 그래서 ① 이다. ② 는 둘을 반대로 본 것, ③ 은 집계할 행이 없으면 언제나 출력이 없다고 본 것, ④ 는 COUNT 는 언제나 한 행을 돌려준다고 본 것이다. GROUP BY 가 있으면 0건에서 그룹이 생기지 않는다는 점이 핵심이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "ID",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "A",
            "가",
            "1"
          ],
          [
            "A",
            "나",
            "2"
          ],
          [
            "B",
            "다",
            "3"
          ],
          [
            "B",
            "라",
            "4"
          ],
          [
            "C",
            "마",
            "5"
          ],
          [
            "NULL",
            "바",
            "6"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- (가)\nSELECT COUNT(*)\nFROM   T\nGROUP BY ID\nHAVING COUNT(*) > 3;\n\n-- (나)\nSELECT COUNT(*)\nFROM   T\nWHERE  ID = 'Z';"
      }
    ]
  },
  {
    "id": 10572,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 23,
    "title": "아래 주문 테이블에 대한 SQL ㉠, ㉡, ㉢ 의 결과로 옳은 것은? ('㉠ 행 수, ㉡ 행 수, ㉢ 값' 순서, Oracle 12c 이상)",
    "options": [
      "1, 1, 1",
      "1, 2, 2",
      "2, 2, 2",
      "1, 2, 1"
    ],
    "correctIndex": 1,
    "explanation": "회원별 합계는 A 300, B 300, C 250 이라 1위가 A·B 두 명이다. ㉠ 의 ONLY 는 동점과 상관없이 딱 1행만 가져온다(A·B 중 어느 쪽이 나올지는 정해져 있지 않다). ㉡ 의 WITH TIES 는 1번째 행과 정렬 값이 같은 행까지 가져와 2행, ㉢ 의 RANK 는 동점에 같은 순위를 줘서 1위가 2명이다. 정답은 ②번이다. ① 은 동점을 생각하지 않은 것, ③ 은 ONLY 도 동점을 함께 가져온다고 본 것, ④ 는 RANK 가 동점에도 서로 다른 순위를 준다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "회원",
          "금액"
        ],
        "rows": [
          [
            "A",
            "100"
          ],
          [
            "A",
            "200"
          ],
          [
            "B",
            "300"
          ],
          [
            "C",
            "100"
          ],
          [
            "C",
            "150"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 회원 FROM 주문\nGROUP  BY 회원\nORDER  BY SUM(금액) DESC\nFETCH  FIRST 1 ROWS ONLY;\n-- ㉡\nSELECT 회원 FROM 주문\nGROUP  BY 회원\nORDER  BY SUM(금액) DESC\nFETCH  FIRST 1 ROWS WITH TIES;\n-- ㉢\nSELECT COUNT(*)\nFROM  (SELECT 회원,\n              RANK() OVER (\n                ORDER BY SUM(금액) DESC\n              ) AS RK\n       FROM   주문\n       GROUP  BY 회원)\nWHERE  RK = 1;"
      }
    ]
  },
  {
    "id": 10573,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 24,
    "title": "아래 결과(부서마다 첫 행은 0, 그 뒤는 같은 부서 직전 행 값)를 반환하는 윈도우 함수로 옳은 것은?",
    "options": [
      "LEAD(COL1, 1, 0) OVER(PARTITION BY DEPT ORDER BY COL1)",
      "LAG(COL1, 1, 0) OVER(ORDER BY COL1)",
      "LAG(COL1, 1, 0) OVER(PARTITION BY DEPT ORDER BY COL1)",
      "LAG(COL1, 2, 0) OVER(PARTITION BY DEPT ORDER BY COL1)"
    ],
    "correctIndex": 2,
    "explanation": "LAG(칼럼, n, 기본값) 은 n 행 앞의 값을 가져오고 앞 행이 없으면 기본값을 돌려준다. 부서마다 따로 세려면 PARTITION BY DEPT 가 있어야 한다. 정답은 ③번이다. ② 는 부서 구분 없이 COL1 순(100, 150, 200, 250, 300)으로 보므로 A-200 이 150, B-150 이 100 이 된다. ④ 는 두 행 앞이라 A-200 이 0, A-300 이 100 이 된다. ① LEAD 는 다음 행 값이라 A-100 이 200 이 된다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "DEPT",
          "COL1"
        ],
        "rows": [
          [
            "A",
            "100"
          ],
          [
            "A",
            "200"
          ],
          [
            "A",
            "300"
          ],
          [
            "B",
            "150"
          ],
          [
            "B",
            "250"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "출력 결과 (DEPT, COL1 순)",
        "headers": [
          "DEPT",
          "COL1",
          "결과"
        ],
        "rows": [
          [
            "A",
            "100",
            "0"
          ],
          [
            "A",
            "200",
            "100"
          ],
          [
            "A",
            "300",
            "200"
          ],
          [
            "B",
            "150",
            "0"
          ],
          [
            "B",
            "250",
            "150"
          ]
        ]
      }
    ]
  },
  {
    "id": 10574,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 25,
    "title": "아래 고객, 월별매출 테이블에 SQL 을 실행했을 때 순위 칼럼의 값(결과 순서대로)으로 옳은 것은?",
    "options": [
      "1, 1, 3, 4, 4",
      "1, 1, 2, 3, 3",
      "1, 2, 3, 4, 5",
      "1, 2, 2, 3, 3"
    ],
    "correctIndex": 0,
    "explanation": "고객별 매출 합계를 구하면 홍길동·이규혁 각 700, 이순신 550, 강감찬·이상화 각 350이 된다. RANK 함수는 동순위를 동일한 순위로 부여하되 다음 순위는 건너뛰므로 1·1·3·4·4가 된다. ② 는 DENSE_RANK, ③ 은 ROW_NUMBER 의 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "고객",
        "headers": [
          "고객번호",
          "고객명"
        ],
        "rows": [
          [
            "001",
            "홍길동"
          ],
          [
            "002",
            "이순신"
          ],
          [
            "003",
            "강감찬"
          ],
          [
            "004",
            "이상화"
          ],
          [
            "005",
            "이규혁"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "월별매출",
        "headers": [
          "고객번호",
          "월",
          "매출액"
        ],
        "rows": [
          [
            "001",
            "202201",
            "200"
          ],
          [
            "002",
            "202201",
            "200"
          ],
          [
            "003",
            "202201",
            "100"
          ],
          [
            "004",
            "202201",
            "150"
          ],
          [
            "005",
            "202201",
            "250"
          ],
          [
            "001",
            "202202",
            "150"
          ],
          [
            "002",
            "202202",
            "150"
          ],
          [
            "003",
            "202202",
            "150"
          ],
          [
            "004",
            "202202",
            "100"
          ],
          [
            "005",
            "202202",
            "100"
          ],
          [
            "001",
            "202203",
            "350"
          ],
          [
            "002",
            "202203",
            "200"
          ],
          [
            "003",
            "202203",
            "100"
          ],
          [
            "004",
            "202203",
            "100"
          ],
          [
            "005",
            "202203",
            "350"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 고객번호, 고객명, 매출액,\n       RANK() OVER(\n         ORDER BY 매출액 DESC) AS 순위\nFROM ( SELECT A.고객번호,\n              MAX(A.고객명) AS 고객명,\n              SUM(B.매출액) AS 매출액\n       FROM   고객 A\n              INNER JOIN 월별매출 B\n       ON     A.고객번호 = B.고객번호\n       GROUP BY A.고객번호 )\nORDER BY 순위;"
      }
    ]
  },
  {
    "id": 10575,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 26,
    "title": "아래 EMP 테이블에 RANK 와 DENSE_RANK 를 적용했을 때 사원 H 의 R1, R2 값으로 옳은 것은? (Oracle 기준)",
    "options": [
      "R1 4, R2 3",
      "R1 3, R2 2",
      "R1 8, R2 6",
      "R1 4, R2 4"
    ],
    "correctIndex": 0,
    "explanation": "H 는 20번 부서라 20번 부서 안에서만 순위를 매긴다(PARTITION BY). Oracle 은 NULL 을 가장 큰 값으로 보므로 내림차순(DESC)에서 NULL 이 맨 앞에 온다: F(NULL) 1위, E·G(600) 공동 2위, H(200). RANK 는 공동 2위가 두 자리를 차지해 H 가 4위, DENSE_RANK 는 건너뛰지 않아 3위다. 답은 R1 4, R2 3 이다(①). ② 는 NULL 이 맨 뒤에 온다고 본 결과(SQL Server 방식, 또는 NULLS LAST), ③ 은 PARTITION BY 를 무시하고 8명 전체에서 순위를 매긴 결과, ④ 는 DENSE_RANK 도 건너뛴다고 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "ENAME",
          "DEPTNO",
          "SAL"
        ],
        "rows": [
          [
            "A",
            "10",
            "500"
          ],
          [
            "B",
            "10",
            "400"
          ],
          [
            "C",
            "10",
            "400"
          ],
          [
            "D",
            "10",
            "300"
          ],
          [
            "E",
            "20",
            "600"
          ],
          [
            "F",
            "20",
            "NULL"
          ],
          [
            "G",
            "20",
            "600"
          ],
          [
            "H",
            "20",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ENAME, DEPTNO, SAL,\n       RANK() OVER (\n         PARTITION BY DEPTNO\n         ORDER BY SAL DESC) AS R1,\n       DENSE_RANK() OVER (\n         PARTITION BY DEPTNO\n         ORDER BY SAL DESC) AS R2\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 10576,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 27,
    "title": "아래 EMP, DEPT 테이블에 대한 SQL 의 결과로 옳은 것은? (부서명 / 사원수 순)",
    "options": [
      "개발 1 / 영업 2 / 인사 0 / 총무 0",
      "개발 1 / 영업 2 / 인사 1 / 총무 1",
      "개발 1 / 영업 2",
      "개발 1 / 영업 2 / 인사 1 / 총무 1 / NULL 2"
    ],
    "correctIndex": 1,
    "explanation": "RIGHT OUTER JOIN 은 오른쪽 DEPT 의 행을 모두 남긴다. 영업(10)은 E1·E2, 개발(20)은 E3 와 맞고, 사원이 없는 인사(30)·총무(40)는 EMP 쪽 칼럼이 모두 NULL 인 행으로 한 번씩 남는다. 부서번호가 NULL 인 E4 와 DEPT 에 없는 50번 부서의 E5 는 짝이 없고 EMP 는 보존 대상이 아니라 빠진다. COUNT(*) 는 칼럼 값과 상관없이 행을 세므로 인사·총무도 1 이 된다. 결과는 개발 1, 영업 2, 인사 1, 총무 1 이다(②). ① 은 COUNT(A.사원번호) 처럼 NULL 을 빼고 센 값으로, 사원이 없는 부서를 0 으로 보려면 COUNT(*) 대신 COUNT(A.사원번호) 를 써야 한다. ③ 은 INNER JOIN 의 결과, ④ 는 FULL OUTER JOIN 처럼 E4·E5 까지 남겨 부서명이 NULL 인 그룹으로 센 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "사원번호",
          "부서번호"
        ],
        "rows": [
          [
            "E1",
            "10"
          ],
          [
            "E2",
            "10"
          ],
          [
            "E3",
            "20"
          ],
          [
            "E4",
            "NULL"
          ],
          [
            "E5",
            "50"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "DEPT",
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
          ],
          [
            "40",
            "총무"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT B.부서명, COUNT(*) AS 사원수\nFROM   EMP A RIGHT OUTER JOIN DEPT B\n         ON A.부서번호 = B.부서번호\nGROUP BY B.부서명\nORDER BY B.부서명;"
      }
    ]
  },
  {
    "id": 10577,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 28,
    "title": "A_USER 가 아래처럼 권한을 준 뒤 B_USER 가 SQL ㉠~㉤ 을 실행했다. 성공하는 것만 모두 고른 것은? (B_USER 에게는 T 라는 테이블이나 시노님이 없다)",
    "options": [
      "㉠",
      "㉠, ㉡, ㉢",
      "㉠, ㉡, ㉤",
      "㉠, ㉡"
    ],
    "correctIndex": 3,
    "explanation": "객체 권한은 'GRANT 권한 ON 소유자.객체 TO 사용자' 로 준다. UPDATE 는 칼럼을 지정해 그 칼럼만 고칠 수 있게 줄 수도 있다. ㉠ 은 SELECT 권한이 있어 성공한다. ㉡ 은 UPDATE (COL1) 권한 범위 안이라 성공한다. ㉢ 의 COL2 는 받은 칼럼이 아니라 권한 부족으로 실패한다. ㉣ 은 DELETE 권한을 받지 않아 실패한다. ㉤ 은 소유자를 적지 않아 B_USER 자신의 T 를 찾는데, 그런 테이블이나 시노님이 없으므로 실패한다. 정답은 ④번이다. ① 은 칼럼 단위 UPDATE 권한이 동작하지 않는다고 본 것이고, ② 는 칼럼을 지정해도 모든 칼럼을 고칠 수 있다고 본 것, ③ 은 권한을 받으면 소유자 이름 없이도 부를 수 있다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- A_USER 가 실행\nGRANT SELECT ON A_USER.T TO B_USER;\nGRANT UPDATE (COL1)\n  ON A_USER.T TO B_USER;"
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM A_USER.T;\n-- ㉡\nUPDATE A_USER.T SET COL1 = 'X';\n-- ㉢\nUPDATE A_USER.T SET COL2 = 1;\n-- ㉣\nDELETE FROM A_USER.T;\n-- ㉤\nSELECT * FROM T;"
      }
    ]
  },
  {
    "id": 10578,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 29,
    "title": "아래 SQL 수행 후 SELECT 권한을 가진 사용자는?",
    "options": [
      "DBA, U1, U2",
      "DBA, U1",
      "DBA, U2, U3",
      "DBA, U1, U2, U3"
    ],
    "correctIndex": 3,
    "explanation": "U2 는 WITH GRANT OPTION 으로 받은 권한을 U3 에게 넘겼다. RESTRICT 로 REVOKE 하면 회수할 권한에 의존하는 권한(U3 의 권한)이 있을 때 회수 자체가 거부된다. 따라서 아무 권한도 회수되지 않아 DBA, U1, U2, U3 모두 SELECT 권한을 가진다(④). CASCADE 였다면 U2 와 U3 의 권한이 함께 회수되어 DBA, U1 만 남는다(②). ① 은 U3 만 회수된다고 본 결과, ③ 은 U1 이 빠진다고 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "DBA : GRANT SELECT ON X TO U1;\nDBA : GRANT SELECT ON X TO U2\n        WITH GRANT OPTION;\nU2  : GRANT SELECT ON X TO U3;\nDBA : REVOKE SELECT ON X FROM U2\n        RESTRICT;"
      }
    ]
  },
  {
    "id": 10579,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 30,
    "title": "아래 테이블을 만든 뒤 INSERT ㉠~㉤ 을 차례로 실행했다. 성공하는 문장만 모두 고른 것은?",
    "options": [
      "㉠",
      "㉠, ㉡, ㉤",
      "㉠, ㉢, ㉤",
      "㉠, ㉤"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 은 칼럼 목록에서 A 를 뺐으므로 DEFAULT 9 가 들어가 성공한다. ㉡ 도 A 를 빼서 다시 9 가 들어가는데, 9 는 ㉠ 에서 이미 썼으므로 기본키 중복으로 실패한다. ㉢ 의 DEFAULT 키워드도 9 를 넣으므로 같은 이유로 실패한다. 기본키 칼럼에 고정된 기본값을 주면 두 번째 입력부터 막힌다. ㉣ 은 A 에 NULL 을 직접 넣었다. 값을 명시하면 DEFAULT 는 쓰이지 않고, 기본키는 NULL 을 허용하지 않아 실패한다. ㉤ 은 A = 7, B = 5 로 성공한다. 정답은 ④번이다. ② 와 ③ 은 DEFAULT 가 매번 다른 값을 만들어 준다고 본 것이고, ① 은 ㉤ 처럼 기본값과 다른 값을 직접 넣는 것도 막힌다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T1 (\n  A NUMBER DEFAULT 9 PRIMARY KEY,\n  B NUMBER NOT NULL,\n  C NUMBER\n);\n\n-- ㉠\nINSERT INTO T1 (B, C) VALUES (1, 1);\n-- ㉡\nINSERT INTO T1 (B) VALUES (2);\n-- ㉢\nINSERT INTO T1\nVALUES (DEFAULT, 3, NULL);\n-- ㉣\nINSERT INTO T1 (A, B)\nVALUES (NULL, 4);\n-- ㉤\nINSERT INTO T1 (A, B) VALUES (7, 5);"
      }
    ]
  },
  {
    "id": 10580,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 31,
    "title": "빈 테이블 T 에 아래 SQL 을 차례로 수행했을 때 마지막 SELECT 의 결과로 옳은 것은?",
    "options": [
      "1",
      "2",
      "3",
      "NULL"
    ],
    "correctIndex": 1,
    "explanation": "INSERT 1, 2 뒤에 SAVEPOINT X 를 만들었다. 이후 UPDATE(10, 20)와 DELETE(20 삭제)는 ROLLBACK TO SAVEPOINT X 로 취소되어 VAL 은 다시 (1, 2) 가 된다. 여기에 3 을 넣으면 (1, 2, 3) 이므로 AVG = 2 다(②). ROLLBACK TO SAVEPOINT 는 저장점 이전의 INSERT 까지 취소하지 않는다. ③ 3 은 ROLLBACK 이 1, 2 의 INSERT 까지 취소한다고 본 값이고, ④ 행이 있으므로 NULL 이 아니다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "INSERT INTO T VALUES (1);\nINSERT INTO T VALUES (2);\nSAVEPOINT X;\nUPDATE T SET VAL = VAL * 10;\nDELETE FROM T WHERE VAL = 20;\nROLLBACK TO SAVEPOINT X;\nINSERT INTO T VALUES (3);\nSELECT AVG(VAL) FROM T;"
      }
    ]
  },
  {
    "id": 10581,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 32,
    "title": "아래 T 테이블에 ㉠~㉣ 을 각각 실행한 결과로 옳은 것은?",
    "options": [
      "오류, 성공, 성공, 성공",
      "오류, 오류, 성공, 성공",
      "성공, 오류, 성공, 오류",
      "오류, 오류, 성공, 오류"
    ],
    "correctIndex": 3,
    "explanation": "제약조건을 나중에 추가하면 이미 들어 있는 데이터가 조건을 만족하는지 검사한다. ID 에는 2 가 두 번 있어 PRIMARY KEY(㉠)도 UNIQUE(㉡)도 오류다. CODE 는 값이 모두 다르고 NULL 이 없어 ㉢ 은 성공한다. ㉣ 은 (ID, CODE) 조합은 모두 다르지만, 기본키를 이루는 칼럼은 NULL 을 가질 수 없는데 ID 에 NULL 이 있어 오류다. 정답은 ④번이다. ① 은 UNIQUE 가 중복을 허용한다고 본 것, ② 는 복합 기본키 칼럼에 NULL 이 있어도 된다고 본 것, ③ 은 기존 데이터를 검사하지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "CODE"
        ],
        "rows": [
          [
            "1",
            "A"
          ],
          [
            "2",
            "B"
          ],
          [
            "2",
            "C"
          ],
          [
            "NULL",
            "D"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nALTER TABLE T ADD PRIMARY KEY (ID);\n-- ㉡\nALTER TABLE T ADD UNIQUE (ID);\n-- ㉢\nALTER TABLE T ADD PRIMARY KEY (CODE);\n-- ㉣\nALTER TABLE T\n  ADD PRIMARY KEY (ID, CODE);"
      }
    ]
  },
  {
    "id": 10582,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 33,
    "title": "아래 WINDOW FUNCTION SQL 의 결과로 옳은 것은?",
    "options": [
      "MAX: 300, 400, 500, 600, 700, 700, 700",
      "MAX: 300, 400, 500, 600, 700, 700, 600",
      "MAX: 100, 200, 300, 400, 500, 600, 700",
      "MAX: 700, 700, 700, 700, 700, 700, 700"
    ],
    "correctIndex": 0,
    "explanation": "MAX(COL1) 의 윈도우는 ROWS BETWEEN UNBOUNDED PRECEDING AND 2 FOLLOWING 이므로 COL1 오름차순으로 \"첫 행부터 현재 행의 두 행 뒤까지\" 의 최댓값이다. 1행은 1~3행 → 300, 2행은 1~4행 → 400, 3행 → 500, 4행 → 600, 5행은 1~7행 → 700, 6행·7행은 뒤에 두 행이 없어 마지막 행까지 → 700, 700. 따라서 ① 300, 400, 500, 600, 700, 700, 700 이다. ② 는 마지막 행 값을 잘못 계산했고, ③ 은 현재 행까지만(CURRENT ROW) 본 결과, ④ 는 전체 행을 윈도우로 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "COL1",
          "COL2",
          "COL3"
        ],
        "rows": [
          [
            "100",
            "100",
            "100"
          ],
          [
            "200",
            "100",
            "100"
          ],
          [
            "300",
            "200",
            "100"
          ],
          [
            "400",
            "100",
            "100"
          ],
          [
            "500",
            "300",
            "100"
          ],
          [
            "600",
            "400",
            "100"
          ],
          [
            "700",
            "200",
            "100"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT MAX(COL1) OVER(ORDER BY COL1\n         ROWS BETWEEN UNBOUNDED\n              PRECEDING\n              AND 2 FOLLOWING) AS MAX,\n       SUM(COL2) OVER(ORDER BY COL1\n         ROWS BETWEEN 1 PRECEDING\n              AND CURRENT ROW) AS SUM,\n       FIRST_VALUE(COL1)\n         OVER(ORDER BY COL1\n         RANGE BETWEEN 200 PRECEDING\n               AND 200 FOLLOWING)\n         AS FIRST\nFROM T;"
      }
    ]
  },
  {
    "id": 10583,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 34,
    "title": "아래 TAB1 테이블에 SQL 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "4, 3, 2",
      "6, 4, 4",
      "4, 2, 2",
      "4, 4, 4"
    ],
    "correctIndex": 0,
    "explanation": "DISTINCT 는 두 칼럼 값이 모두 같은 행을 하나로 줄인다. 이때 NULL 끼리는 같은 값으로 본다. (1, A) 두 행과 (NULL, B) 두 행이 각각 하나가 되어 (1, A), (1, NULL), (NULL, B), (2, NULL) 의 4행이 남는다. COUNT(*) 는 4, COUNT(COL1) 은 NULL 이 아닌 1, 1, 2 를 세어 3, COUNT(COL2) 는 A, B 만 세어 2 다. 정답은 ①번이다. ② 는 DISTINCT 를 빼고 원래 6행을 센 결과다. ③ 은 COUNT(COL1) 이 서로 다른 값(1, 2)만 센다고 보았는데, 그것은 COUNT(DISTINCT COL1) 이다. ④ 는 COUNT(칼럼) 도 NULL 을 센다고 본 결과다. PostgreSQL 16 에서 실행한 결과도 4, 3, 2 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1 테이블",
        "headers": [
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "A"
          ],
          [
            "1",
            "A"
          ],
          [
            "1",
            "NULL"
          ],
          [
            "NULL",
            "B"
          ],
          [
            "NULL",
            "B"
          ],
          [
            "2",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*), COUNT(COL1),\n       COUNT(COL2)\nFROM  (SELECT DISTINCT COL1, COL2\n         FROM TAB1);"
      }
    ]
  },
  {
    "id": 10584,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 35,
    "title": "아래 T 테이블에 대한 SQL 의 AVG 결과에 대한 설명으로 옳은 것은?",
    "options": [
      "AVG1 과 AVG2 가 같다.",
      "AVG2 와 AVG3 가 같다.",
      "세 값 모두 같다.",
      "세 값 모두 다르다."
    ],
    "correctIndex": 1,
    "explanation": "C2 = (10, NULL, 20, 30) 일 때 `SUM(C2)` = 60, `COUNT(*)` = 4, `COUNT(C2)` = 3 (NULL 제외). AVG1 = 60/4 = 15, AVG2 = 60/3 = 20, AVG3 = `AVG(C2)` = 20 (AVG 는 NULL 자동 제외). 따라서 AVG2 와 AVG3 가 같다. ① AVG1 은 15 라 AVG2(20)와 다르고, ③ 셋이 모두 같지 않으며, ④ AVG2 와 AVG3 은 같다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "C1",
          "C2",
          "C3"
        ],
        "rows": [
          [
            "A",
            "10",
            "x"
          ],
          [
            "B",
            "NULL",
            "y"
          ],
          [
            "C",
            "20",
            "z"
          ],
          [
            "D",
            "30",
            "w"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT SUM(C2)/COUNT(*)    AS AVG1,\n       SUM(C2)/COUNT(C2)   AS AVG2,\n       AVG(C2)             AS AVG3\nFROM   T;"
      }
    ]
  },
  {
    "id": 10585,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 36,
    "title": "아래 두 테이블에 대한 SQL 의 결과로 옳은 것은?",
    "options": [
      "7",
      "4",
      "6",
      "15"
    ],
    "correctIndex": 0,
    "explanation": "LIKE 의 오른쪽에 칼럼이 와도 그 값이 패턴으로 쓰인다. 그래서 TAB1 의 이름 하나가 규칙 여러 개와 맞으면 그만큼 행이 생긴다. SMITH 는 S% 와 %T% 에 맞아 2행, SCOTT 도 2행, S_TOM 도 S 로 시작하고 T 가 있어 2행이다. ALICE 는 S 로 시작하지 않고 T 도 없으며 두 번째 글자가 L 이라 0행이다. JAMES 는 _A% (아무 한 글자 다음 A) 에 맞아 1행이다. 2 + 0 + 2 + 2 + 1 = 7, 정답은 ①번이다. ② 4 는 규칙과 하나라도 맞는 이름 수를 센 것으로, 조인이 이름마다 한 행만 만든다고 본 값이다. ③ 6 은 _A% 의 _ 를 밑줄 문자 그대로로 읽어 JAMES 를 뺀 값이다. ④ 15 는 조인 조건이 없다고 보고 5 × 3 카티션 곱을 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1",
        "headers": [
          "ID",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "SMITH"
          ],
          [
            "2",
            "ALICE"
          ],
          [
            "3",
            "SCOTT"
          ],
          [
            "4",
            "S_TOM"
          ],
          [
            "5",
            "JAMES"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TAB2",
        "headers": [
          "RID",
          "RULE"
        ],
        "rows": [
          [
            "1",
            "S%"
          ],
          [
            "2",
            "%T%"
          ],
          [
            "3",
            "_A%"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   TAB1 A, TAB2 B\nWHERE  A.NAME LIKE B.RULE;"
      }
    ]
  },
  {
    "id": 10586,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 37,
    "title": "COL1 값이 A, A, NULL, B, NULL 인 T 테이블에 대한 SQL ㉠~㉣ 의 결과로 옳은 것은? ('㉠ 행 수, ㉡ 행 수, ㉢ 값, ㉣ 행 수' 순서)",
    "options": [
      "2, 2, 2, 2",
      "3, 3, 2, 2",
      "3, 3, 3, 3",
      "3, 2, 2, 1"
    ],
    "correctIndex": 1,
    "explanation": "DISTINCT 와 GROUP BY 는 NULL 을 하나의 값처럼 모은다. 그래서 ㉠·㉡ 은 A, B, NULL 의 3행이다. 반면 집계 함수는 NULL 을 빼므로 ㉢ 의 COUNT(DISTINCT COL1) 은 A, B 의 2 다. ㉣ 은 그룹별 행 수가 A 2, NULL 2, B 1 이고, 이 값들에서 중복을 없애면 2 와 1 이 남아 2행이다. 정답은 ②번이다. ① 은 DISTINCT·GROUP BY 도 NULL 을 뺀다고 본 것, ③ 은 COUNT(DISTINCT) 도 NULL 을 센다고 본 것, ④ 는 GROUP BY 가 NULL 행을 버린다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT DISTINCT COL1 FROM T;\n-- ㉡\nSELECT COL1 FROM T GROUP BY COL1;\n-- ㉢\nSELECT COUNT(DISTINCT COL1) FROM T;\n-- ㉣\nSELECT DISTINCT COUNT(*)\nFROM   T\nGROUP  BY COL1;"
      }
    ]
  },
  {
    "id": 10587,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 38,
    "title": "S 가 '02-123-4567' 일 때 아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "02, 4567, 67, 1",
      "02, 4567, 67, 2",
      "02-, 4567, 89, 2",
      "02, 123, 67, 2"
    ],
    "correctIndex": 1,
    "explanation": "INSTR(S, '-') 는 첫 '-' 의 위치 3 이라 A 는 1번째부터 2글자인 '02' 다. INSTR(S, '-', 1, 2) 는 두 번째 '-' 의 위치 7 이라 B 는 8번째부터 끝까지인 '4567' 이다. C 는 뒤에서 4번째 '6' 부터 2글자라 '67' 이다. D 는 '-' 를 지운 문자열과의 길이 차이라 '-' 의 개수인 2 다. 정답은 ②번이다. ① 은 '-' 를 하나만 센 것, ③ 은 - 1 을 놓치고 뒤에서 2글자를 자른 것, ④ 는 INSTR 의 네 번째 인자를 놓쳐 첫 '-' 뒤를 자른 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  SUBSTR(S, 1, INSTR(S, '-') - 1) AS A,\n  SUBSTR(S, INSTR(S, '-', 1, 2) + 1)\n                                  AS B,\n  SUBSTR('123456789', -4, 2)      AS C,\n  LENGTH(S) - LENGTH(REPLACE(S, '-'))\n                                  AS D\nFROM …;"
      }
    ]
  },
  {
    "id": 10588,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 39,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "9, 3, 3, 9",
      "10, 5, 3, 9",
      "10, 3, 3, 10",
      "10, 7, 3, 9"
    ],
    "correctIndex": 1,
    "explanation": "LENGTH 는 공백도 한 글자로 센다. A 는 'SQL' 3 + 공백 1 + 'EXPERT' 6 = 10 이다. B 의 LTRIM 은 왼쪽 공백 두 개만 지워 'SQL  ' 이 되어 5, C 의 TRIM 은 양쪽 공백을 모두 지워 3 이다. D 는 REPLACE 로 공백을 지운 'SQLEXPERT' 라 9 다. 정답은 ②번이다. ① 은 공백을 세지 않은 것, ③ 은 LTRIM 이 양쪽을 지우고 REPLACE 가 아무것도 바꾸지 않는다고 본 것, ④ 는 LTRIM 이 아무것도 지우지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT LENGTH('SQL EXPERT')      AS A,\n       LENGTH(LTRIM('  SQL  '))  AS B,\n       LENGTH(TRIM('  SQL  '))   AS C,\n       LENGTH(REPLACE('SQL EXPERT',\n                      ' '))      AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10589,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 40,
    "title": "아래 T 테이블에 대한 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은? (요구 사항: 등급이 F 또는 G 이고, 금액이 2,000 ~ 50,000 사이)",
    "options": [
      "2, 2, 2",
      "3, 2, 2",
      "3, 3, 2",
      "4, 2, 2"
    ],
    "correctIndex": 1,
    "explanation": "AND 는 OR 보다 먼저 계산된다. ㉠ 은 '등급 = F' OR '(등급 = G AND 금액 범위)' 로 해석되어, 금액과 상관없이 F 두 행과 G 3000 한 행이 나와 3행이다. 괄호로 OR 를 먼저 묶은 ㉡ 과, IN 으로 바꾼 ㉢ 은 요구대로 F 3000, G 3000 의 2행이다. 정답은 ②번이다. ① 은 괄호가 없어도 결과가 같다고 본 것, ③ 은 ㉡ 의 괄호 효과를 놓친 것, ④ 는 ㉠ 에서 금액 조건이 아무 데도 걸리지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "등급",
          "금액"
        ],
        "rows": [
          [
            "F",
            "1000"
          ],
          [
            "F",
            "3000"
          ],
          [
            "G",
            "1000"
          ],
          [
            "G",
            "3000"
          ],
          [
            "H",
            "3000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   T\nWHERE  등급 = 'F' OR 등급 = 'G'\nAND    금액 BETWEEN 2000 AND 50000;\n-- ㉡\nSELECT *\nFROM   T\nWHERE  (등급 = 'F' OR 등급 = 'G')\nAND    금액 BETWEEN 2000 AND 50000;\n-- ㉢\nSELECT *\nFROM   T\nWHERE  등급 IN ('F', 'G')\nAND    금액 >= 2000 AND 금액 <= 50000;"
      }
    ]
  },
  {
    "id": 10590,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 41,
    "title": "아래 EMP 테이블에 대해 '㉠ 결과의 3번째 행, ㉡ 결과의 2번째 행, ㉢ 결과의 4번째 행' 의 이름을 차례대로 나열한 것은? (Oracle 기준)",
    "options": [
      "라, 가, 마",
      "다, 가, 다",
      "다, 마, 다",
      "라, 마, 마"
    ],
    "correctIndex": 2,
    "explanation": "Oracle 은 NULL 을 가장 큰 값처럼 정렬한다. ASC 에서는 맨 뒤, DESC 에서는 맨 앞에 온다. NULLS FIRST·LAST 는 바로 앞의 정렬 기준 하나에만 적용된다. ㉠ 은 부서 DESC 라 NULL 부서인 나 가 먼저, 다음 B, A 순서다. 같은 부서 안에서는 급여 ASC 라 NULL 이 뒤로 가서 B 는 라(100), 다(NULL) 순서다. 나, 라, 다, 가, 마 이므로 3번째는 다 다. ㉡ 은 부서 NULLS FIRST 로 나 가 먼저, 그다음 A, B 다. 급여 DESC 에서는 NULL 이 앞이라 A 는 마(NULL), 가(300) 순서다. 나, 마, 가, 다, 라 이므로 2번째는 마 다. ㉢ 은 NULL 급여를 0 으로 바꿔 가 300, 나 200, 라 100 다음 다 와 마 가 0 으로 같고, 이름 순으로 다, 마 가 된다. 4번째는 다 다. 정답은 ③번이다. ① 은 ASC 에서 NULL 을 맨 앞으로, DESC 에서 맨 뒤로 보고 ㉢ 의 동점도 이름 역순으로 본 것이다. ② 는 ㉡ 의 급여 DESC 에서 NULL 을 뒤로 보낸 것이고, ④ 는 ㉠ 에서 NULL 급여를 앞에 두고 ㉢ 의 동점을 이름 역순으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "이름",
          "부서",
          "급여"
        ],
        "rows": [
          [
            "가",
            "A",
            "300"
          ],
          [
            "나",
            "NULL",
            "200"
          ],
          [
            "다",
            "B",
            "NULL"
          ],
          [
            "라",
            "B",
            "100"
          ],
          [
            "마",
            "A",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름 FROM EMP\nORDER BY 부서 DESC, 급여;\n-- ㉡\nSELECT 이름 FROM EMP\nORDER BY 부서 NULLS FIRST,\n         급여 DESC;\n-- ㉢\nSELECT 이름 FROM EMP\nORDER BY NVL(급여, 0) DESC, 이름;"
      }
    ]
  },
  {
    "id": 10591,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 42,
    "title": "아래 세 테이블에 SQL 을 실행했을 때 결과로 나오는 V 값으로 옳은 것은? (순서 무관)",
    "options": [
      "A",
      "A, C, NULL",
      "A, C",
      "A, B, C, NULL"
    ],
    "correctIndex": 1,
    "explanation": "괄호가 없으면 집합 연산자는 위에서부터 차례로 계산한다. 먼저 T1 MINUS T2 는 T2 에 없는 값만 남기고 중복을 지운다. B, C, NULL 은 T2 에도 있어 빠지고 A 만 남는다. 집합 연산에서는 NULL 끼리도 같은 값으로 보므로 NULL 도 지워진다. 여기에 T3 를 UNION 하면 A, C, NULL 이다. 정답은 ②번이다. ① 은 뒤쪽 T2 UNION T3 를 먼저 계산해 T1 에서 뺀 결과다. ③ 은 NULL 은 비교할 수 없어 UNION 결과에도 남지 않는다고 보았다. ④ 는 MINUS 가 T2 에 있는 개수만큼만 빼서 T1 의 B 하나가 남는다고 본 결과로, 그것은 MINUS ALL(PostgreSQL 의 EXCEPT ALL) 이다. PostgreSQL 16 에서 EXCEPT 로 실행하면 A, C, NULL, EXCEPT ALL 로 실행하면 A, B, C, NULL 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1 테이블",
        "headers": [
          "ID",
          "V",
          "W"
        ],
        "rows": [
          [
            "1",
            "A",
            "a"
          ],
          [
            "2",
            "B",
            "b"
          ],
          [
            "3",
            "B",
            "c"
          ],
          [
            "4",
            "C",
            "d"
          ],
          [
            "5",
            "NULL",
            "e"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2 테이블",
        "headers": [
          "ID",
          "V",
          "W"
        ],
        "rows": [
          [
            "1",
            "B",
            "a"
          ],
          [
            "2",
            "C",
            "b"
          ],
          [
            "3",
            "D",
            "c"
          ],
          [
            "4",
            "NULL",
            "d"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T3 테이블",
        "headers": [
          "ID",
          "V",
          "W"
        ],
        "rows": [
          [
            "1",
            "C",
            "a"
          ],
          [
            "2",
            "NULL",
            "b"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT V FROM T1\nMINUS\nSELECT V FROM T2\nUNION\nSELECT V FROM T3;"
      }
    ]
  },
  {
    "id": 10592,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 43,
    "title": "EMP 의 (부서, 연봉) 이 (A, 100), (A, 300), (B, 200), (C, 400), (C, NULL) 일 때 아래 SQL 의 결과로 옳은 것은? (출력 순서대로)",
    "options": [
      "A 300, C 400",
      "C 400, A 300",
      "C 400, A 300, B 200",
      "C NULL, A 300"
    ],
    "correctIndex": 1,
    "explanation": "부서별로 묶은 뒤 MAX 를 구하면 A 300, B 200, C 400 이다(C 의 NULL 은 집계에서 빠진다). HAVING 으로 300 이상인 그룹만 남겨 A, C 가 남고, ORDER BY 2 DESC 는 두 번째 칼럼인 MAX(연봉) 의 내림차순이라 C 400, A 300 순서다. 정답은 ②번이다. ① 은 정렬 방향을 놓친 것, ③ 은 HAVING 조건을 놓친 것, ④ 는 NULL 이 섞이면 MAX 도 NULL 이 된다고 보고 NULL 을 가장 큰 값으로 정렬한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT 부서, MAX(연봉)\nFROM   EMP\nGROUP  BY 부서\nHAVING MAX(연봉) >= 300\nORDER  BY 2 DESC;"
      }
    ]
  },
  {
    "id": 10593,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 44,
    "title": "아래 TBL1, TBL2 에 MERGE 를 실행한 뒤 TBL1 의 내용(ID 순)으로 옳은 것은? (Oracle 기준, 'ID.COL1' 형식)",
    "options": [
      "1.C 2.NULL 3.E 4.F 5.Z",
      "1.C 3.E 4.F",
      "1.C 2.B 3.E 4.F 5.Z",
      "1.C 3.E 4.F 5.Z"
    ],
    "correctIndex": 3,
    "explanation": "ID 1, 2 가 일치해 UPDATE 된다. 1 은 C, 2 는 SRC 값이 NULL 이라 NULL 로 바뀐다. DELETE WHERE T.COL1 IS NULL 은 이번에 갱신된 행을 갱신 후 값으로 검사하므로 2 가 삭제된다. TBL2 에만 있는 3, 4 는 INSERT 되고, TBL1 에만 있는 5 는 MERGE 대상이 아니라 그대로 남는다. 1.C 3.E 4.F 5.Z 다. 정답은 ④번이다. ① 은 DELETE WHERE 를 무시했다. ② 는 TBL2 에 없는 5 도 지워진다고 보았다. ③ 은 NULL 값으로는 UPDATE 되지 않는다고 보았다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "ID",
          "COL1"
        ],
        "rows": [
          [
            "1",
            "A"
          ],
          [
            "2",
            "B"
          ],
          [
            "5",
            "Z"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "ID",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "C"
          ],
          [
            "2",
            "NULL"
          ],
          [
            "3",
            "E"
          ],
          [
            "4",
            "F"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "MERGE INTO TBL1 T USING TBL2 S\n  ON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.COL1 = S.COL2\n  DELETE WHERE T.COL1 IS NULL\nWHEN NOT MATCHED THEN\n  INSERT (ID, COL1)\n  VALUES (S.ID, S.COL2);"
      }
    ]
  },
  {
    "id": 10594,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 45,
    "title": "아래 DDL 에 대해 삽입이 성공하는 SQL 의 조합은?",
    "options": [
      "가, 나",
      "나, 다",
      "다, 라",
      "라, 마"
    ],
    "correctIndex": 3,
    "explanation": "가 는 컬럼 목록 없이 값 2개만 넣어 컬럼 수(3개)와 맞지 않고, 나 는 VARCHAR2(1) 인 DEGREE 에 2 글자 'AB' 를 넣어 길이 초과, 다 는 NOT NULL 인 AMT 를 빼서 실패한다. 라 는 DEGREE 만 생략해 NULL 이 들어가고, 마 는 세 컬럼 값을 모두 주고 DEGREE 에 NULL 을 명시해 성공한다. 정답은 ④ 라, 마 다. ① 은 가 를, ② 는 나·다 를, ③ 은 다 를 성공으로 본 것이라 틀리다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE TBL (\n  ID     NUMBER PRIMARY KEY,\n  AMT    NUMBER NOT NULL,\n  DEGREE VARCHAR2(1)\n);"
      },
      {
        "type": "text",
        "content": "가. INSERT INTO TBL VALUES (1, 100);\n나. INSERT INTO TBL (ID, AMT, DEGREE) VALUES (2, 200, 'AB');\n다. INSERT INTO TBL (ID, DEGREE) VALUES (4, 'X');\n라. INSERT INTO TBL (ID, AMT) VALUES (3, 300);\n마. INSERT INTO TBL VALUES (5, 500, NULL);"
      }
    ]
  },
  {
    "id": 10595,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 46,
    "title": "아래 사원 테이블과 뷰 V 에 대해 ㉠~㉣ 을 각각 실행할 때 오류가 발생하는 것만 모두 고른 것은?",
    "options": [
      "㉡, ㉢",
      "㉡",
      "㉡, ㉢, ㉣",
      "오류 없음"
    ],
    "correctIndex": 0,
    "explanation": "WITH CHECK OPTION 이 붙은 뷰는 뷰 조건(부서 = 10)을 벗어나는 행을 넣거나, 행을 조건 밖으로 바꾸는 것을 막는다. ㉠ 은 부서 10 이라 들어간다. ㉡ 은 부서 20 을 넣으려 해서 오류, ㉢ 은 1번 사원을 부서 20 으로 옮기려 해서 오류다. ㉣ 의 3번 사원은 부서 20 이라 뷰에 보이지 않으므로 0건 삭제로 끝나고 오류는 아니다. 정답은 ①번이다. ② 는 UPDATE 는 검사하지 않는다고 본 것, ③ 은 뷰에 없는 행을 지우면 오류라고 본 것, ④ 는 CHECK OPTION 의 역할을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "이름",
          "부서"
        ],
        "rows": [
          [
            "1",
            "김",
            "10"
          ],
          [
            "2",
            "이",
            "10"
          ],
          [
            "3",
            "박",
            "20"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "CREATE VIEW V AS\n  SELECT * FROM 사원 WHERE 부서 = 10\n  WITH CHECK OPTION;\n\n-- ㉠\nINSERT INTO V VALUES (4, '오', 10);\n-- ㉡\nINSERT INTO V VALUES (5, '유', 20);\n-- ㉢\nUPDATE V SET 부서 = 20 WHERE 사번 = 1;\n-- ㉣\nDELETE FROM V WHERE 사번 = 3;"
      }
    ]
  },
  {
    "id": 10596,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 47,
    "title": "아래 SQL 의 결과로 옳은 것은? (Oracle 기준, 오름차순에서 NULL 은 마지막)",
    "options": [
      "(A, 3), (C, 3), (NULL, 3)",
      "(A, 2), (C, 2)",
      "(A, 2), (C, 2), (NULL, 3)",
      "(A, 2), (C, 3), (NULL, 3)"
    ],
    "correctIndex": 2,
    "explanation": "실행 순서대로 따라가면 된다. 먼저 WHERE 가 COL1 = 6 인 (C, 6) 한 행만 지운다(COL1 이 NULL 인 행은 IS NULL 로 남는다). 다음 GROUP BY ID 로 묶으면 A 는 1·2·NULL, B 는 3·4, C 는 5·7·NULL, D 는 8, 그리고 ID 가 NULL 인 행 9·10·11 도 하나의 그룹이 된다. HAVING COUNT(*) > 2 는 행 수로 세므로 A(3)·C(3)·NULL 그룹(3)만 남는다. SELECT 의 COUNT(COL1) 은 NULL 을 빼고 세어 A 2, C 2, NULL 그룹 3 이고, 오름차순에서 NULL 은 마지막이라 (A, 2), (C, 2), (NULL, 3) 이다. 정답은 ③번이다. ① 은 COUNT(COL1) 을 COUNT(*) 처럼 NULL 까지 센 값, ② 는 ID 가 NULL 인 행이 그룹에서 빠진다고 본 값, ④ 는 WHERE 를 놓쳐 (C, 6) 이 남아 C 의 COUNT(COL1) 을 3 으로 센 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1 테이블",
        "headers": [
          "ID",
          "COL1"
        ],
        "rows": [
          [
            "A",
            "1"
          ],
          [
            "A",
            "2"
          ],
          [
            "A",
            "NULL"
          ],
          [
            "B",
            "3"
          ],
          [
            "B",
            "4"
          ],
          [
            "C",
            "5"
          ],
          [
            "C",
            "6"
          ],
          [
            "C",
            "7"
          ],
          [
            "C",
            "NULL"
          ],
          [
            "D",
            "8"
          ],
          [
            "NULL",
            "9"
          ],
          [
            "NULL",
            "10"
          ],
          [
            "NULL",
            "11"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID, COUNT(COL1) AS CNT\nFROM   TAB1\nWHERE  COL1 <> 6 OR COL1 IS NULL\nGROUP  BY ID\nHAVING COUNT(*) > 2\nORDER  BY ID;"
      }
    ]
  },
  {
    "id": 10597,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 48,
    "title": "아래 T 테이블에 네 WHERE 조건을 각각 적용했을 때, 결과가 한 건도 나오지 않는 것은? (Oracle 기준)",
    "options": [
      "NOT (COL = 'A')",
      "COL <> 'A' OR COL IS NULL",
      "NVL(COL, 'A') <> 'B' AND COL IN ('A', 'C', NULL)",
      "COL NOT IN ('A', NULL)"
    ],
    "correctIndex": 3,
    "explanation": "④ 의 COL NOT IN ('A', NULL) 은 COL <> 'A' AND COL <> NULL 과 같다. COL <> NULL 은 어떤 값이든 알 수 없음(UNKNOWN)이라 AND 전체가 참이 될 수 없고, 한 건도 나오지 않는다. 정답은 ④번이다. ① NOT (COL = 'A') 는 B, C 두 건이다. COL 이 NULL 인 행은 COL = 'A' 가 UNKNOWN 이고 NOT 을 붙여도 UNKNOWN 이라 빠진다. ② 는 B, C 에 NULL 인 두 행이 더해져 네 건이다. ③ 의 IN ('A', 'C', NULL) 은 OR 로 풀리므로 A·C 와 같은 행은 참이 되고 NULL 항목은 결과에 영향이 없다. 1·4·6번이 남고, 이 행들은 NVL(COL, 'A') <> 'B' 도 참이라 세 건이다. NULL 이 목록에 들어갔을 때 IN 은 그대로 동작하지만 NOT IN 은 결과를 모두 지운다는 차이가 핵심이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "COL"
        ],
        "rows": [
          [
            "1",
            "A"
          ],
          [
            "2",
            "B"
          ],
          [
            "3",
            "NULL"
          ],
          [
            "4",
            "C"
          ],
          [
            "5",
            "NULL"
          ],
          [
            "6",
            "A"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT * FROM T\nWHERE  ( 조건 );"
      }
    ]
  },
  {
    "id": 10598,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 49,
    "title": "아래 사원 테이블에 SQL 을 실행했을 때, 결과에서 부서별 소계 행과 전체 합계 행의 (G1, G2) 값으로 옳은 것은? (순서대로)",
    "options": [
      "(1, 0), (1, 1)",
      "(0, 1), (1, 1)",
      "(0, 1), (0, 0)",
      "(1, 1), (0, 1)"
    ],
    "correctIndex": 1,
    "explanation": "GROUPING(칼럼) 은 그 칼럼이 집계로 묶여 NULL 이 된 행에서 1, 실제 값으로 묶인 행에서 0 을 돌려준다. 부서별 소계 행(개발, NULL, 940 / 영업, NULL, 1200) 은 부서 값은 있고 직급만 묶였으므로 (0, 1) 이다. 전체 합계 행(NULL, NULL, 2140) 은 둘 다 묶였으므로 (1, 1) 이다. 정답은 ②번이다. ① (1, 0) 은 직급별 소계 행의 값인데 ROLLUP(부서, 직급) 은 직급별 소계를 만들지 않는다. ③ (0, 0) 은 부서·직급 조합 행(예: 개발, 과장, 560) 의 값이다. ④ 는 두 행의 값을 서로 바꾼 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사원번호",
          "이름",
          "부서",
          "직급",
          "급여"
        ],
        "rows": [
          [
            "101",
            "김민수",
            "영업",
            "과장",
            "520"
          ],
          [
            "102",
            "이서연",
            "영업",
            "사원",
            "350"
          ],
          [
            "103",
            "박지훈",
            "영업",
            "사원",
            "330"
          ],
          [
            "104",
            "최유진",
            "개발",
            "과장",
            "560"
          ],
          [
            "105",
            "정하늘",
            "개발",
            "사원",
            "380"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 부서, 직급,\n       SUM(급여)      AS 급여합,\n       GROUPING(부서) AS G1,\n       GROUPING(직급) AS G2\nFROM   사원\nGROUP  BY ROLLUP(부서, 직급)\nORDER  BY 부서, 직급;"
      }
    ]
  },
  {
    "id": 10599,
    "examSetId": "round-49",
    "examLabel": "제49회 (2023년 6월)",
    "round": 49,
    "subject": "2과목",
    "number": 50,
    "title": "아래 7건 데이터에 NTILE(3) 을 적용한 그룹별 건수에서 빈칸 (ㄱ), (ㄴ) 으로 옳은 것은?",
    "options": [
      "ㄱ = 1, ㄴ = 3",
      "ㄱ = 1, ㄴ = 2",
      "ㄱ = 2, ㄴ = 3",
      "ㄱ = 3, ㄴ = 2"
    ],
    "correctIndex": 0,
    "explanation": "NTILE(3) 은 7건을 세 그룹으로 나눌 때 앞 그룹에 한 건을 더 배정해 그룹별 3, 2, 2 건으로 구성한다. 따라서 (ㄱ) 은 첫 그룹 번호 1, (ㄴ) 은 첫 그룹의 건수 3 이다. ② 는 첫 그룹에 나머지 한 건을 주지 않은 값, ③ 은 첫 그룹 번호를 2 로 본 값, ④ 는 번호와 건수를 바꿔 적은 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "VAL",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "10",
            "가"
          ],
          [
            "2",
            "20",
            "나"
          ],
          [
            "3",
            "30",
            "다"
          ],
          [
            "4",
            "40",
            "라"
          ],
          [
            "5",
            "50",
            "마"
          ],
          [
            "6",
            "60",
            "바"
          ],
          [
            "7",
            "70",
            "사"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT GRP, COUNT(*) AS CNT\nFROM   ( SELECT NTILE(3) OVER\n                (ORDER BY VAL) AS GRP\n         FROM   T )\nGROUP BY GRP\nORDER BY GRP;"
      },
      {
        "type": "table",
        "caption": "결과",
        "headers": [
          "GRP",
          "CNT"
        ],
        "rows": [
          [
            "(ㄱ)",
            "(ㄴ)"
          ],
          [
            "2",
            "2"
          ],
          [
            "3",
            "2"
          ]
        ]
      }
    ]
  }
];
