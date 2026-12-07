// Auto-generated from PDF + blog + scripts/authored/round-60.json
// 제60회 — 2026년 3월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_60: QuizQuestion[] = [
  {
    "id": 10000,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 1,
    "title": "아래 [주문] 엔터티의 성격으로 가장 적절한 것은?",
    "options": [
      "기본 엔터티",
      "중심 엔터티",
      "행위 엔터티",
      "개념 엔터티"
    ],
    "correctIndex": 1,
    "explanation": "기본 엔터티인 고객·상품으로부터 발생하면서, 다시 주문상세·결제·배송 같은 여러 엔터티의 부모가 되어 업무의 중심 역할을 하는 엔터티를 중심 엔터티라 한다. ① 기본 엔터티는 다른 엔터티로부터 발생하지 않는 엔터티이고, ③ 행위 엔터티는 두 개 이상의 부모 엔터티로부터 발생해 자주 바뀌거나 쌓이는 엔터티(예: 주문이력)다. ④ 개념 엔터티는 유형·무형 기준의 분류라 발생 시점 기준의 질문과 맞지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "고객과 상품이 이미 등록되어 있는 상태에서, 고객이 상품을 구매할 때마다 한 건씩 생성된다. 이후 주문상세·결제·배송 등 여러 엔터티가 이 엔터티로부터 파생된다."
      }
    ]
  },
  {
    "id": 10001,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 2,
    "title": "아래 직원 엔터티의 속성 중 값을 직접 입력하지 않고 다른 속성으로 계산해 얻는 것만 모두 고른 것은?",
    "options": [
      "연령, 근속연수, 연봉",
      "연령, 근속연수",
      "연령, 사번, 부서코드",
      "근속연수, 연봉, 입사일"
    ],
    "correctIndex": 0,
    "explanation": "파생 속성은 다른 속성으로 계산하거나 변형해 얻는 속성이다. 연령은 생년월일, 근속연수는 입사일, 연봉은 기본급(과 상여)으로 계산된다. 정답은 ①번이다. ② 는 연봉의 계산식을 놓친 것이다. ③ 의 사번·부서코드는 업무 규칙에 따라 붙인 설계 속성이고, 부서코드는 표에 있지도 않다. ④ 의 입사일은 직접 입력하는 기본 속성이다. 연령·근속연수처럼 시간이 지나면 저절로 달라지는 값은 저장해 두면 곧 틀어지므로, 보통 조회할 때 계산한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "직원",
        "headers": [
          "속성명",
          "예시 값"
        ],
        "rows": [
          [
            "사번",
            "E1001"
          ],
          [
            "생년월일",
            "1990-05-14"
          ],
          [
            "연령",
            "35"
          ],
          [
            "입사일",
            "2018-03-02"
          ],
          [
            "근속연수",
            "8"
          ],
          [
            "기본급",
            "300"
          ],
          [
            "연봉",
            "4,200"
          ]
        ]
      },
      {
        "type": "text",
        "content": "사번은 입사 때 부여한다. 기본급은 월 단위(만 원)이고, 연봉은 기본급 × 12 에 상여 600 을 더한 값이다."
      }
    ]
  },
  {
    "id": 10002,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 3,
    "title": "아래 회원 엔터티에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "회원 엔터티의 인스턴스는 3개다.",
      "M2 인스턴스에서 이름 속성은 '이', 등급 속성은 'Gold' 하나씩의 값을 가진다.",
      "등급 칸에 'Gold, VIP' 처럼 두 값을 함께 넣어도 하나의 속성값으로 본다.",
      "속성이 3개라 '엔터티는 속성을 2개 이상 가진다' 는 조건을 만족한다."
    ],
    "correctIndex": 2,
    "explanation": "엔터티는 인스턴스의 집합이고, 인스턴스(행)마다 각 속성은 값을 하나만 가진다. 이 표는 인스턴스 3개(①), 속성 3개(④)이고, M2 의 각 속성도 값이 하나씩이다(②). 등급 칸에 'Gold, VIP' 를 함께 넣으면 한 속성에 값이 둘이 되어 '속성 하나에 값 하나' 원칙을 어기고 제1정규형도 깨진다. 등급이 여러 개라면 회원등급처럼 따로 떼어 내야 한다. 그래서 ③ 이 옳지 않다. 정답은 ③번이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "회원번호",
          "이름",
          "등급"
        ],
        "rows": [
          [
            "M1",
            "김",
            "Silver"
          ],
          [
            "M2",
            "이",
            "Gold"
          ],
          [
            "M3",
            "박",
            "Silver"
          ]
        ]
      }
    ]
  },
  {
    "id": 10003,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 4,
    "title": "아래 ERD에 포함된 각 엔터티의 성격 분류에 대한 설명 중 옳지 않은 것은?",
    "options": [
      "서비스는 기본 엔터티에 해당한다.",
      "서비스이용은 개념 엔터티에 해당한다.",
      "청구는 행위 엔터티에 해당한다.",
      "납부는 행위 엔터티에 해당한다."
    ],
    "correctIndex": 1,
    "explanation": "서비스는 업무에 원래 있는 기본 엔터티다(①). 서비스이용은 기본 엔터티인 서비스에서 생겨 청구의 부모가 되는 중심 엔터티이고, 유무형으로 나누면 이용 사실을 기록하는 사건 엔터티다. 청구·납부는 그 아래로 업무가 진행되며 생기는 행위 엔터티다(③④). 개념 엔터티는 조직·보험상품처럼 물리적 형태 없이 개념으로만 존재하는 것이라 ② 가 옳지 않다. 참고로 SQL 전문가 가이드는 청구를 중심 엔터티 예시로 들기도 하는데, 이 ERD 에서는 청구가 중심 엔터티인 서비스이용에서 생겨 업무 흐름 끝에 쌓이므로 행위 엔터티로 본다. 엔터티 분류는 이름보다 ERD 에서의 위치로 판단한다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "서비스·서비스이용·청구·납부 ERD",
        "mermaid": "erDiagram\n    서비스 ||--o{ 서비스이용 : \"이용\"\n    서비스이용 ||--o{ 청구 : \"발행\"\n    청구 ||--o{ 납부 : \"수행\""
      }
    ]
  },
  {
    "id": 10004,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 5,
    "title": "아래 ERD 해석으로 옳지 않은 것은? (IE 표기법)",
    "options": [
      "프로젝트에 참여하지 않는 사원이 있을 수 있다.",
      "모든 프로젝트에는 한 명 이상의 사원이 배정되어야 한다.",
      "한 사원이 같은 프로젝트에 투입일자를 달리해 여러 번 참여할 수 있다.",
      "부서에 소속되지 않은 사원이 있을 수 있다."
    ],
    "correctIndex": 2,
    "explanation": "프로젝트참여의 주식별자는 (사번, 프로젝트번호) 이고 투입일자는 일반 속성이다. 같은 사원이 같은 프로젝트에 다시 참여하면 주식별자가 겹치므로 투입일자가 달라도 한 번만 기록할 수 있다. 그래서 ③ 이 옳지 않다. 여러 번 참여를 기록하려면 투입일자까지 주식별자에 넣어야 한다. ① 사원과 프로젝트참여 사이에서 프로젝트참여 쪽 끝이 o{ 라 참여 기록이 없는 사원이 있을 수 있다. ② 프로젝트와 프로젝트참여 사이에서 프로젝트참여 쪽 끝이 |{ 라 프로젝트마다 참여가 한 건 이상 있어야 한다. ④ 부서와 사원 사이의 부서 쪽 끝이 |o 라 부서가 없는 사원도 있을 수 있다. ※ 복원 자료에서 이 번호에 2과목 범위의 SQL 문항이 들어 있어 1과목에 맞지 않는다는 제보가 있어, 1과목 범위의 ERD 해석 문항으로 바꿨다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원·프로젝트참여·프로젝트 ERD",
        "mermaid": "erDiagram\n    부서 |o..o{ 사원 : \"소속\"\n    사원 ||--o{ 프로젝트참여 : \"참여\"\n    프로젝트 ||--|{ 프로젝트참여 : \"배정\"\n    사원 {\n        string 사번 PK\n        string 부서코드 FK\n    }\n    프로젝트참여 {\n        string 사번 PK,FK\n        string 프로젝트번호 PK,FK\n        date 투입일자\n    }\n    프로젝트 {\n        string 프로젝트번호 PK\n        string 프로젝트명\n    }"
      }
    ]
  },
  {
    "id": 10005,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 6,
    "title": "아래 ERD 에서 주문상세의 기본키와 주문.고객번호 의 NULL 허용 여부를 차례로 나열한 것은?",
    "options": [
      "상세번호 / NULL 불가",
      "주문번호 + 상세번호 / NULL 불가",
      "주문번호 + 상세번호 / NULL 가능",
      "상세번호 / NULL 가능"
    ],
    "correctIndex": 2,
    "explanation": "식별 관계(실선)는 부모의 기본키가 자식의 기본키 일부가 된다. 주문 → 주문상세 가 식별 관계라 주문상세의 기본키는 주문번호 + 상세번호 다. 비식별 관계(점선)는 부모의 기본키가 자식의 일반 칼럼(외래키)으로만 들어간다. 고객 → 주문 은 비식별이면서 고객 쪽이 선택(|o) 이라, 고객 없이도 주문이 생길 수 있어 고객번호에 NULL 을 허용한다. 정답은 ③번이다. ① 은 식별 관계에서도 부모 키가 기본키에 들어가지 않는다고 보고 선택 관계를 놓친 것, ② 는 비식별·선택 관계의 외래키도 반드시 값이 있어야 한다고 본 것, ④ 는 식별 관계를 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상세 ERD",
        "mermaid": "erDiagram\n    고객 |o..o{ 주문 : \"주문함\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    고객 {\n        string 고객번호 PK\n        string 이름\n    }\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK\n        date 주문일\n    }\n    주문상세 {\n        string 주문번호 PK, FK\n        int 상세번호 PK\n        int 수량\n    }"
      }
    ]
  },
  {
    "id": 10006,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 7,
    "title": "아래는 피터 첸(Peter Chen) 표기법으로 그린 그림이다. ㉠ 엔터티, ㉡ 관계, ㉢ 속성, ㉣ 다중값 속성을 나타내는 도형을 순서대로 고른 것은?",
    "options": [
      "(나), (다), (라), (가)",
      "(라), (나), (다), (가)",
      "(나), (라), (다), (가)",
      "(나), (라), (가), (다)"
    ],
    "correctIndex": 2,
    "explanation": "피터 첸 표기법은 엔터티를 사각형, 관계를 마름모, 속성을 타원, 다중값 속성을 이중 타원으로 그린다. 그림에서 ㉠ 엔터티는 사각형인 (나) 학생, ㉡ 관계는 마름모인 (라) 수강, ㉢ 속성은 타원인 (다) 이름, ㉣ 다중값 속성은 이중 타원인 (가) 전화번호(한 학생이 여러 개를 가질 수 있음) 다. 정답은 ③번이다. ① 은 관계와 속성을 바꿨고, ② 는 엔터티와 관계를 바꿨으며, ④ 는 속성과 다중값 속성을 바꿨다.",
    "_source": "authored",
    "references": [
      {
        "type": "image",
        "src": "/exam-figures/r60/q1-7.svg",
        "alt": "피터 첸 표기법 학생-수강-과목 그림, (가)~(라) 표시"
      }
    ]
  },
  {
    "id": 10007,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 8,
    "title": "'한 학생이 같은 과목을 다른 학기에 다시 수강할 수 있다' 는 규칙이 있는 [수강] 엔터티에서, 유일성과 최소성을 모두 만족하는 주식별자는?",
    "options": [
      "(학번, 과목코드, 학기)",
      "(학번, 과목코드, 학기, 강의실)",
      "(학번, 과목코드)",
      "(학번, 학기)"
    ],
    "correctIndex": 0,
    "explanation": "유일성은 주식별자로 모든 인스턴스를 구분할 수 있어야 한다는 것이고, 최소성은 그중 한 속성이라도 빼면 구분이 안 될 만큼 꼭 필요한 속성만 쓴다는 것이다. 재수강이 가능하므로 (학번, 과목코드) 만으로는 같은 학생·과목의 두 학기 수강을 구분하지 못한다(③ 유일성 위반). (학번, 학기) 는 한 학기에 여러 과목을 듣는 경우를 구분하지 못한다(④ 유일성 위반). (학번, 과목코드, 학기) 는 모두 구분되고 하나라도 빼면 구분이 안 되므로 유일성과 최소성을 모두 만족한다. ② 는 여기에 필요 없는 강의실을 덧붙여 최소성을 어긴다. 정답은 ①번이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "수강 속성",
        "headers": [
          "속성",
          "설명"
        ],
        "rows": [
          [
            "학번",
            "학생"
          ],
          [
            "과목코드",
            "과목"
          ],
          [
            "학기",
            "예: 2026-1"
          ],
          [
            "강의실",
            "그 학기에 배정된 방"
          ]
        ]
      }
    ]
  },
  {
    "id": 10008,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 9,
    "title": "아래 [사원] 테이블(주식별자: 사번)을 제3정규형을 만족하도록 나눈 결과로 옳은 것은? (부서코드가 정해지면 부서명과 부서위치가 정해진다)",
    "options": [
      "사원(사번, 부서명), 부서(부서명, 부서위치)",
      "사원(사번), 부서(부서코드, 부서명, 부서위치)",
      "사원(사번, 부서코드), 부서(부서코드, 부서명, 부서위치)",
      "사원(사번, 부서코드, 부서명), 부서(부서코드, 부서위치)"
    ],
    "correctIndex": 2,
    "explanation": "사번 → 부서코드 → 부서명·부서위치 로 이어지는 이행 함수 종속이 있다. 제3정규형은 주식별자가 아닌 속성끼리의 종속(부서코드 → 부서명·부서위치)을 따로 떼어 내는 것이다. 부서코드를 주식별자로 하는 부서 테이블을 만들고, 사원에는 부서코드만 외래키로 남기면 된다. 정답은 ③번이다. ① 은 원래 결정자가 아닌 부서명을 식별자로 썼고, ② 는 사원에서 부서코드까지 빼서 어느 부서인지 알 수 없게 되었다. ④ 는 사원에 부서명이 남아 이행 종속이 그대로 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원 (다른 칼럼 생략)",
        "headers": [
          "사번",
          "부서코드",
          "부서명",
          "부서위치"
        ],
        "rows": [
          [
            "1",
            "D1",
            "영업",
            "서울"
          ],
          [
            "2",
            "D1",
            "영업",
            "서울"
          ],
          [
            "3",
            "D2",
            "인사",
            "부산"
          ]
        ]
      }
    ]
  },
  {
    "id": 10009,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "1과목",
    "number": 10,
    "title": "아래 주문 엔터티는 '고객번호 + 주문일시' 로 구별되지만, 관리 편의를 위해 '주문번호' 를 새로 만들어 주식별자로 쓴다. 이에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "고객번호 + 주문일시 는 주문이라는 업무 행위가 일어나야 생기는 본질식별자다.",
      "본질식별자는 업무 행위가 없어도 시스템이 미리 만들어 둘 수 있다.",
      "주문번호를 주식별자로 쓰면 주문상세 같은 자식 엔터티로 넘어가는 키가 짧아진다.",
      "주문번호만 주식별자로 두면 같은 주문이 두 번 저장되는 것을 막지 못하므로, 고객번호 + 주문일시 에 유일 제약을 함께 둔다."
    ],
    "correctIndex": 1,
    "explanation": "본질식별자는 업무에 의해 생기는 식별자로, 고객번호 + 주문일시 는 고객이 실제로 주문해야 값이 생긴다. 업무 행위 없이 시스템이 미리 만들어 둘 수 있는 것은 주문번호 같은 인조식별자다. 그래서 ② 가 옳지 않다. ① 표에서 O001 과 O002 는 주문일시가 같아도 고객번호가 달라 구별되고, 이 조합은 주문이 일어나야 생긴다. ③ 주문상세가 주문번호 한 칼럼만 물려받으면 되어 키가 짧아진다. ④ 주문번호는 새 행마다 새로 매겨지므로 같은 고객·같은 시각의 주문이 두 번 들어와도 막지 못한다. 그래서 고객번호 + 주문일시 에 유일 제약을 함께 둔다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "고객번호",
          "주문일시",
          "금액"
        ],
        "rows": [
          [
            "O001",
            "C01",
            "03-02 10:15",
            "32000"
          ],
          [
            "O002",
            "C02",
            "03-02 10:15",
            "15000"
          ],
          [
            "O003",
            "C01",
            "03-02 14:40",
            "8000"
          ],
          [
            "O004",
            "C03",
            "03-03 09:05",
            "21000"
          ]
        ]
      }
    ]
  },
  {
    "id": 10010,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 11,
    "title": "아래 조직 테이블에 대한 계층형 SQL 의 출력 순서(이름)로 옳은 것은?",
    "options": [
      "가, 다, 라, 나, 마",
      "마, 라, 다, 나, 가",
      "나, 마, 가, 다, 라",
      "나, 마, 가, 라, 다"
    ],
    "correctIndex": 3,
    "explanation": "ORDER SIBLINGS BY 는 계층 구조(부모 바로 아래 자식)를 지킨 채, 같은 부모를 둔 형제끼리만 정렬한다. 최상위 형제 가·나를 내림차순하면 나가 먼저이고, 나 아래 마가 이어진다. 그다음 가, 그리고 가의 자식 다·라를 내림차순해 라, 다 순이다. 결과는 나, 마, 가, 라, 다 다. CONNECT_BY_ROOT 이름 은 각 행이 속한 최상위 행의 이름이라 마는 '나', 라·다는 '가' 가 된다. 정답은 ④번이다. ① 은 오름차순으로 본 것, ② 는 계층을 무시하고 ORDER BY 처럼 전체를 정렬한 것, ③ 은 최상위 형제만 정렬하고 자식은 그대로 둔 것이다.",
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
            "가"
          ],
          [
            "2",
            "NULL",
            "나"
          ],
          [
            "3",
            "1",
            "다"
          ],
          [
            "4",
            "1",
            "라"
          ],
          [
            "5",
            "2",
            "마"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름,\n       CONNECT_BY_ROOT 이름 AS 루트\nFROM   조직\nSTART  WITH 상위ID IS NULL\nCONNECT BY PRIOR ID = 상위ID\nORDER  SIBLINGS BY 이름 DESC;"
      }
    ]
  },
  {
    "id": 10011,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 12,
    "title": "아래 SQL의 결과로 옳은 것은? (단, MGR 컬럼에는 NULL 값이 존재한다.)",
    "options": [
      "EMP 테이블의 모든 행",
      "매니저로 지정되지 않은 직원의 행",
      "공집합",
      "오류 발생"
    ],
    "correctIndex": 2,
    "explanation": "EMP 테이블의 MGR 컬럼에 KING·JONES 두 행의 값이 NULL로 존재한다. NOT IN 비교는 내부적으로 모든 값에 대한 비교를 AND로 묶는데, 어떤 값과 NULL을 비교하면 UNKNOWN으로 평가되므로 전체 조건이 어떤 행에서도 참이 되지 못한다. 따라서 결과는 공집합이 된다. 만약 MGR이 모두 NOT NULL이라면 매니저로 지정된 적이 없는 직원의 행이 반환될 수 있지만, NULL이 한 건이라도 존재하면 그 가능성은 차단된다. ② 는 MGR 에 NULL 이 없을 때(또는 NOT EXISTS 를 썼을 때)의 결과이고, ① 은 NOT IN 조건이 모두 참이 된다고 본 결과이며, ④ NULL 이 섞여도 오류는 나지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "EMPNO",
          "ENAME",
          "MGR"
        ],
        "rows": [
          [
            "7369",
            "SMITH",
            "7902"
          ],
          [
            "7499",
            "ALLEN",
            "7698"
          ],
          [
            "7839",
            "KING",
            "NULL"
          ],
          [
            "7902",
            "FORD",
            "7566"
          ],
          [
            "7566",
            "JONES",
            "NULL"
          ]
        ],
        "caption": "EMP 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   EMP\nWHERE  EMPNO NOT IN\n       (SELECT MGR FROM EMP);"
      }
    ]
  },
  {
    "id": 10012,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 13,
    "title": "아래 급여 테이블에 ㉠, ㉡ 을 실행했을 때 (㉠ 행 수, ㉡ 행 수, ㉡ 에서 인사 행의 사원 값) 으로 옳은 것은? (Oracle 기준)",
    "options": [
      "(2, 2, 7200)",
      "(5, 2, 7200)",
      "(4, 2, 7200)",
      "(5, 2, 3500)"
    ],
    "correctIndex": 1,
    "explanation": "PIVOT 은 PIVOT 절에 나오지 않은 칼럼 전부로 GROUP BY 를 한다. ㉠ 은 급여 테이블을 그대로 썼으므로 사번과 부서가 그룹 기준이 된다. 사번이 모두 달라 5행이 그대로 나온다. 직급이 부장인 5번도 IN 목록에 없을 뿐 그룹은 만들어지므로 사원·대리가 NULL 인 행으로 남는다. ㉡ 은 인라인 뷰에서 사번을 빼고 부서·직급·연봉만 넘겼다. 그래서 부서만 그룹 기준이 되어 인사, IT 2행이다. 인사의 사원 값은 3500 + 3700 = 7200 이다. 정답은 ②번이다. ① 은 ㉠ 도 부서별로 묶인다고 본 값이다. 사번이 남아 있으면 부서별 집계가 되지 않는다. ③ 은 IN 목록에 없는 부장 행이 결과에서 빠진다고 생각하면 나오는 값이다. ④ 는 SUM 대신 첫 행 값만 들어간다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "급여",
        "headers": [
          "사번",
          "부서",
          "직급",
          "연봉"
        ],
        "rows": [
          [
            "1",
            "인사",
            "사원",
            "3500"
          ],
          [
            "2",
            "인사",
            "대리",
            "4500"
          ],
          [
            "3",
            "인사",
            "사원",
            "3700"
          ],
          [
            "4",
            "IT",
            "사원",
            "4000"
          ],
          [
            "5",
            "IT",
            "부장",
            "9000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   급여\nPIVOT (SUM(연봉)\n       FOR 직급 IN ('사원' AS 사원,\n                    '대리' AS 대리));\n-- ㉡\nSELECT *\nFROM   (SELECT 부서, 직급, 연봉\n        FROM   급여)\nPIVOT (SUM(연봉)\n       FOR 직급 IN ('사원' AS 사원,\n                    '대리' AS 대리));"
      }
    ]
  },
  {
    "id": 10013,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 14,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 L 칼럼의 값을 DEPT, SAL 순으로 나열한 것은?",
    "options": [
      "1000, 2000, 3000, 1500, 1500, 4000",
      "3000, 3000, 3000, 4000, 4000, 4000",
      "1000, 1000, 1000, 1500, 1500, 1500",
      "1000, 2000, 3000, 4000, 4000, 4000"
    ],
    "correctIndex": 0,
    "explanation": "ORDER BY 만 있고 범위(프레임)를 적지 않으면 기본값은 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, 즉 '처음부터 지금 행(과 같은 값의 행)까지' 다. LAST_VALUE 는 그 범위의 마지막 값이라, 사실상 지금 행의 값이 된다. 10번 부서는 1000, 2000, 3000 이다. 20번 부서의 1500 두 행은 같은 값이라 범위가 두 행까지 넓어지지만 마지막 값도 1500 이고, 4000 행은 4000 이다. 1000, 2000, 3000, 1500, 1500, 4000 이다. 정답은 ①번이다. ② 는 LAST_VALUE 가 파티션 전체의 마지막 값을 돌려준다고 보았다. 그러려면 ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING 을 적어야 한다. ③ 은 F(FIRST_VALUE) 칼럼의 값이다. ④ 는 20번 부서에서만 파티션 끝까지 본다고 섞어 계산했다. PostgreSQL 16 에서 실행한 결과도 F 는 1000, 1000, 1000, 1500, 1500, 1500, L 은 1000, 2000, 3000, 1500, 1500, 4000 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "DEPT",
          "SAL"
        ],
        "rows": [
          [
            "10",
            "3000"
          ],
          [
            "10",
            "1000"
          ],
          [
            "10",
            "2000"
          ],
          [
            "20",
            "1500"
          ],
          [
            "20",
            "1500"
          ],
          [
            "20",
            "4000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT DEPT, SAL,\n       FIRST_VALUE(SAL) OVER (\n         PARTITION BY DEPT\n         ORDER BY SAL) AS F,\n       LAST_VALUE(SAL) OVER (\n         PARTITION BY DEPT\n         ORDER BY SAL) AS L\nFROM   EMP\nORDER  BY DEPT, SAL;"
      }
    ]
  },
  {
    "id": 10014,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 15,
    "title": "아래 SQL과 동일한 의미를 가지는 조건식은?",
    "options": [
      "(사번 = 10005) OR (회원번호 = 2003)",
      "(사번 = 10005) AND (회원번호 = 2003)",
      "(사번 = 10005) OR (회원번호 <> 2003)",
      "NOT ((사번 = 10005) AND (회원번호 = 2003))"
    ],
    "correctIndex": 1,
    "explanation": "튜플 IN 절 `(A, B) IN ((x, y))` 는 `(A = x AND B = y)` 와 동등하다. 두 컬럼이 동시에 매칭되어야 한다는 뜻이므로 OR가 아닌 AND이다. 위 데이터에 원 SQL을 적용하면 (10005, 2003) 행 두 건만 통과한다. 보기 ① OR로 바꾸면 사번이 10005 이거나 회원번호가 2003 인 행이 모두 통과해 5행 전부가 나오므로 결과가 달라진다. 보기 ④ NOT은 정반대 결과(나머지 행)를 반환한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "사번",
          "회원번호"
        ],
        "rows": [
          [
            "10005",
            "2003"
          ],
          [
            "10005",
            "1500"
          ],
          [
            "20007",
            "2003"
          ],
          [
            "30001",
            "2003"
          ],
          [
            "10005",
            "2003"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   T\nWHERE  (사번, 회원번호) IN\n       ((10005, 2003));"
      }
    ]
  },
  {
    "id": 10015,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 16,
    "title": "아래 8건의 데이터에 대해 NTILE 함수가 반환하는 값으로 가장 옳은 것은?",
    "options": [
      "1 1 1 2 2 2 3 3",
      "1 1 2 2 3 3 3 3",
      "1 2 3 1 2 3 1 2",
      "3 3 3 2 2 2 1 1"
    ],
    "correctIndex": 0,
    "explanation": "NTILE(3) 은 정렬된 8행을 3개 그룹으로 나누고 나머지 2행을 앞 그룹부터 한 행씩 더 준다. 8 = 3 + 3 + 2 이므로 1 1 1 2 2 2 3 3 이다(①). ② 는 나머지를 뒤 그룹에, ③ 은 돌아가며 배정했고, ④ 는 순서가 반대다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "EMPNO",
          "ENAME",
          "SAL"
        ],
        "rows": [
          [
            "1",
            "김",
            "300"
          ],
          [
            "2",
            "이",
            "250"
          ],
          [
            "3",
            "박",
            "400"
          ],
          [
            "4",
            "최",
            "300"
          ],
          [
            "5",
            "정",
            "500"
          ],
          [
            "6",
            "강",
            "350"
          ],
          [
            "7",
            "조",
            "200"
          ],
          [
            "8",
            "윤",
            "450"
          ]
        ],
        "caption": "EMP 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT EMPNO,\n       NTILE(3) OVER (ORDER BY EMPNO)\n         AS GRP\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 10016,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 17,
    "title": "아래 두 테이블에 대한 SQL 의 (결과 행 수, TOT 의 합계) 로 옳은 것은?",
    "options": [
      "(6, 1630)",
      "(7, 1630)",
      "(7, 1560)",
      "(6, 1270)"
    ],
    "correctIndex": 1,
    "explanation": "FULL OUTER JOIN 은 짝이 맞는 행을 붙이고, 양쪽에서 짝이 없는 행도 모두 남긴다. NULL 은 = 비교가 UNKNOWN 이라 NULL 끼리 짝이 되지 않는다. T1 의 ID 2 두 행은 T2 의 2 와 하나씩 짝이 되어 2 행, ID 4 는 T2 의 4 와 짝이 되어 1 행이다. T1 의 1·NULL, T2 의 3·NULL 은 짝 없이 한 행씩 4 행이다. 모두 7 행이다. TOT 는 NVL 로 NULL 을 0 으로 바꿔 더한다. 100, 150 + 200, 160 + 200, 0 + 70, 50, 300, 400 을 모두 더하면 1630 이다. 정답은 ②번이다. ① 은 양쪽의 NULL 이 짝이 된다고 보아 한 행을 줄였다(합은 같다). ③ 은 T1 의 VAL 이 NULL 인 ID 4 행의 TOT 가 NULL 이 된다고 보아 70 을 뺐다. ④ 는 ID 2 가 한 번만 짝이 된다고 보아 160 + 200 을 빠뜨리고 행도 하나 줄였다. PostgreSQL 16 에서 실행한 결과도 7 행, 1630 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "ID",
          "VAL"
        ],
        "rows": [
          [
            "1",
            "100"
          ],
          [
            "2",
            "150"
          ],
          [
            "2",
            "160"
          ],
          [
            "4",
            "NULL"
          ],
          [
            "NULL",
            "50"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "ID",
          "VAL"
        ],
        "rows": [
          [
            "2",
            "200"
          ],
          [
            "3",
            "300"
          ],
          [
            "NULL",
            "400"
          ],
          [
            "4",
            "70"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COALESCE(T1.ID, T2.ID) AS ID,\n       NVL(T1.VAL, 0)\n         + NVL(T2.VAL, 0) AS TOT\nFROM   T1 FULL OUTER JOIN T2\n       ON T1.ID = T2.ID;"
      }
    ]
  },
  {
    "id": 10017,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 18,
    "title": "사용자 R1 이 자기 스키마에 테이블 T 를 만들었다. 이어서 아래 순서로 실행할 때 ㉡, ㉢, ㉣ 의 결과로 옳은 것은? (Oracle 기준, R2 스키마에는 T 가 없다)",
    "options": [
      "성공, 성공, 성공",
      "오류, 성공, 성공",
      "오류, 오류, 성공",
      "성공, 성공, 오류"
    ],
    "correctIndex": 1,
    "explanation": "다른 사용자의 테이블은 소유자가 GRANT 로 권한을 줘야 쓸 수 있다. 그런데 권한을 받아도 스키마 이름 없이 T 라고만 쓰면 R2 자신의 스키마에서 T 를 찾기 때문에 ㉡ 은 여전히 오류다. ㉢ 처럼 R1.T 로 소유자를 붙이면 권한이 있어 성공한다. R2 가 R1.T 를 가리키는 시노님 T 를 만들면, ㉣ 처럼 T 라고만 써도 R1.T 로 연결되어 성공한다. 정답은 ②번이다. ① 은 권한만 받으면 이름만으로 찾을 수 있다고 본 것, ③ 은 R1.T 로도 안 된다고 본 것, ④ 는 시노님이 권한 없이 동작한다거나 권한을 없앤다고 본 것이다. 시노님은 이름을 대신할 뿐 권한을 주지는 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠ R2 가 실행 → 오류\nSELECT * FROM T;\n-- R1 이 실행\nGRANT SELECT ON T TO R2;\n-- ㉡ R2 가 실행\nSELECT * FROM T;\n-- ㉢ R2 가 실행\nSELECT * FROM R1.T;\n-- R2 가 실행\nCREATE SYNONYM T FOR R1.T;\n-- ㉣ R2 가 실행\nSELECT * FROM T;"
      }
    ]
  },
  {
    "id": 10018,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 19,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 N 이 2, 4, 5 인 행의 결과를 차례대로 적은 것은? (Oracle 기준)",
    "options": [
      "2: 5.2.2026\n4: 25.02.2026\n5: 31.12.1999~01.01.2000",
      "2: 2026/2/5\n4: 2026-02-25\n5: 31.12.1999~01.01.2000",
      "2: 2026/2/5\n4: 2026-02-25\n5: 31.12.1999~2000/01/01",
      "2: NULL\n4: NULL\n5: 31.12.1999~01.01.2000"
    ],
    "correctIndex": 1,
    "explanation": "패턴은 숫자 4자리 / 숫자 2자리 / 숫자 2자리 를 찾아 괄호로 묶은 세 덩어리를 \\3.\\2.\\1(일.월.연) 순으로 바꾼다. 패턴과 맞지 않는 값은 바뀌지 않고 그대로 나온다. N = 2 의 2026/2/5 는 월·일이 한 자리라 {2} 와 맞지 않아 그대로다. N = 4 의 2026-02-25 는 구분자가 - 라서 그대로다. N = 5 는 맞는 부분이 둘인데, Oracle 의 REGEXP_REPLACE 는 따로 정하지 않으면 맞는 부분을 모두 바꾼다. 31.12.1999~01.01.2000 이다. 정답은 ②번이다. ① 은 자릿수와 구분자가 달라도 바뀐다고 보았다. ③ 은 첫 번째로 맞는 부분만 바꾼다고 보았다(그러려면 다섯 번째 인수 발생 순서를 1 로 줘야 한다). ④ 는 맞지 않으면 NULL 이 된다고 보았다. PostgreSQL 16 에서 'g' 옵션(모두 바꾸기)으로 실행한 결과도 2026/2/5, 2026-02-25, 31.12.1999~01.01.2000 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "N",
          "D"
        ],
        "rows": [
          [
            "1",
            "2026/02/25"
          ],
          [
            "2",
            "2026/2/5"
          ],
          [
            "3",
            "메모 2026/02/25 끝"
          ],
          [
            "4",
            "2026-02-25"
          ],
          [
            "5",
            "1999/12/31~2000/01/01"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT N,\n  REGEXP_REPLACE(D,\n  '([0-9]{4})/([0-9]{2})/([0-9]{2})',\n  '\\3.\\2.\\1') AS R\nFROM T;"
      }
    ]
  },
  {
    "id": 10019,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 20,
    "title": "아래 데이터에 대한 SQL의 결과로 옳은 것은?",
    "options": [
      "4, 23",
      "null, 23",
      "4, null",
      "0, 0"
    ],
    "correctIndex": 0,
    "explanation": "NULL 값은 SUM 집계에서 자동으로 제외되며, ㉠은 SAL=4인 행만 합산하여 4, ㉡은 4+9+10 = 23을 반환한다. ②·③ 은 NULL 이 섞이면 SUM 결과도 NULL 이 된다고 본 결과인데(② 는 ㉠, ③ 은 ㉡), SUM 은 NULL 을 건너뛴다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "EMPNO",
          "ENAME",
          "SAL"
        ],
        "rows": [
          [
            "101",
            "김",
            "4"
          ],
          [
            "102",
            "이",
            "NULL"
          ],
          [
            "103",
            "박",
            "NULL"
          ],
          [
            "104",
            "최",
            "9"
          ],
          [
            "105",
            "정",
            "10"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT SUM( CASE WHEN SAL = 4\n                 THEN SAL END ), -- ㉠\n       SUM( SAL )                -- ㉡\nFROM   T;"
      }
    ]
  },
  {
    "id": 10020,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 21,
    "title": "행이 3건(A, B, C) 있는 T 테이블에 대한 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은? (Oracle 기준)",
    "options": [
      "2, 0, 0, 1",
      "2, 2, 0, 2",
      "1, 0, 0, 2",
      "2, 0, 1, 1"
    ],
    "correctIndex": 0,
    "explanation": "ROWNUM 은 조건을 통과한 행에만 1, 2, 3 … 을 붙이고, 걸러진 행 다음 행은 같은 번호로 다시 검사받는다. ㉠ 은 첫 행이 1 로 통과, 다음 행이 2 로 통과, 셋째 행은 3 이라 걸러져 2행이다. ㉡ 은 첫 행이 1 이라 걸러지고 다음 행도 다시 1 이라 계속 걸러져 0행, ㉢ 은 1 보다 작은 번호가 없어 0행이다. ㉣ 은 첫 행이 1 로 통과하고, 둘째 행이 2 라 걸러진 뒤 셋째 행도 다시 2 를 받아 걸러져 1행이다. 정답은 ①번이다. ② 와 ③ 은 ROWNUM 이 원래 행 순서에 고정되어 있다고 본 것, ④ 는 ㉢ 에서 ROWNUM 이 0 부터 시작한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM T WHERE ROWNUM IN (1, 2);\n-- ㉡\nSELECT * FROM T WHERE ROWNUM IN (2, 3);\n-- ㉢\nSELECT * FROM T WHERE ROWNUM < 1;\n-- ㉣\nSELECT * FROM T WHERE ROWNUM <> 2;"
      }
    ]
  },
  {
    "id": 10021,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 22,
    "title": "행이 있는 EMP 테이블에 아래 SQL 을 실행했을 때 결과(A, B, C, D)로 옳은 것은?",
    "options": [
      "0, 0, 0, 0",
      "NULL, NULL, 0, NULL",
      "NULL, 0, NULL, 0",
      "NULL, 0, 0, NULL"
    ],
    "correctIndex": 3,
    "explanation": "WHERE 1 = 2 로 모든 행이 걸러져도 GROUP BY 가 없으면 집계 결과는 1행 나온다. 계산할 값이 없으니 SUM·AVG·MIN·MAX 는 NULL, COUNT 는 0 이다. 그래서 A 는 NULL, B 는 NVL 이 NULL 을 0 으로 바꿔 0, C 는 0 이다. D 의 NVL(SAL, 0) 은 행마다 적용되는데 행이 하나도 없으니 바뀔 값이 없고, AVG 는 그대로 NULL 이다. 정답은 ④번이다. ① 은 빈 집합의 SUM 을 0 으로 본 것, ② 는 바깥 NVL 이 SUM 결과를 바꾼다는 점을 놓친 것, ③ 은 COUNT 도 NULL 이 되고 안쪽 NVL 이 AVG 를 0 으로 만든다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SUM(SAL)            AS A,\n       NVL(SUM(SAL), 0)    AS B,\n       COUNT(SAL)          AS C,\n       AVG(NVL(SAL, 0))    AS D\nFROM   EMP\nWHERE  1 = 2;"
      }
    ]
  },
  {
    "id": 10022,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 23,
    "title": "아래 A, B 테이블에 대한 네 SQL 중 결과가 나머지와 다른 하나는?",
    "options": [
      "SELECT *\nFROM   A, B\nWHERE  A.ID = B.ID(+)\nAND    B.FLG(+) = 'Y';",
      "SELECT *\nFROM   A LEFT OUTER JOIN B\n       ON (A.ID = B.ID)\nWHERE  B.FLG = 'Y';",
      "SELECT *\nFROM   A LEFT OUTER JOIN B\n       ON (A.ID = B.ID\n           AND B.FLG = 'Y');",
      "SELECT *\nFROM   A LEFT OUTER JOIN\n       (SELECT * FROM B\n        WHERE  FLG = 'Y') B\n       ON A.ID = B.ID;"
    ],
    "correctIndex": 1,
    "explanation": "①·③·④ 는 B 의 FLG 조건이 조인 단계(외부 조인의 ON 절, (+) 조건, 인라인 뷰 안)에서 처리된다. FLG 가 'Y' 인 B 행만 짝이 되고, 짝이 없는 A 행도 B 칼럼이 NULL 인 채 남아 A 의 5 행이 모두 나온다(2, 4 만 B 값이 붙는다). ② 는 먼저 외부 조인한 뒤 WHERE 에서 B.FLG = 'Y' 를 거른다. 짝이 없어 B.FLG 가 NULL 인 행과 FLG 가 N·NULL 인 행이 모두 빠져 2, 4 의 2 행만 남는다. 내부 조인과 같은 결과다. 따라서 ② 만 결과가 다르다. PostgreSQL 16 에서 ③·④ 는 5 행, ② 는 2 행이다.",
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
            "3",
            "박",
            "영업"
          ],
          [
            "4",
            "최",
            "기획"
          ],
          [
            "5",
            "정",
            "인사"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "VAL",
          "FLG"
        ],
        "rows": [
          [
            "2",
            "x",
            "Y"
          ],
          [
            "3",
            "y",
            "N"
          ],
          [
            "4",
            "z",
            "Y"
          ],
          [
            "6",
            "w",
            "Y"
          ],
          [
            "5",
            "v",
            "NULL"
          ]
        ]
      }
    ]
  },
  {
    "id": 10023,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 24,
    "title": "아래 결과를 출력하기 위해 가장 적절한 SQL은?",
    "options": [
      "SELECT 지역, SUM(CASE WHEN 월='1월' THEN 매출 END) FROM 매출 GROUP BY 지역;",
      "SELECT * FROM 매출 UNPIVOT (매출 FOR 월 IN ('1월','2월','3월','4월'));",
      "SELECT * FROM 매출 PIVOT (SUM(매출) FOR 월 IN ('1월' AS \"1월\", '2월' AS \"2월\", '3월' AS \"3월\", '4월' AS \"4월\"));",
      "SELECT 지역, AVG(매출) FROM 매출 GROUP BY CUBE(지역, 월);"
    ],
    "correctIndex": 2,
    "explanation": "결과는 지역을 행으로, 1월~4월을 열로 가지는 가로형 매출표이다. 월 컬럼을 열로 펼치면서 매출을 SUM 집계하는 PIVOT 절이 정확히 부합한다. ① CASE+GROUP BY는 단일 컬럼만 펼쳐 1월 외의 컬럼이 누락되고, ② UNPIVOT은 가로 → 세로 변환으로 방향이 반대이며, ④ CUBE는 소계·총계 행이 추가되어 결과 형태가 달라진다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "원본 매출 테이블",
        "headers": [
          "지역",
          "월",
          "매출"
        ],
        "rows": [
          [
            "서울",
            "1월",
            "12000"
          ],
          [
            "서울",
            "2월",
            "13500"
          ],
          [
            "서울",
            "3월",
            "14200"
          ],
          [
            "서울",
            "4월",
            "15000"
          ],
          [
            "부산",
            "1월",
            "8500"
          ],
          [
            "부산",
            "2월",
            "9200"
          ],
          [
            "부산",
            "3월",
            "10100"
          ],
          [
            "부산",
            "4월",
            "11000"
          ],
          [
            "대구",
            "1월",
            "6800"
          ],
          [
            "대구",
            "2월",
            "7400"
          ],
          [
            "대구",
            "3월",
            "8000"
          ],
          [
            "대구",
            "4월",
            "8600"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "기대 결과",
        "headers": [
          "지역",
          "1월",
          "2월",
          "3월",
          "4월"
        ],
        "rows": [
          [
            "서울",
            "12000",
            "13500",
            "14200",
            "15000"
          ],
          [
            "부산",
            "8500",
            "9200",
            "10100",
            "11000"
          ],
          [
            "대구",
            "6800",
            "7400",
            "8000",
            "8600"
          ]
        ]
      }
    ]
  },
  {
    "id": 10024,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 25,
    "title": "아래 SQL 에 대한 설명으로 옳은 것은?",
    "options": [
      "지금 데이터로는 서브쿼리가 2행을 돌려줘 오류가 나며, T2.A 에 UNIQUE 제약이 있으면 서브쿼리가 늘 1건 이하가 된다.",
      "지금 데이터로는 오류가 나며, T2.A 에 NOT NULL 제약이 있으면 서브쿼리가 늘 1건 이하가 된다.",
      "오류 없이 10, 20 두 행이 나온다.",
      "지금 데이터로는 오류가 나며, T2.A 를 외래키로 만들면 서브쿼리가 늘 1건 이하가 된다."
    ],
    "correctIndex": 0,
    "explanation": "= 오른쪽의 서브쿼리는 단일 행 서브쿼리여야 한다. A = 'A' 인 행이 두 개라 서브쿼리가 10, 20 두 행을 돌려줘 오류가 난다. T2.A 에 UNIQUE 제약을 두면 같은 A 값이 두 번 들어갈 수 없어 이 서브쿼리는 늘 0건이나 1건만 돌려준다. 정답은 ①번이다. ② NOT NULL 은 값이 비지 않게 할 뿐 중복을 막지 않는다. ④ 외래키도 중복을 막지 않는다. ③ 처럼 10, 20 을 얻으려면 = 대신 IN 을 써야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1 테이블",
        "headers": [
          "NO",
          "COL2",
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2 테이블",
        "headers": [
          "A",
          "COL2"
        ],
        "rows": [
          [
            "A",
            "10"
          ],
          [
            "A",
            "20"
          ],
          [
            "B",
            "30"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COL2\nFROM   T1\nWHERE  COL2 = (SELECT COL2\n               FROM   T2\n               WHERE  A = 'A');"
      }
    ]
  },
  {
    "id": 10025,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 26,
    "title": "SAL 이 100, 200, 200, 300 인 EMP 테이블에 아래 SQL 을 실행했다. ㉠ 에 넣었을 때 누적합계가 100, 500, 500, 800 으로 나오는 것은?",
    "options": [
      "RANGE UNBOUNDED PRECEDING",
      "ROWS UNBOUNDED PRECEDING",
      "ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING",
      "RANGE BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING"
    ],
    "correctIndex": 0,
    "explanation": "RANGE 는 정렬 값이 같은 행(200, 200)을 한 묶음으로 보아, 현재 행과 같은 값까지 모두 더한다. 그래서 두 200 행이 모두 100 + 200 + 200 = 500 이 되어 100, 500, 500, 800 이다. 정답은 ①번이다. ② ROWS UNBOUNDED PRECEDING 은 'ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW' 와 같은 말로, 행 하나씩 끊어 100, 300, 500, 800 이 된다. ③ 은 현재 행을 빼고 앞 행까지만 더해 NULL, 100, 300, 500 이다. ④ 는 현재 값부터 끝까지 더해 800, 700, 700, 300 이다. OVER (ORDER BY SAL) 처럼 범위를 생략해도 기본값이 RANGE UNBOUNDED PRECEDING 이라 ① 과 같다. PostgreSQL 16 에서도 네 결과가 그대로 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SAL,\n       SUM(SAL) OVER (ORDER BY SAL\n         ㉠ ) AS 누적합계\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 10026,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 27,
    "title": "아래 상황에서 T1 이 겪은 현상과, 이를 막을 수 있는 가장 낮은 ANSI 격리 수준으로 옳은 것은?",
    "options": [
      "팬텀 리드, SERIALIZABLE",
      "반복 불가능한 읽기, REPEATABLE READ",
      "더티 리드, READ COMMITTED",
      "팬텀 리드, REPEATABLE READ"
    ],
    "correctIndex": 0,
    "explanation": "같은 조건으로 다시 읽었을 때, 처음 읽은 행은 그대로인데 다른 트랜잭션이 커밋한 새 행이 더 보이는 것이 팬텀 리드다. ANSI 표준에서 REPEATABLE READ 는 이미 읽은 행이 바뀌는 것만 막고, 새 행이 끼어드는 것까지 막는 수준은 SERIALIZABLE 이다. 정답은 ①번이다. ② 는 이미 읽은 행의 값이 바뀌는 경우, ③ 은 커밋되지 않은 데이터를 읽는 경우다. ④ 는 현상은 맞지만 REPEATABLE READ 로는 표준상 팬텀 리드를 막지 못한다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "T1 이 '급여 >= 300' 인 사원 수를 조회해 5명을 얻었다. 그사이 T2 가 급여 400 인 사원을 새로 INSERT 하고 COMMIT 했다. T1 이 같은 조건으로 다시 조회하자 6명이 나왔다. T1 이 처음 읽은 5명의 데이터는 바뀌지 않았다."
      }
    ]
  },
  {
    "id": 10027,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 28,
    "title": "아래 T(ID 는 기본키), SRC 테이블에서 ㉠, ㉡ 을 차례로 실행했을 때(문장마다 자동 커밋) ㉠ 직후와 ㉡ 직후 T 의 행 수로 옳은 것은?",
    "options": [
      "(6, 6)",
      "(3, 6)",
      "(8, 8)",
      "(3, 3)"
    ],
    "correctIndex": 1,
    "explanation": "㉠ 은 SRC 의 다섯 행을 한 문장으로 넣는데, ID 2 와 5 가 T 의 기본키와 겹쳐 오류가 난다. 오류가 나면 그 문장이 넣으려던 행 전체가 취소되므로(문장 단위 원자성) 3, 4, 6 도 들어가지 않고 T 는 3 행 그대로다. ㉡ 은 T 에 없는 ID 만 골라 3, 4, 6 을 넣으므로 6 행이 된다. 정답은 ②번이다. ① 은 겹치는 행만 건너뛰고 나머지는 ㉠ 에서 들어간다고 보았다. ③ 은 기본키를 무시해 모두 들어간다고 보았다. ④ 는 ㉡ 도 실패한다고 보았다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "1",
            "A",
            "10"
          ],
          [
            "2",
            "B",
            "20"
          ],
          [
            "5",
            "E",
            "50"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "SRC",
        "headers": [
          "ID",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "3",
            "C",
            "30"
          ],
          [
            "2",
            "X",
            "15"
          ],
          [
            "4",
            "D",
            "40"
          ],
          [
            "6",
            "F",
            "60"
          ],
          [
            "5",
            "Y",
            "55"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nINSERT INTO T\nSELECT ID, NAME, QTY FROM SRC;\n-- ㉡\nINSERT INTO T\nSELECT ID, NAME, QTY FROM SRC\nWHERE  ID NOT IN (SELECT ID FROM T);"
      }
    ]
  },
  {
    "id": 10028,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 29,
    "title": "아래 EMP 테이블에서 사원과 매니저 관계의 계층 트리를 조회하기 위한 CONNECT BY 절로 옳은 것은?",
    "options": [
      "PRIOR 매니저 = 사원",
      "PRIOR 사원 = 매니저",
      "사원 = 매니저",
      "PRIOR 사원 = PRIOR 매니저"
    ],
    "correctIndex": 1,
    "explanation": "부모의 사원번호가 자식의 매니저번호가 되어야 루트(매니저 IS NULL)에서 아래 방향으로 트리가 확장된다. `PRIOR 사원 = 매니저` 는 \"이전(부모) 행의 사원번호 = 다음 행의 매니저번호\" 를 의미하여 부모 → 자식 정방향 전개. ① 은 자식 → 부모 역방향, ③ 은 PRIOR 없어 트리 미구성, ④ 는 PRIOR 가 양쪽에 있어 자기 참조라 의미 없음.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "사원",
          "매니저"
        ],
        "rows": [
          [
            "1001",
            "NULL"
          ],
          [
            "1002",
            "1001"
          ],
          [
            "1003",
            "1001"
          ],
          [
            "1004",
            "1002"
          ],
          [
            "1005",
            "1003"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 사원, 매니저, LEVEL\nFROM   EMP\nSTART WITH 매니저 IS NULL\nCONNECT BY (  ?  );"
      }
    ]
  },
  {
    "id": 10029,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 30,
    "title": "아래 부서 테이블에 대한 계층형 질의의 결과에 대한 설명으로 가장 옳은 것은?",
    "options": [
      "루트 노드가 여러 건이어서 오류가 발생한다.",
      "COL3 값이 2인 중간 노드가 제거되면서 그 아래 가지까지 트리에서 단절된다.",
      "PRIOR 연산자는 CONNECT BY와 함께 사용할 수 없다.",
      "AND 조건은 계층형 질의에서 지원되지 않는다."
    ],
    "correctIndex": 1,
    "explanation": "`CONNECT BY` 절의 조건(`AND COL3 <> 2`) 은 트리 전개 자체에 적용되어 조건을 만족하지 못한 노드부터 그 하위 가지 전체가 따라오지 못한다. 표에서 'D2' 노드의 COL3=2 라 'D2' 가 제거되고, 그 자식인 'D2-1', 'D2-2' 도 함께 단절된다. `WHERE` 절에서 같은 조건을 주는 것과는 동작이 다르다. ① 루트가 여러 건이어도 오류는 나지 않고(이 문제는 START WITH 로 루트가 D 하나다), ③ PRIOR 는 CONNECT BY 에서 쓰는 연산자이며, ④ CONNECT BY 에도 AND 로 조건을 덧붙일 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "부서 테이블",
        "headers": [
          "부서ID",
          "상위부서ID",
          "COL3"
        ],
        "rows": [
          [
            "D",
            "NULL",
            "1"
          ],
          [
            "D1",
            "D",
            "1"
          ],
          [
            "D2",
            "D",
            "2"
          ],
          [
            "D3",
            "D",
            "1"
          ],
          [
            "D2-1",
            "D2",
            "1"
          ],
          [
            "D2-2",
            "D2",
            "1"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   부서\nSTART WITH 부서ID = 'D'\nCONNECT BY PRIOR 부서ID = 상위부서ID\n       AND COL3 <> 2;"
      }
    ]
  },
  {
    "id": 10030,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 31,
    "title": "아래 메달 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과 행 수를 차례대로 나열한 것은?",
    "options": [
      "㉠ 2, ㉡ 2, ㉢ 2",
      "㉠ 2, ㉡ 4, ㉢ 3",
      "㉠ 4, ㉡ 4, ㉢ 3",
      "㉠ 2, ㉡ 4, ㉢ 2"
    ],
    "correctIndex": 1,
    "explanation": "금 내림차순으로 놓으면 A 5, B·C·D 3, E 1 이다. ㉠ ROWS ONLY 는 정확히 2 행만 돌려준다(두 번째 행은 3 인 셋 중 하나). ㉡ WITH TIES 는 마지막으로 뽑힌 행과 정렬 값이 같은 행을 모두 함께 돌려준다. 두 번째 행의 금이 3 이라 B·C·D 가 모두 나와 A 와 함께 4 행이다. ㉢ 은 OFFSET 1 로 A 를 건너뛴 뒤 2 행을 뽑는데, 두 번째 행의 금 3 과 같은 행까지 더해 B·C·D 의 3 행이다. 정답은 ②번이다. ① 은 WITH TIES 를 무시했다. ③ 은 ROWS ONLY 도 동점을 함께 돌려준다고 보았다. ④ 는 OFFSET 을 쓰면 WITH TIES 가 동작하지 않는다고 보았다. ORDER BY 없이 FETCH 만 쓰면 어떤 행이 먼저 나올지 정해지지 않으므로, 상위 N 건은 항상 ORDER BY 와 함께 쓴다. PostgreSQL 16 에서 실행한 행 수도 2, 4, 3 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "메달",
        "headers": [
          "국가",
          "금"
        ],
        "rows": [
          [
            "A",
            "5"
          ],
          [
            "B",
            "3"
          ],
          [
            "C",
            "3"
          ],
          [
            "D",
            "3"
          ],
          [
            "E",
            "1"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 국가, 금 FROM 메달\nORDER  BY 금 DESC\nFETCH FIRST 2 ROWS ONLY;\n-- ㉡\nSELECT 국가, 금 FROM 메달\nORDER  BY 금 DESC\nFETCH FIRST 2 ROWS WITH TIES;\n-- ㉢\nSELECT 국가, 금 FROM 메달\nORDER  BY 금 DESC\nOFFSET 1 ROWS\nFETCH NEXT 2 ROWS WITH TIES;"
      }
    ]
  },
  {
    "id": 10031,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 32,
    "title": "아래 사원 테이블에 데이터가 들어 있는 상태에서 ALTER TABLE ㉠~㉣ 을 각각 실행할 때, 오류가 나는 것만 모두 고른 것은? (Oracle)",
    "options": [
      "㉠",
      "㉣",
      "㉠, ㉢",
      "㉠, ㉣"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 수당에는 이미 NULL 이 들어 있는 행이 있어 NOT NULL 제약을 걸 수 없다. ㉣ 데이터가 있는 숫자 칼럼의 자릿수를 줄이는 것은 허용되지 않는다(1001 처럼 네 자리 값도 있다). ㉡ 문자 칼럼 길이를 늘리는 것은 문제없고, ㉢ 처럼 NOT NULL 칼럼을 새로 추가해도 DEFAULT 가 있으면 기존 행에 기본값이 채워져 오류가 나지 않는다. 정답은 ④번이다. ③ 은 DEFAULT 가 있어도 NOT NULL 칼럼은 추가할 수 없다고 본 것이다. DEFAULT 없이 NOT NULL 칼럼을 추가하면 기존 행이 NULL 이 되어 오류가 난다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- 현재 데이터: (1001, '김하늘', NULL),\n--             (1002, '이바다', 300),\n--             (1003, '박구름', NULL)\nCREATE TABLE 사원 (\n  사번 NUMBER(4),\n  이름 VARCHAR2(10),\n  수당 NUMBER(5)\n);\n\n-- ㉠\nALTER TABLE 사원\n  MODIFY (수당 NOT NULL);\n-- ㉡\nALTER TABLE 사원\n  MODIFY (이름 VARCHAR2(20));\n-- ㉢\nALTER TABLE 사원\n  ADD (입사일 DATE DEFAULT SYSDATE\n       NOT NULL);\n-- ㉣\nALTER TABLE 사원\n  MODIFY (사번 NUMBER(3));"
      }
    ]
  },
  {
    "id": 10032,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 33,
    "title": "아래 두 테이블에 SQL ㉠, ㉡ 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "㉠ 1, 2\n㉡ 1, 2",
      "㉠ 1, 2, 2, NULL\n㉡ 결과 없음",
      "㉠ 1, 2, 2\n㉡ 결과 없음",
      "㉠ 1, 2, 2, NULL\n㉡ 1, 2, 2"
    ],
    "correctIndex": 1,
    "explanation": "㉠ 의 NOT EXISTS 는 주문 행마다 '판매에 같은 ITEM 이 있는가' 를 보고, 없으면 남긴다. 3 은 판매에 있어 빠진다. 1, 2, 2 는 짝이 없어 남는다. ITEM 이 NULL 인 행은 P.ITEM = O.ITEM 이 어느 행과도 참이 되지 않아(NULL 비교는 UNKNOWN) 짝이 없는 것으로 처리되어 남는다. 1, 2, 2, NULL 이다. ㉡ 의 NOT IN 은 목록의 모든 값과 달라야 하는데, 서브쿼리에 NULL 이 있어 그 비교가 늘 UNKNOWN 이라 어느 행도 TRUE 가 되지 않는다. 결과가 없다. 정답은 ②번이다. ① 은 같은 값 2 를 한 번만 남기고 NULL 영향도 무시했다. ③ 은 NOT EXISTS 에서도 NULL 행이 빠진다고 보았다. ④ 는 NOT IN 이 서브쿼리의 NULL 을 무시한다고 보았다. PostgreSQL 16 에서 실행한 결과도 ㉠ 1, 2, 2, NULL, ㉡ 0 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "ITEM",
          "수량"
        ],
        "rows": [
          [
            "O1",
            "1",
            "2"
          ],
          [
            "O2",
            "2",
            "1"
          ],
          [
            "O3",
            "3",
            "5"
          ],
          [
            "O4",
            "NULL",
            "3"
          ],
          [
            "O5",
            "2",
            "4"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "판매",
        "headers": [
          "판매번호",
          "ITEM",
          "금액"
        ],
        "rows": [
          [
            "S1",
            "3",
            "300"
          ],
          [
            "S2",
            "NULL",
            "150"
          ],
          [
            "S3",
            "4",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT ITEM\nFROM   주문 O\nWHERE  NOT EXISTS\n       (SELECT 1 FROM 판매 P\n         WHERE P.ITEM = O.ITEM);\n-- ㉡\nSELECT ITEM\nFROM   주문\nWHERE  ITEM NOT IN\n       (SELECT ITEM FROM 판매);"
      }
    ]
  },
  {
    "id": 10033,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 34,
    "title": "아래 SQL ㉠~㉤ 중 오류가 발생하는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉣",
      "㉡, ㉣, ㉤",
      "㉡, ㉣",
      "㉣, ㉤"
    ],
    "correctIndex": 1,
    "explanation": "집합 연산 결과의 칼럼 이름은 첫 번째 SELECT 에서 정해진다. 그래서 ORDER BY X(㉠)와 위치 번호 ORDER BY 1(㉢)은 되지만, 두 번째 SELECT 의 별칭 Y 로 정렬하는 ㉡ 은 오류다. 집합 연산으로 묶는 SELECT 들은 칼럼 수가 같아야 해서 ㉣ 은 오류이고, ORDER BY 는 맨 마지막에 한 번만 쓸 수 있어 중간에 넣은 ㉤ 도 오류다. 정답은 ②번이다. ① 은 칼럼 수만 본 것, ③ 은 ORDER BY 위치 규칙을 놓친 것, ④ 는 아무 SELECT 의 별칭으로나 정렬할 수 있다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT 1 AS X FROM DUAL\nUNION ALL\nSELECT 2 AS Y FROM DUAL\nORDER  BY X;                    -- ㉠\n\nSELECT 1 AS X FROM DUAL\nUNION ALL\nSELECT 2 AS Y FROM DUAL\nORDER  BY Y;                    -- ㉡\n\nSELECT 1 AS X FROM DUAL\nUNION ALL\nSELECT 2 AS Y FROM DUAL\nORDER  BY 1;                    -- ㉢\n\nSELECT 1, 2 FROM DUAL\nUNION ALL\nSELECT 3 FROM DUAL;             -- ㉣\n\nSELECT 1 FROM DUAL ORDER BY 1\nUNION ALL\nSELECT 2 FROM DUAL;             -- ㉤"
      }
    ]
  },
  {
    "id": 10034,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 35,
    "title": "아래 SQL 결과의 SELECT 컬럼 개수로 옳은 것은?",
    "options": [
      "1개",
      "2개",
      "3개",
      "4개"
    ],
    "correctIndex": 3,
    "explanation": "UNION 연산은 위·아래 SELECT의 컬럼 개수와 데이터 타입이 일치해야 한다. 첫 SELECT에 EMPNO, ENAME, YR, SAL 4개의 컬럼이 있으므로 결과 컬럼 개수도 4개가 된다. 별칭(YR)은 첫 SELECT에서 부여한 것이 결과 컬럼명으로 사용된다. ①②③ 처럼 컬럼이 줄지 않는다. 함수로 만든 YR 도 하나의 컬럼이고, UNION 은 행을 합칠 뿐 컬럼 수는 그대로다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "EMPNO",
          "ENAME",
          "HIREDATE",
          "SAL"
        ],
        "rows": [
          [
            "7839",
            "KING",
            "1981-11-17",
            "5000"
          ],
          [
            "7566",
            "JONES",
            "1981-04-02",
            "2975"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "EMP_HIST 테이블",
        "headers": [
          "EMPNO",
          "ENAME",
          "HIREDATE",
          "SAL"
        ],
        "rows": [
          [
            "7369",
            "SMITH",
            "1980-12-17",
            "800"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT EMPNO,\n       ENAME,\n       EXTRACT(YEAR FROM HIREDATE)\n         AS YR,\n       SAL\nFROM   EMP\nUNION\nSELECT EMPNO,\n       ENAME,\n       EXTRACT(YEAR FROM HIREDATE),\n       SAL\nFROM   EMP_HIST;"
      }
    ]
  },
  {
    "id": 10035,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 36,
    "title": "아래 명령 ㉠~㉤ 중 Oracle 에서 실행하는 순간 그 앞에 하던 작업까지 자동으로 COMMIT 되는 것만 모두 고른 것은?",
    "options": [
      "㉠, ㉢, ㉣",
      "㉠, ㉢",
      "㉠, ㉡, ㉢",
      "㉢, ㉣, ㉤"
    ],
    "correctIndex": 0,
    "explanation": "Oracle 에서 DDL 과 DCL 은 실행 전후로 자동 COMMIT 된다. TRUNCATE(㉠)와 RENAME(㉢)은 DDL, GRANT(㉣)는 DCL 이라 실행하는 순간 앞의 작업도 함께 확정된다. MERGE(㉡)는 DML 이라 COMMIT 이나 ROLLBACK 을 해야 끝나고, SAVEPOINT(㉤)는 트랜잭션 안의 지점을 표시하는 TCL 이라 아무것도 확정하지 않는다. 정답은 ①번이다. ② 는 DCL 도 자동 COMMIT 된다는 점을 놓친 것, ③ 은 행을 지우고 바꾸는 MERGE 를 DDL 로 본 것, ④ 는 TRUNCATE 를 DML 로 보고 SAVEPOINT 가 저장한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ TRUNCATE TABLE 로그\n㉡ MERGE INTO 재고 USING 입고 …\n㉢ RENAME 주문 TO 주문_old\n㉣ GRANT SELECT ON 주문 TO U1\n㉤ SAVEPOINT S1"
      }
    ]
  },
  {
    "id": 10036,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 37,
    "title": "아래 주문·배송 테이블에 대한 ㉠~㉢ 의 결과를 차례로 나열한 것은?",
    "options": [
      "1300, 600, 1700",
      "600, 600, 1000",
      "1300, 1300, 1700",
      "1300, 600, 1300"
    ],
    "correctIndex": 0,
    "explanation": "배송은 주문마다 여러 회차가 있을 수 있어, 조인하면 주문 행이 회차 수만큼 늘어난다. ㉠ 은 O1 이 2 번, O2 가 1 번, O3 가 3 번 나와 100 × 2 + 200 + 300 × 3 = 1300 이다. 배송이 없는 O4 는 빠진다. ㉡ 의 EXISTS 는 배송이 있는지만 확인하고 주문 행을 늘리지 않아 100 + 200 + 300 = 600 이다. ㉢ 은 ㉠ 처럼 늘어난 1300 에, 배송이 없어도 LEFT JOIN 으로 남는 O4 의 400 을 더해 1700 이다. 정답은 ①번이다. ② 는 조인해도 행이 늘지 않는다고 보았다. ③ 은 EXISTS 도 회차 수만큼 늘어난다고 보았다. ④ 는 LEFT JOIN 에서도 배송 없는 O4 가 빠진다고 보았다. PostgreSQL 16 에서 실행한 결과도 1300, 600, 1700 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "금액"
        ],
        "rows": [
          [
            "O1",
            "100"
          ],
          [
            "O2",
            "200"
          ],
          [
            "O3",
            "300"
          ],
          [
            "O4",
            "400"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "배송",
        "headers": [
          "주문번호",
          "회차"
        ],
        "rows": [
          [
            "O1",
            "1"
          ],
          [
            "O1",
            "2"
          ],
          [
            "O2",
            "1"
          ],
          [
            "O3",
            "1"
          ],
          [
            "O3",
            "2"
          ],
          [
            "O3",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT SUM(A.금액)\nFROM   주문 A, 배송 B\nWHERE  A.주문번호 = B.주문번호;\n-- ㉡\nSELECT SUM(A.금액)\nFROM   주문 A\nWHERE  EXISTS (SELECT 1 FROM 배송 B\n               WHERE  B.주문번호\n                    = A.주문번호);\n-- ㉢\nSELECT SUM(A.금액)\nFROM   주문 A LEFT OUTER JOIN 배송 B\n       ON A.주문번호 = B.주문번호;"
      }
    ]
  },
  {
    "id": 10037,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 38,
    "title": "아래 A, B 테이블에 대한 ㉠~㉢ 의 결과를 차례로 나열한 것은? (B 는 비어 있다)",
    "options": [
      "0, 2, 2",
      "2, 2, 2",
      "0, 0, 0",
      "0, 2, 0"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 의 카티션 곱은 2 × 0 = 0 행이다. 한쪽이 비어 있으면 곱도 비어 있다. ㉡ 의 LEFT OUTER JOIN 은 B 에 짝이 없어도 A 의 행을 남기므로 2행이다. ㉢ 의 인라인 뷰는 GROUP BY 없는 집계라 B 가 비어 있어도 CNT = 0 인 한 행을 돌려준다. 그래서 2 × 1 = 2행이다. 정답은 ①번이다. ② 는 빈 테이블과의 카티션 곱에서 A 행이 그대로 남는다고 본 값이다. ③ 은 빈 테이블이 끼면 어떤 조인이든 결과가 없다고 생각하면 나오는 값이다. ④ 는 빈 테이블에 COUNT(*) 를 하면 행이 나오지 않는다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "COL",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "a1",
            "가",
            "10"
          ],
          [
            "a2",
            "나",
            "20"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "COL",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "(빈 테이블)"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM A, B;\n-- ㉡\nSELECT COUNT(*)\nFROM   A LEFT OUTER JOIN B\n       ON 1 = 1;\n-- ㉢\nSELECT COUNT(*)\nFROM   A, (SELECT COUNT(*) AS CNT\n           FROM   B) V;"
      }
    ]
  },
  {
    "id": 10038,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 39,
    "title": "아래 TGT, SRC 테이블에 MERGE 를 수행한 뒤 TGT 의 ID 가 1 인 행과 3 인 행의 (V1, V2, V3) 로 옳은 것은?",
    "options": [
      "ID 1: (100, 100, NULL)\nID 3: (100, 100, 100)",
      "ID 1: (100, 100, 100)\nID 3: (100, 100, 100)",
      "ID 1: (10, 20, NULL)\nID 3: (100, 100, 100)",
      "ID 1: (100, 100, NULL)\nID 3: (100, 100, NULL)"
    ],
    "correctIndex": 0,
    "explanation": "MERGE 는 ON 조건으로 짝을 찾아, 짝이 있으면 UPDATE, 없으면 INSERT 한다. ID 1 은 SRC 에 있어 UPDATE 된다. SET 에 적은 V1, V2 만 100 으로 바뀌고 V3 는 손대지 않아 NULL 그대로다. ID 3 은 TGT 에 없어 INSERT 되고, VALUES 에 적은 대로 (100, 100, 100) 이 된다. ID 2 는 SRC 에 없어 MERGE 의 대상이 아니라 그대로다. 정답은 ①번이다. ② 는 UPDATE 가 V3 까지 바꾼다고 보았다. ③ 은 짝이 있는 행이 바뀌지 않는다고 보았다. ④ 는 INSERT 에서도 V3 가 빠진다고 보았다. PostgreSQL 16 에서 같은 순서로 실행한 결과도 ID 1 (100, 100, NULL), ID 3 (100, 100, 100) 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TGT",
        "headers": [
          "ID",
          "V1",
          "V2",
          "V3"
        ],
        "rows": [
          [
            "1",
            "10",
            "20",
            "NULL"
          ],
          [
            "2",
            "30",
            "40",
            "50"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "SRC",
        "headers": [
          "ID",
          "NAME",
          "AMT"
        ],
        "rows": [
          [
            "1",
            "가",
            "500"
          ],
          [
            "3",
            "다",
            "700"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "MERGE INTO TGT T\nUSING SRC S\nON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.V1 = 100, T.V2 = 100\nWHEN NOT MATCHED THEN\n  INSERT (ID, V1, V2, V3)\n  VALUES (S.ID, 100, 100, 100);"
      }
    ]
  },
  {
    "id": 10039,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 40,
    "title": "EMP(DEPT, SAL) 테이블에 대한 아래 ㉠~㉤ 중 오류가 나는 것을 모두 고른 것은? (Oracle 19c 기준)",
    "options": [
      "㉠",
      "㉠, ㉢",
      "㉠, ㉢, ㉤",
      "㉠, ㉢, ㉣, ㉤"
    ],
    "correctIndex": 2,
    "explanation": "SQL 은 FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY 순서로 처리된다. SELECT 절의 별칭은 SELECT 가 처리된 뒤에야 생기므로, 그보다 먼저 처리되는 WHERE(㉠), HAVING(㉢), GROUP BY(㉤)에서는 쓸 수 없다. ORDER BY 는 SELECT 뒤라 별칭(㉡)도, SELECT 목록의 위치 번호(㉣)도 쓸 수 있다. 정답은 ③번이다. ① 과 ② 는 GROUP BY·HAVING 에서 별칭을 쓸 수 있다고 본 것이고, ④ 는 ORDER BY 의 위치 번호도 안 된다고 본 것이다. 참고로 PostgreSQL 과 Oracle 23ai 는 GROUP BY 에 별칭을 허용하지만, 시험은 Oracle 19c 이하의 표준 처리 순서를 기준으로 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT SAL * 12 AS 연봉 FROM EMP\nWHERE  연봉 > 30000;\n-- ㉡\nSELECT SAL * 12 AS 연봉 FROM EMP\nORDER BY 연봉 DESC;\n-- ㉢\nSELECT DEPT, SUM(SAL) AS 합계\nFROM   EMP GROUP BY DEPT\nHAVING 합계 > 5000;\n-- ㉣\nSELECT DEPT, SUM(SAL) AS 합계\nFROM   EMP GROUP BY DEPT\nORDER BY 2 DESC;\n-- ㉤\nSELECT DEPT AS 부서, COUNT(*)\nFROM   EMP GROUP BY 부서;"
      }
    ]
  },
  {
    "id": 10040,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 41,
    "title": "아래 T 테이블에 대한 SQL 에서 C 가 NULL 인 행의 A, B, D 값으로 옳은 것은? (Oracle 기준)",
    "options": [
      "Y, N, N",
      "N, N, N",
      "Y, N, Y",
      "N, N, Y"
    ],
    "correctIndex": 0,
    "explanation": "A 의 단순 CASE 는 'C = NULL' 로 비교하는데, NULL 과의 = 비교는 UNKNOWN 이라 WHEN 이 맞지 않아 ELSE 의 'Y' 가 나온다. B 의 검색 CASE 는 IS NULL 로 검사하므로 'N' 이다. D 의 DECODE 는 예외적으로 NULL 과 NULL 을 같은 값으로 보기 때문에 'N' 이다. 정답은 ①번이다. ② 는 단순 CASE 도 NULL 을 잡는다고 본 것, ③ 은 DECODE 도 = 비교처럼 동작한다고 본 것, ④ 는 두 가지를 모두 거꾸로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "C",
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
            "NULL",
            "나"
          ],
          [
            "3",
            "2",
            "다"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT C,\n       CASE C WHEN NULL THEN 'N'\n              ELSE 'Y' END AS A,\n       CASE WHEN C IS NULL THEN 'N'\n            ELSE 'Y' END AS B,\n       DECODE(C, NULL, 'N', 'Y') AS D\nFROM   T;"
      }
    ]
  },
  {
    "id": 10041,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 42,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "NULL, NULL, 1, 0",
      "NULL, X, 1, 0",
      "1, X, 1, 1",
      "NULL, X, NULL, NULL"
    ],
    "correctIndex": 1,
    "explanation": "NULL 과의 산술 연산은 결과가 NULL 이라 A 는 NULL 이다. Oracle 의 CONCAT(과 ||)은 NULL 을 빈 문자열처럼 이어 붙여 B 는 'X' 다. C 는 NVL 이 NULL 을 먼저 0 으로 바꾼 뒤 1 을 더해 1 이다. D 의 COUNT(NULL) 은 셀 값이 NULL 하나뿐이라 0 이다(COUNT 는 NULL 을 세지 않고, 결과가 NULL 이 되지도 않는다). 정답은 ②번이다. ① 은 문자열 연결도 NULL 이 된다고 본 것, ③ 은 NULL 을 0 처럼 계산한 것, ④ 는 NVL 뒤의 덧셈과 COUNT 도 NULL 이 된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT 1 + NULL              AS A,\n       CONCAT('X', NULL)     AS B,\n       NVL(NULL, 0) + 1      AS C,\n       (SELECT COUNT(NULL)\n        FROM   DUAL)         AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10042,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 43,
    "title": "아래 CREATE TABLE 과 INSERT 를 수행한 뒤 COUNT(*) 와 남은 행의 ID 로 옳은 것은? (실패한 문장만 취소된다)",
    "options": [
      "COUNT 1 / ID 1",
      "COUNT 1 / ID 3",
      "COUNT 2 / ID 2",
      "COUNT 0 / 행 없음"
    ],
    "correctIndex": 1,
    "explanation": "CHECK (VAL > 0) 때문에 -1 과 0 을 넣는 INSERT 는 실패하고, 실패한 그 문장만 취소된다. 그래서 1 하나만 남아 COUNT 는 1 이다. IDENTITY 는 내부 시퀀스에서 번호를 먼저 받은 뒤 제약을 검사하므로, 실패한 두 문장도 1, 2 를 써 버렸다. 마지막 INSERT 는 3 을 받는다. 정답은 ②번이다. ① 은 실패한 문장은 번호를 쓰지 않는다고 착각한 결과다. ③ 은 0 도 CHECK (VAL > 0) 를 통과한다고 보았다. ④ 는 한 문장이 실패하면 트랜잭션 전체가 취소된다고 착각한 결과다. 시퀀스로 받은 번호는 롤백해도 되돌아가지 않아 중간이 비는 일이 흔하다. PostgreSQL 16 의 IDENTITY 로 실행해도 COUNT 1, ID 3 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T (\n  ID  NUMBER GENERATED ALWAYS\n      AS IDENTITY\n      (START WITH 1 INCREMENT BY 1),\n  VAL NUMBER CHECK (VAL > 0)\n);\nINSERT INTO T(VAL) VALUES (-1);\nINSERT INTO T(VAL) VALUES ( 0);\nINSERT INTO T(VAL) VALUES ( 1);\nCOMMIT;\nSELECT COUNT(*), MAX(ID) FROM T;"
      }
    ]
  },
  {
    "id": 10043,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 44,
    "title": "테이블 T 를 참조하는 뷰 V 가 있다. 아래 ㉠ 을 실행하고, 이어서 ㉡ 을 실행했을 때의 결과로 옳은 것은? (표준 SQL·PostgreSQL 기준)",
    "options": [
      "㉠ 은 오류라 T·V 모두 남고, ㉡ 은 T 와 V 를 함께 삭제한다.",
      "㉠ 은 T 만 삭제하고 V 는 남기며, ㉡ 은 아무것도 하지 않는다.",
      "㉠ 은 오류라 T·V 모두 남고, ㉡ 은 T 만 삭제하고 V 는 남긴다.",
      "㉠ 은 T 와 V 를 함께 삭제하고, ㉡ 은 오류다."
    ],
    "correctIndex": 0,
    "explanation": "RESTRICT 는 삭제할 테이블에 기대는 객체(뷰, 외래키 등)가 하나라도 있으면 삭제를 거부한다. 그래서 ㉠ 은 오류가 나고 아무것도 지워지지 않는다. CASCADE 는 기대는 객체까지 함께 지우므로 ㉡ 은 T 와 V 를 모두 삭제한다. 정답은 ①번이다. Oracle 은 DROP TABLE … CASCADE CONSTRAINTS 로 참조하는 외래키 제약만 지우고, 뷰는 지우지 않고 사용할 수 없는 상태로 남긴다는 점이 다르다. ② 와 ④ 는 RESTRICT 를 잘못 이해한 것, ③ 은 CASCADE 가 뷰를 지우지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nDROP TABLE T RESTRICT;\n-- ㉡\nDROP TABLE T CASCADE;"
      }
    ]
  },
  {
    "id": 10044,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 45,
    "title": "아래 EMP 테이블에 대한 SQL 의 결과(A, B, C)로 옳은 것은?",
    "options": [
      "A 350, B 650, C 3",
      "A 350, B 650, C 4",
      "A 650, B 650, C 3",
      "A 950, B 650, C 3"
    ],
    "correctIndex": 0,
    "explanation": "NVL(COMM, SAL) 은 COMM 이 NULL 이면 SAL 을, 아니면 COMM 을 그대로 돌려준다. 더하는 함수가 아니다. 행마다 가 300, 나 50, 다 0, 라 NULL 이라 A = 350, NULL 이 아닌 값은 3개라 C = 3 이다. COMM + SAL 은 둘 중 하나라도 NULL 이면 NULL 이라 나 450, 다 200 만 더해져 B = 650 이다. 정답은 ①번이다. ② 는 COUNT 가 NULL 도 센다고 본 것, ③ 은 NVL 을 COMM + SAL 처럼 본 것, ④ 는 NVL 을 NULL 을 0 으로 바꾼 덧셈으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "이름",
          "SAL",
          "COMM"
        ],
        "rows": [
          [
            "가",
            "300",
            "NULL"
          ],
          [
            "나",
            "400",
            "50"
          ],
          [
            "다",
            "200",
            "0"
          ],
          [
            "라",
            "NULL",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(NVL(COMM, SAL))   AS A,\n       SUM(COMM + SAL)        AS B,\n       COUNT(NVL(COMM, SAL))  AS C\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 10045,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 46,
    "title": "아래 EMP 테이블에서 부서별 급여 상위 3위까지 조회하려 한다. 빈칸에 들어갈 분석 함수로 가장 적절한 것은?",
    "options": [
      "DENSE_RANK",
      "ROWNUM",
      "NTILE",
      "CUME_DIST"
    ],
    "correctIndex": 0,
    "explanation": "부서 내 동률을 같은 순위로 매기되 다음 순위를 건너뛰지 않는 `DENSE_RANK` 가 \"상위 N 위까지\" 조회에 가장 적합하다. 예: 부서 A 의 급여가 (5000, 4000, 4000, 3000) 일 때 DENSE_RANK 는 (1, 2, 2, 3) 을 부여해 RNK ≤ 3 으로 4 명 모두 조회 가능. ② `ROWNUM` 은 분석 함수가 아니며 `PARTITION BY` 와 함께 쓸 수 없고, ③ `NTILE` 은 등분 그룹을 매기는 용도, ④ `CUME_DIST` 는 누적 분포 비율(0~1) 을 반환하므로 상위 3 명 필터링에 부적합.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "부서",
          "사원",
          "급여"
        ],
        "rows": [
          [
            "A",
            "김철수",
            "5000"
          ],
          [
            "A",
            "이영희",
            "4000"
          ],
          [
            "A",
            "박민수",
            "4000"
          ],
          [
            "A",
            "최지훈",
            "3000"
          ],
          [
            "B",
            "정수민",
            "4500"
          ],
          [
            "B",
            "강호동",
            "3500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 부서, 사원, 급여\nFROM ( SELECT 부서, 사원, 급여,\n              (  ?  ) OVER (\n                PARTITION BY 부서\n                ORDER BY 급여 DESC)\n              AS RNK\n       FROM   EMP )\nWHERE RNK <= 3;"
      }
    ]
  },
  {
    "id": 10046,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 47,
    "title": "아래 EMP, DEPT 테이블에서 어느 부서에도 속하지 않는 직원을 모두 조회하는 SQL 로 가장 적절한 것은?",
    "options": [
      "SELECT *\nFROM   EMP E, DEPT D\nWHERE  E.DEPTNO = D.DEPTNO;",
      "SELECT *\nFROM   EMP\nWHERE  DEPTNO IS NULL\n   OR  DEPTNO NOT IN\n       (SELECT DEPTNO FROM DEPT);",
      "SELECT *\nFROM   EMP E LEFT JOIN DEPT D\n       ON E.DEPTNO = D.DEPTNO\nWHERE  D.DEPTNO IS NOT NULL;",
      "SELECT *\nFROM   EMP\nWHERE  DEPTNO NOT IN\n       (SELECT DEPTNO FROM DEPT);"
    ],
    "correctIndex": 1,
    "explanation": "어느 부서에도 속하지 않는 직원은 두 경우다. (a) DEPTNO 가 NULL 인 B, F, (b) DEPTNO 는 있지만 DEPT 에 없는 C(99), E(30). 모두 4 명이다. ② 는 OR 로 두 경우를 함께 잡아 B, C, E, F 를 돌려준다. 정답은 ②번이다. ① 일반 조인은 부서가 맞는 A, D 만 남긴다. ③ LEFT JOIN 후 IS NOT NULL 도 매칭된 A, D 만 남겨 정반대다. ④ NOT IN 만 쓰면 C, E 는 잡지만 DEPTNO 가 NULL 인 B, F 는 NULL 비교가 UNKNOWN 이라 빠진다. PostgreSQL 16 에서 ② 는 B, C, E, F, ④ 는 C, E 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "ENAME",
          "DEPTNO"
        ],
        "rows": [
          [
            "1",
            "A",
            "10"
          ],
          [
            "2",
            "B",
            "NULL"
          ],
          [
            "3",
            "C",
            "99"
          ],
          [
            "4",
            "D",
            "20"
          ],
          [
            "5",
            "E",
            "30"
          ],
          [
            "6",
            "F",
            "NULL"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "DEPT",
        "headers": [
          "DEPTNO",
          "DNAME",
          "LOC"
        ],
        "rows": [
          [
            "10",
            "영업",
            "서울"
          ],
          [
            "20",
            "인사",
            "부산"
          ],
          [
            "40",
            "기획",
            "대전"
          ]
        ]
      }
    ]
  },
  {
    "id": 10047,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 48,
    "title": "아래 판매 테이블에 GROUP BY CUBE(지역, 분기) 와 GROUP BY ROLLUP(지역, 분기) 를 각각 실행했다. CUBE 결과에만 있는 행의 수와 그 행들의 묶음으로 옳은 것은?",
    "options": [
      "3, 지역별 소계 (지역, NULL)",
      "5, 분기별 소계 (NULL, 분기)",
      "3, 분기별 소계 (NULL, 분기)",
      "1, 전체 합계 (NULL, NULL)"
    ],
    "correctIndex": 2,
    "explanation": "ROLLUP(지역, 분기) 는 (지역, 분기) → (지역) → () 순으로 묶어 지역·분기별 5 행, 지역별 소계 3 행, 전체 합계 1 행의 9 행이다. CUBE(지역, 분기) 는 가능한 모든 조합을 묶어 여기에 분기별 소계 (NULL, 분기) 가 더해진다. 분기는 Q1, Q2, Q3 세 가지라 3 행이 더 생겨 12 행이다. 그래서 CUBE 결과에만 있는 행은 분기별 소계 3 행이다. 정답은 ③번이다. ① 은 지역별 소계로 보았는데, 지역별 소계는 ROLLUP 에도 있다. ② 는 원래 데이터의 행 수(5)를 셌다. 분기별 소계는 서로 다른 분기의 수만큼 생긴다. ④ 의 전체 합계는 두 결과에 모두 있다. PostgreSQL 16 에서 실행하면 CUBE 12 행, ROLLUP 9 행이고, CUBE 에만 있는 행은 (NULL, Q1), (NULL, Q2), (NULL, Q3) 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "판매",
        "headers": [
          "지역",
          "분기",
          "금액"
        ],
        "rows": [
          [
            "서울",
            "Q1",
            "10"
          ],
          [
            "서울",
            "Q2",
            "20"
          ],
          [
            "부산",
            "Q1",
            "30"
          ],
          [
            "부산",
            "Q3",
            "15"
          ],
          [
            "대구",
            "Q2",
            "25"
          ]
        ]
      }
    ]
  },
  {
    "id": 10048,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 49,
    "title": "아래 MEMBER 테이블에 ㉠~㉤ 을 순서대로 하나씩 실행할 때 성공하는 INSERT 만 모두 고른 것은? (오류가 난 문장만 실패한다)",
    "options": [
      "㉠, ㉤",
      "㉠, ㉢, ㉤",
      "㉠, ㉡, ㉤",
      "㉠, ㉡, ㉢, ㉤"
    ],
    "correctIndex": 1,
    "explanation": "CHECK 는 조건이 거짓일 때만 막고, 결과가 UNKNOWN 이면 통과시킨다. ㉢ 의 NULL 은 NULL IN ('M', 'F') 가 UNKNOWN 이라 들어간다(막으려면 NOT NULL 을 함께 건다). ㉡ 의 소문자 'm' 은 'M' 과 다른 값이라 CHECK 위반이고, ㉣ 의 'MF' 는 CHAR(1) 보다 길어 값이 너무 크다는 오류가 난다. ㉠·㉤ 은 정상이다. 정답은 ②번이다. ① 은 CHECK 가 NULL 도 막는다고 착각했다. ③ 과 ④ 는 문자 비교가 대소문자를 구분하지 않는다고 보았다. PostgreSQL 16 에서도 ㉡ 은 CHECK 위반, ㉣ 은 value too long 오류이고 a, c, e 가 남는다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE MEMBER (\n  ID  VARCHAR2(10) PRIMARY KEY,\n  SEX CHAR(1)\n      CHECK (SEX IN ('M', 'F'))\n);\n㉠ INSERT … VALUES ('a', 'M');\n㉡ INSERT … VALUES ('b', 'm');\n㉢ INSERT … VALUES ('c', NULL);\n㉣ INSERT … VALUES ('d', 'MF');\n㉤ INSERT … VALUES ('e', 'F');"
      }
    ]
  },
  {
    "id": 10049,
    "examSetId": "round-60",
    "examLabel": "제60회 (2026년 3월)",
    "round": 60,
    "subject": "2과목",
    "number": 50,
    "title": "아래 주문 테이블에 대한 ㉠~㉢ 에서 (㉠ 의 C001 주문건수, ㉡ 의 C001 주문건수, ㉢ 의 결과 행 수, ㉠ 의 C003 주문건수) 로 옳은 것은?",
    "options": [
      "(3, 1, 2, 2)",
      "(3, 3, 2, 2)",
      "(3, 1, 2, 1)",
      "(1, 1, 2, 1)"
    ],
    "correctIndex": 0,
    "explanation": "WHERE 는 그룹을 만들기 전에 행을 거르고, HAVING 은 그룹을 만든 뒤 그룹을 거른다. ㉠ 은 고객별로 묶은 뒤 최대 수량이 10 을 넘는 그룹 C001(최대 12), C003(최대 15)만 남긴다. 그룹 안의 행은 그대로라 C001 은 3건, C003 은 NULL 행까지 COUNT(*) 로 2건이다. ㉡ 은 먼저 수량 > 10 인 행만 남기므로 C001 은 12 한 건이다. ㉢ 은 수량 합이 16 을 넘는 C001(20), C002(17) 두 그룹이라 2행이다. C003 은 SUM 이 NULL 을 빼고 15 라 빠진다. 정답은 ①번이다. ② 는 WHERE 와 HAVING 을 같게 본 값이다. ③ 은 COUNT(*) 도 NULL 행을 뺀다고 생각하면 나오는 값이다. ④ 는 HAVING 도 그룹 안의 행을 조건에 맞는 것만 남긴다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "고객ID",
          "수량"
        ],
        "rows": [
          [
            "C001",
            "5"
          ],
          [
            "C001",
            "12"
          ],
          [
            "C001",
            "3"
          ],
          [
            "C002",
            "8"
          ],
          [
            "C002",
            "9"
          ],
          [
            "C003",
            "15"
          ],
          [
            "C003",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 고객ID, COUNT(*) AS 주문건수\nFROM   주문 GROUP BY 고객ID\nHAVING MAX(수량) > 10;\n-- ㉡\nSELECT 고객ID, COUNT(*) AS 주문건수\nFROM   주문 WHERE 수량 > 10\nGROUP BY 고객ID;\n-- ㉢\nSELECT 고객ID, COUNT(수량)\nFROM   주문 GROUP BY 고객ID\nHAVING SUM(수량) > 16;"
      }
    ]
  }
];
