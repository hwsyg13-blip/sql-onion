// Auto-generated from PDF + blog + scripts/authored/round-53.json
// 제53회 — 2024년 5월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_53: QuizQuestion[] = [
  {
    "id": 10350,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 1,
    "title": "아래 분석 작업 ㉠~㉢ 을 데이터 모델링의 세 관점으로 바르게 짝지은 것은? ('상관' 은 데이터와 프로세스의 상관 관점)",
    "options": [
      "데이터, 프로세스, 상관",
      "프로세스, 데이터, 상관",
      "데이터, 상관, 프로세스",
      "상관, 프로세스, 데이터"
    ],
    "correctIndex": 0,
    "explanation": "데이터 관점은 업무가 어떤 데이터를 다루고 데이터끼리 어떻게 관계를 맺는지(What), 프로세스 관점은 업무가 실제로 무엇을 어떤 순서로 하는지(How)를 본다. 데이터와 프로세스의 상관 관점은 업무 처리가 데이터에 어떤 영향을 주는지(Interaction)를 보며, 생성·조회·수정·삭제를 표로 정리한 CRUD 매트릭스가 대표적이다. ㉠ 은 데이터, ㉡ 은 프로세스, ㉢ 은 상관 관점이다. 정답은 ①번이다. ② 는 ㉠ 과 ㉡ 을 바꿔 본 것, ③ 은 업무 흐름과 CRUD 표를 바꿔 본 것, ④ 는 ㉠ 과 ㉢ 을 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 고객·상품·주문이 어떤 속성을 갖고 서로 어떻게 이어지는지 정리한다.\n㉡ 주문 접수 → 결제 → 출고로 이어지는 업무 흐름을 정리한다.\n㉢ '주문 취소' 업무가 주문·재고 데이터를 읽는지, 고치는지, 지우는지 표로 정리한다."
      }
    ]
  },
  {
    "id": 10351,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 2,
    "title": "물리 데이터 모델링 단계에서 테이블 용량을 산정하려 한다. 아래 조건에서 5년 뒤 주문상세 테이블의 예상 행 수는?",
    "options": [
      "3,650,000",
      "10,950,000",
      "2,190,000",
      "32,850,000"
    ],
    "correctIndex": 1,
    "explanation": "용량 산정은 물리 모델링에서 테이블별 데이터 양을 추정하는 작업이고, 그 결과로 저장 공간·파티션·인덱스를 정한다. 주문상세는 주문 수 × 주문당 상품 수만큼 쌓이므로 2,000 × 3 × 365 × 5 = 10,950,000 행이다. 정답은 ②번이다. ① 은 주문 테이블의 행 수(2,000 × 365 × 5), ③ 은 1년치(2,000 × 3 × 365), ④ 는 상품 수 3 을 한 번 더 곱한 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "· 주문은 하루 평균 2,000건 들어온다.\n· 주문 한 건에 담기는 상품은 평균 3개다(상품 하나당 주문상세 1행).\n· 데이터는 5년(1년 = 365일) 동안 보관한다."
      }
    ]
  },
  {
    "id": 10352,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 3,
    "title": "아래 ERD 의 네 엔터티를 발생 시점에 따라 분류할 때 옳지 않은 것은?",
    "options": [
      "고객은 기본 엔터티이다.",
      "주문은 중심 엔터티이다.",
      "주문상세는 행위 엔터티이다.",
      "배송추적은 기본 엔터티이다."
    ],
    "correctIndex": 3,
    "explanation": "기본 엔터티는 업무에 원래부터 존재해 다른 엔터티로부터 발생하지 않는 것으로 고객이 해당한다. 중심 엔터티는 기본 엔터티로부터 발생해 업무의 중심이 되는 것으로 주문이 해당하고, 행위 엔터티는 두 개 이상의 엔터티나 업무 행위로부터 발생하는 것으로 주문상세·배송추적이 해당한다. 배송추적은 주문이 있어야 생기므로 기본 엔터티가 아니다. ① 고객은 기본, ② 주문은 중심, ③ 주문상세는 행위 엔터티라는 설명은 옳다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상세·배송추적 ERD",
        "mermaid": "erDiagram\n    고객 ||--o{ 주문 : \"한다\"\n    주문 ||--o{ 주문상세 : \"포함\"\n    주문 ||--o{ 배송추적 : \"발생\""
      }
    ]
  },
  {
    "id": 10353,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 4,
    "title": "아래 업무 규칙이 있는 [특강신청] 테이블이 만족하는 가장 높은 정규형은?",
    "options": [
      "1정규형",
      "2정규형",
      "3정규형",
      "BCNF"
    ],
    "correctIndex": 2,
    "explanation": "모든 칸이 값 하나라 제1정규형이다. 강사는 학번만으로도(학생은 여러 특강을 듣는다), 특강명만으로도(한 특강에 강사가 여럿) 정해지지 않고 (학번, 특강명) 전체로 정해지므로 부분 종속이 없어 제2정규형이다. 일반 속성이 강사 하나뿐이라 일반 속성 사이의 이행 종속도 없어 제3정규형이다. 그러나 '강사는 한 특강만 맡는다' 는 규칙 때문에 강사 → 특강명 종속이 있다. 결정자인 강사가 후보키가 아니므로 BCNF 는 만족하지 않는다. 가장 높은 정규형은 제3정규형이고 정답은 ③번이다. BCNF 로 만들려면 강사(강사, 특강명)와 특강신청(학번, 강사)으로 나눈다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "주식별자: (학번, 특강명)\n- 한 특강은 여러 강사가 분반으로 나눠 맡는다.\n- 강사는 한 특강만 맡는다.\n- 학생은 한 특강을 한 강사에게만 듣는다."
      },
      {
        "type": "table",
        "caption": "특강신청",
        "headers": [
          "학번",
          "특강명",
          "강사"
        ],
        "rows": [
          [
            "S1",
            "SQL",
            "김강사"
          ],
          [
            "S2",
            "SQL",
            "박강사"
          ],
          [
            "S1",
            "모델링",
            "이강사"
          ],
          [
            "S3",
            "SQL",
            "김강사"
          ]
        ]
      }
    ]
  },
  {
    "id": 10354,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 5,
    "title": "아래 ERD 에서 주문상세의 주식별자를 인조 식별자(주문상세번호)로 둔 것에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "주문상세번호를 주식별자로 두면 주문번호와 상품번호는 더 이상 주문·상품을 참조하는 외래키가 될 수 없다.",
      "주문상세번호처럼 업무와 무관하게 시스템이 부여한 일련번호를 인조 식별자라 한다.",
      "주문번호·상품번호 조합에 유일 제약을 따로 두지 않으면 같은 주문에 같은 상품이 두 행으로 들어가는 것을 막을 수 없다.",
      "주문번호와 상품번호로 주문상세를 자주 찾는다면 두 칼럼에 대한 인덱스가 추가로 필요할 수 있다."
    ],
    "correctIndex": 0,
    "explanation": "인조 식별자를 주식별자로 써도 주문번호와 상품번호는 그대로 주문·상품의 주식별자를 참조하는 외래키다. 주식별자에 들어가지 않을 뿐이라 관계가 식별자 관계(실선)에서 비식별자 관계(점선)로 바뀐 것이다. 따라서 ① 이 옳지 않다. ② 업무 속성이 아니라 시스템이 붙인 일련번호가 인조 식별자다. ③ 주식별자인 주문상세번호는 행마다 새로 붙으므로, 본질 식별자였던 (주문번호, 상품번호) 조합은 별도 유일 제약이 없으면 중복될 수 있다. 인조 식별자의 대표적인 단점이다. ④ 조회 조건으로 쓰이는 칼럼이 주식별자에서 빠졌으므로 그 칼럼들에 대한 인덱스가 따로 필요할 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "주문·상품·주문상세 ERD",
        "mermaid": "erDiagram\n    주문 ||..o{ 주문상세 : \"포함\"\n    상품 ||..o{ 주문상세 : \"대상\"\n    주문 {\n        string 주문번호 PK\n        date 주문일자\n    }\n    상품 {\n        string 상품번호 PK\n        string 상품명\n    }\n    주문상세 {\n        bigint 주문상세번호 PK \"시스템이 부여하는 일련번호\"\n        string 주문번호 FK\n        string 상품번호 FK\n        int 수량\n    }"
      }
    ]
  },
  {
    "id": 10355,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 6,
    "title": "아래 [주문상품] 테이블에서 상품 P1 의 이름을 바꾸려면 세 행을 모두 고쳐야 한다. 이 문제를 없애는 정규화와 분해 결과로 옳은 것은?",
    "options": [
      "1정규화 — 상품명을 더 작은 값으로 쪼갠다.",
      "2정규화 — 주문상품(주문번호, 상품코드, 수량)과 상품(상품코드, 상품명)으로 나눈다.",
      "3정규화 — 주문상품(주문번호, 상품코드, 수량)과 상품(상품코드, 상품명)으로 나눈다.",
      "BCNF — 주문(주문번호, 수량)과 상품(상품코드, 상품명)으로 나눈다."
    ],
    "correctIndex": 1,
    "explanation": "상품명은 주식별자 (주문번호, 상품코드) 전체가 아니라 그 일부인 상품코드만으로 정해진다(부분 함수 종속). 그래서 같은 상품이 주문될 때마다 상품명이 반복되고, 이름을 바꾸면 여러 행을 고쳐야 하는 갱신 이상이 생긴다. 부분 종속을 없애는 것은 제2정규화이고, 상품명을 상품(상품코드, 상품명)으로 떼어 내면 주문상품에는 (주문번호, 상품코드, 수량)이 남는다. 정답은 ②번이다. ① 상품명은 이미 값 하나라 제1정규형을 만족한다. ③ 분해 모양은 같지만 이행 종속(일반 속성 → 일반 속성)이 아니라 부분 종속을 없앤 것이므로 3정규화가 아니다. ④ 수량은 주문번호와 상품코드가 함께 있어야 정해지므로 주문으로 옮기면 안 된다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "주식별자: (주문번호, 상품코드)"
      },
      {
        "type": "table",
        "caption": "주문상품",
        "headers": [
          "주문번호",
          "상품코드",
          "상품명",
          "수량"
        ],
        "rows": [
          [
            "1001",
            "P1",
            "볼펜",
            "3"
          ],
          [
            "1002",
            "P1",
            "볼펜",
            "1"
          ],
          [
            "1003",
            "P1",
            "볼펜",
            "5"
          ]
        ]
      }
    ]
  },
  {
    "id": 10356,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 7,
    "title": "차량의 소유자가 법인소유자 또는 개인소유자 중 하나인 상호 배타적(Arc) 관계에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "한 차량이 법인소유자와 개인소유자 모두와 동시에 연결될 수 있다.",
      "차량에 두 소유자의 외래키 칼럼을 각각 두면, 한 행에서는 둘 중 하나에만 값이 들어가야 한다.",
      "소유자구분(법인/개인)과 소유자번호 칼럼 하나로 구현할 수도 있는데, 이때는 외래키 제약을 바로 걸기 어렵다.",
      "ERD 에서는 두 관계선을 가로지르는 호(Arc)로 표시한다."
    ],
    "correctIndex": 0,
    "explanation": "상호 배타적 관계는 여러 관계 중 하나만 선택되는 관계다. 차량 한 대는 법인소유자와 개인소유자 중 하나와만 연결되므로 둘 모두와 동시에 연결된다는 ① 이 옳지 않다. 정답은 ①번이다. ② 외래키를 따로 두는 방식에서는 두 칼럼 중 하나만 값이 있도록 CHECK 등으로 막아야 한다. ③ 구분 칼럼과 번호 칼럼 하나로 합치면 칼럼은 줄지만, 그 번호가 어느 테이블을 가리키는지 행마다 달라 외래키 제약 하나로 묶을 수 없다. ④ IE 표기에서는 두 관계선 위에 호를 그려 표시한다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "차량·소유자",
        "mermaid": "erDiagram\n    법인소유자 |o..o{ 차량 : \"소유\"\n    개인소유자 |o..o{ 차량 : \"소유\"\n    법인소유자 {\n        string 법인번호 PK\n    }\n    개인소유자 {\n        string 주민번호 PK\n    }\n    차량 {\n        string 차량번호 PK\n        string 법인번호 FK\n        string 주민번호 FK\n    }"
      }
    ]
  },
  {
    "id": 10357,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 8,
    "title": "주문 테이블의 고객번호 칼럼은 고객 테이블의 기본키를 가리킨다. 이 칼럼의 이름과, 여러 주문이 같은 고객번호를 가질 수 있는지로 옳은 것은?",
    "options": [
      "외래키 / 같을 수 있다",
      "기본키 / 같을 수 없다",
      "외래키 / 같을 수 없다",
      "대체키 / 같을 수 있다"
    ],
    "correctIndex": 0,
    "explanation": "다른 테이블의 기본키를 가리켜 테이블끼리 이어 주는 칼럼은 외래키다. 외래키에는 유일 조건이 없어, 한 고객이 여러 번 주문하면 O1·O2 처럼 같은 고객번호가 여러 행에 나온다(1:M 관계). 정답은 ①번이다. ② 는 주문의 기본키인 주문번호를 설명한 것이다. ③ 은 외래키를 유일해야 하는 것으로 본 것, ④ 의 대체키는 기본키로 뽑히지 않은 후보키라 중복될 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "고객번호",
          "주문일"
        ],
        "rows": [
          [
            "O1",
            "C1",
            "11-01"
          ],
          [
            "O2",
            "C1",
            "11-03"
          ],
          [
            "O3",
            "C2",
            "11-03"
          ]
        ]
      }
    ]
  },
  {
    "id": 10358,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 9,
    "title": "'주문을 저장할 때는 주문상세도 적어도 한 건 같은 트랜잭션에서 함께 저장해야 한다' 는 업무 규칙을 ERD 에 나타내는 방법으로 가장 적절한 것은?",
    "options": [
      "주문–주문상세 관계선을 실선에서 점선으로 바꾼다.",
      "주문상세 쪽 끝의 동그라미를 세로줄로 바꿔 1개 이상(필수)으로 그린다.",
      "주문상세를 주문에 합쳐 하나의 엔터티로 만든다.",
      "트랜잭션은 ERD 로 나타낼 수 없으므로 따로 문서로만 남긴다."
    ],
    "correctIndex": 1,
    "explanation": "관계선택사양(필수·선택)은 트랜잭션 단위를 알려 준다. 주문이 생길 때 주문상세도 반드시 함께 생겨야 한다면 주문 쪽에서 본 주문상세를 필수로 그려, 둘을 같은 트랜잭션에서 처리해야 한다는 것을 드러낸다. 정답은 ②번이다. ① 의 실선·점선은 식별자 관계 여부를 나타낼 뿐 함께 저장해야 하는지와는 상관이 없다. ③ 은 한 주문에 상품이 여러 개라는 1:M 구조를 무너뜨린다. ④ 는 관계선택사양이 트랜잭션을 표현한다는 점을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "주문·주문상세",
        "mermaid": "erDiagram\n    주문 ||--o{ 주문상세 : \"포함\"\n    주문 {\n        string 주문번호 PK\n    }\n    주문상세 {\n        string 주문번호 PK, FK\n        int 순번 PK\n    }"
      }
    ]
  },
  {
    "id": 10359,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "1과목",
    "number": 10,
    "title": "아래는 바커(Barker) 표기법으로 그린 부서–사원 관계다. 이 관계를 바르게 읽은 것은?",
    "options": [
      "모든 사원은 반드시 한 부서에 속하고, 사원이 없는 부서도 있을 수 있다.",
      "모든 부서에는 사원이 반드시 있고, 부서가 없는 사원도 있을 수 있다.",
      "모든 사원은 반드시 한 부서에 속하고, 모든 부서에도 사원이 반드시 있다.",
      "한 사원이 여러 부서에 속할 수 있고, 사원이 없는 부서도 있을 수 있다."
    ],
    "correctIndex": 0,
    "explanation": "바커 표기법에서 관계선은 가운데를 기준으로 반씩 읽는다. 내 쪽 절반이 실선이면 내가 반드시 관계에 참여하고(필수), 점선이면 참여하지 않아도 된다(선택). 까마귀발이 붙은 쪽이 '여럿' 이다. 그림에서 사원 쪽 절반이 실선이므로 모든 사원은 반드시 부서에 속하고, 까마귀발이 사원 쪽에 있으므로 부서 하나에 사원이 여럿이다. 부서 쪽 절반은 점선이므로 사원이 없는 부서도 있을 수 있다. 정답은 ①번이다. ② 는 실선과 점선의 위치를 거꾸로 읽은 것이다. ③ 은 부서 쪽도 실선이어야 맞다. ④ 사원 쪽 끝에 까마귀발이 있으므로 한 사원은 부서 하나에만 속한다.",
    "_source": "authored",
    "references": [
      {
        "type": "image",
        "src": "/exam-figures/r53/q1-10.svg",
        "alt": "바커 표기법 부서-사원 관계선"
      }
    ]
  },
  {
    "id": 10360,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 11,
    "title": "Oracle 에서 아래 순서로 객체 권한을 주고받은 뒤 A 가 B 의 권한을 회수했다. 결과로 옳은 것은?",
    "options": [
      "B 만 권한을 잃고, C 는 SELECT 권한이 그대로 남는다.",
      "C 만 권한을 잃고, B 는 GRANT OPTION 만 잃는다.",
      "B 와 C 모두 SELECT 권한을 잃는다.",
      "C 가 권한을 가지고 있으므로 REVOKE 문이 오류로 끝난다."
    ],
    "correctIndex": 2,
    "explanation": "GRANT, REVOKE 는 권한을 주고 회수하는 DCL 이다. WITH GRANT OPTION 은 받은 객체 권한을 다른 사용자에게 다시 줄 수 있게 한다. Oracle 에서 이렇게 넘겨준 객체 권한은 처음 준 사용자가 회수하면 연쇄적으로 함께 회수된다. B 가 C 에게 준 권한도 사라져 B, C 모두 EMP 를 조회할 수 없다. 정답은 ③번이다. 시스템 권한을 WITH ADMIN OPTION 으로 넘긴 경우는 연쇄 회수되지 않아 C 의 권한이 남는다. 두 옵션을 구별해야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- A 가 실행\nGRANT SELECT ON A.EMP TO B\n  WITH GRANT OPTION;\n-- B 가 실행\nGRANT SELECT ON A.EMP TO C;\n-- A 가 실행\nREVOKE SELECT ON A.EMP FROM B;"
      }
    ]
  },
  {
    "id": 10361,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 12,
    "title": "아래 사원 테이블에서 급여 상위 사원을 조회하는 SQL ㉠~㉣ 의 결과 행 수를 차례대로 나열한 것은? (Oracle 12c 이상)",
    "options": [
      "㉠ 3, ㉡ 4, ㉢ 4, ㉣ 5",
      "㉠ 3, ㉡ 3, ㉢ 3, ㉣ 3",
      "㉠ 3, ㉡ 4, ㉢ 3, ㉣ 5",
      "㉠ 4, ㉡ 4, ㉢ 4, ㉣ 5"
    ],
    "correctIndex": 0,
    "explanation": "급여 내림차순으로 놓으면 A·B 500, C·D 400, E 300, F 200 이다. ㉠ FETCH FIRST 3 ROWS ONLY 는 동점과 상관없이 정확히 3행(A, B, 그리고 C·D 중 하나)만 돌려준다. ㉡ WITH TIES 는 3번째 행의 급여 400 과 같은 행을 함께 돌려주므로 D 까지 4행이다. ㉢ RANK 는 A·B 가 공동 1위, C·D 가 공동 3위라 R <= 3 이 4행이다. RANK 로 거른 결과는 WITH TIES 와 같다. ㉣ DENSE_RANK 는 순위를 건너뛰지 않아 C·D 가 2위, E 가 3위가 되므로 5행이다. 정답은 ①번이다. ② 는 동순위를 고려하지 않은 값, ③ 은 RANK 에서 공동 1위 두 명 다음을 4위로 잘못 세어 C·D 를 뺀 값, ④ 는 FETCH FIRST ... ONLY 도 동점 행을 함께 돌려준다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "급여"
        ],
        "rows": [
          [
            "A",
            "500"
          ],
          [
            "B",
            "500"
          ],
          [
            "C",
            "400"
          ],
          [
            "D",
            "400"
          ],
          [
            "E",
            "300"
          ],
          [
            "F",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름, 급여 FROM 사원\nORDER BY 급여 DESC\nFETCH FIRST 3 ROWS ONLY;\n\n-- ㉡\nSELECT 이름, 급여 FROM 사원\nORDER BY 급여 DESC\nFETCH FIRST 3 ROWS WITH TIES;\n\n-- ㉢\nSELECT 이름, 급여\nFROM (\n  SELECT 이름, 급여,\n    RANK() OVER (\n      ORDER BY 급여 DESC\n    ) AS R\n  FROM 사원\n)\nWHERE R <= 3;\n\n-- ㉣\nSELECT 이름, 급여\nFROM (\n  SELECT 이름, 급여,\n    DENSE_RANK() OVER (\n      ORDER BY 급여 DESC\n    ) AS R\n  FROM 사원\n)\nWHERE R <= 3;"
      }
    ]
  },
  {
    "id": 10362,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 13,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "'lop', 2, '700', -2",
      "'Dev', 4, '007', -3",
      "'lop', 4, '007', -2",
      "'lop', 4, '007', -3"
    ],
    "correctIndex": 3,
    "explanation": "SUBSTR 의 시작 위치가 음수이면 뒤에서부터 센다. 'SQLDeveloper' 는 12글자라 뒤에서 5번째는 앞에서 8번째 'l' 이고, 여기서 3글자를 잘라 'lop' 이다. INSTR('BANANA', 'A', 1, 2) 는 1번째 글자부터 찾아 두 번째로 나오는 'A' 의 위치라 4 다. LPAD 는 왼쪽을 채워 길이 3 을 만들어 '007' 이다. ROUND 는 0.5 를 0 에서 먼 쪽으로 반올림해 -2.5 는 -3 이 된다. 정답은 ④번이다. ① 은 첫 번째 'A' 위치를 구하고 오른쪽을 채운 것, ② 는 음수 위치를 앞에서 센 것, ③ 은 음수 반올림을 0 쪽으로 한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  SUBSTR('SQLDeveloper', -5, 3) AS A,\n  INSTR('BANANA', 'A', 1, 2)  AS B,\n  LPAD('7', 3, '0')           AS C,\n  ROUND(-2.5)                 AS D\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 10363,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 14,
    "title": "아래 T 테이블에 대한 SQL 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "4",
      "1",
      "5",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "BETWEEN A AND B 는 '>= A AND <= B' 와 같아서 A 가 B 보다 크면 어떤 값도 만족하지 못한다. BETWEEN 5000 AND 3000 은 항상 거짓이고, NOT 을 붙이면 AMT 가 있는 행은 모두 참이다. AMT 가 NULL 인 5번은 비교가 UNKNOWN 이라 NOT 을 붙여도 빠진다. 남은 1·2·3·4·6번 중 NVL(VOL, 0) <= 10 에서 VOL 이 15 인 3번이 빠지고, VOL 이 NULL 인 4번은 0 으로 바뀌어 남는다. 1·2·4·6번 4건, 정답은 ①번이다. ② 1 은 BETWEEN 5000 AND 3000 을 3000~5000 으로 고쳐 읽고 그 밖의 값(6000)만 센 것이다. ③ 5 는 AMT 가 NULL 인 5번도 범위 밖이니 NOT BETWEEN 이 참이라고 본 값이다. ④ 3 은 NVL 을 놓치고 VOL 이 NULL 인 4번을 뺀 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "AMT",
          "VOL"
        ],
        "rows": [
          [
            "1",
            "4000",
            "5"
          ],
          [
            "2",
            "6000",
            "3"
          ],
          [
            "3",
            "3000",
            "15"
          ],
          [
            "4",
            "5000",
            "NULL"
          ],
          [
            "5",
            "NULL",
            "2"
          ],
          [
            "6",
            "3500",
            "10"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   T\nWHERE  AMT NOT BETWEEN 5000 AND 3000\nAND    NVL(VOL, 0) <= 10;"
      }
    ]
  },
  {
    "id": 10364,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 15,
    "title": "아래 SQL ㉠~㉤ 중 Oracle 에서 NULL 을 반환하는 것만 모두 고른 것은?",
    "options": [
      "㉣",
      "㉠, ㉣",
      "㉠, ㉡, ㉣",
      "㉠, ㉡, ㉢, ㉣"
    ],
    "correctIndex": 2,
    "explanation": "㉠ 은 시작 위치 5 가 문자열 길이 3 을 넘어 잘라 낼 글자가 없으므로, Oracle 에서는 빈 문자열이 곧 NULL 이라 NULL 이다. ㉡ 도 Oracle 이 '' 를 NULL 로 다루므로 LENGTH(NULL) = NULL 이다. ㉢ 의 CONCAT 은 NULL 을 빈 문자열처럼 이어 붙여 'A' 다. ㉣ 의 DECODE 는 맞는 값이 없고 기본값도 주지 않아 NULL 이다. ㉤ 의 INSTR 은 찾는 글자가 없으면 0 을 돌려준다. 정답은 ③번이다. ① 과 ② 는 Oracle 에서 빈 문자열이 NULL 이라는 점을 놓친 것, ④ 는 CONCAT 도 NULL 을 돌려준다고 본 것이다. PostgreSQL 은 '' 와 NULL 을 구분해 ㉠·㉡ 결과가 다르다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT SUBSTR('ABC', 5) FROM DUAL;\n-- ㉡\nSELECT LENGTH('') FROM DUAL;\n-- ㉢\nSELECT CONCAT('A', NULL) FROM DUAL;\n-- ㉣\nSELECT DECODE('X', 'Y', 1) FROM DUAL;\n-- ㉤\nSELECT INSTR('ABC', 'Z') FROM DUAL;"
      }
    ]
  },
  {
    "id": 10365,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 16,
    "title": "아래 두 테이블에 대한 SQL 의 결과로 옳은 것은?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "T1 의 1 은 T2 의 1(세 건) 과 매칭되고 T1 의 3 은 T2 의 3(한 건) 과 매칭되어 3 + 1 = 4 건이 나온다. ① 2 는 같은 값의 종류(1, 3)만 센 값, ② 3 은 3 의 짝을 놓친 값, ④ 5 는 T1 의 행 수다.",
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
          ],
          [
            "5",
            "5",
            "마"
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
            "1",
            "갑"
          ],
          [
            "2",
            "1",
            "을"
          ],
          [
            "3",
            "1",
            "병"
          ],
          [
            "4",
            "3",
            "정"
          ],
          [
            "5",
            "6",
            "무"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   T1, T2\nWHERE  T1.COL1 = T2.COL1;"
      }
    ]
  },
  {
    "id": 10366,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 17,
    "title": "아래 MEMBER 테이블에 대한 SQL 의 결과로 출력되는 이름 순서로 옳은 것은? (Oracle 기준)",
    "options": [
      "정, 최, 김, 박, 이",
      "정, 김, 최, 이, 박",
      "정, 김, 최, 박, 이",
      "박, 이, 김, 최, 정"
    ],
    "correctIndex": 2,
    "explanation": "ORDER BY 에는 SELECT 절의 별칭(G)과 SELECT 목록의 순서 번호를 쓸 수 있다. 3 은 세 번째 칼럼인 포인트, 1 은 첫 번째 칼럼인 이름이다. 등급 내림차순이라 C(정) → B → A 순이다. B 의 최·김은 포인트가 300 으로 같아 이름 오름차순(김, 최)이다. A 의 박(500)·이(NULL)는 포인트 내림차순인데 NULLS LAST 라 NULL 인 이가 뒤로 간다. 그래서 정, 김, 최, 박, 이가 되고, 정답은 ③번이다. ① 은 1 을 테이블의 첫 칼럼인 번호로 보고 최(1)를 김(4)보다 앞에 둔 결과다. ② 는 NULLS LAST 를 놓쳐, Oracle 의 내림차순 기본값대로 NULL 을 앞에 둔 결과다. ④ 는 G DESC 를 오름차순으로 읽은 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "MEMBER",
        "headers": [
          "번호",
          "이름",
          "등급",
          "포인트"
        ],
        "rows": [
          [
            "1",
            "최",
            "B",
            "300"
          ],
          [
            "2",
            "이",
            "A",
            "NULL"
          ],
          [
            "3",
            "박",
            "A",
            "500"
          ],
          [
            "4",
            "김",
            "B",
            "300"
          ],
          [
            "5",
            "정",
            "C",
            "100"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름, 등급 AS G, 포인트\nFROM   MEMBER\nORDER BY G DESC,\n         3 DESC NULLS LAST,\n         1;"
      }
    ]
  },
  {
    "id": 10367,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 18,
    "title": "아래 DDL 로 만든 학생 테이블에 ㉠~㉤ 을 순서대로 하나씩 실행할 때 성공하는 INSERT 만 모두 고른 것은? (학과 테이블에는 학과번호 10, 20 만 있고, 오류가 난 문장만 실패한다)",
    "options": [
      "㉠, ㉡, ㉢",
      "㉠, ㉢, ㉣",
      "㉠, ㉢, ㉤",
      "㉠, ㉢"
    ],
    "correctIndex": 3,
    "explanation": "DEFAULT 는 INSERT 에서 그 칼럼을 생략했을 때만 쓰인다. ㉠ 은 학번을 생략해 DEFAULT 100 이 들어가고 학과 10 도 있어 성공한다. ㉡ 도 학번을 생략해 100 이 들어가려 하지만 ㉠ 이 이미 100 을 써서 PRIMARY KEY 중복 오류가 난다. ㉢ 의 학과번호 NULL 은 외래키 검사를 받지 않아 성공한다. ㉣ 은 학과 테이블에 없는 30 을 참조해 외래키 오류, ㉤ 은 NOT NULL 인 이름을 생략해 오류가 난다. 정답은 ④번이다. PostgreSQL 16 에서 같은 순서로 실행하면 학번 100, 101 두 행만 남는다. ① 은 DEFAULT 가 매번 다른 값을 만든다고 착각한 결과다. ② 는 외래키가 없는 값도 받아 준다고 보았다. ③ 은 생략한 이름이 빈 값으로 들어간다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 학생 (\n  학번 NUMBER DEFAULT 100\n       PRIMARY KEY,\n  이름 VARCHAR2(30) NOT NULL,\n  학과번호 NUMBER\n    REFERENCES 학과(학과번호)\n);"
      },
      {
        "type": "sql",
        "code": "㉠ INSERT INTO 학생 (이름, 학과번호)\n   VALUES ('김', 10);\n㉡ INSERT INTO 학생 (이름)\n   VALUES ('이');\n㉢ INSERT INTO 학생\n   VALUES (101, '박', NULL);\n㉣ INSERT INTO 학생\n   VALUES (102, '최', 30);\n㉤ INSERT INTO 학생 (학번, 학과번호)\n   VALUES (103, 20);"
      }
    ]
  },
  {
    "id": 10368,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 19,
    "title": "아래 사원 테이블에 대한 SQL 의 결과(A, B, C)로 옳은 것은?",
    "options": [
      "5, 3, 3",
      "5, 5, 3",
      "3, 3, 3",
      "3, 5, 3"
    ],
    "correctIndex": 0,
    "explanation": "DENSE_RANK 는 같은 값에 같은 순위를 주고 다음 순위를 건너뛰지 않는다. 500 은 1, 400 두 명은 2, 300 두 명은 3 이라 3 이하가 5명이다. RANK 는 같은 순위 다음을 건너뛴다. 500 은 1, 400 두 명은 2, 300 두 명은 4 라 3 이하가 3명이다. ROW_NUMBER 는 같은 값에도 1, 2, 3, … 을 차례로 주므로 3 이하는 정확히 3행이다. 정답은 ①번이다. ② 는 RANK 도 순위를 건너뛰지 않는다고 본 것, ③ 은 세 함수가 모두 같다고 본 것, ④ 는 DENSE_RANK 와 RANK 를 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "SAL"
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
          ],
          [
            "마",
            "300"
          ],
          [
            "바",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(CASE WHEN DR <= 3\n           THEN 1 ELSE 0 END) AS A,\n       SUM(CASE WHEN RK <= 3\n           THEN 1 ELSE 0 END) AS B,\n       SUM(CASE WHEN RN <= 3\n           THEN 1 ELSE 0 END) AS C\nFROM (\n  SELECT\n    DENSE_RANK()\n      OVER (ORDER BY SAL DESC) AS DR,\n    RANK()\n      OVER (ORDER BY SAL DESC) AS RK,\n    ROW_NUMBER()\n      OVER (ORDER BY SAL DESC) AS RN\n  FROM 사원\n);"
      }
    ]
  },
  {
    "id": 10369,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 20,
    "title": "아래 주문 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "공집합, 0, 공집합",
      "NULL, 0, 없음",
      "공집합, NULL, NULL",
      "공집합, 0, 없음"
    ],
    "correctIndex": 3,
    "explanation": "주문월이 '201010' 인 행은 없다. 주문월이 NULL 인 이영희 행도 = 비교가 UNKNOWN 이라 걸리지 않는다. ㉠ 일반 SELECT 는 행이 없으니 결과도 0 행(공집합)이다. ㉡ GROUP BY 없는 COUNT(*) 는 입력이 비어도 한 행을 돌려주고 값은 0 이다. ㉢ MAX 도 한 행을 돌려주는데 값이 NULL 이고, NVL 이 이를 '없음' 으로 바꾼다. 공집합, 0, 없음 이다. 정답은 ④번이다. ① 은 집계 함수도 행이 없으면 공집합이라고 보았다. ② 는 행이 없는 SELECT 가 NULL 한 행을 돌려준다고 보았다. ③ 은 COUNT 도 NULL 이 된다고 보았다. PostgreSQL 16 에서 COALESCE 로 바꿔 실행한 결과도 같다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "회원번호",
          "회원명",
          "주문월"
        ],
        "rows": [
          [
            "1",
            "홍길동",
            "201001"
          ],
          [
            "2",
            "김철수",
            "201009"
          ],
          [
            "1",
            "홍길동",
            "201011"
          ],
          [
            "3",
            "이영희",
            "NULL"
          ],
          [
            "2",
            "김철수",
            "201012"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM 주문\nWHERE  주문월 = '201010';\n-- ㉡\nSELECT COUNT(*) FROM 주문\nWHERE  주문월 = '201010';\n-- ㉢\nSELECT NVL(MAX(회원명), '없음')\nFROM   주문\nWHERE  주문월 = '201010';"
      }
    ]
  },
  {
    "id": 10370,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 21,
    "title": "아래 사원 테이블에서 사원마다 매니저 이름을 조회하되 매니저가 없으면 '사장' 을 표시해 결과 표를 얻으려 한다. ( ? ) 에 들어갈 식으로 옳은 것은?",
    "options": [
      "NVL(M.이름)",
      "DECODE(M.이름)",
      "NULLIF(M.이름, '사장')",
      "COALESCE(M.이름, '사장')"
    ],
    "correctIndex": 3,
    "explanation": "사원 테이블에서 매니저ID 가 NULL 인 사원(예: 김사장)은 LEFT JOIN 결과에서 M 측 컬럼이 모두 NULL 이 된다. 이때 COALESCE(M.이름, '사장') 은 NULL 이 아닌 첫 인자를 반환하므로 '사장' 이 출력된다. ① NVL 은 인자가 두 개 필요하고, ③ NULLIF 는 두 값이 같으면 NULL 을 반환하는 함수라 의미가 다르다. 정답은 ④. ② DECODE 도 비교할 값과 결과를 함께 줘야 하므로 인자 하나로는 쓸 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사원ID",
          "이름",
          "매니저ID"
        ],
        "rows": [
          [
            "1",
            "김사장",
            "NULL"
          ],
          [
            "2",
            "이부장",
            "1"
          ],
          [
            "3",
            "박과장",
            "2"
          ],
          [
            "4",
            "최대리",
            "2"
          ],
          [
            "5",
            "정사원",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT E.이름, (  ?  ) AS 상사명\nFROM   사원 E LEFT JOIN 사원 M\n       ON E.매니저ID = M.사원ID\nORDER  BY E.사원ID;"
      },
      {
        "type": "table",
        "caption": "결과",
        "headers": [
          "이름",
          "상사명"
        ],
        "rows": [
          [
            "김사장",
            "사장"
          ],
          [
            "이부장",
            "김사장"
          ],
          [
            "박과장",
            "이부장"
          ],
          [
            "최대리",
            "이부장"
          ],
          [
            "정사원",
            "박과장"
          ]
        ]
      }
    ]
  },
  {
    "id": 10371,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 22,
    "title": "아래 특징 ㉠, ㉡, ㉢ 에 해당하는 명령을 순서대로 고른 것은? (Oracle 기준)",
    "options": [
      "DELETE, TRUNCATE, DROP",
      "TRUNCATE, DELETE, DROP",
      "DELETE, DROP, TRUNCATE",
      "DROP, TRUNCATE, DELETE"
    ],
    "correctIndex": 0,
    "explanation": "DELETE 는 DML 이라 조건으로 일부 행만 지울 수 있고, 행마다 되돌릴 정보(UNDO)를 남겨 ROLLBACK 할 수 있으며 DELETE 트리거도 실행된다(㉠). TRUNCATE 는 DDL 이라 조건 없이 모든 행을 지우고 저장 공간을 반환하며 자동 COMMIT 되지만, 테이블 정의는 그대로 둔다(㉡). DROP 은 테이블 정의까지 지운다(㉢). 정답은 ①번이다. ② 는 DELETE 와 TRUNCATE 를, ③ 은 TRUNCATE 와 DROP 을 바꿔 본 것이고, ④ 는 셋을 모두 엇갈리게 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ WHERE 로 일부 행만 지울 수 있고, 행마다 DELETE 트리거가 실행되며, COMMIT 전에는 ROLLBACK 할 수 있다.\n㉡ 모든 행을 빠르게 지우고 저장 공간을 처음 크기로 되돌리지만, 테이블 구조는 남는다. 자동 COMMIT 된다.\n㉢ 데이터와 함께 테이블 정의까지 없애, 이후 그 테이블을 조회하면 오류가 난다."
      }
    ]
  },
  {
    "id": 10372,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 23,
    "title": "다음 SQL 의 결과로 옳은 것은? (A, B, C, D 순서)",
    "options": [
      "zyx, xxyxz, yxzy, 3",
      "zyx, xxyxz, yxzy, 2",
      "xyxzyx, xxyxz, yxzy, 3",
      "zyx, xxyxz, yzy, 3"
    ],
    "correctIndex": 0,
    "explanation": "LTRIM·RTRIM 의 두 번째 인자는 지울 문자들의 집합이다. 'xy' 라는 문자열 덩어리가 아니라 x 와 y 중 아무 글자나 해당한다. A 는 왼쪽부터 x, x, y, x 를 지우다 z 에서 멈춰 'zyx' 다. B 는 오른쪽부터 x, y 를 지우다 z 에서 멈춰 'xxyxz' 다. C 의 TRIM('x' FROM …) 은 양쪽 끝의 x 만 지우므로 앞의 xx 와 끝의 x 가 빠져 'yxzy' 다. 가운데 x 는 남는다. D 는 LTRIM 이 왼쪽 공백만 지워 'ab ' 가 되므로 길이가 3 이다. 정답은 ①번이다. ② 는 LTRIM 이 오른쪽 공백까지 지운다고 본 것이고, ③ 은 'xy' 를 한 덩어리로 보고 맨 앞 x 하나만 지운 것, ④ 는 TRIM 이 가운데 x 까지 모두 지운다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT LTRIM('xxyxzyx', 'xy')  AS A,\n       RTRIM('xxyxzyx', 'xy')  AS B,\n       TRIM('x' FROM 'xxyxzyx') AS C,\n       LENGTH(LTRIM('  ab ')) AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10373,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 24,
    "title": "아래 T 테이블에 대한 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은?",
    "options": [
      "2, 2, 2, 2",
      "2, 3, 4, 2",
      "2, 2, 3, 2",
      "2, 2, 4, 2"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 의 다중 칼럼 IN 은 (COL1, COL2) 쌍이 목록의 쌍과 똑같은 행만 고르므로 (1, 3), (1, 4) 의 2행이다. ㉣ 은 이를 AND·OR 로 풀어 쓴 것이라 같은 2행이고, ㉡ 도 이 경우에는 COL1 이 1 하나뿐이라 같은 2행이다. ㉢ 은 OR 라 COL1 이 1 이거나 COL2 가 3·4 인 행을 모두 골라 (1, 3), (1, 4), (2, 3), (1, NULL) 의 4행이다. 정답은 ④번이다. ① 은 OR 와 AND 의 차이를 놓친 것, ② 는 ㉡ 이 NULL 행도 잡는다고 본 것, ③ 은 OR 에서 COL2 가 NULL 인 행이 빠진다고 본 것이다(COL1 = 1 이 참이라 남는다).",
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
            "3"
          ],
          [
            "1",
            "4"
          ],
          [
            "2",
            "3"
          ],
          [
            "1",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   T\nWHERE  (COL1, COL2) IN\n       ((1, 3), (1, 4));\n-- ㉡\nSELECT *\nFROM   T\nWHERE  COL1 IN (1) AND COL2 IN (3, 4);\n-- ㉢\nSELECT *\nFROM   T\nWHERE  COL1 IN (1, 1)\nOR     COL2 IN (3, 4);\n-- ㉣\nSELECT *\nFROM   T\nWHERE  (COL1 = 1 AND COL2 = 3)\nOR     (COL1 = 1 AND COL2 = 4);"
      }
    ]
  },
  {
    "id": 10374,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 25,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "-4, -3, -3, -4",
      "-3, -3, -4, -4",
      "-4, -4, -3, -3",
      "-4, -3, -4, -4"
    ],
    "correctIndex": 0,
    "explanation": "FLOOR 는 그 값 이하인 가장 큰 정수라 -3.7 을 더 작은 쪽인 -4 로 내린다. TRUNC 는 소수 부분을 버리기만 해 0 쪽인 -3 이 된다. CEIL 은 그 값 이상인 가장 작은 정수라 -3.2 를 -3 으로 올린다. ROUND 는 0.5 를 0 에서 먼 쪽으로 반올림해 -3.5 는 -4 다. 정답은 ①번이다. ② 는 FLOOR 와 CEIL 을 바꿔 본 것, ③ 은 TRUNC 를 FLOOR 처럼 보고 ROUND 를 0 쪽으로 본 것, ④ 는 CEIL 을 0 에서 먼 쪽으로 올린다고 본 것이다. 양수에서는 FLOOR 와 TRUNC 가 같지만 음수에서는 다르다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT FLOOR(-3.7) AS A,\n       TRUNC(-3.7) AS B,\n       CEIL(-3.2)  AS C,\n       ROUND(-3.5) AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10375,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 26,
    "title": "아래 SQL 의 오류가 발생하는 부분으로 가장 적절한 것은?",
    "options": [
      "(1)",
      "(2)",
      "(3)",
      "(4)"
    ],
    "correctIndex": 1,
    "explanation": "(2) 의 서브쿼리 SELECT ID FROM A WHERE ~ 는 여러 행을 반환할 수 있는데, 단일 행 비교 연산자 = 와 함께 쓰여 여러 행이 나오면 ORA-01427 오류가 난다(②). 여러 행을 받으려면 IN 을 써야 한다. SUM(SAL)(①), GROUP BY ID(③), HAVING SUM(SAL) > 5000(④)은 문법상 문제가 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SUM(SAL)            -- (1)\nFROM   EMP\nWHERE  컬럼 =\n       (SELECT ID FROM A WHERE ~)\n       -- (2)\nGROUP BY ID                 -- (3)\nHAVING SUM(SAL) > 5000;     -- (4)"
      }
    ]
  },
  {
    "id": 10376,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 27,
    "title": "EMP 테이블에 대한 SQL ㉠~㉤ 중 오류가 발생하는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉡",
      "㉡, ㉢",
      "㉡, ㉢, ㉤",
      "㉡, ㉤"
    ],
    "correctIndex": 2,
    "explanation": "칼럼 별칭은 SELECT 보다 나중에 처리되는 ORDER BY 에서만 쓸 수 있어 ㉠ 은 되고, WHERE 에 쓴 ㉡ 은 오류다. Oracle 은 테이블 별칭 앞에 AS 를 허용하지 않아 ㉢ 은 오류다(칼럼 별칭의 AS 는 된다). 공백이 들어간 별칭은 큰따옴표로 감싸면 되므로 ㉣ 은 된다. 테이블 별칭 E 를 붙인 뒤에는 원래 이름 EMP 로 칼럼을 부를 수 없어 ㉤ 도 오류다. 정답은 ③번이다. ① 은 ㉢·㉤ 을 허용된다고 본 것, ② 는 별칭을 붙여도 원래 테이블명을 쓸 수 있다고 본 것, ④ 는 테이블 별칭에도 AS 를 쓸 수 있다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SAL AS 급여 FROM EMP\nORDER  BY 급여;                 -- ㉠\n\nSELECT SAL 급여 FROM EMP\nWHERE  급여 > 100;               -- ㉡\n\nSELECT E.SAL FROM EMP AS E;     -- ㉢\n\nSELECT SAL \"월 급여\" FROM EMP;   -- ㉣\n\nSELECT EMP.SAL FROM EMP E;      -- ㉤"
      }
    ]
  },
  {
    "id": 10377,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 28,
    "title": "아래 A, B 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과 행 수를 차례로 나열한 것은?",
    "options": [
      "2, 3, 3",
      "1, 3, 2",
      "0, 3, 3",
      "1, 3, 3"
    ],
    "correctIndex": 3,
    "explanation": "㉠ NATURAL JOIN 은 이름이 같은 ID, COL1 이 모두 같아야 잇는다. (2, Y) 하나뿐이다. (3, NULL) 은 NULL = NULL 이 참이 아니라 빠진다. 1 행이다. ㉡ USING (ID) 는 ID 만 비교해 1, 2, 3 이 이어져 3 행이다. ㉢ USING (COL1) 은 COL1 만 비교한다. A 의 Y(2) 가 B 의 Y 두 행(1, 2)과 이어져 2 행, Z 가 1 행으로 3 행이다. X 는 B 에 없고 NULL 은 이어지지 않는다. 1, 3, 3 이다. 정답은 ④번이다. ① 은 NULL 끼리도 이어진다고 보았다. ② 는 ㉢ 에서 Y 를 한 번만 셌다. ③ 은 NATURAL JOIN 이 같은 이름 칼럼이 둘 이상이면 아무 행도 잇지 못한다고 보았다. PostgreSQL 16 에서 실행한 결과도 1, 3, 3 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "COL1"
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
            "NULL"
          ],
          [
            "4",
            "Z"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "COL1"
        ],
        "rows": [
          [
            "1",
            "Y"
          ],
          [
            "2",
            "Y"
          ],
          [
            "3",
            "NULL"
          ],
          [
            "5",
            "Z"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM A NATURAL JOIN B;\n-- ㉡\nSELECT * FROM A JOIN B USING (ID);\n-- ㉢\nSELECT * FROM A JOIN B USING (COL1);"
      }
    ]
  },
  {
    "id": 10378,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 29,
    "title": "아래 회원 테이블에 대한 SQL 의 결과로 출력되는 회원ID 순서로 옳은 것은? (Oracle 기준)",
    "options": [
      "2, 5, 3, 1, 4, 6, 7",
      "2, 5, 3, 7, 1, 4, 6",
      "2, 5, 1, 3, 7, 6, 4",
      "2, 5, 3, 1, 4, 7, 6"
    ],
    "correctIndex": 0,
    "explanation": "DECODE 는 등급이 'VVIP' 면 1, 'VIP' 면 2, 그 밖에는 마지막 인자 3 을 돌려준다. Oracle 의 문자 비교는 대소문자를 구분하므로 'vip' 는 'VIP' 와 같지 않아 3 이고, 등급이 NULL 인 행도 어느 값과도 같지 않아 3 이다. 정렬 키를 행마다 적으면 1 (2, 300), 2 (1, 100), 3 (2, 500), 4 (3, 900), 5 (1, 100), 6 (3, 700), 7 (3, 400) 이다. DECODE 값 오름차순, 같으면 포인트 내림차순, 그것도 같으면 회원ID 오름차순으로 정렬하면 1 묶음은 2·5(포인트가 같아 회원ID 순), 2 묶음은 3(500)·1(300), 3 묶음은 4(900)·6(700)·7(400) 이라 2, 5, 3, 1, 4, 6, 7 이다. 정답은 ①번이다. ② 는 'vip' 를 'VIP' 와 같다고 본 순서, ③ 은 포인트를 오름차순으로 정렬한 순서, ④ 는 등급이 NULL 인 행이 DECODE 의 기본값을 받지 못하고 맨 뒤로 간다고 본 순서다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원 테이블",
        "headers": [
          "회원ID",
          "등급",
          "포인트"
        ],
        "rows": [
          [
            "1",
            "VIP",
            "300"
          ],
          [
            "2",
            "VVIP",
            "100"
          ],
          [
            "3",
            "VIP",
            "500"
          ],
          [
            "4",
            "일반",
            "900"
          ],
          [
            "5",
            "VVIP",
            "100"
          ],
          [
            "6",
            "NULL",
            "700"
          ],
          [
            "7",
            "vip",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 회원ID\nFROM   회원\nORDER  BY DECODE(등급, 'VVIP', 1,\n                 'VIP', 2, 3),\n          포인트 DESC,\n          회원ID;"
      }
    ]
  },
  {
    "id": 10379,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 30,
    "title": "아래 SQL 의 결과로 옳은 것은?",
    "options": [
      "10, 12, 15",
      "10, 12",
      "50 이하의 모든 값",
      "공집합"
    ],
    "correctIndex": 0,
    "explanation": "COL <= ALL(50, 15) 는 목록의 모든 값보다 작거나 같아야 하므로 가장 작은 값 15 이하인 행만 참이다. T 에서 10, 12, 15 가 해당한다(①). ② 는 15 를 빠뜨렸고, ③ 은 ANY(가장 큰 값 50 이하)로 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT COL FROM T\nWHERE COL <= ALL(50, 15);"
      },
      {
        "type": "table",
        "headers": [
          "ID",
          "COL",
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
            "20",
            "라"
          ],
          [
            "5",
            "60",
            "마"
          ]
        ],
        "caption": "T 테이블"
      }
    ]
  },
  {
    "id": 10380,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 31,
    "title": "아래 ERD 처럼 비회원 주문(고객번호 NULL)이 허용될 때, '주문한 적이 없는 고객' 을 구하는 SQL ㉠, ㉡, ㉢ 의 결과 행 수를 차례대로 나열한 것은?",
    "options": [
      "2, 2, 2",
      "3, 0, 2",
      "2, 0, 0",
      "2, 0, 2"
    ],
    "correctIndex": 3,
    "explanation": "주문한 적이 없는 고객은 2, 4 의 두 명이다. ㉠ MINUS 는 고객의 {1, 2, 3, 4} 에서 주문의 {1, NULL, 3} 을 뺀다. 집합 연산은 NULL 을 하나의 값으로 다룰 뿐 다른 값을 지우지 않아 2, 4 가 남는다. 2 행이다. ㉡ NOT IN 목록에 비회원 주문의 NULL 이 들어 있어 고객번호 <> NULL 이 UNKNOWN 이 되고, 어떤 행도 참이 되지 않는다. 0 행이다. ㉢ NOT EXISTS 는 고객마다 같은 고객번호의 주문이 있는지만 본다. NULL 주문은 어느 고객과도 = 가 참이 아니어서 영향이 없고 2, 4 가 남는다. 2 행이다. 2, 0, 2 다. 정답은 ④번이다. NOT IN 을 쓰려면 서브쿼리에 WHERE 고객번호 IS NOT NULL 을 붙여야 한다. PostgreSQL 16 에서 ㉠(EXCEPT)·㉡·㉢ 은 2, 0, 2 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문",
        "mermaid": "erDiagram\n    고객 |o..o{ 주문 : \"주문함\"\n    고객 {\n        int 고객번호 PK\n    }\n    주문 {\n        string 주문번호 PK\n        int 고객번호 FK\n    }"
      },
      {
        "type": "table",
        "caption": "고객",
        "headers": [
          "고객번호",
          "고객명"
        ],
        "rows": [
          [
            "1",
            "김"
          ],
          [
            "2",
            "이"
          ],
          [
            "3",
            "박"
          ],
          [
            "4",
            "최"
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
            "1"
          ],
          [
            "O2",
            "1"
          ],
          [
            "O3",
            "NULL"
          ],
          [
            "O4",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 고객번호 FROM 고객\nMINUS\nSELECT 고객번호 FROM 주문;\n-- ㉡\nSELECT 고객번호 FROM 고객\nWHERE 고객번호 NOT IN\n  (SELECT 고객번호 FROM 주문);\n-- ㉢\nSELECT 고객번호 FROM 고객 C\nWHERE NOT EXISTS\n  (SELECT 1 FROM 주문 O\n    WHERE O.고객번호 = C.고객번호);"
      }
    ]
  },
  {
    "id": 10381,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 32,
    "title": "A(값 1, 1, 2, 3, 3), B(값 3) 테이블에 대한 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은?",
    "options": [
      "3, 0, 4",
      "2, 1, 2",
      "4, 0, 3",
      "2, 0, 2"
    ],
    "correctIndex": 3,
    "explanation": "MINUS 는 앞의 결과에서 뒤에 있는 값을 빼고, 결과의 중복도 없앤다. ㉠ 은 1, 1, 2, 3, 3 에서 3 을 빼고 중복을 없애 1, 2 의 2행이다. ㉡ 은 B 의 3 이 A 에도 있어 남는 값이 없으니 0행이다. Oracle 의 집합 연산자는 우선순위가 같아 위에서부터 차례로 계산한다. ㉢ 은 (A UNION ALL B) 의 1, 1, 2, 3, 3, 3 에서 B 의 3 을 빼고 중복을 없애 1, 2 의 2행이다. 정답은 ④번이다. ① 은 MINUS 가 중복을 남기고 3 하나만 뺀다고 본 것, ② 는 ㉡ 에 3 이 남는다고 본 것, ③ 은 MINUS 를 한 개씩 지우는 연산으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 값 FROM A\nMINUS\nSELECT 값 FROM B;\n-- ㉡\nSELECT 값 FROM B\nMINUS\nSELECT 값 FROM A;\n-- ㉢\nSELECT 값 FROM A\nUNION ALL\nSELECT 값 FROM B\nMINUS\nSELECT 값 FROM B;"
      }
    ]
  },
  {
    "id": 10382,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 33,
    "title": "아래 SQL 중 오류 원인이 올바르게 분류된 것은?",
    "options": [
      "가 — SELECT 서브쿼리에서 집계 함수 사용으로 인한 오류",
      "나 — 서브쿼리 안에서 집계 함수를 사용했으므로 오류",
      "다 — GROUP BY 에서 집계 함수를 사용",
      "라 — ORDER BY 에서 집계 함수를 사용했으므로 오류"
    ],
    "correctIndex": 3,
    "explanation": "라 의 `ORDER BY SUM(SAL)` 은 GROUP BY 없이 일반 컬럼(EMPNO, ENAME)과 집계 함수를 함께 써서 ORA-00937(단일 그룹의 그룹 함수가 아니다) 오류가 난다. 따라서 ④ 가 올바른 분류다. ① 가 는 스칼라 서브쿼리 안의 집계라 오류가 없다. ② 나 의 서브쿼리에는 집계 함수가 없다. 부서 10 사원이 여럿이면 다중 행 결과에 `=` 를 써서 ORA-01427 이 나므로, 원인은 집계 함수가 아니라 `=` 연산자다. ③ 다 는 GROUP BY 가 아니라 WHERE 절에 집계 함수를 써서 생긴 오류다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "caption": "가",
        "code": "SELECT EMPNO,\n       (SELECT MAX(SAL) FROM EMP)\n         AS MAX_SAL\nFROM   EMP;"
      },
      {
        "type": "sql",
        "caption": "나",
        "code": "SELECT *\nFROM   EMP\nWHERE  SAL = (SELECT SAL FROM EMP\n               WHERE DEPTNO = 10);"
      },
      {
        "type": "sql",
        "caption": "다",
        "code": "SELECT DEPTNO, COUNT(*)\nFROM   EMP\nWHERE  SUM(SAL) > 10000\nGROUP BY DEPTNO;"
      },
      {
        "type": "sql",
        "caption": "라",
        "code": "SELECT EMPNO, ENAME\nFROM   EMP\nORDER BY SUM(SAL);"
      }
    ]
  },
  {
    "id": 10383,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 34,
    "title": "아래 SQL 의 GROUP BY ROLLUP(지역, 채널) 과 같은 결과를 내는 GROUPING SETS 식과, 이 부분을 CUBE(지역, 채널) 로 바꿨을 때 만들어지는 그룹 묶음의 수로 옳은 것은?",
    "options": [
      "GROUPING SETS ((지역), (채널), ()) / 3",
      "GROUPING SETS ((지역, 채널), (채널), ()) / 4",
      "GROUPING SETS ((지역, 채널), (지역), (채널), ()) / 3",
      "GROUPING SETS ((지역, 채널), (지역), ()) / 4"
    ],
    "correctIndex": 3,
    "explanation": "ROLLUP(지역, 채널) 은 오른쪽 칼럼부터 하나씩 빼며 (지역, 채널), (지역), () 세 묶음을 만든다. 이 SQL 의 결과는 지역·채널별 4행(부산 매장 70, 부산 온라인 80, 서울 매장 200, 서울 온라인 100), 지역별 소계 2행(부산 150, 서울 300), 전체 합계 1행(450) 이다. GROUPING SETS ((지역, 채널), (지역), ()) 가 같은 결과를 낸다. CUBE(지역, 채널) 은 가능한 모든 조합 (지역, 채널), (지역), (채널), () 의 4묶음을 만든다. 정답은 ④번이다. ① 은 (지역, 채널) 묶음이 빠지고 (채널) 이 들어갔다. ② 는 (지역) 대신 (채널) 을 넣었다. ③ 은 CUBE 와 같은 식이고 묶음 수도 4개다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "매출",
        "headers": [
          "매출번호",
          "지역",
          "채널",
          "금액"
        ],
        "rows": [
          [
            "1",
            "서울",
            "온라인",
            "100"
          ],
          [
            "2",
            "서울",
            "매장",
            "200"
          ],
          [
            "3",
            "부산",
            "온라인",
            "50"
          ],
          [
            "4",
            "부산",
            "매장",
            "70"
          ],
          [
            "5",
            "부산",
            "온라인",
            "30"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 지역, 채널,\n       SUM(금액) AS 합계\nFROM   매출\nGROUP  BY ROLLUP(지역, 채널)\nORDER  BY 지역, 채널;"
      }
    ]
  },
  {
    "id": 10384,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 35,
    "title": "아래 T1, T2 의 CROSS JOIN 결과 행 수와, 여기에 WHERE T1.A > T2.B 를 붙였을 때의 행 수로 옳은 것은?",
    "options": [
      "15행, 6행",
      "8행, 6행",
      "15행, 9행",
      "8행, 3행"
    ],
    "correctIndex": 0,
    "explanation": "CROSS JOIN 은 모든 행끼리 짝을 지어 5 × 3 = 15행이다(8 은 더한 값이다). WHERE 는 그 15쌍 중 A > B 인 것만 남긴다. B = 1 이면 A 가 2~5 로 4쌍, B = 3 이면 4·5 로 2쌍, B = 5 이면 없음 → 6행이다. 정답은 ①번이다. WHERE 로 두 테이블 칼럼을 비교하면 결과는 비등가(NON-EQUI) 조인과 같다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "A",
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
          ],
          [
            "5",
            "마",
            "5"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "B",
          "CODE",
          "AMT"
        ],
        "rows": [
          [
            "1",
            "X",
            "10"
          ],
          [
            "3",
            "Y",
            "20"
          ],
          [
            "5",
            "Z",
            "30"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   T1 CROSS JOIN T2\nWHERE  T1.A > T2.B;"
      }
    ]
  },
  {
    "id": 10385,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 36,
    "title": "아래 EMP 테이블에서 '급여 상위 5' 를 구하는 ㉠~㉣ 의 결과 행 수를 차례로 나열한 것은? (Oracle 12c 이상)",
    "options": [
      "5, 5, 5, 5",
      "5, 6, 6, 6",
      "5, 6, 7, 6",
      "5, 5, 7, 6"
    ],
    "correctIndex": 2,
    "explanation": "급여 순서는 5000, 3000, 3000, 2975, 2850, 2850, 2450 이고 5번째와 6번째가 2850 으로 동점이다. ㉠ 의 ROWNUM 은 동점과 상관없이 정렬된 앞 5행만 자르므로 5행이고, BLAKE·ALLEN 중 누가 들어갈지는 정해져 있지 않다. ㉡ RANK 는 1, 2, 2, 4, 5, 5, 7 이라 5 이하가 6행이다. ㉢ DENSE_RANK 는 1, 2, 2, 3, 4, 4, 5 라 CLARK 까지 7행이 모두 5 이하다. ㉣ WITH TIES 는 5번째 행과 같은 값까지 더 가져와 6행이다. 정답은 ③번이다. ① 은 모든 방법이 정확히 5행을 준다고 본 값이다. ② 는 DENSE_RANK 를 RANK 와 같게 생각하면 나오는 값이다. ④ 는 RANK 가 동점을 함께 포함하지 않는다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "ENAME",
          "SAL"
        ],
        "rows": [
          [
            "KING",
            "5000"
          ],
          [
            "FORD",
            "3000"
          ],
          [
            "SCOTT",
            "3000"
          ],
          [
            "JONES",
            "2975"
          ],
          [
            "BLAKE",
            "2850"
          ],
          [
            "ALLEN",
            "2850"
          ],
          [
            "CLARK",
            "2450"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM (SELECT * FROM EMP\n               ORDER BY SAL DESC)\nWHERE  ROWNUM <= 5;\n-- ㉡\nSELECT * FROM (\n  SELECT E.*, RANK() OVER\n         (ORDER BY SAL DESC) AS R\n  FROM EMP E) WHERE R <= 5;\n-- ㉢ ㉡ 의 RANK 를 DENSE_RANK 로\n-- ㉣\nSELECT * FROM EMP\nORDER BY SAL DESC\nFETCH FIRST 5 ROWS WITH TIES;"
      }
    ]
  },
  {
    "id": 10386,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 37,
    "title": "아래 실적 테이블에 대한 두 SQL 의 결과 행 수(㉠, ㉡)로 옳은 것은? (Oracle 기준)",
    "options": [
      "3, 6",
      "9, 9",
      "4, 9",
      "3, 9"
    ],
    "correctIndex": 3,
    "explanation": "UNPIVOT 은 Q1~Q3 세 칼럼을 (분기, 값) 행으로 펼친다. 세 사원이라 펼치면 모두 9 칸이다. ㉠ 기본값은 EXCLUDE NULLS 라 값이 NULL 인 칸은 행으로 만들지 않는다. 김 2 행(Q1, Q3), 이 1 행(Q3), 박 0 행으로 3 행이다. ㉡ INCLUDE NULLS 는 NULL 칸도 행으로 남겨 3 × 3 = 9 행이다. 3, 9 다. 정답은 ④번이다. ① 은 값이 모두 NULL 인 박을 ㉡ 에서도 뺐다. ② 는 기본값이 NULL 을 포함한다고 보았다. ③ 은 값이 모두 NULL 인 사원도 ㉠ 에서 한 행은 남는다고 보았다. PostgreSQL 16 에서 LATERAL VALUES 로 같은 펼치기를 하면 NULL 을 뺀 3 행, 포함한 9 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "실적",
        "headers": [
          "이름",
          "Q1",
          "Q2",
          "Q3"
        ],
        "rows": [
          [
            "김",
            "10",
            "NULL",
            "30"
          ],
          [
            "이",
            "NULL",
            "NULL",
            "20"
          ],
          [
            "박",
            "NULL",
            "NULL",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름, 분기, 값\nFROM   실적\nUNPIVOT (값 FOR 분기 IN (Q1, Q2, Q3));\n\n-- ㉡\nSELECT 이름, 분기, 값\nFROM   실적\nUNPIVOT INCLUDE NULLS\n        (값 FOR 분기 IN (Q1, Q2, Q3));"
      }
    ]
  },
  {
    "id": 10387,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 38,
    "title": "다음 SQL ㉠~㉣ 의 결과를 차례대로 나열한 것은? (Oracle 기준)",
    "options": [
      "@mail.co.kr, @nodot, mail.co.kr, co",
      "mail.co.kr, NULL, mail.co.kr, kr",
      "@mail.co.kr, NULL, mail.co.kr, co",
      "@mail.co.kr, NULL, kim, mail"
    ],
    "correctIndex": 2,
    "explanation": "REGEXP_SUBSTR 은 패턴과 맞는 부분 문자열을 돌려주고, 맞는 곳이 없으면 NULL 이다. ㉠ 의 패턴은 '@ 다음에 점이 아닌 글자 여러 개, 점 하나, 그 뒤 소문자나 점' 이다. @mail 다음 .co.kr 까지 이어져 '@mail.co.kr' 이고, @ 도 패턴에 들어 있으므로 결과에 포함된다. ㉡ 은 @ 뒤에 점이 없어 \\. 에 맞는 글자가 없으므로 NULL 이다. ㉢ [^@]+$ 는 '@ 가 아닌 글자들이 문자열 끝까지' 라는 뜻이라 'mail.co.kr' 이다. ㉣ 은 1번째 글자부터 찾아 3번째로 맞는 부분을 돌려준다. 소문자 덩어리는 kim, mail, co, kr 순서라 'co' 다. 정답은 ③번이다. ① 은 맞는 곳이 없을 때 @ 뒤 전체를 준다고 본 것이고, ② 는 ㉠ 에서 @ 를 빼고 ㉣ 을 마지막 덩어리로 본 것, ④ 는 ㉢ 의 $ 를 문자열 앞으로 보고 ㉣ 의 순번을 하나씩 앞당긴 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT REGEXP_SUBSTR(\n         'kim@mail.co.kr',\n         '@[^.]+\\.[a-z.]+')\nFROM   DUAL;\n-- ㉡\nSELECT REGEXP_SUBSTR(\n         'lee@nodot',\n         '@[^.]+\\.[a-z.]+')\nFROM   DUAL;\n-- ㉢\nSELECT REGEXP_SUBSTR(\n         'kim@mail.co.kr',\n         '[^@]+$')\nFROM   DUAL;\n-- ㉣\nSELECT REGEXP_SUBSTR(\n         'kim@mail.co.kr',\n         '[a-z]+', 1, 3)\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10388,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 39,
    "title": "REGEXP_SUBSTR 로 'aabbc' 중 일부를 추출하는 SQL 의 결과로 옳은 것은?",
    "options": [
      "aabbc, bbc",
      "abbc, bc",
      "aab, bbc",
      "두 결과 모두 빈 문자열"
    ],
    "correctIndex": 1,
    "explanation": "REGEXP_SUBSTR(문자열, 패턴, 시작위치) 의 세 번째 인자는 검색을 시작할 위치다. 'aabbc' 의 2 번째 문자부터 'a.*' 를 찾으면 2 번째 'a' 에서 시작해 끝까지 이어지는 'abbc' 가 반환된다. 4 번째 문자부터 'b.*' 를 찾으면 4 번째 'b' 에서 시작하는 'bc' 가 반환된다. ① 은 시작 위치를 무시하고 1 번째부터 검색한 경우이다. ④ 두 패턴 모두 맞는 부분이 있으므로 빈 문자열이 아니다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT REGEXP_SUBSTR('aabbc', 'a.*', 2)\n         AS 첫번째,\n       REGEXP_SUBSTR('aabbc', 'b.*', 4)\n         AS 두번째\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10389,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 40,
    "title": "아래 T 테이블에 대한 SQL 에서 X 가 4, 9 인 행의 S 값으로 옳은 것은?",
    "options": [
      "60, 120",
      "50, 50",
      "60, 50",
      "50, 120"
    ],
    "correctIndex": 1,
    "explanation": "RANGE 는 행 개수가 아니라 ORDER BY 값의 범위로 묶는다. '2 PRECEDING ~ CURRENT ROW' 는 현재 X 에서 2 를 뺀 값부터 현재 X 까지다. X = 4 는 2~4 범위라 X 가 2, 4 인 행의 20 + 30 = 50 이다. X = 9 는 7~9 범위인데 X 가 9 인 행뿐이라 50 이다. 정답은 ②번이다. ① 은 ROWS 처럼 앞의 두 행을 더한 것(10 + 20 + 30, 30 + 40 + 50), ③·④ 는 두 행 중 하나만 ROWS 로 계산한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "X",
          "값"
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
            "4",
            "30"
          ],
          [
            "5",
            "40"
          ],
          [
            "9",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT X,\n       SUM(값) OVER (\n         ORDER BY X\n         RANGE BETWEEN 2 PRECEDING\n                   AND CURRENT ROW\n       ) AS S\nFROM   T;"
      }
    ]
  },
  {
    "id": 10390,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 41,
    "title": "아래 메뉴 테이블에 계층형 SQL 을 실행했을 때 결과의 이름 순서로 옳은 것은? (Oracle 기준)",
    "options": [
      "홈, 고객, 문의, 상품, 할인, 신상품",
      "홈, 상품, 신상품, 할인, 고객, 문의",
      "홈, 고객, 상품, 문의, 할인, 신상품",
      "홈, 고객, 할인, 문의, 상품, 신상품"
    ],
    "correctIndex": 0,
    "explanation": "ORDER SIBLINGS BY 는 트리 모양(부모 다음에 그 자식들)을 그대로 두고, 같은 부모를 둔 형제끼리만 순서 값으로 정렬한다. 홈 아래 형제는 고객(1), 상품(2) 순이고, 고객 밑의 문의를 다 내려간 뒤 상품으로 넘어가 그 밑의 할인(1), 신상품(2) 이 온다. 정답은 ①번이다. ② 는 형제 정렬 없이 ID 순서로 내려간 결과다. ③ 은 같은 레벨끼리 모아 정렬한 결과로, 계층형 질의는 이렇게 레벨 단위로 나열하지 않는다. ④ 는 일반 ORDER BY 순서처럼 전체를 다시 정렬해 부모·자식 순서가 깨진 결과다. 참고로 데이터에 순환이 있으면 NOCYCLE 로 전개를 멈추고 CONNECT_BY_ISCYCLE 로 그 행을 찾을 수 있다. PostgreSQL 16 에서 형제 순서 경로로 정렬하는 재귀 CTE 로 옮겨 실행하면 ① 순서가 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "메뉴",
        "headers": [
          "ID",
          "상위ID",
          "이름",
          "순서"
        ],
        "rows": [
          [
            "1",
            "NULL",
            "홈",
            "1"
          ],
          [
            "2",
            "1",
            "상품",
            "2"
          ],
          [
            "3",
            "1",
            "고객",
            "1"
          ],
          [
            "4",
            "2",
            "신상품",
            "2"
          ],
          [
            "5",
            "2",
            "할인",
            "1"
          ],
          [
            "6",
            "3",
            "문의",
            "1"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름\nFROM   메뉴\nSTART WITH 상위ID IS NULL\nCONNECT BY PRIOR ID = 상위ID\nORDER SIBLINGS BY 순서;"
      }
    ]
  },
  {
    "id": 10391,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 42,
    "title": "아래 T 테이블(COL1 은 NUMBER 타입)에 SQL 을 실행했을 때 결과 (A, B) 로 옳은 것은? (Oracle 기준)",
    "options": [
      "(109, '109')",
      "(200, '99')",
      "(109, 19)",
      "오류가 발생한다"
    ],
    "correctIndex": 0,
    "explanation": "TO_CHAR(COL1) 은 문자열이라 MAX·MIN 이 숫자 크기가 아니라 앞 글자부터 비교한다. '9', '10', '100', '25' 중 첫 글자가 가장 큰 '9' 가 MAX 이고, '1' 로 시작하는 것 중 더 짧은 '10' 이 MIN 이다. A 는 숫자 MAX 100 에 문자 '9' 를 더하는데, Oracle 은 + 를 만나면 문자를 숫자로 바꿔 계산하므로 100 + 9 = 109 다. B 는 || 연결이라 숫자 MIN 9 가 문자 '9' 로 바뀌어 '10' || '9' = '109' 가 된다. A 는 숫자 109, B 는 문자 '109' 로 정답은 ①번이다. ② 는 TO_CHAR 를 해도 숫자처럼 비교된다고 보고 MAX 를 '100', MIN 을 '9' 로 잡은 값이다. ③ 은 || 를 덧셈으로 보고 10 + 9 = 19 로 계산했다. ④ 는 문자와 숫자를 + 로 더할 수 없다고 본 것인데, Oracle 은 숫자로 바꿀 수 있는 문자면 자동으로 형변환한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "COL1",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "9",
            "가"
          ],
          [
            "2",
            "10",
            "나"
          ],
          [
            "3",
            "100",
            "다"
          ],
          [
            "4",
            "25",
            "라"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT MAX(COL1) + MAX(TO_CHAR(COL1))\n         AS A,\n       MIN(TO_CHAR(COL1)) || MIN(COL1)\n         AS B\nFROM   T;"
      }
    ]
  },
  {
    "id": 10392,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 43,
    "title": "Oracle 의 아래 NAMES 테이블(NAME VARCHAR2)에서 LIKE '%n' 조건에 맞는 행의 수로 옳은 것은?",
    "options": [
      "1명",
      "2명",
      "3명",
      "4명"
    ],
    "correctIndex": 1,
    "explanation": "'%n' 은 마지막 글자가 소문자 n 인 값이다. Oracle 의 문자 비교는 대소문자를 구분하므로 JASON(대문자 N)은 맞지 않는다. VARCHAR2 는 입력한 공백을 그대로 저장해 'Glenn ' 의 마지막 글자는 공백이라 맞지 않는다. Kevin, Ann 두 행이다. 정답은 ②번이다. 대소문자를 가리지 않으려면 LOWER(NAME) LIKE '%n', 뒤 공백을 무시하려면 RTRIM(NAME) LIKE '%n' 처럼 쓴다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "NAMES 테이블",
        "headers": [
          "ID",
          "NAME",
          "DEPT"
        ],
        "rows": [
          [
            "1",
            "Kevin",
            "영업"
          ],
          [
            "2",
            "JASON",
            "인사"
          ],
          [
            "3",
            "Tom",
            "영업"
          ],
          [
            "4",
            "Ann",
            "기획"
          ],
          [
            "5",
            "Glenn (끝에 공백 1칸)",
            "인사"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   NAMES\nWHERE  NAME LIKE '%n';"
      }
    ]
  },
  {
    "id": 10393,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 44,
    "title": "아래 SQL 을 순서대로 실행한 뒤 SELECT * FROM T 의 결과로 옳은 것은?",
    "options": [
      "A=1, BB=2, C=5",
      "BB=2, C=NULL",
      "B=2, C=5",
      "BB=2, C=5"
    ],
    "correctIndex": 3,
    "explanation": "DEFAULT 가 있는 칼럼을 추가하면 이미 있던 행에도 그 기본값이 채워져 C 는 5 다. RENAME COLUMN 은 데이터는 그대로 두고 칼럼 이름만 B 에서 BB 로 바꾼다. DROP COLUMN 으로 A 칼럼과 그 값은 사라진다. 그래서 결과는 BB=2, C=5 인 1행이다. 정답은 ④번이다. ① 은 DROP COLUMN 을 놓친 것, ② 는 기존 행에는 기본값이 들어가지 않는다고 본 것, ③ 은 RENAME 을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T (A NUMBER, B NUMBER);\nINSERT INTO T VALUES (1, 2);\n\nALTER TABLE T\n  ADD (C NUMBER DEFAULT 5);\nALTER TABLE T\n  RENAME COLUMN B TO BB;\nALTER TABLE T DROP COLUMN A;"
      }
    ]
  },
  {
    "id": 10394,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 45,
    "title": "아래 ERD 의 주문상세 테이블에 INSERT ㉠~㉤ 을 차례로 실행할 때, 성공하는 문장만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉠, ㉤",
      "㉠, ㉡, ㉤",
      "㉠, ㉣, ㉤",
      "㉠, ㉢, ㉤"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 은 주문 O1 과 상품 P1 이 모두 있고 키도 처음이라 성공한다. ㉡ 의 P3 은 상품 테이블에 없어 외래키 위반이다. ㉢ 은 ㉠ 과 (주문번호, 상품코드) 가 같아 기본키 위반이다. ㉣ 은 칼럼 목록 없이 값을 2개만 주었다. 칼럼 목록을 생략하면 테이블의 모든 칼럼(3개)에 값을 줘야 하므로 Oracle 에서는 값의 개수가 모자란다는 오류가 난다. DEFAULT 는 칼럼 목록에서 빠진 칼럼에만 들어간다. ㉤ 은 칼럼 목록에서 수량을 뺐으므로 DEFAULT 1 이 들어가 NOT NULL 도 지키고 성공한다. 정답은 ①번이다. ② 는 외래키 검사를, ④ 는 복합 기본키 검사를 빠뜨린 것이다. ③ 은 칼럼 목록 없이도 모자란 값에 DEFAULT 가 채워진다고 본 것이다. 참고로 PostgreSQL 은 ㉣ 처럼 뒤쪽 값을 생략하면 기본값을 채워 넣어 성공한다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "주문·주문상세·상품 ERD",
        "mermaid": "erDiagram\n    주문 ||--|{ 주문상세 : \"포함\"\n    상품 ||--o{ 주문상세 : \"판매\"\n    주문 {\n        string 주문번호 PK\n    }\n    주문상세 {\n        string 주문번호 PK, FK\n        string 상품코드 PK, FK\n        int 수량\n    }\n    상품 {\n        string 상품코드 PK\n    }"
      },
      {
        "type": "text",
        "content": "주문상세.수량: DEFAULT 1, NOT NULL\n주문: O1 / 상품: P1, P2\n주문상세: 비어 있음"
      },
      {
        "type": "sql",
        "code": "-- ㉠\nINSERT INTO 주문상세\nVALUES ('O1', 'P1', 2);\n-- ㉡\nINSERT INTO 주문상세\nVALUES ('O1', 'P3', 1);\n-- ㉢\nINSERT INTO 주문상세\nVALUES ('O1', 'P1', 5);\n-- ㉣\nINSERT INTO 주문상세\nVALUES ('O1', 'P2');\n-- ㉤\nINSERT INTO 주문상세\n  (주문번호, 상품코드)\nVALUES ('O1', 'P2');"
      }
    ]
  },
  {
    "id": 10395,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 46,
    "title": "아래 세 테이블 T1, T2, T3 을 키 컬럼으로 INNER JOIN 한 결과의 행 수로 옳은 것은?",
    "options": [
      "1개",
      "2개",
      "3개",
      "0개"
    ],
    "correctIndex": 0,
    "explanation": "세 테이블 모두에 값이 존재하는 키는 1 한 건 뿐이다. T2 의 NULL 과 T3 의 NULL 은 동등 비교 대상이 되지 않는다. ② 2개는 T1·T2 만 조인한 결과(1, 2)이고, ④ 0개는 NULL 이 섞이면 조인이 모두 실패한다고 본 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1 테이블",
        "headers": [
          "KEY",
          "VAL1",
          "NOTE"
        ],
        "rows": [
          [
            "1",
            "10",
            "a"
          ],
          [
            "2",
            "20",
            "b"
          ],
          [
            "3",
            "30",
            "c"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2 테이블",
        "headers": [
          "KEY",
          "VAL2",
          "NOTE"
        ],
        "rows": [
          [
            "1",
            "10",
            "a"
          ],
          [
            "2",
            "20",
            "b"
          ],
          [
            "NULL",
            "30",
            "c"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T3 테이블",
        "headers": [
          "KEY",
          "VAL3",
          "NOTE"
        ],
        "rows": [
          [
            "1",
            "10",
            "a"
          ],
          [
            "NULL",
            "20",
            "b"
          ],
          [
            "NULL",
            "30",
            "c"
          ]
        ]
      }
    ]
  },
  {
    "id": 10396,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 47,
    "title": "아래 A, B 테이블을 UNION 한 결과(중복 제거)의 행 수는? (Oracle 기준)",
    "options": [
      "4개",
      "5개",
      "6개",
      "8개"
    ],
    "correctIndex": 1,
    "explanation": "UNION 은 두 결과를 합친 뒤 모든 컬럼 값이 같은 행을 하나로 줄인다. (1, a) 는 A 에 두 번, B 에 한 번 있지만 한 행만 남는다. (NULL, c) 는 양쪽에 있는데, 집합 연산에서는 NULL 끼리도 같은 값으로 보므로 한 행이다. (2, b) 와 (2, B) 는 Oracle 의 문자 비교가 대소문자를 구분해 서로 다른 행이다. 남는 행은 (1, a), (2, b), (2, B), (NULL, c), (3, NULL) 5개다(②). ① 4개는 b 와 B 를 같게 본 값, ③ 6개는 (NULL, c) 두 행을 서로 다르다고 본 값, ④ 8개는 중복을 지우지 않는 UNION ALL 의 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A 테이블",
        "headers": [
          "C1",
          "C2"
        ],
        "rows": [
          [
            "1",
            "a"
          ],
          [
            "1",
            "a"
          ],
          [
            "2",
            "b"
          ],
          [
            "NULL",
            "c"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B 테이블",
        "headers": [
          "C1",
          "C2"
        ],
        "rows": [
          [
            "1",
            "a"
          ],
          [
            "2",
            "B"
          ],
          [
            "NULL",
            "c"
          ],
          [
            "3",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT C1, C2 FROM A\nUNION\nSELECT C1, C2 FROM B;"
      }
    ]
  },
  {
    "id": 10397,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 48,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "27",
      "30",
      "NULL",
      "37"
    ],
    "correctIndex": 1,
    "explanation": "집계 함수는 NULL 을 빼고 계산한다. MIN(COLB) 는 5, 10, 3 중 3, MAX(COLC) 는 10, 20 중 20 이다. SUM(NVL(SCORE, 0)) 은 NULL 을 0 으로 바꿔 0 + 0 + 7 + 0 = 7 이다. 3 + 20 + 7 = 30 이다. 정답은 ②번이다. ① 은 MIN 이 NULL 을 0 으로 보아 가장 작다고 계산했다. ③ 은 칼럼에 NULL 이 있으면 집계 결과가 NULL 이 된다고 보았다. ④ 는 MIN(COLB) 자리에 가장 큰 값 10 을 넣었다. PostgreSQL 16 에서 COALESCE 로 바꿔 실행한 결과도 30 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "COLB",
          "COLC",
          "SCORE"
        ],
        "rows": [
          [
            "5",
            "10",
            "NULL"
          ],
          [
            "10",
            "NULL",
            "NULL"
          ],
          [
            "NULL",
            "20",
            "7"
          ],
          [
            "3",
            "NULL",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT NVL(MIN(COLB), 0)\n     + NVL(MAX(COLC), 0)\n     + SUM(NVL(SCORE, 0))\nFROM   T;"
      }
    ]
  },
  {
    "id": 10398,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 49,
    "title": "데이터가 아래와 같을 때 사원 테이블에 ㉠~㉤ 을 각각 실행했다. 성공하는 것만 모두 고른 것은? (부서 테이블에는 D1 만 있다)",
    "options": [
      "㉢",
      "㉠, ㉡, ㉢, ㉣, ㉤",
      "㉢, ㉣, ㉤",
      "㉢, ㉤"
    ],
    "correctIndex": 3,
    "explanation": "제약 조건을 나중에 추가하면 이미 들어 있는 데이터도 그 제약을 지키는지 검사하고, 하나라도 어기면 추가가 거부된다. ㉠ 은 사번 2 의 급여 -50 이 0 이상이 아니라 실패한다. ㉡ 은 사번 2 의 부서코드 D9 가 부서 테이블에 없어 실패한다. NULL 부서코드는 외래키 검사를 받지 않으므로 문제가 되지 않는다. ㉢ 은 부서코드 값이 D1, D9, NULL, NULL 인데, UNIQUE 는 NULL 을 비교 대상으로 보지 않아 NULL 이 두 개여도 성공한다. ㉣ 은 급여가 NULL 인 사번 3 때문에 실패한다. ㉤ 은 -50, 100, 200 이 모두 1000 미만이고, NULL 은 CHECK 결과가 UNKNOWN 이라 위반으로 보지 않아 성공한다. 정답은 ④번이다. ① 은 CHECK 에서도 NULL 이 위반이 된다고 본 것이고, ② 는 기존 데이터는 검사하지 않는다고 본 것, ③ 은 NOT NULL 추가도 앞으로 들어올 데이터에만 적용된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "부서코드",
          "급여"
        ],
        "rows": [
          [
            "1",
            "D1",
            "100"
          ],
          [
            "2",
            "D9",
            "-50"
          ],
          [
            "3",
            "NULL",
            "NULL"
          ],
          [
            "4",
            "NULL",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nALTER TABLE 사원 ADD CONSTRAINT CK1\n  CHECK (급여 >= 0);\n-- ㉡\nALTER TABLE 사원 ADD CONSTRAINT FK1\n  FOREIGN KEY (부서코드)\n  REFERENCES 부서 (부서코드);\n-- ㉢\nALTER TABLE 사원 ADD CONSTRAINT UQ1\n  UNIQUE (부서코드);\n-- ㉣\nALTER TABLE 사원\n  MODIFY (급여 NOT NULL);\n-- ㉤\nALTER TABLE 사원 ADD CONSTRAINT CK2\n  CHECK (급여 < 1000);"
      }
    ]
  },
  {
    "id": 10399,
    "examSetId": "round-53",
    "examLabel": "제53회 (2024년 5월)",
    "round": 53,
    "subject": "2과목",
    "number": 50,
    "title": "아래 SQL 실행 후 최종 조회 건수는?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctIndex": 2,
    "explanation": "빈 테이블에 1·2·3 을 넣고 SAVEPOINT SQL1 을 만든 뒤 4·5 를 넣으면 5건이다. 여기서 COMMIT 하면 5건이 확정되고, COMMIT 이전에 만든 SAVEPOINT SQL1 도 함께 사라진다. 이어서 6 을 넣으면 6건이 되는데, ROLLBACK TO SAVEPOINT SQL1 은 가리킬 저장점이 없어 오류만 나고 아무것도 취소하지 못한다. 그래서 마지막 조회 결과는 6건이고 정답은 ③ 이다. ② 5 는 이 ROLLBACK 이 커밋되지 않은 6 만 취소한다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "TABLE50 은 비어 있는 상태에서 시작한다."
      },
      {
        "type": "sql",
        "code": "INSERT INTO TABLE50 VALUES (1);\nINSERT INTO TABLE50 VALUES (2);\nINSERT INTO TABLE50 VALUES (3);\nSAVEPOINT SQL1;\nINSERT INTO TABLE50 VALUES (4);\nINSERT INTO TABLE50 VALUES (5);\nCOMMIT;\nINSERT INTO TABLE50 VALUES (6);\nROLLBACK TO SAVEPOINT SQL1;\n\nSELECT COUNT(*) FROM TABLE50;"
      }
    ]
  }
];
