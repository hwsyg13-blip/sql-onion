// Auto-generated from PDF + blog + scripts/authored/round-47.json
// 제47회 — 2022년 11월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_47: QuizQuestion[] = [
  {
    "id": 10650,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 1,
    "title": "아래 CRUD 매트릭스(데이터와 프로세스의 상관 관점)를 검토한 결과로 가장 적절한 것은?",
    "options": [
      "모든 엔터티가 한 번 이상 쓰였으므로 빠진 프로세스는 없다.",
      "배송을 만드는(C) 프로세스가 없으므로 빠진 프로세스나 잘못 적은 칸이 있는지 확인한다.",
      "CRUD 매트릭스는 데이터 관점만 보므로 프로세스가 빠졌는지는 알 수 없다.",
      "고객에 R 이 여러 번 나오므로 고객 엔터티를 나눠야 한다."
    ],
    "correctIndex": 1,
    "explanation": "CRUD 매트릭스는 프로세스가 엔터티를 만들고(C)·읽고(R)·고치고(U)·지우는(D)지 표로 그려 데이터와 프로세스의 상관 관점을 검증한다. 엔터티마다 C 가 적어도 하나 있어야 데이터가 생긴다. 배송은 R 만 있고 C 가 없어 배송을 등록하는 프로세스가 빠졌거나 표를 잘못 적은 것이다. 정답은 ②번이다. ① 쓰였는지가 아니라 C 가 있는지를 봐야 한다. ③ 프로세스와 데이터를 함께 보는 도구다. ④ R 이 여러 번인 것은 여러 프로세스가 읽는다는 뜻일 뿐 엔터티를 나눌 이유가 아니다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "CRUD 매트릭스",
        "headers": [
          "프로세스",
          "고객",
          "주문",
          "배송"
        ],
        "rows": [
          [
            "회원가입",
            "C",
            "",
            ""
          ],
          [
            "주문하기",
            "R",
            "C",
            ""
          ],
          [
            "배송조회",
            "R",
            "R",
            "R"
          ],
          [
            "주문취소",
            "",
            "D",
            "R"
          ]
        ]
      }
    ]
  },
  {
    "id": 10651,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 2,
    "title": "아래 고객·서비스이용·서비스 테이블(서비스이용의 기본키: 고객번호 + 서비스번호 + 이용일자)에 대한 해석 중 옳지 않은 것은?",
    "options": [
      "고객과 서비스는 M:N 관계이다.",
      "서비스이용 엔터티가 중간 엔터티로 존재한다.",
      "서비스이용은 재사용할 수 없도록 제약되어 있다.",
      "같은 서비스의 재이용 이력이 별도 행으로 구분된다."
    ],
    "correctIndex": 2,
    "explanation": "서비스이용 엔터티의 PK가 (고객번호, 서비스번호, 이용일자) 세 컬럼으로 구성되어 있다는 점이 핵심이다. 이용일자가 PK에 들어가 있으면 같은 고객이 같은 서비스를 다른 날 다시 이용해도 행이 새로 생길 수 있다. 즉 재이용이 자유롭게 가능하다는 의미이므로 \"재사용할 수 없도록 제약되어 있다\"는 ③번이 옳지 않은 설명이 되어 정답이다. ① 고객 한 명이 여러 서비스를, 서비스 하나를 여러 고객이 이용하므로 M:N 이 맞고, ② 이 M:N 을 풀어 주는 중간(교차) 엔터티가 서비스이용이며, ④ 이용일자가 PK 에 있어 같은 서비스를 다시 이용하면 별도 행으로 남는다. 표에서도 C1 이 S1 을 2025-03-01 과 2025-04-02 에 두 번 이용해 두 행으로 남아 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "고객",
        "headers": [
          "고객번호",
          "고객명",
          "등급"
        ],
        "rows": [
          [
            "C1",
            "김",
            "골드"
          ],
          [
            "C2",
            "이",
            "일반"
          ],
          [
            "C3",
            "박",
            "일반"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "서비스이용",
        "headers": [
          "고객번호",
          "서비스번호",
          "이용일자"
        ],
        "rows": [
          [
            "C1",
            "S1",
            "2025-03-01"
          ],
          [
            "C1",
            "S2",
            "2025-03-05"
          ],
          [
            "C1",
            "S1",
            "2025-04-02"
          ],
          [
            "C2",
            "S1",
            "2025-03-10"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "서비스",
        "headers": [
          "서비스번호",
          "서비스명",
          "요금"
        ],
        "rows": [
          [
            "S1",
            "세차",
            "10000"
          ],
          [
            "S2",
            "정비",
            "50000"
          ]
        ]
      }
    ]
  },
  {
    "id": 10652,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 3,
    "title": "아래 [주문] 엔터티의 속성 ㉠~㉤ 중 파생 속성만 모두 고른 것은?",
    "options": [
      "㉣",
      "㉠, ㉣",
      "㉢, ㉣, ㉤",
      "㉣, ㉤"
    ],
    "correctIndex": 3,
    "explanation": "속성은 만들어진 방식에 따라 기본 속성(업무에서 원래 쓰던 값), 설계 속성(설계하면서 새로 만든 값), 파생 속성(다른 속성에서 계산해 얻는 값)으로 나눈다. ㉣ 주문금액과 ㉤ 상품종류수는 주문상세를 더하거나 세면 언제든 다시 구할 수 있으므로 파생 속성이다. ㉠ 시스템이 붙인 일련번호와 ㉢ 업무상 만든 코드는 설계 속성이고, ㉡ 주문일자는 기본 속성이다. 정답은 ④번이다. ① 은 개수를 세어 얻는 값도 계산 결과라는 점을 놓친 것이고, ② 와 ③ 은 시스템·업무가 새로 만든 설계 속성을 파생 속성으로 본 것이다. 파생 속성은 원본(주문상세)이 바뀔 때마다 함께 고쳐야 하므로 꼭 필요할 때만 둔다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 주문번호: 시스템이 붙이는 일련번호\n㉡ 주문일자: 고객이 주문한 날\n㉢ 주문상태코드: 01 접수, 02 배송중처럼 업무상 정한 코드\n㉣ 주문금액: 주문상세 금액을 모두 더한 값\n㉤ 상품종류수: 주문상세 건수"
      }
    ]
  },
  {
    "id": 10653,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 4,
    "title": "아래 사원 테이블(기본키: 사번)에서 설명한 이상 현상을 없애려면 적용해야 할 정규화로 옳은 것은?",
    "options": [
      "제1정규화",
      "제2정규화",
      "제3정규화",
      "BCNF"
    ],
    "correctIndex": 2,
    "explanation": "세 문장은 차례로 갱신 이상, 삽입 이상, 삭제 이상이다. 원인은 사번 → 부서코드 → 부서명 처럼 키가 아닌 부서코드를 거쳐 부서명이 정해지는 이행 함수 종속이다. 이행 종속을 없애 부서(부서코드, 부서명)를 떼어 내는 것은 제3정규화다. 정답은 ③번이다. 칸마다 값이 하나라 제1정규형은 이미 만족하고, 기본키가 사번 하나라 부분 종속이 없어 제2정규형도 만족한다. BCNF 는 제3정규형을 만족한 뒤에 따지는 단계다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "이름",
          "부서코드",
          "부서명"
        ],
        "rows": [
          [
            "101",
            "김",
            "D1",
            "영업"
          ],
          [
            "102",
            "이",
            "D1",
            "영업"
          ],
          [
            "103",
            "박",
            "D2",
            "인사"
          ]
        ]
      },
      {
        "type": "text",
        "content": "· 영업부 이름을 바꾸려면 D1 인 사원 행을 모두 고쳐야 한다.\n· 사원이 아직 없는 새 부서는 부서명을 저장할 곳이 없다.\n· 103 이 퇴사해 행을 지우면 D2 가 인사부라는 정보도 사라진다."
      }
    ]
  },
  {
    "id": 10654,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 5,
    "title": "아래 회원 테이블에서 주식별자의 조건(유일성·최소성·NOT NULL·불변성)을 모두 만족하는 것은?",
    "options": [
      "회원번호",
      "이메일",
      "회원번호 + 이메일",
      "전화"
    ],
    "correctIndex": 0,
    "explanation": "회원번호는 값이 모두 다르고(유일성), 비어 있는 값이 없으며(NOT NULL), 한 칼럼이라 더 줄일 것이 없고(최소성), 회원이 바꿀 수 있는 값도 아니다(불변성). 정답은 ①번이다. ② 이메일은 M2 가 NULL 이고 회원이 바꿀 수 있어 NOT NULL 과 불변성을 어긴다. ③ 은 회원번호만으로 이미 구별되는데 이메일을 덧붙여 최소성을 어긴다. ④ 전화는 M2 와 M3 이 2222 로 같아 유일성을 어긴다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "회원번호",
          "이메일",
          "전화",
          "이름"
        ],
        "rows": [
          [
            "M1",
            "kim@a.kr",
            "1111",
            "김"
          ],
          [
            "M2",
            "NULL",
            "2222",
            "이"
          ],
          [
            "M3",
            "park@b.kr",
            "2222",
            "박"
          ],
          [
            "M4",
            "choi@c.kr",
            "4444",
            "최"
          ]
        ]
      },
      {
        "type": "text",
        "content": "이메일·전화는 회원이 마이페이지에서 언제든 바꿀 수 있다."
      }
    ]
  },
  {
    "id": 10655,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 6,
    "title": "아래 회원 슈퍼타입·서브타입을 테이블로 바꿀 때, Single Table(All in One), One To One, Plus(Super+Sub) 방식으로 만들어지는 테이블 수로 옳은 것은? (순서대로)",
    "options": [
      "1, 3, 4",
      "1, 4, 3",
      "3, 4, 1",
      "1, 4, 4"
    ],
    "correctIndex": 1,
    "explanation": "Single Table 은 슈퍼타입과 모든 서브타입의 속성을 한 테이블에 모아 1개다. One To One 은 슈퍼타입과 서브타입을 각각 테이블로 두어 회원 1개 + 서브타입 3개 = 4개다. Plus 는 서브타입마다 슈퍼타입 속성(이름·가입일)을 함께 넣은 테이블을 만들어 서브타입 수와 같은 3개다. 정답은 ②번이다. ① 은 One To One 과 Plus 를 바꿔 본 것, ③ 은 Single Table 을 서브타입별로 나눈다고 본 것, ④ 는 Plus 에도 슈퍼타입 테이블이 따로 남는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "회원 슈퍼타입·서브타입",
        "mermaid": "erDiagram\n    회원 ||--o| 개인회원 : \"개인\"\n    회원 ||--o| 기업회원 : \"기업\"\n    회원 ||--o| 외국인회원 : \"외국인\"\n    회원 {\n        string 회원번호 PK\n        string 이름\n        date 가입일\n    }\n    개인회원 {\n        string 회원번호 PK\n        date 생년월일\n    }\n    기업회원 {\n        string 회원번호 PK\n        string 사업자번호\n    }\n    외국인회원 {\n        string 회원번호 PK\n        string 여권번호\n    }"
      }
    ]
  },
  {
    "id": 10656,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 7,
    "title": "회원 테이블은 칼럼이 60개이고, 그중 로그인용 칼럼은 회원ID·비밀번호·최근로그인일시 3개다. 칼럼 사용 현황이 아래와 같을 때 가장 알맞은 설계는?",
    "options": [
      "칼럼 구성은 그대로 두고 회원ID 인덱스만 만든다.",
      "로그인에 쓰는 칼럼을 회원로그인 테이블로 떼어 회원과 1:1 로 둔다.",
      "가입 연도별로 행을 나누는 수평 분할을 한다.",
      "회원과 로그인이력 테이블을 하나로 합친다."
    ],
    "correctIndex": 1,
    "explanation": "자주 읽는 칼럼 3개와 드물게 읽는 칼럼 57개가 한 테이블에 있으면, 로그인할 때마다 넓은 행을 읽어 I/O 가 낭비된다. 로그인 칼럼만 회원로그인 테이블로 떼어 회원과 1:1 로 두는 수직 분할을 하면 로그인 조회가 작은 행만 읽는다. 정답은 ②번이다. ① 인덱스는 찾는 속도를 높이지만 행이 넓은 문제는 그대로다. ③ 수평 분할은 행을 나누는 것이라 칼럼 접근 빈도 차이를 해결하지 못한다. ④ 로그인이력까지 합치면 테이블이 더 넓어지고 반복 데이터가 생긴다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원 테이블 칼럼 사용 현황",
        "headers": [
          "용도",
          "칼럼 수",
          "초당 조회"
        ],
        "rows": [
          [
            "로그인",
            "3",
            "3,000회"
          ],
          [
            "프로필 화면",
            "57",
            "300회"
          ]
        ]
      }
    ]
  },
  {
    "id": 10657,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 8,
    "title": "주문 목록 화면이 매번 주문과 고객을 조인해 고객명을 보여주는데 응답이 느리다. 성능 모델링 관점에서 가장 적절한 대응은?",
    "options": [
      "처음 설계할 때부터 자주 쓰는 컬럼을 모든 테이블에 중복해 두면 이후 조정이 필요 없다.",
      "조인이 느리므로 주문과 고객을 한 테이블로 합치는 것을 가장 먼저 한다.",
      "정규화 모델에서 조회량을 확인하고, 인덱스로 안 풀릴 때 고객명 중복을 검토하며 동기화 방법도 정한다.",
      "주문에 중복한 고객명은 원본과 달라져도 조회 성능에는 문제가 없으므로 따로 맞출 필요가 없다."
    ],
    "correctIndex": 2,
    "explanation": "성능 모델링은 정규화를 먼저 끝낸 모델을 기준으로, 실제 조회량과 처리 방식을 보고 필요한 곳만 조정하는 순서로 한다. 조인 조건 컬럼(주문.고객번호, 주문일자)에 인덱스를 두는 것처럼 구조를 바꾸지 않는 방법을 먼저 보고, 그래도 느리면 주문에 고객명을 중복하는 반정규화를 검토한다. 반정규화할 때는 고객명이 바뀌었을 때 어떻게 맞출지도 함께 정해야 한다. 정답은 ③번이다. ① 처음부터 중복을 넣으면 정합성 관리가 어려워진다. ② 테이블을 합치는 것은 인덱스 등 다른 방법을 본 다음의 선택지다. ④ 중복 컬럼이 원본과 다르면 화면에 틀린 고객명이 나오므로 동기화 방법이 꼭 필요하다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT O.주문번호, C.고객명\nFROM   주문 O\nJOIN   고객 C\n  ON   C.고객번호 = O.고객번호\nWHERE  O.주문일자 >= :시작일;"
      }
    ]
  },
  {
    "id": 10658,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 9,
    "title": "아래 주문상세 테이블(기본키: 주문번호 + 상품번호)이 처음으로 만족하지 못하는 정규형과, 그 원인이 되는 함수 종속으로 옳은 것은?",
    "options": [
      "제1정규형, 상품번호 → 상품명",
      "제2정규형, 상품번호 → 상품명",
      "제3정규형, 분류코드 → 분류명",
      "BCNF, 분류코드 → 분류명"
    ],
    "correctIndex": 1,
    "explanation": "모든 칸에 값이 하나씩만 있으니 제1정규형은 만족한다. 그런데 상품명·분류코드는 기본키 일부인 상품번호만으로 정해져 부분 함수 종속이 있다. 그래서 처음 깨지는 것은 제2정규형이고, 원인은 상품번호 → 상품명 이다. 정답은 ②번이다. 분류코드 → 분류명 은 상품(상품번호, 상품명, 분류코드, 분류명)으로 떼어 낸 뒤에 남는 이행 종속이라 그다음 단계인 제3정규형에서 다룬다. ① 은 다중값이 없는데도 제1정규형을 어긴다고 본 것, ③·④ 는 더 낮은 단계의 부분 종속을 놓치고 이행 종속부터 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "주문상세(주문번호, 상품번호, 수량, 상품명, 분류코드, 분류명)\n예) O1, P1, 2, 볼펜, K1, 문구"
      },
      {
        "type": "table",
        "caption": "함수 종속",
        "headers": [
          "결정자",
          "종속 속성"
        ],
        "rows": [
          [
            "주문번호 + 상품번호",
            "수량"
          ],
          [
            "상품번호",
            "상품명, 분류코드"
          ],
          [
            "분류코드",
            "분류명"
          ]
        ]
      }
    ]
  },
  {
    "id": 10659,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "1과목",
    "number": 10,
    "title": "3단계 스키마 구조에서 아래 ㉠~㉢ 변경이 생겼을 때 고쳐야 하는 스키마를 순서대로 고른 것은?",
    "options": [
      "내부, 외부, 개념",
      "개념, 외부, 내부",
      "내부, 개념, 외부",
      "외부, 개념, 내부"
    ],
    "correctIndex": 0,
    "explanation": "내부 스키마는 실제 저장 구조(인덱스, 파일 배치 등)를, 외부 스키마는 사용자나 응용 프로그램이 보는 각자의 화면(뷰)을, 개념 스키마는 조직 전체가 함께 쓰는 테이블과 관계를 정의한다. ㉠ 은 저장 구조라 내부, ㉡ 은 한 부서가 보는 뷰라 외부, ㉢ 은 전사 테이블의 구조라 개념 스키마다. 정답은 ①번이다. ㉠ 처럼 내부 스키마가 바뀌어도 개념 스키마와 외부 스키마를 고칠 필요가 없는 것을 물리적 독립성이라 한다. ② 는 ㉠ 과 ㉢ 을 바꿔 본 것, ③ 은 뷰를 전사 구조로 본 것, ④ 는 세 단계를 모두 엇갈리게 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 조회가 느려 주문 테이블에 인덱스를 만들고 저장 공간 배치를 바꿨다.\n㉡ 영업팀 화면에서만 쓰는, 고객 이름과 연락처만 보이는 뷰를 새로 만들었다.\n㉢ 회사 전체가 쓰는 고객 테이블에 '마케팅 수신 동의' 칼럼을 추가했다."
      }
    ]
  },
  {
    "id": 10660,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 11,
    "title": "아래 주문 테이블에 SQL 을 실행했더니 [결과] 가 나왔다. ㉠ 에 들어갈 것은?",
    "options": [
      "CUBE(주문일자, 주문방법)",
      "ROLLUP(주문일자, 주문방법)",
      "GROUPING SETS(주문일자, 주문방법)",
      "주문일자, 주문방법"
    ],
    "correctIndex": 0,
    "explanation": "[결과] 에는 (주문일자, 주문방법) 별 4행, 주문일자별 소계 2행(주문방법 NULL), 주문방법별 소계 2행(주문일자 NULL), 전체 합계 1행이 모두 있다. 네 가지 묶음을 모두 만드는 것은 CUBE 이므로 정답은 ①번이다. 4 + 2 + 2 + 1 = 9행이다. ② ROLLUP(주문일자, 주문방법) 은 앞 칼럼 기준 소계만 만들어 (주문일자, 주문방법)·(주문일자)·() 의 7행이고, 주문방법별 소계(NULL, 매장 65000 / NULL, 온라인 55000) 가 없다. ③ GROUPING SETS(주문일자, 주문방법) 은 주문일자별 2행과 주문방법별 2행만 내 4행이다. ④ 주문일자, 주문방법 으로 묶으면 소계 없이 조합별 4행만 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "주문일자",
          "주문방법",
          "금액"
        ],
        "rows": [
          [
            "1001",
            "2026-03-02",
            "온라인",
            "30000"
          ],
          [
            "1002",
            "2026-03-02",
            "매장",
            "20000"
          ],
          [
            "1003",
            "2026-03-02",
            "온라인",
            "10000"
          ],
          [
            "1004",
            "2026-03-03",
            "매장",
            "40000"
          ],
          [
            "1005",
            "2026-03-03",
            "온라인",
            "15000"
          ],
          [
            "1006",
            "2026-03-03",
            "매장",
            "5000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 주문일자, 주문방법,\n       SUM(금액) AS 합계\nFROM   주문\nGROUP  BY ㉠\nORDER  BY 주문일자, 주문방법;"
      },
      {
        "type": "table",
        "caption": "[결과]",
        "headers": [
          "주문일자",
          "주문방법",
          "합계"
        ],
        "rows": [
          [
            "2026-03-02",
            "매장",
            "20000"
          ],
          [
            "2026-03-02",
            "온라인",
            "40000"
          ],
          [
            "2026-03-02",
            "NULL",
            "60000"
          ],
          [
            "2026-03-03",
            "매장",
            "45000"
          ],
          [
            "2026-03-03",
            "온라인",
            "15000"
          ],
          [
            "2026-03-03",
            "NULL",
            "60000"
          ],
          [
            "NULL",
            "매장",
            "65000"
          ],
          [
            "NULL",
            "온라인",
            "55000"
          ],
          [
            "NULL",
            "NULL",
            "120000"
          ]
        ]
      }
    ]
  },
  {
    "id": 10661,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 12,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 결과 행 수, 평가가 NULL 로 보이는 행 수, G 가 1 인 행 수를 차례로 나열한 것은?",
    "options": [
      "9, 4, 4",
      "7, 6, 4",
      "9, 6, 6",
      "9, 6, 4"
    ],
    "correctIndex": 3,
    "explanation": "ROLLUP(항목, 평가) 는 (항목, 평가) → (항목) → () 순으로 묶는다. (항목, 평가) 조합은 A·상, A·NULL, B·중, B·상, C·NULL 의 5 행, 항목별 소계 A·B·C 3 행, 전체 합계 1 행으로 모두 9 행이다. 평가가 NULL 로 보이는 행은 원래 평가가 NULL 인 A·NULL, C·NULL 2 행과, 평가 칸이 비는 항목별 소계 3 행·전체 합계 1 행을 더해 6 행이다. GROUPING(평가) 는 소계·합계로 평가 칸이 비었을 때만 1 이고, 원래 NULL 인 값으로 묶인 행은 0 이다. 그래서 G 가 1 인 행은 소계 3 + 합계 1 = 4 행이다. 9, 6, 4 다. 정답은 ④번이다. ① 은 원래 NULL 인 행을 NULL 로 보이는 행에서 뺐다. ② 는 NULL 끼리를 한 그룹으로 합쳐 A·NULL 과 C·NULL 을 하나로 보았다. ③ 은 원래 NULL 인 행도 G 가 1 이라고 보았다. PostgreSQL 16 에서 실행한 결과도 9, 6, 4 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "항목",
          "평가",
          "점수"
        ],
        "rows": [
          [
            "A",
            "상",
            "90"
          ],
          [
            "A",
            "NULL",
            "70"
          ],
          [
            "B",
            "중",
            "80"
          ],
          [
            "B",
            "상",
            "60"
          ],
          [
            "C",
            "NULL",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 항목, 평가, SUM(점수),\n       GROUPING(평가) AS G\nFROM T\nGROUP BY ROLLUP(항목, 평가);"
      }
    ]
  },
  {
    "id": 10662,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 13,
    "title": "빈 테이블 T(C) 에 아래 SQL 을 순서대로 실행했을 때 마지막 SELECT 의 결과로 옳은 것은?",
    "options": [
      "1, 2, 4",
      "1, 2, 3, 4",
      "4",
      "1, 4"
    ],
    "correctIndex": 3,
    "explanation": "ROLLBACK TO S2 는 S2 이후의 UPDATE 만 되돌려 T 는 1, 2 가 된다. 이어서 3 을 넣으면 1, 2, 3 이다. ROLLBACK TO S1 은 S1 이후에 한 일을 모두 되돌린다. 2 와 3 의 INSERT 가 취소되어 1 만 남고, 4 를 넣은 뒤 COMMIT 하므로 결과는 1, 4 다. 정답은 ④번이다. ① 은 ROLLBACK TO S1 이 S2 이후만 되돌린다고 본 것, ② 는 저장점으로 돌아가도 INSERT 는 남는다고 본 것, ③ 은 ROLLBACK TO S1 이 트랜잭션 전체를 되돌린다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "INSERT INTO T VALUES (1);\nSAVEPOINT S1;\nINSERT INTO T VALUES (2);\nSAVEPOINT S2;\nUPDATE T SET C = C * 10;\nROLLBACK TO S2;\nINSERT INTO T VALUES (3);\nROLLBACK TO S1;\nINSERT INTO T VALUES (4);\nCOMMIT;\nSELECT C FROM T ORDER BY C;"
      }
    ]
  },
  {
    "id": 10663,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 14,
    "title": "주문·로그 테이블이 비어 있을 때 아래 SQL 을 순서대로 실행했다. 마지막 두 SELECT 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "1, 3",
      "3, 3",
      "1, 1",
      "1, 0"
    ],
    "correctIndex": 2,
    "explanation": "트리거 안에서 한 INSERT 는 트리거를 부른 문장과 같은 트랜잭션에 속한다. 그래서 ROLLBACK 하면 주문 1·2 와 함께 트리거가 남긴 로그 2건도 취소된다. 이어서 주문 3 과 그 로그 1건이 COMMIT 되어 결과는 1, 1 이다. 정답은 ③번이다. 트리거 안에서 COMMIT·ROLLBACK 을 쓸 수 없는 것도 이렇게 바깥 트랜잭션의 일부로 움직이기 때문이다. ① 은 트리거 기록은 따로 저장된다고 본 것, ② 는 ROLLBACK 이 아무것도 되돌리지 않는다고 본 것, ④ 는 COMMIT 뒤에는 트리거가 동작하지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TRIGGER 주문_기록\nAFTER INSERT ON 주문\nFOR EACH ROW\nBEGIN\n  INSERT INTO 로그\n  VALUES (:NEW.주문번호, SYSDATE);\nEND;\n/\nINSERT INTO 주문 VALUES (1, 100);\nINSERT INTO 주문 VALUES (2, 200);\nROLLBACK;\nINSERT INTO 주문 VALUES (3, 300);\nCOMMIT;\nSELECT COUNT(*) FROM 주문;\nSELECT COUNT(*) FROM 로그;"
      }
    ]
  },
  {
    "id": 10664,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 15,
    "title": "SQL 명령과 분류에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "TRUNCATE 는 행을 지우지만 테이블 구조를 다루는 DDL 이라 Oracle 에서 ROLLBACK 할 수 없다.",
      "DCL 에는 데이터베이스를 켜고 끄는 STARTUP·SHUTDOWN 이 포함된다.",
      "MERGE 는 조건에 따라 INSERT·UPDATE 를 함께 하는 DML 이다.",
      "SAVEPOINT 는 트랜잭션 안에 되돌릴 지점을 정하는 TCL 이다."
    ],
    "correctIndex": 1,
    "explanation": "DCL 은 GRANT, REVOKE 처럼 권한을 주고 회수하는 명령이다. STARTUP·SHUTDOWN 은 SQL 분류(DDL·DML·DCL·TCL)에 속하지 않는 DBMS 관리 명령이다. 정답은 ②번이다. ① TRUNCATE 는 DDL 이라 자동 COMMIT 되어 되돌릴 수 없다. ③ MERGE 는 DML 이다. ④ SAVEPOINT 는 COMMIT·ROLLBACK 과 함께 TCL 이다.",
    "_source": "authored"
  },
  {
    "id": 10665,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 16,
    "title": "아래 고객·주문 테이블에 SQL ㉠~㉣ 을 실행했을 때 ㉠ 의 행 수, ㉡ 의 행 수, ㉢ 의 값, ㉣ 의 값을 차례로 나열한 것은?",
    "options": [
      "3, 3, 1, NULL",
      "3, 4, 1, 1",
      "4, 4, 1, 0",
      "3, 4, 1, 0"
    ],
    "correctIndex": 3,
    "explanation": "ERD 에서 주문 쪽 끝이 동그라미 + 까마귀발이라 주문이 없는 고객(C3)이 있을 수 있다. 이런 관계는 조인 방식에 따라 결과가 달라진다. ㉠ INNER JOIN 은 짝이 있는 주문 3행만 나온다. ㉡ LEFT JOIN 은 주문 없는 C3 도 주문 칼럼 NULL 로 남아 4행이다. ㉢ 은 주문이 없는 고객 수라 C3 하나로 1 이다. ㉣ 은 C3 의 LEFT JOIN 결과 1행에서 주문번호가 NULL 이라 COUNT(O.주문번호) 는 0 이다(COUNT(*) 였다면 1). 정답은 ④번이다. ① 은 LEFT JOIN 도 짝 없는 행을 버린다고 보고 COUNT 가 NULL 을 돌려준다고 본 것, ② 는 COUNT(칼럼) 이 NULL 행도 센다고 본 것, ③ 은 INNER JOIN 에도 C3 가 남는다고 본 것이다. 고객번호가 NULL 인 비회원 주문 O4 는 어느 고객과도 이어지지 않아 ㉠·㉡ 의 행 수에 영향이 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"주문함\"\n    고객 {\n        string 고객번호 PK\n    }\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK\n    }"
      },
      {
        "type": "table",
        "caption": "고객",
        "headers": [
          "고객번호",
          "고객명",
          "등급"
        ],
        "rows": [
          [
            "C1",
            "김",
            "골드"
          ],
          [
            "C2",
            "이",
            "일반"
          ],
          [
            "C3",
            "박",
            "일반"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "고객번호"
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
        "code": "-- ㉠\nSELECT * FROM 고객 C\nJOIN 주문 O ON C.고객번호 = O.고객번호;\n-- ㉡\nSELECT * FROM 고객 C\nLEFT JOIN 주문 O\n  ON C.고객번호 = O.고객번호;\n-- ㉢\nSELECT COUNT(*) FROM 고객 C\nWHERE NOT EXISTS\n  (SELECT 1 FROM 주문 O\n   WHERE O.고객번호 = C.고객번호);\n-- ㉣\nSELECT COUNT(O.주문번호)\nFROM 고객 C LEFT JOIN 주문 O\n  ON C.고객번호 = O.고객번호\nWHERE C.고객번호 = 'C3';"
      }
    ]
  },
  {
    "id": 10666,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 17,
    "title": "번호를 새로 매기려고 아래 ㉠~㉢ 을 썼다. T 가 비어 있을 때와, T 에 (구분 1, 번호 3), (구분 1, 번호 7) 이 있을 때의 결과로 옳은 것은? ('빈 T: ㉠, ㉡, ㉢ / 두 행: ㉠, ㉢' 순서)",
    "options": [
      "1, 1, 1 / 8, 3",
      "1, 공집합, 1 / 8, 3",
      "NULL, 공집합, 1 / 8, 8",
      "1, 공집합, 0 / 8, 2"
    ],
    "correctIndex": 1,
    "explanation": "GROUP BY 없는 집계는 대상 행이 없어도 1행을 돌려준다. 빈 T 에서 ㉠ 은 MAX 가 NULL, NULL + 1 도 NULL 이라 NVL 이 1 로 바꿔 1 이다. ㉢ 은 COUNT(*) 가 0 이라 1 이다. ㉡ 은 GROUP BY 가 있어 그룹이 하나도 없으니 공집합이 되고, 번호를 받지 못한다. 두 행이 있으면 ㉠ 은 7 + 1 = 8, ㉢ 은 2 + 1 = 3 이다. 행 수로 번호를 매기는 ㉢ 은 중간 번호가 비어 있으면 MAX 방식과 결과가 달라진다. 정답은 ②번이다. ① 은 GROUP BY 가 있어도 1행이 나온다고 본 것, ③ 은 NVL 이 MAX 에만 걸린다고 보고 ㉢ 을 MAX 처럼 계산한 것, ④ 는 COUNT 에 1 을 더하는 것을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT NVL(MAX(번호) + 1, 1) FROM T;\n-- ㉡\nSELECT NVL(MAX(번호) + 1, 1) FROM T\nGROUP  BY 구분;\n-- ㉢\nSELECT COUNT(*) + 1 FROM T;"
      }
    ]
  },
  {
    "id": 10667,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 18,
    "title": "아래 SQL 의 PREV 컬럼을 채우는 데 사용된 식은?",
    "options": [
      "LAG(VAL)",
      "LEAD(VAL, 1, 0)",
      "LAG(VAL, 2, 0)",
      "LAG(VAL, 1, 0)"
    ],
    "correctIndex": 3,
    "explanation": "PARTITION BY 지점 이라 A(ID 1, 2, 4)와 B(ID 3, 5)를 따로 본다. 결과를 지점 안에서 보면 A 는 0, 100, 200, B 는 0, 300 으로 \"같은 지점의 바로 앞 행 값, 앞 행이 없으면 0\" 이다. LAG(값, 1, 0) 은 1행 앞의 값을 가져오고 앞 행이 없으면 세 번째 인자 0 을 돌려준다(④). ① LAG(VAL) 은 기본값이 없어 첫 행이 NULL 이다. ② LEAD 는 다음 행 값(A: 200, 400, 0)이다. ③ 2행 앞은 A 가 0, 0, 100 이다. 표의 ID 순서(1, 2, 3, 4, 5)대로 앞 행을 보면 ID 4 의 PREV 가 300 이어야 하는데 실제는 200 이므로, 지점별로 나누었다는 것을 결과에서 읽어 낼 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "매출 테이블",
        "headers": [
          "ID",
          "지점",
          "VAL"
        ],
        "rows": [
          [
            "1",
            "A",
            "100"
          ],
          [
            "2",
            "A",
            "200"
          ],
          [
            "3",
            "B",
            "300"
          ],
          [
            "4",
            "A",
            "400"
          ],
          [
            "5",
            "B",
            "500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID, VAL,\n       (  ?  ) OVER (\n         PARTITION BY 지점\n         ORDER BY ID) AS PREV\nFROM   매출\nORDER BY ID;"
      },
      {
        "type": "table",
        "caption": "실행 결과",
        "headers": [
          "ID",
          "VAL",
          "PREV"
        ],
        "rows": [
          [
            "1",
            "100",
            "0"
          ],
          [
            "2",
            "200",
            "100"
          ],
          [
            "3",
            "300",
            "0"
          ],
          [
            "4",
            "400",
            "200"
          ],
          [
            "5",
            "500",
            "300"
          ]
        ]
      }
    ]
  },
  {
    "id": 10668,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 19,
    "title": "아래 두 테이블 A, B 에 대한 조인 SQL 중 나머지 셋과 달리 오류가 발생하는 것은?",
    "options": [
      "SELECT * FROM A NATURAL JOIN B;",
      "SELECT * FROM A JOIN B USING(SRN_NO);",
      "SELECT * FROM A INNER JOIN B;",
      "SELECT * FROM A, B WHERE A.SRN_NO = B.SRN_NO;"
    ],
    "correctIndex": 2,
    "explanation": "A 와 B 의 공통 컬럼은 SRN_NO 하나뿐이다. ① NATURAL JOIN, ② USING(SRN_NO), ④ WHERE 조인은 모두 SRN_NO 가 1 로 같은 한 건을 반환한다. ④ 는 A.SRN_NO 와 B.SRN_NO 가 따로 나와 컬럼 수는 하나 많지만 반환하는 행은 같다. 반면 ③ 은 INNER JOIN 을 쓰면서 ON 이나 USING 으로 조인 조건을 주지 않아 문법 오류가 난다. ※ 복원 자료의 '결과가 다른 SQL' 은 ④ 의 컬럼 구성까지 다르다고 볼 여지가 있어, 문제 문장을 '오류가 발생하는 것' 으로 분명히 했다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A 테이블",
        "headers": [
          "SRN_NO",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "가"
          ],
          [
            "2",
            "나"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B 테이블",
        "headers": [
          "SRN_NO",
          "GRADE"
        ],
        "rows": [
          [
            "1",
            "X"
          ],
          [
            "3",
            "Y"
          ]
        ]
      }
    ]
  },
  {
    "id": 10669,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 20,
    "title": "아래 학생·과목·수강 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "3, 3, 1, 4",
      "3, 4, 2, 4",
      "3, 4, 1, 3",
      "3, 4, 1, 4"
    ],
    "correctIndex": 3,
    "explanation": "학생과 과목의 M:N 관계를 수강 엔터티로 풀었고, 수강의 주식별자는 학번 + 과목코드(식별 관계, 실선)다. 수강 쪽이 0개 이상이라 수강하지 않은 학생(S3)이 있을 수 있다. ㉠ 세 테이블 INNER JOIN 은 수강 3행만큼 3행이다. ㉡ LEFT JOIN 은 S3 가 NULL 로 더해져 4행, ㉢ 은 K2 를 신청한 S1 하나라 1행이다. ㉣ FULL OUTER JOIN 은 학생 쪽 S3 를 남기지만, 수강 행은 모두 학생이 있어 더 늘지 않아 ㉡ 과 같은 4행이다(식별 관계라 학생 없는 수강은 생길 수 없다). 정답은 ④번이다. ① 은 LEFT JOIN 에서 S3 를 놓친 것, ② 는 K2 수강을 2건으로 센 것, ③ 은 FULL OUTER JOIN 이 LEFT 보다 행이 적다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "학생·수강·과목",
        "mermaid": "erDiagram\n    학생 ||--o{ 수강 : \"신청\"\n    과목 ||--o{ 수강 : \"개설\"\n    학생 {\n        string 학번 PK\n    }\n    수강 {\n        string 학번 PK, FK\n        string 과목코드 PK, FK\n    }\n    과목 {\n        string 과목코드 PK\n    }"
      },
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
            "S1",
            "김",
            "전산"
          ],
          [
            "S2",
            "이",
            "통계"
          ],
          [
            "S3",
            "박",
            "경영"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "과목",
        "headers": [
          "과목코드",
          "과목명",
          "학점"
        ],
        "rows": [
          [
            "K1",
            "DB",
            "3"
          ],
          [
            "K2",
            "OS",
            "2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "수강",
        "headers": [
          "학번",
          "과목코드"
        ],
        "rows": [
          [
            "S1",
            "K1"
          ],
          [
            "S1",
            "K2"
          ],
          [
            "S2",
            "K1"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM 학생 S\nJOIN 수강 E ON S.학번 = E.학번\nJOIN 과목 K ON K.과목코드 = E.과목코드;\n-- ㉡\nSELECT * FROM 학생 S\nLEFT JOIN 수강 E ON S.학번 = E.학번;\n-- ㉢\nSELECT * FROM 수강\nWHERE 과목코드 = 'K2';\n-- ㉣\nSELECT * FROM 학생 S\nFULL OUTER JOIN 수강 E\n  ON S.학번 = E.학번;"
      }
    ]
  },
  {
    "id": 10670,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 21,
    "title": "아래 사원 테이블에 대한 계층형 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은? (Oracle 기준)",
    "options": [
      "4, 2, 2",
      "4, 3, 3",
      "4, 3, 2",
      "4, 2, 3"
    ],
    "correctIndex": 2,
    "explanation": "㉠ 은 A 에서 시작해 B·D, B 아래 C 까지 4행이다. WHERE 절은 계층을 모두 펼친 뒤에 적용되므로, ㉡ 은 B 한 행만 빠지고 B 아래의 C 는 남아 3행이다. CONNECT BY 절의 조건은 펼치는 도중에 적용되어, ㉢ 은 B 를 연결하지 않으므로 B 아래의 C 까지 함께 빠져 A·D 의 2행이다. 정답은 ③번이다. ① 은 WHERE 도 아래 행까지 잘라 낸다고 본 것, ② 는 CONNECT BY 조건도 해당 행만 뺀다고 본 것, ④ 는 두 경우를 바꿔 본 것이다.",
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
            "1",
            "D"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름 FROM 사원\nSTART WITH 관리자 IS NULL\nCONNECT BY PRIOR 사번 = 관리자;\n-- ㉡\nSELECT 이름 FROM 사원\nWHERE  이름 <> 'B'\nSTART WITH 관리자 IS NULL\nCONNECT BY PRIOR 사번 = 관리자;\n-- ㉢\nSELECT 이름 FROM 사원\nSTART WITH 관리자 IS NULL\nCONNECT BY PRIOR 사번 = 관리자\n       AND 이름 <> 'B';"
      }
    ]
  },
  {
    "id": 10671,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 22,
    "title": "아래 PLAYER 테이블에서 팀별 최단신 선수를 구하려는 ㉠~㉣ 의 결과 행 수를 차례로 나열한 것은?",
    "options": [
      "3, 3, 3, 3",
      "2, 2, 2, 3",
      "4, 4, 4, 4",
      "3, 3, 3, 4"
    ],
    "correctIndex": 3,
    "explanation": "MIN 은 NULL 을 빼고 계산해 T01 은 175, T02 는 178 이다. ㉠·㉡·㉢ 은 모두 키가 그 최솟값과 같은 선수를 고르므로 동점인 김·박과 강, 3행이다. 키가 NULL 인 정은 = 비교가 참이 되지 않아 빠진다. ㉣ 은 '같은 팀에 나보다 작은 선수가 없는' 선수를 고른다. 정은 X.HEIGHT < NULL 이 어떤 행에서도 참이 아니어서 서브쿼리가 비고, NOT EXISTS 가 참이 되어 결과에 들어간다. 그래서 4행이다. 정답은 ④번이다. ① 은 네 방법이 NULL 이 있어도 같은 결과를 낸다고 본 값이다. ② 는 동점이면 한 명만 나온다고 본 값이다. ③ 은 MIN 이 NULL 을 가장 작은 값으로 본다고 생각한 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "PLAYER",
        "headers": [
          "TEAM",
          "PNAME",
          "HEIGHT"
        ],
        "rows": [
          [
            "T01",
            "김",
            "175"
          ],
          [
            "T01",
            "이",
            "180"
          ],
          [
            "T01",
            "박",
            "175"
          ],
          [
            "T01",
            "정",
            "NULL"
          ],
          [
            "T02",
            "최",
            "182"
          ],
          [
            "T02",
            "강",
            "178"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT PNAME FROM PLAYER\nWHERE  (TEAM, HEIGHT) IN (\n         SELECT TEAM, MIN(HEIGHT)\n         FROM   PLAYER GROUP BY TEAM);\n-- ㉡\nSELECT PNAME FROM PLAYER P\nWHERE  HEIGHT = (\n         SELECT MIN(HEIGHT) FROM PLAYER\n         WHERE  TEAM = P.TEAM);\n-- ㉢\nSELECT P.PNAME\nFROM   PLAYER P,\n      (SELECT TEAM, MIN(HEIGHT) MH\n       FROM PLAYER GROUP BY TEAM) M\nWHERE  P.TEAM = M.TEAM\nAND    P.HEIGHT = M.MH;\n-- ㉣\nSELECT PNAME FROM PLAYER P\nWHERE  NOT EXISTS (\n         SELECT 1 FROM PLAYER X\n         WHERE  X.TEAM = P.TEAM\n         AND    X.HEIGHT < P.HEIGHT);"
      }
    ]
  },
  {
    "id": 10672,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 23,
    "title": "아래 SQL 이 의미하는 것으로 적절한 것은?",
    "options": [
      "팀의 사원 수가 가장 많은 팀",
      "팀의 사원 총 연봉이 가장 높은 팀",
      "팀의 평균 연봉이 가장 높은 팀",
      "팀의 최고 연봉 사원이 속한 팀"
    ],
    "correctIndex": 1,
    "explanation": "가장 안쪽 인라인 뷰는 팀별로 사원의 연봉을 모두 더한 총급여를 만든 뒤 총급여 내림차순으로 정렬한다. 그 위 인라인 뷰에서 ROWNUM = 1로 첫 행, 즉 총급여가 가장 큰 팀의 팀번호 하나만 뽑는다. 마지막으로 그 팀번호와 일치하는 팀의 팀명을 조회한다. 따라서 사원 연봉 합계가 가장 큰 팀의 이름이 결과로 나오므로 정답은 ②번이다. ① 사원 수라면 COUNT(*), ③ 평균 연봉이라면 AVG(연봉) 로 정렬했어야 하고, ④ 최고 연봉 사원의 팀을 찾으려면 팀별 합계가 아니라 MAX(연봉) 이나 사원 단위 정렬이 필요하다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT 팀명\nFROM   팀\nWHERE  팀번호 =\n  (SELECT 팀번호\n     FROM (SELECT 팀번호,\n                  SUM(연봉) AS 총급여\n             FROM 사원\n            GROUP BY 팀번호\n            ORDER BY 2 DESC)\n    WHERE ROWNUM = 1);"
      }
    ]
  },
  {
    "id": 10673,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 24,
    "title": "아래 성적 테이블에서 점수가 10 이상 50 이하인 학생(4명)만 조회하는 WHERE 조건으로 옳은 것은?",
    "options": [
      "점수 >= 10 AND 점수 < 50",
      "점수 BETWEEN 50 AND 10",
      "NOT (점수 < 10 OR 점수 > 50)",
      "점수 IN (10, 50)"
    ],
    "correctIndex": 2,
    "explanation": "10 이상 50 이하에 드는 학생은 S1(10), S2(50), S6(30), S7(50) 4명이다. ③ NOT (점수 < 10 OR 점수 > 50) 은 10 미만도 50 초과도 아닌 행, 곧 10 이상 50 이하를 고르므로 정확히 이 4명이다. 점수가 NULL 인 S5 는 괄호 안이 UNKNOWN 이라 NOT 을 붙여도 UNKNOWN 이어서 빠진다. ① 은 < 50 이라 50점인 S2·S7 이 빠져 2명이다. ② BETWEEN 50 AND 10 은 '50 이상이고 10 이하' 라는 뜻이라 만족하는 값이 없어 0명이다(BETWEEN 은 작은 값을 앞에 써야 한다). ④ IN (10, 50) 은 10 과 50 두 값만 골라 S1·S2·S7 3명이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "성적",
        "headers": [
          "학번",
          "점수"
        ],
        "rows": [
          [
            "S1",
            "10"
          ],
          [
            "S2",
            "50"
          ],
          [
            "S3",
            "51"
          ],
          [
            "S4",
            "9"
          ],
          [
            "S5",
            "NULL"
          ],
          [
            "S6",
            "30"
          ],
          [
            "S7",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 학번\nFROM   성적\nWHERE  (  ?  );"
      }
    ]
  },
  {
    "id": 10674,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 25,
    "title": "급여가 높은 순으로 정렬하려고 아래 사원 테이블에 SQL ㉠~㉣ 을 작성했다. 실행 시 오류가 나는 것만 모두 고른 것은?",
    "options": [
      "㉡",
      "㉢",
      "㉠, ㉡",
      "㉡, ㉢"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 처럼 일반 SELECT 에서는 SELECT 절에 없는 칼럼(급여)으로도 정렬할 수 있다. 박, 김, 이 순서로 나온다. ㉡ 은 DISTINCT 로 부서 A 의 두 행이 하나로 합쳐진다. 합쳐진 A 행이 급여 300 과 200 중 어느 값으로 정렬될지 정할 수 없으므로, DISTINCT 를 쓰면 ORDER BY 에는 SELECT 목록의 항목만 쓸 수 있다. 오류다. ㉢ 도 같은 이유다. GROUP BY 뒤에는 그룹마다 한 행만 남으므로 ORDER BY 에 개별 행의 급여를 쓸 수 없고, 그룹 칼럼이나 집계 함수(MAX(급여))를 써야 한다. ㉣ 은 집계 결과의 별칭 M 으로 정렬해 B 400, A 300 순서로 나온다. 정답은 ④번이다. ① 과 ② 는 둘 중 하나만 오류로 본 것이고, ③ 은 SELECT 절에 없는 칼럼으로는 언제나 정렬할 수 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "부서",
          "급여"
        ],
        "rows": [
          [
            "김",
            "A",
            "300"
          ],
          [
            "이",
            "A",
            "200"
          ],
          [
            "박",
            "B",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름 FROM 사원\nORDER BY 급여 DESC;\n-- ㉡\nSELECT DISTINCT 부서 FROM 사원\nORDER BY 급여 DESC;\n-- ㉢\nSELECT 부서, MAX(급여) FROM 사원\nGROUP BY 부서\nORDER BY 급여 DESC;\n-- ㉣\nSELECT 부서, MAX(급여) AS M\nFROM 사원\nGROUP BY 부서\nORDER BY M DESC;"
      }
    ]
  },
  {
    "id": 10675,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 26,
    "title": "아래 T 테이블에 대한 SQL 의 결과(R1, R2)로 옳은 것은?",
    "options": [
      "0, 44",
      "44, 44",
      "32, 44",
      "32, 32"
    ],
    "correctIndex": 2,
    "explanation": "R1 은 행마다 GRADE + RANK 를 먼저 계산한다. 25, NULL, NULL, 7 이 되는데 NULL 이 섞인 덧셈은 NULL 이기 때문이다. SUM 은 NULL 을 빼고 더해 32 이고, NULL 이 아니므로 CASE 의 ELSE 로 가 R1 = 32 다. R2 는 컬럼별로 먼저 합친다. SUM(GRADE) = 12 + 7 + 3 = 22, SUM(RANK) = 13 + 5 + 4 = 22 라 R2 = 44 다. 정답은 ③번이다. ① 은 NULL 이 하나라도 있으면 SUM 전체가 NULL 이 된다고 보고 THEN 0 으로 간 값, ② 는 행 단위 덧셈에서도 NULL 을 0 으로 본 값, ④ 는 R2 도 NULL 이 있는 행을 통째로 뺀다고 본 값이다. 더하는 순서(행 먼저냐 컬럼 먼저냐)에 따라 NULL 의 영향이 달라진다는 점이 핵심이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "GRADE",
          "RANK"
        ],
        "rows": [
          [
            "12",
            "13"
          ],
          [
            "NULL",
            "5"
          ],
          [
            "7",
            "NULL"
          ],
          [
            "3",
            "4"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT CASE WHEN SUM(GRADE + RANK)\n                 IS NULL\n            THEN 0\n            ELSE SUM(GRADE + RANK)\n            END AS R1,\n       SUM(GRADE) + SUM(RANK) AS R2\nFROM   T;"
      }
    ]
  },
  {
    "id": 10676,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 27,
    "title": "아래 두 테이블에 SQL 을 실행했을 때 결과(등급별 COUNT)로 옳은 것은?",
    "options": [
      "BRONZE 2, SILVER 1, GOLD 1",
      "BRONZE 2, SILVER 0, GOLD 1",
      "BRONZE 2, GOLD 1",
      "BRONZE 2, SILVER 0, GOLD 2"
    ],
    "correctIndex": 1,
    "explanation": "등호가 아닌 BETWEEN 으로 잇는 비등가 조인이다. BETWEEN 은 양 끝을 포함한다. 30·49 는 BRONZE(0~49), 80 은 GOLD(80~100) 구간에 들어간다. 105 는 어느 구간에도 없고, SCORE 가 NULL 인 P04 는 비교가 UNKNOWN 이라 짝이 없다. 등급 쪽을 남기는 LEFT OUTER JOIN 이라 짝이 없는 SILVER 도 PLAYER 칸이 NULL 인 한 행으로 남는다. COUNT(B.PLAYER_ID) 는 NULL 을 세지 않아 SILVER 는 0 이다. BRONZE 2, SILVER 0, GOLD 1 이다. 정답은 ②번이다. ① 은 COUNT(*) 처럼 SILVER 의 NULL 행까지 센 결과다. ③ 은 짝 없는 등급이 사라지는 INNER JOIN 으로 보았다. ④ 는 GOLD 의 아래 끝만 보고 105 도 GOLD 로 세었다. PostgreSQL 16 에서 실행하면 COUNT(B.PLAYER_ID) 는 2, 0, 1, COUNT(*) 는 2, 1, 1 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "GRADE_TABLE 테이블",
        "headers": [
          "GRADE",
          "LOWER",
          "UPPER"
        ],
        "rows": [
          [
            "BRONZE",
            "0",
            "49"
          ],
          [
            "SILVER",
            "50",
            "79"
          ],
          [
            "GOLD",
            "80",
            "100"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "PLAYER 테이블",
        "headers": [
          "PLAYER_ID",
          "SCORE"
        ],
        "rows": [
          [
            "P01",
            "30"
          ],
          [
            "P02",
            "49"
          ],
          [
            "P03",
            "80"
          ],
          [
            "P04",
            "NULL"
          ],
          [
            "P05",
            "105"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A.GRADE,\n       COUNT(B.PLAYER_ID) AS CNT\nFROM   GRADE_TABLE A\nLEFT OUTER JOIN PLAYER B\n  ON   B.SCORE BETWEEN A.LOWER\n                   AND A.UPPER\nGROUP  BY A.GRADE\nORDER  BY MIN(A.LOWER);"
      }
    ]
  },
  {
    "id": 10677,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 28,
    "title": "아래 세 테이블 A, B, C 에 대한 집합 연산 SQL 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "1, 3, 4",
      "1, 3, 4, NULL",
      "1, 3, 3, 3, 4",
      "1, 2, 3, 3, 3, 4, NULL"
    ],
    "correctIndex": 0,
    "explanation": "집합 연산자는 우선순위가 같아서 위에서부터 차례로 계산한다. 먼저 A UNION ALL B 는 중복을 그대로 두어 1, 2, 3, 3, NULL, 3, 4, NULL 여덟 행이다. 여기서 MINUS 는 결과를 중복 없는 집합으로 만든 뒤 C 에 있는 값을 뺀다. 중복을 없애면 1, 2, 3, 4, NULL 이고, C 의 2 와 NULL 이 빠진다. 집합 연산은 WHERE 의 = 비교와 달리 NULL 끼리를 같은 값으로 보기 때문에 NULL 도 지워진다. 남은 1, 3, 4 를 정렬하면 ①번이다. ② 는 NULL = NULL 이 참이 아니니 MINUS 로도 안 빠진다고 본 것이다. ③ 은 MINUS 가 중복을 남긴다고 보고 3 을 세 번 썼다. ④ 는 B MINUS C 를 먼저 계산(3, 4)하고 A 에 UNION ALL 한 결과로, 위에서부터 계산한다는 규칙을 놓쳤다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "COL1",
          "W"
        ],
        "rows": [
          [
            "1",
            "1",
            "a"
          ],
          [
            "2",
            "2",
            "b"
          ],
          [
            "3",
            "3",
            "c"
          ],
          [
            "4",
            "3",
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
        "caption": "B",
        "headers": [
          "ID",
          "COL1",
          "W"
        ],
        "rows": [
          [
            "1",
            "3",
            "a"
          ],
          [
            "2",
            "4",
            "b"
          ],
          [
            "3",
            "NULL",
            "c"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "C",
        "headers": [
          "ID",
          "COL1",
          "W"
        ],
        "rows": [
          [
            "1",
            "2",
            "a"
          ],
          [
            "2",
            "NULL",
            "b"
          ],
          [
            "3",
            "5",
            "c"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COL1 FROM A\nUNION ALL\nSELECT COL1 FROM B\nMINUS\nSELECT COL1 FROM C\nORDER BY 1;"
      }
    ]
  },
  {
    "id": 10678,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 29,
    "title": "아래 MERGE 구문을 수행한 뒤 A 테이블을 조회한 결과(COUNT(*), SUM(V))로 옳은 것은?",
    "options": [
      "5, 155",
      "5, 115",
      "6, 115",
      "6, 150"
    ],
    "correctIndex": 1,
    "explanation": "MERGE 는 ON 조건으로 A(대상)와 B(원본)를 짝지은 뒤 짝이 있으면 UPDATE, 없으면 INSERT 를 하는데, 이 문제는 두 절에 모두 WHERE 가 붙어 있다. 행별로 보면 ID 1 은 15 > 10 이 참이라 15 로 바뀐다. ID 2 는 B 에 없어 MERGE 대상이 아니므로 20 그대로 남는다. ID 3 은 25 > 30 이 거짓이라 30 그대로다. ID 4 는 40 > NULL 이 UNKNOWN 이라 UPDATE 되지 않고 NULL 로 남는다. B 에만 있는 ID 5 는 V 가 50 이라 INSERT 되고, ID 6 은 V 가 NULL 이라 INSERT 의 WHERE 에 걸려 들어가지 않는다. 최종 A 는 (1, 15), (2, 20), (3, 30), (4, NULL), (5, 50) 이므로 COUNT(*) 는 NULL 행까지 센 5, SUM(V) 는 NULL 을 뺀 15 + 20 + 30 + 50 = 115 다. 정답은 ②번이다. ① 5, 155 는 NULL 과의 비교를 참으로 보고 ID 4 를 40 으로 바꾼 값, ③ 6, 115 는 INSERT 의 WHERE 를 놓쳐 ID 6 을 넣은 값, ④ 6, 150 은 두 WHERE 를 모두 무시해 ID 3·4 를 25·40 으로 바꾸고 ID 6 까지 넣은 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A 테이블 (대상)",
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
            "NULL"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B 테이블 (원본)",
        "headers": [
          "ID",
          "V"
        ],
        "rows": [
          [
            "1",
            "15"
          ],
          [
            "3",
            "25"
          ],
          [
            "4",
            "40"
          ],
          [
            "5",
            "50"
          ],
          [
            "6",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "MERGE INTO A USING B\n  ON (A.ID = B.ID)\nWHEN MATCHED THEN\n  UPDATE SET A.V = B.V\n  WHERE B.V > A.V\nWHEN NOT MATCHED THEN\n  INSERT (ID, V) VALUES (B.ID, B.V)\n  WHERE B.V IS NOT NULL;\n\nSELECT COUNT(*), SUM(V) FROM A;"
      }
    ]
  },
  {
    "id": 10679,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 30,
    "title": "아래 부서·사원 테이블에 SQL ㉠, ㉡ 을 실행했을 때 ㉠ 의 행 수, ㉠ 에서 기획 부서의 값, ㉡ 의 행 수를 차례로 나열한 것은?",
    "options": [
      "3, 0, 2",
      "3, NULL, 2",
      "2, NULL, 2",
      "3, NULL, 3"
    ],
    "correctIndex": 1,
    "explanation": "ERD 에서 사원 쪽이 0명 이상이라 사원이 없는 부서(기획)가 있을 수 있다. ㉠ 은 부서 테이블의 행마다 스칼라 서브쿼리로 최고 급여를 구하므로 부서 3행이 모두 나오고, 사원이 없는 기획은 서브쿼리 결과가 없어 NULL 이다. ㉡ 은 INNER JOIN 뒤에 묶어 사원이 있는 영업·인사 2행만 나온다. 같은 '부서별 최고 급여' 라도 사원 없는 부서를 보여 줄지에 따라 방식을 골라야 한다. 정답은 ②번이다. ① 은 결과가 없는 스칼라 서브쿼리를 0 으로 본 것, ③ 은 스칼라 서브쿼리도 행을 버린다고 본 것, ④ 는 INNER JOIN 에도 기획이 남는다고 본 것이다. 부서코드가 NULL 인 사원 최는 어느 부서에도 속하지 않아 두 SQL 결과에 나오지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    부서 {\n        string 부서코드 PK\n        string 부서명\n    }\n    사원 {\n        string 사번 PK\n        string 부서코드 FK\n        int 급여\n    }"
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "부서코드",
          "급여"
        ],
        "rows": [
          [
            "김",
            "D1",
            "300"
          ],
          [
            "이",
            "D1",
            "500"
          ],
          [
            "박",
            "D2",
            "400"
          ],
          [
            "최",
            "NULL",
            "600"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT D.부서명,\n       (SELECT MAX(E.급여)\n        FROM   사원 E\n        WHERE  E.부서코드 = D.부서코드)\nFROM   부서 D;\n-- ㉡\nSELECT D.부서명, MAX(E.급여)\nFROM   부서 D JOIN 사원 E\n  ON D.부서코드 = E.부서코드\nGROUP  BY D.부서명;"
      }
    ]
  },
  {
    "id": 10680,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 31,
    "title": "아래 T 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "20, 20, 5",
      "30, 30, 5",
      "30, 20, 30",
      "30, 20, 5"
    ],
    "correctIndex": 3,
    "explanation": "KEEP (DENSE_RANK FIRST/LAST ORDER BY …) 는 정렬했을 때 맨 앞(또는 맨 뒤) 순위의 행들만 남겨 그 안에서 집계한다. ㉠ Oracle 은 NULL 을 가장 큰 값으로 보아 DESC 정렬에서 COL2 가 NULL 인 행이 맨 앞이다. 첫 순위는 (30, NULL) 하나뿐이라 MAX(COL1) 은 30 이다. ㉡ NULLS LAST 로 NULL 을 뒤로 보내면 첫 순위는 COL2 = 1 인 10, 20 두 행이고 MAX 는 20 이다. ㉢ DESC 정렬의 마지막 순위는 COL2 = 0 인 (5, 0) 이라 MIN(COL1) 은 5 다. 30, 20, 5 다. 정답은 ④번이다. ① 은 정렬에서 NULL 이 빠진다고 보았다. ② 는 NULLS LAST 를 붙여도 NULL 이 앞에 온다고 보았다. ③ 은 DESC 의 마지막 순위가 NULL 행이라고 보았다.",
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
            "10",
            "1"
          ],
          [
            "20",
            "1"
          ],
          [
            "5",
            "0"
          ],
          [
            "30",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT MAX(COL1)\n       KEEP (DENSE_RANK FIRST\n             ORDER BY COL2 DESC)\nFROM   T;\n-- ㉡\nSELECT MAX(COL1)\n       KEEP (DENSE_RANK FIRST\n             ORDER BY COL2 DESC\n             NULLS LAST)\nFROM   T;\n-- ㉢\nSELECT MIN(COL1)\n       KEEP (DENSE_RANK LAST\n             ORDER BY COL2 DESC)\nFROM   T;"
      }
    ]
  },
  {
    "id": 10681,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 32,
    "title": "아래 사원 테이블에 대한 SQL 결과에서 H 의 R1, R2, R3 값으로 옳은 것은?",
    "options": [
      "R1 3, R2 2, R3 3",
      "R1 2, R2 2, R3 3",
      "R1 3, R2 3, R3 3",
      "R1 4, R2 3, R3 4"
    ],
    "correctIndex": 0,
    "explanation": "H 는 개발 부서라 개발 부서 안에서만 순위를 매긴다. NULLS LAST 라 급여가 NULL 인 F 는 맨 뒤로 가고, 순서는 E(400), G(400), H(350), F(NULL) 다. RANK 는 E·G 를 공동 1위로 두고 두 자리를 차지한 다음 순위를 3으로 건너뛰어 H 가 3, DENSE_RANK 는 건너뛰지 않아 H 가 2, ROW_NUMBER 는 동점이어도 이름 순으로 E 1, G 2 를 매겨 H 가 3 이다. 정답은 ①번이다. ② 는 RANK 도 순위를 건너뛰지 않는다고 본 값, ③ 은 DENSE_RANK 도 건너뛴다고 본 값, ④ 는 NULLS LAST 를 놓치고 Oracle 기본처럼 내림차순에서 NULL 을 맨 앞에 둔 값(F 가 1위가 되어 하나씩 밀림)이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "부서",
          "급여"
        ],
        "rows": [
          [
            "A",
            "영업",
            "300"
          ],
          [
            "B",
            "영업",
            "300"
          ],
          [
            "C",
            "영업",
            "250"
          ],
          [
            "D",
            "영업",
            "200"
          ],
          [
            "E",
            "개발",
            "400"
          ],
          [
            "F",
            "개발",
            "NULL"
          ],
          [
            "G",
            "개발",
            "400"
          ],
          [
            "H",
            "개발",
            "350"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름,\n  RANK() OVER (\n    PARTITION BY 부서\n    ORDER BY 급여 DESC NULLS LAST\n  ) AS R1,\n  DENSE_RANK() OVER (\n    PARTITION BY 부서\n    ORDER BY 급여 DESC NULLS LAST\n  ) AS R2,\n  ROW_NUMBER() OVER (\n    PARTITION BY 부서\n    ORDER BY 급여 DESC NULLS LAST, 이름\n  ) AS R3\nFROM 사원;"
      }
    ]
  },
  {
    "id": 10682,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 33,
    "title": "아래 점수 테이블에 대한 SQL 에서 C 행의 R, P, CD 값으로 옳은 것은? (Oracle 기준)",
    "options": [
      "R 0.2, P 0.5, CD 0.6",
      "R 0.2, P 0.25, CD 0.8",
      "R 0.2, P 0.25, CD 0.6",
      "R 0.2, P 0.4, CD 0.8"
    ],
    "correctIndex": 1,
    "explanation": "점수 합계가 100 이라 C 의 RATIO_TO_REPORT 는 20 / 100 = 0.2 다. PERCENT_RANK 는 (RANK - 1) / (전체 행 수 - 1) 이다. 20점인 B, C, E 는 모두 RANK 가 2 라서 (2 - 1) / (5 - 1) = 0.25 다. CUME_DIST 는 '현재 값 이하인 행 수 / 전체 행 수' 다. 20 이하는 A, B, C, E 네 행이라 4 / 5 = 0.8 이다. 정답은 ②번이다. ① 은 같은 값이 여러 행일 때 행 위치로 계산한 것, ③ 은 CUME_DIST 를 현재 행까지만 센 것, ④ 는 PERCENT_RANK 를 '순위 / 전체 행 수' 로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "점수",
        "headers": [
          "이름",
          "점수"
        ],
        "rows": [
          [
            "A",
            "10"
          ],
          [
            "B",
            "20"
          ],
          [
            "C",
            "20"
          ],
          [
            "D",
            "30"
          ],
          [
            "E",
            "20"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름,\n       RATIO_TO_REPORT(점수)\n         OVER () AS R,\n       PERCENT_RANK()\n         OVER (ORDER BY 점수) AS P,\n       CUME_DIST()\n         OVER (ORDER BY 점수) AS CD\nFROM   점수;"
      }
    ]
  },
  {
    "id": 10683,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 34,
    "title": "A 의 값이 1, 1, 2, 3, NULL 이고 B 의 값이 1, 3, 3, NULL 일 때, 아래 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은?",
    "options": [
      "2, 3, 1",
      "3, 4, 2",
      "3, 4, 1",
      "2, 4, 1"
    ],
    "correctIndex": 2,
    "explanation": "집합 연산자는 중복을 없애고, 비교할 때 NULL 끼리를 같은 값으로 본다(WHERE 의 = 비교와 다르다). ㉠ INTERSECT 는 양쪽에 모두 있는 1, 3, NULL 의 3행이다. ㉡ UNION 은 1, 2, 3, NULL 의 4행이다. ㉢ MINUS 는 A 에만 있는 2 하나라 1행이다. 정답은 ③번이다. ① 은 NULL 이 서로 같지 않다고 보아 교집합·합집합에서 빼거나 하나로 합치지 않은 것, ② 는 MINUS 에서 NULL 도 남는다고 본 것, ④ 는 교집합에서만 NULL 을 뺀 것이다. PostgreSQL 에서는 MINUS 대신 EXCEPT 를 쓴다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 값 FROM A\nINTERSECT\nSELECT 값 FROM B;\n-- ㉡\nSELECT 값 FROM A\nUNION\nSELECT 값 FROM B;\n-- ㉢\nSELECT 값 FROM A\nMINUS\nSELECT 값 FROM B;"
      }
    ]
  },
  {
    "id": 10684,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 35,
    "title": "아래 사원 테이블에 SQL ㉠~㉣ 을 실행했을 때 ㉠ 의 행 수, ㉡ 의 행 수, ㉢ 의 값, ㉣ 의 행 수를 차례로 나열한 것은?",
    "options": [
      "2, 2, 3, 5",
      "2, 0, 2, 5",
      "2, 0, 3, 3",
      "2, 0, 3, 5"
    ],
    "correctIndex": 3,
    "explanation": "㉠ IS NULL 은 관리자사번이 비어 있는 김, 정의 2 행이다. ㉡ = NULL 비교는 늘 UNKNOWN 이라 0 행이다. ㉢ 은 자기 사번을 관리자사번으로 가진 사원이 없는, 곧 부하가 없는 사원을 센다. 김(부하 이·박)과 이(부하 최)를 빼면 박, 최, 정의 3 명이다. ㉣ 은 사원 E 를 기준으로 관리자 M 을 LEFT JOIN 하므로 관리자가 없는 김, 정도 M 칼럼이 NULL 인 채 남아 5 행이다. 2, 0, 3, 5 다. 정답은 ④번이다. ① 은 = NULL 도 IS NULL 처럼 동작한다고 보았다. ② 는 ㉢ 에서 관리자가 없는 정까지 부하가 있는 것으로 셌다. ③ 은 LEFT JOIN 에서 관리자가 없는 사원이 빠진다고 보았다. PostgreSQL 16 에서 실행한 결과도 2, 0, 3, 5 다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "사원",
        "mermaid": "erDiagram\n    사원 |o..o{ 사원 : \"관리\"\n    사원 {\n        int 사번 PK\n        string 이름\n        int 관리자사번 FK\n    }"
      },
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "이름",
          "관리자사번"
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
            "1"
          ],
          [
            "3",
            "박",
            "1"
          ],
          [
            "4",
            "최",
            "2"
          ],
          [
            "5",
            "정",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM 사원\nWHERE 관리자사번 IS NULL;\n-- ㉡\nSELECT * FROM 사원\nWHERE 관리자사번 = NULL;\n-- ㉢\nSELECT COUNT(*) FROM 사원 E\nWHERE NOT EXISTS\n  (SELECT 1 FROM 사원 M\n   WHERE M.관리자사번 = E.사번);\n-- ㉣\nSELECT * FROM 사원 E\nLEFT JOIN 사원 M\n  ON E.관리자사번 = M.사번;"
      }
    ]
  },
  {
    "id": 10685,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 36,
    "title": "아래 SQL 중 오류가 발생하는 것을 모두 고른 것은?",
    "options": [
      "가, 나",
      "나, 다",
      "다, 라",
      "가, 나, 다, 라"
    ],
    "correctIndex": 1,
    "explanation": "가 는 상품 테이블에 상품ID 가 P001 인 행이 두 건이지만, 스칼라 서브쿼리 안에 ROWNUM = 1 을 두어 한 행만 돌려주므로 정상 실행된다. 나 는 같은 스칼라 서브쿼리에 ROWNUM 조건이 없어, 평가항목 E01 의 상품ID P001 에 대해 두 행을 돌려주므로 ORA-01427(단일 행 서브쿼리가 여러 행을 반환) 오류가 난다. 다 는 = 로 비교하는 서브쿼리가 평가항목의 상품ID 세 건을 돌려주어 같은 오류가 난다. 라 는 EXISTS 로 존재 여부만 확인하므로 정상이다. 오류가 나는 것은 나·다 라서 ②번이 정답이다. ① 은 정상인 가 를, ③ 은 정상인 라 를 넣었고, ④ 는 가·라 까지 모두 넣었다. ※ 복원 자료의 다 는 '평가항목에 상품ID 컬럼이 없다' 는 가정이 위 표와 모순돼, 같은 범위(서브쿼리 반환 행 수)의 오류 사례로 바꿨다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "상품",
        "headers": [
          "상품ID",
          "상품명"
        ],
        "rows": [
          [
            "P001",
            "사과"
          ],
          [
            "P001",
            "사과(중복)"
          ],
          [
            "P002",
            "배"
          ],
          [
            "P003",
            "감"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "평가항목",
        "headers": [
          "평가번호",
          "상품ID",
          "평가점수"
        ],
        "rows": [
          [
            "E01",
            "P001",
            "4"
          ],
          [
            "E02",
            "P002",
            "5"
          ],
          [
            "E03",
            "P003",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "caption": "가",
        "code": "SELECT A.평가번호,\n       (SELECT B.상품명 FROM 상품 B\n         WHERE A.상품ID = B.상품ID\n           AND ROWNUM = 1) AS 상품명\nFROM   평가항목 A;"
      },
      {
        "type": "sql",
        "caption": "나",
        "code": "SELECT (SELECT B.상품명 FROM 상품 B\n         WHERE A.상품ID = B.상품ID)\n       AS 상품명\nFROM   평가항목 A;"
      },
      {
        "type": "sql",
        "caption": "다",
        "code": "SELECT *\nFROM   상품 A\nWHERE  A.상품ID =\n       (SELECT 상품ID FROM 평가항목);"
      },
      {
        "type": "sql",
        "caption": "라",
        "code": "SELECT *\nFROM   상품 A\nWHERE  EXISTS\n       (SELECT 1 FROM 평가항목 B\n         WHERE A.상품ID = B.상품ID);"
      }
    ]
  },
  {
    "id": 10686,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 37,
    "title": "A 의 K 값이 1, 2, 3 이고 B 의 K 값이 2, 3, 4, 5 일 때, 아래 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은?",
    "options": [
      "12, 2, 12",
      "7, 2, 7",
      "12, 12, 12",
      "12, 2, 오류"
    ],
    "correctIndex": 0,
    "explanation": "CROSS JOIN 은 한쪽의 각 행을 다른 쪽의 모든 행과 짝지어 3 × 4 = 12행을 만든다(㉠). 여기에 WHERE 로 A.K = B.K 를 걸면 같은 값인 2, 3 의 짝만 남아 2행이 되고, 결국 등가 조인과 같은 결과가 된다(㉡). ㉢ 처럼 FROM 에 테이블을 쉼표로 나열하고 조인 조건을 쓰지 않으면 CROSS JOIN 과 같은 카티션 곱이 되어 12행이다. 정답은 ①번이다. ② 는 행 수를 더한 것, ③ 은 WHERE 가 CROSS JOIN 결과를 거르지 못한다고 본 것, ④ 는 조인 조건이 없으면 오류라고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM A CROSS JOIN B;\n-- ㉡\nSELECT * FROM A CROSS JOIN B\nWHERE  A.K = B.K;\n-- ㉢\nSELECT * FROM A, B;"
      }
    ]
  },
  {
    "id": 10687,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 38,
    "title": "아래 EMP 테이블에 대한 SQL 에서, E 의 차상위 값과 차상위가 NULL 이 아닌 행 수로 옳은 것은?",
    "options": [
      "D, 2",
      "A, 2",
      "B, 2",
      "B, 3"
    ],
    "correctIndex": 2,
    "explanation": "M 은 각 사원의 매니저, G 는 그 매니저의 매니저(차상위)다. E 의 매니저는 MGR_NO 4 인 D 이고, D 의 매니저는 MGR_NO 2 인 B 라서 E 의 차상위는 B 다. 차상위가 있는 행은 D(매니저 B → 차상위 A)와 E(매니저 D → 차상위 B) 두 행이다. B·C 는 매니저 A 에게 매니저가 없고, A 는 매니저부터 없어서 차상위가 NULL 이다. 정답은 ③번이다. ① 은 바로 위 매니저를 차상위로 본 것, ② 는 맨 위 사람을 차상위로 본 것, ④ 는 매니저가 A 인 B·C 중 하나를 더 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMP_NO",
          "이름",
          "MGR_NO"
        ],
        "rows": [
          [
            "1",
            "A",
            "NULL"
          ],
          [
            "2",
            "B",
            "1"
          ],
          [
            "3",
            "C",
            "1"
          ],
          [
            "4",
            "D",
            "2"
          ],
          [
            "5",
            "E",
            "4"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT E.이름,\n       M.이름 AS 매니저,\n       G.이름 AS 차상위\nFROM   EMP E\n       LEFT JOIN EMP M\n              ON E.MGR_NO = M.EMP_NO\n       LEFT JOIN EMP G\n              ON M.MGR_NO = G.EMP_NO;"
      }
    ]
  },
  {
    "id": 10688,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 39,
    "title": "아래 ERD 에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "주문상세와 고객은 주문을 거치지 않고 고객번호 하나로 바로 조인할 수 있다.",
      "주문상세와 주문을 조인할 때는 고객번호와 주문순번 두 조건이 모두 필요하다.",
      "고객별 주문상세 금액 합계를 구하려면 반드시 주문 테이블을 함께 조인해야 한다.",
      "주문상세의 주식별자는 세 칼럼으로 이루어진다."
    ],
    "correctIndex": 2,
    "explanation": "식별 관계에서는 부모의 주식별자가 자식의 주식별자에 그대로 들어간다. 고객번호가 주문을 거쳐 주문상세까지 내려와 있으므로, 고객별 금액 합계는 주문상세만으로 GROUP BY 고객번호 하면 구할 수 있다. 주문 테이블을 꼭 조인해야 한다는 ③ 이 옳지 않고, 정답은 ③번이다. ① 같은 이유로 고객과 주문상세는 고객번호로 바로 조인된다. ② 주문의 주식별자가 (고객번호, 주문순번) 이라 둘 중 하나만 쓰면 다른 주문의 상세까지 붙어 행이 늘어난다. ④ 주문상세의 주식별자는 (고객번호, 주문순번, 상세순번) 이다. 이렇게 식별 관계가 이어지면 조인 경로는 짧아지지만 아래로 갈수록 주식별자 칼럼이 늘어난다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상세 ERD",
        "mermaid": "erDiagram\n    고객 ||--o{ 주문 : \"한다\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    고객 {\n        string 고객번호 PK\n    }\n    주문 {\n        string 고객번호 PK, FK\n        number 주문순번 PK\n        date 주문일\n    }\n    주문상세 {\n        string 고객번호 PK, FK\n        number 주문순번 PK, FK\n        number 상세순번 PK\n        number 금액\n    }"
      }
    ]
  },
  {
    "id": 10689,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 40,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은?",
    "options": [
      "AABCD, BCDEF, BCxy, EBC",
      "AABCD, BCD, BCxy, EBC",
      "AABCD, BCD, BCxyxy, EBCD",
      "ABCD, BCD, BCxy, EB"
    ],
    "correctIndex": 1,
    "explanation": "LPAD·RPAD 의 두 번째 인자는 결과의 전체 길이다. A 는 길이 5 가 되도록 왼쪽을 'A' 로 채워 'AABCD' 다. 원래 문자열이 지정한 길이보다 길면 채우는 대신 잘라 내므로 B 는 앞 3글자 'BCD' 다. C 는 길이 4 가 될 때까지 오른쪽을 'xy' 로 채워 'BCxy' 다. D 의 RTRIM 은 오른쪽에서 D 나 E 가 아닌 글자가 나올 때까지 지워 'EBC' 다. 정답은 ②번이다. ① 은 길이가 넘쳐도 그대로 둔다고 본 것, ③ 은 채울 문자열을 통째로 두 번 붙이고 RTRIM 을 한 글자만 지운 것, ④ 는 채울 글자 수와 지울 글자 수를 잘못 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT LPAD('BCD', 5, 'A')   AS A,\n       LPAD('BCDEF', 3, 'A') AS B,\n       RPAD('BC', 4, 'xy')   AS C,\n       RTRIM('EBCDE', 'DE')  AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10690,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 41,
    "title": "아래 T 테이블에 대한 SQL 의 결과(GRP, R1, R2)로 옳은 것은?",
    "options": [
      "(A, 105, 70), (B, 90, 45)",
      "(A, 70, 105), (B, 45, 90)",
      "(A, 105, 70), (B, 90, 45), (C, NULL, NULL)",
      "(A, 105, 105), (B, 90, 90)"
    ],
    "correctIndex": 0,
    "explanation": "HAVING COUNT(COL) >= 1 은 COL 값이 하나라도 있는 그룹만 남긴다. COUNT(COL) 은 NULL 을 세지 않으므로 값이 NULL 하나뿐인 C 는 0 이라 빠지고 A·B 만 남는다. R1 = AVG(COL) 은 NULL 을 빼고 평균을 내 A 는 (100 + 110) / 2 = 105, B 는 90 이다. R2 = SUM(COL) / COUNT(*) 는 합계는 NULL 을 빼고 210·90 이지만 COUNT(*) 는 NULL 행까지 세어 3·2 라 A 70, B 45 다. 정답은 ①번이다. ② 는 R1 과 R2 를 바꾼 값, ③ 은 HAVING 의 COUNT(COL) 을 COUNT(*) 처럼 보고 C 를 남긴 값, ④ 는 COUNT(*) 도 NULL 행을 뺀다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "GRP",
          "COL"
        ],
        "rows": [
          [
            "A",
            "100"
          ],
          [
            "A",
            "110"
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
            "90"
          ],
          [
            "C",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT GRP,\n       ROUND(AVG(COL))           AS R1,\n       ROUND(SUM(COL) / COUNT(*)) AS R2\nFROM   T\nGROUP BY GRP\nHAVING COUNT(COL) >= 1\nORDER BY GRP;"
      }
    ]
  },
  {
    "id": 10691,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 42,
    "title": "아래와 같이 외래키를 만든 뒤 세 문장을 차례로 실행했다(각 문장은 따로 처리되고, 오류가 난 문장만 취소된다. 고객ID·주문ID·배송ID 는 각 테이블의 기본키). 주문 행 수, 고객ID 가 NULL 인 주문 수, 배송 행 수로 옳은 것은?",
    "options": [
      "0, 0, 0",
      "3, 2, 2",
      "2, 2, 3",
      "2, 2, 2"
    ],
    "correctIndex": 3,
    "explanation": "주문의 외래키는 ON DELETE SET NULL 이라 고객이 지워지면 그 고객의 주문은 남고 고객ID 만 NULL 이 된다. 배송의 외래키는 ON DELETE CASCADE 라 주문이 지워지면 그 주문의 배송도 함께 지워진다. 첫 문장으로 C002 가 지워지면 주문 502·503 의 고객ID 가 NULL 이 된다. 두 번째 문장으로 주문 501 이 지워지고 배송 9001 도 함께 지워진다. 세 번째 문장은 고객에 없는 C999 를 넣으려 해 참조 무결성 오류(ORA-02291)로 취소된다. 주문 502·503 의 2행, 고객ID 가 NULL 인 주문 2행, 배송 9002·9003 의 2행이 남는다. 정답은 ④번이다. ① 은 SET NULL 을 CASCADE 처럼 보아 주문과 배송이 모두 지워진다고 계산했다. ② 는 C999 입력이 성공한다고 보았다. ③ 은 주문을 지워도 배송이 남는다고 본 결과다. PostgreSQL 16 에서 같은 외래키로 실행한 결과도 2, 2, 2 이고, 세 번째 문장은 외래키 위반 오류가 난다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "고객",
        "headers": [
          "고객ID",
          "이름"
        ],
        "rows": [
          [
            "C001",
            "홍길동"
          ],
          [
            "C002",
            "이순신"
          ],
          [
            "C003",
            "강감찬"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문ID",
          "고객ID"
        ],
        "rows": [
          [
            "501",
            "C001"
          ],
          [
            "502",
            "C002"
          ],
          [
            "503",
            "C002"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "배송",
        "headers": [
          "배송ID",
          "주문ID"
        ],
        "rows": [
          [
            "9001",
            "501"
          ],
          [
            "9002",
            "502"
          ],
          [
            "9003",
            "503"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "ALTER TABLE 주문 ADD FOREIGN KEY\n  (고객ID) REFERENCES 고객\n  ON DELETE SET NULL;\nALTER TABLE 배송 ADD FOREIGN KEY\n  (주문ID) REFERENCES 주문\n  ON DELETE CASCADE;\n\nDELETE FROM 고객\n WHERE 고객ID = 'C002';\nDELETE FROM 주문\n WHERE 주문ID = 501;\nINSERT INTO 주문\n VALUES (504, 'C999');"
      }
    ]
  },
  {
    "id": 10692,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 43,
    "title": "아래 T 테이블에 대한 SQL 의 결과로 옳은 것은? (ID 순서대로 (ID, C1, C2, C3))",
    "options": [
      "(A, 3, 2, 15), (C, 2, 0, NULL), (D, 2, 1, 40)",
      "(A, 3, 2, 10), (C, 2, 0, NULL), (D, 2, 1, 40)",
      "(A, 3, 2, 15), (D, 2, 2, 40)",
      "(A, 2, 2, 15), (C, 0, 0, NULL), (D, 2, 1, 40)"
    ],
    "correctIndex": 0,
    "explanation": "COUNT(*) 는 NULL 이 든 행까지 세고, COUNT(VAL)·COUNT(DISTINCT VAL)·SUM·AVG 는 NULL 을 빼고 계산한다. 그룹별로 보면 A 는 COUNT(VAL) 이 2 라 남고, C1 = 3, C2 = 2, AVG = (10 + 20) / 2 = 15 다. B 는 COUNT(VAL) 이 1 이고 SUM 이 30 이라 빠진다. C 는 값이 모두 NULL 이라 COUNT(VAL) = 0 이지만 SUM(VAL) 이 NULL 이므로 OR 뒤 조건으로 남는다. C1 = 2, C2 = 0, AVG 는 NULL 이다. D 는 40 이 두 번이라 COUNT(VAL) = 2 로 남고 C2 = 1, AVG = 40 이다. E 는 COUNT(VAL) 이 1, SUM 이 50 이라 빠진다. 정답은 ①번이다. ② 는 A 의 NULL 을 0 으로 보고 30 / 3 = 10 으로 평균을 냈다. ③ 은 값이 없는 그룹의 SUM 이 NULL 이라는 점과 DISTINCT 를 놓쳤다. ④ 는 COUNT(*) 도 NULL 행을 뺀다고 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "VAL"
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
            "A",
            "NULL"
          ],
          [
            "B",
            "30"
          ],
          [
            "C",
            "NULL"
          ],
          [
            "C",
            "NULL"
          ],
          [
            "D",
            "40"
          ],
          [
            "D",
            "40"
          ],
          [
            "E",
            "50"
          ],
          [
            "E",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID,\n       COUNT(*)            AS C1,\n       COUNT(DISTINCT VAL) AS C2,\n       AVG(VAL)            AS C3\nFROM   T\nGROUP BY ID\nHAVING COUNT(VAL) >= 2\n    OR SUM(VAL) IS NULL\nORDER BY ID;"
      }
    ]
  },
  {
    "id": 10693,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 44,
    "title": "아래 데이터에 대한 AVG 결과로 옳은 것은?",
    "options": [
      "10, 20",
      "10, 0",
      "10, 10",
      "AVG 연산 오류"
    ],
    "correctIndex": 2,
    "explanation": "WHERE COL2 IS NOT NULL로 (10, 20)과 (10, 0) 두 행만 남는다. AVG(COL1) = (10 + 10) ÷ 2 = 10, AVG(COL2) = (20 + 0) ÷ 2 = 10이 된다. AVG는 NULL을 자동으로 빼지만 0은 정상 값으로 포함된다는 점이 함정이다. 정답은 ③번이다. ① 10, 20 은 COL2 = 0 인 행까지 빼고 계산한 값이고, ④ AVG 는 0 이 있어도 오류 없이 계산된다.",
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
            "10",
            "20"
          ],
          [
            "0",
            "NULL"
          ],
          [
            "10",
            "0"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT AVG(COL1), AVG(COL2)\nFROM T\nWHERE COL2 IS NOT NULL;"
      }
    ]
  },
  {
    "id": 10694,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 45,
    "title": "아래 주문·문의 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "3, 5, 2, 1",
      "5, 5, 1, 1",
      "3, 5, 1, 1",
      "3, 3, 1, 2"
    ],
    "correctIndex": 2,
    "explanation": "고객 한 명이 주문과 문의를 여러 건 가질 수 있는 1:M 관계 두 개다. ㉠ UNION 은 두 결과를 합치고 중복을 하나로 줄여 C1, C2, C3 의 3행이다. ㉡ UNION ALL 은 중복을 남겨 3 + 2 = 5행이다. ㉢ 조인은 같은 고객번호끼리 짝을 지어, C2 의 주문 1건과 문의 1건이 만나 1행이다. ㉣ INTERSECT 는 양쪽에 모두 있는 C2 하나라 1행이다. 정답은 ③번이다. ① 은 조인에서 C1 도 짝이 생긴다고 본 것, ② 는 UNION 도 중복을 남긴다고 본 것, ④ 는 UNION ALL 도 중복을 없앤다고 보고 교집합을 2명으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·문의 ERD",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"주문함\"\n    고객 ||..o{ 문의 : \"문의함\"\n    고객 {\n        string 고객번호 PK\n    }\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK\n    }\n    문의 {\n        string 문의번호 PK\n        string 고객번호 FK\n    }"
      },
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "고객번호"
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "문의",
        "headers": [
          "문의번호",
          "고객번호"
        ],
        "rows": [
          [
            "Q1",
            "C2"
          ],
          [
            "Q2",
            "C3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 고객번호 FROM 주문\nUNION\nSELECT 고객번호 FROM 문의;\n-- ㉡\nSELECT 고객번호 FROM 주문\nUNION ALL\nSELECT 고객번호 FROM 문의;\n-- ㉢\nSELECT O.고객번호\nFROM 주문 O JOIN 문의 Q\n  ON O.고객번호 = Q.고객번호;\n-- ㉣\nSELECT 고객번호 FROM 주문\nINTERSECT\nSELECT 고객번호 FROM 문의;"
      }
    ]
  },
  {
    "id": 10695,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 46,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "BCDE, A, NULL, DE",
      "BCDE, AB, NULL, DE",
      "BCDE, AB, E, ED",
      "CDE, AB, NULL, DE"
    ],
    "correctIndex": 1,
    "explanation": "SUBSTR 에 길이를 주지 않으면 시작 위치부터 끝까지라 A 는 'BCDE' 다. Oracle 은 시작 위치 0 을 1 로 보므로 B 는 'AB' 다. 시작 위치가 문자열 길이를 넘으면 잘라 낼 글자가 없어 C 는 NULL 이다. 음수 위치는 뒤에서 세어 D 는 뒤에서 2번째부터 끝까지인 'DE' 다. 정답은 ②번이다. ① 은 0 을 0번째 글자로 보아 한 글자만 남긴 것, ③ 은 범위를 넘으면 마지막 글자를 준다고 보고 음수 위치를 거꾸로 읽은 것, ④ 는 위치를 0 부터 센 것이다. PostgreSQL 에서는 B 가 'A' 가 되어 결과가 다르다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SUBSTR('ABCDE', 2)    AS A,\n       SUBSTR('ABCDE', 0, 2) AS B,\n       SUBSTR('ABCDE', 6)    AS C,\n       SUBSTR('ABCDE', -2)   AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10696,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 47,
    "title": "사용자 U 가 테이블 2개를 가지고 있다. 아래 ㉠, ㉡ 을 각각 실행했을 때의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "㉠ 은 U 만 삭제하고 테이블은 남긴다 / ㉡ 도 성공한다.",
      "㉠ 은 U 와 테이블을 함께 삭제한다 / ㉡ 은 오류다.",
      "㉠ 은 오류다 / ㉡ 은 U 와 U 의 테이블을 모두 삭제한다.",
      "㉠ 은 오류다 / ㉡ 은 U 만 삭제하고 테이블은 다른 사용자에게 넘긴다."
    ],
    "correctIndex": 2,
    "explanation": "Oracle 에서 객체를 가지고 있는 사용자는 그냥 DROP USER 로 지울 수 없어 ㉠ 은 오류가 난다. CASCADE 를 붙이면 그 사용자가 가진 테이블·뷰·인덱스 같은 모든 객체를 먼저 지운 뒤 사용자를 삭제한다. 정답은 ③번이다. ① 은 객체가 주인 없이 남을 수 있다고 본 것, ② 는 두 명령을 거꾸로 본 것, ④ 는 객체가 다른 사용자에게 옮겨진다고 본 것이다. 다른 사용자의 뷰나 시노님이 지워진 객체를 가리키고 있었다면 사용할 수 없는 상태가 된다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nDROP USER U;\n-- ㉡\nDROP USER U CASCADE;"
      }
    ]
  },
  {
    "id": 10697,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 48,
    "title": "부서별 연봉 합계를 큰 순서대로 보려고 아래 SQL ㉠, ㉡ 을 실행했다. 각 결과의 첫 번째 행에 나오는 부서코드로 옳은 것은? (Oracle 기준)",
    "options": [
      "D3, D2",
      "D2, D2",
      "D2, D3",
      "D3, D3"
    ],
    "correctIndex": 0,
    "explanation": "SUM 은 NULL 을 빼고 더하므로 D1 은 300, D2 는 500 이다. D3 은 연봉이 모두 NULL 이라 더할 값이 없어 0 이 아니라 NULL 이 된다. Oracle 은 NULL 을 가장 큰 값처럼 정렬하므로 DESC 에서는 NULL 이 맨 앞에 온다. 그래서 ㉠ 은 D3, D2, D1 순서이고 첫 행은 D3 이다. ㉡ 은 NULLS LAST 로 NULL 을 뒤로 보내 D2, D1, D3 순서가 되고 첫 행은 D2 다. 정답은 ①번이다. ② 는 D3 의 합계를 0 으로 본 것이고, ③ 은 두 결과를 바꿔 본 것, ④ 는 NULLS LAST 가 DESC 와 함께 쓰이면 무시된다고 본 것이다. 합계가 큰 부서를 정확히 보려면 NVL(SUM(연봉), 0) 으로 정렬하거나 NULLS LAST 를 붙인다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "부서코드",
          "연봉"
        ],
        "rows": [
          [
            "1",
            "D1",
            "300"
          ],
          [
            "2",
            "D1",
            "NULL"
          ],
          [
            "3",
            "D2",
            "500"
          ],
          [
            "4",
            "D3",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 부서코드, SUM(연봉)\nFROM 사원\nGROUP BY 부서코드\nORDER BY SUM(연봉) DESC;\n-- ㉡\nSELECT 부서코드, SUM(연봉)\nFROM 사원\nGROUP BY 부서코드\nORDER BY SUM(연봉) DESC\n         NULLS LAST;"
      }
    ]
  },
  {
    "id": 10698,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 49,
    "title": "아래 EMP 테이블에 대한 SQL 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "4, 5",
      "3, 4, 5",
      "3, 4, 5, 6",
      "3, 4, 5, 7"
    ],
    "correctIndex": 2,
    "explanation": "부서마다 연봉 내림차순으로 RANK 를 매기고 1위만 남긴다. A 는 COL1 5 와 3 이 5000 으로 동점이라 RANK 가 둘 다 1 이다. B 는 4(4500) 가 1위. C 는 Oracle 이 NULL 을 가장 큰 값으로 보므로 내림차순에서 NULL 인 6 이 1위다. COL1 순으로 3, 4, 5, 6 이다(③). ① 은 동점 중 하나만 남기고(ROW_NUMBER 처럼) C 도 뺀 결과, ② 는 연봉이 NULL 인 C 부서에 1위가 없다고 본 결과, ④ 는 NULL 이 맨 뒤에 온다고 보고 C 의 1위를 7 로 본 결과다(NULLS LAST 를 쓰면 실제로 ④ 가 된다).",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "COL1",
          "부서",
          "연봉"
        ],
        "rows": [
          [
            "1",
            "A",
            "3000"
          ],
          [
            "5",
            "A",
            "5000"
          ],
          [
            "3",
            "A",
            "5000"
          ],
          [
            "2",
            "B",
            "2500"
          ],
          [
            "4",
            "B",
            "4500"
          ],
          [
            "6",
            "C",
            "NULL"
          ],
          [
            "7",
            "C",
            "1000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COL1\nFROM (\n    SELECT COL1,\n           RANK() OVER (\n             PARTITION BY 부서\n             ORDER BY 연봉 DESC) AS RN\n    FROM EMP\n)\nWHERE RN = 1\nORDER BY COL1;"
      }
    ]
  },
  {
    "id": 10699,
    "examSetId": "round-47",
    "examLabel": "제47회 (2022년 11월)",
    "round": 47,
    "subject": "2과목",
    "number": 50,
    "title": "아래 계층형 쿼리의 결과 행 수로 옳은 것은?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "CONNECT BY 절에 함께 쓴 조건은 트리를 내려가는 단계에서 적용되므로, 조건에 걸린 행에서 전개가 멈추고 그 아래 자손도 따라오지 않는다. START WITH COL1 = 2 에서 출발하면 2 의 자식 후보는 COL2 가 2 인 5 와 6 이다. 5 는 COL1 <> 5 에 걸려 빠지고, 그 자식 9 도 함께 빠진다. 6 은 통과하지만 자식이 없다. 결과는 2, 6 두 행이라 정답은 ②번이다. ① 1 은 시작 행 2 만 센 값이다. ③ 3 은 COL1 <> 5 를 WHERE 절에 둔 경우의 결과(2, 6, 9)로, WHERE 는 전개가 끝난 뒤 5 한 행만 지우므로 그 자식 9 가 남는다.",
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
            "1",
            "NULL"
          ],
          [
            "2",
            "NULL"
          ],
          [
            "3",
            "1"
          ],
          [
            "4",
            "1"
          ],
          [
            "5",
            "2"
          ],
          [
            "6",
            "2"
          ],
          [
            "7",
            "3"
          ],
          [
            "8",
            "4"
          ],
          [
            "9",
            "5"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*) FROM T\nSTART WITH COL1 = 2\nCONNECT BY PRIOR COL1 = COL2\n       AND COL1 <> 5;"
      }
    ]
  }
];
