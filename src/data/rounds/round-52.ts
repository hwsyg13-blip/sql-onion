// Auto-generated from PDF + blog + scripts/authored/round-52.json
// 제52회 — 2024년 3월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_52: QuizQuestion[] = [
  {
    "id": 10400,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 1,
    "title": "아래처럼 학생은 여러 동아리에 가입할 수 있고, 한 동아리에는 여러 학생이 있다. 가입할 때마다 가입일과 직책을 관리해야 한다면, 가입일·직책을 둘 곳과 그 엔터티의 종류로 옳은 것은?",
    "options": [
      "학생 엔터티 / 기본 엔터티",
      "동아리 엔터티 / 기본 엔터티",
      "학생과 동아리 양쪽에 같은 값을 둔다 / 기본 엔터티",
      "동아리가입 엔터티를 새로 만든다 / 관계(교차) 엔터티"
    ],
    "correctIndex": 3,
    "explanation": "표에서 김민수는 사진부(회장)·밴드부(회원) 두 곳에 가입했고, 사진부에는 김민수·이서연이 있다. 학생과 동아리는 M:N 이고, 가입일·직책은 '어느 학생이 어느 동아리에' 가입했느냐에 따라 정해진다. 그래서 학생도 동아리도 아닌 동아리가입 엔터티를 새로 만들어 학번 + 동아리 를 식별자로 두고 가입일·직책을 둔다. 이처럼 M:N 관계를 풀어 생긴 엔터티는 관계(교차) 엔터티다. 정답은 ④번이다. ① 학생 엔터티에 두면 김민수의 가입일이 두 개라 한 칸에 담을 수 없다. ② 동아리에 두면 사진부의 직책이 회장·총무로 여럿이라 마찬가지다. ③ 양쪽에 같은 값을 두면 중복이 생기고 어느 가입의 값인지도 알 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "동아리 가입 현황 (예시)",
        "headers": [
          "학번",
          "이름",
          "동아리",
          "가입일",
          "직책"
        ],
        "rows": [
          [
            "2301",
            "김민수",
            "사진부",
            "03-04",
            "회장"
          ],
          [
            "2301",
            "김민수",
            "밴드부",
            "03-10",
            "회원"
          ],
          [
            "2302",
            "이서연",
            "사진부",
            "03-05",
            "총무"
          ],
          [
            "2303",
            "박지훈",
            "밴드부",
            "03-06",
            "회원"
          ]
        ]
      }
    ]
  },
  {
    "id": 10401,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 2,
    "title": "아래 학과·학생 테이블에서 SQL 을 실행한 뒤 학과와 학생 테이블의 행 수로 옳은 것은?",
    "options": [
      "학과 2행, 학생 2행",
      "학과 2행, 학생 5행 (CS 학생의 학과코드는 NULL)",
      "학과 3행, 학생 5행 (참조 무결성 오류로 삭제 실패)",
      "학과 2행, 학생 1행"
    ],
    "correctIndex": 0,
    "explanation": "외래키가 ON DELETE CASCADE 라 부모(학과) 행을 지우면 그 행을 참조하던 자식(학생) 행도 함께 지워진다. 학과 CS 가 지워져 학과는 EE, ME 의 2 행이 남는다. 학생은 CS 를 참조하던 1001, 1002, 1005 가 함께 지워져 1003(EE)과 1004(NULL)의 2 행이 남는다. 정답은 ①번이다. ② 는 ON DELETE SET NULL 일 때의 결과다. ③ 은 삭제 옵션이 없을 때처럼 오류가 난다고 보았다. ④ 는 학과코드가 NULL 인 1004 도 지워진다고 보았다. NULL 인 행은 어떤 부모도 참조하지 않으므로 영향을 받지 않는다. PostgreSQL 16 에서 같은 구조로 실행한 결과도 학과 2 행, 학생 2 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "학과·학생",
        "mermaid": "erDiagram\n    학과 ||..o{ 학생 : \"소속\"\n    학과 {\n        string 학과코드 PK\n        string 학과명\n    }\n    학생 {\n        string 학번 PK\n        string 이름\n        string 학과코드 FK\n    }"
      },
      {
        "type": "table",
        "caption": "학과",
        "headers": [
          "학과코드",
          "학과명"
        ],
        "rows": [
          [
            "CS",
            "컴퓨터공학"
          ],
          [
            "EE",
            "전자공학"
          ],
          [
            "ME",
            "기계공학"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "학생",
        "headers": [
          "학번",
          "이름",
          "학과코드"
        ],
        "rows": [
          [
            "1001",
            "김철수",
            "CS"
          ],
          [
            "1002",
            "이영희",
            "CS"
          ],
          [
            "1003",
            "박민수",
            "EE"
          ],
          [
            "1004",
            "최지우",
            "NULL"
          ],
          [
            "1005",
            "정하늘",
            "CS"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "CREATE TABLE 학생 (\n  학번     VARCHAR2(10) PRIMARY KEY,\n  이름     VARCHAR2(20),\n  학과코드 VARCHAR2(4),\n  CONSTRAINT FK_학생_학과\n    FOREIGN KEY (학과코드)\n    REFERENCES 학과(학과코드)\n    ON DELETE CASCADE);\n\nDELETE FROM 학과\nWHERE  학과코드 = 'CS';"
      }
    ]
  },
  {
    "id": 10402,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 3,
    "title": "아래 상황에서 보장되는 데이터 독립성과, 변경이 일어난 스키마를 올바르게 짝지은 것은?",
    "options": [
      "논리적 독립성 — 개념 스키마 변경",
      "물리적 독립성 — 내부 스키마 변경",
      "논리적 독립성 — 내부 스키마 변경",
      "물리적 독립성 — 개념 스키마 변경"
    ],
    "correctIndex": 1,
    "explanation": "파티션과 인덱스는 디스크에 데이터를 어떻게 저장할지를 다루는 내부 스키마의 영역이다. 내부 스키마가 바뀌어도 개념·외부 스키마가 영향을 받지 않는 성질을 물리적 독립성이라 한다. 반대로 개념 스키마(테이블 구조)가 바뀌어도 응용 프로그램이 영향을 받지 않는 것은 논리적 독립성이다. ① 과 ④ 는 바뀐 층(내부)을 개념 스키마로 잘못 보았고, ③ 은 내부 스키마 변경에 논리적 독립성을 짝지었다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "운영 중인 데이터베이스에서 ORDERS 테이블을 월별 파티션으로 나누고 인덱스를 새로 추가했다. 이 작업 뒤에도 기존 응용 프로그램의 SQL 은 전혀 수정하지 않았다."
      }
    ]
  },
  {
    "id": 10403,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 4,
    "title": "새 프로젝트 첫 주, 현업 담당자들과 '우리 업무에 어떤 핵심 대상이 있고 서로 어떻게 연결되는지' 전체 윤곽을 합의하려 한다. 이 단계의 모델링과 그 특징으로 옳은 것은?",
    "options": [
      "개념적 모델링 — 추상화 수준이 높아 핵심 엔터티와 관계를 넓게 그리며, 세부 구현은 드러나지 않는다.",
      "개념적 모델링 — 물리적 저장 구조에 가장 가까워 인덱스까지 정한다.",
      "논리적 모델링 — 성능 튜닝을 위해 반정규화를 먼저 한다.",
      "물리적 모델링 — 업무 전체 범위를 주제영역으로 나눈다."
    ],
    "correctIndex": 0,
    "explanation": "개념적 데이터 모델링은 가장 추상적인 단계로, 업무의 핵심 엔터티와 관계를 포괄적으로 그려 현업과 범위를 합의한다. 속성·식별자·저장 구조 같은 세부는 아직 정하지 않는다. 정답은 ①번이다. ② 의 저장 구조와 인덱스는 물리적 모델링, ③ 의 반정규화도 성능을 고려하는 물리 단계의 일이며 정규화를 먼저 해야 한다. ④ 의 주제영역 구분은 물리 단계가 아니라 개념 단계에서 한다.",
    "_source": "authored"
  },
  {
    "id": 10404,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 5,
    "title": "아래 설명에 해당하는 엔터티 분류는?",
    "options": [
      "행위 엔터티",
      "중심 엔터티",
      "기본 엔터티",
      "관계 엔터티"
    ],
    "correctIndex": 2,
    "explanation": "다른 엔터티의 부모 역할을 하면서 업무에 원래부터 존재해 독립적으로 생성되는 엔터티는 기본 엔터티이다. ② 중심 엔터티는 기본 엔터티에서 파생되어 업무의 중심 역할을 한다. ① 행위 엔터티는 두 개 이상의 엔터티로부터 발생하고, ④ 관계 엔터티는 M:N 을 풀 때 만드는 교차 엔터티다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "해당 엔터티가 다른 엔터티들의 부모 역할을 하며, 업무에 원래부터 존재하여 독립적으로 생성된다."
      }
    ]
  },
  {
    "id": 10405,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 6,
    "title": "아래 [회원] 데이터를 엔터티·인스턴스·속성·속성값의 관계로 볼 때 가장 적절한 것은?",
    "options": [
      "회원 엔터티에는 인스턴스가 하나만 있어야 한다.",
      "인스턴스 하나는 속성을 하나만 가질 수 있다.",
      "M02 의 전화번호에 값 두 개를 넣은 것은 속성이 여러 값을 가질 수 있다는 규칙에 맞는다.",
      "인스턴스는 여러 속성을 갖지만 한 속성은 인스턴스마다 값이 하나여야 하므로, 전화번호는 따로 분리해야 한다."
    ],
    "correctIndex": 3,
    "explanation": "엔터티는 여러 인스턴스를 갖고(1:M), 인스턴스 하나는 두 개 이상의 속성을 가지며(1:M), 속성 하나는 인스턴스마다 속성값 하나만 갖는다(1:1). M02 의 전화번호처럼 한 칸에 값이 둘이면 이 규칙(제1정규형의 원자값)을 어긴다. 회원전화번호(회원번호, 전화번호)처럼 따로 분리해야 한다. 정답은 ④번이다. ① 엔터티는 인스턴스가 두 개 이상이어야 엔터티로 본다. ② 인스턴스는 속성을 여러 개 가진다. ③ 속성 하나에 값 여러 개는 허용되지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "회원번호",
          "이름",
          "전화번호"
        ],
        "rows": [
          [
            "M01",
            "김하늘",
            "010-1111"
          ],
          [
            "M02",
            "이바다",
            "010-2222, 010-3333"
          ]
        ]
      }
    ]
  },
  {
    "id": 10406,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 7,
    "title": "아래 사원 테이블 정의에서 ㉠ 사번, ㉡ 주민번호, ㉢ 부서코드 를 키 종류로 가장 정확하게 짝지은 것은?",
    "options": [
      "기본키, 외래키, 대체키",
      "기본키, 대체키, 외래키",
      "후보키, 기본키, 외래키",
      "기본키, 대체키, 후보키"
    ],
    "correctIndex": 1,
    "explanation": "후보키는 행을 유일하게 구별하는 최소 칼럼 집합이고, 그중 하나를 골라 기본키로 쓴다. 사번과 주민번호는 둘 다 후보키인데 사번을 기본키로 정했으니, 남은 주민번호는 대체키다. 부서코드는 다른 테이블(부서)의 기본키를 가리키는 외래키다. 정답은 ②번이다. ① 은 주민번호와 부서코드를 바꿔 본 것, ③ 은 PRIMARY KEY 로 정한 칼럼을 기본키로 보지 않은 것, ④ 는 여러 사원이 같은 값을 가질 수 있는 부서코드를 후보키로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 사원 (\n  사번     CHAR(5)  PRIMARY KEY,\n  주민번호 CHAR(13) NOT NULL UNIQUE,\n  부서코드 CHAR(3)\n    REFERENCES 부서(부서코드),\n  이름     VARCHAR2(20)\n);"
      }
    ]
  },
  {
    "id": 10407,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 8,
    "title": "아래 DDL 을 IE 표기법 ERD 로 그릴 때 옳은 것은? ('㉠ 주문–주문상세 관계선, ㉡ 고객–주문 관계선, ㉡ 의 고객 쪽 끝에 동그라미가 붙는지' 순서)",
    "options": [
      "점선, 실선, 붙음",
      "실선, 실선, 붙지 않음",
      "실선, 점선, 붙음",
      "실선, 점선, 붙지 않음"
    ],
    "correctIndex": 2,
    "explanation": "부모의 기본키가 자식 기본키의 일부가 되면 식별자 관계로 실선, 자식의 일반 칼럼으로만 들어가면 비식별자 관계로 점선을 쓴다. 주문상세의 기본키에 주문번호가 들어 있으니 ㉠ 은 실선, 주문의 기본키는 주문번호뿐이고 고객번호는 일반 칼럼이니 ㉡ 은 점선이다. 고객번호가 NULL 을 허용해 고객 없는 주문이 있을 수 있으므로 고객 쪽 끝에 선택을 뜻하는 동그라미가 붙는다. 정답은 ③번이다. ① 은 실선·점선을 반대로 본 것, ② 는 외래키만 있으면 모두 식별자 관계라고 본 것, ④ 는 NULL 허용을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 주문 (\n  주문번호 CHAR(10) PRIMARY KEY,\n  고객번호 CHAR(5)  NULL\n    REFERENCES 고객(고객번호)\n);\nCREATE TABLE 주문상세 (\n  주문번호 CHAR(10)\n    REFERENCES 주문(주문번호),\n  순번     NUMBER(3),\n  수량     NUMBER(5),\n  PRIMARY KEY (주문번호, 순번)\n);"
      }
    ]
  },
  {
    "id": 10408,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 9,
    "title": "아래 ERD 를 관계형 테이블로 옮길 때, M:N 관계를 모두 해소한 뒤의 전체 테이블 수는?",
    "options": [
      "4개",
      "6개",
      "7개",
      "8개"
    ],
    "correctIndex": 2,
    "explanation": "관계선 양쪽 끝이 모두 까마귀발이면 M:N 관계다. 이 ERD 에는 교수-학생(지도), 학생-과목(이수), 교수-과목(강의) 세 개가 있다. 관계형 테이블은 M:N 을 그대로 담을 수 없어 관계마다 두 부모의 주식별자를 물려받은 교차 테이블(예: 지도, 수강, 강의)을 하나씩 만든다. 학과-학생은 1:N 이라 학생 테이블의 학과코드(FK)로 표현되고 별도 테이블이 필요 없다. 따라서 엔터티 4개 + 교차 테이블 3개 = 7개다(③). ① 은 엔터티 수만 센 값, ② 는 M:N 관계 하나를 놓친 값, ④ 는 1:N 관계까지 별도 테이블로 만든다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "학과·학생·교수·과목 ERD",
        "mermaid": "erDiagram\n    학과 ||--o{ 학생 : \"소속\"\n    교수 }o--o{ 학생 : \"지도\"\n    학생 }o--o{ 과목 : \"이수\"\n    교수 }o--o{ 과목 : \"강의\"\n    학과 {\n        string 학과코드 PK\n        string 학과명\n    }\n    학생 {\n        string 학번 PK\n        string 이름\n        string 학과코드 FK\n    }\n    교수 {\n        string 교수번호 PK\n        string 교수명\n    }\n    과목 {\n        string 과목코드 PK\n        string 과목명\n    }"
      }
    ]
  },
  {
    "id": 10409,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "1과목",
    "number": 10,
    "title": "아래 수강 테이블(기본키: 학번 + 과목코드)에는 이행 함수 종속이 없다. 이 테이블의 정규형에 대한 판단으로 옳은 것은?",
    "options": [
      "부분 종속이 있어 제2정규형이 아니므로, 이행 종속이 없어도 제3정규형이 아니다.",
      "이행 종속이 없으므로 제3정규형이다.",
      "제3정규형은 이행 종속만 보므로 제3정규형이지만, 제2정규형은 아니다.",
      "과목코드 → 과목명 은 이행 종속이므로 제2정규형까지만 만족한다."
    ],
    "correctIndex": 0,
    "explanation": "정규형은 단계가 쌓이는 구조라, 제3정규형이 되려면 먼저 제2정규형을 만족해야 한다. 과목명이 기본키 일부인 과목코드에만 종속되는 부분 함수 종속이 있어 제2정규형이 아니고, 그래서 이행 종속이 없더라도 제3정규형이 될 수 없다. 이 테이블은 제1정규형까지 만족한다. 정답은 ①번이다. ②·③ 은 아래 단계를 건너뛰고 이행 종속만 본 것, ④ 는 기본키 일부에 대한 부분 종속을 이행 종속으로 잘못 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "함수 종속",
        "headers": [
          "결정자",
          "종속 속성"
        ],
        "rows": [
          [
            "학번 + 과목코드",
            "성적"
          ],
          [
            "과목코드",
            "과목명"
          ]
        ]
      }
    ]
  },
  {
    "id": 10410,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 11,
    "title": "아래 T 테이블에 대한 SQL 의 결과로 옳은 것은?",
    "options": [
      "모든 행 반환",
      "COL1 = NULL, COL2 = A",
      "COL1 = 3, COL2 = C",
      "COL1 = 4, COL2 = D"
    ],
    "correctIndex": 3,
    "explanation": "COL1 이 NULL 인 첫 행은 `COL1 <= 3` 이 UNKNOWN, `COL2 IS NULL` 이 FALSE 이므로 OR 결과가 UNKNOWN 이고 NOT UNKNOWN 도 UNKNOWN 이라 조건을 만족하지 못해 제외된다. COL1 이 1·3 인 행은 `COL1 <= 3` 이 참이므로 NOT 에 의해 제외된다. COL1 이 4 인 행만 두 조건이 모두 거짓이어서 NOT 이 참이 되므로 (4, D) 한 행이 반환된다. ① 은 NOT 의 효과를 무시한 결과, ② 는 UNKNOWN 을 참으로 본 결과, ③ 은 COL1 <= 3 인 3 을 남긴 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "NULL",
            "A"
          ],
          [
            "1",
            "B"
          ],
          [
            "3",
            "C"
          ],
          [
            "4",
            "D"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT COL1, COL2\nFROM   T\nWHERE  NOT (COL1 <= 3 OR COL2 IS NULL);"
      }
    ]
  },
  {
    "id": 10411,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 12,
    "title": "아래 T 테이블에 대한 SQL 의 결과 (A, B, C, D) 로 옳은 것은? (Oracle 기준)",
    "options": [
      "(498, 100, 4, 2)",
      "(648, 200, 4, 2)",
      "(498, 200, 4, 2)",
      "(498, 200, 4, 0)"
    ],
    "correctIndex": 2,
    "explanation": "A: NVL2(VAL, OPT, -1) 은 VAL 이 NULL 이 아니면 OPT, NULL 이면 -1 을 돌려준다. 1번 50, 2번 NULL(OPT 가 NULL), 3번 -1, 4번 450, 5번 -1 이고, SUM 은 NULL 을 빼므로 50 + 450 - 1 - 1 = 498 이다. B: NULLIF(VAL, OPT) 는 두 값이 같으면 NULL, 다르면 VAL 이다. 1번 100, 2번은 100 과 NULL 이 같지 않으므로 100, 3·5번은 VAL 이 NULL, 4번은 같아서 NULL 이라 합은 200 이다. C: COALESCE 는 처음 나오는 NULL 아닌 값이라 5번만 NULL 이 되어 4건이다. D: DECODE 는 일반 비교와 달리 NULL 과 NULL 을 같은 값으로 본다. VAL 이 NULL 인 3·5번이 1 이 되어 2 다. 정답은 ③번이다. ① 은 2번의 NULLIF(100, NULL) 을 NULL 로 본 값이다. ② 는 NVL2 가 VAL 이 있을 때 VAL 을 돌려준다고 본 값(100 + 100 + 450 - 2 = 648)이다. ④ 는 DECODE 의 NULL 비교도 = 처럼 참이 안 된다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "VAL",
          "OPT"
        ],
        "rows": [
          [
            "1",
            "100",
            "50"
          ],
          [
            "2",
            "100",
            "NULL"
          ],
          [
            "3",
            "NULL",
            "250"
          ],
          [
            "4",
            "450",
            "450"
          ],
          [
            "5",
            "NULL",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT\n  SUM(NVL2(VAL, OPT, -1))      AS A,\n  SUM(NULLIF(VAL, OPT))        AS B,\n  COUNT(COALESCE(VAL, OPT))    AS C,\n  SUM(DECODE(VAL, NULL, 1, 0)) AS D\nFROM T;"
      }
    ]
  },
  {
    "id": 10412,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 13,
    "title": "아래 T 테이블에 대한 윈도우 절의 실행 결과로 옳은 것은?",
    "options": [
      "3, 9, 15, 21",
      "3, 7, 12, 15",
      "12, 18, 18, 15",
      "18, 18, 18, 18"
    ],
    "correctIndex": 2,
    "explanation": "ORDER BY ID 이므로 RANGE 의 ±2 는 'ID 값' 기준 범위. ID=1 의 윈도우: ID ∈ [-1, 3] = {1, 2, 3} → VAL 합 3+4+5 = 12. ID=2: ID ∈ [0, 4] = {1, 2, 3, 4} → 3+4+5+6 = 18. ID=3: ID ∈ [1, 5] = {1, 2, 3, 4} → 18. ID=4: ID ∈ [2, 6] = {2, 3, 4} → 4+5+6 = 15. 결과 12, 18, 18, 15 → ③ 정답. ② 는 2 PRECEDING AND CURRENT ROW(앞 2행 + 지금 행)로 본 값, ④ 는 전체 합계를 붙인 값이다.",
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
            "3"
          ],
          [
            "2",
            "4"
          ],
          [
            "3",
            "5"
          ],
          [
            "4",
            "6"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT VAL,\n       SUM(VAL) OVER (ORDER BY ID\n         RANGE BETWEEN 2 PRECEDING\n               AND 2 FOLLOWING) AS S\nFROM T;"
      }
    ]
  },
  {
    "id": 10413,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 14,
    "title": "아래 EMP 테이블에 SELECT 사원 FROM EMP 뒤에 ㉠~㉣ 을 각각 붙였을 때 결과 행 수를 차례로 나열한 것은?",
    "options": [
      "5, 1, 4, 3",
      "5, 5, 4, 3",
      "5, 1, 4, 1",
      "5, 1, 1, 3"
    ],
    "correctIndex": 0,
    "explanation": "PRIOR 가 붙은 쪽이 바로 앞(부모 쪽으로 읽은) 행의 값이다. ㉠ 의 PRIOR 사원 = 매니저 는 앞 행의 사원을 매니저로 둔 행, 즉 부하를 찾아 내려가므로 100 에서 시작해 5행 모두 나온다. ㉡ 은 앞 행의 매니저를 사원으로 가진 행, 즉 상사를 찾아 올라간다. 시작인 100 은 매니저가 없어 1행에서 끝난다. ㉢ 은 500 에서 위로 400 → 200 → 100 을 따라가 4행이다. ㉣ 의 매니저 = PRIOR 사원 은 ㉠ 과 같은 뜻(등호 양쪽만 바꿈)이라 200 에서 아래로 400, 500 이 이어져 3행이다. 정답은 ①번이다. ② 는 ㉡ 도 ㉠ 처럼 내려간다고 본 값이다. ③ 은 PRIOR 가 오른쪽에 있으면 방향이 반대가 된다고 보고 ㉣ 을 위로 올라가는 전개로 읽은 값이다. ④ 는 ㉢ 에서 시작 행만 나온다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "사원",
          "매니저"
        ],
        "rows": [
          [
            "100",
            "(NULL)"
          ],
          [
            "200",
            "100"
          ],
          [
            "300",
            "100"
          ],
          [
            "400",
            "200"
          ],
          [
            "500",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSTART WITH 매니저 IS NULL\nCONNECT BY PRIOR 사원 = 매니저\n-- ㉡\nSTART WITH 매니저 IS NULL\nCONNECT BY PRIOR 매니저 = 사원\n-- ㉢\nSTART WITH 사원 = 500\nCONNECT BY PRIOR 매니저 = 사원\n-- ㉣\nSTART WITH 사원 = 200\nCONNECT BY 매니저 = PRIOR 사원"
      }
    ]
  },
  {
    "id": 10414,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 15,
    "title": "아래 SQL 의 결과 (A, B, C, D) 로 옳은 것은? (Oracle 기준)",
    "options": [
      "(6, 8, '007', 'OP')",
      "(3, 5, '007', 'OP')",
      "(3, 8, '007', 'OP')",
      "(3, 8, '007', 'ER')"
    ],
    "correctIndex": 2,
    "explanation": "A: REPLACE 에 바꿀 문자열을 주지 않으면 찾은 문자열을 지운다. 'A-B--C' 에서 '-' 를 모두 지우면 'ABC' 라 길이는 3 이다. B: INSTR(문자열, 'O', 1, 2) 는 1번째 글자부터 찾아 두 번째로 나오는 'O' 의 위치다. HELLO 의 O(5) 다음 WORLD 의 O 라 8 이다. C: LPAD 는 왼쪽을 '0' 으로 채워 세 자리를 만들어 '007' 이다. D: SUBSTR 의 시작 위치가 음수면 뒤에서부터 센다. 뒤에서 4번째 글자 O 부터 2글자라 'OP' 다. 정답은 ③번이다. ① 은 세 번째 인수가 없으면 REPLACE 가 아무것도 바꾸지 않는다고 본 값이다. ② 는 INSTR 의 네 번째 인수(몇 번째 등장인지)를 놓치고 첫 'O' 위치를 쓴 값이다. ④ 는 음수 시작 위치를 '끝에서 2글자' 로 읽은 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT LENGTH(REPLACE('A-B--C', '-'))\n         AS A,\n       INSTR('HELLO WORLD', 'O', 1, 2)\n         AS B,\n       LPAD('7', 3, '0') AS C,\n       SUBSTR('SQLDEVELOPER', -4, 2)\n         AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10415,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 16,
    "title": "아래 사원 테이블에 대한 SQL ㉠, ㉡ 의 결과 행 수와, ㉡ 에서 A 의 LEVEL 값으로 옳은 것은? (Oracle 기준)",
    "options": [
      "3, 2, 2",
      "2, 3, 2",
      "3, 2, 1",
      "3, 3, 2"
    ],
    "correctIndex": 0,
    "explanation": "PRIOR 는 '바로 앞에 읽은 행' 을 가리키며, PRIOR 를 어느 쪽에 붙이느냐로 전개 방향이 정해진다. ㉠ 의 PRIOR 사번 = 관리자 는 앞 행의 사번을 관리자로 갖는 행, 즉 부하 쪽으로 내려가는 순방향이라 B 와 그 아래 C·D 의 3행이다. ㉡ 의 PRIOR 관리자 = 사번 은 앞 행의 관리자를 사번으로 갖는 행, 즉 상사 쪽으로 올라가는 역방향이라 B, A 의 2행이다. LEVEL 은 시작 행이 1 이라 A 는 2 다. 정답은 ①번이다. ② 는 두 방향을 바꿔 본 것, ③ 은 역방향에서 LEVEL 이 거꾸로 매겨진다고 본 것, ④ 는 역방향도 부하를 포함한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "관리자",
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
            "2",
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
        "code": "-- ㉠\nSELECT 이름, LEVEL FROM 사원\nSTART WITH 사번 = 2\nCONNECT BY PRIOR 사번 = 관리자;\n-- ㉡\nSELECT 이름, LEVEL FROM 사원\nSTART WITH 사번 = 2\nCONNECT BY PRIOR 관리자 = 사번;"
      }
    ]
  },
  {
    "id": 10416,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 17,
    "title": "트랜잭션의 고립성이 충분하지 않을 때 생기는 아래 현상 ㉠~㉢ 의 이름을 바르게 짝지은 것은?",
    "options": [
      "Phantom Read, Dirty Read, Non-Repeatable Read",
      "Non-Repeatable Read, Dirty Read, Phantom Read",
      "Dirty Read, Non-Repeatable Read, Phantom Read",
      "Dirty Read, Phantom Read, Non-Repeatable Read"
    ],
    "correctIndex": 2,
    "explanation": "고립성은 동시에 실행되는 트랜잭션이 서로의 중간 결과에 영향을 받지 않아야 한다는 성질이다. 이것이 약하면 세 가지 문제가 생긴다. 확정되지 않은 값을 읽는 것은 Dirty Read(㉠), 같은 행을 다시 읽을 때 값이 달라지는 것은 Non-Repeatable Read(㉡), 같은 조건으로 다시 조회할 때 없던 행이 생기는 것은 Phantom Read(㉢)다. 정답은 ③번이다. ② 와 ④ 는 값이 바뀌는 것(행 수정)과 행이 새로 생기는 것(행 추가)을 바꿔 본 것이다. Oracle 의 기본 격리 수준(READ COMMITTED)은 Dirty Read 는 막지만 나머지 둘은 생길 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 다른 트랜잭션이 바꾸고 아직 COMMIT 하지 않은 값을 읽었는데, 그 트랜잭션이 ROLLBACK 했다.\n㉡ 한 트랜잭션 안에서 같은 행을 두 번 읽었는데, 그사이 다른 트랜잭션이 고치고 COMMIT 해 값이 달라졌다.\n㉢ 한 트랜잭션 안에서 같은 조건으로 두 번 조회했는데, 그사이 다른 트랜잭션이 행을 추가해 두 번째에 없던 행이 나타났다."
      }
    ]
  },
  {
    "id": 10417,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 18,
    "title": "ID 가 1, 2, 3 인 3행짜리 T 테이블에 대한 SQL ㉠~㉣ 의 결과(COUNT)로 옳은 것은? (Oracle 기준)",
    "options": [
      "0, 0, 3, 3",
      "3, 0, 0, 3",
      "3, 0, 3, 3",
      "0, 0, 0, 3"
    ],
    "correctIndex": 1,
    "explanation": "EXISTS 는 서브쿼리가 행을 하나라도 돌려주는지만 본다. ㉠ 의 서브쿼리는 값이 NULL 인 행 하나를 돌려주므로 참이 되어 3행이 모두 나온다. IN 과 NOT IN 은 값을 비교한다. ㉡ 의 ID = NULL 은 UNKNOWN 이라 0, ㉢ 의 ID <> NULL 도 UNKNOWN 이라 역시 0 이다. ㉣ 의 서브쿼리는 행이 없으니 NOT EXISTS 가 참이 되어 3 이다. 정답은 ②번이다. ① 은 EXISTS 가 NULL 값을 보고 거짓이 된다고 본 것, ③ 은 NOT IN 이 NULL 과 다르니 모두 통과한다고 본 것, ④ 는 두 가지를 모두 잘못 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT COUNT(*) FROM T          -- ㉠\nWHERE  EXISTS (SELECT NULL FROM DUAL);\n\nSELECT COUNT(*) FROM T          -- ㉡\nWHERE  ID IN (SELECT NULL FROM DUAL);\n\nSELECT COUNT(*) FROM T          -- ㉢\nWHERE  ID NOT IN (SELECT NULL\n                  FROM   DUAL);\n\nSELECT COUNT(*) FROM T          -- ㉣\nWHERE  NOT EXISTS (SELECT 1 FROM DUAL\n                   WHERE  1 = 0);"
      }
    ]
  },
  {
    "id": 10418,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 19,
    "title": "아래 SQL 의 RNK 컬럼 값을 위에서부터 순서대로 나열한 것은?",
    "options": [
      "1, 2, 1, 2",
      "1, 1, 1, 1",
      "1, 2, 3, 4",
      "1, 1, 2, 2"
    ],
    "correctIndex": 0,
    "explanation": "PARTITION BY DEPT 는 부서별로 순위를 따로 매긴다. DEPT 10 안에서 300 이 1 위, 200 이 2 위이고 DEPT 20 안에서도 500 이 1 위, 400 이 2 위가 되어 순위가 부서마다 1 부터 다시 시작한다. PARTITION BY 가 없었다면 전체를 한 묶음으로 보아 1, 2, 3, 4 가 된다. ② 는 같은 부서 안의 급여 차이를 무시한 결과, ④ 는 부서 번호를 기준으로 DENSE_RANK 를 매긴 것과 같은 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "DEPT",
          "SAL"
        ],
        "rows": [
          [
            "10",
            "300"
          ],
          [
            "10",
            "200"
          ],
          [
            "20",
            "500"
          ],
          [
            "20",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT DEPT, SAL,\n       RANK() OVER (\n         PARTITION BY DEPT\n         ORDER BY SAL DESC) AS RNK\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 10419,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 20,
    "title": "T 테이블(칼럼 C)이 비어 있을 때 아래 SQL 을 차례로 실행했다. 마지막 SELECT 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "3",
      "2",
      "4",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "명령어의 분류가 결과를 정한다. CREATE TABLE 은 DDL, GRANT 는 DCL 이고, Oracle 에서 둘 다 실행 전후로 자동 COMMIT 된다. INSERT·DELETE 는 DML, SAVEPOINT·ROLLBACK 은 TCL 이다. 차례로 따라가면 1, 2 를 넣은 뒤 CREATE TABLE 에서 COMMIT 된다. 3 을 넣고 S1 을 만든 뒤 1 을 지웠다가 ROLLBACK TO SAVEPOINT S1 로 되돌려 (1, 2, 3) 이다. GRANT 에서 다시 COMMIT 되어 (1, 2, 3) 이 확정된다. 4 를 넣은 뒤 ROLLBACK 은 마지막 COMMIT 이후만 되돌리므로 4 만 사라진다. 3 이다. 정답은 ①번이다. ② 는 GRANT 가 COMMIT 하지 않는다고 보고, ROLLBACK 이 CREATE TABLE 시점까지 돌아간다고 계산했다. ③ 은 ROLLBACK 이 SAVEPOINT 까지만 되돌린다고 보았다. ④ 는 DDL·DCL 의 자동 COMMIT 을 모르고 전부 되돌린다고 본 결과다. PostgreSQL 은 DDL 도 트랜잭션 안에서 되돌릴 수 있어서, CREATE TABLE·GRANT 자리에 COMMIT 을 넣어 Oracle 과 같게 맞춰 실행했고 3 이 나왔다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "INSERT INTO T VALUES (1);\nINSERT INTO T VALUES (2);\nCREATE TABLE T2 (C NUMBER);\nINSERT INTO T VALUES (3);\nSAVEPOINT S1;\nDELETE FROM T WHERE C = 1;\nROLLBACK TO SAVEPOINT S1;\nGRANT SELECT ON T TO U1;\nINSERT INTO T VALUES (4);\nROLLBACK;\nSELECT COUNT(*) FROM T;"
      }
    ]
  },
  {
    "id": 10420,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 21,
    "title": "A 의 값이 1, NULL, NULL, 2 이고 B 의 값이 NULL 하나일 때, 아래 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은? (E 는 행이 없는 테이블)",
    "options": [
      "3, 3, 2",
      "2, 4, 0",
      "3, 4, 2",
      "2, 3, 0"
    ],
    "correctIndex": 3,
    "explanation": "MINUS 는 첫 번째 결과에서 두 번째 결과에 있는 값을 빼고 중복을 없앤다. 집합 연산은 NULL 끼리를 같은 값으로 보므로 ㉠ 은 A 의 NULL 이 모두 빠져 1, 2 의 2행이다. ㉡ 은 뺄 값이 없지만 중복은 없어져 1, NULL, 2 의 3행이다. ㉢ 의 NOT IN 은 'V <> NULL' 을 검사하는데 결과가 늘 UNKNOWN 이라 어떤 행도 남지 않아 0행이다. 같은 '빼기' 처럼 보여도 MINUS 와 NOT IN 은 NULL 을 다르게 다룬다. 정답은 ④번이다. ① 은 MINUS 가 NULL 을 빼지 못하고 NOT IN 이 NULL 만 뺀다고 본 것, ② 와 ③ 은 ㉡ 에서 중복이 남는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT V FROM A\nMINUS\nSELECT V FROM B;\n-- ㉡\nSELECT V FROM A\nMINUS\nSELECT V FROM E;\n-- ㉢\nSELECT V FROM A\nWHERE  V NOT IN (SELECT V FROM B);"
      }
    ]
  },
  {
    "id": 10421,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 22,
    "title": "아래 NAMES 테이블에서 세 번째 글자가 'L' 인 단어를 찾으려 한다. LIKE 패턴과 그 결과를 바르게 짝지은 것은?",
    "options": [
      "'%L%' — HELLO, MILK, GULF",
      "'__L' — HELLO, MILK, GULF",
      "'__L%' — HELLO, MILK, GULF",
      "'%L_' — HELLO, MILK, GULF"
    ],
    "correctIndex": 2,
    "explanation": "_ 는 정확히 한 글자, % 는 0글자 이상이다. '__L%' 는 앞의 두 글자 다음 세 번째가 L 이고 그 뒤는 상관없으므로 HELLO, MILK, GULF 가 나온다. 정답은 ③번이다. ① '%L%' 는 L 이 어디든 있으면 되어 다섯 단어 모두 나온다. ② '__L' 은 세 번째가 L 인 정확히 세 글자 단어라 하나도 나오지 않는다. ④ '%L_' 는 끝에서 두 번째가 L 인 단어라 APPLE, HELLO, WORLD, MILK, GULF 다섯 개 모두 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "NAMES 테이블",
        "headers": [
          "ID",
          "NAME",
          "분류"
        ],
        "rows": [
          [
            "1",
            "APPLE",
            "과일"
          ],
          [
            "2",
            "HELLO",
            "인사"
          ],
          [
            "3",
            "WORLD",
            "지리"
          ],
          [
            "4",
            "MILK",
            "음료"
          ],
          [
            "5",
            "GULF",
            "지리"
          ]
        ]
      }
    ]
  },
  {
    "id": 10422,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 23,
    "title": "아래 TAB1 테이블에 SQL 을 실행했을 때 A, B, C 의 값으로 옳은 것은? (Oracle 기준)",
    "options": [
      "6, 5, 1",
      "6, 13, 5",
      "6, 13, 1",
      "6, 13, 2"
    ],
    "correctIndex": 2,
    "explanation": "A 의 COALESCE 는 행마다 처음 NULL 이 아닌 값을 고른다. 1, 2, 3, NULL, 0 이고 SUM 은 NULL 을 건너뛰어 6 이다. B 의 NVL2(C1, C2, C3) 는 C1 이 NULL 이 아니면 C2, NULL 이면 C3 를 돌려준다. 1행 2, 2행 3, 3행 3, 4행 NULL, 5행 5 로 합은 13 이다. 5행의 C1 은 0 이지만 NULL 은 아니라서 C2 를 고른다. C 의 NULLIF(C1, 0) 은 C1 이 0 이면 NULL 을 돌려준다. 1행만 1 이 되고 나머지는 모두 NULL 이라 COUNT 는 1 이다. 정답은 ③번이다. ① 은 NVL2 의 두 번째·세 번째 인수를 거꾸로 적용했다. ② 는 COUNT(칼럼) 이 NULL 까지 센다고 보았다. ④ 는 NULLIF(0, 0) 이 0 을 그대로 둔다고 착각했다. PostgreSQL 16 에서 NVL2 를 CASE 로 바꿔 실행한 결과도 6, 13, 1 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1 테이블",
        "headers": [
          "C1",
          "C2",
          "C3"
        ],
        "rows": [
          [
            "1",
            "2",
            "3"
          ],
          [
            "NULL",
            "2",
            "3"
          ],
          [
            "NULL",
            "NULL",
            "3"
          ],
          [
            "NULL",
            "NULL",
            "NULL"
          ],
          [
            "0",
            "5",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(COALESCE(C1, C2, C3))\n         AS A,\n       SUM(NVL2(C1, C2, C3)) AS B,\n       COUNT(NULLIF(C1, 0))  AS C\nFROM   TAB1;"
      }
    ]
  },
  {
    "id": 10423,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 24,
    "title": "아래 원래 SQL 은 WHERE 절에 집계 함수를 써서 오류가 난다. 고쳐 쓴 ㉠~㉢ 중 오류 없이 실행되는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉠, ㉢",
      "㉠",
      "㉠, ㉡, ㉢",
      "㉡, ㉢"
    ],
    "correctIndex": 0,
    "explanation": "WHERE 는 그룹을 만들기 전에 행을 거르는 절이라 집계 함수를 쓸 수 없고, 그룹 조건은 HAVING 에 써야 한다. 그래서 ㉠ 은 된다. SELECT 절의 별칭은 SELECT 단계에서 생기는데 HAVING 은 그보다 먼저 처리되어 ㉡ 의 '합계' 를 알 수 없어 오류다. ORDER BY 는 SELECT 뒤에 처리되어 ㉢ 처럼 별칭을 쓸 수 있다. 정답은 ①번이다. ② 는 ORDER BY 에도 별칭을 못 쓴다고 본 것, ③ 과 ④ 는 HAVING 에서 별칭을 쓸 수 있다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- 원래 SQL (오류)\nSELECT DEPTNO, SUM(SAL) AS 합계\nFROM   EMP\nWHERE  SUM(SAL) > 1000\nGROUP  BY DEPTNO;\n-- ㉠\nSELECT DEPTNO, SUM(SAL) AS 합계\nFROM   EMP\nGROUP  BY DEPTNO\nHAVING SUM(SAL) > 1000;\n-- ㉡\nSELECT DEPTNO, SUM(SAL) AS 합계\nFROM   EMP\nGROUP  BY DEPTNO\nHAVING 합계 > 1000;\n-- ㉢\nSELECT DEPTNO, SUM(SAL) AS 합계\nFROM   EMP\nGROUP  BY DEPTNO\nORDER  BY 합계;"
      }
    ]
  },
  {
    "id": 10424,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 25,
    "title": "SAL 에 NULL 이 있는 아래 EMP 에 대해, 두 칼럼 A, B 의 값이 서로 다른 SQL 은?",
    "options": [
      "SELECT SUM(SAL) AS A, SUM(NVL(SAL, 0)) AS B FROM EMP;",
      "SELECT MAX(SAL) AS A, MAX(NVL(SAL, 0)) AS B FROM EMP;",
      "SELECT MIN(SAL) AS A, MIN(NVL(SAL, 0)) AS B FROM EMP;",
      "SELECT COUNT(*) AS A, COUNT(EMPNO) AS B FROM EMP;"
    ],
    "correctIndex": 2,
    "explanation": "집계 함수는 NULL 을 빼고 계산한다. MIN(SAL) 은 NULL 을 빼고 가장 작은 3500 이지만, MIN(NVL(SAL, 0)) 은 NULL 이 0 으로 바뀌어 0 이 된다. 정답은 ③번이다. ① 합계는 NULL 을 빼든 0 으로 더하든 12000 으로 같다. ② 0 은 최댓값 5000 보다 작아 MAX 에 영향을 주지 않는다. ④ EMPNO 에는 NULL 이 없어 COUNT(EMPNO) 도 행 수 4 와 같다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "EMPNO",
          "SAL"
        ],
        "rows": [
          [
            "7001",
            "5000"
          ],
          [
            "7002",
            "3500"
          ],
          [
            "7003",
            "NULL"
          ],
          [
            "7004",
            "3500"
          ]
        ]
      }
    ]
  },
  {
    "id": 10425,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 26,
    "title": "아래 ERD 와 같이 제품·생산제품·생산라인 엔터티가 있을 때 제품과 생산라인을 직접 조인하면 발생하는 결과는?",
    "options": [
      "정상 조인 결과",
      "중복 제거된 결과",
      "공집합",
      "카티션 곱(Cartesian Product)"
    ],
    "correctIndex": 3,
    "explanation": "제품과 생산라인은 교차 엔터티 '생산제품' 을 거쳐 M:N 으로 연결된다. 중간 엔터티를 건너뛰고 두 테이블을 직접 조인하면 조인 조건이 성립할 키가 없어 모든 행이 곱해지는 카티션 곱(CROSS JOIN) 이 발생한다. ① 짝을 맞출 조인 조건이 없어 정상 조인이 아니고, ② 중복 제거는 일어나지 않으며, ③ 공집합이 아니라 모든 조합이 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "제품·생산제품·생산라인",
        "mermaid": "erDiagram\n    제품 ||--o{ 생산제품 : \"생산\"\n    생산라인 ||--o{ 생산제품 : \"운영\"\n    제품 {\n        string 제품번호 PK\n        string 제품명\n    }\n    생산제품 {\n        string 제품번호 PK,FK\n        string 라인번호 PK,FK\n        date 생산일자\n    }\n    생산라인 {\n        string 라인번호 PK\n        string 라인명\n    }"
      }
    ]
  },
  {
    "id": 10426,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 27,
    "title": "아래 회원·주문 테이블에서 주문한 이력이 없는 회원(C3, C4)을 조회하려고 작성한 SQL ㉠~㉣ 중, C3 와 C4 가 정확히 조회되는 것만 모두 고른 것은?",
    "options": [
      "㉡, ㉢",
      "㉠, ㉡, ㉢",
      "㉡, ㉢, ㉣",
      "㉠, ㉡, ㉢, ㉣"
    ],
    "correctIndex": 2,
    "explanation": "주문 테이블에 회원번호가 NULL 인 O4 가 있다는 점이 핵심이다. ㉠ 의 NOT IN 은 '회원번호 <> C1 AND 회원번호 <> C2 AND 회원번호 <> NULL' 과 같은데, NULL 과의 비교는 UNKNOWN 이라 조건 전체가 참이 될 수 없어 한 행도 나오지 않는다. ㉣ 은 서브쿼리에서 NULL 을 걸러 내 NOT IN 이 C1·C2 와만 비교하므로 C3·C4 가 나온다. ㉡ NOT EXISTS 는 회원마다 같은 회원번호의 주문이 있는지만 보므로 NULL 의 영향을 받지 않고, ㉢ 은 LEFT OUTER JOIN 으로 짝이 없는 회원의 주문 칼럼이 NULL 로 채워진 행만 고르므로 역시 C3·C4 다. 정답은 ③번이다. ① 은 ㉣ 처럼 NULL 을 걸러 낸 NOT IN 도 쓸 수 있다는 점을 놓친 것, ② 와 ④ 는 서브쿼리 결과에 NULL 이 섞인 NOT IN 이 C3·C4 를 돌려준다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "회원번호",
          "회원명"
        ],
        "rows": [
          [
            "C1",
            "김하늘"
          ],
          [
            "C2",
            "이바다"
          ],
          [
            "C3",
            "박구름"
          ],
          [
            "C4",
            "최별"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "회원번호"
        ],
        "rows": [
          [
            "O1",
            "C1"
          ],
          [
            "O2",
            "C1"
          ],
          [
            "O3",
            "C2"
          ],
          [
            "O4",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 회원번호\nFROM   회원\nWHERE  회원번호 NOT IN (\n  SELECT 회원번호\n  FROM   주문);\n\n-- ㉡\nSELECT M.회원번호\nFROM   회원 M\nWHERE  NOT EXISTS (\n  SELECT 1\n  FROM   주문 O\n  WHERE  O.회원번호 = M.회원번호);\n\n-- ㉢\nSELECT M.회원번호\nFROM   회원 M\n       LEFT OUTER JOIN 주문 O\n       ON M.회원번호 = O.회원번호\nWHERE  O.주문번호 IS NULL;\n\n-- ㉣\nSELECT 회원번호\nFROM   회원\nWHERE  회원번호 NOT IN (\n  SELECT 회원번호\n  FROM   주문\n  WHERE  회원번호 IS NOT NULL);"
      }
    ]
  },
  {
    "id": 10427,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 28,
    "title": "아래와 같이 부서·사원 테이블이 있을 때 ㉠~㉢ 을 순서대로 실행한 결과로 옳은 것은? ('㉠ 결과, ㉡ 뒤 사원 행 수, ㉢ 결과' 순서, Oracle 기준)",
    "options": [
      "성공, 0, 오류",
      "오류, 0, 성공",
      "오류, 3, 오류",
      "오류, 3, 성공"
    ],
    "correctIndex": 3,
    "explanation": "다른 테이블의 외래키가 참조하고 있는 테이블은 그냥 DROP 할 수 없어 ㉠ 은 오류다. CASCADE CONSTRAINTS 를 붙이면 부서를 참조하던 외래키 제약만 함께 지우고 부서 테이블을 삭제한다. 사원의 데이터는 건드리지 않으므로 3행 그대로다. 외래키가 사라졌으니 없는 부서 99 를 넣는 ㉢ 도 성공한다. 정답은 ④번이다. ① 은 부모를 지우면 자식이 함께 지워진다고 본 것, ② 는 CASCADE CONSTRAINTS 가 자식 행까지 지운다고 본 것, ③ 은 외래키가 남아 있다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 부서 (\n  부서번호 NUMBER PRIMARY KEY\n);\nCREATE TABLE 사원 (\n  사번     NUMBER PRIMARY KEY,\n  부서번호 NUMBER REFERENCES 부서\n);\n-- 부서: 10, 20\n-- 사원: 3명(부서 10, 10, 20)\n\nDROP TABLE 부서;                 -- ㉠\nDROP TABLE 부서\n  CASCADE CONSTRAINTS;           -- ㉡\nINSERT INTO 사원\nVALUES (4, 99);                  -- ㉢"
      }
    ]
  },
  {
    "id": 10428,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 29,
    "title": "영업팀 사원 100명에게 아래 권한 5개를 똑같이 줘야 하고, 다음 달에는 '추가 예정' 권한 1개를 더 줄 예정이다. ROLE 에 대한 설명으로 옳은 것은? (Oracle 기준)",
    "options": [
      "사용자마다 권한 5개를 따로 GRANT 해 두어야 나중에 권한을 추가하기도 쉽다.",
      "ROLE 은 CREATE 로 권한을 부여하고 DROP 으로 권한을 회수한다.",
      "CREATE ROLE 로 롤을 만들어 권한을 담고 사용자에게 롤을 GRANT 하면, 나중에 롤에 권한을 추가할 때 100명 모두 바로 쓸 수 있다.",
      "ROLE 에는 객체 권한만 담을 수 있고 시스템 권한은 담을 수 없다."
    ],
    "correctIndex": 2,
    "explanation": "ROLE 은 여러 권한을 묶어 이름을 붙인 것이다. CREATE ROLE 영업롤 로 만들고, GRANT 권한 TO 영업롤 로 표의 권한 5개를 담은 뒤, GRANT 영업롤 TO 사용자 로 100명에게 나눠 준다. 다음 달에 GRANT DELETE ON 주문 TO 영업롤 한 번만 실행하면 롤을 받은 100명 모두에게 곧바로 반영된다. 정답은 ③번이다. ① 사용자마다 따로 GRANT 하면 처음 500번, 추가할 때 또 100번을 실행해야 한다. ② 롤에 권한을 담고 빼는 것은 CREATE·DROP 이 아니라 GRANT·REVOKE 다. ④ 표의 CREATE SESSION 처럼 ROLE 에는 시스템 권한도 담을 수 있다(CONNECT, RESOURCE 가 대표적인 롤이다).",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "부여할 권한",
        "headers": [
          "권한",
          "대상 객체",
          "종류"
        ],
        "rows": [
          [
            "CREATE SESSION",
            "-",
            "시스템 권한"
          ],
          [
            "SELECT",
            "주문",
            "객체 권한"
          ],
          [
            "INSERT",
            "주문",
            "객체 권한"
          ],
          [
            "SELECT",
            "고객",
            "객체 권한"
          ],
          [
            "UPDATE",
            "고객",
            "객체 권한"
          ],
          [
            "DELETE (추가 예정)",
            "주문",
            "객체 권한"
          ]
        ]
      }
    ]
  },
  {
    "id": 10429,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 30,
    "title": "아래 SQL 로 복사 테이블을 만든 뒤 ㉠~㉣ 을 각각 실행할 때 오류가 발생하는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉡",
      "㉠, ㉡",
      "㉠, ㉡, ㉣",
      "㉡, ㉣"
    ],
    "correctIndex": 0,
    "explanation": "CTAS 로 만든 테이블에는 칼럼 구조와 데이터, 그리고 NOT NULL 제약만 넘어온다. PRIMARY KEY, CHECK, DEFAULT 는 넘어오지 않는다. 그래서 ㉠ 은 ID 1 이 이미 있어도 PK 가 없어 들어가고, ㉢ 은 등급이 기본값 'B' 가 아닌 NULL 로 들어가며, ㉣ 은 CHECK 가 없어 'Z' 가 들어간다. NOT NULL 이 남아 있는 이름에 NULL 을 넣는 ㉡ 만 오류다. 정답은 ①번이다. ② 는 PK 도 복사된다고 본 것, ③ 은 PK 와 CHECK 가 모두 복사된다고 본 것, ④ 는 CHECK 가 복사된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 원본 (\n  ID   NUMBER       PRIMARY KEY,\n  이름 VARCHAR2(10) NOT NULL,\n  등급 CHAR(1) DEFAULT 'B'\n       CHECK (등급 IN ('A', 'B'))\n);\nINSERT INTO 원본 VALUES (1, '김', 'A');\nCREATE TABLE 복사 AS\n  SELECT * FROM 원본;\n\n-- ㉠\nINSERT INTO 복사 VALUES (1, '이', 'A');\n-- ㉡\nINSERT INTO 복사 VALUES (2, NULL, 'A');\n-- ㉢\nINSERT INTO 복사 (ID, 이름)\n  VALUES (3, '박');\n-- ㉣\nINSERT INTO 복사 VALUES (4, '최', 'Z');"
      }
    ]
  },
  {
    "id": 10430,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 31,
    "title": "월급이 1500, 2000, 3000, 2500 인 4행짜리 사원 테이블에 대한 SQL 의 결과(P, Q, R, S)로 옳은 것은?",
    "options": [
      "9000, 4, 2250, 1875",
      "7500, 4, 1875, 1875",
      "7500, 3, 1875, 2500",
      "7500, 3, 2500, 1875"
    ],
    "correctIndex": 3,
    "explanation": "ELSE 가 없는 CASE 는 조건에 맞지 않으면 NULL 을 돌려준다. 1500 인 행은 NULL 이 되고, 나머지 2000·3000·2500 만 값이 남는다. 집계 함수는 NULL 을 빼므로 P = 7500, Q = 3, R = 7500 / 3 = 2500 이다. S 는 ELSE 0 이라 1500 행도 0 으로 계산에 들어가 7500 / 4 = 1875 다. 정답은 ④번이다. ① 은 CASE 가 원래 값을 그대로 돌려준다고 본 것, ② 는 NULL 도 COUNT·AVG 에 들어간다고 본 것, ③ 은 R 과 S 를 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  SUM(CASE WHEN 월급 >= 2000\n      THEN 월급 END)          AS P,\n  COUNT(CASE WHEN 월급 >= 2000\n      THEN 월급 END)          AS Q,\n  AVG(CASE WHEN 월급 >= 2000\n      THEN 월급 END)          AS R,\n  AVG(CASE WHEN 월급 >= 2000\n      THEN 월급 ELSE 0 END)   AS S\nFROM 사원;"
      }
    ]
  },
  {
    "id": 10431,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 32,
    "title": "아래 T 테이블에 대한 SQL 중 결과가 나머지와 다른 것은?",
    "options": [
      "SELECT SUM(COL1) FROM T;",
      "SELECT SUM(NVL(COL1, 0)) FROM T;",
      "SELECT AVG(COL1) * COUNT(COL1) FROM T;",
      "SELECT AVG(COL1) * COUNT(*) FROM T;"
    ],
    "correctIndex": 3,
    "explanation": "집계 함수는 NULL 을 빼고 계산한다. ① SUM(COL1) 은 10 + 20 + 30 = 60 이다. ② 는 NULL 을 0 으로 바꿔 더해도 60 이다. ③ AVG(COL1) 은 60 / 3 = 20 이고 COUNT(COL1) 은 NULL 을 뺀 3 이라 20 × 3 = 60 이다. ④ COUNT(*) 는 NULL 행까지 센 5 라 20 × 5 = 100 으로 홀로 다르다. 정답은 ④번이다. PostgreSQL 16 에서 실행한 결과도 60, 60, 60, 100 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "10",
            "a"
          ],
          [
            "2",
            "NULL",
            "b"
          ],
          [
            "3",
            "20",
            "c"
          ],
          [
            "4",
            "NULL",
            "d"
          ],
          [
            "5",
            "30",
            "e"
          ]
        ]
      }
    ]
  },
  {
    "id": 10432,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 33,
    "title": "아래 SQL 로 'SAL 이 300 이상인 사원 수' 를 구할 때, SQL 의 특징에 대한 설명으로 틀린 것은?",
    "options": [
      "SQL 은 어느 인덱스를 먼저 읽을지 같은 처리 순서를 사용자가 직접 정해야 결과가 나온다.",
      "SQL 은 원하는 결과의 조건만 적고, 처리 방법은 옵티마이저가 정한다.",
      "SQL 은 조건에 맞는 여러 행을 한 번에 집합으로 다룬다.",
      "반복문으로 한 행씩 읽어 SAL 을 비교하고 개수를 더하는 방식은 절차적 처리다."
    ],
    "correctIndex": 0,
    "explanation": "SQL 은 무엇을 원하는지만 적는 선언적 언어다. 어떤 인덱스를 쓸지, 어떤 순서로 읽을지는 옵티마이저가 실행 계획으로 정한다. 사용자가 처리 순서를 꼭 정해야 한다는 ① 이 틀렸다. 정답은 ①번이다. ② 선언적, ③ 집합적 처리는 SQL 의 특징이다. ④ 처럼 한 행씩 반복하며 처리 순서를 직접 적는 것은 절차적 방식으로, PL/SQL 같은 절차형 언어가 이렇게 쓴다. 힌트로 실행 방법을 제안할 수는 있지만 결과를 얻는 데 꼭 필요한 것은 아니다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   EMP\nWHERE  SAL >= 300;"
      }
    ]
  },
  {
    "id": 10433,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 34,
    "title": "아래 사원 테이블에 대한 집합 연산자 SQL 의 결과로 옳은 것은?",
    "options": [
      "5000",
      "9500",
      "14500",
      "NULL"
    ],
    "correctIndex": 1,
    "explanation": "집합 연산자는 괄호가 없으면 위에서부터 차례로 계산한다. A 의 MAX 5000 과 B 의 MAX 5000 을 UNION 하면 중복이 제거되어 {5000} 한 행이 되고, 여기에 C 의 MIN 을 UNION ALL 로 붙인다. MIN 은 NULL 을 건너뛰므로 C 의 MIN 은 4500 이다. 결과는 {5000, 4500} 이고 합은 9500 이다(②). ③ 14500 은 첫 UNION 도 중복을 남긴다고 본 값(5000 + 5000 + 4500), ① 5000 은 C 의 MIN 이 NULL 이 되어 SUM 에서 빠진다고 본 값, ④ NULL 은 거기에 더해 NULL 이 섞이면 SUM 도 NULL 이 된다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원 테이블",
        "headers": [
          "사원ID",
          "부서",
          "연봉"
        ],
        "rows": [
          [
            "1",
            "A",
            "5000"
          ],
          [
            "2",
            "A",
            "4200"
          ],
          [
            "3",
            "B",
            "5000"
          ],
          [
            "4",
            "B",
            "3925"
          ],
          [
            "5",
            "C",
            "NULL"
          ],
          [
            "6",
            "C",
            "4500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(연봉) FROM (\n  SELECT MAX(연봉) AS 연봉 FROM 사원\n   WHERE 부서 = 'A'\n  UNION\n  SELECT MAX(연봉) FROM 사원\n   WHERE 부서 = 'B'\n  UNION ALL\n  SELECT MIN(연봉) FROM 사원\n   WHERE 부서 = 'C'\n);"
      }
    ]
  },
  {
    "id": 10434,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 35,
    "title": "아래 T 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수를 차례로 나열한 것은?",
    "options": [
      "10, 8, 7, 5",
      "10, 10, 10, 5",
      "10, 7, 8, 5",
      "9, 6, 7, 5"
    ],
    "correctIndex": 2,
    "explanation": "ROLLUP 안의 괄호는 여러 칼럼을 한 단위로 묶어, 그 안에서는 소계를 만들지 않는다. 데이터의 (A, B, C) 조합은 4개, (A, B) 조합은 (A1, B1), (A1, B2), (A2, B1) 3개, A 값은 2개다. ㉠ ROLLUP(A, B, C) 는 (A, B, C) 4 + (A, B) 3 + (A) 2 + () 1 = 10행이다. ㉡ 은 (B, C) 를 한 단위로 보므로 (A, B, C) 4 + (A) 2 + () 1 = 7행으로, (A, B) 소계가 없다. ㉢ 은 (A, B) 를 한 단위로 보므로 (A, B, C) 4 + (A, B) 3 + () 1 = 8행으로, (A) 소계가 없다. ㉣ 은 상세 4행과 총계 1행만 만들어 5행이다. 정답은 ③번이다. ① 은 ㉡ 과 ㉢ 을 서로 바꿨다. ② 는 괄호를 무시하고 셋 다 ROLLUP(A, B, C) 와 같다고 본 값이다. ④ 는 ROLLUP 에 총계 행이 없다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "A",
          "B",
          "C",
          "V"
        ],
        "rows": [
          [
            "A1",
            "B1",
            "C1",
            "10"
          ],
          [
            "A1",
            "B1",
            "C2",
            "20"
          ],
          [
            "A1",
            "B2",
            "C1",
            "30"
          ],
          [
            "A2",
            "B1",
            "C1",
            "40"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT A, B, C, SUM(V)\nFROM   T\nGROUP  BY ROLLUP(A, B, C);\n-- ㉡\nSELECT A, B, C, SUM(V)\nFROM   T\nGROUP  BY ROLLUP(A, (B, C));\n-- ㉢\nSELECT A, B, C, SUM(V)\nFROM   T\nGROUP  BY ROLLUP((A, B), C);\n-- ㉣\nSELECT A, B, C, SUM(V)\nFROM   T\nGROUP  BY GROUPING SETS((A, B, C),\n                        ());"
      }
    ]
  },
  {
    "id": 10435,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 36,
    "title": "아래 T 테이블에 SQL 을 실행했을 때, A 그룹의 ㉠·㉡ 값과 B 그룹의 ㉢ 값을 차례대로 나열한 것은?",
    "options": [
      "10, 10, NULL",
      "5, 5, 0",
      "10, 5, NULL",
      "10, 5, 0"
    ],
    "correctIndex": 3,
    "explanation": "AVG(X) 는 NULL 을 빼고 계산한다. A 그룹은 10 하나만 남아 ㉠ 은 10 이다. ㉡ 은 NVL 로 NULL 을 먼저 0 으로 바꾼 뒤 평균을 내므로 (10 + 0) / 2 = 5 다. NULL 을 빼느냐 0 으로 세느냐에 따라 평균이 달라진다. B 그룹은 X 가 모두 NULL 이라 AVG(X) 가 NULL 이 되고, ㉢ 은 그 결과에 NVL 을 씌워 0 이 된다. 같은 B 그룹이라도 ㉡ 은 0 을 두 번 더해 평균 0 이 되고, ㉠ 은 NULL 로 남는다. 정답은 ④번이다. ① 은 NVL 이 평균에 영향을 주지 않는다고 본 것이고, ② 는 AVG(X) 도 NULL 을 0 으로 센다고 본 것, ③ 은 평균을 낸 뒤 씌운 NVL 은 효과가 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "G",
          "X"
        ],
        "rows": [
          [
            "A",
            "10"
          ],
          [
            "A",
            "NULL"
          ],
          [
            "B",
            "NULL"
          ],
          [
            "B",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT G,\n       AVG(X)         AS ㉠,\n       AVG(NVL(X, 0)) AS ㉡,\n       NVL(AVG(X), 0) AS ㉢\nFROM T\nGROUP BY G;"
      }
    ]
  },
  {
    "id": 10436,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 37,
    "title": "아래 세 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 ㉠ 의 행 수, ㉡ 의 행 수, ㉢ 의 결과를 차례로 나열한 것은? (Oracle 기준)",
    "options": [
      "0, 2, 오류",
      "6, 2, 오류",
      "오류, 2, 2행",
      "6, 2, 2행"
    ],
    "correctIndex": 1,
    "explanation": "NATURAL JOIN 은 이름이 같은 칼럼을 모두 조인 조건으로 쓴다. A 와 B 는 같은 이름의 칼럼이 하나도 없어 조건이 없는 셈이라, CROSS JOIN 처럼 2 × 3 = 6행이 된다. A 와 C 는 ID 로 조인되어 1, 2 가 맞는 2행이다. Oracle 은 NATURAL JOIN 의 공통 칼럼 앞에 테이블 이름이나 별칭을 붙이지 못하게 하므로 A.ID 라고 쓴 ㉢ 은 오류다(ID 라고만 써야 한다). 정답은 ②번이다. ① 은 공통 칼럼이 없으면 결과가 0 이라고 본 것, ③ 은 공통 칼럼이 없으면 오류라고 본 것, ④ 는 공통 칼럼에 테이블 이름을 붙여도 된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "X"
        ],
        "rows": [
          [
            "1",
            "a"
          ],
          [
            "2",
            "b"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "Y",
          "Z"
        ],
        "rows": [
          [
            "p",
            "1"
          ],
          [
            "q",
            "2"
          ],
          [
            "r",
            "3"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "C",
        "headers": [
          "ID",
          "W"
        ],
        "rows": [
          [
            "1",
            "가"
          ],
          [
            "2",
            "나"
          ],
          [
            "9",
            "다"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM A NATURAL JOIN B;\n-- ㉡\nSELECT * FROM A NATURAL JOIN C;\n-- ㉢\nSELECT A.ID FROM A NATURAL JOIN C;"
      }
    ]
  },
  {
    "id": 10437,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 38,
    "title": "아래 부서·사원·과제 테이블에서 SQL ㉠, ㉡ 을 차례로 실행했을 때 부서 테이블의 행 수, 사원 1 의 부서코드, 부서코드가 NULL 인 과제 수로 옳은 것은? (실패한 문장은 그 문장만 취소된다)",
    "options": [
      "1, NULL, 2",
      "3, D1, 0",
      "2, D1, 0",
      "2, D1, 2"
    ],
    "correctIndex": 3,
    "explanation": "ON DELETE SET NULL 은 부모 행을 지울 때 자식의 외래키를 NULL 로 바꾼다. 그런데 사원.부서코드 는 NOT NULL 이다. ㉠ 으로 D1 을 지우면 사원 1 의 부서코드를 NULL 로 바꿔야 하는데 NOT NULL 에 걸려 문장 전체가 실패한다. D1 도 지워지지 않고 사원 1 은 D1 그대로다. ㉡ 으로 D2 를 지우면 D2 를 참조하는 것은 과제 P1, P2 뿐이고, 과제.부서코드 는 NULL 을 허용하므로 둘 다 NULL 로 바뀌며 삭제가 성공한다. 부서는 D1, D3 의 2 행, 사원 1 의 부서코드는 D1, 부서코드가 NULL 인 과제는 2 개다. 정답은 ④번이다. ① 은 ㉠ 도 성공한다고 보았다. ② 는 ㉡ 도 실패한다고 보았다. ③ 은 SET NULL 을 CASCADE 처럼 자식 행을 지우는 것으로 보았다. PostgreSQL 16 에서 같은 구조로 실행하면 ㉠ 은 not-null 제약 오류, 결과는 2, D1, 2 다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원·과제 ERD",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    부서 |o..o{ 과제 : \"담당\"\n    부서 {\n        string 부서코드 PK\n    }\n    사원 {\n        int 사번 PK\n        string 부서코드 FK\n    }\n    과제 {\n        string 과제코드 PK\n        string 부서코드 FK\n    }"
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
          ],
          [
            "D3",
            "기획",
            "대전"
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
            "D3"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "과제",
        "headers": [
          "과제코드",
          "부서코드"
        ],
        "rows": [
          [
            "P1",
            "D2"
          ],
          [
            "P2",
            "D2"
          ],
          [
            "P3",
            "D3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "CREATE TABLE 사원 (\n  사번     NUMBER PRIMARY KEY,\n  부서코드 VARCHAR2(5) NOT NULL\n    REFERENCES 부서(부서코드)\n    ON DELETE SET NULL);\nCREATE TABLE 과제 (\n  과제코드 VARCHAR2(5) PRIMARY KEY,\n  부서코드 VARCHAR2(5)\n    REFERENCES 부서(부서코드)\n    ON DELETE SET NULL);\n-- ㉠\nDELETE FROM 부서\nWHERE  부서코드 = 'D1';\n-- ㉡\nDELETE FROM 부서\nWHERE  부서코드 = 'D2';"
      }
    ]
  },
  {
    "id": 10438,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 39,
    "title": "아래 ERD 와 데이터에서 SQL 의 ㉮ 자리에 ㉠, ㉡, ㉢ 을 각각 넣었을 때 결과 행 수를 차례대로 나열한 것은?",
    "options": [
      "11, 7, 5",
      "9, 6, 6",
      "8, 6, 4",
      "9, 6, 4"
    ],
    "correctIndex": 3,
    "explanation": "먼저 일반 조인이라 매출이 없는 B2 는 결과에 들어오지 않는다. 남는 (지역, 매장) 조합은 (서울, S1), (서울, S2), (부산, B1) 의 3개다. ㉠ CUBE 는 두 칼럼의 모든 부분집합을 집계한다. (지역, 매장) 3행 + (지역) 2행 + (매장) 3행 + 전체 1행 = 9행이다. ㉡ ROLLUP 은 앞 칼럼부터 하나씩 줄여 가므로 (지역, 매장) 3행 + (지역) 2행 + 전체 1행 = 6행이다. ㉢ 은 적은 묶음만 집계해 3행 + 1행 = 4행이다. 정답은 ④번이다. ERD 에서 매장은 지역을 하나만 가지므로, CUBE 가 더 만드는 (매장) 소계 3행은 상세 행과 합계가 똑같다. 지역 → 매장처럼 계층이 있는 칼럼에는 ROLLUP 이면 충분하다. ① 은 매출이 없는 B2 까지 센 것이고, ② 는 ㉢ 의 () 를 묶음 2개로 본 것, ③ 은 CUBE 에서 전체 합계 행을 빠뜨린 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "매장·매출 ERD",
        "mermaid": "erDiagram\n    매장 ||..o{ 매출 : \"발생\"\n    매장 {\n        string 매장코드 PK\n        string 지역\n    }\n    매출 {\n        int 매출번호 PK\n        string 매장코드 FK\n        int 금액\n    }"
      },
      {
        "type": "table",
        "caption": "매장",
        "headers": [
          "매장코드",
          "지역"
        ],
        "rows": [
          [
            "S1",
            "서울"
          ],
          [
            "S2",
            "서울"
          ],
          [
            "B1",
            "부산"
          ],
          [
            "B2",
            "부산"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "매출",
        "headers": [
          "매장코드",
          "금액"
        ],
        "rows": [
          [
            "S1",
            "100"
          ],
          [
            "S1",
            "50"
          ],
          [
            "S2",
            "70"
          ],
          [
            "B1",
            "40"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT M.지역, M.매장코드,\n       SUM(R.금액)\nFROM 매장 M JOIN 매출 R\n  ON R.매장코드 = M.매장코드\nGROUP BY ㉮;"
      },
      {
        "type": "text",
        "content": "㉠ CUBE(M.지역, M.매장코드)\n㉡ ROLLUP(M.지역, M.매장코드)\n㉢ GROUPING SETS((M.지역, M.매장코드), ())"
      }
    ]
  },
  {
    "id": 10439,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 40,
    "title": "아래 T 테이블에 SQL ㉠, ㉡ 을 실행했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "3, 5",
      "1, 5",
      "1, 4",
      "0, 4"
    ],
    "correctIndex": 2,
    "explanation": "NULL 과 비교하면 TRUE 도 FALSE 도 아닌 UNKNOWN 이 되고, NOT UNKNOWN 도 UNKNOWN 이라 WHERE 를 통과하지 못한다. ㉠ 은 괄호 안 OR 가 FALSE 인 행만 남는다. ID 1·2 는 C1 <= 2 가 TRUE, ID 5 는 C2 > 4 가 TRUE 라 빠진다. ID 3 은 FALSE OR UNKNOWN, ID 4 는 UNKNOWN OR FALSE 로 UNKNOWN 이라 빠진다. 둘 다 FALSE 인 ID 6 만 남아 1행이다. ㉡ 은 괄호 안 AND 가 FALSE 인 행이 남는다. FALSE 가 하나라도 있으면 AND 는 FALSE 다. ID 3·4·5·6 은 한쪽이 FALSE 라 남는다. ID 2 는 TRUE AND TRUE 라 빠지고, ID 1 은 TRUE AND UNKNOWN 이 UNKNOWN 이라 빠진다. 4행이다. 정답은 ③번이다. ① 은 UNKNOWN 을 FALSE 로 보고 나서 NOT 을 적용해 NULL 이 있는 행을 남겼다. ② 는 ㉡ 에서만 그렇게 계산했다. ④ 는 ㉠ 에서 ID 6 까지 빠진다고 보았다. PostgreSQL 16 에서 실행하면 ㉠ 은 ID 6, ㉡ 은 ID 3·4·5·6 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "ID",
          "C1",
          "C2"
        ],
        "rows": [
          [
            "1",
            "1",
            "NULL"
          ],
          [
            "2",
            "2",
            "5"
          ],
          [
            "3",
            "3",
            "NULL"
          ],
          [
            "4",
            "NULL",
            "1"
          ],
          [
            "5",
            "4",
            "9"
          ],
          [
            "6",
            "5",
            "2"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT ID FROM T\nWHERE  NOT (C1 <= 2 OR C2 > 4);\n-- ㉡\nSELECT ID FROM T\nWHERE  NOT (C1 <= 2 AND C2 > 4);"
      }
    ]
  },
  {
    "id": 10440,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 41,
    "title": "아래 세 테이블에 대한 ㉠~㉣ 의 결과를 차례로 나열한 것은?",
    "options": [
      "5, 5, 6, 5",
      "2, 5, 5, 5",
      "2, 5, 6, 2",
      "2, 5, 6, 5"
    ],
    "correctIndex": 3,
    "explanation": "먼저 T1 LEFT JOIN T2 는 (1, 1), (2, 2), (2, 2), (3, NULL), (4, NULL) 5행이다. ㉠ 은 여기에 T2.ID 로 T3 를 내부 조인한다. T2.ID 가 2 인 두 행만 T3 와 맞고 NULL 인 행은 빠지므로 2행이다. 뒤에 붙은 내부 조인이 앞의 외부 조인 결과를 다시 걸러 내는 것이다. ㉡ 은 외부 조인이라 5행이 그대로 남는다. ㉢ 은 T1.ID 로 T3 를 붙이므로 T1 의 3 이 T3 의 3 두 행과 맞아 1행이 늘어나 6행이다. ㉣ 은 괄호 안 T2 JOIN T3 를 먼저 계산해 (2, 2) 두 행과 (5, 5) 를 만든다. 이것을 T1 에 LEFT JOIN 하면 1·3·4 는 NULL 로 남고 2 는 두 행이 되어 5행이다. 정답은 ④번이다. ① 은 내부 조인이 뒤에 와도 외부 조인 결과가 유지된다고 본 값이다. ② 는 ㉢ 에서 T3 의 3 이 두 행이라는 점을 놓쳤다. ③ 은 ㉣ 의 괄호를 무시하고 ㉠ 과 같게 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "ID",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "1",
            "가",
            "1"
          ],
          [
            "2",
            "나",
            "2"
          ],
          [
            "3",
            "다",
            "3"
          ],
          [
            "4",
            "라",
            "4"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "ID",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "1",
            "가",
            "1"
          ],
          [
            "2",
            "나",
            "2"
          ],
          [
            "2",
            "다",
            "3"
          ],
          [
            "5",
            "라",
            "4"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T3",
        "headers": [
          "ID",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "2",
            "가",
            "1"
          ],
          [
            "3",
            "나",
            "2"
          ],
          [
            "3",
            "다",
            "3"
          ],
          [
            "5",
            "라",
            "4"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*)\nFROM   T1 LEFT JOIN T2 ON T1.ID = T2.ID\n       JOIN T3 ON T2.ID = T3.ID;\n-- ㉡\nSELECT COUNT(*)\nFROM   T1 LEFT JOIN T2 ON T1.ID = T2.ID\n       LEFT JOIN T3 ON T2.ID = T3.ID;\n-- ㉢\nSELECT COUNT(*)\nFROM   T1 LEFT JOIN T2 ON T1.ID = T2.ID\n       LEFT JOIN T3 ON T1.ID = T3.ID;\n-- ㉣\nSELECT COUNT(*)\nFROM   T1 LEFT JOIN\n       (T2 JOIN T3 ON T2.ID = T3.ID)\n       ON T1.ID = T2.ID;"
      }
    ]
  },
  {
    "id": 10441,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 42,
    "title": "아래 ERD 와 데이터에 대한 SQL 의 결과로 옳은 것은? (제품명 오름차순)",
    "options": [
      "노트 1, 볼펜 1, 지우개 0",
      "노트 1, 볼펜 2, 지우개 0",
      "노트 1, 볼펜 1 (지우개 행 없음)",
      "노트 1, 볼펜 2, 지우개 1"
    ],
    "correctIndex": 0,
    "explanation": "제품과 생산라인은 교차 엔터티 생산제품을 거쳐 연결되므로 제품, 생산제품, 생산라인 순으로 조인한다. 첫 번째 LEFT OUTER JOIN 으로 볼펜은 (L1)·(L2) 두 행, 노트는 (L1) 한 행이 되고, 생산 기록이 없는 지우개도 생산제품 쪽이 NULL 인 한 행으로 남는다. 두 번째 LEFT OUTER JOIN 은 ON 절에 L.라인명 = '1라인' 이 함께 있어 L1 인 행에만 생산라인이 붙고, 볼펜의 L2 행과 지우개 행은 생산라인 쪽이 NULL 로 남는다. COUNT(L.라인번호) 는 NULL 을 세지 않으므로 노트 1, 볼펜 1, 지우개 0 이다(①). ② 는 라인명 조건을 빼고 센 값, ③ 은 라인명 조건을 WHERE 절에 써서 NULL 행이 지워진 결과, ④ 는 COUNT(*) 로 NULL 행까지 센 값이다. ※ 복원 자료에서 이 번호는 26번과 같은 문제(교차 엔터티를 건너뛴 조인)가 중복되어 있다는 제보가 있어, 같은 ERD 로 교차 엔터티를 거친 외부 조인 결과를 묻는 문항으로 바꿨다(PostgreSQL 실행 확인).",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "제품·생산제품·생산라인 ERD",
        "mermaid": "erDiagram\n    제품 ||--o{ 생산제품 : \"생산\"\n    생산라인 ||--o{ 생산제품 : \"운영\"\n    제품 {\n        string 제품번호 PK\n        string 제품명\n    }\n    생산제품 {\n        string 제품번호 PK,FK\n        string 라인번호 PK,FK\n        date 생산일자\n    }\n    생산라인 {\n        string 라인번호 PK\n        string 라인명\n    }"
      },
      {
        "type": "table",
        "caption": "제품",
        "headers": [
          "제품번호",
          "제품명"
        ],
        "rows": [
          [
            "P1",
            "볼펜"
          ],
          [
            "P2",
            "노트"
          ],
          [
            "P3",
            "지우개"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "생산라인",
        "headers": [
          "라인번호",
          "라인명"
        ],
        "rows": [
          [
            "L1",
            "1라인"
          ],
          [
            "L2",
            "2라인"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "생산제품",
        "headers": [
          "제품번호",
          "라인번호",
          "생산일자"
        ],
        "rows": [
          [
            "P1",
            "L1",
            "2024-01-02"
          ],
          [
            "P1",
            "L2",
            "2024-01-03"
          ],
          [
            "P2",
            "L1",
            "2024-01-02"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT P.제품명,\n       COUNT(L.라인번호) AS 라인수\nFROM   제품 P\n       LEFT OUTER JOIN 생산제품 S\n         ON P.제품번호 = S.제품번호\n       LEFT OUTER JOIN 생산라인 L\n         ON S.라인번호 = L.라인번호\n        AND L.라인명 = '1라인'\nGROUP BY P.제품명\nORDER BY P.제품명;"
      }
    ]
  },
  {
    "id": 10442,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 43,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "N, NULL, Z, 1",
      "Y, NULL, Z, NULL",
      "Y, 5, A, NULL",
      "N, 5, Z, NULL"
    ],
    "correctIndex": 1,
    "explanation": "NVL2(식, 값1, 값2) 는 식이 NULL 이 아니면 값1, NULL 이면 값2 를 돌려준다. 0 은 NULL 이 아니므로 A 는 'Y' 다. NULLIF(x, y) 는 두 값이 같으면 NULL 을 돌려주는데, 5 와 5.0 은 숫자로 같은 값이라 B 는 NULL 이다. COALESCE 는 처음으로 NULL 이 아닌 값을 돌려준다. 두 번째 인자 NULLIF('A', 'A') 도 NULL 이라 C 는 'Z' 다. D 는 식이 NULL 이라 값2 인 NULL 이 된다. 정답은 ②번이다. ① 은 0 을 NULL 처럼 본 것, ③ 은 NULLIF 가 같은 값을 그대로 돌려준다고 본 것, ④ 는 두 가지를 모두 거꾸로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT NVL2(0, 'Y', 'N')       AS A,\n       NULLIF(5, 5.0)          AS B,\n       COALESCE(NULL,\n                NULLIF('A', 'A'),\n                'Z')           AS C,\n       NVL2(NULL, 1, NULL)     AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10443,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 44,
    "title": "아래 T 테이블에 대한 SQL 의 결과로 옳은 것은? (㉠, ㉡, ㉢, ㉣ 순서)",
    "options": [
      "35, 35, 17.5, 30",
      "40, 40, 30, 30",
      "35, 40, 35, 30",
      "35, 40, 17.5, 30"
    ],
    "correctIndex": 3,
    "explanation": "A + B 는 둘 중 하나라도 NULL 이면 NULL 이라 행마다 30, NULL, NULL, 40 이 된다. ㉠ AVG(A + B) 는 NULL 이 아닌 30, 40 의 평균이라 35 다. ㉡ 은 열마다 따로 평균을 낸다. AVG(A) 는 (10 + 20 + 30) / 3 = 20, AVG(B) 는 (20 + 30 + 10) / 3 = 20 이라 합이 40 이다. ㉢ SUM(A + B) 는 70 인데 COUNT(*) 는 NULL 행까지 4 라 17.5 다. ㉣ 은 SUM(A) 60 과 SUM(B) 60 을 더한 120 을 4 로 나눠 30 이다. 정답은 ④번이다. ① 은 ㉡ 도 행 단위 합의 평균과 같다고 본 것이고, ② 는 A + B 에서 NULL 을 0 처럼 더한 것, ③ 은 ㉢ 의 COUNT(*) 를 NULL 아닌 행 수(2)로 본 것이다.",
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
            "20"
          ],
          [
            "NULL",
            "30"
          ],
          [
            "20",
            "NULL"
          ],
          [
            "30",
            "10"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT AVG(A + B)               AS ㉠,\n       AVG(A) + AVG(B)          AS ㉡,\n       SUM(A + B) / COUNT(*)    AS ㉢,\n       (SUM(A) + SUM(B))\n         / COUNT(*)             AS ㉣\nFROM T;"
      }
    ]
  },
  {
    "id": 10444,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 45,
    "title": "아래 사원 테이블에 대한 ㉠, ㉡, ㉢ 의 결과(행 수 또는 값)로 옳은 것은?",
    "options": [
      "4, 2, 3",
      "4, 3, 3",
      "6, 2, 3",
      "4, 2, 2"
    ],
    "correctIndex": 0,
    "explanation": "DISTINCT 는 SELECT 목록 전체가 같은 행을 하나로 합친다. ㉠ 은 (A, 사원), (A, 대리), (B, 사원), (NULL, 사원) 의 4행이다. DISTINCT 는 NULL 도 하나의 값으로 모아 ㉢ 은 A, B, NULL 의 3행이다. 반면 COUNT 같은 집계 함수는 NULL 을 세지 않아 ㉡ 은 A, B 의 2 다. 정답은 ①번이다. ② 는 COUNT(DISTINCT) 가 NULL 도 센다고 본 것, ③ 은 DISTINCT 가 칼럼 하나에만 적용된다고 본 것, ④ 는 DISTINCT 가 NULL 을 버린다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "부서",
          "직급"
        ],
        "rows": [
          [
            "A",
            "사원"
          ],
          [
            "A",
            "사원"
          ],
          [
            "A",
            "대리"
          ],
          [
            "B",
            "사원"
          ],
          [
            "NULL",
            "사원"
          ],
          [
            "NULL",
            "사원"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠ 결과 행 수\nSELECT DISTINCT 부서, 직급 FROM 사원;\n-- ㉡ 결과 값\nSELECT COUNT(DISTINCT 부서) FROM 사원;\n-- ㉢ 결과 행 수\nSELECT DISTINCT 부서 FROM 사원;"
      }
    ]
  },
  {
    "id": 10445,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 46,
    "title": "아래 TGT, SRC 테이블에 MERGE 를 실행한 뒤 TGT 의 내용(ID 순)으로 옳은 것은? (Oracle 기준, 'ID.V' 형식)",
    "options": [
      "1.b 2.a 4.c",
      "1.b 2.a 3.a 4.c 5.NULL",
      "1.b 2.a 3.NULL 4.c",
      "1.b 2.a 3.a 4.c"
    ],
    "correctIndex": 3,
    "explanation": "ID 1, 2 가 일치한다. UPDATE 의 WHERE T.V <> S.V 에 따라 값이 다른 1 만 b 로 바뀌고, 2 는 값이 같아 갱신 대상에서 빠진다(값은 a 그대로). SRC 에만 있는 4, 5 중 INSERT 의 WHERE S.V IS NOT NULL 을 만족하는 4 만 들어간다. TGT 에만 있는 3 은 MERGE 대상이 아니라 그대로 남는다. 1.b 2.a 3.a 4.c 다. 정답은 ④번이다. ① 은 SRC 에 없는 3 이 지워진다고 보았다. ② 는 INSERT 의 WHERE 를 무시했다. ③ 은 SRC 에 없는 행이 NULL 로 바뀐다고 보았다. PostgreSQL 16 에서 WHEN MATCHED AND … / WHEN NOT MATCHED AND … 로 실행한 결과도 1.b 2.a 3.a 4.c 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TGT",
        "headers": [
          "ID",
          "V"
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
          "V"
        ],
        "rows": [
          [
            "1",
            "b"
          ],
          [
            "2",
            "a"
          ],
          [
            "4",
            "c"
          ],
          [
            "5",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "MERGE INTO TGT T USING SRC S\n  ON (T.ID = S.ID)\nWHEN MATCHED THEN\n  UPDATE SET T.V = S.V\n  WHERE  T.V <> S.V\nWHEN NOT MATCHED THEN\n  INSERT (ID, V) VALUES (S.ID, S.V)\n  WHERE  S.V IS NOT NULL;"
      }
    ]
  },
  {
    "id": 10446,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 47,
    "title": "아래 SQL 의 결과(A, B, C)로 옳은 것은? (Oracle 기준)",
    "options": [
      "20261231243000, 2026-12-31 24:15, 20260228",
      "20270101003000, 2027-01-01 00:15, 20260228",
      "20270101003000, 2027-01-01 00:15, 20260303",
      "20270101003000, 2027-01-01 01:15, 20260228"
    ],
    "correctIndex": 1,
    "explanation": "DATE 에 숫자를 더하면 일 단위로 더해진다. 1/24 은 1시간이라 2026-12-31 23:30 이 2027-01-01 00:30 이 되고, 형식에 맞추면 A 는 '20270101003000' 이다. 45/1440 은 45분이라 B 는 2027-01-01 00:15 다. ADD_MONTHS 는 1월 31일처럼 달의 마지막 날에 한 달을 더하면 다음 달의 마지막 날을 돌려주므로, 윤년이 아닌 2026년 2월의 말일인 '20260228' 이 된다. 정답은 ②번이다. ① 은 시각이 24시를 넘으면 날짜가 바뀐다는 것을 놓친 것, ③ 은 2월 31일을 3월로 넘긴 것, ④ 는 45/1440 을 1시간 15분으로 계산한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT TO_CHAR(D + 1/24,\n         'YYYYMMDDHH24MISS') AS A,\n       TO_CHAR(D + 45/1440,\n         'YYYY-MM-DD HH24:MI') AS B,\n       TO_CHAR(ADD_MONTHS(D2, 1),\n         'YYYYMMDD') AS C\nFROM  (SELECT\n         TO_DATE('20261231 2330',\n                 'YYYYMMDD HH24MI')\n           AS D,\n         TO_DATE('20260131',\n                 'YYYYMMDD')\n           AS D2\n       FROM DUAL);"
      }
    ]
  },
  {
    "id": 10447,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 48,
    "title": "아래 EMP 테이블에 대한 계층형 SQL 에서 PRIOR 키워드가 들어갈 위치로 옳은 것은?",
    "options": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄹ"
    ],
    "correctIndex": 3,
    "explanation": "`mgr = PRIOR empno` 는 이전(부모) 행의 empno 가 현재 행의 mgr 와 같다는 뜻으로 부모→자식 순방향 전개이다. START WITH mgr IS NULL 로 루트(100)에서 시작하므로 PRIOR 는 ㄹ(empno 앞)에 와야 한다. ③ ㄷ(mgr 앞)에 오면 역방향이라 루트 한 행만 조회된다. ① ㄱ·② ㄴ 은 FROM·START WITH 위치라 PRIOR 가 올 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블 (사원-매니저 계층)",
        "headers": [
          "empno",
          "mgr"
        ],
        "rows": [
          [
            "100",
            "(NULL)"
          ],
          [
            "200",
            "100"
          ],
          [
            "300",
            "100"
          ],
          [
            "400",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT empno, mgr\nFROM   EMP  -- (ㄱ)\nSTART WITH mgr IS NULL  -- (ㄴ)\nCONNECT BY ( ㄷ ) mgr = ( ㄹ ) empno;"
      }
    ]
  },
  {
    "id": 10448,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 49,
    "title": "아래 ERD 와 데이터에서 ㉠ → ㉢ 을 차례로 실행했을 때 (사원 행 수, 근태 행 수, 부서번호가 NULL 인 사원 수) 로 옳은 것은? (문장마다 자동 커밋, 오류가 난 문장은 반영되지 않음)",
    "options": [
      "(1, 1, 1)",
      "(2, 2, 0)",
      "(2, 2, 1)",
      "(1, 1, 0)"
    ],
    "correctIndex": 2,
    "explanation": "㉠ 은 E1 을 지우고, 근태의 외래키가 ON DELETE CASCADE 라 E1 의 근태 1·2 도 함께 지워진다. ㉡ 은 D1 을 지우는데 사원의 외래키는 ON DELETE SET NULL 이라 E2 는 남고 부서번호만 NULL 이 된다. ㉢ 은 E3 를 지우려 하지만 평가의 외래키에는 옵션이 없어(NO ACTION) E3 를 참조하는 평가 1 이 있으므로 오류가 난다. 문장 전체가 취소되어 E3 와 근태 4 도 그대로다. 남은 사원은 E2·E3 두 행, 근태는 3·4 두 행, 부서번호가 NULL 인 사원은 E2 하나라 (2, 2, 1), 정답은 ③번이다. ① 은 ㉢ 이 성공해 E3 와 근태 4 가 지워진다고 본 값이다. ② 는 사원이 D1 을 참조하고 있으니 ㉡ 이 거부된다고 생각하면 나오는 값이다. ④ 는 SET NULL 을 CASCADE 처럼 보고 ㉡ 에서 E2 와 근태 3 까지 지워진다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원·근태·평가 ERD",
        "mermaid": "erDiagram\n    부서 |o..o{ 사원 : \"소속\"\n    사원 ||..o{ 근태 : \"기록\"\n    사원 ||..o{ 평가 : \"대상\"\n    부서 {\n        string 부서번호 PK\n    }\n    사원 {\n        string 사원번호 PK\n        string 부서번호 FK \"ON DELETE SET NULL\"\n    }\n    근태 {\n        number 근태번호 PK\n        string 사원번호 FK \"ON DELETE CASCADE\"\n    }\n    평가 {\n        number 평가번호 PK\n        string 사원번호 FK \"옵션 없음\"\n    }"
      },
      {
        "type": "table",
        "caption": "부서",
        "headers": [
          "부서번호",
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
          "사원번호",
          "부서번호"
        ],
        "rows": [
          [
            "E1",
            "D1"
          ],
          [
            "E2",
            "D1"
          ],
          [
            "E3",
            "D2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "근태",
        "headers": [
          "근태번호",
          "사원번호"
        ],
        "rows": [
          [
            "1",
            "E1"
          ],
          [
            "2",
            "E1"
          ],
          [
            "3",
            "E2"
          ],
          [
            "4",
            "E3"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "평가",
        "headers": [
          "평가번호",
          "사원번호"
        ],
        "rows": [
          [
            "1",
            "E3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nDELETE FROM 사원 WHERE 사원번호 = 'E1';\n-- ㉡\nDELETE FROM 부서 WHERE 부서번호 = 'D1';\n-- ㉢\nDELETE FROM 사원 WHERE 사원번호 = 'E3';"
      }
    ]
  },
  {
    "id": 10449,
    "examSetId": "round-52",
    "examLabel": "제52회 (2024년 3월)",
    "round": 52,
    "subject": "2과목",
    "number": 50,
    "title": "아래 CREATE TABLE ㉠~㉣ 중 오류가 발생하는 것만 모두 고른 것은? (Oracle 기준, ㉣ 은 ㉢ 다음에 실행)",
    "options": [
      "㉠",
      "㉠, ㉣",
      "㉡",
      "㉠, ㉡"
    ],
    "correctIndex": 0,
    "explanation": "기본키는 테이블마다 하나만 둘 수 있어 칼럼 두 개에 각각 PRIMARY KEY 를 단 ㉠ 은 오류다. 여러 칼럼으로 기본키를 만들려면 ㉡ 처럼 PRIMARY KEY (A, B) 로 한 번에 지정한다. UNIQUE 는 한 테이블에 여러 개 둘 수 있어 ㉢ 은 된다. 외래키는 부모의 기본키뿐 아니라 UNIQUE 칼럼도 참조할 수 있어 ㉣ 도 된다. 정답은 ①번이다. ② 는 외래키가 기본키만 참조할 수 있다고 본 것, ③ 과 ④ 는 복합 기본키를 두 개의 기본키로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nCREATE TABLE T1 (\n  A NUMBER PRIMARY KEY,\n  B NUMBER PRIMARY KEY);\n-- ㉡\nCREATE TABLE T2 (\n  A NUMBER, B NUMBER,\n  PRIMARY KEY (A, B));\n-- ㉢\nCREATE TABLE T3 (\n  A NUMBER UNIQUE,\n  B NUMBER UNIQUE);\n-- ㉣\nCREATE TABLE T4 (\n  X NUMBER REFERENCES T3(B));"
      }
    ]
  }
];
