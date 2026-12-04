// Auto-generated from PDF + blog + scripts/authored/round-51.json
// 제51회 — 2023년 11월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_51: QuizQuestion[] = [
  {
    "id": 10450,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 1,
    "title": "아래 상황 ㉠~㉣ 중 부모와 자식을 비식별자 관계로 연결하는 것이 알맞은 것만 모두 고른 것은?",
    "options": [
      "㉠, ㉡",
      "㉡, ㉢",
      "㉡, ㉢, ㉣",
      "㉠, ㉢, ㉣"
    ],
    "correctIndex": 2,
    "explanation": "비식별자 관계는 부모의 기본키를 자식의 일반 칼럼(외래키)으로만 받는다. 부모와 자식이 따로 생기고 따로 사라지는 경우(㉡), 부모 없이도 자식이 생길 수 있어 외래키에 NULL 이 들어가는 경우(㉢), 식별자 관계가 길게 이어져 자식의 기본키가 너무 커진 경우(㉣)에 쓴다. 정답은 ③번이다. ㉠ 은 자식이 부모에 완전히 묶여 있고 부모 키로 늘 찾으므로, 부모 키를 자식 기본키에 넣는 식별자 관계가 알맞다. ①·④ 는 ㉠ 을 비식별로 본 것, ② 는 기본키가 길어지는 문제를 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 주문상세는 주문 없이 생길 수 없고, 늘 주문번호와 함께 조회한다.\n㉡ 사원이 퇴사해 사원 행을 지워도, 그 사원이 처리한 주문 기록은 남겨야 한다.\n㉢ 비회원도 게시글을 쓸 수 있어, 작성자 회원번호가 없는 글이 있다.\n㉣ 식별자 관계가 다섯 단계 이어져 맨 아래 자식의 기본키가 6칼럼이 되었다."
      }
    ]
  },
  {
    "id": 10451,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 2,
    "title": "아래 ERD 해석에 대한 설명 중 적절하지 않은 것은? (IE 표기법)",
    "options": [
      "고객은 주문을 하지 않을 수도 있다.",
      "주문은 반드시 하나 이상의 주문상세를 가진다.",
      "한 번도 주문되지 않은 상품도 존재할 수 있다.",
      "배송은 주문 없이 단독으로 존재할 수 있다."
    ],
    "correctIndex": 3,
    "explanation": "주문-배송 관계에서 주문 쪽 끝이 ||(반드시 하나)라 배송은 반드시 주문 하나에 연결된다. 배송 쪽 끝은 o|(0 또는 1)라 아직 배송이 없는 주문은 있을 수 있지만, 주문 없는 배송은 있을 수 없다. 그래서 ④ 가 틀렸다. ① 고객-주문의 주문 쪽 끝이 o{ 라 주문하지 않은 고객이 있을 수 있다. ② 주문-주문상세의 주문상세 쪽 끝이 |{(1개 이상)라 주문은 주문상세를 하나 이상 가진다. ③ 상품-주문상세의 주문상세 쪽 끝이 o{ 라 한 번도 주문되지 않은 상품도 있을 수 있다. 읽는 법: 관계선 끝의 기호는 그 기호가 붙은 쪽 엔터티가 상대 한 건당 몇 개인지를 말한다. | 는 반드시(필수), o 는 없어도 됨(선택), 까마귀발은 여러 개다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상세·상품·배송 ERD",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"한다\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    상품 ||--o{ 주문상세 : \"대상\"\n    주문 ||..o| 배송 : \"발생\"\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK\n    }\n    주문상세 {\n        string 주문번호 PK,FK\n        string 상품코드 PK,FK\n        int 수량\n    }\n    배송 {\n        string 배송번호 PK\n        string 주문번호 FK\n    }"
      }
    ]
  },
  {
    "id": 10452,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 3,
    "title": "아래 설계 작업 ㉠~㉣ 을 데이터 모델링 단계(개념·논리·물리)로 바르게 나눈 것은?",
    "options": [
      "개념, 논리, 논리, 물리",
      "논리, 개념, 물리, 물리",
      "개념, 물리, 물리, 물리",
      "개념, 논리, 물리, 물리"
    ],
    "correctIndex": 3,
    "explanation": "개념 모델링은 추상화 수준이 가장 높아 업무의 핵심 엔터티와 관계를 넓게 그린다(㉠). 논리 모델링은 속성·식별자·관계를 자세히 정하고 정규화를 해, 특정 DBMS 에 묶이지 않는 구조를 만든다(㉡). 물리 모델링은 실제 DBMS 에 올릴 테이블·칼럼의 타입과 길이, 인덱스·파티션 같은 저장과 성능 요소를 정한다(㉢, ㉣). 정답은 ④번이다. ① 은 파티션·인덱스를 논리 단계로 본 것, ② 는 개념과 논리를 바꿔 본 것, ③ 은 정규화를 물리 단계로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 업무 전체의 핵심 엔터티와 그 사이 관계를 큰 그림으로 그린다.\n㉡ 엔터티마다 식별자를 확정하고 정규화를 한다.\n㉢ 주문 테이블을 월별 파티션으로 나누고 인덱스를 만든다.\n㉣ 칼럼의 데이터 타입과 길이를 사용할 DBMS 에 맞게 정한다."
      }
    ]
  },
  {
    "id": 10453,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 4,
    "title": "아래 급여 관리 업무의 엔터티를 발생 시점에 따라 분류한 것으로 옳은 것은?",
    "options": [
      "사원 - 중심 엔터티, 급여지급 - 기본 엔터티",
      "부서 - 기본 엔터티, 급여지급 - 중심 엔터티, 지급변경이력 - 행위 엔터티",
      "부서 - 행위 엔터티, 사원 - 중심 엔터티",
      "사원 - 사건 엔터티, 지급변경이력 - 기본 엔터티"
    ],
    "correctIndex": 1,
    "explanation": "발생 시점에 따른 분류는 기본·중심·행위 엔터티다. 기본 엔터티는 다른 엔터티에 의존하지 않고 원래 존재하는 것(부서, 사원), 중심 엔터티는 기본 엔터티에서 생겨 업무의 중심이 되는 것(급여지급), 행위 엔터티는 두 개 이상의 엔터티에서 업무가 진행되며 생기는 이력·변경 정보(지급변경이력)다. 정답은 ②번이다. ① 은 사원과 급여지급을 바꿔 본 것이고, ③ 부서는 원래 있는 기본 엔터티다. ④ 사건 엔터티는 유형·개념·사건으로 나누는 유무형 기준의 분류라 발생 시점 분류에 쓰지 않는다.",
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
            "부서",
            "원래 있는 조직 단위"
          ],
          [
            "사원",
            "입사하면 등록"
          ],
          [
            "급여지급",
            "매달 사원에게 지급"
          ],
          [
            "지급변경이력",
            "변경 때마다 쌓임"
          ]
        ]
      }
    ]
  },
  {
    "id": 10454,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 5,
    "title": "아래 ERD 를 '고객은 서비스를 하나만 계약할 수 있고, 한 서비스는 여러 고객이 계약할 수 있다' 는 규칙에 맞게 고치는 방법으로 가장 적절한 것은?",
    "options": [
      "고객에 서비스ID 를 외래키로 두고 계약 엔터티를 없앤다 (계약일자는 고객으로 옮긴다).",
      "계약의 주식별자에 계약일자를 추가한다.",
      "서비스에 고객ID 를 외래키로 둔다.",
      "서비스와 계약의 관계를 1:1 로 바꾼다."
    ],
    "correctIndex": 0,
    "explanation": "지금 모델은 계약의 주식별자가 (고객ID, 서비스ID) 라 한 고객이 서로 다른 서비스와 계약을 여러 건 맺을 수 있는 M:N 구조다. 규칙대로라면 고객 쪽이 N, 서비스 쪽이 1 인 1:N 관계이므로, N 쪽인 고객에 서비스ID 를 외래키로 두면 고객 한 명당 서비스가 하나로 고정된다(①). 계약 엔터티를 남기더라도 주식별자를 고객ID 하나로 줄이면 같은 효과가 난다. ② 계약일자를 주식별자에 더하면 같은 서비스도 날짜만 다르면 또 계약할 수 있어 제약이 오히려 느슨해진다. ③ 서비스에 고객ID 를 두면 서비스 하나에 고객이 한 명만 연결되어 '여러 고객이 계약할 수 있다' 는 규칙에 어긋난다. ④ 서비스와 계약을 1:1 로 바꾸면 서비스마다 계약이 한 건뿐이라 역시 여러 고객이 같은 서비스를 계약할 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "현재 모델: 고객·서비스·계약 ERD",
        "mermaid": "erDiagram\n    고객 ||--o{ 계약 : \"체결\"\n    서비스 ||--o{ 계약 : \"대상\"\n    고객 {\n        string 고객ID PK\n        string 고객명\n    }\n    서비스 {\n        string 서비스ID PK\n        string 서비스명\n    }\n    계약 {\n        string 고객ID PK,FK\n        string 서비스ID PK,FK\n        date 계약일자\n    }"
      }
    ]
  },
  {
    "id": 10455,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 6,
    "title": "[고객] 엔터티의 속성을 특성에 따라 바르게 분류한 것은?",
    "options": [
      "고객번호-기본, 가입일자-설계, 누적주문금액-파생",
      "고객번호-설계, 가입일자-파생, 누적주문금액-기본",
      "고객번호-파생, 가입일자-기본, 누적주문금액-설계",
      "고객번호-설계, 가입일자-기본, 누적주문금액-파생"
    ],
    "correctIndex": 3,
    "explanation": "속성은 특성에 따라 기본 속성(업무에서 바로 생기는 값), 설계 속성(모델링을 위해 새로 만들거나 코드화한 값), 파생 속성(다른 속성으로 계산한 값)으로 나눈다. 고객번호는 업무에 원래 있던 값이 아니라 식별을 위해 시스템이 부여한 일련번호라 설계 속성이다. 가입일자는 가입할 때 생기는 값을 그대로 적으므로 기본 속성이다. 누적주문금액은 주문 금액을 더해 얻으므로 파생 속성이다. 정답은 ④번이다. 파생 속성은 원본(주문)이 바뀔 때마다 다시 맞춰야 하므로 꼭 필요한 경우에만 둔다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "고객 속성",
        "headers": [
          "속성",
          "값이 정해지는 방식"
        ],
        "rows": [
          [
            "고객번호",
            "시스템이 일련번호로 부여"
          ],
          [
            "가입일자",
            "가입할 때 그대로 기록"
          ],
          [
            "누적주문금액",
            "주문 금액을 모두 더함"
          ]
        ]
      }
    ]
  },
  {
    "id": 10456,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 7,
    "title": "아래 식별자 분류 기준 ㉠~㉢ 에 해당하는 식별자를 올바르게 짝지은 것은?",
    "options": [
      "㉠ 본질식별자·인조식별자 / ㉡ 주식별자·보조식별자 / ㉢ 내부식별자·외부식별자",
      "㉠ 단일식별자·복합식별자 / ㉡ 본질식별자·인조식별자 / ㉢ 주식별자·보조식별자",
      "㉠ 내부식별자·외부식별자 / ㉡ 단일식별자·복합식별자 / ㉢ 본질식별자·인조식별자",
      "㉠ 주식별자·보조식별자 / ㉡ 내부식별자·외부식별자 / ㉢ 단일식별자·복합식별자"
    ],
    "correctIndex": 3,
    "explanation": "식별자는 대표성 여부에 따라 주식별자와 보조식별자로, 엔터티 내에서 스스로 만들어지는지 여부에 따라 내부식별자와 외부식별자(다른 엔터티로부터 상속받은 FK)로, 주식별자를 구성하는 속성의 개수에 따라 단일식별자와 복합식별자로 나눈다. 이 밖에 업무에 원래 존재하는 속성인지 여부로 본질식별자와 인조식별자를 구분한다. ① 은 ㉠ 에 본질·인조를, ② 는 ㉠ 에 단일·복합을, ③ 은 ㉠ 에 내부·외부를 짝지어 기준이 어긋난다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 엔터티를 대표하는 식별자인지 여부에 따른 분류\n㉡ 엔터티 내에서 스스로 만들어지는지 여부에 따른 분류\n㉢ 주식별자를 구성하는 속성의 개수에 따른 분류"
      }
    ]
  },
  {
    "id": 10457,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 8,
    "title": "아래 주문상세 데이터를 보고 주식별자를 정한 사례 중 적절하지 않은 것은?",
    "options": [
      "사원 엔터티에서 업무에서 늘 쓰는 사번을 주식별자로 정했다.",
      "주문상세를 확실히 구별하려고 주문번호 + 상품번호 + 수량 + 단가 + 주문일시 를 주식별자로 정했다.",
      "부서명은 조직 개편 때 바뀌므로 부서코드를 주식별자로 정했다.",
      "자연 키 조합이 길어 순번 인조식별자를 주식별자로 두고, 원래 조합에는 유일 제약을 걸었다."
    ],
    "correctIndex": 1,
    "explanation": "주식별자는 인스턴스를 구별할 수 있는 최소한의 속성으로 정해야 한다(최소성). 표에서 보듯 주문번호 + 상품번호 만으로 모든 행이 구별되므로, 수량·단가·주문일시까지 넣은 ② 는 최소성을 어긴 것이다. 정답은 ②번이다. ① 업무에서 늘 쓰는 사번은 대표성이 있어 좋은 주식별자다. ③ 바뀔 수 있는 부서명 대신 변하지 않는 부서코드를 고른 것은 불변성을 지킨 것이다. ④ 자연 키가 길면 인조식별자를 쓰고 원래 조합에 유일 제약을 걸어 중복을 막는 것이 일반적인 방법이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문상세 (예시 데이터)",
        "headers": [
          "주문번호",
          "상품번호",
          "수량",
          "단가"
        ],
        "rows": [
          [
            "A001",
            "P10",
            "2",
            "15000"
          ],
          [
            "A001",
            "P20",
            "1",
            "8000"
          ],
          [
            "A002",
            "P10",
            "1",
            "15000"
          ],
          [
            "A003",
            "P30",
            "3",
            "4000"
          ],
          [
            "A003",
            "P10",
            "1",
            "15000"
          ]
        ]
      }
    ]
  },
  {
    "id": 10458,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 9,
    "title": "아래 회원 테이블에서 이메일과 닉네임을 각각 주식별자로 쓸 수 없는 이유(어긴 특성)로 옳은 것은? (순서대로)",
    "options": [
      "존재성, 유일성",
      "유일성, 존재성",
      "최소성, 불변성",
      "존재성, 최소성"
    ],
    "correctIndex": 0,
    "explanation": "주식별자는 모든 인스턴스를 구별해야 하고(유일성), 값이 반드시 있어야 하며(존재성), 필요한 속성만으로 이뤄지고(최소성), 값이 바뀌지 않아야 한다(불변성). 이메일은 M2 처럼 값이 없는 회원이 있어 존재성을 어기고, 닉네임은 M1 과 M3 이 둘 다 Kim 이라 유일성을 어긴다. 정답은 ①번이다. ② 는 두 칼럼의 문제를 바꿔 본 것이고, ③·④ 의 최소성은 칼럼 하나짜리 식별자에서는 문제가 되지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "회원번호",
          "이메일",
          "닉네임"
        ],
        "rows": [
          [
            "M1",
            "a@x.kr",
            "Kim"
          ],
          [
            "M2",
            "NULL",
            "Lee"
          ],
          [
            "M3",
            "c@x.kr",
            "Kim"
          ]
        ]
      }
    ]
  },
  {
    "id": 10459,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "1과목",
    "number": 10,
    "title": "[고객] 엔터티에 주소를 둘 때, 하나의 속성으로 둘지 시·구·상세주소로 나눌지 정하는 기준으로 가장 적절한 것은?",
    "options": [
      "속성은 글자 단위까지 쪼갤 수 있으면 쪼개야 하므로 항상 B 로 한다.",
      "인스턴스 수를 줄이기 위해 항상 A 로 한다.",
      "업무에서 시·구 단위로 조회하거나 집계하면 B, 주소를 통째로만 쓰면 A 로 한다.",
      "다른 엔터티와 관계를 맺으려면 반드시 B 로 나눠야 한다."
    ],
    "correctIndex": 2,
    "explanation": "속성은 업무에서 관리하려는, 의미상 더 나눌 필요가 없는 최소 데이터 단위다. 어디까지가 최소 단위인지는 업무가 정한다. 구별 고객 수를 집계하거나 시 단위로 배송 지역을 고른다면 시·구가 각각 의미 있는 단위이므로 나누고, 배송지로 통째로만 쓴다면 주소 하나가 최소 단위다. 정답은 ③번이다. ① 업무에 의미 없는 단위까지 쪼개면 관리만 복잡해진다. ② 속성을 나누는 것은 인스턴스 수와 관계없다. ④ 관계는 식별자로 맺으며 주소를 나누는 것과 관계없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주소 설계안",
        "headers": [
          "설계안",
          "속성"
        ],
        "rows": [
          [
            "A",
            "주소"
          ],
          [
            "B",
            "시, 구, 상세주소"
          ]
        ]
      }
    ]
  },
  {
    "id": 10460,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 11,
    "title": "계좌 1번의 잔액이 100 으로 COMMIT 되어 있다. 두 세션이 아래 순서로 실행할 때 세션 B 가 조회한 ㉠, ㉡, ㉢ 의 값으로 옳은 것은? (기본 격리 수준)",
    "options": [
      "100, 200, 200",
      "200, 200, 300",
      "100, 200, 300",
      "200, 200, 200"
    ],
    "correctIndex": 0,
    "explanation": "트랜잭션의 고립성 때문에, 한 트랜잭션이 바꾸고 아직 COMMIT 하지 않은 값은 다른 트랜잭션에서 보이지 않는다. 그래서 ㉠ 은 COMMIT 전이라 기존 값 100 이다. A 가 COMMIT 하면 변경이 확정되어 ㉡ 은 200 이다. 그 뒤 A 가 300 으로 바꿨다가 ROLLBACK 했으므로 300 은 없던 일이 되고 ㉢ 은 200 이다. 정답은 ①번이다. ② 는 COMMIT 전 값도 보인다고 본 것, ③ 은 ROLLBACK 한 값이 남는다고 본 것, ④ 는 COMMIT 전 변경이 다른 세션에 보인다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "실행 순서",
        "headers": [
          "순서",
          "세션 A",
          "세션 B"
        ],
        "rows": [
          [
            "1",
            "UPDATE 잔액 = 200",
            ""
          ],
          [
            "2",
            "",
            "SELECT → ㉠"
          ],
          [
            "3",
            "COMMIT",
            ""
          ],
          [
            "4",
            "",
            "SELECT → ㉡"
          ],
          [
            "5",
            "UPDATE 잔액 = 300",
            ""
          ],
          [
            "6",
            "ROLLBACK",
            ""
          ],
          [
            "7",
            "",
            "SELECT → ㉢"
          ]
        ]
      }
    ]
  },
  {
    "id": 10461,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 12,
    "title": "아래 일자별 매출 데이터에 대한 누적합 쿼리 중 \"일자별\" 누적합을 얻을 수 없는 것은?",
    "options": [
      "SUM(금액) OVER (ORDER BY 일자)",
      "SUM(금액) OVER (ORDER BY 일자 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
      "SUM(금액) OVER (ORDER BY 일자 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
      "서브쿼리를 이용한 일자별 누적합 계산"
    ],
    "correctIndex": 1,
    "explanation": "같은 일자(2023-11-02)가 두 행이다. ROWS 는 행 단위로 누적해 100, 250, 500, 600 이 되므로 같은 일자인데 누적값이 250 과 500 으로 갈린다. 일자별 누적합을 보려면 같은 일자를 한 묶음으로 더하는 RANGE 를 써야 하고, 이때 결과는 100, 500, 500, 600 이다. 그래서 ② 가 일자별 누적합을 얻을 수 없다. ① 은 범위를 생략하면 기본값이 RANGE 라 일자별 누적이 되고, ③ 은 RANGE 를 직접 쓴 것이며, ④ 서브쿼리로도 같은 일자를 묶어 누적할 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블 (일자별 매출)",
        "headers": [
          "일자",
          "금액"
        ],
        "rows": [
          [
            "2023-11-01",
            "100"
          ],
          [
            "2023-11-02",
            "150"
          ],
          [
            "2023-11-02",
            "250"
          ],
          [
            "2023-11-03",
            "100"
          ]
        ]
      }
    ]
  },
  {
    "id": 10462,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 13,
    "title": "아래 사원 테이블에 SQL 을 실행했을 때 출력되는 급여의 순서로 옳은 것은?",
    "options": [
      "NULL, 300, 200, 100",
      "100, NULL, 300, 200",
      "100, 300, NULL, 200",
      "300, NULL, 200, 100"
    ],
    "correctIndex": 2,
    "explanation": "NULLS FIRST·NULLS LAST 는 정렬 기준마다 따로 붙여 NULL 의 위치를 정한다. 먼저 부서 오름차순에 NULLS FIRST 라 부서가 NULL 인 행(급여 100)이 맨 앞, 그다음 A, B 순서다. A 안에서는 급여 내림차순인데 NULLS LAST 라 300 다음에 NULL 이 온다. 그래서 100, 300, NULL, 200 이다. 정답은 ③번이다. ① 은 급여만으로 정렬한 것, ② 는 NULLS LAST 를 놓쳐 내림차순에서 NULL 을 앞에 둔 것, ④ 는 부서의 NULLS FIRST 를 놓친 것이다.",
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
            "A",
            "NULL"
          ],
          [
            "A",
            "300"
          ],
          [
            "B",
            "200"
          ],
          [
            "NULL",
            "100"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 부서, 급여\nFROM   사원\nORDER  BY 부서 NULLS FIRST,\n          급여 DESC NULLS LAST;"
      }
    ]
  },
  {
    "id": 10463,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 14,
    "title": "user1 과 user2 가 아래 순서로 SQL 을 실행했다. user2 의 ㉠~㉣ 중 오류가 발생하는 것만 모두 고른 것은? (Oracle 기준, 동의어가 없는 상태에서 시작)",
    "options": [
      "㉠",
      "㉠, ㉢",
      "㉢",
      "㉠, ㉢, ㉣"
    ],
    "correctIndex": 1,
    "explanation": "다른 사용자의 테이블은 권한이 있어도 '소유자.테이블명' 으로 불러야 한다. 그래서 ㉠ 은 user2 자신의 T1 을 찾다가 테이블이 없다는 오류가 나고, ㉡ 은 조회된다. user1 이 준 권한은 SELECT 뿐이라 INSERT 하는 ㉢ 은 권한 부족 오류다. 공용 동의어 T1 을 만든 뒤에는 소유자 이름 없이 T1 만 써도 user1.T1 을 가리켜 ㉣ 은 조회된다. 정답은 ②번이다. ① 은 SELECT 권한으로 INSERT 도 된다고 본 것, ③ 은 소유자 이름 없이도 남의 테이블을 찾는다고 본 것, ④ 는 동의어가 있어도 소유자 이름이 필요하다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- user1\nCREATE TABLE T1 (C NUMBER);\nGRANT SELECT ON T1 TO user2;\n\n-- user2\nSELECT * FROM T1;               -- ㉠\nSELECT * FROM user1.T1;         -- ㉡\nINSERT INTO user1.T1\nVALUES (1);                     -- ㉢\n\n-- DBA\nCREATE PUBLIC SYNONYM T1\n  FOR user1.T1;\n\n-- user2\nSELECT * FROM T1;               -- ㉣"
      }
    ]
  },
  {
    "id": 10464,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 15,
    "title": "아래 T 테이블에 대한 NTILE(3) 윈도우 함수의 결과로 옳은 것은?",
    "options": [
      "1,1,1,2,2,2,3,3",
      "1,1,2,2,3,3,3,3",
      "1,2,3,1,2,3,1,2",
      "3,3,3,2,2,2,1,1"
    ],
    "correctIndex": 0,
    "explanation": "NTILE(3) 은 정렬된 8행을 3개 그룹으로 최대한 고르게 나누고, 나누어떨어지지 않는 나머지는 앞 그룹부터 1행씩 더 준다. 8 = 3 + 3 + 2 이므로 1,1,1,2,2,2,3,3 이다(①). ② 는 나머지를 뒤에 몰았고, ③ 은 순서대로 돌아가며 배정했으며, ④ 는 역순이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "COL1",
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
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COL1,\n       NTILE(3) OVER (ORDER BY COL1)\n         AS GRP\nFROM   T;"
      }
    ]
  },
  {
    "id": 10465,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 16,
    "title": "아래 T 테이블에 SQL 을 실행했다. 'GROUPING_ID 가 2 이고 B 가 1 인 행의 SUM(V), GROUPING_ID 가 1 또는 2 인 행의 수, GROUPING_ID 가 3 인 행의 SUM(V)' 를 차례대로 나열한 것은?",
    "options": [
      "40, 4, 65",
      "45, 3, 65",
      "45, 4, 65",
      "15, 4, 65"
    ],
    "correctIndex": 2,
    "explanation": "GROUPING_ID(A, B) 는 GROUPING(A) 를 2 의 자리, GROUPING(B) 를 1 의 자리로 놓은 이진수다. 집계되어 사라진 칼럼이 1 이 된다. 그래서 (A, B) 상세 행은 0, A 별 소계(B 가 사라짐)는 1, B 별 소계(A 가 사라짐)는 2, 전체 합계는 3 이다. GID 2 는 B 별 소계라 B = 1 행은 A 와 상관없이 10 + 30 + 5 = 45 다. GID 1 은 A 별 소계 X·Y 2행, GID 2 는 B 별 소계 1·2 2행이라 합해서 4행이다. GID 3 은 전체 합계 65 다. 정답은 ③번이다. ① 은 B = 1 소계에서 같은 조합(X, 1)의 두 번째 행 5 를 빠뜨린 것이고, ② 는 GID 1 과 2 를 한쪽만 센 것, ④ 는 GID 2 를 (X, 1) 상세 행으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "A",
          "B",
          "V"
        ],
        "rows": [
          [
            "X",
            "1",
            "10"
          ],
          [
            "X",
            "2",
            "20"
          ],
          [
            "Y",
            "1",
            "30"
          ],
          [
            "X",
            "1",
            "5"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A, B, SUM(V),\n       GROUPING_ID(A, B) AS GID\nFROM T\nGROUP BY CUBE(A, B);"
      }
    ]
  },
  {
    "id": 10466,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 17,
    "title": "아래 판매 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 결과로 옳은 것은? (㉡ 은 ID 순)",
    "options": [
      "㉠ 25, 0, NULL, 20, NULL\n㉡ 25, NULL, NULL, 20, NULL\n㉢ 22.5",
      "㉠ 오류\n㉡ 25, 0, NULL, 20, NULL\n㉢ 9",
      "㉠ 오류\n㉡ 25, NULL, NULL, 20, NULL\n㉢ 9",
      "㉠ 오류\n㉡ 25, NULL, NULL, 20, NULL\n㉢ 22.5"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 은 ID 2 의 50 / 0 에서 0 으로 나누기 오류가 나 문장 전체가 실패한다(ORA-01476). ㉡ NULLIF(수량, 0) 은 수량이 0 이면 NULL 을 돌려준다. ID 1 은 25, ID 2 는 50 / NULL 이라 NULL, ID 3 은 수량이 NULL 이라 NULL, ID 4 는 20, ID 5 는 금액이 NULL 이라 NULL 이다. ㉢ AVG 는 NULL 을 빼고 25 와 20 만으로 평균을 내 22.5 다. 정답은 ④번이다. ① 은 0 으로 나누면 0 이 된다고 보았다. ② 는 NULLIF 가 0 을 그대로 둔다고 보았다. ③ 은 AVG 가 NULL 행까지 5 로 나눈다고 보았다. PostgreSQL 16 에서 ㉠ 은 division by zero 오류, ㉡ 25, NULL, NULL, 20, NULL, ㉢ 22.5 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "판매",
        "headers": [
          "ID",
          "금액",
          "수량"
        ],
        "rows": [
          [
            "1",
            "100",
            "4"
          ],
          [
            "2",
            "50",
            "0"
          ],
          [
            "3",
            "30",
            "NULL"
          ],
          [
            "4",
            "60",
            "3"
          ],
          [
            "5",
            "NULL",
            "2"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 금액 / 수량 FROM 판매;\n-- ㉡\nSELECT 금액 / NULLIF(수량, 0)\nFROM   판매\nORDER  BY ID;\n-- ㉢\nSELECT AVG(금액 / NULLIF(수량, 0))\nFROM   판매;"
      }
    ]
  },
  {
    "id": 10467,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 18,
    "title": "아래 T 테이블에 SQL ㉠, ㉡ 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "㉠ = 130, ㉡ = 130 (두 SQL 의 결과가 동일하다)",
      "㉠ = 30, ㉡ = 130",
      "㉠ = 130, ㉡ = NULL (㉡ 은 NULL 행이 섞여 결과가 NULL 이 된다)",
      "㉠ 과 ㉡ 모두 NULL 이 반환된다."
    ],
    "correctIndex": 1,
    "explanation": "NULL 포함 행은 + 연산 전체가 NULL 이 되어 ㉠ 에는 반영되지 않는다. ㉡ 은 컬럼별로 NULL 을 제외한 SUM 을 수행한다. ① 은 행 안의 덧셈도 NULL 을 건너뛴다고 본 결과, ③ 은 거꾸로 컬럼별 SUM 이 NULL 이 된다고 본 결과, ④ 는 둘 다 NULL 로 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "A",
          "B",
          "C",
          "D"
        ],
        "rows": [
          [
            "10",
            "NULL",
            "NULL",
            "20"
          ],
          [
            "NULL",
            "10",
            "20",
            "NULL"
          ],
          [
            "30",
            "NULL",
            "10",
            "NULL"
          ],
          [
            "4",
            "6",
            "10",
            "10"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT SUM(A + B + C + D)\nFROM   T;\n-- ㉡\nSELECT SUM(A) + SUM(B)\n     + SUM(C) + SUM(D)\nFROM   T;"
      }
    ]
  },
  {
    "id": 10468,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 19,
    "title": "아래 TAB1 테이블에 대한 ㉠~㉣ 의 결과 행 수를 차례로 나열한 것은?",
    "options": [
      "1, 0, 0, 1",
      "1, 1, 1, 1",
      "0, 0, 0, 1",
      "1, 0, 1, 1"
    ],
    "correctIndex": 0,
    "explanation": "COL2 > 9 인 행은 없다. ㉠ 은 GROUP BY 없는 집계라 대상 행이 없어도 한 행을 돌려준다. MAX 가 NULL 이라 NVL 로 'X' 가 나와 1행이다. ㉡ 은 GROUP BY 가 있어 만들어질 그룹이 없으므로 0행이다. ㉢ 은 GROUP BY 없이 HAVING 만 쓰면 테이블 전체가 한 그룹이 되는데, COUNT(*) = 2 라 HAVING 조건이 거짓이어서 그 한 그룹도 빠져 0행이다. ㉣ 은 ㉠ 과 같은 이유로 0 이 담긴 1행이다. 정답은 ①번이다. ② 는 NVL 을 쓰면 언제나 한 행이 나온다고 본 값이다. ③ 은 대상 행이 없으면 NVL(MAX) 도 행이 없다고 생각하면 나오는 값이다. ④ 는 GROUP BY 가 없으면 HAVING 이 무시된다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1",
        "headers": [
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "A",
            "5"
          ],
          [
            "B",
            "7"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT NVL(MAX(COL1), 'X') FROM TAB1\nWHERE  COL2 > 9;\n-- ㉡\nSELECT NVL(MAX(COL1), 'X') FROM TAB1\nWHERE  COL2 > 9\nGROUP BY COL1;\n-- ㉢\nSELECT NVL(MAX(COL1), 'X') FROM TAB1\nHAVING COUNT(*) > 9;\n-- ㉣\nSELECT COUNT(*) FROM TAB1\nWHERE  COL2 > 9;"
      }
    ]
  },
  {
    "id": 10469,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 20,
    "title": "아래 TAB1 에 데이터가 들어 있을 때 오류 없이 실행되는 DDL 은? (Oracle 기준)",
    "options": [
      "ALTER TABLE TAB1 MODIFY COL1 VARCHAR2(10);",
      "ALTER TABLE TAB1 MODIFY COL2 NUMBER;",
      "ALTER TABLE TAB1 MODIFY COL3 TIMESTAMP;",
      "ALTER TABLE TAB1 MODIFY COL4 NUMBER;"
    ],
    "correctIndex": 2,
    "explanation": "Oracle 에서는 데이터가 들어 있는 컬럼의 데이터 타입을 다른 계열로 바꿀 수 없다(\"컬럼이 비어 있어야 한다\" 오류). ① COL1 NUMBER → VARCHAR2, ② COL2 VARCHAR2 → NUMBER, ④ COL4 VARCHAR2 → NUMBER 는 모두 값이 들어 있는 상태에서 타입을 바꾸므로 오류다. ④ 는 값(12345, 45677)이 숫자처럼 보여도 마찬가지다. ③ DATE → TIMESTAMP 는 날짜 값을 그대로 담을 수 있는 같은 계열 확장이라 데이터가 있어도 허용된다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE TAB1 (\n  COL1 NUMBER,\n  COL2 VARCHAR2(10) DEFAULT '000',\n  COL3 DATE,\n  COL4 VARCHAR2(10));"
      },
      {
        "type": "table",
        "caption": "TAB1",
        "headers": [
          "COL1",
          "COL2",
          "COL3",
          "COL4"
        ],
        "rows": [
          [
            "1",
            "000",
            "2025-01-02",
            "12345"
          ],
          [
            "2",
            "000",
            "2025-03-05",
            "45677"
          ]
        ]
      }
    ]
  },
  {
    "id": 10470,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 21,
    "title": "아래 SQL 의 결과로 옳은 것은?",
    "options": [
      "1",
      "2",
      "0",
      "NULL"
    ],
    "correctIndex": 1,
    "explanation": "NOT EXISTS 는 T1 의 행마다 서브쿼리를 실행해 짝이 한 건도 없으면 참이다. 10 과 30 은 T2 에 같은 값이 있어 빠진다. 20 은 짝이 없어 남는다. T1 의 NULL 행은 T1.COL1 = T2.COL1 이 어떤 행과도 참이 되지 않아(NULL 비교는 UNKNOWN) 서브쿼리 결과가 0건이므로 NOT EXISTS 가 참이 되어 남는다. 그래서 2 다(②). ① 1 은 T1 의 NULL 행이 빠진다고 본 값, ③ 0 은 NOT IN 처럼 T2 의 NULL 때문에 전부 탈락한다고 본 값(NOT IN 이었다면 실제로 0), ④ COUNT 는 행이 없어도 NULL 이 아니라 숫자를 돌려준다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1 테이블",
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
            "20",
            "나"
          ],
          [
            "3",
            "NULL",
            "다"
          ],
          [
            "4",
            "30",
            "라"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2 테이블",
        "headers": [
          "ID",
          "COL1",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "10",
            "갑"
          ],
          [
            "2",
            "NULL",
            "을"
          ],
          [
            "3",
            "30",
            "병"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*) FROM T1\nWHERE NOT EXISTS\n      (SELECT 'X' FROM T2\n        WHERE T1.COL1 = T2.COL1);"
      }
    ]
  },
  {
    "id": 10471,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 22,
    "title": "Oracle 에서 다음 SQL ㉠~㉣ 중 실행 시 오류가 나는 것만 모두 고른 것은?",
    "options": [
      "㉢",
      "㉢, ㉣",
      "㉡, ㉢",
      "㉡, ㉢, ㉣"
    ],
    "correctIndex": 1,
    "explanation": "산술 연산에 NULL 이 하나라도 섞이면 결과는 NULL 이다. ㉠ 은 NULL 이다. ㉡ 도 피제수가 NULL 이라 나누기를 따지기 전에 결과가 NULL 이 되고, 0 으로 나누기 오류가 나지 않는다. ㉢ 은 숫자를 0 으로 나누므로 오류(제수가 0)다. ㉣ 은 NVL 로 NULL 이 먼저 0 으로 바뀐 뒤 0 / 0 을 계산하게 되어 오류가 난다. 정답은 ②번이다. ① 은 NVL 을 거친 값도 NULL 처럼 넘어간다고 본 것이고, ③ 과 ④ 는 NULL 을 0 으로 나눌 때도 오류가 난다고 본 것이다. 0 으로 나누기를 피하려면 제수에 NULLIF(제수, 0) 을 써서 NULL 로 바꾼다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 10 / NULL FROM DUAL;\n-- ㉡\nSELECT NULL / 0 FROM DUAL;\n-- ㉢\nSELECT 10 / 0 FROM DUAL;\n-- ㉣\nSELECT NVL(NULL, 0) / 0\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 10472,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 23,
    "title": "아래 T 테이블에 대한 SQL 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "AND 가 OR 보다 먼저 묶이므로 조건은 (NOT (COL1 = 'CPG' OR COL2 <= 10) AND COL1 <> 'XYZ') OR COL2 IS NULL 이다. NOT (…) 이 참이려면 COL1 이 CPG 가 아니고 COL2 가 10 보다 커야 한다. 여기에 맞는 행은 (NULL, 15)·(XYZ, 30)·(ABC, 12) 후보인데, (XYZ, 30) 은 COL1 <> 'XYZ' 에서 빠진다. (NULL, 15) 는 COL1 = 'CPG' 가 UNKNOWN 이라 NOT 을 붙여도 UNKNOWN 이고, COL1 <> 'XYZ' 도 UNKNOWN 이라 빠진다. 그래서 앞쪽 묶음은 (ABC, 12) 한 행이다. 뒤의 OR COL2 IS NULL 로 (ABC, NULL) 이 더해진다. 이 행은 앞쪽 묶음이 UNKNOWN 이지만 OR 의 한쪽이 참이면 참이다. 모두 2건, 정답은 ④번이다. ① 1 은 OR 를 먼저 묶어 NOT (…) AND (COL1 <> 'XYZ' OR COL2 IS NULL) 로 읽은 값이다. ② 3 은 COL1 이 NULL 인 (NULL, 15) 도 'CPG' 나 'XYZ' 가 아니니 참이라고 본 값이다. ③ 4 는 NOT (A OR B) 를 NOT A OR NOT B 로 잘못 풀어 COL1 <> 'CPG' OR COL2 > 10 으로 계산한 값이다.",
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
            "CPG",
            "5"
          ],
          [
            "CPG",
            "20"
          ],
          [
            "ABC",
            "3"
          ],
          [
            "XYZ",
            "8"
          ],
          [
            "NULL",
            "15"
          ],
          [
            "ABC",
            "NULL"
          ],
          [
            "XYZ",
            "30"
          ],
          [
            "ABC",
            "12"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   T\nWHERE  NOT (COL1 = 'CPG'\n            OR COL2 <= 10)\nAND    COL1 <> 'XYZ'\nOR     COL2 IS NULL;"
      }
    ]
  },
  {
    "id": 10473,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 24,
    "title": "아래 세 테이블에 SQL 을 실행했을 때 결과(CNT, SA, SC)로 옳은 것은?",
    "options": [
      "3, 4, 9",
      "3, 1, 9",
      "5, 6, 9",
      "1, 1, 1"
    ],
    "correctIndex": 1,
    "explanation": "조인은 왼쪽부터 차례로 처리한다. 먼저 T1 LEFT JOIN T2 는 (A 1, B 1), (A 2, B 2), (A 3, B NULL) 이다. 여기에 T3 를 RIGHT JOIN 하면 T3 의 행이 기준이 되고, 조건은 B.C1 = C.C1 이다. C 1 은 B 1 과 맞아 (1, 1, 1) 이 된다. C 3 은 앞 결과에서 B 가 3 인 행이 없다. A 3 인 행은 B 가 NULL 이라 짝이 되지 못하므로 (NULL, NULL, 3) 으로 남는다. C 5 도 짝이 없어 (NULL, NULL, 5) 다. A 2 인 행은 T3 에 맞는 값이 없어 RIGHT JOIN 에서 사라진다. 3행이고 SUM(A.C1) = 1, SUM(C.C1) = 1 + 3 + 5 = 9 다. 정답은 ②번이다. ① 은 C 3 이 A 3 과 맞는다고 보았지만 조건은 A 가 아니라 B 와 비교한다. ③ 은 RIGHT JOIN 뒤에도 앞의 왼쪽 행이 모두 남는다고 본 FULL JOIN 의 결과다. ④ 는 두 조인을 모두 INNER JOIN 으로 본 결과다. PostgreSQL 16 에서 실행한 결과도 3, 1, 9 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "C1",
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "C1",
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
            "4",
            "다",
            "3"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T3",
        "headers": [
          "C1",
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
            "3",
            "나",
            "2"
          ],
          [
            "5",
            "다",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)  AS CNT,\n       SUM(A.C1) AS SA,\n       SUM(C.C1) AS SC\nFROM   T1 A\nLEFT  OUTER JOIN T2 B\n  ON   A.C1 = B.C1\nRIGHT OUTER JOIN T3 C\n  ON   B.C1 = C.C1;"
      }
    ]
  },
  {
    "id": 10474,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 25,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준, 문자 집합 AL32UTF8 에서 한글 한 글자는 3바이트)",
    "options": [
      "나다, 3, 6, 110",
      "가나, 3, 9, 110",
      "나다, 3, 9, 110",
      "나다, 9, 9, 100"
    ],
    "correctIndex": 2,
    "explanation": "SUBSTR 과 LENGTH 는 바이트가 아니라 글자 단위로 센다. A 는 2번째 글자부터 2글자인 '나다', B 는 3글자라 3 이다. LENGTHB 는 바이트 수를 세므로 한글 3글자 × 3바이트 = 9 다. ROUND(109, -1) 은 일의 자리 9 에서 반올림해 110 이다. 정답은 ③번이다. ① 은 한글을 2바이트로 본 것, ② 는 시작 위치를 0 부터 센 것, ④ 는 LENGTH 도 바이트로 세고 -1 자리를 버림으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SUBSTR('가나다라', 2, 2) AS A,\n       LENGTH('가나다')       AS B,\n       LENGTHB('가나다')      AS C,\n       ROUND(109, -1)         AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10475,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 26,
    "title": "아래 TAB1 테이블에 대해 INSERT FIRST 를 수행한 뒤 T1, T2, T3, T4 의 행 수로 옳은 것은? (T1~T4 는 TAB1 과 구조가 같은 빈 테이블)",
    "options": [
      "T1 = 2, T2 = 1, T3 = 2, T4 = 1",
      "T1 = 2, T2 = 2, T3 = 4, T4 = 1",
      "T1 = 2, T2 = 1, T3 = 2, T4 = 0",
      "T1 = 2, T2 = 1, T3 = 1, T4 = 2"
    ],
    "correctIndex": 0,
    "explanation": "INSERT FIRST 는 위에서부터 WHEN 을 차례로 따져 처음 참이 되는 절 하나만 실행하고, 참인 절이 하나도 없을 때만 ELSE 를 실행한다. NULL 과의 비교는 UNKNOWN 이라 참이 아니므로 다음 WHEN 으로 넘어간다. 행별로 보면 (1, A) 는 1 >= 4 가 거짓, C2 = 'A' 가 참이라 T2. (2, B) 는 앞의 두 조건이 거짓이고 2 >= 2 가 참이라 T3. (4, NULL) 과 (5, A) 는 첫 WHEN 이 참이라 T1 이다(5 는 C2 = 'A' 도 참이지만 FIRST 라 무시). (NULL, C) 는 세 조건이 모두 참이 아니라 ELSE 로 T4. (3, NULL) 은 C2 = 'A' 가 UNKNOWN 이라 넘어가고 3 >= 2 가 참이라 T3 이다. 따라서 T1 = 2, T2 = 1, T3 = 2, T4 = 1 이다(①). ② 는 참인 WHEN 을 모두 실행하는 INSERT ALL 의 결과(4 는 T1·T3, 5 는 T1·T2·T3)이고, ③ 은 C1 이 NULL 인 행은 ELSE 에도 들어가지 않는다고 본 값, ④ 는 비교 결과가 UNKNOWN 이면 곧바로 ELSE 로 간다고 보고 (3, NULL) 을 T4 에 넣은 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1 테이블",
        "headers": [
          "C1",
          "C2"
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
            "4",
            "NULL"
          ],
          [
            "5",
            "A"
          ],
          [
            "NULL",
            "C"
          ],
          [
            "3",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "INSERT FIRST\n  WHEN C1 >= 4 THEN\n    INTO T1 VALUES (C1, C2)\n  WHEN C2 = 'A' THEN\n    INTO T2 VALUES (C1, C2)\n  WHEN C1 >= 2 THEN\n    INTO T3 VALUES (C1, C2)\n  ELSE\n    INTO T4 VALUES (C1, C2)\nSELECT C1, C2 FROM TAB1;"
      }
    ]
  },
  {
    "id": 10476,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 27,
    "title": "'팀이 A 또는 B 이면서 키가 180 이상인 선수' 를 찾으려고 아래 SQL ㉠~㉣ 을 작성했다. 각 SQL 로 조회되는 행 수를 차례대로 나열한 것은?",
    "options": [
      "2, 2, 2, 2",
      "3, 2, 2, 2",
      "3, 2, 2, 4",
      "3, 3, 2, 2"
    ],
    "correctIndex": 1,
    "explanation": "논리 연산자는 NOT → AND → OR 순서로 먼저 계산한다. ㉠ 은 AND 가 먼저 묶여 '팀 = A' OR '(팀 = B AND 키 >= 180)' 이 된다. A 팀은 키와 상관없이 가·나 가 모두 나오고 B 팀은 라 만 나와 3행이다. ㉡ 은 괄호로 OR 를 먼저 묶어 의도대로 나·라 의 2행이다. ㉢ 의 IN 은 OR 를 괄호로 묶은 것과 같아 2행이다. ㉣ 은 NOT 이 AND 보다 먼저라 '(팀 이 C 가 아님) AND 키 >= 180' 이 되어 나·라 의 2행이다. 정답은 ②번이다. ① 은 ㉠ 도 괄호를 친 것처럼 계산한 것이고, ③ 은 ㉣ 의 NOT 이 뒤의 조건 전체에 걸려 NOT (팀 = C AND 키 >= 180) 이 된다고 보고 마 한 명만 뺀 것, ④ 는 괄호가 있어도 AND 가 먼저 계산된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "선수",
        "headers": [
          "이름",
          "팀",
          "키"
        ],
        "rows": [
          [
            "가",
            "A",
            "170"
          ],
          [
            "나",
            "A",
            "185"
          ],
          [
            "다",
            "B",
            "175"
          ],
          [
            "라",
            "B",
            "190"
          ],
          [
            "마",
            "C",
            "195"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   선수\nWHERE  팀 = 'A' OR 팀 = 'B'\nAND    키 >= 180;\n-- ㉡\nSELECT *\nFROM   선수\nWHERE  (팀 = 'A' OR 팀 = 'B')\nAND    키 >= 180;\n-- ㉢\nSELECT *\nFROM   선수\nWHERE  팀 IN ('A', 'B')\nAND    키 >= 180;\n-- ㉣\nSELECT *\nFROM   선수\nWHERE  NOT 팀 = 'C'\nAND    키 >= 180;"
      }
    ]
  },
  {
    "id": 10477,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 28,
    "title": "아래 매출 테이블에 대한 SQL 에서 (A, 2월) 행과 (B, 3월) 행의 누적 값으로 옳은 것은?",
    "options": [
      "30, 45",
      "30, 75",
      "20, 25",
      "30, 40"
    ],
    "correctIndex": 0,
    "explanation": "PARTITION BY 부서 라 누적 합은 부서마다 처음부터 다시 센다. ROWS UNBOUNDED PRECEDING 은 '파티션 첫 행부터 현재 행까지' 다. A 의 2월은 10 + 20 = 30, B 의 3월은 B 만 더해 5 + 15 + 25 = 45 다. 정답은 ①번이다. ② 는 파티션을 무시하고 A 의 값까지 이어서 더한 것, ③ 은 누적이 아닌 그 행의 금액만 본 것, ④ 는 B 3월에서 바로 앞 행과 현재 행만 더한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "매출",
        "headers": [
          "부서",
          "월",
          "금액"
        ],
        "rows": [
          [
            "A",
            "1",
            "10"
          ],
          [
            "A",
            "2",
            "20"
          ],
          [
            "B",
            "1",
            "5"
          ],
          [
            "B",
            "2",
            "15"
          ],
          [
            "B",
            "3",
            "25"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 부서, 월,\n       SUM(금액) OVER (\n         PARTITION BY 부서\n         ORDER BY 월\n         ROWS UNBOUNDED PRECEDING\n       ) AS 누적\nFROM   매출;"
      }
    ]
  },
  {
    "id": 10478,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 29,
    "title": "아래 EMP 테이블에 대한 SQL 결과에서 EMPNO 가 4 인 행의 (R1, R2, R3) 값으로 옳은 것은?",
    "options": [
      "(6, 4, 2)",
      "(6, 4, 3)",
      "(4, 4, 3)",
      "(6, 6, 3)"
    ],
    "correctIndex": 1,
    "explanation": "급여 내림차순으로 놓으면 5000(1번), 4500(5·6번), 4000(2·3번), 3000(4번), 2000(7번)이다. RANK 는 같은 값에 같은 순위를 주고 그 수만큼 다음 순위를 건너뛴다. 1, 2, 2, 4, 4, 6, 7 이 되어 4번은 6이다. DENSE_RANK 는 건너뛰지 않아 1, 2, 2, 3, 3, 4, 5 로 4번은 4다. NTILE(3) 은 7행을 세 묶음으로 나누는데 나머지 1행은 앞 묶음부터 하나씩 더 받는다. 묶음 크기는 3, 2, 2 이고, 1·5·6번이 1, 2·3번이 2, 4·7번이 3이다. 4번은 (6, 4, 3), 정답은 ②번이다. ① 은 NTILE 묶음을 3, 3, 1 로 나눠 4번을 2로 본 것이다. ③ 은 RANK 가 DENSE_RANK 처럼 건너뛰지 않는다고 생각한 것이다. ④ 는 반대로 DENSE_RANK 도 건너뛴다고 착각한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "SAL"
        ],
        "rows": [
          [
            "1",
            "5000"
          ],
          [
            "2",
            "4000"
          ],
          [
            "3",
            "4000"
          ],
          [
            "4",
            "3000"
          ],
          [
            "5",
            "4500"
          ],
          [
            "6",
            "4500"
          ],
          [
            "7",
            "2000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT EMPNO,\n  RANK() OVER (ORDER BY SAL DESC)\n    AS R1,\n  DENSE_RANK() OVER (ORDER BY SAL DESC)\n    AS R2,\n  NTILE(3) OVER (ORDER BY SAL DESC,\n                          EMPNO)\n    AS R3\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 10479,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 30,
    "title": "아래 두 테이블에 대한 ㉠~㉣ 의 결과 행 수를 차례로 나열한 것은?",
    "options": [
      "2, 2, 2, 2",
      "2, 0, 3, 3",
      "3, 0, 3, 3",
      "2, 0, 2, 3"
    ],
    "correctIndex": 1,
    "explanation": "㉠ MINUS 는 집합 연산이라 NULL 끼리를 같은 값으로 본다. T1 의 NULL 도 T2 의 NULL 과 같아서 빠지고 B, D 2행이다. ㉡ NOT IN 은 목록에 NULL 이 있어 어떤 행에서도 참이 될 수 없으므로 0행이다. ㉢ NOT EXISTS 는 = 로 비교하므로 T1 의 NULL 은 T2 의 어느 행과도 같지 않다. 그래서 NULL 도 '없는 값' 으로 남아 B, D, NULL 3행이다. ㉣ 의 LEFT JOIN 뒤 IS NULL 거르기도 같은 이유로 B, D, NULL 3행이다. 정답은 ②번이다. ① 은 네 방법이 늘 같은 결과를 낸다고 본 값이다. ③ 은 MINUS 도 NULL 을 남긴다고 생각하면 나오는 값이다. ④ 는 NOT EXISTS 가 NULL 행을 빼고 LEFT JOIN 만 남긴다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "ID",
          "COL1",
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
            "D",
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
        "caption": "T2",
        "headers": [
          "ID",
          "COL1",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "A",
            "갑"
          ],
          [
            "2",
            "C",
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
        "code": "-- ㉠\nSELECT COL1 FROM T1\nMINUS\nSELECT COL1 FROM T2;\n-- ㉡\nSELECT COL1 FROM T1\nWHERE  COL1 NOT IN (SELECT COL1\n                    FROM   T2);\n-- ㉢\nSELECT COL1 FROM T1\nWHERE  NOT EXISTS (\n         SELECT 1 FROM T2\n         WHERE  T2.COL1 = T1.COL1);\n-- ㉣\nSELECT T1.COL1\nFROM   T1 LEFT JOIN T2\n       ON T1.COL1 = T2.COL1\nWHERE  T2.COL1 IS NULL;"
      }
    ]
  },
  {
    "id": 10480,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 31,
    "title": "아래 SQL Server 스크립트를 차례로 실행했을 때(문장마다 자동 커밋) 마지막 SELECT 의 결과로 옳은 것은?",
    "options": [
      "1, 3",
      "1, 1",
      "3, 3",
      "0, NULL"
    ],
    "correctIndex": 0,
    "explanation": "VALUE 에 CHECK (VALUE >= 3) 이 걸려 있어 1, 2 를 넣는 INSERT 는 오류가 나고 3 만 들어가므로 COUNT(*) 는 1 이다. IDENTITY 값은 INSERT 를 시도할 때 먼저 하나씩 쓰이고, 그 INSERT 가 실패해도 되돌려 쓰지 않는다. 실패한 두 문장이 1, 2 를 써 버렸기 때문에 들어간 행의 MAIN 은 3 이다. 정답은 ①번이다. ② 는 실패한 INSERT 가 IDENTITY 값을 쓰지 않는다고 본 값이다. ③ 은 CHECK 를 무시하고 세 행이 모두 들어간다고 생각하면 나오는 값이다. ④ 는 한 문장이라도 실패하면 앞뒤 문장까지 모두 취소된다고 착각한 결과다. 문장마다 자동 커밋이므로 실패한 문장만 취소된다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T1 (\n  MAIN  INT IDENTITY(1,1),\n  VALUE INT CHECK (VALUE >= 3)\n);\n\nINSERT INTO T1 (VALUE) VALUES (1);\nINSERT INTO T1 (VALUE) VALUES (2);\nINSERT INTO T1 (VALUE) VALUES (3);\n\nSELECT COUNT(*), MAX(MAIN) FROM T1;"
      }
    ]
  },
  {
    "id": 10481,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 32,
    "title": "아래 T 테이블에 SQL ㉠~㉣ 을 각각 실행했을 때 조회되는 행 수를 차례대로 나열한 것은?",
    "options": [
      "2, 4, 2, 2",
      "2, 2, 2, 2",
      "2, 4, 2, 4",
      "4, 4, 2, 2"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 의 다중 칼럼 IN 은 (COL1, COL2) 쌍이 목록의 쌍과 똑같을 때만 참이라 (A, 1000), (B, 2000) 의 2행이다. ㉡ 은 두 칼럼을 따로 검사하므로 A·B 와 1000·2000 의 모든 조합, 즉 (A, 2000), (B, 1000) 까지 4행이 나온다. 다중 칼럼 IN 을 칼럼별 IN 으로 풀면 안 되는 이유다. ㉢ 은 쌍마다 AND 로 묶어 OR 로 이었으므로 ㉠ 과 같은 2행이다. ㉣ 은 괄호가 없지만 AND 가 OR 보다 먼저 계산되어 ㉢ 과 같이 묶이므로 역시 2행이다. 정답은 ①번이다. ② 는 칼럼별 IN 도 쌍으로 비교한다고 본 것이고, ③ 은 ㉣ 을 왼쪽부터 차례로 계산한 것, ④ 는 다중 칼럼 IN 도 칼럼을 따로 검사한다고 본 것이다.",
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
            "A",
            "1000"
          ],
          [
            "A",
            "2000"
          ],
          [
            "B",
            "1000"
          ],
          [
            "B",
            "2000"
          ],
          [
            "C",
            "1000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   T\nWHERE  (COL1, COL2) IN\n       (('A', 1000), ('B', 2000));\n-- ㉡\nSELECT *\nFROM   T\nWHERE  COL1 IN ('A', 'B')\nAND    COL2 IN (1000, 2000);\n-- ㉢\nSELECT *\nFROM   T\nWHERE  (COL1 = 'A' AND COL2 = 1000)\nOR     (COL1 = 'B' AND COL2 = 2000);\n-- ㉣\nSELECT *\nFROM   T\nWHERE  COL1 = 'A' AND COL2 = 1000\nOR     COL1 = 'B' AND COL2 = 2000;"
      }
    ]
  },
  {
    "id": 10482,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 33,
    "title": "T 테이블에 C 값 5, 15, 25 가 있을 때 아래 SQL 을 순서대로 실행했다. 마지막 두 SELECT 의 결과로 옳은 것은?",
    "options": [
      "3, 15",
      "2, 45",
      "0, 75",
      "0, 15"
    ],
    "correctIndex": 3,
    "explanation": "뷰는 데이터를 따로 저장하지 않고, 조회할 때마다 원래 테이블에서 조건에 맞는 행을 읽는다. INSERT 뒤 V 로 보이는 행은 15, 25, 30 이고, 단순한 뷰라 UPDATE V 는 T 의 이 세 행을 실제로 고쳐 -5, 5, 10 이 된다. 이제 T 는 5, -5, 5, 10 이라 C > 10 인 행이 없어 COUNT 는 0, 합계는 15 다. 정답은 ④번이다. ① 은 뷰가 처음 만든 순간의 행을 들고 있다고 본 것, ② 는 뷰를 고쳐도 원래 테이블은 그대로라고 보고 새 행도 빠진다고 본 것, ③ 은 UPDATE 가 원래 테이블에 반영되지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE VIEW V AS\n  SELECT C FROM T WHERE C > 10;\n\nINSERT INTO T VALUES (30);\nUPDATE V SET C = C - 20;\n\nSELECT COUNT(*) FROM V;\nSELECT SUM(C)   FROM T;"
      }
    ]
  },
  {
    "id": 10483,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 34,
    "title": "빈 테이블 T 에 아래 SQL 을 차례로 수행했을 때 마지막 SELECT 의 결과로 옳은 것은?",
    "options": [
      "1, 2, 3, 5",
      "1, 2, 3, 4, 5",
      "1, 2, 30, 40, 5",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "ROLLBACK TO SAVEPOINT 는 그 저장점 이후의 작업만 되돌리고 앞의 작업은 남긴다. P1 시점의 T 는 1, 2, 3 이다. 그 뒤의 INSERT 4, DELETE(이미 P2 로 되돌림), UPDATE 는 ROLLBACK TO P1 으로 모두 취소된다. 이어서 5 를 넣고 COMMIT 하므로 결과는 1, 2, 3, 5 다. 정답은 ①번이다. ② 는 P1 이후의 INSERT 4 가 남는다고 보았다. ③ 은 UPDATE 가 되돌려지지 않는다고 보았다. ④ 는 ROLLBACK TO 가 트랜잭션 전체를 되돌린다고 보았다. PostgreSQL 16 에서 실행한 결과도 1, 2, 3, 5 다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "INSERT INTO T VALUES (1);\nINSERT INTO T VALUES (2);\nINSERT INTO T VALUES (3);\nSAVEPOINT P1;\nINSERT INTO T VALUES (4);\nSAVEPOINT P2;\nDELETE FROM T WHERE VAL = 1;\nROLLBACK TO SAVEPOINT P2;\nUPDATE T SET VAL = VAL * 10\nWHERE  VAL > 2;\nROLLBACK TO SAVEPOINT P1;\nINSERT INTO T VALUES (5);\nCOMMIT;\n\nSELECT * FROM T ORDER BY VAL;"
      }
    ]
  },
  {
    "id": 10484,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 35,
    "title": "아래 계층형 쿼리의 결과로 옳은 것은?",
    "options": [
      "0",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "조건 COL3 <> 2 가 WHERE 가 아니라 CONNECT BY 에 있다. CONNECT BY 의 조건은 \"이 자식으로 내려갈지\" 를 정하므로, 조건에 걸린 행은 그 아래 가지까지 통째로 빠진다. 단, 시작 행(START WITH 로 고른 루트)은 CONNECT BY 조건을 검사하지 않는다. 루트 A 는 COL3 이 2 여도 나온다. A 의 자식 B(1) 는 통과, C(2) 는 탈락해 그 아래 E·H 도 빠진다. B 의 자식 D(4) 는 통과, F(2) 는 탈락. D 아래 G(6) 통과. 결과는 A, B, D, G 4건이다(③). ① 0 은 루트 A 도 조건에 걸려 아무것도 시작하지 못한다고 본 값, ② 3 은 루트만 빼고 센 값(B, D, G), ④ 5 는 조건을 WHERE 처럼 COL3 = 2 인 행만 빼고 나머지(B, D, E, G, H)를 센 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1 테이블",
        "headers": [
          "COL1",
          "COL2",
          "COL3"
        ],
        "rows": [
          [
            "A",
            "NULL",
            "2"
          ],
          [
            "B",
            "A",
            "1"
          ],
          [
            "C",
            "A",
            "2"
          ],
          [
            "D",
            "B",
            "4"
          ],
          [
            "E",
            "C",
            "5"
          ],
          [
            "F",
            "B",
            "2"
          ],
          [
            "G",
            "D",
            "6"
          ],
          [
            "H",
            "C",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   TAB1\nSTART WITH COL2 IS NULL\nCONNECT BY PRIOR COL1 = COL2\n       AND COL3 <> 2;"
      }
    ]
  },
  {
    "id": 10485,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 36,
    "title": "아래 SALES 테이블에서 매출 상위 3건을 보려고 작성한 SQL 의 결과로 옳은 것은? (Oracle, 행은 표의 순서대로 읽힌다고 가정)",
    "options": [
      "D 600, B 500, E 400",
      "A 300, B 500, C 100",
      "오류가 발생한다 (ROWNUM 과 ORDER BY 는 함께 쓸 수 없다)",
      "B 500, A 300, C 100"
    ],
    "correctIndex": 3,
    "explanation": "ROWNUM 은 WHERE 절을 처리하면서 읽힌 순서대로 붙고, ORDER BY 는 그다음에 실행된다. 그래서 먼저 읽힌 A, B, C 세 행이 ROWNUM 1~3 으로 골라진 뒤 매출 내림차순으로 정렬되어 B 500, A 300, C 100 이 나온다(④). 실제 매출 상위 3건인 D 600, B 500, E 400(①)을 얻으려면 정렬을 인라인 뷰 안에서 먼저 하고 바깥에서 ROWNUM 을 걸어야 한다. 예: SELECT * FROM (SELECT 영업, 매출 FROM SALES ORDER BY 매출 DESC) WHERE ROWNUM <= 3; ② 는 ORDER BY 를 놓친 값이고, ③ 처럼 오류가 나지는 않는다. 문법상 문제없이 실행되지만 원하는 결과가 아닐 뿐이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SALES",
        "headers": [
          "영업",
          "매출"
        ],
        "rows": [
          [
            "A",
            "300"
          ],
          [
            "B",
            "500"
          ],
          [
            "C",
            "100"
          ],
          [
            "D",
            "600"
          ],
          [
            "E",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 영업, 매출\nFROM   SALES\nWHERE  ROWNUM <= 3\nORDER BY 매출 DESC;"
      }
    ]
  },
  {
    "id": 10486,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 37,
    "title": "아래 TAB 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과 건수를 차례로 나열한 것은?",
    "options": [
      "4, 0, 2",
      "3, 2, 2",
      "3, 0, 3",
      "3, 0, 2"
    ],
    "correctIndex": 3,
    "explanation": "㉠ IN 목록의 중복(100 두 번)은 결과를 늘리지 않는다. 각 행이 목록 중 하나와 같으면 한 번 나온다. 100 두 행과 200 으로 3 건이다. ㉡ NOT IN 목록에 NULL 이 있으면 COL1 <> NULL 이 UNKNOWN 이라 어떤 행도 참이 되지 않아 0 건이다. ㉢ NOT IN (100, 200) 은 300, 400 의 2 건이다. COL1 이 NULL 인 행은 비교가 UNKNOWN 이라 빠진다. 3, 0, 2 다. 정답은 ④번이다. ① 은 목록의 중복만큼 결과가 늘어난다고 보았다. ② 는 목록의 NULL 을 무시했다. ③ 은 ㉢ 에 NULL 행을 넣었다. PostgreSQL 16 에서 실행한 결과도 3, 0, 2 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB",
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
            "100",
            "라"
          ],
          [
            "5",
            "NULL",
            "마"
          ],
          [
            "6",
            "400",
            "바"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM TAB\nWHERE  COL1 IN (100, 200, 100);\n-- ㉡\nSELECT * FROM TAB\nWHERE  COL1 NOT IN (100, 200, NULL);\n-- ㉢\nSELECT * FROM TAB\nWHERE  COL1 NOT IN (100, 200);"
      }
    ]
  },
  {
    "id": 10487,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 38,
    "title": "COL 값이 3, NULL, 1 인 T 테이블에 대한 SQL ㉠~㉣ 에서 첫 번째로 출력되는 값으로 옳은 것은? (Oracle 기준)",
    "options": [
      "1, 3, 3, NULL",
      "1, NULL, 3, NULL",
      "NULL, NULL, 3, 1",
      "1, NULL, 1, NULL"
    ],
    "correctIndex": 1,
    "explanation": "Oracle 은 정렬할 때 NULL 을 가장 큰 값으로 본다. 그래서 오름차순 ㉠ 은 1 이 먼저(NULL 은 맨 뒤), 내림차순 ㉡ 은 NULL 이 먼저다. ㉢ 은 내림차순이지만 NULLS LAST 로 NULL 을 뒤로 보내 3 이 먼저다. ㉣ 은 NULL 을 0 으로 바꾼 값으로 정렬하므로 0 으로 취급된 NULL 행이 가장 먼저 나오고, 출력되는 값은 원래 칼럼이라 NULL 이다. 정답은 ②번이다. ① 은 DESC 에서도 NULL 이 뒤로 간다고 본 것, ③ 은 ASC 에서 NULL 이 먼저라고 본 것, ④ 는 NULLS LAST 를 오름차순으로 바꾸는 옵션으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COL FROM T ORDER BY COL;\n-- ㉡\nSELECT COL FROM T ORDER BY COL DESC;\n-- ㉢\nSELECT COL FROM T\nORDER  BY COL DESC NULLS LAST;\n-- ㉣\nSELECT COL FROM T\nORDER  BY NVL(COL, 0);"
      }
    ]
  },
  {
    "id": 10488,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 39,
    "title": "아래 A, B 테이블에 대한 LEFT OUTER JOIN 의 결과 행 수로 옳은 것은?",
    "options": [
      "4건",
      "5건",
      "6건",
      "8건"
    ],
    "correctIndex": 2,
    "explanation": "ON 의 두 조건을 모두 만족하는 B 행만 붙고, 붙을 행이 없는 A 행은 B 칸이 NULL 인 채 한 행으로 남는다. A 의 1 은 B(1, 100) 이 200 이하라 짝이 없어 NULL 한 행. A 의 2 는 (2, 220) 한 행. A 의 3 은 두 행이고 각각 (3, 250), (3, 300) 두 짝이 붙어 2 × 2 = 4행. 합계 1 + 1 + 4 = 6건이다(③). ① 4건은 LEFT 조인이면 A 의 행 수 그대로라고 본 값, ② 5건은 짝이 없는 A 의 1 을 지운 INNER JOIN 의 결과, ④ 8건은 B.COL2 > 200 조건을 무시한 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A 테이블",
        "headers": [
          "COL1",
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
            "기획"
          ],
          [
            "3",
            "최",
            "기획"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B 테이블",
        "headers": [
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "100"
          ],
          [
            "2",
            "220"
          ],
          [
            "3",
            "250"
          ],
          [
            "3",
            "150"
          ],
          [
            "3",
            "300"
          ],
          [
            "4",
            "500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A.COL1, B.COL2\nFROM   A LEFT OUTER JOIN B\nON     (A.COL1 = B.COL1\n        AND B.COL2 > 200);"
      }
    ]
  },
  {
    "id": 10489,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 40,
    "title": "A 에는 있고 B 에는 없는 행을 조회하려고 아래 세 SQL 을 작성했다. 결과가 나머지와 다른 것은? (비교 칼럼 COL1 에는 NULL 이 없다)",
    "options": [
      "NOT EXISTS 를 쓴 첫 번째 SQL",
      "NOT IN 을 쓴 두 번째 SQL",
      "LEFT OUTER JOIN + IS NULL 을 쓴 세 번째 SQL",
      "세 SQL 의 결과가 모두 같다"
    ],
    "correctIndex": 3,
    "explanation": "목표는 A 에는 있고 B 에는 없는 값(1, 4)이다. NOT EXISTS, NOT IN, LEFT OUTER JOIN 후 B.COL1 IS NULL 은 모두 1, 4 를 반환하므로 결과가 같다(④). 단, B 쪽 비교 컬럼에 NULL 이 있으면 NOT IN 은 결과가 공집합이 되어 달라지므로 문제에서 NULL 이 없다는 전제를 두었다. ①·②·③ 은 하나만 골라 나머지와 결과가 같다는 점을 놓쳤다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "COL1",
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
        "caption": "B",
        "headers": [
          "COL1",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "2",
            "을",
            "5"
          ],
          [
            "3",
            "병",
            "6"
          ]
        ]
      },
      {
        "type": "sql",
        "caption": "가. NOT EXISTS",
        "code": "SELECT A.COL1\nFROM   A\nWHERE  NOT EXISTS\n       (SELECT 1 FROM B\n         WHERE A.COL1 = B.COL1);"
      },
      {
        "type": "sql",
        "caption": "나. NOT IN",
        "code": "SELECT A.COL1\nFROM   A\nWHERE  A.COL1 NOT IN\n       (SELECT B.COL1 FROM B);"
      },
      {
        "type": "sql",
        "caption": "다. OUTER JOIN + IS NULL",
        "code": "SELECT A.COL1\nFROM   A LEFT OUTER JOIN B\n         ON A.COL1 = B.COL1\nWHERE  B.COL1 IS NULL;"
      }
    ]
  },
  {
    "id": 10490,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 41,
    "title": "SYSDATE 가 2023-05-10 일 때 아래 SQL ㉠~㉣ 의 결과로 옳은 것은? (Oracle 기준, 모두 2023년이라 월-일만 표시)",
    "options": [
      "01-01, 07-01, 05-15, 05-01",
      "05-01, 07-01, 05-15, 05-01",
      "05-10, 07-10, 05-15, 05-10",
      "05-01, 07-01, 01-15, 01-01"
    ],
    "correctIndex": 1,
    "explanation": "Oracle 의 TO_DATE 는 형식에 없는 부분을 기본값으로 채운다. 연도·월을 주지 않으면 현재 연도·현재 월, 일을 주지 않으면 1일, 시각은 00:00:00 이다. 그래서 ㉠ 은 2023년·현재 월 5월·1일인 2023-05-01, ㉡ 은 2023-07-01, ㉢ 은 현재 연월에 15일인 2023-05-15 다. ㉣ 의 TRUNC(날짜, 'MM') 은 그 달 1일로 잘라 2023-05-01 이다. 정답은 ②번이다. ① 은 빠진 월을 1월로 본 것, ③ 은 빠진 일을 오늘 날짜로 본 것, ④ 는 빠진 월을 1월로 보고 TRUNC 를 연 단위로 본 것이다. PostgreSQL 은 빠진 월을 1월로 채워 결과가 다르다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT TO_DATE('2023', 'YYYY')\nFROM   DUAL;\n-- ㉡\nSELECT TO_DATE('202307', 'YYYYMM')\nFROM   DUAL;\n-- ㉢\nSELECT TO_DATE('15', 'DD') FROM DUAL;\n-- ㉣\nSELECT TRUNC(SYSDATE, 'MM') FROM DUAL;"
      }
    ]
  },
  {
    "id": 10491,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 42,
    "title": "아래 SQL 의 결과(M 칼럼, 위에서부터)로 옳은 것은?",
    "options": [
      "1, 3, 5, 9, 16",
      "1, 5, 5, 5, 9",
      "1, 3, 5, 5, 9",
      "5, 5, 5, 5, 9"
    ],
    "correctIndex": 1,
    "explanation": "RANGE 는 행 개수가 아니라 정렬 값의 범위로 창을 잡는다. 2 PRECEDING AND CURRENT ROW 는 '지금 값 - 2 이상, 지금 값 이하' 인 행을 모두 더한다. VAL 1 은 -1~1 이라 1, VAL 2 는 0~2 라 1 + 2 + 2 = 5 다. 값이 같은 두 번째 2 도 범위가 같아 똑같이 5 다. VAL 5 는 3~5 에 자기 하나뿐이라 5, VAL 9 는 7~9 에 자기 하나뿐이라 9 다. 정답은 ②번이다. ① 은 ROWS 처럼 앞의 두 행을 더한 결과다(값이 2 이상 떨어진 행까지 들어간다). ③ 은 같은 값 2 를 서로 다른 행으로 보고 첫 번째 2 의 창에서 두 번째 2 를 뺐다. RANGE 에서는 값이 같은 행이 늘 함께 들어간다. ④ 는 2 FOLLOWING 까지 잡은 결과다. PostgreSQL 16 에서 실행하면 RANGE 는 1, 5, 5, 5, 9, ROWS 는 1, 3, 5, 9, 16 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "ID",
          "VAL",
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
            "2",
            "다"
          ],
          [
            "4",
            "5",
            "라"
          ],
          [
            "5",
            "9",
            "마"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT VAL,\n       SUM(VAL) OVER (\n         ORDER BY VAL\n         RANGE BETWEEN 2 PRECEDING\n               AND CURRENT ROW) AS M\nFROM   T\nORDER  BY VAL;"
      }
    ]
  },
  {
    "id": 10492,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 43,
    "title": "아래 T 테이블을 SQL 로 조회했을 때 출력되는 ID 순서로 옳은 것은? (Oracle 기준)",
    "options": [
      "2, 4, 1, 3, 5",
      "2, 4, 1, 5, 3",
      "4, 2, 1, 3, 5",
      "1, 2, 4, 5, 3"
    ],
    "correctIndex": 0,
    "explanation": "먼저 C1 오름차순이라 A(1, 2, 4)가 B(3, 5)보다 앞선다. A 안에서는 C2 내림차순이라 2인 2·4번이 1인 1번보다 먼저 나오고, 2·4번은 C3 오름차순에 NULLS LAST 라 값이 5인 2번 다음에 NULL 인 4번이 온다. B 안에서는 C2 내림차순인데, Oracle 은 NULL 을 가장 큰 값으로 보므로 DESC 에서 NULL 인 3번이 1인 5번보다 먼저 나온다. 결과는 2, 4, 1, 3, 5 다. 정답은 ①번이다. ② 는 DESC 에서도 NULL 이 뒤로 간다고 본 것, ③ 은 NULLS LAST 를 거꾸로 적용한 것, ④ 는 C2 DESC 를 무시한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "C1",
          "C2",
          "C3"
        ],
        "rows": [
          [
            "1",
            "A",
            "1",
            "NULL"
          ],
          [
            "2",
            "A",
            "2",
            "5"
          ],
          [
            "3",
            "B",
            "NULL",
            "3"
          ],
          [
            "4",
            "A",
            "2",
            "NULL"
          ],
          [
            "5",
            "B",
            "1",
            "7"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID\nFROM   T\nORDER  BY C1, C2 DESC, C3 NULLS LAST;"
      }
    ]
  },
  {
    "id": 10493,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 44,
    "title": "아래 T 테이블에 대한 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은?",
    "options": [
      "5, 2, 1, 1",
      "2, 2, 3, 1",
      "5, 1, 3, 1",
      "5, 2, 3, 1"
    ],
    "correctIndex": 3,
    "explanation": "LIKE 에서 _ 는 아무 글자 하나, % 는 0글자 이상을 뜻한다. ㉠ 의 '%_%' 는 '한 글자 이상인 문자열' 이라 5행 모두 걸린다. 글자 그대로의 _ 나 % 를 찾으려면 ESCAPE 로 지정한 문자를 앞에 붙인다. ㉡ 은 _ 가 들어 있는 AB_C, A_BD 의 2행, ㉣ 은 % 가 들어 있는 A%B 의 1행이다. ㉢ 의 'A_B%' 는 A, 아무 글자 하나, B 로 시작하는 문자열이라 A_BD, A%B, AXBD 의 3행이다. 정답은 ④번이다. ① 은 ㉢ 의 _ 를 글자 그대로의 _ 로 본 것, ② 는 ㉠ 의 _ 를 글자 그대로 본 것, ③ 은 ESCAPE 뒤의 _ 를 AB_C 에서만 찾은 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "COL2",
          "비고"
        ],
        "rows": [
          [
            "1",
            "AB_C",
            "a"
          ],
          [
            "2",
            "DFG",
            "b"
          ],
          [
            "3",
            "A_BD",
            "c"
          ],
          [
            "4",
            "A%B",
            "d"
          ],
          [
            "5",
            "AXBD",
            "e"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   T\nWHERE  COL2 LIKE '%_%';\n-- ㉡\nSELECT *\nFROM   T\nWHERE  COL2 LIKE '%@_%' ESCAPE '@';\n-- ㉢\nSELECT *\nFROM   T\nWHERE  COL2 LIKE 'A_B%';\n-- ㉣\nSELECT *\nFROM   T\nWHERE  COL2 LIKE '%\\%%' ESCAPE '\\';"
      }
    ]
  },
  {
    "id": 10494,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 45,
    "title": "아래와 같이 테이블을 만들고 데이터를 넣은 뒤 부서 10 을 삭제했다. 사원 중 부서번호가 NULL 인 행 수와 프로젝트의 행 수로 옳은 것은?",
    "options": [
      "0, 1",
      "2, 2",
      "2, 1",
      "삭제 시 오류가 발생한다"
    ],
    "correctIndex": 2,
    "explanation": "사원의 외래키는 ON DELETE SET NULL 이라, 부서 10 이 지워지면 그 부서를 가리키던 1·2번 사원의 부서번호가 NULL 로 바뀐다. 그래서 NULL 인 행은 2개다. 프로젝트의 외래키는 ON DELETE CASCADE 라 부서 10 을 가리키던 1번 프로젝트가 함께 삭제되어 1행이 남는다. 정답은 ③번이다. ① 은 SET NULL 을 행 삭제로 본 것, ② 는 CASCADE 를 놓친 것, ④ 는 자식 행이 있으면 무조건 삭제할 수 없다고 본 것이다. 옵션 없이 만든 외래키였다면 ④ 처럼 오류가 났을 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 부서 (\n  부서번호 NUMBER PRIMARY KEY,\n  부서명   VARCHAR2(10),\n  위치     VARCHAR2(10)\n);\nCREATE TABLE 사원 (\n  사번     NUMBER PRIMARY KEY,\n  부서번호 NUMBER REFERENCES 부서\n           ON DELETE SET NULL\n);\nCREATE TABLE 프로젝트 (\n  번호     NUMBER PRIMARY KEY,\n  부서번호 NUMBER REFERENCES 부서\n           ON DELETE CASCADE\n);"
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
            "10",
            "영업",
            "서울"
          ],
          [
            "20",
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
          "부서번호"
        ],
        "rows": [
          [
            "1",
            "10"
          ],
          [
            "2",
            "10"
          ],
          [
            "3",
            "20"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "프로젝트",
        "headers": [
          "번호",
          "부서번호"
        ],
        "rows": [
          [
            "1",
            "10"
          ],
          [
            "2",
            "20"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "DELETE FROM 부서 WHERE 부서번호 = 10;"
      }
    ]
  },
  {
    "id": 10495,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 46,
    "title": "아래 지점별·일자별 매출 테이블에 대한 SQL 의 결과(M 컬럼, 위에서부터)로 옳은 것은?",
    "options": [
      "1000, 1300, 2300, 500, 700",
      "1000, 1300, 1300, 500, 700",
      "1000, 300, 1000, 500, 200",
      "2300, 2300, 2300, 700, 700"
    ],
    "correctIndex": 1,
    "explanation": "PARTITION BY 지점 으로 A 와 B 를 따로 계산하고, ROWS BETWEEN 1 PRECEDING AND CURRENT ROW 는 \"바로 앞 1행 + 지금 행\" 두 행만 더한다. A: 1일 1000(앞 행 없음), 2일 1000 + 300 = 1300, 3일 300 + 1000 = 1300. B: 1일 500, 3일 500 + 200 = 700. 그래서 1000, 1300, 1300, 500, 700 이다(②). ① 은 UNBOUNDED PRECEDING(처음부터 누적)으로 본 결과라 A 의 3일이 2300 이 되고, ③ 은 윈도우 합계 없이 금액만 적은 것, ④ 는 윈도우 범위를 무시하고 지점 전체 합계를 붙인 결과다. B 지점에는 2일이 없어도 '1 PRECEDING' 은 날짜가 아니라 행 개수라 1일 행을 더한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블 (매출)",
        "headers": [
          "지점",
          "일자",
          "금액"
        ],
        "rows": [
          [
            "A",
            "1일",
            "1000"
          ],
          [
            "A",
            "2일",
            "300"
          ],
          [
            "B",
            "1일",
            "500"
          ],
          [
            "A",
            "3일",
            "1000"
          ],
          [
            "B",
            "3일",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 지점, 일자,\n       SUM(금액) OVER (\n         PARTITION BY 지점\n         ORDER BY 일자\n         ROWS BETWEEN 1 PRECEDING\n              AND CURRENT ROW) AS M\nFROM   T\nORDER BY 지점, 일자;"
      }
    ]
  },
  {
    "id": 10496,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 47,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "2, 2, 1, -2",
      "2, -1, -2, 2",
      "2, -1, 1, -2",
      "-1, 2, -2, 2"
    ],
    "correctIndex": 1,
    "explanation": "MOD(m, n) 은 m - n × FLOOR(m / n) 이 아니라 m - n × TRUNC(m / n) 으로 계산해, 결과의 부호가 나누어지는 수 m 을 따른다. 그래서 A 는 2, C 는 -11 - 3 × (-3) = -2, D 는 11 - (-3) × (-3) = 2 다. REMAINDER 는 TRUNC 대신 ROUND 를 써서 11 - 3 × ROUND(3.67) = 11 - 12 = -1 이다. 정답은 ②번이다. ① 은 REMAINDER 를 MOD 와 같다고 보고 부호를 나누는 수에 맞춘 것, ③ 은 음수 MOD 를 양수 나머지로 바꾼 것, ④ 는 MOD 와 REMAINDER 를 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT MOD(11, 3)       AS A,\n       REMAINDER(11, 3) AS B,\n       MOD(-11, 3)      AS C,\n       MOD(11, -3)      AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10497,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 48,
    "title": "T 의 COL 값이 NULL 인 한 행이 있을 때, 아래 SQL 의 결과 (X, Y, Z) 로 옳은 것은?",
    "options": [
      "A, A, B",
      "B, A, NULL",
      "A, A, NULL",
      "B, A, B"
    ],
    "correctIndex": 1,
    "explanation": "X 는 CASE 뒤에 비교 대상을 쓰는 단순 CASE 라 COL = NULL 처럼 = 로 비교한다. NULL = NULL 은 참이 아니므로 ELSE 의 'B' 가 나온다. Y 는 IS NULL 로 판정해 'A' 다. Z 는 COL = 1 도, COL <> 1 도 NULL 과의 비교라 참이 아니고, ELSE 가 없으므로 NULL 이다. 결과는 (B, A, NULL)이다. 정답은 ②번이다. NULL 을 가려내려면 단순 CASE 대신 WHEN COL IS NULL 을 써야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT CASE COL WHEN NULL THEN 'A'\n                ELSE 'B' END AS X,\n       CASE WHEN COL IS NULL THEN 'A'\n            ELSE 'B' END AS Y,\n       CASE WHEN COL = 1 THEN 'A'\n            WHEN COL <> 1 THEN 'B'\n       END AS Z\nFROM   T;"
      }
    ]
  },
  {
    "id": 10498,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 49,
    "title": "사용자 A 가 자기 테이블 T 에 대해 아래 명령을 차례로 실행했다. 마지막 REVOKE 뒤에 B 와 C 가 T 를 조회할 수 있는지로 옳은 것은? (Oracle 기준)",
    "options": [
      "B 는 불가, C 는 가능",
      "B 는 가능, C 는 불가",
      "B, C 모두 가능",
      "B, C 모두 불가"
    ],
    "correctIndex": 3,
    "explanation": "권한을 주고 빼앗는 GRANT·REVOKE 는 DCL 이다. WITH GRANT OPTION 으로 받은 객체 권한은 받은 사람이 다시 남에게 줄 수 있다. Oracle 에서 이렇게 받은 객체 권한을 회수하면, 그 사람이 다른 사용자에게 준 권한도 함께 회수된다. 그래서 B 와 B 에게서 받은 C 모두 T 를 조회할 수 없다. 정답은 ④번이다. 시스템 권한을 WITH ADMIN OPTION 으로 주고받은 경우에는 회수가 이어지지 않아 C 의 권한이 남는다는 점과 구분해야 한다. ① 은 객체 권한도 회수가 이어지지 않는다고 본 것, ②·③ 은 REVOKE 가 B 에게 적용되지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- A 가 실행\nGRANT SELECT ON T TO B\n  WITH GRANT OPTION;\n-- B 가 실행\nGRANT SELECT ON A.T TO C;\n-- A 가 실행\nREVOKE SELECT ON T FROM B;"
      }
    ]
  },
  {
    "id": 10499,
    "examSetId": "round-51",
    "examLabel": "제51회 (2023년 11월)",
    "round": 51,
    "subject": "2과목",
    "number": 50,
    "title": "아래 SQL 의 결과로 옳은 것은? (A, B, C, D 순서)",
    "options": [
      "-2, -3, -2.4, -2.5",
      "-3, -2, -2.5, -2.4",
      "-3, -2, -2.4, -2.4",
      "-3, -3, -2.5, -2.5"
    ],
    "correctIndex": 1,
    "explanation": "FLOOR 는 그 수보다 작거나 같은 가장 큰 정수라 -2.5 는 -3(A), CEIL 은 크거나 같은 가장 작은 정수라 -2(B) 다. 음수에서는 '내림' 이 절댓값을 키우는 쪽이다. C 의 ROUND(-2.45, 1) 은 소수 둘째 자리 5 에서 반올림하는데, 0 에서 멀어지는 쪽으로 올리므로 -2.5 다. D 의 TRUNC 는 소수 첫째 자리 아래를 버려 0 쪽으로 다가가 -2.4 다. 정답은 ②번이다. ① 은 FLOOR 와 CEIL, ROUND 와 TRUNC 를 서로 바꿔 본 것이고, ③ 은 음수 ROUND 가 0 쪽으로 반올림된다고 본 것, ④ 는 CEIL 과 TRUNC 도 음수에서 아래로 내린다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT FLOOR(-2.5)      AS A,\n       CEIL(-2.5)       AS B,\n       ROUND(-2.45, 1)  AS C,\n       TRUNC(-2.45, 1)  AS D\nFROM   DUAL;"
      }
    ]
  }
];
