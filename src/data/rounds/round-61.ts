// Auto-generated from PDF + blog + scripts/authored/round-61.json
// 제61회 — 2026년 5월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_61: QuizQuestion[] = [
  {
    "id": 9950,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 1,
    "title": "영업팀용으로 아래 뷰를 만들었다. 이 외부 스키마에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "영업팀이 업무에 필요한 데이터만 골라 볼 수 있다.",
      "같은 데이터베이스에 팀마다 서로 다른 외부 스키마를 여러 개 둘 수 있다.",
      "이 뷰를 정의하면 데이터 파일 배치와 인덱스 같은 저장 구조도 함께 정해진다.",
      "신용등급·연간구매액 같은 칼럼을 빼서 영업팀이 접근할 수 있는 범위를 제한할 수 있다."
    ],
    "correctIndex": 2,
    "explanation": "뷰는 사용자·업무별로 필요한 데이터만 보여 주는 외부 스키마다. 데이터 파일 배치나 인덱스 같은 저장 구조는 내부 스키마에서 정하며, 뷰를 정의한다고 함께 정해지지 않는다. 그래서 ③ 이 옳지 않다. ① 영업팀_고객 뷰는 고객번호·이름·연락처·담당자만 보여 준다. ② 회계팀용으로 신용등급·연간구매액을 담은 뷰를 따로 두는 식으로 외부 스키마를 여러 개 둘 수 있다. ④ 표에서 X 인 신용등급·연간구매액을 뷰에서 뺐으므로 영업팀은 이 칼럼을 볼 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "고객 테이블 칼럼",
        "headers": [
          "칼럼",
          "타입",
          "뷰에 포함"
        ],
        "rows": [
          [
            "고객번호",
            "VARCHAR(10)",
            "O"
          ],
          [
            "이름",
            "VARCHAR(30)",
            "O"
          ],
          [
            "연락처",
            "VARCHAR(20)",
            "O"
          ],
          [
            "담당자",
            "VARCHAR(30)",
            "O"
          ],
          [
            "신용등급",
            "CHAR(1)",
            "X"
          ],
          [
            "연간구매액",
            "NUMBER(12)",
            "X"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "CREATE VIEW 영업팀_고객 AS\nSELECT 고객번호, 이름,\n       연락처, 담당자\nFROM   고객;"
      }
    ]
  },
  {
    "id": 9951,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 2,
    "title": "[회원] 속성의 도메인이 아래와 같을 때, 도메인을 어겨 입력할 수 없는 값은? (성별, 나이, 가입일 순)",
    "options": [
      "('W', 30, 2026-01-05)",
      "('F', 0, 2026-01-05)",
      "('M', 150, 2025-12-31)",
      "('M', 45, 2024-02-29)"
    ],
    "correctIndex": 0,
    "explanation": "도메인은 속성이 가질 수 있는 값의 타입·길이·허용 범위를 정한 것이다. 성별은 'M', 'F' 만 허용하므로 'W' 는 길이가 1이어도 도메인을 어긴다. 정답은 ①번이다. ② 나이 0 과 ③ 나이 150 은 허용 범위의 양 끝값이라 들어갈 수 있다. ④ 2024년은 윤년이라 2월 29일이 있는 올바른 날짜다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "도메인 정의",
        "headers": [
          "속성",
          "타입",
          "허용 범위"
        ],
        "rows": [
          [
            "성별",
            "CHAR(1)",
            "'M', 'F'"
          ],
          [
            "나이",
            "NUMBER(3)",
            "0 ~ 150"
          ],
          [
            "가입일",
            "DATE",
            "올바른 날짜"
          ]
        ]
      }
    ]
  },
  {
    "id": 9952,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 3,
    "title": "아래 병원 업무의 엔터티를 유형·무형(유형·개념·사건) 기준으로 분류한 것으로 옳은 것은?",
    "options": [
      "의사 - 개념 엔터티, 진료 - 사건 엔터티",
      "진료과목 - 유형 엔터티, 진료 - 개념 엔터티",
      "의사 - 유형 엔터티, 진료과목 - 사건 엔터티",
      "의사 - 유형 엔터티, 진료과목 - 개념 엔터티, 진료 - 사건 엔터티"
    ],
    "correctIndex": 3,
    "explanation": "유무형 기준은 유형·개념·사건 엔터티로 나눈다. 유형 엔터티는 물리적 형태가 있고 안정적인 대상(의사), 개념 엔터티는 물리적 형태 없이 개념으로만 존재하는 대상(진료과목), 사건 엔터티는 업무를 하면서 발생하는 대상(진료)이다. 정답은 ④번이다. ① 의사는 실체가 있는 유형 엔터티다. ② 진료과목은 형태가 없는 개념이고 진료는 업무 중 생기는 사건이다. ③ 진료과목은 발생하는 일이 아니라 개념이다. 기본·중심·행위는 발생 시점 기준이라 이 분류와 섞지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "엔터티",
        "headers": [
          "엔터티",
          "설명"
        ],
        "rows": [
          [
            "의사",
            "병원에 근무하는 사람"
          ],
          [
            "진료과목",
            "내과·외과 같은 구분"
          ],
          [
            "진료",
            "환자가 진료받은 일"
          ]
        ]
      }
    ]
  },
  {
    "id": 9953,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 4,
    "title": "아래 ERD 처럼 회사 → 부서 → 팀 이 모두 식별 관계로 이어져 있다. 팀 → 사원 을 식별 관계로 만들 때와 비식별 관계로 만들 때, 사원 테이블 기본키의 칼럼 수로 옳은 것은? (순서대로)",
    "options": [
      "1, 1",
      "4, 1",
      "4, 4",
      "1, 4"
    ],
    "correctIndex": 1,
    "explanation": "식별 관계는 부모의 기본키 전체를 자식 기본키에 물려준다. 팀의 기본키가 회사ID + 부서ID + 팀ID 이므로, 팀 → 사원 이 식별 관계면 사원의 기본키는 이 셋에 사번을 더해 4칼럼이 된다. 비식별 관계로 만들면 팀의 키 3칼럼은 사원의 일반 칼럼(외래키)으로만 들어가고, 기본키는 사번 1칼럼이다. 정답은 ②번이다. 이렇게 식별 관계가 길게 이어져 자식의 기본키가 계속 길어질 때가 비식별 관계로 바꾸는 것을 검토할 대표적인 상황이다. ① 은 식별 관계에서도 키가 늘지 않는다고 본 것, ③ 은 비식별 관계에서도 부모 키가 기본키에 들어간다고 본 것, ④ 는 두 경우를 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "회사·부서·팀·사원 ERD (사원은 관계 결정 전)",
        "mermaid": "erDiagram\n    회사 ||--|{ 부서 : \"소속\"\n    부서 ||--|{ 팀 : \"소속\"\n    회사 {\n        string 회사ID PK\n    }\n    부서 {\n        string 회사ID PK, FK\n        string 부서ID PK\n    }\n    팀 {\n        string 회사ID PK, FK\n        string 부서ID PK, FK\n        string 팀ID PK\n    }\n    사원 {\n        string 사번 PK\n        string 이름\n    }"
      }
    ]
  },
  {
    "id": 9954,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 5,
    "title": "아래 ERD 에서 강좌 쪽 끝의 동그라미를 세로줄로 바꾸었다(강좌 쪽: 0개 이상 → 1개 이상). 이로 인해 생기는 변화로 옳은 것만 모두 고른 것은?",
    "options": [
      "가",
      "가, 나",
      "나, 다",
      "가, 나, 다"
    ],
    "correctIndex": 1,
    "explanation": "관계선택사양은 상대 엔터티가 반드시 있어야 하는지를 정하며, 업무 규칙에 따라 결정된다. 강좌 쪽 끝이 필수로 바뀌면 강사 한 명에게 강좌가 적어도 하나 있어야 하므로 강좌 없는 강사는 있을 수 없다(가). 그래서 강사를 넣을 때 강좌도 함께 넣어야 하고, 두 작업은 한 트랜잭션으로 묶인다(나). 관계선택사양은 트랜잭션 범위를 알려 주는 역할도 한다. 까마귀발은 그대로라 한 강사가 여러 강좌를 맡는 1:M 은 바뀌지 않는다(다는 틀림). 정답은 ②번이다. ① 은 트랜잭션과의 관계를 놓친 것, ③·④ 는 선택사양을 바꾸면 관계차수도 바뀐다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "강사·강좌 ERD (변경 전)",
        "mermaid": "erDiagram\n    강사 ||..o{ 강좌 : \"담당\"\n    강사 {\n        string 강사번호 PK\n    }\n    강좌 {\n        string 강좌번호 PK\n        string 강사번호 FK\n    }"
      },
      {
        "type": "text",
        "content": "가) 강좌를 하나도 맡지 않은 강사는 등록할 수 없다.\n나) 강사를 새로 등록할 때 그 강사의 강좌도 같은 트랜잭션에서 함께 등록해야 한다.\n다) 한 강사가 여러 강좌를 맡을 수 없게 된다."
      }
    ]
  },
  {
    "id": 9955,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 6,
    "title": "아래 ㉠, ㉡ 은 UML 클래스 사이의 관계다. 관계 종류와 표기를 바르게 짝지은 것은?",
    "options": [
      "㉠ 의존(점선) / ㉡ 연관(실선)",
      "㉠ 연관(점선) / ㉡ 의존(실선)",
      "㉠ 의존(실선) / ㉡ 연관(점선)",
      "㉠ 연관(실선) / ㉡ 의존(점선)"
    ],
    "correctIndex": 3,
    "explanation": "UML 클래스 다이어그램에서 연관 관계는 상대를 멤버 변수로 두고 계속 참조하는 관계로 실선으로 그리며, 데이터 모델링의 존재적 관계에 해당한다. 의존 관계는 메서드의 파라미터·지역 변수처럼 상대의 행위가 있을 때만 잠깐 쓰는 관계로 점선으로 그리며, 행위적 관계에 해당한다. ㉠ 은 연관(실선), ㉡ 은 의존(점선)이다. 정답은 ④번이다. ① 은 두 관계를 바꿔 본 것, ② 는 표기만 바꿔 본 것, ③ 은 종류와 표기를 모두 바꿔 본 것이다. ERD 는 존재적 관계와 행위적 관계를 구분하지 않고 같은 관계선으로 그린다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 주문 클래스가 고객 객체를 멤버 변수로 들고 계속 참조한다.\n㉡ 주문 클래스의 할인 계산 메서드가 쿠폰계산기 객체를 파라미터로 받아 그때만 쓴다."
      }
    ]
  },
  {
    "id": 9956,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 7,
    "title": "아래 [수강] 엔터티의 식별자에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "수강번호는 유일성과 최소성을 만족하므로 후보키다.",
      "(학번, 과목코드, 학기) 는 업무 규칙에 따라 유일하고, 어느 하나를 빼면 유일성이 깨지므로 후보키다.",
      "(학번, 과목코드, 학기, 성적) 도 유일성을 만족하므로 후보키다.",
      "(학번, 과목코드) 는 다른 학기에 다시 신청하면 값이 겹치므로 후보키가 아니다."
    ],
    "correctIndex": 2,
    "explanation": "후보키는 유일성과 최소성을 모두 만족해야 한다. (학번, 과목코드, 학기, 성적) 은 유일하긴 하지만, 성적을 빼도 (학번, 과목코드, 학기) 만으로 유일하므로 최소성을 만족하지 못한다. 이런 키는 슈퍼키다. 그래서 ③ 이 옳지 않고, 정답은 ③번이다. ① 수강번호는 하나만으로 중복이 없어 후보키다. ② 업무 규칙상 세 칼럼 조합은 한 번만 나오고, 학기를 빼면 재수강이, 학번이나 과목코드를 빼면 다른 학생이나 과목이 겹친다. ④ 재수강하면 (학번, 과목코드) 가 같은 행이 둘이 되므로 유일하지 않다.",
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
            "수강번호",
            "일련번호(중복 없음)"
          ],
          [
            "학번",
            "학생 번호"
          ],
          [
            "과목코드",
            "과목 번호"
          ],
          [
            "학기",
            "예: 2025-1"
          ],
          [
            "성적",
            "NULL 허용"
          ]
        ]
      },
      {
        "type": "text",
        "content": "업무 규칙: 한 학생은 같은 학기에 같은 과목을 한 번만 신청할 수 있고, 다른 학기에는 다시 신청할 수 있다."
      }
    ]
  },
  {
    "id": 9957,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 8,
    "title": "아래 주문상품 테이블(기본키: 주문ID + 상품ID)이 위배하는 정규형은?",
    "options": [
      "제1정규형 위배",
      "제2정규형 위배",
      "제3정규형 위배",
      "위배하고 있지 않음"
    ],
    "correctIndex": 2,
    "explanation": "칸마다 값이 하나라 제1정규형은 만족한다. 쿠폰은 주문상품마다 따로 적용하므로 쿠폰코드는 주문ID + 상품ID 전체에 종속되고, 기본키 일부에만 종속된 속성이 없어 제2정규형도 만족한다. 그런데 쿠폰명은 키가 아닌 쿠폰코드로 정해져(쿠폰코드 → 쿠폰명), 기본키 → 쿠폰코드 → 쿠폰명 으로 이어지는 이행 종속이 있다. 그래서 제3정규형을 위배한다. 정답은 ③번이다. 복합키라는 이유만으로 제2정규형 위배라고 보지 않도록 주의한다. 해결하려면 쿠폰(쿠폰코드, 쿠폰명)을 떼어 낸다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문상품 (수량 등 다른 칼럼 생략)",
        "headers": [
          "주문ID",
          "상품ID",
          "쿠폰코드",
          "쿠폰명"
        ],
        "rows": [
          [
            "O1",
            "P1",
            "C10",
            "첫구매"
          ],
          [
            "O1",
            "P2",
            "C20",
            "신학기"
          ],
          [
            "O2",
            "P3",
            "C10",
            "첫구매"
          ]
        ]
      },
      {
        "type": "text",
        "content": "쿠폰코드가 같으면 쿠폰명도 항상 같다. 쿠폰은 주문상품마다 따로 적용한다."
      }
    ]
  },
  {
    "id": 9958,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 9,
    "title": "계좌는 개인고객 또는 법인고객 중 정확히 한 곳에만 속해야 하는 배타적 관계다. 아래처럼 외래키 두 칼럼으로 구현했을 때 이 규칙을 어기는 계좌만 모두 고른 것은?",
    "options": [
      "A3",
      "A3, A4",
      "A4",
      "없음"
    ],
    "correctIndex": 1,
    "explanation": "배타적 관계는 여러 관계 중 반드시 하나만 맺는 관계다(ERD 에서는 관계선들을 호(arc)로 묶어 표시한다). 외래키를 칼럼 둘로 나눠 구현하면 '둘 중 정확히 하나만 값이 있어야 한다' 는 조건을 지켜야 한다. A1·A2 는 한쪽만 값이 있어 맞고, A3 은 둘 다 값이 있어 두 곳에 속하며, A4 는 둘 다 비어 어디에도 속하지 않는다. 정답은 ②번이다. ① 은 어디에도 속하지 않아도 된다고 본 것, ③ 은 두 곳에 동시에 속해도 된다고 본 것, ④ 는 칼럼이 나뉘어 있으면 규칙을 따질 수 없다고 본 것이다. 이런 조건은 CHECK 제약으로 막을 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "계좌",
        "headers": [
          "계좌번호",
          "개인고객번호",
          "법인고객번호"
        ],
        "rows": [
          [
            "A1",
            "P1",
            "NULL"
          ],
          [
            "A2",
            "NULL",
            "C1"
          ],
          [
            "A3",
            "P2",
            "C2"
          ],
          [
            "A4",
            "NULL",
            "NULL"
          ]
        ]
      }
    ]
  },
  {
    "id": 9959,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "1과목",
    "number": 10,
    "title": "주문 저장 트랜잭션이 아래 ㉠ → ㉡ → ㉢ 순서로 실행되다가, ㉢ 에서 재고수량이 CHECK(재고수량 >= 0) 제약을 어겨 실패했다. 원자성을 지키는 DBMS 에서 일어나는 일로 옳은 것은?",
    "options": [
      "㉠·㉡ 의 변경도 모두 취소되어 트랜잭션 시작 전 상태로 돌아간다.",
      "㉠·㉡ 은 이미 실행되었으므로 그대로 남고 ㉢ 만 취소된다.",
      "㉠ 은 남고, ㉠ 과 함께 묶인 ㉡ 만 취소된다.",
      "실패한 ㉢ 은 재고가 생길 때까지 기다렸다가 자동으로 다시 실행된다."
    ],
    "correctIndex": 0,
    "explanation": "키보드(P20) 재고는 1개인데 ㉢ 이 2개를 빼려 해 재고수량이 -1 이 되므로 CHECK 제약에 걸려 실패한다. 원자성(Atomicity) 은 트랜잭션의 작업이 모두 반영되거나 모두 취소되어야 한다는 성질이다. 그래서 이미 실행된 ㉠ 주문 저장과 ㉡ 주문상세 저장도 모두 취소되어 시작 전 상태로 돌아간다. 정답은 ①번이다. ② 처럼 ㉠·㉡ 만 남으면 재고는 그대로인데 주문만 생겨 데이터가 어긋난다. ③ 트랜잭션 안에서 일부만 골라 취소하는 것은 원자성이 아니다. ④ DBMS 는 실패한 문장을 기다렸다가 자동으로 다시 실행하지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "재고",
        "headers": [
          "상품번호",
          "상품명",
          "재고수량"
        ],
        "rows": [
          [
            "P10",
            "무선마우스",
            "5"
          ],
          [
            "P20",
            "키보드",
            "1"
          ],
          [
            "P30",
            "모니터",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠ 주문 저장\nINSERT INTO 주문\nVALUES (5001, 'C01', '2026-03-02');\n\n-- ㉡ 주문상세 저장\nINSERT INTO 주문상세\nVALUES (5001, 'P20', 2);\n\n-- ㉢ 재고 차감\nUPDATE 재고\nSET    재고수량 = 재고수량 - 2\nWHERE  상품번호 = 'P20';"
      }
    ]
  },
  {
    "id": 9960,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 11,
    "title": "아래 객체 ㉠~㉣ 중 실제로 데이터를 담아 저장 공간(세그먼트)을 차지하는 것만 모두 고른 것은? (Materialized View 제외)",
    "options": [
      "㉠, ㉢",
      "㉠",
      "㉠, ㉡",
      "㉠, ㉡, ㉢"
    ],
    "correctIndex": 0,
    "explanation": "데이터를 저장하는 기본 단위는 테이블이며, 행 데이터를 저장 공간에 보관한다. 인덱스도 칼럼 값과 행의 위치(ROWID)를 따로 저장해 저장 공간을 차지한다. 뷰는 SELECT 문 정의만 저장해 두고 조회할 때마다 원래 테이블을 읽는 가상 테이블이라 데이터를 담지 않는다. 시노님은 객체에 붙인 별명일 뿐이다. 정답은 ①번이다. ② 는 인덱스가 저장 공간을 쓰지 않는다고 본 것, ③·④ 는 뷰가 데이터를 저장한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 테이블\n㉡ 뷰\n㉢ 인덱스\n㉣ 시노님"
      }
    ]
  },
  {
    "id": 9961,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 12,
    "title": "다음 SQL 실행 결과로 가장 적절한 것은?",
    "options": [
      "7, 7",
      "10, 10",
      "7, 10",
      "10, 7"
    ],
    "correctIndex": 3,
    "explanation": "COUNT(*)는 NULL 여부와 관계없이 전체 행 수(10)를 세고, COUNT(컬럼)은 해당 컬럼이 NULL인 행을 제외하고 센다. DEPT_ID가 NULL인 행이 3건이므로 B는 7이다. ① 은 COUNT(*) 도 NULL 을 뺀다고 본 결과, ② 는 COUNT(컬럼) 도 NULL 을 센다고 본 결과, ③ 은 A·B 를 뒤바꾼 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "DEPT",
        "headers": [
          "EMP_ID",
          "ENAME",
          "DEPT_ID"
        ],
        "rows": [
          [
            "101",
            "김",
            "1"
          ],
          [
            "102",
            "이",
            "1"
          ],
          [
            "103",
            "박",
            "NULL"
          ],
          [
            "104",
            "최",
            "2"
          ],
          [
            "105",
            "정",
            "NULL"
          ],
          [
            "106",
            "강",
            "2"
          ],
          [
            "107",
            "조",
            "3"
          ],
          [
            "108",
            "윤",
            "3"
          ],
          [
            "109",
            "장",
            "NULL"
          ],
          [
            "110",
            "임",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*) AS A,\n       COUNT(DEPT_ID) AS B\nFROM   DEPT;"
      }
    ]
  },
  {
    "id": 9962,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 13,
    "title": "아래 두 테이블에 SQL 을 실행했을 때 출력되는 EMP_NAME 을 모두 고른 것은? (Oracle 기준, 순서 무관)",
    "options": [
      "ALLEN, BLAKE, CLARK, JONES, SCOTT, WARD",
      "ALLEN, BLAKE, SCOTT, WARD",
      "ALLEN, BLAKE, CLARK, JONES, KING, SCOTT, WARD",
      "ALLEN, BLAKE, WARD"
    ],
    "correctIndex": 3,
    "explanation": "(+) 는 DEPT 쪽에 붙어 있으므로 EMP 를 기준으로 남기는 외부 조인이다. 조인만 하면 짝이 없는 JONES·CLARK(부서 NULL), SCOTT(DEPT 에 없는 40)도 DEPT 칸이 NULL 인 채 남는다. 그런데 D.LOCATION <> 'DALLAS' 에는 (+) 가 없어 조인이 끝난 뒤의 필터가 된다. LOCATION 이 NULL 인 행은 비교가 UNKNOWN 이라 빠지고, KING 은 DALLAS 라 빠진다. 그래서 ALLEN, BLAKE, WARD 만 남는다. 외부 조인이 결과적으로 내부 조인처럼 바뀐 셈이다. 정답은 ④번이다. ① 은 부서가 NULL 인 사원은 외부 조인이라 남는다고 보았다. ② 는 DEPT 에 없는 40 의 SCOTT 은 걸러지지 않는다고 보았다. ③ 은 WHERE 조건을 무시했다. 부서 없는 사원까지 남기려면 D.LOCATION(+) <> 'DALLAS' 처럼 조건에도 (+) 를 붙여 조인 조건으로 만들어야 한다. PostgreSQL 16 에서 LEFT JOIN 으로 바꿔 실행한 결과도 ALLEN, BLAKE, WARD 다(조건을 ON 으로 옮기면 7명 모두).",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMP_NAME",
          "DEPT_ID"
        ],
        "rows": [
          [
            "KING",
            "20"
          ],
          [
            "ALLEN",
            "10"
          ],
          [
            "JONES",
            "NULL"
          ],
          [
            "CLARK",
            "NULL"
          ],
          [
            "BLAKE",
            "30"
          ],
          [
            "SCOTT",
            "40"
          ],
          [
            "WARD",
            "10"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "DEPT",
        "headers": [
          "DEPT_ID",
          "DEPT_NAME",
          "LOCATION"
        ],
        "rows": [
          [
            "10",
            "ACCOUNTING",
            "NEW YORK"
          ],
          [
            "20",
            "RESEARCH",
            "DALLAS"
          ],
          [
            "30",
            "SALES",
            "CHICAGO"
          ],
          [
            "50",
            "OPS",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT E.EMP_NAME\nFROM   EMP E, DEPT D\nWHERE  E.DEPT_ID = D.DEPT_ID(+)\nAND    D.LOCATION <> 'DALLAS';"
      }
    ]
  },
  {
    "id": 9963,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 14,
    "title": "아래 TBL 에 대한 두 SQL 의 결과 건수로 옳은 것은?",
    "options": [
      "㉠ 2, ㉡ 0",
      "㉠ 3, ㉡ 0",
      "㉠ 4, ㉡ 2",
      "㉠ 3, ㉡ 2"
    ],
    "correctIndex": 1,
    "explanation": "㉠ 의 IN (100, 200, 100, NULL) 은 COL = 100 OR COL = 200 OR COL = 100 OR COL = NULL 이다. 목록에 같은 값이 두 번 있어도 결과는 같고, COL = NULL 은 늘 UNKNOWN 이라 아무 행도 고르지 않는다. TBL 의 100 두 행과 200 한 행이 나와 3 건이다. COL 이 NULL 인 행은 어떤 비교도 참이 되지 않아 빠진다. ㉡ 의 NOT IN (100, NULL) 은 COL <> 100 AND COL <> NULL 이다. 뒤쪽이 늘 UNKNOWN 이라 전체가 TRUE 가 될 수 없어 0 건이다. 정답은 ②번이다. ① 은 같은 값 100 이 두 행이어도 한 번만 나온다고 보았다. ③ 은 NULL 행이 IN 목록의 NULL 과 맞는다고 보고, NOT IN 에서도 NULL 을 무시했다. ④ 는 NOT IN 의 NULL 을 무시해 200, 300 을 골랐다. PostgreSQL 16 에서 실행한 건수도 3, 0 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
        "headers": [
          "ID",
          "품명",
          "COL"
        ],
        "rows": [
          [
            "1",
            "볼펜",
            "100"
          ],
          [
            "2",
            "노트",
            "200"
          ],
          [
            "3",
            "가방",
            "300"
          ],
          [
            "4",
            "자",
            "NULL"
          ],
          [
            "5",
            "풀",
            "100"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM TBL\nWHERE COL IN (100, 200, 100, NULL);\n\n-- ㉡\nSELECT * FROM TBL\nWHERE COL NOT IN (100, NULL);"
      }
    ]
  },
  {
    "id": 9964,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 15,
    "title": "다음 SQL 실행 결과로 가장 적절한 것은?",
    "options": [
      "NULL, 5, NULL",
      "2, 5, 1",
      "8",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "A로 그룹핑한 뒤 COUNT(*)(전체 건수)와 COUNT(B)(NULL 제외 건수)를 더한다. A=10은 2+0=2, A=20은 3+2=5, A=30은 1+0=1이므로 CNT는 2, 5, 1이다. ① 은 B 가 모두 NULL 인 그룹의 합이 NULL 이 된다고 본 결과인데, COUNT 는 NULL 이 아니라 0 을 돌려준다. ③ 8 은 GROUP BY 없이 전체를 센 값(6 + 2), ④ 5 는 A=20 그룹 하나만 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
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
            "10",
            "NULL"
          ],
          [
            "20",
            "NULL"
          ],
          [
            "20",
            "30"
          ],
          [
            "20",
            "40"
          ],
          [
            "30",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT (COUNT(*) + COUNT(B)) AS CNT\nFROM   TBL\nGROUP  BY A\nORDER  BY A;"
      }
    ]
  },
  {
    "id": 9965,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 16,
    "title": "아래 두 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "㉠ 결과 없음\n㉡ 10, 12, 15\n㉢ 22, 28, 30, 31",
      "㉠ 10, 12, 15\n㉡ 10, 12, 15\n㉢ 22, 28, 30, 31",
      "㉠ 결과 없음\n㉡ 10, 12, 15\n㉢ 결과 없음",
      "㉠ 결과 없음\n㉡ 10, 12\n㉢ 22, 28, 31"
    ],
    "correctIndex": 0,
    "explanation": "<= ALL 은 서브쿼리의 모든 값과 비교해 모두 참이어야 참이다. ㉠ 의 서브쿼리에는 15, 30, NULL 이 있어, 어느 COL1 이든 NULL 과의 비교가 UNKNOWN 이 되므로 TRUE 가 될 수 없다. 결과가 없다. ㉡ 은 NULL 을 걸러 15, 30 과만 비교한다. 15 이하인 10, 12, 15 가 나온다. > ANY 는 하나만 참이어도 참이다. ㉢ 은 NULL 과의 비교가 UNKNOWN 이어도 15 보다 큰 값은 15 와의 비교가 참이라 22, 28, 30, 31 이 나온다. 정답은 ①번이다. ② 는 ALL 에서도 NULL 이 무시된다고 보았다. ③ 은 ANY 도 NULL 때문에 결과가 없어진다고 보았다. ④ 는 <= 와 > 를 < 와 >= 처럼 보아 경계값 15, 30 을 잘못 처리했다. PostgreSQL 16 에서 실행한 결과도 ㉠ 0 행, ㉡ 10·12·15, ㉢ 22·28·30·31 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "ID",
          "COL1",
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
            "12",
            "나"
          ],
          [
            "3",
            "15",
            "다"
          ],
          [
            "4",
            "22",
            "라"
          ],
          [
            "5",
            "28",
            "마"
          ],
          [
            "6",
            "30",
            "바"
          ],
          [
            "7",
            "31",
            "사"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "ID",
          "COL2",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "15",
            "갑"
          ],
          [
            "2",
            "30",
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
        "code": "-- ㉠\nSELECT COL1 FROM TBL1\nWHERE  COL1 <= ALL\n       (SELECT COL2 FROM TBL2);\n-- ㉡\nSELECT COL1 FROM TBL1\nWHERE  COL1 <= ALL\n       (SELECT COL2 FROM TBL2\n         WHERE COL2 IS NOT NULL);\n-- ㉢\nSELECT COL1 FROM TBL1\nWHERE  COL1 > ANY\n       (SELECT COL2 FROM TBL2);"
      }
    ]
  },
  {
    "id": 9966,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 17,
    "title": "아래 두 릴레이션에 대한 관계 대수 연산 '수강 ÷ 필수' 의 결과로 옳은 것은?",
    "options": [
      "S3",
      "S1",
      "S1, S2, S3",
      "S1, S2"
    ],
    "correctIndex": 3,
    "explanation": "나누기(DIVIDE)는 오른쪽 릴레이션(필수)의 값을 모두 가진 왼쪽 릴레이션의 나머지 속성(학번)을 고른다. 필수 과목은 DB 와 OS 다. S1 은 DB·OS·NET, S2 는 DB·OS 를 들어 둘 다 해당하고, S3 는 OS 가 없어 빠진다. 필수에 없는 과목(NET)을 더 들었는지는 상관없다. 정답은 ④번이다. SQL 로는 '필수 과목 중 그 학생이 듣지 않은 과목이 없는 학생' 을 NOT EXISTS 두 번으로 찾는다. ① 은 필수 과목(OS)을 빠뜨린 학생을 거꾸로 고른 것, ② 는 수강 테이블에 나오는 과목(DB·OS·NET)을 모두 들은 학생으로 본 것, ③ 은 필수 과목 중 하나(DB)만 들어도 된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "수강",
        "headers": [
          "학번",
          "과목"
        ],
        "rows": [
          [
            "S1",
            "DB"
          ],
          [
            "S1",
            "OS"
          ],
          [
            "S1",
            "NET"
          ],
          [
            "S2",
            "DB"
          ],
          [
            "S2",
            "OS"
          ],
          [
            "S3",
            "DB"
          ],
          [
            "S3",
            "NET"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "필수",
        "headers": [
          "과목"
        ],
        "rows": [
          [
            "DB"
          ],
          [
            "OS"
          ]
        ]
      }
    ]
  },
  {
    "id": 9967,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 18,
    "title": "아래 TBL 테이블에 SQL ㉠, ㉡, ㉢ 을 각각 실행했을 때 조회되는 행 수를 차례대로 나열한 것은?",
    "options": [
      "4, 2, 2",
      "3, 1, 2",
      "4, 1, 1",
      "4, 2, 1"
    ],
    "correctIndex": 2,
    "explanation": "_ 는 아무 글자 하나, % 는 0글자 이상이다. '%A_C%' 는 어딘가에 'A, 아무 글자 하나, C' 가 붙어 있으면 된다. ㉠ 은 A1C, A-CD, A_C, ABC 의 4행이다. AB_C 는 A 다음 두 번째 글자가 _ 라서 A 뒤 한 칸 건너 C 가 오지 않는다. ㉡ 은 ESCAPE 로 \\_ 를 진짜 밑줄 문자로 바꿨으므로 'A_C' 가 그대로 들어 있는 A_C 1행이다. AB_C 의 밑줄은 B 뒤에 있어 맞지 않는다. ㉢ 은 ㉠ 에 걸리지 않은 행인데, NULL 은 LIKE 도 NOT LIKE 도 UNKNOWN 이라 빠지고 AB_C 1행만 남는다. 정답은 ③번이다. ① 은 ㉡ 에 AB_C 를 넣고 ㉢ 에 NULL 을 넣은 것이고, ② 는 _ 가 밑줄 문자에는 맞지 않는다고 보고 A_C 를 ㉠ 에서 빼 ㉢ 으로 옮긴 것, ④ 는 ESCAPE 를 써도 AB_C 의 밑줄이 맞는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
        "headers": [
          "ID",
          "COL",
          "비고"
        ],
        "rows": [
          [
            "1",
            "A1C",
            "a"
          ],
          [
            "2",
            "A-CD",
            "b"
          ],
          [
            "3",
            "A_C",
            "c"
          ],
          [
            "4",
            "AB_C",
            "d"
          ],
          [
            "5",
            "ABC",
            "e"
          ],
          [
            "6",
            "NULL",
            "f"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   TBL\nWHERE  COL LIKE '%A_C%';\n-- ㉡\nSELECT *\nFROM   TBL\nWHERE  COL LIKE '%A\\_C%' ESCAPE '\\';\n-- ㉢\nSELECT *\nFROM   TBL\nWHERE  COL NOT LIKE '%A_C%';"
      }
    ]
  },
  {
    "id": 9968,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 19,
    "title": "다음 SQL 실행 결과로 가장 적절한 것은?",
    "options": [
      "1000",
      "5000, 4000, 1000",
      "2000, 3000, 1000",
      "5000"
    ],
    "correctIndex": 0,
    "explanation": "AMOUNT 내림차순으로 정렬하면 5000(50000), 4000(45000), 1000(40000), 3000(35000), 2000(30000) 순이다. OFFSET 2 ROWS로 앞의 2개 행을 건너뛰고 FETCH NEXT 1 ROWS ONLY로 다음 1개 행만 가져오므로 3번째 행의 ID인 1000이 조회된다. ④ 5000 은 건너뛰지 않고 첫 행을, ② 는 건너뛰지 않고 앞 3행을 가져온 결과이며, ③ 은 오름차순으로 정렬한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SALES",
        "headers": [
          "ID",
          "AMOUNT"
        ],
        "rows": [
          [
            "1000",
            "40000"
          ],
          [
            "2000",
            "30000"
          ],
          [
            "3000",
            "35000"
          ],
          [
            "4000",
            "45000"
          ],
          [
            "5000",
            "50000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID\nFROM   SALES\nORDER  BY AMOUNT DESC\nOFFSET 2 ROWS FETCH NEXT 1 ROWS ONLY;"
      }
    ]
  },
  {
    "id": 9969,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 20,
    "title": "아래 주문 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "6, 6, 8",
      "4, 6, 8",
      "4, 6, 4",
      "3, 6, 4"
    ],
    "correctIndex": 2,
    "explanation": "괄호로 두 칼럼을 한 묶음으로 쓰면 하나의 칼럼처럼 다뤄진다. ㉠ ROLLUP((주문일자, 상품코드)) 는 GROUPING SETS((주문일자, 상품코드), ()) 와 같아 조합 3행 + 합계 1행 = 4행이다. ㉡ 은 묶음이 아니라 두 칼럼이라 조합 3 + 일자별 소계 2 + 합계 1 = 6행이다. ㉢ 의 묶음 하나짜리 CUBE 도 (묶음), () 두 가지뿐이라 ㉠ 과 같은 4행이다. 정답은 ③번이다. ① 과 ② 는 괄호 묶음을 두 칼럼처럼 본 것, ④ 는 합계 행을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문일자",
          "상품코드",
          "수량"
        ],
        "rows": [
          [
            "D1",
            "P1",
            "10"
          ],
          [
            "D1",
            "P2",
            "20"
          ],
          [
            "D2",
            "P1",
            "30"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 주문일자, 상품코드, SUM(수량)\nFROM   주문\nGROUP  BY ROLLUP((주문일자,\n                   상품코드));\n-- ㉡\nSELECT 주문일자, 상품코드, SUM(수량)\nFROM   주문\nGROUP  BY ROLLUP(주문일자,\n                  상품코드);\n-- ㉢\nSELECT 주문일자, 상품코드, SUM(수량)\nFROM   주문\nGROUP  BY CUBE((주문일자,\n                 상품코드));"
      }
    ]
  },
  {
    "id": 9970,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 21,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "'defg', 'ef', 2, 'b-c'",
      "'defg', 'ef', 4, 'c'",
      "'efg', 'fg', 4, 'c'",
      "'defg', 'fe', 4, '-c'"
    ],
    "correctIndex": 1,
    "explanation": "A 는 길이 7 에서 3 을 뺀 4번째 글자부터 끝까지라 'defg' 다. B 는 시작 위치가 음수라 뒤에서 3번째 'e' 부터 2글자인 'ef' 다. INSTR 의 시작 위치가 -1 이면 문자열 끝에서부터 앞으로 찾으므로 C 는 마지막 '-' 의 위치 4 다. D 는 그 다음 글자부터 끝까지라 마지막 구분자 뒤의 'c' 다. 정답은 ②번이다. ① 은 INSTR 이 앞에서 찾은 첫 '-' 위치로 계산한 것, ③ 은 LENGTH - 3 을 뒤에서 센 것, ④ 는 음수 위치에서 거꾸로 자른다고 보고 + 1 을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  SUBSTR('abcdefg',\n         LENGTH('abcdefg') - 3) AS A,\n  SUBSTR('abcdefg', -3, 2)       AS B,\n  INSTR('a-b-c', '-', -1)        AS C,\n  SUBSTR('a-b-c',\n    INSTR('a-b-c', '-', -1) + 1)  AS D\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 9971,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 22,
    "title": "다음 SQL의 빈칸에 알맞은 함수는 무엇인가?",
    "options": [
      "RANK",
      "DENSE_RANK",
      "ROW_NUMBER",
      "ROWNUM"
    ],
    "correctIndex": 0,
    "explanation": "동일 순위(공동 1등)가 존재하고 그 다음 순위가 건너뛰어 3등이 되는 패턴은 RANK이다. ② DENSE_RANK였다면 PARK 가 2 가 되고, ③ ROW_NUMBER는 같은 점수에도 1, 2 처럼 다른 순번을 부여하며, ④ ROWNUM은 OVER 절과 함께 쓸 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
        "headers": [
          "NAME",
          "SCORE"
        ],
        "rows": [
          [
            "KIM",
            "90"
          ],
          [
            "LEE",
            "90"
          ],
          [
            "PARK",
            "85"
          ],
          [
            "CHOI",
            "80"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "실행 결과",
        "headers": [
          "NAME",
          "SCORE",
          "RNK"
        ],
        "rows": [
          [
            "KIM",
            "90",
            "1"
          ],
          [
            "LEE",
            "90",
            "1"
          ],
          [
            "PARK",
            "85",
            "3"
          ],
          [
            "CHOI",
            "80",
            "4"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT NAME, SCORE,\n       ______() OVER(\n         ORDER BY SCORE DESC) AS RNK\nFROM   TBL;"
      }
    ]
  },
  {
    "id": 9972,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 23,
    "title": "아래 CREATE TABLE 문 ㉠~㉤ 중 오류 없이 실행되는 것만 모두 고른 것은?",
    "options": [
      "㉢",
      "㉢, ㉤",
      "㉠, ㉢",
      "㉢, ㉣"
    ],
    "correctIndex": 3,
    "explanation": "테이블 이름은 문자로 시작해야 하고, 문자·숫자·_·$·# 만 쓸 수 있으며, 예약어는 쓸 수 없다. 숫자로 시작하는 ㉠, 하이픈(-)이 들어간 ㉡, 예약어 SELECT 를 쓴 ㉤ 은 오류다. ㉢ 은 규칙에 맞는다. ㉣ 처럼 큰따옴표로 감싸면 숫자로 시작하거나 공백이 있는 이름도 만들 수 있다. 다만 이후에도 늘 \"2025 sales\" 처럼 따옴표를 붙여 써야 해 권장하지 않는다. 정답은 ④번이다. ① 은 따옴표 이름을 놓친 것, ② 는 예약어도 이름으로 쓸 수 있다고 본 것, ③ 은 숫자로 시작해도 된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nCREATE TABLE 2025_sales (A NUMBER);\n-- ㉡\nCREATE TABLE sales-2025 (A NUMBER);\n-- ㉢\nCREATE TABLE sales_2025 (A NUMBER);\n-- ㉣\nCREATE TABLE \"2025 sales\" (A NUMBER);\n-- ㉤\nCREATE TABLE select (A NUMBER);"
      }
    ]
  },
  {
    "id": 9973,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 24,
    "title": "다음 SQL의 결과로 가장 적절한 것은 무엇인가?",
    "options": [
      "컬럼명 10, 20, 30 / 값 300, 300, 500",
      "컬럼명 10, 20, 30 / 값 200, 300, 400",
      "컬럼명 A, B, C / 값 300, 300, 500",
      "컬럼명 A, B, C / 값 200, 300, 400"
    ],
    "correctIndex": 2,
    "explanation": "PIVOT의 FOR 절은 컬럼명으로 올릴 값(10, 20, 30)이고, 앞의 집계 함수(SUM(SAL))가 그 안을 채운다. 부서별 SAL 합계는 10번 300, 20번 300, 30번 500이며, AS 별칭이 있으므로 컬럼명은 10, 20, 30 대신 A, B, C가 된다. ①② 는 AS 별칭을 무시하고 컬럼명을 10, 20, 30 으로 본 결과이고, ②④ 의 200, 300, 400 은 SUM 이 아니라 MAX 로 집계한 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMP_NAME",
          "DEPT_ID",
          "SAL"
        ],
        "rows": [
          [
            "SMITH",
            "10",
            "100"
          ],
          [
            "ALLEN",
            "10",
            "200"
          ],
          [
            "WARD",
            "20",
            "300"
          ],
          [
            "JONES",
            "30",
            "400"
          ],
          [
            "MARTIN",
            "30",
            "100"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM  (SELECT DEPT_ID, SAL FROM EMP)\nPIVOT (SUM(SAL) FOR DEPT_ID\n       IN (10 AS A, 20 AS B, 30 AS C));"
      }
    ]
  },
  {
    "id": 9974,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 25,
    "title": "다음 SQL의 결과로 가장 적절한 것은 무엇인가?",
    "options": [
      "20, 20",
      "40, 20",
      "40, 40",
      "20, 40"
    ],
    "correctIndex": 1,
    "explanation": "LEFT OUTER JOIN 후 A.COL1은 NULL, NULL, 40, 40이고 집계 함수는 NULL을 제외하므로 AVG는 40이다. B.COL2는 조인 결과 40, 40, NULL, NULL이지만 NVL로 NULL이 0이 되어 40, 40, 0, 0의 평균인 20이 된다. ① 20, 20 은 AVG(A.COL1) 에서도 NULL 을 0 으로 센 값, ③ 40, 40 은 NVL 을 쓴 쪽에서도 NULL 을 뺀 값, ④ 는 두 값을 바꾼 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "COL",
          "COL1"
        ],
        "rows": [
          [
            "2",
            "NULL"
          ],
          [
            "3",
            "NULL"
          ],
          [
            "4",
            "40"
          ],
          [
            "5",
            "40"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "COL",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "30"
          ],
          [
            "2",
            "40"
          ],
          [
            "3",
            "40"
          ],
          [
            "4",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT AVG(A.COL1), AVG(NVL(B.COL2,0))\nFROM   TBL1 A\nLEFT OUTER JOIN TBL2 B\nON     A.COL = B.COL;"
      }
    ]
  },
  {
    "id": 9975,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 26,
    "title": "아래 T 테이블(ID 1 → 2 → 3 → 1 로 이어지는 순환)에 대한 SQL ㉠, ㉡ 의 결과로 옳은 것은? ('㉠ 결과 / ㉡ 행 수 / ㉡ 에서 CONNECT_BY_ISCYCLE 이 1 인 ID' 순서, Oracle 기준)",
    "options": [
      "3행 / 3 / 3",
      "오류 / 4 / 1",
      "오류 / 3 / 3",
      "끝없이 반복 / 3 / 1"
    ],
    "correctIndex": 2,
    "explanation": "1 의 자식은 2, 2 의 자식은 3, 3 의 자식은 다시 1 이라 계층이 고리처럼 돈다. NOCYCLE 이 없는 ㉠ 은 Oracle 이 고리를 발견하고 오류(CONNECT BY loop)를 낸다. ㉡ 의 NOCYCLE 은 이미 지나온 행으로 돌아가는 연결을 끊고 계속하므로 1(LEVEL 1), 2(2), 3(3) 의 3행이 나온다. CONNECT_BY_ISCYCLE 은 '자식이 이미 지나온 행이라 더 내려가지 못한 행' 에서 1 이다. 3 의 자식이 1 이므로 3 이 1 이다. 정답은 ③번이다. ① 은 순환이 있어도 그냥 실행된다고 본 것, ② 는 다시 만난 1 이 한 번 더 나온다고 본 것, ④ 는 Oracle 이 고리를 막지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "상위ID"
        ],
        "rows": [
          [
            "1",
            "3"
          ],
          [
            "2",
            "1"
          ],
          [
            "3",
            "2"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT ID, LEVEL\nFROM   T\nSTART  WITH ID = 1\nCONNECT BY PRIOR ID = 상위ID;\n\n-- ㉡\nSELECT ID, LEVEL, CONNECT_BY_ISCYCLE\nFROM   T\nSTART  WITH ID = 1\nCONNECT BY NOCYCLE\n        PRIOR ID = 상위ID;"
      }
    ]
  },
  {
    "id": 9976,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 27,
    "title": "아래 PLAYER 테이블에 대한 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은?",
    "options": [
      "3, 2, 1, 3",
      "0, 2, 0, 3",
      "0, 3, 1, 3",
      "0, 2, 1, 2"
    ],
    "correctIndex": 1,
    "explanation": "BETWEEN a AND b 는 '>= a AND <= b' 라 작은 값을 앞에 써야 한다. ㉠ 처럼 거꾸로 쓰면 '키 >= 180 AND 키 <= 175' 라 맞는 행이 없다. ㉡ 의 IN 은 '= A OR = NULL' 이다. = NULL 은 늘 UNKNOWN 이라 팀이 A 인 가·다 2행만 나온다. 팀이 NULL 인 라도 = NULL 로는 잡히지 않는다. ㉢ 의 NOT IN 은 '<> A AND <> NULL' 인데 <> NULL 이 UNKNOWN 이라 어떤 행도 참이 되지 못해 0 이다. ㉣ 은 175~180 인 가·나·라 3행이다. 정답은 ②번이다. ① 은 BETWEEN 의 순서가 상관없고 NOT IN 이 B 를 잡는다고 본 것, ③ 은 IN 의 NULL 이 팀 NULL 행을 잡는다고 본 것, ④ 는 BETWEEN 의 끝값 180 을 빼고 NOT IN 이 B 를 잡는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "PLAYER",
        "headers": [
          "이름",
          "팀",
          "키"
        ],
        "rows": [
          [
            "가",
            "A",
            "175"
          ],
          [
            "나",
            "B",
            "178"
          ],
          [
            "다",
            "A",
            "182"
          ],
          [
            "라",
            "NULL",
            "180"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM PLAYER\nWHERE  키 BETWEEN 180 AND 175;\n-- ㉡\nSELECT * FROM PLAYER\nWHERE  팀 IN ('A', NULL);\n-- ㉢\nSELECT * FROM PLAYER\nWHERE  팀 NOT IN ('A', NULL);\n-- ㉣\nSELECT * FROM PLAYER\nWHERE  키 BETWEEN 175 AND 180;"
      }
    ]
  },
  {
    "id": 9977,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 28,
    "title": "아래 EMP 테이블에 대한 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은?",
    "options": [
      "3, 2, 3",
      "2, 2, 2",
      "3, 2, 2",
      "3, 3, 2"
    ],
    "correctIndex": 2,
    "explanation": "급여가 3000 을 넘는 사람은 KING, JONES, FORD, ADAMS 다. ㉠ 은 MGR 값이 있기만 하면 되므로 KING 만 빠져 3행이다. ㉡ 은 MGR 이 실제 EMP 에 있는 사원이어야 한다. FORD 의 MGR 9 는 없는 사번이라 빠지고 JONES(1), ADAMS(4)만 남아 2행이다. ㉢ 의 IN 도 같은 검사라 2행이다. KING 은 MGR 이 NULL 이라 IN 비교가 UNKNOWN 이 되어 빠진다. 정답은 ③번이다. ① 은 IN 이 값의 존재만 본다고 착각한 것, ② 는 ㉠ 에서 없는 사번을 가리키는 FORD 를 뺀 것, ④ 는 EXISTS 가 MGR 값만 있으면 TRUE 라고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "ENAME",
          "SAL",
          "MGR"
        ],
        "rows": [
          [
            "1",
            "KING",
            "5000",
            "NULL"
          ],
          [
            "2",
            "JONES",
            "3500",
            "1"
          ],
          [
            "3",
            "FORD",
            "4000",
            "9"
          ],
          [
            "4",
            "SMITH",
            "800",
            "2"
          ],
          [
            "5",
            "ADAMS",
            "3100",
            "4"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM EMP E\nWHERE  SAL > 3000 AND MGR IS NOT NULL;\n-- ㉡\nSELECT * FROM EMP E\nWHERE  SAL > 3000\nAND    EXISTS (SELECT 1 FROM EMP M\n               WHERE  M.EMPNO = E.MGR);\n-- ㉢\nSELECT * FROM EMP E\nWHERE  SAL > 3000\nAND    MGR IN (SELECT EMPNO FROM EMP);"
      }
    ]
  },
  {
    "id": 9978,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 29,
    "title": "SALES 테이블의 (SALE_DATE, AMT) 가 (1, 10), (2, 20), (2, 30), (3, 40) 일 때, 아래 SQL 에서 (2, 20) 행의 CUM1·CUM2 와 (3, 40) 행의 CUM1 값으로 옳은 것은?",
    "options": [
      "60, 30, 100",
      "30, 30, 100",
      "60, 60, 100",
      "30, 60, 100"
    ],
    "correctIndex": 0,
    "explanation": "OVER 에 ORDER BY 만 쓰면 기본 범위가 RANGE UNBOUNDED PRECEDING 이라, 현재 행과 정렬 값이 같은 행까지 한꺼번에 더한다. 날짜 2 인 두 행은 모두 10 + 20 + 30 = 60 이 되어 (2, 20) 행의 CUM1 은 60 이다. ROWS UNBOUNDED PRECEDING 은 물리적인 행 순서대로 현재 행까지만 더해 CUM2 는 10 + 20 = 30 이다(같은 날짜 안의 순서는 정해져 있지 않을 수 있다). 마지막 날짜 3 의 CUM1 은 전체 합 100 이다. 정답은 ①번이다. ② 는 기본 범위를 ROWS 로 본 것, ③ 은 ROWS 도 같은 값을 묶는다고 본 것, ④ 는 두 방식을 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SALE_DATE, AMT,\n  SUM(AMT) OVER\n    (ORDER BY SALE_DATE) AS CUM1,\n  SUM(AMT) OVER\n    (ORDER BY SALE_DATE\n     ROWS UNBOUNDED PRECEDING)\n                        AS CUM2\nFROM SALES;"
      }
    ]
  },
  {
    "id": 9979,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 30,
    "title": "다음 SQL의 결과로 가장 적절한 것은 무엇인가?",
    "options": [
      "게시판 유형(BOARD_TYPE)별로 가장 최근 글 1건씩만 출력된다.",
      "전체 게시글 중 가장 최근 글 1건만 출력된다.",
      "게시판 유형과 무관하게 상위 2건이 출력된다.",
      "게시판 유형별 게시글 건수가 출력된다."
    ],
    "correctIndex": 0,
    "explanation": "PARTITION BY로 게시판 유형별로 나누고 REG_DATE 내림차순으로 순번을 매긴 뒤 RN = 1만 남기므로, 각 유형에서 가장 최근에 등록된 글 1건씩이 조회된다. ② 는 PARTITION BY 가 없을 때의 결과이고, ③ 상위 2건은 RN <= 2 에 PARTITION BY 도 없어야 나오며, ④ 건수를 내려면 COUNT 가 필요하다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "BOARD (REG_DATE 는 2026년 월-일)",
        "headers": [
          "BOARD_TYPE",
          "TITLE",
          "REG_DATE"
        ],
        "rows": [
          [
            "게시판",
            "자유글1",
            "07-01"
          ],
          [
            "게시판",
            "자유글2",
            "07-05"
          ],
          [
            "게시판",
            "자유글3",
            "07-10"
          ],
          [
            "이벤트",
            "여름 이벤트",
            "06-20"
          ],
          [
            "이벤트",
            "가을 이벤트",
            "07-15"
          ],
          [
            "공지",
            "점검 안내",
            "07-01"
          ],
          [
            "공지",
            "약관 개정",
            "07-18"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM (\n  SELECT BOARD_TYPE, TITLE,\n         ROW_NUMBER() OVER (\n           PARTITION BY BOARD_TYPE\n           ORDER BY REG_DATE DESC)\n           AS RN\n  FROM BOARD\n)\nWHERE RN = 1;"
      }
    ]
  },
  {
    "id": 9980,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 31,
    "title": "다음 SQL의 결과로 가장 적절한 것은 무엇인가?",
    "options": [
      "PRODUCT 테이블의 모든 행",
      "상위 카테고리로 지정되지 않은 상품의 행",
      "공집합",
      "오류 발생"
    ],
    "correctIndex": 2,
    "explanation": "NOT IN은 AND 조건으로 풀리므로 서브쿼리 결과에 NULL이 하나라도 있으면 NULL 비교가 UNKNOWN이 되어 전체가 UNKNOWN 처리된다. PARENT_ID에 NULL이 있으므로 어떤 행도 조건을 만족하지 못해 공집합이 반환된다. ② 는 서브쿼리에 NULL 이 없을 때(또는 NOT EXISTS 를 썼을 때)의 결과이고, ① 은 NOT IN 조건이 모두 참이 된다고 본 결과이며, ④ NULL 이 섞여도 오류는 나지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "PRODUCT",
        "headers": [
          "PROD_ID",
          "PROD_NAME",
          "PARENT_ID"
        ],
        "rows": [
          [
            "100",
            "노트북",
            "300"
          ],
          [
            "200",
            "마우스",
            "400"
          ],
          [
            "300",
            "전자제품",
            "NULL"
          ],
          [
            "400",
            "액세서리",
            "500"
          ],
          [
            "500",
            "잡화",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   PRODUCT\nWHERE  PROD_ID NOT IN\n       (SELECT PARENT_ID FROM PRODUCT);"
      }
    ]
  },
  {
    "id": 9981,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 32,
    "title": "다음 SQL 의 실행 결과에 대한 설명으로 가장 적절한 것은?",
    "options": [
      "A 와 D 만 같은 값이고, B 와 C 는 서로 다르다.",
      "B 와 C 만 같은 값이고, A 와 D 는 서로 다르다.",
      "A 와 D 가 같고, B 와 C 가 같다.",
      "네 값이 모두 다르다."
    ],
    "correctIndex": 2,
    "explanation": "음수에서는 방향을 헷갈리기 쉽다. CEIL 은 그 수보다 크거나 같은 가장 작은 정수라 -7.1 은 -7 이 된다(A). FLOOR 는 그 수보다 작거나 같은 가장 큰 정수라 -7.1 은 -8 이다(B). ROUND 는 0 에서 멀어지는 쪽으로 반올림하므로 -7.5 는 -8 이다(C). TRUNC 는 소수점 아래를 버려 0 쪽으로 다가가므로 -7.9 는 -7 이다(D). 그래서 A = D = -7, B = C = -8 이다. 정답은 ③번이다. ① 은 ROUND(-7.5) 를 -7 로 본 것이고, ② 는 TRUNC(-7.9) 를 -8 로 본 것이다. ④ 처럼 네 값이 모두 다르려면 결과가 네 가지 정수여야 하는데, 이 네 식의 결과는 -7 과 -8 두 가지뿐이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT CEIL(-7.1)  AS A,\n       FLOOR(-7.1) AS B,\n       ROUND(-7.5) AS C,\n       TRUNC(-7.9) AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 9982,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 33,
    "title": "다음 중 오류가 발생하지 않는 SQL을 고르시오.",
    "options": [
      "가",
      "다",
      "나, 다",
      "모두 오류가 발생한다."
    ],
    "correctIndex": 1,
    "explanation": "UNION은 두 SELECT의 컬럼 수와 대응 컬럼의 데이터 타입이 같아야 하고, ORDER BY는 마지막 SELECT 문에 한 번만 사용할 수 있다. ① 가는 컬럼 수가 다르고, ③ 에 들어간 나는 ORDER BY 위치가 잘못되어 오류가 난다. 다는 TBL1의 COL2(숫자)와 TBL2의 COL3(숫자)이 대응되어 컬럼 수·타입이 같고 ORDER BY가 마지막에 한 번만 있으므로 오류가 없다. 따라서 ④ 처럼 모두 오류가 나지는 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "COL1",
          "COL2",
          "COL3"
        ],
        "rows": [
          [
            "A",
            "1",
            "3"
          ],
          [
            "B",
            "2",
            "4"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "COL1",
          "COL2",
          "COL3"
        ],
        "rows": [
          [
            "A",
            "C",
            "1"
          ],
          [
            "B",
            "D",
            "2"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- 가\nSELECT COL1, COL2, COL3 FROM TBL1\nUNION\nSELECT COL1, COL2 FROM TBL2;\n\n-- 나\nSELECT COL1, COL2, COL3 FROM TBL1\nORDER BY COL1\nUNION\nSELECT COL1, COL2, COL3 FROM TBL2;\n\n-- 다\nSELECT COL1, COL2 FROM TBL1\nUNION\nSELECT COL1, COL3 FROM TBL2\nORDER BY COL1;"
      }
    ]
  },
  {
    "id": 9983,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 34,
    "title": "다음 SQL과 동일한 결과를 만드는 SQL을 모두 고르시오.",
    "options": [
      "가",
      "가, 나",
      "나, 다",
      "가, 나, 다"
    ],
    "correctIndex": 3,
    "explanation": "기준 SQL 은 TBL1 의 {1, 2, 3, 4} 에서 TBL2 의 값 2 를 빼 {1, 3, 4} 를 돌려준다. 가는 서브쿼리에서 NULL 을 미리 걸러 낸 NOT IN 이라 1, 3, 4, 나는 NOT EXISTS 라 NULL 의 영향 없이 1, 3, 4, 다는 LEFT JOIN 뒤 짝이 없는 행(T2.COL2 IS NULL)만 남기는 안티 조인이라 1, 3, 4 로 모두 같다(④). 주의: MINUS 는 결과의 중복도 없애므로 TBL1 에 같은 값이 두 번 있으면 MINUS 는 한 번, 가·나·다는 두 번 나와 결과가 달라진다. ① 가만, ② 가·나, ③ 나·다는 같은 결과를 내는 SQL 을 일부 빠뜨렸다. ※ 복원 자료의 TBL1 에는 3 이 두 번 들어 있어 어느 보기도 정답이 되지 않았다. 원문을 확인할 수 없어 단일 정답이 되도록 마지막 값을 4 로 바로잡았다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "ID",
          "COL1",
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
            "4",
            "라"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "ID",
          "COL2",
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
            "NULL",
            "을"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COL1 FROM TBL1\nWHERE COL1 IS NOT NULL\nMINUS\nSELECT COL2 FROM TBL2;"
      },
      {
        "type": "sql",
        "code": "-- 가\nSELECT COL1\nFROM TBL1\nWHERE COL1 NOT IN\n      (SELECT COL2 FROM TBL2\n        WHERE COL2 IS NOT NULL);\n\n-- 나\nSELECT COL1\nFROM TBL1\nWHERE NOT EXISTS\n      (SELECT 1 FROM TBL2\n        WHERE TBL1.COL1 = TBL2.COL2);\n\n-- 다\nSELECT T1.COL1\nFROM TBL1 T1 LEFT JOIN TBL2 T2\nON T1.COL1 = T2.COL2\nWHERE T2.COL2 IS NULL;"
      }
    ]
  },
  {
    "id": 9984,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 35,
    "title": "아래 ERD 와 데이터에서 SQL ㉠, ㉡, ㉢ 의 결과(COUNT(*))를 차례대로 나열한 것은?",
    "options": [
      "4, 12, 8",
      "4, 12, 4",
      "4, 3, 4",
      "4, 24, 8"
    ],
    "correctIndex": 0,
    "explanation": "테이블 3개를 빠짐없이 연결하려면 조인 조건이 최소 2개 필요하다. ㉠ 은 두 조건을 모두 써서 참여 4행이 각자 사원과 부서 하나씩에 붙어 4행이다. ㉡ 은 참여와의 조건이 빠졌다. 부서·사원 조인 결과 3행에 참여 4행이 모두 곱해져 3 × 4 = 12행이 된다. ㉢ 은 부서와의 조건이 빠졌다. 사원·참여 조인 결과 4행에 부서 2행이 곱해져 4 × 2 = 8행이다. 정답은 ①번이다. ② 는 ㉢ 에서 부서가 곱해지지 않는다고 본 것이고, ③ 은 조건이 빠진 테이블을 아예 무시한 것이다. ④ 는 ㉡ 에서 사원 3행, 참여 4행, 부서 2행을 모두 곱한 것인데, 부서와 사원 사이에는 조건이 있어 부서는 곱해지지 않는다. 쉼표로 나열한 테이블 사이에 조건이 하나라도 빠지면 그 부분에서 카티션 곱이 생긴다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원·참여 ERD",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    사원 ||--o{ 참여 : \"투입\"\n    부서 {\n        string 부서코드 PK\n    }\n    사원 {\n        int 사번 PK\n        string 부서코드 FK\n    }\n    참여 {\n        int 사번 PK, FK\n        string 과제 PK\n    }"
      },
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
            "D1",
            "영업",
            "서울"
          ],
          [
            "D2",
            "인사",
            "부산"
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "참여",
        "headers": [
          "사번",
          "과제"
        ],
        "rows": [
          [
            "1",
            "P1"
          ],
          [
            "1",
            "P2"
          ],
          [
            "3",
            "P1"
          ],
          [
            "3",
            "P3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*)\nFROM 부서 D, 사원 E, 참여 P\nWHERE E.부서코드 = D.부서코드\n  AND P.사번 = E.사번;\n-- ㉡\nSELECT COUNT(*)\nFROM 부서 D, 사원 E, 참여 P\nWHERE E.부서코드 = D.부서코드;\n-- ㉢\nSELECT COUNT(*)\nFROM 부서 D, 사원 E, 참여 P\nWHERE P.사번 = E.사번;"
      }
    ]
  },
  {
    "id": 9985,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 36,
    "title": "5개 행이 들어 있는 테이블 T 에 대해 아래 SQL ㉠~㉣ 의 결과 행 수를 차례대로 나열한 것은? (Oracle)",
    "options": [
      "1, 0, 2, 0",
      "1, 1, 2, 4",
      "1, 0, 2, 4",
      "1, 1, 2, 0"
    ],
    "correctIndex": 0,
    "explanation": "ROWNUM 은 WHERE 조건을 통과한 행에 1부터 차례로 붙는 번호다. 조건을 통과하지 못한 행은 번호를 받지 못하고, 다음 행이 다시 1번 후보가 된다. ㉠ 은 첫 행이 1번이 되어 1행이다. ㉡ 은 첫 행이 1번 후보인데 '= 2' 를 만족하지 못해 버려지고, 다음 행도 다시 1번 후보라 끝까지 한 행도 나오지 않는다. ㉢ 은 1번, 2번까지 받아 2행이다. ㉣ 도 ㉡ 과 같은 이유로 0행이다. 정답은 ①번이다. ② 와 ④ 는 ROWNUM 이 테이블에 미리 붙어 있는 번호라고 본 것이다. 두 번째 행만 보려면 인라인 뷰에서 ROWNUM 에 별칭을 붙인 뒤 바깥에서 거른다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "NAME"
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
            "C"
          ],
          [
            "4",
            "D"
          ],
          [
            "5",
            "E"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM T WHERE ROWNUM = 1;\n-- ㉡\nSELECT * FROM T WHERE ROWNUM = 2;\n-- ㉢\nSELECT * FROM T WHERE ROWNUM <= 2;\n-- ㉣\nSELECT * FROM T WHERE ROWNUM > 1;"
      }
    ]
  },
  {
    "id": 9986,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 37,
    "title": "아래 두 테이블에 대한 ㉠~㉣ 중 실행 오류가 발생하는 것을 모두 고른 것은?",
    "options": [
      "㉠",
      "㉢",
      "㉠, ㉢",
      "㉠, ㉢, ㉣"
    ],
    "correctIndex": 2,
    "explanation": "스칼라 서브쿼리와 = 비교 서브쿼리는 결과가 한 행 이하여야 하고, 두 행 이상이 나오면 실행 중에 오류가 난다. ㉠ 은 A = 100 일 때 TBL2 에서 10, 20 두 행이 나와 오류다. ㉡ 은 B > 15 인 행이 (100, 20) 하나뿐이라 정상이고 100 이 나온다. ㉢ 은 B 가 NULL 인 200, B < 15 인 100·300 이 걸려 세 행이므로 오류다. ㉣ 은 MAX 로 한 값만 돌려준다. 짝이 없는 400 은 NULL 이 될 뿐 오류가 아니다. 정답은 ③번이다. ① 은 ㉢ 의 OR 조건을 놓쳤다. ② 는 스칼라 서브쿼리가 여러 행이면 첫 행만 쓴다고 본 것이다. ④ 는 짝이 없는 행에서 스칼라 서브쿼리가 오류를 낸다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "A",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "100",
            "가",
            "3"
          ],
          [
            "200",
            "나",
            "5"
          ],
          [
            "300",
            "다",
            "NULL"
          ],
          [
            "400",
            "라",
            "2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "A",
          "B"
        ],
        "rows": [
          [
            "100",
            "10"
          ],
          [
            "100",
            "20"
          ],
          [
            "200",
            "NULL"
          ],
          [
            "300",
            "5"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT A,\n       (SELECT B FROM TBL2\n        WHERE  TBL2.A = TBL1.A)\nFROM   TBL1;\n-- ㉡\nSELECT A FROM TBL1\nWHERE  A = (SELECT A FROM TBL2\n            WHERE  B > 15);\n-- ㉢\nSELECT A FROM TBL1\nWHERE  A = (SELECT A FROM TBL2\n            WHERE  B IS NULL\n               OR  B < 15);\n-- ㉣\nSELECT A,\n       (SELECT MAX(B) FROM TBL2\n        WHERE  TBL2.A = TBL1.A)\nFROM   TBL1;"
      }
    ]
  },
  {
    "id": 9987,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 38,
    "title": "아래 두 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "2, 2, 3",
      "2, 0, 3",
      "3, 0, 3",
      "2, 0, 2"
    ],
    "correctIndex": 1,
    "explanation": "㉠ 의 COL2 IN (100, NULL) 은 COL2 = 100 OR COL2 = NULL 이다. NULL 과 = 로 비교하면 늘 UNKNOWN 이라 NULL 행은 뽑히지 않고, 서브쿼리 결과는 100 하나다. 그래서 NOT IN (100) 에서 200, 300 이 남는다. COL1 이 NULL 인 행은 100 과 다른지 알 수 없어 빠진다. 2행이다. ㉡ 은 IS NULL 로 NULL 행을 실제로 뽑아 서브쿼리 결과가 100, NULL 이 된다. NOT IN 은 목록의 모든 값과 달라야 하는데 NULL 과는 다른지 알 수 없으므로 어느 행도 남지 않는다. 0행이다. ㉢ 의 NOT EXISTS 는 같은 값이 있는지만 본다. 200, 300 은 짝이 없고, COL1 이 NULL 인 행도 = 비교로는 짝을 찾지 못해 남는다. 3행이다. 정답은 ②번이다. ① 은 IS NULL 도 IN (NULL) 처럼 NULL 행을 못 뽑는다고 보았다. ③ 은 ㉠ 에서 COL1 이 NULL 인 행도 남는다고 착각했다. ④ 는 NOT EXISTS 에서도 NULL 행이 빠진다고 보았다. PostgreSQL 16 에서 실행한 행 수도 2, 0, 3 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "ID",
          "COL1",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "100",
            "가"
          ],
          [
            "2",
            "200",
            "나"
          ],
          [
            "3",
            "300",
            "다"
          ],
          [
            "4",
            "NULL",
            "라"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "ID",
          "COL2",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "100",
            "갑"
          ],
          [
            "2",
            "NULL",
            "을"
          ],
          [
            "3",
            "400",
            "병"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COL1 FROM TBL1\nWHERE  COL1 NOT IN\n      (SELECT COL2 FROM TBL2\n        WHERE COL2 IN (100, NULL));\n-- ㉡\nSELECT COL1 FROM TBL1\nWHERE  COL1 NOT IN\n      (SELECT COL2 FROM TBL2\n        WHERE COL2 = 100\n           OR COL2 IS NULL);\n-- ㉢\nSELECT COL1 FROM TBL1 A\nWHERE  NOT EXISTS\n      (SELECT 1 FROM TBL2 B\n        WHERE B.COL2 = A.COL1);"
      }
    ]
  },
  {
    "id": 9988,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 39,
    "title": "아래 EMP 테이블에서 [기준] SQL 과 모든 행의 결과가 같은 SQL 만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉠, ㉣",
      "㉠, ㉡, ㉢",
      "㉠, ㉡, ㉣, ㉤",
      "㉠, ㉡, ㉣"
    ],
    "correctIndex": 3,
    "explanation": "[기준] 은 SAL 이 NULL 이면 100, 아니면 SAL 이라 세 행에서 100, 0, 200 이다. ㉠ NVL(SAL, 100) 은 정의 그대로 같다. ㉡ NVL2(A, B, C) 는 A 가 NULL 이 아니면 B, NULL 이면 C 이므로 NVL2(SAL, SAL, 100) 도 100, 0, 200 이다. ㉢ 은 두 값의 자리가 바뀌어 NULL 이 아닐 때 100 을 내므로 NULL, 100, 100 이 된다. ㉣ DECODE 는 NULL 끼리 같다고 보므로 100, 0, 200 이다. ㉤ 은 NULLIF(SAL, 0) 이 0 을 NULL 로 바꾸기 때문에 SAL 이 0 인 행에서 100 이 나와 [기준] 과 다르다. 정답은 ④번이다. ① 은 NVL2 의 인자 순서를 반대로 본 것이고, ② 는 ㉢ 과 ㉣ 을 바꿔 본 것, ③ 은 NULLIF 가 0 행에 영향을 주지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "ENAME",
          "SAL"
        ],
        "rows": [
          [
            "1",
            "김",
            "NULL"
          ],
          [
            "2",
            "이",
            "0"
          ],
          [
            "3",
            "박",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- [기준]\nSELECT CASE WHEN SAL IS NULL THEN 100\n            ELSE SAL END\nFROM   EMP;"
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT NVL(SAL, 100) FROM EMP;\n-- ㉡\nSELECT NVL2(SAL, SAL, 100)\nFROM   EMP;\n-- ㉢\nSELECT NVL2(SAL, 100, SAL)\nFROM   EMP;\n-- ㉣\nSELECT DECODE(SAL, NULL, 100, SAL)\nFROM   EMP;\n-- ㉤\nSELECT COALESCE(NULLIF(SAL, 0), 100)\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 9989,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 40,
    "title": "아래 MERGE 를 수행한 뒤 EMP 테이블의 EMP_NAME 을 EMP_ID 순으로 나열한 것은?",
    "options": [
      "GIM, PARK, CHOI, LEE, HAN",
      "GIM, NULL, CHOI, LEE, HAN",
      "GIM, NULL, LEE, HAN",
      "GIM, NULL, CHOI"
    ],
    "correctIndex": 1,
    "explanation": "MERGE 는 ON 조건으로 짝을 찾아, 짝이 있으면 UPDATE, 없으면 INSERT 한다. 10001 은 짝이 있어 GIM 으로 바뀐다. 10002 도 짝이 있어 EMP_NAME 을 EMP_TEMP 의 값으로 바꾸는데, 그 값이 NULL 이라 PARK 이 NULL 로 덮어써진다. 10003 은 EMP_TEMP 에 없어 MERGE 의 대상이 아니므로 CHOI 그대로 남는다. 10004·10005 는 EMP 에 짝이 없어 LEE, HAN 으로 새로 들어간다. GIM, NULL, CHOI, LEE, HAN 이다. 정답은 ②번이다. ① 은 NULL 로는 덮어쓰지 않는다고 보았다. ③ 은 원본에만 있는 10003 이 지워진다고 보았다. MERGE 에 DELETE 절이 없으면 지우지 않는다. ④ 는 짝 없는 행의 INSERT 를 빠뜨렸다. PostgreSQL 16 에서 같은 순서(짝이 있으면 UPDATE, 없으면 INSERT)로 실행한 결과도 GIM, NULL, CHOI, LEE, HAN 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMP_ID",
          "EMP_NAME"
        ],
        "rows": [
          [
            "10001",
            "KIM"
          ],
          [
            "10002",
            "PARK"
          ],
          [
            "10003",
            "CHOI"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "EMP_TEMP",
        "headers": [
          "EMP_ID",
          "EMP_NAME"
        ],
        "rows": [
          [
            "10001",
            "GIM"
          ],
          [
            "10002",
            "NULL"
          ],
          [
            "10004",
            "LEE"
          ],
          [
            "10005",
            "HAN"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "MERGE INTO EMP E\nUSING EMP_TEMP T\nON (E.EMP_ID = T.EMP_ID)\nWHEN MATCHED THEN\n    UPDATE SET E.EMP_NAME = T.EMP_NAME\nWHEN NOT MATCHED THEN\n    INSERT (EMP_ID, EMP_NAME)\n    VALUES (T.EMP_ID, T.EMP_NAME);"
      }
    ]
  },
  {
    "id": 9990,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 41,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "AABBCC, ABBC, AA, NULL",
      "AABBC, AABBCC, AAB, B",
      "AABBC, ABBC, AA, NULL",
      "AABBC, ABBC, AB, NULL"
    ],
    "correctIndex": 2,
    "explanation": "(A|B)+ 는 A 나 B 가 1번 이상 이어진 부분이라 'AABB' 뒤에 C 하나가 붙어 A 는 'AABBC' 다(C 는 하나만 찾는다). AB+C 는 A 하나, B 가 1번 이상, C 하나라 두 번째 A 부터 시작한 'ABBC' 가 B 다. [AB]{2} 는 A 나 B 가 정확히 2글자인 부분이라 맨 앞의 'AA' 가 C 다. ^B 는 문자열이 B 로 시작해야 하는데 A 로 시작하므로 D 는 NULL 이다. 정답은 ③번이다. ① 은 C 까지 모두 붙인 것, ② 는 AB+C 가 앞의 A 들도 함께 잡는다고 본 것, ④ 는 [AB]{2} 가 서로 다른 두 글자를 요구한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  REGEXP_SUBSTR('AABBCC', '(A|B)+C')\n    AS A,\n  REGEXP_SUBSTR('AABBCC', 'AB+C')\n    AS B,\n  REGEXP_SUBSTR('AABBCC', '[AB]{2}')\n    AS C,\n  REGEXP_SUBSTR('AABBCC', '^B')\n    AS D\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 9991,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 42,
    "title": "아래 두 테이블에 대한 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은?",
    "options": [
      "5, 3, 5",
      "6, 4, 5",
      "5, 3, 4",
      "5, 5, 5"
    ],
    "correctIndex": 2,
    "explanation": "세 SQL 모두 부서를 기준으로 남기는 LEFT JOIN 이다. ON 의 조건은 짝을 고를 때, WHERE 의 조건은 조인이 끝난 뒤 행을 거를 때 쓰인다. ㉠ 은 급여 300 이상인 사원만 짝으로 붙인다. 영업은 김·이 2 행, 개발은 박(200)·최(NULL) 이 짝이 못 되어 사원 칸이 NULL 인 1 행, 인사는 사원이 없어 1 행, 총무는 강 1 행으로 5 행이다. 부서번호가 NULL 인 정은 어느 부서와도 짝이 안 된다. ㉡ 은 부서번호로만 조인한 뒤 급여 300 이상만 남겨 김·이·강 의 3 행이다. ㉢ 은 ㉡ 에 E.이름 IS NULL 인 행(짝이 없는 인사)을 더해 4 행이다. 개발은 박·최 와 짝이 있어 이름이 NULL 이 아니므로 다시 살아나지 않는다. 정답은 ③번이다. ① 은 ㉢ 이 ㉠ 과 같다고 보았다. ② 는 급여가 NULL 인 최도 조건을 통과한다고 보았다. ④ 는 WHERE 조건도 ON 처럼 부서 행을 남긴다고 보았다. PostgreSQL 16 에서 실행한 행 수도 5, 3, 4 다.",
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
          ],
          [
            "40",
            "총무"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "부서번호",
          "급여"
        ],
        "rows": [
          [
            "김",
            "10",
            "300"
          ],
          [
            "이",
            "10",
            "500"
          ],
          [
            "박",
            "20",
            "200"
          ],
          [
            "최",
            "20",
            "NULL"
          ],
          [
            "정",
            "NULL",
            "400"
          ],
          [
            "강",
            "40",
            "300"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT D.부서명, E.이름\nFROM   부서 D LEFT JOIN 사원 E\n       ON D.부서번호 = E.부서번호\n      AND E.급여 >= 300;\n-- ㉡\nSELECT D.부서명, E.이름\nFROM   부서 D LEFT JOIN 사원 E\n       ON D.부서번호 = E.부서번호\nWHERE  E.급여 >= 300;\n-- ㉢\nSELECT D.부서명, E.이름\nFROM   부서 D LEFT JOIN 사원 E\n       ON D.부서번호 = E.부서번호\nWHERE  E.급여 >= 300\n   OR  E.이름 IS NULL;"
      }
    ]
  },
  {
    "id": 9992,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 43,
    "title": "SAL 이 500, 500, 400, 300 인 EMP 테이블에서 '연봉 상위 2' 를 구하려는 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은? (Oracle 기준)",
    "options": [
      "2, 2, 2, 2",
      "2, 3, 3, 2",
      "2, 2, 4, 2",
      "2, 2, 3, 2"
    ],
    "correctIndex": 3,
    "explanation": "ROW_NUMBER 는 동점에도 서로 다른 번호를 줘 ㉠ 은 2행이다. RANK 는 500 두 명에게 1위를 주고 다음 400 은 3위로 건너뛰어, N <= 2 는 500 두 명뿐인 2행이다. DENSE_RANK 는 건너뛰지 않아 400 이 2위가 되므로 ㉢ 은 3행이다. ㉣ 은 정렬한 뒤 앞의 2행만 자르므로 2행이다. 정답은 ④번이다. ② 는 RANK 도 400 을 2위로 본 것, ③ 은 DENSE_RANK 가 300 까지 포함한다고 본 것, ① 은 DENSE_RANK 도 동점을 따로 센다고 본 것이다. 동점까지 포함해 '상위 2위' 를 원하면 RANK 나 DENSE_RANK 를 쓰고, 결과가 왜 다른지 알아야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠ ROW_NUMBER\nSELECT * FROM\n (SELECT E.*, ROW_NUMBER() OVER\n    (ORDER BY SAL DESC) AS N\n  FROM EMP E)\nWHERE N <= 2;\n-- ㉡ ㉠ 에서 RANK 로 바꿈\n-- ㉢ ㉠ 에서 DENSE_RANK 로 바꿈\n-- ㉣\nSELECT * FROM\n (SELECT * FROM EMP ORDER BY SAL DESC)\nWHERE ROWNUM <= 2;"
      }
    ]
  },
  {
    "id": 9993,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 44,
    "title": "아래 TAB 테이블에 ㉠~㉤ 을 각각 실행할 때 오류 없이 입력되는 것을 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉠, ㉡",
      "㉠, ㉡, ㉢",
      "㉡, ㉤",
      "㉠, ㉡, ㉤"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 은 VALUES 안에 DEFAULT 키워드를 써서 COL3 에 'N' 이 들어가므로 정상이다. ㉡ 은 칼럼을 지정하지 않은 COL2 는 NULL, COL3 은 기본값 'N' 이 들어가 정상이다. ㉢ 은 COL3 에 NULL 을 직접 적었다. 기본값은 값을 생략했을 때만 쓰이므로 NOT NULL 오류가 난다. ㉣ 은 COL1 을 빼먹었는데 COL1 은 기본값 없는 NOT NULL 이라 오류다. ㉤ 은 칼럼 목록 없이 값을 세 개만 넣어 칼럼 수(4개)와 맞지 않아 오류다. 정답은 ①번이다. ② 는 명시한 NULL 도 기본값으로 바뀐다고 본 것이다. ③ 은 VALUES 에 DEFAULT 를 쓸 수 없다고 보고, 모자란 값은 NULL 로 채워진다고 생각한 것이다. ④ 는 모자란 값만 NULL 로 채워진다고 착각한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE TAB (\n  COL1 NUMBER NOT NULL,\n  COL2 VARCHAR2(10),\n  COL3 VARCHAR2(10)\n       DEFAULT 'N' NOT NULL,\n  COL4 DATE\n);"
      },
      {
        "type": "sql",
        "code": "-- ㉠\nINSERT INTO TAB\nVALUES (1, 'A', DEFAULT, SYSDATE);\n-- ㉡\nINSERT INTO TAB (COL1, COL4)\nVALUES (2, SYSDATE);\n-- ㉢\nINSERT INTO TAB\nVALUES (3, 'C', NULL, NULL);\n-- ㉣\nINSERT INTO TAB (COL2, COL3)\nVALUES ('D', 'Y');\n-- ㉤\nINSERT INTO TAB\nVALUES (5, 'E', 'Y');"
      }
    ]
  },
  {
    "id": 9994,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 45,
    "title": "아래 두 테이블을 FULL OUTER JOIN 했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "6개",
      "7개",
      "8개",
      "9개"
    ],
    "correctIndex": 2,
    "explanation": "FULL OUTER JOIN 은 짝이 맞는 행을 붙이고, 양쪽에서 짝이 없는 행도 모두 남긴다. NULL 은 = 비교가 UNKNOWN 이라 NULL 끼리도 짝이 되지 않는다. TBL1 의 100 두 행은 TBL2 의 100 과 하나씩 짝이 되어 2 행이다. TBL1 의 200, NULL 두 행은 짝이 없어 3 행으로 남는다. TBL2 의 300, NULL, 500 도 짝이 없어 3 행으로 남는다. 2 + 3 + 3 = 8 행이다. 정답은 ③번이다. ① 은 짝이 맞은 100 을 한 행으로 셌고 TBL1 의 NULL 도 하나로 합쳤다. ② 는 NULL 끼리 짝이 된다고 보았다. ④ 는 짝이 맞은 100 의 원래 행까지 따로 남는다고 보았다. PostgreSQL 16 에서 실행한 행 수도 8 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "ID",
          "A",
          "X"
        ],
        "rows": [
          [
            "1",
            "100",
            "a"
          ],
          [
            "2",
            "200",
            "b"
          ],
          [
            "3",
            "NULL",
            "c"
          ],
          [
            "4",
            "NULL",
            "d"
          ],
          [
            "5",
            "100",
            "e"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "NO",
          "A",
          "Y"
        ],
        "rows": [
          [
            "1",
            "100",
            "p"
          ],
          [
            "2",
            "300",
            "q"
          ],
          [
            "3",
            "NULL",
            "r"
          ],
          [
            "4",
            "500",
            "s"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   TBL1\nFULL OUTER JOIN TBL2\nON TBL1.A = TBL2.A;"
      }
    ]
  },
  {
    "id": 9995,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 46,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 R 의 값으로 옳은 것은? (40번 부서 사원은 없다)",
    "options": [
      "2802",
      "2801",
      "NULL",
      "오류 발생"
    ],
    "correctIndex": 1,
    "explanation": "첫 번째 스칼라 서브쿼리는 30번 부서 급여 중 가장 큰 값 2800 이다. 두 번째는 40번 부서에 사원이 없어 대상 행이 0건이지만, 집계 함수는 행이 없어도 결과 1행을 돌려주고 그 값이 NULL 이다. NVL 이 이것을 0 으로 바꾼다. 세 번째의 COUNT(SAL) 은 NULL 이 아닌 값만 센다. 20번 부서는 2명이지만 102번의 SAL 이 NULL 이라 1 이다. 2800 + 0 + 1 = 2801 이다. 정답은 ②번이다. ① 은 COUNT(SAL) 을 COUNT(*) 처럼 NULL 행까지 세었다. ③ 은 행이 없는 서브쿼리에는 NVL 이 듣지 않는다고 보았다. ④ 는 0건 서브쿼리가 오류를 낸다고 착각한 결과로, 스칼라 서브쿼리는 2행 이상일 때만 오류(ORA-01427)가 난다. PostgreSQL 16 에서 NVL 을 COALESCE 로 바꿔 실행한 값도 2801 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMP_ID",
          "DEPT_ID",
          "SAL"
        ],
        "rows": [
          [
            "100",
            "10",
            "3000"
          ],
          [
            "101",
            "10",
            "2500"
          ],
          [
            "102",
            "20",
            "NULL"
          ],
          [
            "103",
            "20",
            "3200"
          ],
          [
            "104",
            "30",
            "2800"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT (SELECT MAX(SAL) FROM EMP\n         WHERE DEPT_ID = 30)\n     + NVL((SELECT MIN(SAL) FROM EMP\n             WHERE DEPT_ID = 40), 0)\n     + (SELECT COUNT(SAL) FROM EMP\n         WHERE DEPT_ID = 20) AS R\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 9996,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 47,
    "title": "다음 SQL 실행 결과로 출력되는 행의 개수는?",
    "options": [
      "4개",
      "6개",
      "7개",
      "8개"
    ],
    "correctIndex": 2,
    "explanation": "GROUPING SETS는 나열한 기준별로 따로 그룹핑한 결과를 UNION ALL한 것과 같다. 중첩 괄호 (DEPTNO, PRODUCT)는 한 덩어리로 취급되어 4행, DEPTNO 단독 2행, 빈 괄호 () 전체 합계 1행이므로 4 + 2 + 1 = 7행이다. ① 4개는 (DEPTNO, PRODUCT) 그룹만, ② 6개는 전체 합계 () 를 빠뜨린 값이고, ④ 8개는 () 대신 PRODUCT 단독 그룹(2행)을 센 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SALES",
        "headers": [
          "DEPTNO",
          "PRODUCT",
          "AMT"
        ],
        "rows": [
          [
            "10",
            "A",
            "100"
          ],
          [
            "10",
            "B",
            "200"
          ],
          [
            "20",
            "A",
            "300"
          ],
          [
            "20",
            "B",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT DEPTNO, PRODUCT, SUM(AMT)\nFROM SALES\nGROUP BY GROUPING SETS(\n  (DEPTNO, PRODUCT), (DEPTNO), ());"
      }
    ]
  },
  {
    "id": 9997,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 48,
    "title": "다음 중 오류가 발생하는 SQL은?",
    "options": [
      "INSERT INTO EMP VALUES (2, 'LEE', 10);",
      "INSERT INTO EMP VALUES (3, 'PARK', NULL);",
      "INSERT INTO EMP VALUES (4, 'CHOI', 20);",
      "DELETE FROM EMP WHERE EMP_ID = 1;"
    ],
    "correctIndex": 2,
    "explanation": "EMP.DEPT_ID는 DEPT.DEPT_ID를 참조하는 외래키이다. DEPT에 20번 부서가 없으므로 ③은 참조 무결성 위반(ORA-02291)이 발생한다. ① 10번 부서는 있으므로 가능하고, FK 컬럼에는 NULL이 허용되어 ②도 가능하며, ④ 자식(EMP) 행 삭제는 문제가 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE DEPT (\n    DEPT_ID    NUMBER PRIMARY KEY,\n    DEPT_NAME  VARCHAR2(20)\n);\n\nCREATE TABLE EMP (\n    EMP_ID    NUMBER PRIMARY KEY,\n    EMP_NAME  VARCHAR2(20),\n    DEPT_ID   NUMBER,\n    CONSTRAINT FK_DEPT\n      FOREIGN KEY (DEPT_ID)\n      REFERENCES DEPT(DEPT_ID)\n);\n\nINSERT INTO DEPT VALUES (10, '개발팀');\nINSERT INTO EMP VALUES (1, 'KIM', 10);"
      }
    ]
  },
  {
    "id": 9998,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 49,
    "title": "아래 SALES 테이블에 SQL 을 실행했을 때 DIFF 를 상품·판매일 순으로 나열한 것은?",
    "options": [
      "NULL, 50, -30, NULL, -20",
      "NULL, 50, -30, 80, -20",
      "0, 50, -30, 0, -20",
      "NULL, -50, 30, NULL, 20"
    ],
    "correctIndex": 0,
    "explanation": "LAG(AMT) 는 같은 파티션 안에서 바로 앞 행의 AMT 를 가져오고, 앞 행이 없으면 NULL 을 돌려준다. PARTITION BY 상품 이라 상품마다 따로 센다. A 는 01-01 이 첫 행이라 100 - NULL = NULL, 01-02 는 150 - 100 = 50, 01-03 은 120 - 150 = -30 이다. B 는 01-01 이 첫 행이라 NULL, 01-03 은 180 - 200 = -20 이다. NULL, 50, -30, NULL, -20 이다. 정답은 ①번이다. ② 는 PARTITION BY 를 빼고 전체를 한 줄로 이어 B 의 첫 행이 A 의 마지막 120 과 비교된 결과다. ③ 은 앞 행이 없으면 0 을 돌려준다고 보았다. 그러려면 LAG(AMT, 1, 0) 처럼 기본값을 줘야 한다. ④ 는 앞 행에서 지금 행을 뺐다. PostgreSQL 16 에서 실행한 결과도 NULL, 50, -30, NULL, -20 이다(PARTITION BY 를 빼면 ②).",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SALES",
        "headers": [
          "상품",
          "SALE_DATE",
          "AMT"
        ],
        "rows": [
          [
            "A",
            "2026-01-01",
            "100"
          ],
          [
            "A",
            "2026-01-02",
            "150"
          ],
          [
            "B",
            "2026-01-01",
            "200"
          ],
          [
            "A",
            "2026-01-03",
            "120"
          ],
          [
            "B",
            "2026-01-03",
            "180"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 상품, SALE_DATE, AMT,\n       AMT - LAG(AMT) OVER (\n               PARTITION BY 상품\n               ORDER BY SALE_DATE)\n         AS DIFF\nFROM   SALES\nORDER  BY 상품, SALE_DATE;"
      }
    ]
  },
  {
    "id": 9999,
    "examSetId": "round-61",
    "examLabel": "제61회 (2026년 5월)",
    "round": 61,
    "subject": "2과목",
    "number": 50,
    "title": "다음 SQL을 순서대로 실행했을 때, 테이블에 최종적으로 남아있는 행의 개수는?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "SAVEPOINT 문제는 ROLLBACK을 먼저 찾는다. ROLLBACK TO SP1은 SP1 이후의 변경(2, 3 삽입)만 취소하므로 남는 것은 SP1 이전의 1과 이후에 새로 삽입한 4로 총 2행이다. ① 0 은 COMMIT 전에 모든 행이 취소된다고, ② 1 은 ROLLBACK TO SP1 이 처음부터 전부 취소한다고 본 값이고, ④ 3 은 SP1 이전과 이후를 거꾸로 본 값(2, 3, 4)이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE TBL (NUM NUMBER);\n\nINSERT INTO TBL VALUES (1);\nSAVEPOINT SP1;\n\nINSERT INTO TBL VALUES (2);\nINSERT INTO TBL VALUES (3);\n\nROLLBACK TO SP1;\n\nINSERT INTO TBL VALUES (4);\n\nCOMMIT;\n\nSELECT COUNT(*) FROM TBL;"
      }
    ]
  }
];
