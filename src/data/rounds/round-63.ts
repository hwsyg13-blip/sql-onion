// Auto-generated from PDF + blog + scripts/authored/round-63.json
// 제63회 — 2026년 11월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_63: QuizQuestion[] = [
  {
    "id": 9850,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 1,
    "title": "데이터 모델링의 세 가지 관점 중, 업무에 어떤 데이터가 필요한지와 그 데이터들이 서로 어떻게 연결되는지에 초점을 두는 관점은?",
    "options": [
      "데이터 관점",
      "프로세스 관점",
      "데이터와 프로세스의 상관 관점",
      "유연성 관점"
    ],
    "correctIndex": 0,
    "explanation": "데이터 모델링은 세 방향에서 업무를 본다. 데이터 관점(What)은 업무와 관련된 데이터가 무엇이고 데이터끼리 어떤 관계인지를 본다. 프로세스 관점(How)은 업무가 실제로 하는 일을 보고, 상관 관점(Interaction)은 일하는 방법에 따라 데이터가 어떤 영향을 받는지를 본다. 정답은 ①번이다. ② 는 '무슨 일을 하는가' 를 보는 관점이고, ③ 은 일과 데이터가 서로 주고받는 영향을 보는 관점이다. ④ 유연성은 모델링 관점이 아니라 좋은 모델이 갖춰야 할 성질(변경에 잘 견디는가) 쪽 이야기다.",
    "_source": "authored"
  },
  {
    "id": 9851,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 2,
    "title": "물리적 데이터 모델링에 대한 설명으로 가장 적절하지 않은 것은?",
    "options": [
      "누가 어떤 데이터에 어떻게 접근하는지를 정리하는 것이 물리적 모델링의 핵심이다.",
      "데이터가 실제로 저장되는 구조인 내부 스키마가 물리적 모델링의 결과물이다.",
      "테이블과 칼럼이 저장장치에 어떤 형태로 놓이는지, 인덱스·파티션 같은 저장 방식을 정한다.",
      "계층형·네트워크형처럼 저장 구조에 많이 기대는 DBMS 일수록 물리 설계에 시간을 더 들여야 한다."
    ],
    "correctIndex": 0,
    "explanation": "누가, 어떤 데이터에, 어떻게 접근하는지(업무 규칙과 데이터의 관계)를 정리하는 것은 논리적 데이터 모델링의 핵심이다. 물리적 모델링은 그 논리 모델을 특정 DBMS 위에서 어떻게 저장하고 빨리 찾을지(테이블 공간, 인덱스, 파티션, 데이터 타입)를 정한다. 정답은 ①번이다. ② 데이터베이스 3단계 구조에서 실제 저장 구조를 정의하는 내부 스키마가 물리 모델에 해당한다. ③ 저장 형태와 접근 경로를 정하는 일이 물리 모델링의 본래 일이다. ④ 저장 구조에 많이 의존하는 DBMS 는 물리 설계가 잘못되면 되돌리기 어려워 시간을 더 들인다.",
    "_source": "authored"
  },
  {
    "id": 9852,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 3,
    "title": "아래 ERD 의 고객·상품처럼, 업무에 원래 존재하는 정보로서 다른 엔터티로부터 주식별자를 상속받지 않고 독립적으로 생성되며 다른 엔터티의 부모 역할을 하는 엔터티로 가장 적절한 것은?",
    "options": [
      "유형 엔터티",
      "개념 엔터티",
      "기본 엔터티",
      "사건 엔터티"
    ],
    "correctIndex": 2,
    "explanation": "기본(키) 엔터티는 업무에 원래 존재하는 정보로, 다른 엔터티의 주식별자를 물려받지 않고 자신의 주식별자를 스스로 가지며 다른 엔터티의 부모가 된다. ERD 에서 고객(고객번호)·상품(상품번호) 은 자기 주식별자만 갖고 각각 주문·주문상세의 부모다. 정답은 ③번이다. 주문은 고객과 상품 사이의 업무를 담는 중심 엔터티, 주문상세는 주문번호·상품번호를 물려받은 행위 엔터티다. ① 유형 엔터티와 ② 개념 엔터티는 물리적 형태가 있느냐 없느냐로 나눈 분류이고, ④ 사건 엔터티는 업무 중에 발생하는 행위를 담는 엔터티(예: 주문) 로 이 역시 유형·무형 기준의 분류다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "주문 관리 ERD",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"한다\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    상품 ||--o{ 주문상세 : \"담긴다\"\n    고객 {\n        string 고객번호 PK\n        string 고객명\n        string 등급\n    }\n    상품 {\n        string 상품번호 PK\n        string 상품명\n        int 단가\n    }\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK\n        date 주문일자\n    }\n    주문상세 {\n        string 주문번호 PK\n        string 상품번호 PK\n        int 수량\n    }"
      }
    ]
  },
  {
    "id": 9853,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 4,
    "title": "속성을 특성에 따라 나눈 아래 설명의 (ㄱ), (ㄴ) 에 들어갈 말로 옳은 것은?",
    "options": [
      "(ㄱ) 기본속성, (ㄴ) 파생속성",
      "(ㄱ) 기본속성, (ㄴ) 설계속성",
      "(ㄱ) 일반속성, (ㄴ) 파생속성",
      "(ㄱ) 일반속성, (ㄴ) 설계속성"
    ],
    "correctIndex": 0,
    "explanation": "업무에서 바로 뽑아낸 속성(주문수량, 단가)은 기본속성, 다른 속성을 계산하거나 바꿔서 만든 속성(주문금액 = 수량 × 단가)은 파생속성이다. 업무에는 없지만 설계하면서 새로 만든 속성(주문번호 같은 일련번호, 상태코드)은 설계속성이다. 정답은 ①번이다. ② 설계속성은 계산으로 만든 값이 아니라 설계자가 새로 정한 값이라 (ㄴ) 과 맞지 않다. ③·④ 의 '일반속성' 은 특성에 따른 분류 이름이 아니다. 파생속성은 원래 값이 바뀔 때 함께 고쳐야 해 정합성이 깨지기 쉬우므로 꼭 필요할 때만 둔다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "(ㄱ) 업무로부터 바로 뽑아낸 속성\n(ㄴ) 다른 속성을 계산하거나 바꿔서 만든 속성"
      }
    ]
  },
  {
    "id": 9854,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 5,
    "title": "엔터티 A 와 B 의 관계를 바커(Barker) 표기법으로 나타냈다. 'A 는 B 의 하나 이상의 인스턴스와 반드시 관계를 맺는다' 를 나타낸 것은?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 0,
    "explanation": "바커 표기법은 관계선을 반으로 나눠, 각 엔터티 쪽 절반으로 그 엔터티의 참여 여부를 그린다. 실선은 필수(반드시), 점선은 선택(그럴 수도)이다. 상대 쪽 끝의 까마귀발은 '여러 개' 를 뜻한다. 'A 는 반드시 하나 이상의 B' 이려면 A 쪽 절반이 실선이고 B 쪽 끝에 까마귀발이 있어야 한다. ① 이 관계선 전체가 실선이고 B 쪽 끝에 까마귀발이 있다. 정답은 ①번이다. ② 는 A 쪽 절반이 점선이고 B 쪽 끝에 세로 막대만 있어 A 의 참여가 선택이고, 까마귀발이 없어 B 하나와만 맺는다. ③ 은 B 쪽 끝에 까마귀발은 있지만 A 쪽이 점선이라 '반드시' 가 아니다. 끝의 세로 막대는 관계가 B 의 식별자에 들어간다는 표시일 뿐 필수 여부와 상관없다. ④ 는 A 쪽 점선에 A 쪽 끝 세로 막대만 있고 까마귀발도 없다. IE 표기법은 관계선 끝의 ○(선택)·|(필수) 기호로 참여를 나타내고 점선은 비식별 관계를 뜻해, 같은 점선도 표기법마다 다르게 읽는다.",
    "_source": "authored",
    "optionReferences": [
      [
        {
          "type": "image",
          "src": "/exam-figures/r63/q5-1.svg",
          "alt": "A-B 관계선 전체 실선, B 쪽 끝 까마귀발"
        }
      ],
      [
        {
          "type": "image",
          "src": "/exam-figures/r63/q5-2.svg",
          "alt": "A 쪽 점선, B 쪽 실선, B 쪽 끝 세로 막대"
        }
      ],
      [
        {
          "type": "image",
          "src": "/exam-figures/r63/q5-3.svg",
          "alt": "A 쪽 점선, B 쪽 실선, B 쪽 끝 까마귀발과 세로 막대"
        }
      ],
      [
        {
          "type": "image",
          "src": "/exam-figures/r63/q5-4.svg",
          "alt": "A 쪽 점선, B 쪽 실선, A 쪽 끝 세로 막대, 까마귀발 없음"
        }
      ]
    ]
  },
  {
    "id": 9855,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 6,
    "title": "고객과 서비스의 M:N 관계를 해소해 표현한 ERD 로 옳은 것은? (업무 규칙: 고객 한 명은 같은 서비스를 중복해서 신청할 수 없다)",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 3,
    "explanation": "M:N 관계는 둘 사이에 교차 엔터티(서비스계약)를 두고 1:M 관계 두 개로 푼다. '같은 고객이 같은 서비스를 두 번 신청할 수 없다' 는 규칙은 (고객, 서비스) 조합이 겹치지 않아야 한다는 뜻이다. 두 부모의 식별자를 받아 (고객명, 서비스명) 을 주식별자로 두고 두 관계를 식별 관계(실선)로 그리면 주식별자만으로 중복 신청이 막힌다. 신청일시는 일반 속성으로 둔다. ④ 가 그렇다. 정답은 ④번이다. ① 은 서비스계약번호만 주식별자이고 고객·서비스와 모두 비식별 관계(점선)다. 번호만 새로 받으면 같은 고객·서비스 조합을 또 넣을 수 있다. ② 는 주식별자가 (서비스계약번호, 고객명) 이다. 서비스명이 빠져 같은 고객·서비스를 막지 못하고, 번호만으로 이미 구별되니 최소성도 어긋난다. ③ 은 주식별자가 (고객명, 서비스명, 신청일시) 라 시각만 바꾸면 같은 서비스를 또 신청할 수 있다. 인조식별자(계약번호)를 쓰고 싶다면 (고객, 서비스) 에 따로 유일 제약을 걸어야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "mermaid": "erDiagram\n    고객 }o..o{ 서비스 : \"신청\"\n    고객 {\n        string 고객명 PK\n    }\n    서비스 {\n        string 서비스명 PK\n    }"
      }
    ],
    "optionReferences": [
      [
        {
          "type": "erd",
          "mermaid": "erDiagram\n    고객 ||..o{ 서비스계약 : \"\"\n    서비스 ||..o{ 서비스계약 : \"\"\n    서비스계약 {\n        int 서비스계약번호 PK\n        string 고객명 FK\n        string 서비스명 FK\n    }"
        }
      ],
      [
        {
          "type": "erd",
          "mermaid": "erDiagram\n    고객 ||--o{ 서비스계약 : \"\"\n    서비스 ||..o{ 서비스계약 : \"\"\n    서비스계약 {\n        int 서비스계약번호 PK\n        string 고객명 PK, FK\n        string 서비스명 FK\n    }"
        }
      ],
      [
        {
          "type": "erd",
          "mermaid": "erDiagram\n    고객 ||--o{ 서비스계약 : \"\"\n    서비스 ||--o{ 서비스계약 : \"\"\n    서비스계약 {\n        string 고객명 PK, FK\n        string 서비스명 PK, FK\n        datetime 신청일시 PK\n    }"
        }
      ],
      [
        {
          "type": "erd",
          "mermaid": "erDiagram\n    고객 ||--o{ 서비스계약 : \"\"\n    서비스 ||--o{ 서비스계약 : \"\"\n    서비스계약 {\n        string 고객명 PK, FK\n        string 서비스명 PK, FK\n        datetime 신청일시\n    }"
        }
      ]
    ]
  },
  {
    "id": 9856,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 7,
    "title": "아래 사원 테이블에서 주민번호를 주식별자로 정하려 했으나, 외국인 사원 행에는 값이 없어(NULL) 쓸 수 없다고 판단했다. 이 판단의 근거가 된 주식별자의 특징은?",
    "options": [
      "최소성",
      "존재성",
      "유일성",
      "불변성"
    ],
    "correctIndex": 1,
    "explanation": "존재성은 주식별자를 이루는 속성에 반드시 값이 있어야 하고 NULL 이 올 수 없다는 특징이다. 표의 John Smith(1002)·Mai Tran(1004) 처럼 주민번호가 NULL 인 행이 있으면 그 행을 구별할 수 없으므로 주민번호는 주식별자가 될 수 없다. 정답은 ②번이다. 이럴 때는 모든 사원에게 값이 있는 사번을 주식별자로 쓴다. ① 최소성은 구별에 꼭 필요한 최소한의 속성만으로 이루어져야 한다는 것, ③ 유일성은 값이 서로 겹치지 않아야 한다는 것, ④ 불변성은 한 번 정해진 값이 바뀌지 않아야 한다는 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "사번",
          "이름",
          "주민번호",
          "국적"
        ],
        "rows": [
          [
            "1001",
            "김민수",
            "900101-1●●●",
            "한국"
          ],
          [
            "1002",
            "John Smith",
            "NULL",
            "미국"
          ],
          [
            "1003",
            "이서연",
            "920305-2●●●",
            "한국"
          ],
          [
            "1004",
            "Mai Tran",
            "NULL",
            "베트남"
          ]
        ]
      }
    ]
  },
  {
    "id": 9857,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 8,
    "title": "아래 ERD 를 보고 식별자 관계와 비식별자 관계에 대한 설명으로 가장 적절하지 않은 것은?",
    "options": [
      "식별자 관계는 부모와 자식이 비식별자 관계보다 강하게 묶인다.",
      "식별자 관계에서는 부모의 주식별자가 자식의 주식별자 일부(또는 전부)가 된다.",
      "비식별자 관계에서는 부모 쪽 참여가 반드시 필수여야 한다.",
      "비식별자 관계에서 자식은 부모와 상관없는 자기만의 주식별자를 가질 수 있다."
    ],
    "correctIndex": 2,
    "explanation": "ERD 에서 주문–주문상세 는 실선(식별자 관계)으로, 주문번호가 주문상세의 주식별자 일부가 된다. 부서–사원 은 점선(비식별자 관계)으로, 부서코드는 사원의 일반 속성(FK) 이고 사원은 자기 주식별자 사번을 가진다. 비식별자 관계에서는 부모 쪽 참여가 필수일 수도 선택일 수도 있다. 이 ERD 에서도 부서 쪽이 |o 라서 부서가 정해지지 않은 사원(부서코드 NULL) 을 허용한다. 그래서 ③ 이 적절하지 않다. ① 식별자 관계에서는 부모 키가 자식 주식별자에 들어가 주문상세는 주문 없이 존재할 수 없을 만큼 강하게 묶인다. ② 주문번호가 주문상세의 주식별자 일부다. ④ 사원은 부서와 상관없는 사번을 주식별자로 가진다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "주문–주문상세, 부서–사원",
        "mermaid": "erDiagram\n    주문 ||--|{ 주문상세 : \"포함\"\n    부서 |o..o{ 사원 : \"소속\"\n    주문 {\n        string 주문번호 PK\n        date 주문일자\n        string 고객번호\n    }\n    주문상세 {\n        string 주문번호 PK\n        int 순번 PK\n        string 상품번호\n    }\n    부서 {\n        string 부서코드 PK\n        string 부서명\n        string 위치\n    }\n    사원 {\n        string 사번 PK\n        string 이름\n        string 부서코드 FK\n    }"
      }
    ]
  },
  {
    "id": 9858,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 9,
    "title": "주식별자가 (주문번호, 상품코드)인 주문상세 테이블을 아래처럼 주문상세와 상품으로 나눴다. 이 분해에 해당하는 정규화 단계로 가장 적절한 것은?",
    "options": [
      "제1정규화",
      "제2정규화",
      "제3정규화",
      "BCNF 정규화"
    ],
    "correctIndex": 1,
    "explanation": "첫 번째 표에서 주문수량은 (주문번호, 상품코드) 둘이 다 있어야 정해지지만, 상품명과 단가는 상품코드만 알면 정해진다. P01 이면 언제나 볼펜·500 이다. 주식별자의 일부(상품코드)에만 기대는 이런 관계가 부분 함수 종속이다. 그래서 볼펜·500 이 주문마다 되풀이되고, 볼펜 값이 바뀌면 여러 행을 고쳐야 한다. 상품코드와 상품명·단가를 [상품] 으로 떼어 내면 남은 [주문상세] 의 주문수량은 주식별자 전체에 종속(완전 함수 종속)된다. 이것이 제2정규화다. 정답은 ②번이다. ① 첫 번째 표도 칸마다 값이 하나씩이라 이미 제1정규형이고, 이 분리는 반복 속성과 상관없다. ③ 제3정규화는 '주문번호 → 고객번호 → 고객명' 처럼 일반 속성이 다른 일반 속성을 거쳐 종속되는(이행 종속) 경우를 떼어 낸다. 상품명은 일반 속성이 아니라 주식별자의 일부인 상품코드에 종속되어 있다. ④ BCNF 는 주식별자가 아닌 결정자가 주식별자의 일부를 정할 때 다루는 단계다. 부분 종속은 주식별자가 여러 속성으로 된 경우에만 생긴다는 점도 함께 기억해 둔다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "[분해 전] 주문상세",
        "headers": [
          "주문번호",
          "상품코드",
          "상품명",
          "단가",
          "주문수량"
        ],
        "rows": [
          [
            "1001",
            "P01",
            "볼펜",
            "500",
            "3"
          ],
          [
            "1001",
            "P02",
            "노트",
            "1200",
            "1"
          ],
          [
            "1002",
            "P01",
            "볼펜",
            "500",
            "5"
          ],
          [
            "1003",
            "P01",
            "볼펜",
            "500",
            "2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "[분해 후] 주문상세",
        "headers": [
          "주문번호",
          "상품코드",
          "주문수량"
        ],
        "rows": [
          [
            "1001",
            "P01",
            "3"
          ],
          [
            "1001",
            "P02",
            "1"
          ],
          [
            "1002",
            "P01",
            "5"
          ],
          [
            "1003",
            "P01",
            "2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "[분해 후] 상품",
        "headers": [
          "상품코드",
          "상품명",
          "단가"
        ],
        "rows": [
          [
            "P01",
            "볼펜",
            "500"
          ],
          [
            "P02",
            "노트",
            "1200"
          ]
        ]
      }
    ]
  },
  {
    "id": 9859,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "1과목",
    "number": 10,
    "title": "아래 보기는 주문 테이블의 식별자를 만드는 SQL 이다. 인조식별자를 만드는 방법으로 가장 적절하지 않은 것은? (Oracle 기준)",
    "options": [
      "CREATE TABLE 주문 (\n  주문번호 NUMBER\n    GENERATED ALWAYS AS IDENTITY,\n  고객번호 VARCHAR2(10)\n);",
      "INSERT INTO 주문 (주문ID, 고객번호)\nVALUES (SYS_GUID(), 'C01');",
      "UPDATE 주문\nSET    주문ID = 고객번호\n            || 주문일자\n            || 상품번호\n            || 수량;",
      "INSERT INTO 주문 (주문번호, 고객번호)\nVALUES (주문_SEQ.NEXTVAL, 'C01');"
    ],
    "correctIndex": 2,
    "explanation": "인조식별자는 업무에 원래 있던 값이 아니라, 구별만을 위해 새로 만든 값이다. ③ 은 고객번호·주문일자·상품번호·수량을 이어 붙여 주문ID 로 쓴다. 업무 데이터를 조합한 것이라 인조식별자가 아니고, 수량이 바뀌면 식별자도 바뀌어 불변성이 깨지며 필요 없는 칼럼까지 들어가 최소성도 지키지 못한다. 정답은 ③번이다. ① GENERATED ALWAYS AS IDENTITY 는 행이 들어올 때 DBMS 가 번호를 자동으로 매긴다. ② SYS_GUID() 는 UUID 같은 전역 고유값을 만들어 여러 서버에서 동시에 만들어도 겹치지 않는다. ④ 시퀀스의 NEXTVAL 로 일련번호를 받는 대표적인 방법이다. 인조식별자를 쓰면 본질식별자(업무상 구별 기준)의 중복은 따로 유일 제약으로 막아야 한다.",
    "_source": "authored"
  },
  {
    "id": 9860,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 11,
    "title": "아래 SQL ㉠~㉣ 과 그 분류를 짝지은 것 중 틀린 것은?",
    "options": [
      "㉠ — DCL",
      "㉡ — DML",
      "㉢ — DDL",
      "㉣ — TCL"
    ],
    "correctIndex": 0,
    "explanation": "㉠ INSERT 는 테이블에 행을 넣는 명령이라 UPDATE·DELETE·MERGE 와 함께 DML(데이터 조작어)이다. DCL(데이터 제어어)은 GRANT·REVOKE 처럼 권한을 주고 거두는 명령이다. 정답은 ①번이다. ② ㉡ UPDATE 는 DML, ③ ㉢ DROP 은 CREATE·ALTER·TRUNCATE 와 함께 구조를 다루는 DDL, ④ ㉣ COMMIT 은 ROLLBACK·SAVEPOINT 와 함께 트랜잭션을 다루는 TCL 이다. Oracle 에서 DDL·DCL 은 실행 전후로 자동 COMMIT 되어 되돌릴 수 없다는 점까지 같이 기억해 둔다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nINSERT INTO 고객 (고객번호, 이름)\nVALUES ('C09', '한지민');\n\n-- ㉡\nUPDATE 고객\nSET    등급 = 'VIP'\nWHERE  고객번호 = 'C01';\n\n-- ㉢\nDROP TABLE 임시주문;\n\n-- ㉣\nCOMMIT;"
      }
    ]
  },
  {
    "id": 9861,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 12,
    "title": "사용자 U1 이 자기 소유의 테이블 T1(칼럼 C1, C2)에 U1 으로 접속해 [보기] 의 SQL 을 각각 실행했다. 오류가 발생하는 것을 모두 고른 것은? (Oracle 기준)",
    "options": [
      "ㄷ",
      "ㄷ, ㅁ",
      "ㄷ, ㅁ, ㅂ",
      "ㄱ, ㄷ, ㅁ, ㅂ"
    ],
    "correctIndex": 2,
    "explanation": "FROM 절에서 테이블에 별칭을 붙이면, 그 문장 안에서는 SELECT·WHERE 어디서든 테이블을 별칭으로만 불러야 한다. ㄷ 은 별칭 A 를 붙여 놓고 SELECT 에서 T1.C1 으로 불러 ORA-00904(부적합한 식별자) 오류가 난다. ㅁ 도 같은 이유로 WHERE 의 T1.C2 에서 오류가 난다. ㅂ 은 Oracle 이 테이블 별칭 앞에 AS 를 허용하지 않아 ORA-00933(SQL 명령어가 올바르게 종료되지 않음) 오류가 난다. 칼럼 별칭에는 AS 를 써도 된다. ㄱ 은 별칭을 붙였지만 칼럼을 테이블 이름 없이 C1 으로만 불러 문제없다. ㄴ 은 별칭이 없으니 T1.C1 으로 부를 수 있고, ㄹ 은 스키마.테이블.칼럼 으로 끝까지 적은 형태라 맞다. 오류가 나는 것은 ㄷ, ㅁ, ㅂ 이다. 정답은 ③번이다. ① 과 ② 는 WHERE 의 테이블 이름과 AS 별칭을 놓쳤다. ④ 는 별칭을 붙이면 칼럼도 꼭 별칭으로 불러야 한다고 보아 ㄱ 까지 넣었다. 별칭을 쓰면 A.C1 처럼 별칭으로 통일하는 습관을 들이면 이런 실수가 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "ㄱ. SELECT C1 FROM T1 A;\n\nㄴ. SELECT T1.C1 FROM U1.T1;\n\nㄷ. SELECT T1.C1 FROM U1.T1 A;\n\nㄹ. SELECT U1.T1.C1 FROM U1.T1;\n\nㅁ. SELECT A.C1 FROM T1 A\n     WHERE T1.C2 = 1;\n\nㅂ. SELECT A.C1 FROM T1 AS A;"
      }
    ]
  },
  {
    "id": 9862,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 13,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 출력되는 ENAME 을 모두 고른 것은? (순서 무관)",
    "options": [
      "KING",
      "SMITH, ADAMS, JAMES, KING",
      "SMITH, CLARK, ADAMS, JAMES, KING",
      "SMITH, ADAMS, JAMES"
    ],
    "correctIndex": 1,
    "explanation": "AND 가 OR 보다 먼저 계산된다. 그래서 조건은 JOB = 'CLERK' OR (ENAME LIKE 'K%' AND SAL >= 3000) 로 읽힌다. 앞쪽 조건으로 CLERK 인 SMITH, ADAMS, JAMES 가 나오고, 뒤쪽 조건으로 K 로 시작하고 급여가 3000 이상인 KING 이 나온다. 정답은 ②번이다. ① 은 OR 를 먼저 묶어 (CLERK 이거나 K 로 시작) AND SAL >= 3000 으로 계산한 결과다. ③ 은 MANAGER 인 CLARK 까지 넣었는데 어느 쪽 조건에도 맞지 않는다. ④ 는 KING 을 빠뜨렸다. 의도와 다르게 읽힐 수 있는 조건은 괄호로 묶어 쓰는 것이 안전하다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "ENAME",
          "JOB",
          "SAL"
        ],
        "rows": [
          [
            "7369",
            "SMITH",
            "CLERK",
            "800"
          ],
          [
            "7698",
            "BLAKE",
            "MANAGER",
            "2850"
          ],
          [
            "7782",
            "CLARK",
            "MANAGER",
            "2450"
          ],
          [
            "7839",
            "KING",
            "PRESIDENT",
            "5000"
          ],
          [
            "7876",
            "ADAMS",
            "CLERK",
            "1100"
          ],
          [
            "7900",
            "JAMES",
            "CLERK",
            "950"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ENAME\nFROM   EMP\nWHERE  JOB = 'CLERK'\n   OR  ENAME LIKE 'K%'\n  AND  SAL >= 3000;"
      }
    ]
  },
  {
    "id": 9863,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 14,
    "title": "아래 WHERE 절을 Oracle 이 실제로 계산하는 순서대로 괄호를 친 것은?",
    "options": [
      "WHERE NOT (C1 = 1 OR C2 > 2) AND (C3 = 'A' OR C3 = 'B')",
      "WHERE (NOT (C1 = 1) OR C2 > 2) AND (C3 = 'A' OR C3 = 'B')",
      "WHERE NOT (C1 = 1 OR C2 > 2 AND (C3 = 'A' OR C3 = 'B'))",
      "WHERE (NOT (C1 = 1)) OR (C2 > 2 AND (C3 = 'A' OR C3 = 'B'))"
    ],
    "correctIndex": 3,
    "explanation": "WHERE 절의 연산 순서는 괄호 → 비교 연산자 → NOT → AND → OR 이다. 먼저 괄호 안의 C3 = 'A' OR C3 = 'B' 가 한 덩어리가 된다. 다음으로 C1 = 1, C2 > 2 같은 비교가 계산된다. NOT 은 비교보다 늦으므로 바로 뒤의 C1 = 1 결과에만 붙는다. 그다음 AND 가 C2 > 2 와 괄호 덩어리를 묶고, 마지막에 OR 가 두 쪽을 잇는다. 그래서 (NOT (C1 = 1)) OR (C2 > 2 AND (C3 = 'A' OR C3 = 'B')) 다. 정답은 ④번이다. ① 은 OR 를 NOT 과 AND 보다 먼저 묶었다. ② 는 OR 를 AND 보다 먼저 계산했다. 예를 들어 C1 = 2, C2 = 1, C3 = 'C' 인 행은 원래 조건에서 NOT C1 = 1 이 참이라 나오지만, ② 에서는 AND 뒤쪽이 거짓이라 빠진다. ③ 은 NOT 을 가장 나중에 전체에 적용했다. NOT 은 AND·OR 보다 먼저 계산된다. PostgreSQL 16 에서 C1·C2·C3 에 NULL 을 포함한 36가지 조합을 넣어 비교하면 ④ 만 원래 조건과 모든 행의 결과가 같다(①·②·③ 은 각각 14·6·10 행이 다르다).",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "WHERE NOT C1 = 1\n   OR C2 > 2\n  AND (C3 = 'A' OR C3 = 'B')"
      }
    ]
  },
  {
    "id": 9864,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 15,
    "title": "아래 SQL 의 결과(A, B, C, D, E)로 옳은 것은? (Oracle 기준)",
    "options": [
      "36, -35, 35.1, -35, 40",
      "36, -36, 35.1, -36, 40",
      "36, -36, 35.1, -35, 30",
      "36, -36, 35.1, -35, 40"
    ],
    "correctIndex": 3,
    "explanation": "A 의 CEIL 은 인수보다 크거나 같은 가장 작은 정수라 35.08 을 올려 36 이다. B 의 FLOOR 는 인수보다 작거나 같은 가장 큰 정수다. 음수에서는 더 작은 쪽으로 내려가 -35.08 → -36 이다. C 의 ROUND(35.08, 1) 은 소수 둘째 자리에서 반올림해 35.1 이다. D 의 TRUNC 는 부호와 상관없이 소수점 아래를 잘라 버려 -35 다(0 쪽으로 다가감). E 의 ROUND(35.08, -1) 은 자릿수가 음수라 일의 자리에서 반올림해 십의 자리로 맞추므로 40 이다. 36, -36, 35.1, -35, 40 이다. 정답은 ④번이다. ① 은 FLOOR(-35.08) 을 소수점만 버리는 것으로 보아 -35 로 적었다. ② 는 TRUNC(-35.08) 을 FLOOR 처럼 아래로 내려 -36 으로 적었다. ③ 은 ROUND(35.08, -1) 을 반올림 대신 버림으로 계산해 30 으로 적었다. 양수에서는 TRUNC 와 FLOOR 가 같지만 음수에서는 갈린다는 점이 핵심이다. PostgreSQL 16 에서 같은 식을 실행한 결과도 36, -36, 35.1, -35, 40 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT CEIL(35.08)       AS A,\n       FLOOR(-35.08)     AS B,\n       ROUND(35.08, 1)   AS C,\n       TRUNC(-35.08)     AS D,\n       ROUND(35.08, -1)  AS E\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 9865,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 16,
    "title": "아래 두 테이블에 SQL 을 실행했을 때 결과(A, B)로 옳은 것은?",
    "options": [
      "12, 8",
      "13, 13",
      "13, 9",
      "15, 10"
    ],
    "correctIndex": 2,
    "explanation": "CROSS JOIN 은 T1 의 행마다 T2 의 모든 행을 붙여 5 × 3 = 15 행을 만든 뒤 WHERE 로 거른다. C1 이 서로 다른 조합은 C1 이 같은 (1, 1), (2, 2), (3, 3) 세 조합을 뺀 12 행이다. C1 이 같은 세 조합은 OR 뒤의 C2 비교로 다시 살아날 수 있다. (1, 1) 은 C2 가 A 와 A 로 같아 남는다. (2, 2) 는 A 와 B 로 달라 빠진다. (3, 3) 은 B 와 NULL 이라 비교가 UNKNOWN 이 되어 빠진다. 그래서 A = 12 + 1 = 13 이다. B 는 그중 T2.C2 가 NULL 이 아닌 행만 센다. T2 의 C1 = 3 행(C2 가 NULL)은 T1 의 1·2·4·5 와 짝지어진 4 행이 남아 있으므로 13 - 4 = 9 다. 정답은 ③번이다. ① 은 OR 뒤 조건을 놓쳐 C1 이 다른 12 행만 셌다(B 는 그중 NULL 4 행을 뺀 8). ② 는 COUNT(T2.C2) 도 NULL 을 센다고 보았다. ④ 는 WHERE 를 적용하지 않은 전체 조합(15 행, T2.C2 가 NULL 이 아닌 10 행)이다. PostgreSQL 16 에서 실행한 결과도 13, 9 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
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
            "A"
          ],
          [
            "3",
            "B"
          ],
          [
            "4",
            "NULL"
          ],
          [
            "5",
            "B"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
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
            "3",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)     AS A,\n       COUNT(T2.C2) AS B\nFROM   T1 CROSS JOIN T2\nWHERE  T1.C1 <> T2.C1\n   OR  T1.C2 = T2.C2;"
      }
    ]
  },
  {
    "id": 9866,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 17,
    "title": "아래 SQL 의 WHERE 절을 다른 조건으로 바꿔 쓰려 한다. 결과가 달라지지 않는 것은? (T 의 데이터뿐 아니라 어떤 데이터에서도 결과가 같아야 한다)",
    "options": [
      "WHERE C1 IN (1, 3) AND C2 IN (3, 4)",
      "WHERE C1 IN (1, 3) OR C2 IN (3, 4)",
      "WHERE (C1 = 1 OR C2 = 3) AND (C1 = 1 OR C2 = 4)",
      "WHERE C1 = 1 AND (C2 = 3 OR C2 = 4)"
    ],
    "correctIndex": 3,
    "explanation": "(C1, C2) IN ((1, 3), (1, 4)) 는 칼럼 두 개를 짝으로 비교해 (C1 = 1 AND C2 = 3) OR (C1 = 1 AND C2 = 4) 와 같다. T 에서는 ID 1, 2 가 나온다. C1 = 1 을 묶어 내면 C1 = 1 AND (C2 = 3 OR C2 = 4) 가 되므로 ④ 는 어떤 데이터에서도 결과가 같다. 정답은 ④번이다. ① 은 C1 과 C2 를 따로따로 IN 으로 비교해 (3, 3), (3, 4) 처럼 짝이 맞지 않는 ID 4, 5 까지 고른다. ② 는 둘 중 하나만 맞아도 고르므로 T 의 모든 행이 나온다. ③ 을 풀면 C1 = 1 OR (C2 = 3 AND C2 = 4) 인데 뒤쪽은 늘 거짓이라 결국 C1 = 1 이 되어 ID 3 (1, 5) 까지 고른다. 여러 칼럼 IN 은 값을 짝으로 맞춰 비교한다는 점이 핵심이다. PostgreSQL 16 에서 T 에 실행하면 원래 SQL 과 ④ 는 ID 1, 2, ① 은 1·2·4·5, ② 는 전부, ③ 은 1·2·3 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "C1",
          "C2"
        ],
        "rows": [
          [
            "1",
            "1",
            "3"
          ],
          [
            "2",
            "1",
            "4"
          ],
          [
            "3",
            "1",
            "5"
          ],
          [
            "4",
            "3",
            "3"
          ],
          [
            "5",
            "3",
            "4"
          ],
          [
            "6",
            "2",
            "4"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID\nFROM   T\nWHERE  (C1, C2) IN ((1, 3), (1, 4));"
      }
    ]
  },
  {
    "id": 9867,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 18,
    "title": "아래 T 테이블에서 ID 에 밑줄(_) 문자가 들어 있는 행만 정확히 조회하는 SQL 은? (Oracle 기준)",
    "options": [
      "SELECT ID FROM T WHERE ID LIKE '%_%';",
      "SELECT ID FROM T WHERE ID LIKE '%\\_%';",
      "SELECT ID FROM T WHERE ID LIKE '%@_%' ESCAPE '@';",
      "SELECT ID FROM T WHERE ID LIKE '%_%' ESCAPE '_';"
    ],
    "correctIndex": 2,
    "explanation": "LIKE 에서 _ 는 '아무 글자 하나', % 는 '0글자 이상' 이라는 뜻이다. 진짜 밑줄을 찾으려면 ESCAPE 로 정한 문자를 _ 앞에 붙여 특별한 뜻을 없애야 한다. ③ 은 @ 를 이스케이프 문자로 정하고 @_ 로 밑줄 자체를 찾으므로 CLK_98, BL_22, MN_ 만 나온다. 정답은 ③번이다. ① 의 _ 는 아무 글자 하나라서, 한 글자 이상인 6행이 모두 나온다. ② 는 Oracle 에서 ESCAPE 를 지정하지 않으면 \\ 도 그냥 문자다. '\\ 다음에 아무 글자' 가 들어 있는 값을 찾게 되어 K\\Q7 만 나온다. ④ 는 와일드카드 _ 를 이스케이프 문자로 정했다. 그러면 패턴의 _% 가 '진짜 % 문자' 가 되어 '끝이 % 로 끝나는 값' 을 찾는다. T 에는 그런 값이 없어 한 행도 나오지 않는다(X%5 는 % 뒤에 5 가 있다). 이스케이프 문자는 데이터에 잘 나오지 않는 문자(@, # 등)로 고른다. PostgreSQL 16 에서 Oracle 처럼 기본 이스케이프를 끄고(ESCAPE '') 실행하면 ① 6행, ② K\\Q7, ③ CLK_98·BL_22·MN_, ④ 0행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "품명",
          "수량"
        ],
        "rows": [
          [
            "CLK_98",
            "볼펜",
            "10"
          ],
          [
            "BL_22",
            "노트",
            "5"
          ],
          [
            "AB12",
            "지우개",
            "NULL"
          ],
          [
            "X%5",
            "자",
            "3"
          ],
          [
            "K\\Q7",
            "풀",
            "8"
          ],
          [
            "MN_",
            "가위",
            "2"
          ]
        ]
      }
    ]
  },
  {
    "id": 9868,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 19,
    "title": "이메일 형식을 검사하려고 아래 정규 표현식을 썼다. 이 패턴과 일치하지 않는 값은?",
    "options": [
      "hong2026@naver.com",
      "ab_cd@google.ac.kr",
      "abs@abs",
      "admin34@df.co.kr"
    ],
    "correctIndex": 2,
    "explanation": "\\w 는 영문자·숫자·밑줄 한 글자, + 는 앞의 것이 한 번 이상이라는 뜻이다. 패턴은 '단어 @ 단어' 뒤에 '. 단어' 묶음이 한 번 이상 와야 한다. abs@abs 는 @ 뒤에 점으로 시작하는 묶음이 하나도 없어 일치하지 않는다. 정답은 ③번이다. ① 은 .com 한 묶음이 있다. ② 는 밑줄도 \\w 에 들어가고 .ac.kr 두 묶음이 있다. ④ 는 .co.kr 두 묶음이 있다. 괄호 뒤의 + 가 묶음 전체의 반복이라는 점이 핵심이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "\\w+@\\w+(\\.\\w+)+"
      }
    ]
  },
  {
    "id": 9869,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 20,
    "title": "두 지점의 접수 테이블에서 다음 접수번호를 구하려고 아래 SQL 을 각각 실행했다. 식 NVL(MAX(접수번호), 0) + 1 대신 넣었을 때 두 테이블 모두에서 같은 값을 돌려주는 식은? (Oracle 기준)",
    "options": [
      "COALESCE(MAX(접수번호) + 1, 1)",
      "NULLIF(MAX(접수번호) + 1, NULL)",
      "NULLIF(MAX(접수번호), NULL) + 1",
      "CASE WHEN MAX(접수번호) = NULL\n     THEN 1\n     ELSE MAX(접수번호) + 1 END"
    ],
    "correctIndex": 0,
    "explanation": "원래 식은 서울지점에서 MAX(접수번호) 가 NULL 을 뺀 3, 7, 5 중 7 이라 8 이다. 부산지점은 접수번호가 모두 NULL 이라 MAX 도 NULL 이고, NVL 로 0 을 만든 뒤 1 을 더해 1 이다. 네 식 모두 서울지점에서는 8 이 나오므로, 갈리는 곳은 MAX 가 NULL 인 부산지점이다. ① COALESCE(MAX(접수번호) + 1, 1) 은 MAX(접수번호) + 1 이 NULL 이면 1 을 돌려줘 부산지점에서도 1 이다. 정답은 ①번이다. ② NULLIF(x, NULL) 은 x 와 NULL 을 = 로 비교하는데 그 결과가 참이 될 수 없어 늘 x 를 돌려준다. 부산지점에서 x 가 NULL 이라 결과도 NULL 이다. ③ 도 같은 이유로 NULL + 1 = NULL 이다. ④ 의 MAX(접수번호) = NULL 은 늘 UNKNOWN 이라 ELSE 로 가고, NULL + 1 이 되어 NULL 이다. NULL 은 IS NULL 로만 확인할 수 있다. PostgreSQL 16 에서 NVL 을 COALESCE 로 바꿔 실행하면 서울지점은 다섯 식 모두 8, 부산지점은 원래 식과 ① 만 1 이고 나머지는 NULL 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "서울지점_접수",
        "headers": [
          "고객명",
          "접수번호",
          "상태"
        ],
        "rows": [
          [
            "김민수",
            "3",
            "완료"
          ],
          [
            "이영희",
            "NULL",
            "대기"
          ],
          [
            "박철수",
            "7",
            "완료"
          ],
          [
            "최지우",
            "5",
            "완료"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "부산지점_접수",
        "headers": [
          "고객명",
          "접수번호",
          "상태"
        ],
        "rows": [
          [
            "정하늘",
            "NULL",
            "대기"
          ],
          [
            "한지민",
            "NULL",
            "대기"
          ],
          [
            "윤서준",
            "NULL",
            "취소"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT NVL(MAX(접수번호), 0) + 1\nFROM   서울지점_접수;\n\nSELECT NVL(MAX(접수번호), 0) + 1\nFROM   부산지점_접수;"
      }
    ]
  },
  {
    "id": 9870,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 21,
    "title": "부양가족이 한 명도 없는 직원을 조회하려 한다. 빈칸 (ㄱ), (ㄴ) 에 들어갈 내용으로 옳은 것은?",
    "options": [
      "(ㄱ) EXISTS, (ㄴ) A.사원번호 = B.사원번호",
      "(ㄱ) EXISTS, (ㄴ) A.사원번호 <> B.사원번호",
      "(ㄱ) NOT EXISTS, (ㄴ) A.사원번호 = B.사원번호",
      "(ㄱ) NOT EXISTS, (ㄴ) A.사원번호 <> B.사원번호"
    ],
    "correctIndex": 2,
    "explanation": "직원마다 '그 사원번호로 등록된 부양가족이 있는가' 를 확인해, 하나도 없을 때만 고르면 된다. 서브쿼리에서 A.사원번호 = B.사원번호 로 자기 가족을 찾고, NOT EXISTS 로 '없으면 참' 을 만든다. 부양가족 테이블에 없는 102 이서연, 104 최유진 이 나온다. 정답은 ③번이다. ① 은 반대로 부양가족이 있는 101 김민수, 103 박지훈, 105 정하늘 을 고른다. ② 는 '나와 다른 사원번호의 가족이 하나라도 있는가' 라서, 부양가족에 여러 사원의 가족이 섞여 있는 한 다섯 명 모두 참이 된다. ④ 는 '나와 다른 사원번호의 가족이 하나도 없는가' 라서, 모든 직원에게 다른 사원의 가족이 있어 아무도 나오지 않는다. PostgreSQL 16 에서 실행하면 ① 김민수·박지훈·정하늘, ② 다섯 명 모두, ③ 이서연·최유진, ④ 0 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "직원",
        "headers": [
          "사원번호",
          "이름",
          "부서"
        ],
        "rows": [
          [
            "101",
            "김민수",
            "영업"
          ],
          [
            "102",
            "이서연",
            "개발"
          ],
          [
            "103",
            "박지훈",
            "영업"
          ],
          [
            "104",
            "최유진",
            "인사"
          ],
          [
            "105",
            "정하늘",
            "개발"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "부양가족",
        "headers": [
          "사원번호",
          "가족명",
          "관계"
        ],
        "rows": [
          [
            "101",
            "김하나",
            "배우자"
          ],
          [
            "101",
            "김두리",
            "자녀"
          ],
          [
            "103",
            "박세나",
            "자녀"
          ],
          [
            "105",
            "정우주",
            "배우자"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A.사원번호, A.이름\nFROM   직원 A\nWHERE  (ㄱ) (SELECT 1\n              FROM   부양가족 B\n              WHERE  (ㄴ));"
      }
    ]
  },
  {
    "id": 9871,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 22,
    "title": "아래 T 테이블을 조회해 [결과] 를 얻는 SQL 로 옳은 것은? (Oracle 기준)",
    "options": [
      "SELECT * FROM (SELECT 그룹, MONTH, AMT FROM T) PIVOT (SUM(AMT) FOR MONTH IN ('JAN' AS JAN, 'FEB' AS FEB, 'MAR' AS MAR));",
      "SELECT * FROM T UNPIVOT (AMT FOR MONTH IN (JAN, FEB, MAR));",
      "SELECT * FROM (SELECT 그룹, AMT FROM T) UNPIVOT (AMT FOR MONTH IN (JAN, FEB, MAR));",
      "SELECT * FROM (SELECT MONTH, AMT FROM T) PIVOT (SUM(AMT) FOR MONTH IN ('JAN' AS JAN, 'FEB' AS FEB, 'MAR' AS MAR));"
    ],
    "correctIndex": 0,
    "explanation": "행으로 늘어선 MONTH 값을 칼럼(JAN, FEB, MAR)으로 돌리는 것이 PIVOT 이다. PIVOT 은 FOR 칼럼(MONTH)과 집계 대상(AMT)을 뺀 나머지 칼럼(여기서는 그룹)으로 행을 묶는다. ① 은 인라인 뷰에 그룹·MONTH·AMT 를 모두 두어 그룹별로 한 행씩 a, b 두 행이 나온다. 정답은 ①번이다. ②·③ 의 UNPIVOT 은 반대로 칼럼을 행으로 내리는 연산이고, T 에는 JAN·FEB·MAR 칼럼이 없어 실행되지 않는다. ④ 는 인라인 뷰에 그룹이 없어 묶을 기준이 사라지므로, 전체가 한 행(JAN 250, FEB 350, MAR 450)으로 합쳐진다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "그룹",
          "MONTH",
          "AMT"
        ],
        "rows": [
          [
            "a",
            "JAN",
            "100"
          ],
          [
            "a",
            "FEB",
            "150"
          ],
          [
            "a",
            "MAR",
            "200"
          ],
          [
            "b",
            "JAN",
            "150"
          ],
          [
            "b",
            "FEB",
            "200"
          ],
          [
            "b",
            "MAR",
            "250"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "[결과]",
        "headers": [
          "그룹",
          "JAN",
          "FEB",
          "MAR"
        ],
        "rows": [
          [
            "a",
            "100",
            "150",
            "200"
          ],
          [
            "b",
            "150",
            "200",
            "250"
          ]
        ]
      }
    ]
  },
  {
    "id": 9872,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 23,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 출력되는 ID 의 순서로 옳은 것은? (Oracle 기준)",
    "options": [
      "NULL, 999, 100, 300",
      "999, 100, 300, NULL",
      "100, 300, 999, NULL",
      "999, 100, 300"
    ],
    "correctIndex": 1,
    "explanation": "GROUP BY 는 NULL 도 하나의 그룹으로 묶는다. ID 별 건수는 100 이 2, 200 이 3, 300 이 2, 999 가 2, NULL 이 2 라 HAVING COUNT(*) = 2 로 100, 300, 999, NULL 네 그룹이 남는다. 정렬 키는 999 면 0, 아니면 ID 그대로다. NULL 그룹은 ID = 999 비교가 UNKNOWN 이라 ELSE 로 가서 키도 NULL 이다. Oracle 은 오름차순에서 NULL 을 맨 뒤에 두므로 999(0) → 100 → 300 → NULL 순이다. 정답은 ②번이다. ① 은 NULL 이 오름차순에서 맨 앞에 온다고 보았다(SQL Server 방식). ③ 은 CASE 식을 무시하고 ID 로 정렬했다. ④ 는 NULL 이 GROUP BY 에서 빠진다고 착각했다. PostgreSQL 16 도 오름차순 기본값이 NULLS LAST 라 999, 100, 300, NULL 순으로 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "AMT"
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
            "5"
          ],
          [
            "200",
            "5"
          ],
          [
            "200",
            "5"
          ],
          [
            "300",
            "30"
          ],
          [
            "300",
            "40"
          ],
          [
            "999",
            "1"
          ],
          [
            "999",
            "2"
          ],
          [
            "NULL",
            "7"
          ],
          [
            "NULL",
            "8"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID, SUM(AMT) AS TOT\nFROM   T\nGROUP  BY ID\nHAVING COUNT(*) = 2\nORDER  BY (CASE WHEN ID = 999 THEN 0\n                ELSE ID END);"
      }
    ]
  },
  {
    "id": 9873,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 24,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "8425",
      "11425",
      "2975",
      "6000"
    ],
    "correctIndex": 0,
    "explanation": "인라인 뷰의 위쪽은 직무별 최고 급여(MANAGER 2975, ANALYST 3000), 아래쪽은 직무별 최저 급여(MANAGER 2450, ANALYST 3000)다. UNION 은 중복을 지워 2975, 3000, 2450 세 값이 남는다. 합은 8425 다. 정답은 ①번이다. ② 11425 는 3000 을 두 번 더한 UNION ALL 의 결과다. ③ 2975 는 MANAGER 의 최고 급여 하나만 본 값이다. ④ 6000 은 ANALYST 두 사람의 급여 합이다. PostgreSQL 16 에서 실행한 결과도 8425 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "JOB",
          "SAL"
        ],
        "rows": [
          [
            "MANAGER",
            "2975"
          ],
          [
            "MANAGER",
            "2850"
          ],
          [
            "MANAGER",
            "2450"
          ],
          [
            "ANALYST",
            "3000"
          ],
          [
            "ANALYST",
            "3000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(SAL)\nFROM  (SELECT MAX(SAL) AS SAL\n         FROM EMP GROUP BY JOB\n       UNION\n       SELECT MIN(SAL) AS SAL\n         FROM EMP GROUP BY JOB) A;"
      }
    ]
  },
  {
    "id": 9874,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 25,
    "title": "아래 주문·등급 테이블에 SQL 을 실행했을 때 결과의 등급을 고객ID 순서대로 나열한 것은?",
    "options": [
      "VVIP, VIP",
      "VIP, GOLD",
      "결과 없음(공집합)",
      "VVIP, VIP, GOLD, SILVER"
    ],
    "correctIndex": 0,
    "explanation": "인라인 뷰가 고객별 주문금액 합계를 먼저 구한다. 고객 1 은 1,500,000 + 600,000 = 2,100,000, 고객 2 는 450,000 + 150,000 = 600,000 이다. 이 합계를 등급의 최소~최대 구간에 BETWEEN 으로 맞추면(비등가 조인) 2,100,000 은 VVIP, 600,000 은 VIP 다. 정답은 ①번이다. ② 는 주문 한 건씩의 금액으로 등급을 매긴 것처럼 계산했다. ③ 은 합계가 구간에 들어가지 않는다고 보았다. ④ 는 조인 결과가 등급 수만큼 나온다고 착각했다. PostgreSQL 16 에서 실행한 결과도 VVIP, VIP 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "고객ID",
          "주문금액"
        ],
        "rows": [
          [
            "1",
            "1",
            "1500000"
          ],
          [
            "2",
            "1",
            "600000"
          ],
          [
            "3",
            "2",
            "450000"
          ],
          [
            "4",
            "2",
            "150000"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "등급",
        "headers": [
          "등급",
          "최소금액",
          "최대금액"
        ],
        "rows": [
          [
            "VVIP",
            "1000001",
            "10000000"
          ],
          [
            "VIP",
            "100001",
            "1000000"
          ],
          [
            "GOLD",
            "10001",
            "100000"
          ],
          [
            "SILVER",
            "0",
            "10000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A.고객ID, B.등급\nFROM  (SELECT 고객ID,\n               SUM(주문금액) AS 합계\n         FROM  주문\n        GROUP  BY 고객ID) A\nJOIN   등급 B\n  ON   A.합계 BETWEEN B.최소금액\n                  AND B.최대금액\nORDER  BY A.고객ID;"
      }
    ]
  },
  {
    "id": 9875,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 26,
    "title": "아래 주문 테이블에 SQL 의 ㉠ 자리에 보기를 각각 넣어 실행했을 때, 결과의 행 순서가 나머지 셋과 다른 것은? (Oracle 기준)",
    "options": [
      "주문번호, 최고금액",
      "주문번호, NVL(최고금액, 0)",
      "주문번호, 최고금액 NULLS LAST",
      "주문번호, 3"
    ],
    "correctIndex": 1,
    "explanation": "Oracle 의 오름차순 정렬은 NULL 을 맨 뒤에 둔다. ① 은 주문번호 1 안에서 300, 500, NULL, 주문번호 2 안에서 700, NULL 순이다. ③ 의 NULLS LAST 는 기본값과 같아 순서가 같다. ④ 의 3 은 SELECT 목록의 세 번째 칼럼(최고금액)이라 ① 과 같다. ② 는 NULL 을 0 으로 바꿔 정렬하므로 NULL 인 행이 각 주문번호의 맨 앞으로 온다. 정답은 ②번이다. 정렬에 NVL 을 쓰면 NULL 의 위치가 바뀐다는 점, 그리고 ORDER BY 의 숫자는 칼럼 위치라는 점이 함께 나온 문제다. PostgreSQL 16 도 오름차순 기본값이 NULLS LAST 라 같은 순서가 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "상품코드",
          "최고금액"
        ],
        "rows": [
          [
            "1",
            "P1",
            "500"
          ],
          [
            "1",
            "P2",
            "NULL"
          ],
          [
            "1",
            "P3",
            "300"
          ],
          [
            "2",
            "P4",
            "NULL"
          ],
          [
            "2",
            "P5",
            "700"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 주문번호, 상품코드, 최고금액\nFROM   주문\nORDER  BY ㉠;"
      }
    ]
  },
  {
    "id": 9876,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 27,
    "title": "아래 EMP 테이블에서 급여가 가장 큰 사원 한 명의 급여를 ROWNUM 으로 구해 5000 을 얻으려 한다. 옳은 SQL 은? (ORDER BY 없이 읽으면 표의 순서대로 나온다)",
    "options": [
      "SELECT SUM(SAL)\nFROM   (SELECT SAL FROM EMP\n        ORDER  BY SAL DESC)\nWHERE  ROWNUM <= 1;",
      "SELECT SAL\nFROM   EMP\nWHERE  ROWNUM <= 1\nORDER  BY SAL DESC;",
      "SELECT SUM(SAL)\nFROM   EMP\nWHERE  ROWNUM <= 1;",
      "SELECT SUM(SAL)\nFROM   (SELECT SAL FROM EMP\n        WHERE  ROWNUM <= 1\n        ORDER  BY SAL DESC);"
    ],
    "correctIndex": 0,
    "explanation": "ROWNUM 은 행을 읽는 순간 매겨지고, ORDER BY 는 그 뒤에 처리된다. 그래서 '정렬한 뒤 첫 행' 을 원하면 인라인 뷰에서 먼저 정렬하고 바깥에서 ROWNUM 으로 잘라야 한다. ① 은 급여 내림차순으로 정렬한 뒤 첫 행 5000 을 고른다. 정답은 ①번이다. ② 는 표 순서대로 첫 행(SMITH 800)을 먼저 고르고 나서 정렬해 800 이 나온다. ③ 도 첫 행 800 이다. ④ 는 인라인 뷰 안에서 이미 첫 행 800 만 남긴 뒤 정렬해 800 이다. Top-N 은 '안에서 정렬, 밖에서 ROWNUM' 으로 기억한다.",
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
            "7369",
            "SMITH",
            "800"
          ],
          [
            "7499",
            "ALLEN",
            "1600"
          ],
          [
            "7566",
            "JONES",
            "2975"
          ],
          [
            "7839",
            "KING",
            "5000"
          ],
          [
            "7698",
            "BLAKE",
            "2850"
          ],
          [
            "7902",
            "FORD",
            "3000"
          ]
        ]
      }
    ]
  },
  {
    "id": 9877,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 28,
    "title": "아래 회원, 주문, 포인트 테이블에 [SQL 1] 과 [SQL 2] 를 실행했을 때 결과(행 수, 합계)를 차례로 나열한 것은?",
    "options": [
      "[SQL 1] 5행, 1500\n[SQL 2] 6행, 1700",
      "[SQL 1] 2행, 600\n[SQL 2] 2행, 600",
      "[SQL 1] 4행, 1100\n[SQL 2] 4행, 1100",
      "[SQL 1] 5행, 1500\n[SQL 2] 5행, 1500"
    ],
    "correctIndex": 3,
    "explanation": "두 SQL 모두 마지막에 포인트를 RIGHT OUTER JOIN 하므로 포인트의 다섯 행은 짝이 있든 없든 모두 남는다. 바깥 조인의 ON 조건은 짝을 고를 뿐 기준 쪽 행을 지우지 않는다. [SQL 1] 은 회원과 주문을 이을 때 B.회원ID <> 2 라 회원 2 의 주문 두 건(O2, O4)이 짝에서 빠진다. 그 결과 B.회원ID 가 있는 것은 1(O1)과 5(O5)뿐이라 포인트의 1, 5 만 짝을 찾고, 포인트의 2, 3, NULL 은 주문 쪽이 NULL 인 채로 남아 5 행이다. [SQL 2] 는 회원–주문을 먼저 이어 회원 2 가 두 행(O2, O4)이 되지만, 포인트와 이을 때 B.회원ID <> 2 라 포인트의 2 는 짝을 찾지 못하고 한 행으로만 남는다. 역시 5 행이다. 두 SQL 모두 SUM(C.포인트) 는 포인트 다섯 행의 합 100 + 200 + 300 + 400 + 500 = 1500 이다. 정답은 ④번이다. ① 은 [SQL 2] 의 B.회원ID <> 2 를 무시해 포인트 2 가 주문 두 건과 이어진다고 보았다(6 행, 1700). ② 는 ON 의 조건이 WHERE 처럼 짝 없는 행을 지운다고 보았다. ③ 은 회원ID 가 NULL 인 포인트 행이 빠진다고 보았다. PostgreSQL 16 에서 실행한 결과도 두 SQL 모두 5 행, 1500 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "회원ID",
          "이름",
          "지역"
        ],
        "rows": [
          [
            "1",
            "김",
            "서울"
          ],
          [
            "2",
            "이",
            "부산"
          ],
          [
            "3",
            "박",
            "서울"
          ],
          [
            "NULL",
            "비회원",
            "대구"
          ],
          [
            "5",
            "최",
            "부산"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "회원ID",
          "주문번호",
          "금액"
        ],
        "rows": [
          [
            "1",
            "O1",
            "5"
          ],
          [
            "2",
            "O2",
            "NULL"
          ],
          [
            "4",
            "O3",
            "7"
          ],
          [
            "2",
            "O4",
            "3"
          ],
          [
            "5",
            "O5",
            "8"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "포인트",
        "headers": [
          "회원ID",
          "구분",
          "포인트"
        ],
        "rows": [
          [
            "1",
            "적립",
            "100"
          ],
          [
            "2",
            "적립",
            "200"
          ],
          [
            "3",
            "사용",
            "300"
          ],
          [
            "NULL",
            "적립",
            "400"
          ],
          [
            "5",
            "적립",
            "500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- [SQL 1]\nSELECT COUNT(*), SUM(C.포인트)\nFROM   회원 A\nLEFT  OUTER JOIN 주문 B\n  ON   A.회원ID = B.회원ID\n AND   B.회원ID <> 2\nRIGHT OUTER JOIN 포인트 C\n  ON   C.회원ID = B.회원ID;\n-- [SQL 2]\nSELECT COUNT(*), SUM(C.포인트)\nFROM   회원 A\nLEFT  OUTER JOIN 주문 B\n  ON   A.회원ID = B.회원ID\nRIGHT OUTER JOIN 포인트 C\n  ON   C.회원ID = B.회원ID\n AND   B.회원ID <> 2;"
      }
    ]
  },
  {
    "id": 9878,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 29,
    "title": "아래 SQL 의 결과(A, B, C)로 옳은 것은? (Oracle 기준)",
    "options": [
      "A 01-31 24:05\nB 01-31 24:55\nC 02-01 23:55",
      "A 02-01 00:05\nB 02-01 00:55\nC 02-01 23:55",
      "A 02-01 00:05\nB 01-31 00:55\nC 02-01 23:55",
      "A 02-01 00:05\nB 02-01 00:55\nC 01-31 23:56"
    ],
    "correctIndex": 1,
    "explanation": "Oracle 에서 날짜에 숫자를 더하면 그 숫자를 '일' 로 본다. 10 / (24 × 60) 일은 10분, 1 / 24 일은 1시간, 1 은 하루다. D 는 2026-01-31 23:55 다. A 는 10분 뒤라 자정을 넘어 2026-02-01 00:05 가 되고, TO_CHAR 로 만든 '2026-02-01 00:05' 에서 SUBSTR(…, 6) 은 6번째 글자부터라 '02-01 00:05' 다. B 는 1시간 뒤라 02-01 00:55, C 는 하루 뒤라 02-01 23:55 다. 정답은 ②번이다. ① 은 HH24 에 24시가 있다고 보았다. HH24 는 00~23 이라 자정을 넘으면 다음 날 00시가 된다. ③ 은 B 에서 시각만 넘기고 날짜를 바꾸지 않았다. ④ 는 + 1 을 1분으로 보았다. 숫자 1 은 하루다. PostgreSQL 16 에서 같은 시각에 10분·1시간·하루를 더해 같은 형식으로 바꾼 결과도 02-01 00:05, 02-01 00:55, 02-01 23:55 다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SUBSTR(\n         TO_CHAR(D + 10 / (24 * 60),\n                 'YYYY-MM-DD HH24:MI'),\n         6) AS A,\n       TO_CHAR(D + 1 / 24,\n               'MM-DD HH24:MI') AS B,\n       TO_CHAR(D + 1,\n               'MM-DD HH24:MI') AS C\nFROM  (SELECT TO_DATE(\n          '2026-01-31 23:55',\n          'YYYY-MM-DD HH24:MI') AS D\n         FROM DUAL);"
      }
    ]
  },
  {
    "id": 9879,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 30,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 결과(A, B, C)로 옳은 것은?",
    "options": [
      "NULL, 4, 14",
      "6, 5, 14",
      "6, 4, 14",
      "6, 4, 6"
    ],
    "correctIndex": 2,
    "explanation": "COALESCE 는 인수 중 처음으로 NULL 이 아닌 값을 돌려준다. 앞에서부터 보므로 인수 순서가 결과를 바꾼다. COALESCE(COL1, COL2, COL3) 는 행마다 1, 2, 3, NULL, 0 이다. 넷째 행은 세 칸 모두 NULL 이라 결과도 NULL 이고, 다섯째 행은 COL1 이 0 이라(0 은 NULL 이 아님) 0 이다. A 는 SUM 이 NULL 을 건너뛰어 1 + 2 + 3 + 0 = 6, B 는 COUNT 가 NULL 이 아닌 값만 세어 4 다. C 는 인수 순서를 거꾸로 해 COL3 부터 본다. 3, 3, 3, NULL, 5 라 합이 14 다. 정답은 ③번이다. ① 은 NULL 이 섞이면 SUM 도 NULL 이 된다고 보았다. ② 는 COUNT 가 NULL 결과까지 센다고 보았다. ④ 는 인수 순서를 바꿔도 결과가 같다고 착각했다. PostgreSQL 16 에서 실행한 결과도 6, 4, 14 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "COL1",
          "COL2",
          "COL3"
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
            "NULL",
            "5"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(COALESCE(COL1, COL2, COL3))\n         AS A,\n       COUNT(COALESCE(COL1, COL2,\n                      COL3)) AS B,\n       SUM(COALESCE(COL3, COL2, COL1))\n         AS C\nFROM   T;"
      }
    ]
  },
  {
    "id": 9880,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 31,
    "title": "아래 두 테이블을 조인해 회원번호별 CNT, TOT 를 구하는 SQL 에 대한 설명으로 옳은 것은?",
    "options": [
      "회원번호 1003 의 CNT 는 2 다.",
      "회원번호 1005 의 TOT 는 10 이다.",
      "(ㄱ) 조건을 지우면 결과는 25 행이다.",
      "(ㄱ) 을 B.TYPEB BETWEEN A.COL1 AND A.COL2 로 바꿔도 결과가 같다."
    ],
    "correctIndex": 1,
    "explanation": "CASE 식은 COL1 과 COL2 중 작은 값을 고른다. 회원별로 1001 은 1, 1002 는 1, 1003 은 3, 1004 는 2, 1005 는 4 다. 그 값 이하인 TYPEB 와 짝을 지으므로 1005 는 1~4 의 4행, TOT = 1 + 2 + 3 + 4 = 10 이다. 정답은 ②번이다. ① 1003 은 1~3 의 3행이라 CNT 가 3 이다. ③ (ㄱ) 을 지우면 조인은 25 행이 되지만, GROUP BY 회원번호로 묶여 결과는 5행이다. ④ BETWEEN COL1 AND COL2 는 COL1 이 COL2 보다 큰 1003·1004 에서 범위가 거꾸로라 0행이 되고, 1002 는 1~2 의 2행이 되어 결과가 달라진다. PostgreSQL 16 에서 실행하면 1005 는 CNT 4, TOT 10 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A 테이블",
        "headers": [
          "회원번호",
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "1001",
            "1",
            "1"
          ],
          [
            "1002",
            "1",
            "2"
          ],
          [
            "1003",
            "4",
            "3"
          ],
          [
            "1004",
            "3",
            "2"
          ],
          [
            "1005",
            "4",
            "5"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "TYPEB",
          "등급명",
          "할인율"
        ],
        "rows": [
          [
            "1",
            "브론즈",
            "0"
          ],
          [
            "2",
            "실버",
            "5"
          ],
          [
            "3",
            "골드",
            "10"
          ],
          [
            "4",
            "플래티넘",
            "15"
          ],
          [
            "5",
            "VIP",
            "20"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A.회원번호,\n       COUNT(*)     AS CNT,\n       SUM(B.TYPEB) AS TOT\nFROM   A, B\nWHERE  CASE WHEN A.COL1 > A.COL2\n            THEN A.COL2\n            ELSE A.COL1 END\n       >= B.TYPEB          -- (ㄱ)\nGROUP  BY A.회원번호;"
      }
    ]
  },
  {
    "id": 9881,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 32,
    "title": "A, B 의 ID 가 각 테이블의 기본키일 때 아래 SQL 과 결과가 같은 것은? (Oracle 기준)",
    "options": [
      "SELECT ID FROM A MINUS SELECT ID FROM B;",
      "SELECT ID FROM A INTERSECT SELECT ID FROM B;",
      "SELECT ID FROM A UNION SELECT ID FROM B;",
      "SELECT ID FROM B MINUS SELECT ID FROM A;"
    ],
    "correctIndex": 0,
    "explanation": "NOT IN 서브쿼리는 A 의 ID 중 B 에 없는 것, 즉 1, 2 를 고른다. A 에서 B 를 빼는 MINUS 도 1, 2 다. 정답은 ①번이다. ② INTERSECT 는 양쪽에 다 있는 3, 4 다. ③ UNION 은 1~5 전부다. ④ 는 B 에서 A 를 빼 5 만 남는다. 두 SQL 이 같으려면 B.ID 에 NULL 이 없어야 하는데, 기본키라 NULL 이 들어갈 수 없어 늘 같다(서브쿼리에 NULL 이 있으면 NOT IN 은 아무 행도 돌려주지 않는다). PostgreSQL 16 에서는 MINUS 대신 EXCEPT 로 실행해 1, 2 를 확인했다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "이름",
          "부서"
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "이름",
          "부서"
        ],
        "rows": [
          [
            "3",
            "박",
            "영업"
          ],
          [
            "4",
            "최",
            "총무"
          ],
          [
            "5",
            "정",
            "인사"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A.ID\nFROM   A\nWHERE  A.ID NOT IN (SELECT B.ID\n                     FROM   B);"
      }
    ]
  },
  {
    "id": 9882,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 33,
    "title": "ID 가 1~5 인 5 행이 COMMIT 되어 있는 T 테이블에 아래 SQL 을 차례로 실행했다. 마지막 SELECT 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "5",
      "4",
      "3",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "DELETE 는 DML 이라 COMMIT 전이면 ROLLBACK 으로 되돌릴 수 있고, TRUNCATE 는 DDL 이라 실행 전후로 자동 COMMIT 되어 되돌릴 수 없다. 첫 DELETE 로 1·2 가 지워졌다가 ROLLBACK 으로 다시 5 행이 된다. 두 번째 DELETE 로 5 가 지워져 4 행이 된 상태에서 TRUNCATE 를 실행하면, 그 앞의 DELETE 까지 자동으로 COMMIT 되고 테이블이 비워진다. 마지막 ROLLBACK 은 되돌릴 것이 없어 0 이다. 정답은 ④번이다. ① 은 TRUNCATE 도 ROLLBACK 으로 처음 상태까지 되돌린다고 보았다. ② 는 TRUNCATE 만 되돌아가고 앞의 DELETE 는 남는다고 보았다. ③ 은 첫 DELETE 의 ROLLBACK 을 놓쳤다. TRUNCATE 는 행을 하나씩 지우며 기록을 남기는 DELETE 보다 훨씬 가볍지만, 대신 되돌릴 수 없다. PostgreSQL 은 TRUNCATE 도 트랜잭션 안에서 되돌릴 수 있어서, TRUNCATE 앞뒤에 COMMIT 을 넣어 Oracle 과 같게 맞춰 실행했고 0 이 나왔다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "DELETE FROM T WHERE ID <= 2;\nROLLBACK;\nDELETE FROM T WHERE ID = 5;\nTRUNCATE TABLE T;\nROLLBACK;\nSELECT COUNT(*) FROM T;"
      }
    ]
  },
  {
    "id": 9883,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 34,
    "title": "아래 성적 테이블에 SQL 을 실행했을 때 결과를 출력 순서대로 나열한 것은?",
    "options": [
      "B, A, A, S",
      "A, A, A, S",
      "A, A, S, A",
      "S, A, A, S"
    ],
    "correctIndex": 1,
    "explanation": "점수 순으로 정렬하면 50, 150, 300, 450 이다. CASE 는 위에서부터 처음 맞는 WHEN 하나만 쓴다. 50 은 첫 조건 300 이하에 먼저 걸려 A 가 되고, 두 번째 조건(100 이하)까지 내려가지 않는다. 150·300 도 A, 450 은 어느 조건에도 맞지 않아 S 다. 정답은 ②번이다. ① 은 50 이 B 로 간다고 보았는데, 그러려면 100 이하 조건이 먼저 와야 한다. ③ 은 정렬 기준을 학번으로 보았다. ④ 는 ELSE 를 잘못 적용했다. 범위가 겹치는 조건은 좁은 범위부터 적어야 의도대로 나뉜다.",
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
            "1",
            "300"
          ],
          [
            "2",
            "50"
          ],
          [
            "3",
            "450"
          ],
          [
            "4",
            "150"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT CASE WHEN 점수 <= 300 THEN 'A'\n            WHEN 점수 <= 100 THEN 'B'\n            ELSE 'S' END AS 등급\nFROM   성적\nORDER  BY 점수;"
      }
    ]
  },
  {
    "id": 9884,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 35,
    "title": "아래 EMP 테이블에서 실행할 때 오류가 나는 SQL 은?",
    "options": [
      "SELECT EMP_NAME FROM EMP WHERE SAL > (SELECT SAL FROM EMP WHERE EMP_ID = 1170);",
      "SELECT EMP_NAME FROM EMP WHERE SAL > (SELECT AVG(SAL) FROM EMP);",
      "SELECT EMP_NAME FROM EMP WHERE SAL > ALL (SELECT SAL FROM EMP WHERE DEPT_ID = 10);",
      "SELECT EMP_NAME FROM EMP WHERE SAL > (SELECT SAL FROM EMP WHERE DEPT_ID = 10);"
    ],
    "correctIndex": 3,
    "explanation": "> 처럼 단일 행 비교 연산자 뒤의 서브쿼리는 한 행만 돌려줘야 한다. ④ 의 서브쿼리는 10번 부서의 3000, 2500 두 행을 돌려줘 ORA-01427(단일 행 서브쿼리가 둘 이상의 행을 반환) 오류가 난다. 정답은 ④번이다. ① 은 기본키로 한 사람을 찾아 한 행이다. ② 는 집계 함수라 늘 한 행이다. ③ 은 여러 행이 나와도 되는 ALL 을 써서, 3000 과 2500 보다 모두 큰 최유진이 나온다. 여러 행이 나올 수 있으면 IN, ANY, ALL 같은 다중 행 연산자를 쓴다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP (기본키: EMP_ID)",
        "headers": [
          "EMP_ID",
          "EMP_NAME",
          "DEPT_ID",
          "SAL"
        ],
        "rows": [
          [
            "1150",
            "김민수",
            "10",
            "3000"
          ],
          [
            "1160",
            "이서연",
            "10",
            "2500"
          ],
          [
            "1170",
            "박지훈",
            "20",
            "2800"
          ],
          [
            "1180",
            "최유진",
            "20",
            "3500"
          ],
          [
            "1190",
            "정하늘",
            "30",
            "2000"
          ]
        ]
      }
    ]
  },
  {
    "id": 9885,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 36,
    "title": "아래 학생 테이블에서 성적이 높은 순서로 [결과] 와 같이 순위를 구하려 한다. 빈칸 (ㄱ), (ㄴ) 에 알맞은 것은?",
    "options": [
      "(ㄱ) COUNT(*) - 1, (ㄴ) T1.성적 > T2.성적",
      "(ㄱ) COUNT(*) - 1, (ㄴ) T1.성적 < T2.성적",
      "(ㄱ) COUNT(*) + 1, (ㄴ) T1.성적 > T2.성적",
      "(ㄱ) COUNT(*) + 1, (ㄴ) T1.성적 < T2.성적"
    ],
    "correctIndex": 3,
    "explanation": "[결과] 는 80점 둘이 같은 3위이고 다음 70점이 4위라, 동점이 있어도 순위를 건너뛰지 않는다(DENSE_RANK 와 같은 모양). T2 는 서로 다른 성적만 모은 집합이다. 내 성적보다 높은 서로 다른 성적이 몇 개인지 세고(T1.성적 < T2.성적) 1 을 더하면 순위가 된다. 100점은 더 높은 성적이 0개라 1위, 80점은 100·90 두 개라 3위, 70점은 세 개라 4위다. 정답은 ④번이다. ① 과 ③ 은 나보다 낮은 성적을 세어 순서가 거꾸로 된다. ② 는 1 을 빼서 0 위부터 시작한다. DISTINCT 를 빼고 원래 테이블을 세면 동점자 수만큼 건너뛰는 RANK 모양(80점 다음 70점이 5위)이 된다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "학생",
        "headers": [
          "이름",
          "성적"
        ],
        "rows": [
          [
            "가",
            "100"
          ],
          [
            "나",
            "90"
          ],
          [
            "다",
            "80"
          ],
          [
            "라",
            "80"
          ],
          [
            "마",
            "70"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT T1.이름, T1.성적,\n       (SELECT (ㄱ)\n          FROM (SELECT DISTINCT 성적\n                  FROM 학생) T2\n         WHERE (ㄴ)) AS 순위\nFROM   학생 T1\nORDER  BY 순위, T1.이름;"
      },
      {
        "type": "table",
        "caption": "[결과]",
        "headers": [
          "이름",
          "성적",
          "순위"
        ],
        "rows": [
          [
            "가",
            "100",
            "1"
          ],
          [
            "나",
            "90",
            "2"
          ],
          [
            "다",
            "80",
            "3"
          ],
          [
            "라",
            "80",
            "3"
          ],
          [
            "마",
            "70",
            "4"
          ]
        ]
      }
    ]
  },
  {
    "id": 9886,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 37,
    "title": "아래 세 테이블에 SQL 을 실행했을 때 결과(A, B)로 옳은 것은?",
    "options": [
      "4, 4",
      "6, 4",
      "6, 6",
      "4, 2"
    ],
    "correctIndex": 1,
    "explanation": "조인은 위에서부터 차례로 처리한다. 먼저 A LEFT JOIN B 는 A 의 1 이 B 의 1 두 행과 맞아 두 행, 2 는 한 행, 짝이 없는 3·4 는 B 칸이 NULL 인 채 한 행씩 남아 5 행이다. 여기에 C 를 B.ID 로 LEFT JOIN 한다. B.ID 가 1 인 두 행은 C 의 1 과 하나씩 맞아 그대로 2 행, B.ID 가 2 인 행은 C 의 2 두 행과 맞아 2 행으로 늘어난다. B.ID 가 NULL 인 두 행(A 3·4)은 = 비교가 UNKNOWN 이라 짝이 없지만 LEFT JOIN 이라 C 칸이 NULL 인 채 남는다. 그래서 A = 2 + 2 + 1 + 1 = 6, C.ID 가 NULL 이 아닌 행은 4 개라 B = 4 다. 정답은 ②번이다. ① 은 LEFT JOIN 이 왼쪽 행 수(4)를 넘지 않는다고 보았다. 짝이 여러 개면 행이 늘어난다. ③ 은 COUNT(C.ID) 도 NULL 을 센다고 보았다. ④ 는 B 에 중복된 1 과 C 에 중복된 2 를 한 번씩만 센 결과다. 두 번째 조인을 INNER JOIN 으로 바꾸면 C 와 짝이 없는 행이 빠져 4, 4 가 된다. PostgreSQL 16 에서 실행한 결과도 6, 4 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "이름",
          "지역"
        ],
        "rows": [
          [
            "1",
            "김",
            "서울"
          ],
          [
            "2",
            "이",
            "부산"
          ],
          [
            "3",
            "박",
            "서울"
          ],
          [
            "4",
            "최",
            "대구"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "주문번호",
          "금액"
        ],
        "rows": [
          [
            "1",
            "O1",
            "100"
          ],
          [
            "1",
            "O2",
            "200"
          ],
          [
            "2",
            "O3",
            "150"
          ],
          [
            "NULL",
            "O4",
            "300"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "C",
        "headers": [
          "ID",
          "배송번호",
          "상태"
        ],
        "rows": [
          [
            "1",
            "S1",
            "완료"
          ],
          [
            "2",
            "S2",
            "완료"
          ],
          [
            "2",
            "S3",
            "대기"
          ],
          [
            "5",
            "S4",
            "대기"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)    AS A,\n       COUNT(C.ID) AS B\nFROM   A\nLEFT OUTER JOIN B ON (A.ID = B.ID)\nLEFT OUTER JOIN C ON (B.ID = C.ID);"
      }
    ]
  },
  {
    "id": 9887,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 38,
    "title": "아래와 같이 테이블을 만든 뒤 INSERT 문 가~마 를 차례로 하나씩 실행했다. 오류 없이 들어간 것을 모두 고른 것은? (Oracle 기준)",
    "options": [
      "가, 나, 라",
      "가, 라, 마",
      "가, 라",
      "가, 다, 라"
    ],
    "correctIndex": 2,
    "explanation": "가 는 모든 제약을 지켜 들어간다(NUMBER(3, 1) 은 12.5 를 담을 수 있다). 나 는 B 의 'X' 가 가 와 겹쳐 UNIQUE 제약 위반이다. 다 는 기본키 A 에 NULL 을 넣으려 해 오류다. 기본키는 UNIQUE 에 NOT NULL 이 더해진 제약이다. 라 는 UNIQUE 칼럼 B 에 NULL 을 넣었는데, NULL 은 중복으로 보지 않아 허용된다. COMMISSION 의 NULL 도 CHECK 결과가 UNKNOWN 인데, CHECK 는 FALSE 일 때만 막으므로 들어간다. 마 는 COMMISSION 13 이 목록(12, 12.5, 15)에 없어 CHECK 위반이다. 들어간 것은 가, 라 다. 정답은 ③번이다. ① 은 UNIQUE 중복을, ② 는 CHECK 목록을, ④ 는 기본키의 NOT NULL 을 놓쳤다. Oracle 은 기본키·UNIQUE 제약을 만들 때 고유 인덱스를 자동으로 만든다는 점도 함께 기억해 둔다. PostgreSQL 16 에서 같은 순서로 실행하면 가·라 만 들어가고 나·다·마 는 각각 UNIQUE·NOT NULL·CHECK 위반이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE EMP_T (\n  A          NUMBER(4),\n  B          VARCHAR2(10) UNIQUE,\n  COMMISSION NUMBER(3, 1),\n  CONSTRAINT EMP_T_PK\n    PRIMARY KEY (A),\n  CONSTRAINT EMP_T_CK\n    CHECK (COMMISSION\n           IN (12, 12.5, 15))\n);"
      },
      {
        "type": "sql",
        "code": "가. INSERT INTO EMP_T\n    VALUES (1, 'X', 12.5);\n나. INSERT INTO EMP_T\n    VALUES (2, 'X', 15);\n다. INSERT INTO EMP_T\n    VALUES (NULL, 'Y', 12);\n라. INSERT INTO EMP_T\n    VALUES (3, NULL, NULL);\n마. INSERT INTO EMP_T\n    VALUES (4, NULL, 13);"
      }
    ]
  },
  {
    "id": 9888,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 39,
    "title": "아래 EMP 테이블에서 급여가 3000 이상인 사원의 급여만 10% 올리려 한다. 옳은 SQL 을 (가)~(다) 에서 모두 고른 것은? (NAME 은 중복되지 않는다)",
    "options": [
      "(가)",
      "(가), (나)",
      "(가), (다)",
      "(가), (나), (다)"
    ],
    "correctIndex": 2,
    "explanation": "(가) 는 SAL >= 3000 인 101·102 만 1.1배로 바꾼다. (다) 는 바꿀 행을 바깥 WHERE SAL >= 3000 으로 고르고, 새 값은 같은 이름의 자기 행에서 SAL × 1.1 을 가져오므로 (가) 와 같다. (나) 의 서브쿼리는 급여가 NULL 이 아닌 모든 사원의 이름을 돌려줘 네 명 모두의 급여가 올라간다. 정답은 ③번이다. ①·④ 는 (다) 와 (나) 를 잘못 판단했다. ② 는 (나) 의 서브쿼리가 3000 이상만 고른다고 착각했다. UPDATE 에서 '어느 행을 바꿀지' 는 바깥 WHERE 가 정한다는 점이 핵심이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMP_ID",
          "NAME",
          "SAL"
        ],
        "rows": [
          [
            "101",
            "김하늘",
            "4000"
          ],
          [
            "102",
            "이도윤",
            "3000"
          ],
          [
            "103",
            "박서준",
            "2500"
          ],
          [
            "104",
            "최지아",
            "1800"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- (가)\nUPDATE EMP\n   SET SAL = SAL * 1.1\n WHERE SAL >= 3000;\n-- (나)\nUPDATE EMP\n   SET SAL = SAL * 1.1\n WHERE NAME IN (\n       SELECT NAME\n         FROM EMP\n        WHERE SAL IS NOT NULL);\n-- (다)\nUPDATE EMP E1\n   SET SAL = (SELECT E2.SAL * 1.1\n                FROM EMP E2\n               WHERE E1.NAME = E2.NAME)\n WHERE SAL >= 3000;"
      }
    ]
  },
  {
    "id": 9889,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 40,
    "title": "주문한 적이 있는 고객ID 를 한 번씩만 조회하려 한다. 결과에서 중복을 없애지 못하는 SQL 은?",
    "options": [
      "SELECT O.고객ID FROM 주문 O WHERE EXISTS (SELECT 1 FROM 고객 C WHERE C.고객ID = O.고객ID);",
      "SELECT DISTINCT 고객ID FROM 주문;",
      "SELECT 고객ID FROM 주문 GROUP BY 고객ID;",
      "SELECT 고객ID FROM 주문 UNION SELECT 고객ID FROM 주문;"
    ],
    "correctIndex": 0,
    "explanation": "① 은 주문 테이블을 바깥에서 읽고, 고객 테이블에 있는지만 EXISTS 로 확인한다. 주문 행마다 하나씩 나오므로 C1, C1, C2, C3, C3 처럼 중복이 남는다. 정답은 ①번이다. ② DISTINCT, ③ GROUP BY, ④ UNION 은 모두 중복을 지워 C1, C2, C3 이 나온다. EXISTS 로 중복 없이 고르려면 바깥을 고객 테이블로 두고 서브쿼리에서 주문을 확인해야 한다(SELECT C.고객ID FROM 고객 C WHERE EXISTS (… 주문 O …)).",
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
            "C1",
            "김철수"
          ],
          [
            "C2",
            "이영희"
          ],
          [
            "C3",
            "박민준"
          ],
          [
            "C4",
            "최수아"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "고객ID"
        ],
        "rows": [
          [
            "1",
            "C1"
          ],
          [
            "2",
            "C1"
          ],
          [
            "3",
            "C2"
          ],
          [
            "4",
            "C3"
          ],
          [
            "5",
            "C3"
          ]
        ]
      }
    ]
  },
  {
    "id": 9890,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 41,
    "title": "아래 두 테이블에 SQL 을 실행했을 때 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "오류가 발생한다.",
      "60",
      "90",
      "225"
    ],
    "correctIndex": 0,
    "explanation": "NATURAL JOIN 은 이름이 같은 칼럼(SAL)으로 저절로 잇는데, 그 칼럼에는 테이블 이름이나 별칭을 붙일 수 없다. T2.SAL 처럼 쓰면 ORA-25155(NATURAL 조인에 사용된 열은 식별자를 가질 수 없음) 오류가 난다. 정답은 ①번이다. 접두어 없이 SUM(SAL) 로 쓰면 T1 의 10·20·30 이 T2 의 같은 값과 맞아 10 두 번, 20 두 번, 30 한 번으로 90 이 된다(③ 은 이 경우의 값). ② 60 은 T1 만 더한 값, ④ 225 는 카티션 곱 전체를 더한 값이다. USING 절로 이을 때도 같은 규칙이 적용된다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "ENAME",
          "JOB",
          "SAL"
        ],
        "rows": [
          [
            "김",
            "사원",
            "10"
          ],
          [
            "이",
            "대리",
            "20"
          ],
          [
            "박",
            "과장",
            "30"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "GRADE",
          "BONUS",
          "SAL"
        ],
        "rows": [
          [
            "1",
            "5",
            "10"
          ],
          [
            "2",
            "5",
            "20"
          ],
          [
            "3",
            "10",
            "30"
          ],
          [
            "1",
            "0",
            "10"
          ],
          [
            "2",
            "0",
            "20"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(T2.SAL)\nFROM   T1 NATURAL JOIN T2;"
      }
    ]
  },
  {
    "id": 9891,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 42,
    "title": "아래는 DEPT 별로 PARTITION BY 를 지정한 윈도우 함수로 R 열을 구한 결과다. R 열을 만든 함수로 옳은 것은?",
    "options": [
      "PERCENT_RANK",
      "CUME_DIST",
      "RATIO_TO_REPORT",
      "NTILE(10)"
    ],
    "correctIndex": 2,
    "explanation": "10번 부서의 합은 200 + 300 + 500 = 1000 이고, R 은 0.2, 0.3, 0.5 로 자기 SAL 을 부서 합으로 나눈 값이다. 20번 부서는 합 400 에 0.25, 0.75, 30번 부서는 합 1000 에 0.4, 0.6 이다. 파티션 합에 대한 비율을 돌려주는 함수는 RATIO_TO_REPORT 다. 정답은 ③번이다. ① PERCENT_RANK 는 (순위 - 1) / (행 수 - 1) 이라 각 부서 첫 행이 0 이다. ② CUME_DIST 는 자기 값 이하인 행의 비율이라 부서의 마지막 행이 1 이다. ④ NTILE(10) 은 1~10 의 정수 묶음 번호를 돌려준다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "결과",
        "headers": [
          "DEPT",
          "SAL",
          "R"
        ],
        "rows": [
          [
            "10",
            "200",
            "0.2"
          ],
          [
            "10",
            "300",
            "0.3"
          ],
          [
            "10",
            "500",
            "0.5"
          ],
          [
            "20",
            "100",
            "0.25"
          ],
          [
            "20",
            "300",
            "0.75"
          ],
          [
            "30",
            "400",
            "0.4"
          ],
          [
            "30",
            "600",
            "0.6"
          ]
        ]
      }
    ]
  },
  {
    "id": 9892,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 43,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 S 열의 결과(위 행부터)로 옳은 것은?",
    "options": [
      "16, 16, 16, 16, 6, 6",
      "1, 4, 9, 16, 2, 6",
      "4, 9, 15, 12, 6, 6",
      "6, 10, 15, 12, 6, 6"
    ],
    "correctIndex": 2,
    "explanation": "RANGE 는 행 개수가 아니라 정렬 값의 범위로 창을 잡는다. 2 PRECEDING AND 2 FOLLOWING 은 '지금 C2 - 2 이상, C2 + 2 이하' 인 행을 C1 안에서 더한다. A 의 1 은 -1~3 이라 1 + 3 = 4, 3 은 1~5 라 1 + 3 + 5 = 9, 5 는 3~7 이라 15, 7 은 5~9 라 5 + 7 = 12 다. B 의 2 는 0~4 라 2 + 4 = 6, 4 도 2~6 이라 6 이다. 정답은 ③번이다. ① 은 파티션 전체 합이다. ② 는 처음부터 지금 행까지의 누적 합이다. ④ 는 ROWS 처럼 앞뒤 두 행을 더한 결과로, 값의 간격이 2 라서 RANGE 와 다르게 나온다. PostgreSQL 16 에서 실행한 결과도 4, 9, 15, 12, 6, 6 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "C1",
          "C2"
        ],
        "rows": [
          [
            "A",
            "1"
          ],
          [
            "A",
            "3"
          ],
          [
            "A",
            "5"
          ],
          [
            "A",
            "7"
          ],
          [
            "B",
            "2"
          ],
          [
            "B",
            "4"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT C1, C2,\n       SUM(C2) OVER (\n         PARTITION BY C1\n         ORDER BY C2\n         RANGE BETWEEN 2 PRECEDING\n               AND 2 FOLLOWING) AS S\nFROM   T\nORDER  BY C1, C2;"
      }
    ]
  },
  {
    "id": 9893,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 44,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준, YY-MM-DD 로 표시)",
    "options": [
      "98-05-01, 98-05-01, 98-01-01, 98-05-31",
      "98-06-01, 98-05-01, 99-01-01, 98-05-31",
      "98-06-01, 98-06-01, 98-01-01, 98-05-31",
      "98-06-01, 98-05-01, 98-01-01, 98-05-31"
    ],
    "correctIndex": 3,
    "explanation": "날짜를 기준 단위로 ROUND 하면 그 단위의 가운데를 넘었는지로 올림·내림을 정하고, TRUNC 는 언제나 그 단위의 처음으로 내린다. A 의 ROUND(…, 'MONTH') 는 16일부터 다음 달 1일로 올린다. 25일이라 1998-06-01 이다. B 의 TRUNC(…, 'MONTH') 는 그달 1일인 1998-05-01 이다. C 의 ROUND(…, 'YEAR') 는 7월 1일부터 다음 해로 올린다. 5월이라 내려서 1998-01-01 이다. D 의 LAST_DAY 는 그달의 마지막 날 1998-05-31 이다. 정답은 ④번이다. ① 은 ROUND(…, 'MONTH') 를 TRUNC 처럼 내렸다. ② 는 ROUND(…, 'YEAR') 가 반년 기준이라는 점을 놓치고 올렸다. ③ 은 TRUNC(…, 'MONTH') 까지 올렸다. PostgreSQL 16 에서 같은 날짜로 날짜 함수를 계산한 결과도 1998-06-01, 1998-05-01, 1998-01-01, 1998-05-31 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT ROUND(D, 'MONTH') AS A,\n       TRUNC(D, 'MONTH') AS B,\n       ROUND(D, 'YEAR')  AS C,\n       LAST_DAY(D)       AS D\nFROM  (SELECT TO_DATE(\n                '25-05-1998',\n                'DD-MM-YYYY') AS D\n         FROM DUAL);"
      }
    ]
  },
  {
    "id": 9894,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 45,
    "title": "아래 T 테이블에 실행한 SQL 가운데 결과가 나머지 셋과 다른 것은? (Oracle 기준)",
    "options": [
      "SELECT SUM(COL3) FROM T START WITH COL2 IS NULL CONNECT BY PRIOR COL1 = COL2 AND COL3 <> 3;",
      "SELECT SUM(COL3) FROM T WHERE COL3 <> 2 START WITH COL3 = 4 CONNECT BY COL1 = PRIOR COL2;",
      "SELECT SUM(COL3) FROM T START WITH COL3 = 4 CONNECT BY COL1 = PRIOR COL2 AND COL3 <> 4;",
      "SELECT SUM(COL3) FROM T START WITH COL3 = 4 CONNECT BY COL1 = PRIOR COL2;"
    ],
    "correctIndex": 1,
    "explanation": "④ 는 D(4) 에서 시작해 부모 쪽으로 올라가며 D → B → A 를 찾아 4 + 2 + 1 = 7 이다. ③ 의 COL3 <> 4 는 연결할 행에만 걸리는데, 4 는 시작 행이라 영향이 없어 7 이다. ① 은 루트 A 에서 아래로 내려가되 COL3 = 3 인 C 는 잇지 않아 A, B, D 로 7 이다. ② 는 ④ 와 같이 D, B, A 를 전개한 뒤 WHERE 로 COL3 = 2 인 B 를 결과에서만 빼 4 + 1 = 5 다. 정답은 ②번이다. CONNECT BY 의 조건은 전개 자체를 막고, WHERE 는 전개가 끝난 뒤 행만 거른다는 차이를 묻는 문제다. PostgreSQL 16 에서 재귀 CTE 로 바꿔 실행하면 7, 5, 7, 7 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "COL1",
          "COL2",
          "COL3"
        ],
        "rows": [
          [
            "A",
            "NULL",
            "1"
          ],
          [
            "B",
            "A",
            "2"
          ],
          [
            "C",
            "A",
            "3"
          ],
          [
            "D",
            "B",
            "4"
          ]
        ]
      },
      {
        "type": "image",
        "src": "/exam-figures/r63/q45-tree.svg",
        "alt": "계층 구조: A(1) 아래 B(2)와 C(3), B(2) 아래 D(4)"
      }
    ]
  },
  {
    "id": 9895,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 46,
    "title": "키에 대한 설명 (가)~(다) 가운데 옳은 것을 모두 고른 것은?",
    "options": [
      "(가)",
      "(나)",
      "(가), (다)",
      "(가), (나), (다)"
    ],
    "correctIndex": 2,
    "explanation": "(가) 기본키는 행을 하나씩 구별하는 유일성과, 그 구별에 꼭 필요한 칼럼만 쓰는 최소성을 함께 가진다. (다) A, B 가 복합 기본키라면 B 가 동시에 외래키여도 기본키의 일부이므로 NULL 일 수 없다. (나) 는 값이 겹치지 않는다는 것만으로는 후보키가 되지 않는다. 최소성까지 갖춰야 하고, 겹치지 않기만 한 칼럼 조합은 슈퍼키다. 정답은 ③번이다. ①·② 는 (다) 를, ④ 는 (나) 를 잘못 판단했다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "(가) 기본키는 유일성과 최소성을 가진다.\n(나) 어떤 칼럼 조합의 값이 다른 행과 겹치지 않으면 후보키가 된다.\n(다) A, B 가 복합 기본키이고 B 가 다른 테이블을 참조하는 외래키일 때, B 는 NULL 일 수 없다."
      }
    ]
  },
  {
    "id": 9896,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 47,
    "title": "아래 두 테이블 A, B 에 실행한 SQL 가운데 결과 행 수가 가장 많은 것은?",
    "options": [
      "SELECT * FROM A UNION ALL SELECT * FROM B;",
      "SELECT * FROM A * B;",
      "SELECT * FROM A, B WHERE A.색상 IN ('빨강', '파랑', '노랑') AND B.크기 IN ('소', '중', '대');",
      "SELECT * FROM A FULL OUTER JOIN B ON A.ID = B.ID;"
    ],
    "correctIndex": 2,
    "explanation": "③ 은 조인 조건 없이 두 테이블을 나열해 카티션 곱이 되고, 각 테이블에서 조건에 맞는 3행끼리 짝을 지어 3 × 3 = 9 행이다. ① UNION ALL 은 4 + 4 = 8 행(칼럼 수가 같아 실행된다). ④ FULL OUTER JOIN 은 ID 1~3 이 맞는 3행에 A 에만 있는 4, B 에만 있는 5 가 더해져 5 행이다. ② 의 A * B 는 SQL 문법이 아니라 오류가 난다. 정답은 ③번이다. 조인 조건을 빠뜨리면 행이 곱으로 늘어난다는 점을 확인하는 문제다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "색상"
        ],
        "rows": [
          [
            "1",
            "빨강"
          ],
          [
            "2",
            "파랑"
          ],
          [
            "3",
            "노랑"
          ],
          [
            "4",
            "초록"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "크기"
        ],
        "rows": [
          [
            "1",
            "소"
          ],
          [
            "2",
            "중"
          ],
          [
            "3",
            "대"
          ],
          [
            "5",
            "특대"
          ]
        ]
      }
    ]
  },
  {
    "id": 9897,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 48,
    "title": "C1(NUMBER) 칼럼 하나로 된 빈 테이블 T1 에 아래 SQL 을 차례로 실행했다. 마지막 SELECT 의 결과로 옳은 것은?",
    "options": [
      "1",
      "1.5",
      "2",
      "3.5"
    ],
    "correctIndex": 2,
    "explanation": "1, 2 를 넣고 S1 을 만든다. 1 을 4 로 바꾸고 2 를 지우면 (4) 만 남지만, ROLLBACK TO S1 으로 S1 시점인 (1, 2) 로 돌아간다. 3 을 넣으면 (1, 2, 3) 이라 평균은 2 다. 정답은 ③번이다. ① 은 ROLLBACK TO 가 UPDATE 만 되돌린다고 보고, 지운 2 와 마지막에 넣은 3 을 놓쳐 (1) 만 남는다고 본 값이다. ② 1.5 는 3 을 넣기 전의 (1, 2) 평균이다. ④ 3.5 는 ROLLBACK TO 가 효과 없다고 보고 (4, 3) 의 평균을 낸 값이다. PostgreSQL 16 에서 한 트랜잭션으로 실행한 결과도 2 다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "INSERT INTO T1 VALUES (1);\nINSERT INTO T1 VALUES (2);\nSAVEPOINT S1;\nUPDATE T1 SET C1 = 4 WHERE C1 = 1;\nDELETE FROM T1 WHERE C1 = 2;\nROLLBACK TO S1;\nINSERT INTO T1 VALUES (3);\nSELECT AVG(C1) FROM T1;"
      }
    ]
  },
  {
    "id": 9898,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 49,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 출력되는 NAME 의 순서로 옳은 것은? (Oracle 기준)",
    "options": [
      "ADAMS, ALLEN, BLAKE, CLARK, KING, WARD",
      "KING, ADAMS, BLAKE, ALLEN, CLARK, WARD",
      "KING, ADAMS, CLARK, BLAKE, ALLEN, WARD",
      "KING, BLAKE, ALLEN, WARD, ADAMS, CLARK"
    ],
    "correctIndex": 2,
    "explanation": "START WITH 는 시작 행(MGR 이 NULL 인 KING), CONNECT BY PRIOR ID = MGR 는 부모 → 자식 방향 전개다. 계층형 질의는 부모 바로 아래에 그 자식들을 차례로 펼친다(깊이 우선). ORDER SIBLINGS BY NAME 은 이 모양을 그대로 두고 같은 부모 아래 형제끼리만 이름순으로 정렬한다. KING 의 자식 ADAMS·BLAKE 중 ADAMS 가 먼저 오고, ADAMS 의 자식 CLARK 이 바로 따라온다. 다음 BLAKE 와 그 자식 ALLEN·WARD(이름순)다. KING, ADAMS, CLARK, BLAKE, ALLEN, WARD 다. 정답은 ③번이다. ① 은 일반 ORDER BY NAME 처럼 계층과 상관없이 전체를 정렬했다. ② 는 같은 단계(레벨)끼리 모아 펼쳐(너비 우선) ADAMS 의 자식보다 BLAKE 를 먼저 놓았다. ④ 는 형제를 이름순으로 정렬하지 않고 BLAKE 를 먼저 펼쳤다. PostgreSQL 16 에서 재귀 CTE 로 경로를 이름순으로 정렬해 실행한 결과도 KING, ADAMS, CLARK, BLAKE, ALLEN, WARD 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "ID",
          "MGR",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "NULL",
            "KING"
          ],
          [
            "2",
            "1",
            "BLAKE"
          ],
          [
            "3",
            "1",
            "ADAMS"
          ],
          [
            "4",
            "2",
            "WARD"
          ],
          [
            "5",
            "3",
            "CLARK"
          ],
          [
            "6",
            "2",
            "ALLEN"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT NAME\nFROM   EMP\nSTART  WITH MGR IS NULL\nCONNECT BY PRIOR ID = MGR\nORDER  SIBLINGS BY NAME;"
      }
    ]
  },
  {
    "id": 9899,
    "examSetId": "round-63",
    "examLabel": "제63회 (2026년 11월)",
    "round": 63,
    "subject": "2과목",
    "number": 50,
    "title": "아래와 같이 테이블을 만들고 한 행을 넣었다. 다음 비교 가운데 결과가 나머지 셋과 다른 것은? (Oracle 기준)",
    "options": [
      "A = B",
      "A = C",
      "B = C",
      "B = D"
    ],
    "correctIndex": 0,
    "explanation": "CHAR 는 고정 길이라 남는 자리를 공백으로 채운다. A 는 '1 '(2자), B 는 '1  '(3자)로 저장되고, VARCHAR2 인 C, D 는 '1' 그대로다. CHAR 끼리 비교할 때는 짧은 쪽에 공백을 채워 길이를 맞춘 뒤 비교하므로 A = B 는 참이다. CHAR 와 VARCHAR2 를 비교할 때는 공백을 채우지 않고 그대로 비교해, '1 ' 과 '1' 이 달라 거짓이다. A = C, B = C, B = D 는 모두 거짓이고 A = B 만 참이다. 정답은 ①번이다. 같은 '1' 을 넣어도 타입에 따라 비교 결과가 달라진다는 점이 핵심이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T (\n  A CHAR(2),\n  B CHAR(3),\n  C VARCHAR2(2),\n  D VARCHAR2(3)\n);\nINSERT INTO T\nVALUES ('1', '1', '1', '1');"
      }
    ]
  }
];
