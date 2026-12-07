// Auto-generated from PDF + blog + scripts/authored/round-62.json
// 제62회 — 2026년 8월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_62: QuizQuestion[] = [
  {
    "id": 9900,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 1,
    "title": "쇼핑몰의 엔터티를 아래처럼 정리했다. 발생 시점 기준으로 행위 엔터티에 해당하는 것은?",
    "options": [
      "고객",
      "주문상태변경이력",
      "주문",
      "상품"
    ],
    "correctIndex": 1,
    "explanation": "기본 엔터티는 업무에 원래 있는 독립적인 것(고객·상품), 중심 엔터티는 기본 엔터티에서 생겨나 여러 엔터티의 부모가 되는 업무의 중심(주문), 행위 엔터티는 부모 엔터티에서 생겨 자주 바뀌거나 계속 쌓이는 것이다. 주문상태변경이력은 주문에서 생겨나 상태가 바뀔 때마다 데이터가 늘어나므로 행위 엔터티다. 정답은 ②번이다. 주문은 기본 엔터티에서 생기지만 다른 엔터티를 만들어 내는 중심 엔터티라 행위 엔터티와 구분해야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "고객: 회원으로 가입한 사람. 고객번호로 구별한다.\n주문상태변경이력: 주문의 상태가 바뀔 때마다(접수 → 결제 → 출고) 한 행씩 계속 쌓인다.\n주문: 고객이 상품을 살 때 생기고, 주문상세·결제·배송의 부모가 된다.\n상품: 판매하는 물건. 상품코드로 구별한다."
      }
    ]
  },
  {
    "id": 9901,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 2,
    "title": "아래 후보 중 엔터티의 조건(인스턴스 2개 이상, 속성 2개 이상, 다른 엔터티와 관계 1개 이상, 업무에 쓰임)을 만족하지 못하는 것만 모두 고른 것은?",
    "options": [
      "회사정보",
      "임시메모",
      "회사정보, 임시메모",
      "없음"
    ],
    "correctIndex": 2,
    "explanation": "엔터티는 업무에서 관리할 집합이라 인스턴스가 2개 이상이어야 하고, 속성을 2개 이상 가지며, 다른 엔터티와 관계를 1개 이상 맺어야 한다. 회사정보는 우리 회사 한 건뿐이라 인스턴스가 1개여서 엔터티가 아니다. 임시메모는 다른 엔터티와 아무 관계가 없어 조건을 어긴다. 고객·주문은 모든 조건을 만족한다. 정답은 ③번이다. ① 은 관계가 없어도 된다고 본 것, ② 는 인스턴스가 하나여도 된다고 본 것, ④ 는 두 조건을 모두 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "후보",
        "headers": [
          "이름",
          "인스턴스",
          "속성",
          "관계"
        ],
        "rows": [
          [
            "고객",
            "약 1만",
            "5",
            "2"
          ],
          [
            "회사정보",
            "1",
            "6",
            "1"
          ],
          [
            "주문",
            "약 5만",
            "4",
            "3"
          ],
          [
            "임시메모",
            "약 300",
            "2",
            "0"
          ]
        ]
      }
    ]
  },
  {
    "id": 9902,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 3,
    "title": "아래 속성명 후보 ㉠~㉣ 중 속성명 부여 원칙에 맞지 않는 것만 모두 고른 것은?",
    "options": [
      "㉠, ㉡, ㉣",
      "㉠, ㉡",
      "㉡, ㉣",
      "㉠, ㉢, ㉣"
    ],
    "correctIndex": 0,
    "explanation": "속성명은 현업에서 쓰는 용어로, 서술형이 아닌 간결한 명사형으로 짓고, 약어를 피하며, 모델 전체에서 이름만 보고 무엇인지 알 수 있게 유일하고 일관되게 짓는다. ㉠ 은 문장처럼 서술한 이름, ㉡ 은 영문 약어, ㉣ 은 여러 엔터티에 같은 이름이 있어 무엇의 일자인지 알 수 없다. ㉢ 가입일자만 원칙에 맞는다. 정답은 ①번이다. ② 는 모호한 이름을 놓친 것, ③ 은 서술형 이름을 허용한 것, ④ 는 알맞은 ㉢ 을 넣고 약어를 허용한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 고객이 처음 가입한 날짜\n㉡ CUST_REG_DT\n㉢ 가입일자\n㉣ 일자 (주문·배송·결제 엔터티에도 같은 이름의 속성이 있다)"
      }
    ]
  },
  {
    "id": 9903,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 4,
    "title": "아래 ERD(IE 표기법)에 대한 설명으로 옳은 것은?",
    "options": [
      "주문이 한 건도 없는 고객은 있을 수 없다.",
      "상품이 하나도 담기지 않은 주문이 있을 수 있다.",
      "한 번도 주문되지 않은 상품이 있을 수 있고, 주문상세는 반드시 상품 하나를 가리킨다.",
      "고객과 상품은 주문상세를 통해 1:1 관계를 맺는다."
    ],
    "correctIndex": 2,
    "explanation": "IE 표기법에서 동그라미는 그 끝의 엔터티가 없어도 된다는 뜻, 세로줄은 반드시 있어야 한다는 뜻이다. 고객–주문 의 주문 쪽에 동그라미가 있어 주문 없는 고객이 있을 수 있다(① 틀림). 주문–주문상세 의 주문상세 쪽은 세로줄 + 까마귀발(1개 이상)이라 상품이 담기지 않은 주문은 없다(② 틀림). 상품–주문상세 의 주문상세 쪽에 동그라미가 있어 주문상세가 없는 상품, 즉 한 번도 주문되지 않은 상품이 있을 수 있고, 상품 쪽은 세로줄 둘이라 주문상세 한 건은 상품 하나를 꼭 가리킨다. 정답은 ③번이다. ④ 는 틀렸다. 고객 한 명이 여러 상품을, 상품 하나가 여러 고객에게 팔릴 수 있어 고객과 상품은 주문·주문상세를 거쳐 M:N 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상세·상품 ERD",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"주문함\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    상품 ||..o{ 주문상세 : \"담김\"\n    고객 {\n        string 고객번호 PK\n    }\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK\n    }\n    주문상세 {\n        string 주문번호 PK, FK\n        int 순번 PK\n        string 상품번호 FK\n    }\n    상품 {\n        string 상품번호 PK\n    }"
      }
    ]
  },
  {
    "id": 9904,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 5,
    "title": "아래 ERD 에 대한 설명 중 틀린 것은?",
    "options": [
      "주문과 주문상세는 실선으로 이어진 식별 관계라, 주문번호가 주문상세의 주식별자에 들어간다.",
      "고객과 주문은 점선으로 이어진 비식별 관계라, 고객번호는 주문의 일반 속성(외래키)이다.",
      "식별 관계와 비식별 관계는 선의 모양이 아니라 선 끝의 기호(||, o{)로 구분한다.",
      "주문상세 쪽 |{ 는 주문 하나에 주문상세가 한 건 이상 있어야 한다는 뜻이다."
    ],
    "correctIndex": 2,
    "explanation": "IE 표기에서 식별 관계는 실선, 비식별 관계는 점선으로 그린다. 선 끝의 기호(||, |o, |{, o{)는 관계 차수와 선택 사양(필수·선택)을 나타낸다. 식별 여부를 선 끝 기호로 구분한다는 ③ 이 틀렸다. 정답은 ③번이다. ① 주문상세의 주식별자에 주문번호(PK, FK)가 들어 있어 식별 관계다. ② 주문의 주식별자는 주문번호뿐이고 고객번호는 외래키 일반 속성이라 비식별 관계다. ④ |{ 는 하나 이상(필수, 다수)을 뜻한다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상세 ERD",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"주문함\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    고객 {\n        string 고객번호 PK\n    }\n    주문 {\n        string 주문번호 PK\n        string 고객번호 FK\n    }\n    주문상세 {\n        string 주문번호 PK, FK\n        int 순번 PK\n    }"
      }
    ]
  },
  {
    "id": 9905,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 6,
    "title": "아래 상호배타적 관계에서 [계좌] 테이블에 저장될 수 있는 행은?",
    "options": [
      "(A1, 개인 P1, 법인 C1)",
      "(A2, 개인 NULL, 법인 NULL)",
      "(A3, 개인 P9, 법인 NULL)",
      "(A4, 개인 NULL, 법인 C1)"
    ],
    "correctIndex": 3,
    "explanation": "상호배타적 관계는 두 부모 중 어느 한쪽하고만 관계를 맺는다. 그래서 두 외래키 중 정확히 하나만 값이 있고 나머지는 NULL 이어야 한다. ④ 는 법인고객 C1 만 가리키고 C1 이 실제로 있으므로 저장할 수 있다. 정답은 ④번이다. ① 은 두 부모를 동시에 가리켜 배타 조건을 어긴다. ② 는 소유자가 없어 '정확히 하나' 라는 업무 규칙을 어긴다. ③ 은 배타 조건은 지키지만 P9 가 개인고객에 없어 참조 무결성을 어긴다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "개인고객·법인고객·계좌 ERD",
        "mermaid": "erDiagram\n    개인고객 |o--o{ 계좌 : \"소유(배타)\"\n    법인고객 |o--o{ 계좌 : \"소유(배타)\"\n    개인고객 {\n        string 개인고객번호 PK\n    }\n    법인고객 {\n        string 법인고객번호 PK\n    }\n    계좌 {\n        string 계좌번호 PK\n        string 개인고객번호 FK \"배타\"\n        string 법인고객번호 FK \"배타\"\n    }"
      },
      {
        "type": "text",
        "content": "업무 규칙: 계좌는 개인고객 또는 법인고객 중 정확히 하나가 소유한다.\n개인고객: P1, P2 / 법인고객: C1"
      }
    ]
  },
  {
    "id": 9906,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 7,
    "title": "아래 부서·사원 ERD 에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "주민등록번호도 사원마다 달라 주식별자 후보가 되지만, 민감한 개인정보라 사원번호를 주식별자로 쓰는 편이 낫다.",
      "사원.부서번호 에는 부서 테이블에 없는 부서번호를 넣을 수 없다.",
      "비식별자 관계라 사원의 주식별자에 부서번호가 들어가지 않는다.",
      "사원 쪽 끝에 동그라미가 있으므로 부서가 없는 사원이 있을 수 있다."
    ],
    "correctIndex": 3,
    "explanation": "관계선 끝의 기호는 그 끝에 있는 엔터티가 몇 개 참여하는지를 나타낸다. 사원 쪽 끝의 동그라미 + 까마귀발은 '부서 하나에 사원이 0명 이상' 이라는 뜻이라, 사원이 없는 부서가 있을 수 있다는 의미다. 부서 쪽 끝은 세로줄 둘이라 사원은 반드시 부서 하나에 속한다. 그래서 '부서가 없는 사원이 있을 수 있다' 는 ④ 가 옳지 않다. 정답은 ④번이다. ① 주민등록번호도 유일하지만 개인정보 보호 때문에 주식별자로는 피한다. ② 부서번호는 외래키라 부서에 있는 값만 넣을 수 있고(참조 무결성), ③ 점선은 부모 키가 자식의 일반 칼럼으로만 들어가는 비식별자 관계다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원 ERD",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    부서 {\n        string 부서번호 PK\n        string 부서위치\n    }\n    사원 {\n        string 사원번호 PK\n        string 부서번호 FK\n        string 주민등록번호\n    }"
      }
    ]
  },
  {
    "id": 9907,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 8,
    "title": "아래 회원 데이터를 보고 회원 엔터티의 주식별자를 이메일로 정하자는 의견이 나왔다. 검토 의견 중 옳지 않은 것은?",
    "options": [
      "이메일을 등록하지 않은 회원이 있다면 주식별자가 될 수 없다.",
      "이메일을 바꾸는 회원이 있다면 바뀌지 않는 회원번호가 주식별자로 더 낫다.",
      "모든 회원의 이메일이 서로 다르다면 유일성은 만족한다.",
      "주식별자는 업무가 바뀌면 언제든 값을 바꿔 쓰면 되므로, 이메일이 바뀌는 것은 문제가 되지 않는다."
    ],
    "correctIndex": 3,
    "explanation": "주식별자는 한 번 정하면 값이 바뀌지 않아야 한다(불변성). 주식별자가 바뀌면 그 값을 물려받은 자식 엔터티의 외래키까지 모두 고쳐야 하므로, 바뀔 수 있는 이메일은 주식별자로 적합하지 않다. 그래서 ④ 가 옳지 않다. ① 표의 이서연(M002) 처럼 이메일이 NULL 인 회원이 있으면 존재성을 어긴다. ② 이메일을 바꾸는 회원이 있으면 바뀌지 않는 회원번호가 낫다. ③ 값이 모두 다르다면 유일성은 만족하지만, 주식별자는 유일성 말고도 존재성·불변성·최소성을 함께 만족해야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "회원",
        "headers": [
          "회원번호",
          "이름",
          "이메일",
          "가입일"
        ],
        "rows": [
          [
            "M001",
            "김민수",
            "ms@a.com",
            "03-02"
          ],
          [
            "M002",
            "이서연",
            "NULL",
            "03-05"
          ],
          [
            "M003",
            "박지훈",
            "jh@b.com",
            "03-09"
          ],
          [
            "M004",
            "최유진",
            "yj@c.com",
            "03-11"
          ]
        ]
      }
    ]
  },
  {
    "id": 9908,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 9,
    "title": "아래 회원 테이블의 전화번호는 한 칸에 여러 값이 들어 있는 다중값 속성이다. 제1정규형을 만족하도록 전화번호를 별도 테이블로 분리할 때, 그 테이블의 행 수와 기본키로 옳은 것은?",
    "options": [
      "3, 회원번호",
      "6, 회원번호 + 전화번호",
      "6, 전화번호",
      "3, 회원번호 + 전화번호"
    ],
    "correctIndex": 1,
    "explanation": "제1정규형은 한 칸에 값이 하나만 있어야 한다. 다중값 속성은 회원번호와 전화번호를 한 쌍씩 담는 회원전화 테이블로 떼어 낸다. 전화번호가 M1 2개, M2 1개, M3 3개라 행은 6개가 된다. 한 회원이 번호를 여러 개 가질 수 있으니 회원번호만으로는 구별되지 않고, 같은 번호를 여러 회원이 쓸 수도 있으니 전화번호만으로도 안 된다. 그래서 기본키는 회원번호 + 전화번호 다. 정답은 ②번이다. ①·④ 는 회원마다 한 행으로 본 것, ③ 은 전화번호가 회원끼리 겹치지 않는다고 본 것이다.",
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
            "M1",
            "김",
            "1111, 2222"
          ],
          [
            "M2",
            "이",
            "3333"
          ],
          [
            "M3",
            "박",
            "4444, 5555, 6666"
          ]
        ]
      },
      {
        "type": "text",
        "content": "같은 전화번호를 여러 회원이 함께 쓰는 경우도 있다(가족 공용 전화)."
      }
    ]
  },
  {
    "id": 9909,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "1과목",
    "number": 10,
    "title": "주문 등록 업무는 주문 저장, 주문상세 저장, 상품 재고 차감의 세 작업으로 이루어진다. 세 작업을 각각 커밋하다가 주문 7001 을 저장한 직후 장애가 나서 아래처럼 데이터가 남았다. 데이터 모델링 관점에서 트랜잭션에 대한 설명으로 가장 적절한 것은?",
    "options": [
      "주문상세를 저장하기 전에 장애가 나도 주문은 남겨 두는 것이 무결성에 맞다.",
      "재고 차감은 여러 사용자가 겹치지 않게 하는 일이므로 트랜잭션 범위와는 관계없다.",
      "세 작업을 하나의 트랜잭션 단위로 정해 두면 모두 반영되거나 모두 취소되어 주문과 재고가 어긋나지 않는다.",
      "트랜잭션은 가능한 한 작게 나누는 것이 좋으므로 세 작업을 각각 따로 커밋한다."
    ],
    "correctIndex": 2,
    "explanation": "모델링에서 트랜잭션은 함께 처리되어야 하는 데이터의 범위를 하나의 업무 단위로 정해 무결성을 지키는 역할을 한다. 표를 보면 주문 7001 은 저장됐지만 주문상세에는 7001 행이 없고, 상품 재고도 줄지 않았다. 주문만 있고 무엇을 몇 개 샀는지 모르는 데이터가 남은 것이다. 세 작업을 한 트랜잭션으로 묶으면 장애 시 주문 7001 저장도 함께 취소되어 이런 상태가 생기지 않는다. 정답은 ③번이다. ① 표의 주문 7001 처럼 주문상세 없는 주문이 남으면 무결성이 깨진다. ② 재고 차감도 주문과 함께 맞아야 하는 데이터라 같은 범위에 넣어야 한다. ④ 따로 커밋했기 때문에 지금처럼 앞의 작업만 반영되어 데이터가 어긋났다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문번호",
          "고객번호",
          "주문일자"
        ],
        "rows": [
          [
            "7000",
            "C02",
            "2026-03-01"
          ],
          [
            "7001",
            "C05",
            "2026-03-02"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "주문상세",
        "headers": [
          "주문번호",
          "상품번호",
          "수량"
        ],
        "rows": [
          [
            "7000",
            "P10",
            "1"
          ],
          [
            "7000",
            "P20",
            "2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "상품",
        "headers": [
          "상품번호",
          "상품명",
          "재고"
        ],
        "rows": [
          [
            "P10",
            "무선마우스",
            "4"
          ],
          [
            "P20",
            "키보드",
            "6"
          ],
          [
            "P30",
            "모니터",
            "3"
          ]
        ]
      }
    ]
  },
  {
    "id": 9910,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 11,
    "title": "아래 SQL 을 예로 들 때, SQL 의 특징에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "결과를 얻는 절차(테이블을 읽는 순서, 인덱스 사용 여부)를 SQL 문에 적어야 실행된다.",
      "원하는 결과의 조건만 적으면, 어떻게 찾을지는 옵티마이저가 정한다.",
      "조건에 맞는 행 전체를 하나의 집합으로 한 번에 다룬다.",
      "SELECT·FROM·WHERE 처럼 정해진 구조에 맞춰 쓴다."
    ],
    "correctIndex": 0,
    "explanation": "SQL 은 '무엇을 원하는지' 만 적는 선언적 언어다. 이 SQL 도 부서 10, 급여 300 이상이라는 조건만 적었고, 어떤 인덱스로 어떤 순서로 읽을지는 옵티마이저가 실행 계획으로 정한다(②). 또 행을 하나씩 반복해 처리하는 것이 아니라 조건에 맞는 행들을 집합으로 다루고(③), 정해진 구문 구조를 따른다(④). 처리 절차를 직접 적어야 한다는 것은 절차적 언어의 특징이므로 ① 이 옳지 않다. 정답은 ①번이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT 이름, 급여\nFROM   사원\nWHERE  부서 = 10\nAND    급여 >= 300;"
      }
    ]
  },
  {
    "id": 9911,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 12,
    "title": "T1(ID 기본키, SAL NOT NULL)에 (1, 100) 한 행이 있을 때 ㉠~㉣ 을 차례로 실행한 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "오류, 성공, 성공, 성공",
      "성공, 성공, 오류, 오류",
      "오류, 성공, 오류, 성공",
      "성공, 성공, 성공, 오류"
    ],
    "correctIndex": 0,
    "explanation": "CTAS 는 SELECT 결과의 칼럼 이름으로 새 테이블의 칼럼을 만든다. Oracle 에서는 SAL * 12 같은 식에 별칭이 없으면 칼럼 이름을 정할 수 없어 ㉠ 이 오류가 난다. ㉡ 처럼 AS 연봉 을 붙이면 성공한다. Oracle 의 CTAS 는 원본 칼럼을 그대로 가져온 칼럼의 NOT NULL 만 옮긴다. 연봉 은 SAL 이 아니라 계산식이라 NOT NULL 이 붙지 않아 ㉢ 의 NULL 입력이 성공한다. 기본키도 옮겨지지 않으므로 이미 있는 ID 1 을 다시 넣는 ㉣ 도 성공한다. 정답은 ①번이다. ② 는 별칭 없이도 칼럼 이름을 만들어 주고 NOT NULL·기본키까지 옮긴다고 본 것이고, ③ 은 계산식 칼럼에도 원본의 NOT NULL 이 따라온다고 본 것, ④ 는 별칭 없이도 되고 기본키는 옮긴다고 본 것이다. 참고로 PostgreSQL 은 별칭이 없으면 ?column? 같은 이름을 붙여 ㉠ 도 실행된다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nCREATE TABLE T2 AS\nSELECT ID, SAL * 12 FROM T1;\n-- ㉡\nCREATE TABLE T3 AS\nSELECT ID, SAL * 12 AS 연봉\nFROM T1;\n-- ㉢\nINSERT INTO T3 VALUES (2, NULL);\n-- ㉣\nINSERT INTO T3 VALUES (1, 100);"
      }
    ]
  },
  {
    "id": 9912,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 13,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 결과(P, Q, R, S)로 옳은 것은?",
    "options": [
      "122, 122, 3, 25",
      "105, 122, 6, 25",
      "105, 122, 3, 16.7",
      "105, 122, 3, 25"
    ],
    "correctIndex": 3,
    "explanation": "NULL 이 섞인 덧셈은 결과가 NULL 이다. 행마다 A + B 는 NULL, 25, NULL, 40, NULL, 40 이라 P 는 NULL 을 뺀 합 105, R 은 NULL 이 아닌 값의 개수 3 이다. Q 는 칼럼별로 먼저 합한다. SUM(A) = 10 + 20 + 30 + 40 = 100, SUM(B) = 5 + 7 + 10 + 0 = 22 라 122 다. 같은 데이터라도 더하는 순서에 따라 P 와 Q 가 달라진다. S 의 AVG(A) 는 NULL 을 빼고 100 / 4 = 25 다. B 의 0 은 NULL 이 아니라 값이라는 점도 주의한다. 정답은 ④번이다. ① 은 P 에서 NULL 을 0 으로 보고 더했다. ② 는 COUNT 가 NULL 결과도 센다고 보았다. ③ 은 AVG 를 전체 6 행으로 나눴다. PostgreSQL 16 에서 실행한 결과도 105, 122, 3, 25 다.",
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
            "20",
            "5"
          ],
          [
            "NULL",
            "7"
          ],
          [
            "30",
            "10"
          ],
          [
            "NULL",
            "NULL"
          ],
          [
            "40",
            "0"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(A + B)        AS P,\n       SUM(A) + SUM(B)   AS Q,\n       COUNT(A + B)      AS R,\n       AVG(A)            AS S\nFROM   T;"
      }
    ]
  },
  {
    "id": 9913,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 14,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "4, 4, 4, 3",
      "4, 3, 4, 2",
      "4, 3, 0, 2",
      "4, 3, 0, 3"
    ],
    "correctIndex": 2,
    "explanation": "REGEXP_COUNT 의 세 번째 인자는 검색을 시작할 위치다. A 는 처음부터 'ab' 를 세어 4, B 는 5번째 글자부터 세어 첫 'ab' 를 빼고 3 이다. C 는 대소문자를 구분해 대문자 'AB' 가 없어 0 이다. D 는 찾은 부분이 겹치지 않게 세므로 'aaaa' 에서 'aa' 를 앞에서부터 두 번 잡아 2 다. 정답은 ③번이다. ① 은 시작 위치와 대소문자를 무시하고 겹쳐 센 것, ② 는 대소문자를 구분하지 않는다고 본 것, ④ 는 겹쳐 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  REGEXP_COUNT('abcdabcdabcdabcd',\n               'ab', 1)   AS A,\n  REGEXP_COUNT('abcdabcdabcdabcd',\n               'ab', 5)   AS B,\n  REGEXP_COUNT('abcdabcdabcdabcd',\n               'AB')      AS C,\n  REGEXP_COUNT('aaaa', 'aa') AS D\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 9914,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 15,
    "title": "Oracle 에서 다음 SQL ㉠~㉤ 중 결과가 NULL 이 아닌 것만 모두 고른 것은?",
    "options": [
      "㉠, ㉣",
      "㉠, ㉢, ㉣",
      "㉠, ㉣, ㉤",
      "㉠, ㉢, ㉣, ㉤"
    ],
    "correctIndex": 2,
    "explanation": "㉠ NVL2 는 첫 인자가 NULL 이면 세 번째 값을 돌려주므로 'B' 다. ㉡ NULLIF 는 두 값이 같으면 NULL 이다. ㉢ Oracle 은 길이 0 인 문자열 '' 을 NULL 로 다룬다. LENGTH(NULL) 은 0 이 아니라 NULL 이다. ㉣ DECODE 는 NULL 끼리 같다고 보므로 'Y' 다. ㉤ Oracle 의 || 연산은 NULL 을 빈 문자열처럼 이어 붙여 'A' 가 된다. 산술 연산(+)과 달리 결과가 NULL 이 되지 않는다. NULL 이 아닌 것은 ㉠, ㉣, ㉤ 이다. 정답은 ③번이다. ① 은 || 도 NULL 이 섞이면 NULL 이 된다고 본 것이고, ② 와 ④ 는 LENGTH('') 를 0 으로 본 것이다. 참고로 PostgreSQL·SQL Server 에서는 '' 이 NULL 이 아니어서 LENGTH('') 가 0 이고, 'A' || NULL 은 NULL 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT NVL2(NULL, 'A', 'B') FROM DUAL;\n-- ㉡\nSELECT NULLIF('A', 'A') FROM DUAL;\n-- ㉢\nSELECT LENGTH('') FROM DUAL;\n-- ㉣\nSELECT DECODE(NULL, NULL, 'Y')\nFROM   DUAL;\n-- ㉤\nSELECT 'A' || NULL FROM DUAL;"
      }
    ]
  },
  {
    "id": 9915,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 16,
    "title": "아래 EMP 테이블(표의 순서대로 읽힌다고 가정)에서 급여가 적은 3명을 구하려고 한다. 결과 행 수가 4인 SQL 과, 급여 300 인 '가' 가 결과에 들어가는 SQL 을 차례대로 고른 것은?",
    "options": [
      "(나), (라)",
      "(가), (다)",
      "(나), (다)",
      "(라), (가)"
    ],
    "correctIndex": 2,
    "explanation": "(나) 의 WITH TIES 는 3번째 값(200)과 같은 행을 모두 함께 내보내므로 나(100), 바(150), 다·라(200) 4행이다. (가) TOP 3 과 (라) FETCH FIRST 3 ROWS ONLY 는 정렬한 뒤 앞 3행만 내보내 3행이다(동점인 다·라 중 하나만 나온다). (다) 는 같은 쿼리 안의 ROWNUM <= 3 이 ORDER BY 보다 먼저 적용되어, 먼저 읽힌 가, 나, 다 3행을 고른 뒤 정렬한다. 그래서 급여가 가장 큰 편인 '가' 가 끼어든다. 정답은 ③번이다. 급여 순 상위 3명을 Oracle ROWNUM 으로 구하려면 인라인 뷰 안에서 먼저 정렬해야 한다. PostgreSQL 16 에서 WITH TIES 는 나, 바, 다, 라 4행, ROWNUM 방식(읽기 순서 3행 후 정렬)은 나, 다, 가 다.",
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
            "300"
          ],
          [
            "나",
            "100"
          ],
          [
            "다",
            "200"
          ],
          [
            "라",
            "200"
          ],
          [
            "마",
            "400"
          ],
          [
            "바",
            "150"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- (가) SQL Server\nSELECT TOP 3 * FROM EMP\nORDER  BY 급여;\n-- (나) SQL Server\nSELECT TOP 3 WITH TIES * FROM EMP\nORDER  BY 급여;\n-- (다) Oracle\nSELECT * FROM EMP\nWHERE  ROWNUM <= 3\nORDER  BY 급여;\n-- (라) 표준 SQL\nSELECT * FROM EMP\nORDER  BY 급여\nFETCH  FIRST 3 ROWS ONLY;"
      }
    ]
  },
  {
    "id": 9916,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 17,
    "title": "아래 두 테이블에 UPDATE 문을 실행했다. 갱신되는 행 수와 갱신 후 직원 테이블의 급여 합계로 옳은 것은?",
    "options": [
      "2행, 16650",
      "6행, 17600",
      "5행, 17500",
      "0행, 16000"
    ],
    "correctIndex": 1,
    "explanation": "서브쿼리에 직원 A 와 잇는 조건(B.부서번호 = A.부서번호)이 없다. 그래서 '부서 테이블에 서울인 행이 하나라도 있는가' 만 보게 되고, 서울 부서가 있으니 직원 행마다 늘 참이다. 부서번호가 NULL 인 임꺽정까지 6 행이 모두 갱신되고, 급여 합계는 16000 × 1.1 = 17600 이다. 정답은 ②번이다. ① 은 서브쿼리가 직원과 연결된 경우(서울 부서인 홍길동·이몽룡만 갱신, 6500 × 1.1 + 9500 = 16650)다. ③ 은 부서번호가 NULL 인 임꺽정은 빠진다고 보았다. 이 서브쿼리는 직원의 부서번호를 보지 않는다. ④ 는 아무 행도 갱신되지 않는다고 보았다. PostgreSQL 16 에서 실행하면 6 행이 갱신되고 합계 17600, 연결 조건을 넣으면 16650 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "직원",
        "headers": [
          "이름",
          "부서번호",
          "급여"
        ],
        "rows": [
          [
            "홍길동",
            "10",
            "3000"
          ],
          [
            "이몽룡",
            "11",
            "3500"
          ],
          [
            "이영희",
            "20",
            "4000"
          ],
          [
            "성춘향",
            "20",
            "2500"
          ],
          [
            "변학도",
            "30",
            "2000"
          ],
          [
            "임꺽정",
            "NULL",
            "1000"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "부서",
        "headers": [
          "부서번호",
          "지역"
        ],
        "rows": [
          [
            "10",
            "서울"
          ],
          [
            "11",
            "서울"
          ],
          [
            "20",
            "부산"
          ],
          [
            "30",
            "대구"
          ],
          [
            "40",
            "서울"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "UPDATE 직원 A\nSET    급여 = 급여 * 1.1\nWHERE  EXISTS (SELECT 1\n               FROM   부서 B\n               WHERE  지역 = '서울');"
      }
    ]
  },
  {
    "id": 9917,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 18,
    "title": "아래 TBL 테이블에 SQL 을 실행했을 때 결과(A, B)로 옳은 것은? (Oracle 기준)",
    "options": [
      "1005, 1000",
      "100, 1000",
      "100, 95",
      "오류가 발생한다."
    ],
    "correctIndex": 1,
    "explanation": "TO_CHAR 로 바꾼 COL_B 는 문자열 '100', '90', '80', '1000', '95' 이고, 문자열의 MAX 는 앞 글자부터 비교한다. 첫 글자 9 가 가장 크고 그중 '95' 가 '90' 보다 커 '95' 다. MIN(COL_A) 는 NULL 을 빼고 5 다. 숫자와 문자 '95' 를 더하면 문자가 숫자로 바뀌어 5 + 95 = 100 이다. B 의 MAX(COL_B) 는 숫자 비교라 1000 이다. 정답은 ②번이다. ① 은 A 에서도 숫자 비교로 1000 을 골랐다. ③ 은 B 까지 문자 비교로 보았다. ④ 는 문자와 숫자를 더하면 오류가 난다고 보았지만, '95' 처럼 숫자로 바꿀 수 있는 문자는 자동 변환된다. PostgreSQL 16 에서 문자로 바꾼 최댓값을 다시 숫자로 변환해 계산하면 100, 1000 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
        "headers": [
          "COL_A",
          "COL_B"
        ],
        "rows": [
          [
            "10",
            "100"
          ],
          [
            "20",
            "90"
          ],
          [
            "NULL",
            "80"
          ],
          [
            "30",
            "1000"
          ],
          [
            "5",
            "95"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT MIN(COL_A)\n       + MAX(TO_CHAR(COL_B)) AS A,\n       MAX(COL_B)            AS B\nFROM   TBL;"
      }
    ]
  },
  {
    "id": 9918,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 19,
    "title": "아래 두 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수를 차례대로 나열한 것은?",
    "options": [
      "7, 2, 2, 3",
      "6, 2, 2, 3",
      "7, 7, 2, 3",
      "7, 2, 2, 2"
    ],
    "correctIndex": 0,
    "explanation": "아우터 조인에서 ON 의 조건은 짝을 고를 때 쓰이고, WHERE 의 조건은 조인이 끝난 뒤 행을 거른다. ㉠ 은 테이블1 의 6 행이 모두 남는다. 그중 ID 200 은 UK 인 짝이 Shakespeare·Orwell 둘이라 2 행으로 늘고, 나머지 100·100·300·NULL·400 은 짝 없이 한 행씩이라 7 행이다. ㉡ 은 조인 뒤 COUNTRY 가 UK 인 행만 남기므로 ID 200 의 2 행이다. ㉢ 도 같은 2 행이다. ㉣ 은 테이블2 쪽을 남긴 뒤 UK 만 거른다. 200 의 두 행에 짝 없는 500(Austen) 이 더해져 3 행이다. 정답은 ①번이다. ② 는 ㉠ 에서 짝이 둘인 200 을 한 행으로 셌다. ③ 은 WHERE 조건도 ON 처럼 왼쪽 행을 남긴다고 보았다. ④ 는 RIGHT JOIN 에서 짝 없는 500 이 빠진다고 보았다. PostgreSQL 16 에서 실행한 행 수도 7, 2, 2, 3 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "테이블1",
        "headers": [
          "ID",
          "작품",
          "연도"
        ],
        "rows": [
          [
            "100",
            "레미제라블",
            "1862"
          ],
          [
            "200",
            "햄릿",
            "1603"
          ],
          [
            "100",
            "노트르담",
            "1831"
          ],
          [
            "300",
            "파우스트",
            "1808"
          ],
          [
            "NULL",
            "무제",
            "NULL"
          ],
          [
            "400",
            "미상",
            "1900"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "테이블2",
        "headers": [
          "ID",
          "NAME",
          "COUNTRY"
        ],
        "rows": [
          [
            "100",
            "Hugo",
            "FR"
          ],
          [
            "200",
            "Shakespeare",
            "UK"
          ],
          [
            "200",
            "Orwell",
            "UK"
          ],
          [
            "300",
            "Goethe",
            "DE"
          ],
          [
            "500",
            "Austen",
            "UK"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM 테이블1 A\nLEFT JOIN 테이블2 B\n  ON A.ID = B.ID\n AND B.COUNTRY = 'UK';\n-- ㉡\nSELECT * FROM 테이블1 A\nLEFT JOIN 테이블2 B\n  ON A.ID = B.ID\nWHERE B.COUNTRY = 'UK';\n-- ㉢\nSELECT * FROM 테이블1 A\nINNER JOIN 테이블2 B\n  ON A.ID = B.ID\nWHERE B.COUNTRY = 'UK';\n-- ㉣\nSELECT * FROM 테이블1 A\nRIGHT OUTER JOIN 테이블2 B\n  ON A.ID = B.ID\nWHERE B.COUNTRY = 'UK';"
      }
    ]
  },
  {
    "id": 9919,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 20,
    "title": "다음 테이블에서 NULL을 입력할 수 있는 행으로 가장 적절한 것은? (값은 가, 나, 다, 라 순서)",
    "options": [
      "NULL, b, c, d",
      "a, NULL, c, d",
      "a, b, NULL, d",
      "a, b, c, NULL"
    ],
    "correctIndex": 2,
    "explanation": "가는 PRIMARY KEY(①), 나는 NOT NULL(②), 라는 CHECK (라 IS NOT NULL)(④) 때문에 NULL 을 넣을 수 없다. UNIQUE 제약은 NULL 을 허용하므로 NULL 을 넣을 수 있는 컬럼은 다뿐이다(③).",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T (\n    가  CHAR(3),\n    나  VARCHAR2(10) NOT NULL,\n    다  VARCHAR2(10) UNIQUE,\n    라  VARCHAR2(10)\n        CHECK (라 IS NOT NULL),\n    PRIMARY KEY (가)\n);"
      }
    ]
  },
  {
    "id": 9920,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 21,
    "title": "다음 SQL의 수행 결과는?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "NOT BETWEEN 100 AND 200은 값 < 100 또는 값 > 200과 같다. 50과 350 두 건이 조건을 만족하고, NULL은 비교 결과가 UNKNOWN이라 제외된다. 100과 200은 경계값이라 BETWEEN에 포함되므로 NOT BETWEEN에서는 제외된다. ① 1 은 한쪽만, ③ 3 은 NULL 까지, ④ 4 는 경계값 100·200 까지 센 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
        "headers": [
          "ID",
          "품명",
          "값"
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
            "110"
          ],
          [
            "3",
            "풀",
            "NULL"
          ],
          [
            "4",
            "자",
            "50"
          ],
          [
            "5",
            "가방",
            "350"
          ],
          [
            "6",
            "필통",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   TBL\nWHERE  값 NOT BETWEEN 100 AND 200;"
      }
    ]
  },
  {
    "id": 9921,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 22,
    "title": "다음 SQL의 수행 결과는?",
    "options": [
      "100",
      "300",
      "100, 200",
      "100, 200, 300"
    ],
    "correctIndex": 1,
    "explanation": "사용자와 구매일로 그룹핑하므로 사용자 100은 20260101 그룹(품목 A뿐)과 20260201 그룹(품목 B뿐)으로 나뉘어 각 그룹의 품목 종류가 1개라 탈락한다. 200은 품목 A, B 2종에 합계 1000이지만 MAX가 500이라 MAX < 500 조건에서 탈락한다. 300은 품목 2종, 합계 700, MAX 400으로 모두 만족한다. 따라서 100 이 들어간 ①③④ 와 200 이 들어간 ③④ 는 틀리다. 구매일 없이 사용자로만 묶었다면 100 도 남는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
        "headers": [
          "사용자",
          "구매항목",
          "구매일",
          "구매금액"
        ],
        "rows": [
          [
            "100",
            "A",
            "20260101",
            "100"
          ],
          [
            "100",
            "A",
            "20260101",
            "200"
          ],
          [
            "100",
            "B",
            "20260201",
            "300"
          ],
          [
            "100",
            "A",
            "20260101",
            "400"
          ],
          [
            "200",
            "A",
            "20260101",
            "200"
          ],
          [
            "200",
            "A",
            "20260101",
            "300"
          ],
          [
            "200",
            "B",
            "20260101",
            "500"
          ],
          [
            "300",
            "A",
            "20260101",
            "300"
          ],
          [
            "300",
            "B",
            "20260101",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 사용자\nFROM   TBL\nGROUP  BY 사용자, 구매일\nHAVING COUNT(DISTINCT 구매항목) >= 2\n   AND SUM(구매금액) >= 700\n   AND MAX(구매금액) < 500;"
      }
    ]
  },
  {
    "id": 9922,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 23,
    "title": "아래 MERGE 를 수행한 뒤 테이블1 의 행 수와 total_pay 합계로 옳은 것은? (Oracle 기준)",
    "options": [
      "4행, 14300",
      "5행, 17300",
      "4행, 17300",
      "5행, 19800"
    ],
    "correctIndex": 1,
    "explanation": "num 이 맞는 행은 UPDATE 로 total_pay = salary + comm 이 된 뒤, 바뀐 값으로 DELETE WHERE 를 검사한다. 1001 은 5000 + 1000 = 6000, 1006 은 3500 + 800 = 4300 이라 남는다. 1002 는 3000 + 0 = 3000 이라 4000 미만으로 지워진다. 1005 는 comm 이 NULL 이라 2500 + NULL = NULL 이 되고, NULL < 4000 은 UNKNOWN 이라 지워지지 않고 total_pay 가 NULL 인 채 남는다. 1003 은 테이블2 에 없어 그대로 4000 이고, 맞는 짝이 없는 1004 는 (1004, 3000, 3000) 으로 들어간다. 남는 행은 1001, 1003, 1004, 1005, 1006 의 5 행이고, 합계는 NULL 을 빼고 6000 + 4000 + 3000 + 4300 = 17300 이다. 정답은 ②번이다. ① 은 1005 를 지우고 1004 의 INSERT 도 빠뜨렸다. ③ 은 1005 가 2500 이라 지워진다고 보았다. ④ 는 comm 이 NULL 이면 salary 2500 이 그대로 남는다고 보았다. PostgreSQL 16 에서 같은 순서(UPDATE → 바뀐 값으로 DELETE → INSERT)로 실행하면 5 행, 17300 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "테이블1",
        "headers": [
          "num",
          "salary",
          "total_pay"
        ],
        "rows": [
          [
            "1001",
            "5000",
            "5000"
          ],
          [
            "1002",
            "3000",
            "3000"
          ],
          [
            "1003",
            "4000",
            "4000"
          ],
          [
            "1005",
            "2500",
            "2500"
          ],
          [
            "1006",
            "3500",
            "3500"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "테이블2",
        "headers": [
          "num",
          "comm"
        ],
        "rows": [
          [
            "1001",
            "1000"
          ],
          [
            "1002",
            "0"
          ],
          [
            "1004",
            "1000"
          ],
          [
            "1005",
            "NULL"
          ],
          [
            "1006",
            "800"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "MERGE INTO 테이블1 T1\nUSING 테이블2 T2\nON (T1.num = T2.num)\nWHEN MATCHED THEN\n    UPDATE SET T1.total_pay\n             = T1.salary + T2.comm\n    DELETE WHERE T1.total_pay < 4000\nWHEN NOT MATCHED THEN\n    INSERT (T1.num, T1.salary,\n            T1.total_pay)\n    VALUES (T2.num, 3000, 3000);"
      }
    ]
  },
  {
    "id": 9923,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 24,
    "title": "아래 T 테이블에 대한 SQL ㉠~㉣ 의 결과를 차례대로 나열한 것은?",
    "options": [
      "N / N / 0 / NULL",
      "NULL / 공집합 / 0 / 0",
      "N / 공집합 / 0 / 0",
      "N / 공집합 / 0 / NULL"
    ],
    "correctIndex": 3,
    "explanation": "COL = 9 인 행은 없다. GROUP BY 없이 집계 함수만 쓰면 대상 행이 없어도 결과는 한 행으로 나온다. ㉠ 은 MAX('Y') 가 NULL 이라 NVL 로 'N' 이 되고, ㉢ COUNT(*) 는 0, ㉣ SUM 은 더할 값이 없어 NULL 이다. ㉡ 처럼 GROUP BY 가 있으면 만들 그룹이 하나도 없어 결과 행이 없다(공집합). 정답은 ④번이다. ① 은 GROUP BY 가 있어도 한 행이 나온다고 본 것, ③ 은 행이 없을 때 SUM 이 0 이라고 본 것이다. 0 이 필요하면 NVL(SUM(COL), 0) 으로 쓴다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "C1",
          "COL"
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
            "B",
            "3"
          ],
          [
            "B",
            "4"
          ],
          [
            "C",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT NVL(MAX('Y'), 'N') FROM T\nWHERE COL = 9;\n-- ㉡\nSELECT NVL(MAX('Y'), 'N') FROM T\nWHERE COL = 9\nGROUP BY C1;\n-- ㉢\nSELECT COUNT(*) FROM T WHERE COL = 9;\n-- ㉣\nSELECT SUM(COL) FROM T WHERE COL = 9;"
      }
    ]
  },
  {
    "id": 9924,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 25,
    "title": "아래 두 테이블을 ID 로 조인할 때 INNER JOIN, LEFT OUTER JOIN, FULL OUTER JOIN 의 결과 행 수로 옳은 것은?",
    "options": [
      "3, 4, 5",
      "5, 5, 5",
      "4, 5, 6",
      "4, 4, 4"
    ],
    "correctIndex": 2,
    "explanation": "같은 값이 여러 행이면 가능한 짝이 모두 만들어진다. ID 1 은 T1 의 2행 × T2 의 1행 = 2행, ID 2 는 1행 × 2행 = 2행이라 INNER JOIN 은 4행이다. NULL 은 NULL 과도 같지 않아 짝이 생기지 않는다. LEFT OUTER JOIN 은 여기에 짝이 없는 T1 의 NULL 행이 더해져 5행, FULL OUTER JOIN 은 T2 의 NULL 행까지 더해져 6행이다. 정답은 ③번이다. ① 은 같은 값이 여러 행일 때 짝을 덜 센 것, ② 는 NULL 끼리 같다고 본 것, ④ 는 외부 조인에서 짝 없는 행이 추가된다는 것을 놓친 것이다.",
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
            "a",
            "10"
          ],
          [
            "1",
            "b",
            "20"
          ],
          [
            "2",
            "c",
            "30"
          ],
          [
            "NULL",
            "d",
            "40"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "ID",
          "CODE",
          "AMT"
        ],
        "rows": [
          [
            "1",
            "X",
            "100"
          ],
          [
            "2",
            "Y",
            "200"
          ],
          [
            "2",
            "Z",
            "300"
          ],
          [
            "NULL",
            "W",
            "400"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT * FROM T1 INNER JOIN T2\n  ON T1.ID = T2.ID;\nSELECT * FROM T1 LEFT OUTER JOIN T2\n  ON T1.ID = T2.ID;\nSELECT * FROM T1 FULL OUTER JOIN T2\n  ON T1.ID = T2.ID;"
      }
    ]
  },
  {
    "id": 9925,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 26,
    "title": "주문을 하지 않은 고객을 찾으려 한다. 아래 SQL 중 결과가 나머지 셋과 다른 것은? (주문 테이블의 고객번호 NULL 은 비회원 주문이다)",
    "options": [
      "SELECT * FROM 고객\nWHERE 고객번호 NOT IN (SELECT 고객번호 FROM 주문 WHERE 고객번호 IS NOT NULL);",
      "SELECT * FROM 고객\nWHERE 고객번호 NOT IN (SELECT NVL(고객번호, 9999) FROM 주문);",
      "SELECT * FROM 고객 C\nWHERE EXISTS (SELECT 1 FROM 주문 O WHERE O.고객번호 <> C.고객번호);",
      "SELECT * FROM 고객 C\nWHERE NOT EXISTS (SELECT 1 FROM 주문 O WHERE O.고객번호 = C.고객번호);"
    ],
    "correctIndex": 2,
    "explanation": "주문 테이블에 고객번호가 있는 고객은 1·3·5 이므로, 주문하지 않은 고객은 2 이영희, 4 최지아 다. ① 은 서브쿼리에서 NULL 을 걸러 NOT IN 이 제대로 동작한다. ② 는 NULL 을 9999 로 바꿔 NULL 비교가 없어진다. ④ 의 NOT EXISTS 는 = 비교가 UNKNOWN 이어도 '짝이 없음' 으로 처리돼 NULL 의 영향을 받지 않는다. 셋 다 이영희, 최지아 다. ③ 은 '나와 다른 고객번호의 주문이 하나라도 있는가' 라서 다섯 명 모두 참이 되어 결과가 다르다. 정답은 ③번이다. NULL 을 거르지 않은 NOT IN (SELECT 고객번호 FROM 주문) 이었다면 서브쿼리의 NULL 때문에 한 명도 나오지 않는다. PostgreSQL 16 에서 실행하면 ①②④ 는 이영희·최지아, ③ 은 다섯 명 모두, NULL 을 거르지 않은 NOT IN 은 0 행이다.",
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
            "1",
            "김철수"
          ],
          [
            "2",
            "이영희"
          ],
          [
            "3",
            "박민수"
          ],
          [
            "4",
            "최지아"
          ],
          [
            "5",
            "정하늘"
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
            "1",
            "1"
          ],
          [
            "2",
            "NULL"
          ],
          [
            "3",
            "3"
          ],
          [
            "4",
            "1"
          ],
          [
            "5",
            "NULL"
          ],
          [
            "6",
            "5"
          ],
          [
            "7",
            "3"
          ]
        ]
      }
    ]
  },
  {
    "id": 9926,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 27,
    "title": "아래 ERD 의 두 테이블에 대한 SQL (가)~(마) 중 실행 시 오류가 발생하는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "(나)",
      "(나), (라), (마)",
      "(라), (마)",
      "(나), (마)"
    ],
    "correctIndex": 1,
    "explanation": "(가) ORDER BY 는 SELECT 다음에 처리되므로 SELECT 절의 별칭 코드 를 쓸 수 있다. (나) WHERE 는 SELECT 보다 먼저 처리되어 별칭 코드 를 모르므로 오류다. (다) WHERE 절의 서브쿼리는 바깥 쿼리의 별칭 D 를 참조할 수 있다(상관 서브쿼리). (라) FROM 절의 인라인 뷰는 같은 FROM 절의 다른 테이블 D 를 참조할 수 없어 오류다. LATERAL 을 붙여야 가능하다. (마) 인라인 뷰 안의 별칭 E 는 바깥에서 보이지 않는다. 바깥에서는 인라인 뷰 별칭 A 를 써서 A.이름 으로 불러야 한다. 정답은 ②번이다. ① 은 인라인 뷰 쪽 오류 두 개를, ③ 은 WHERE 의 별칭 오류를, ④ 는 인라인 뷰가 옆 테이블을 볼 수 없다는 점을 빠뜨린 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원 ERD",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    부서 {\n        string 부서코드 PK\n    }\n    사원 {\n        int 사번 PK\n        string 부서코드 FK\n        string 이름\n    }"
      },
      {
        "type": "sql",
        "code": "-- (가)\nSELECT 부서코드 AS 코드\nFROM 부서 ORDER BY 코드;\n-- (나)\nSELECT 부서코드 AS 코드\nFROM 부서 WHERE 코드 = 'D1';\n-- (다)\nSELECT D.부서코드 FROM 부서 D\nWHERE EXISTS\n  (SELECT 1 FROM 사원 E\n    WHERE E.부서코드 = D.부서코드);\n-- (라)\nSELECT X.부서코드\nFROM 부서 D,\n  (SELECT E.부서코드 FROM 사원 E\n    WHERE E.부서코드 = D.부서코드) X;\n-- (마)\nSELECT E.이름\nFROM (SELECT E.이름 FROM 사원 E) A;"
      }
    ]
  },
  {
    "id": 9927,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 28,
    "title": "아래 EMP 테이블에 대한 ㉠~㉣ 의 결과를 차례로 나열한 것은? (Oracle 기준)",
    "options": [
      "2, 6, 3, 4",
      "3, 4, 3, 5",
      "2, 5, 3, 4",
      "2, 5, 3, 2"
    ],
    "correctIndex": 2,
    "explanation": "Oracle 의 LIKE 는 대소문자를 구분한다. ㉠ 은 대문자 N 으로 끝나는 ALLEN, MARTIN 2건이다. Ann 은 소문자 n 으로 끝나서 빠진다. ㉡ 은 ㉠ 의 반대처럼 보이지만 ENAME 이 NULL 인 행은 LIKE 도 NOT LIKE 도 UNKNOWN 이라 빠진다. 그래서 8 - 2 - 1 = 5건(SMITH, JONES, KING, BLAKE, Ann)이다. ㉢ 은 대문자로 바꾼 뒤 비교하므로 ANN 까지 3건이다. ㉣ 의 '%N%' 는 위치와 상관없이 N 이 들어 있으면 되므로 ALLEN, JONES, MARTIN, KING 4건이다. 정답은 ③번이다. ① 은 NOT LIKE 에 NULL 행도 들어간다고 본 값이다. ② 는 LIKE 가 대소문자를 구분하지 않는다고 본 값이다. ④ 는 '%N%' 가 N 이 처음이나 끝이 아닌 가운데에 있어야 한다고 보고 JONES, KING 만 센 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "ENAME",
          "JOB"
        ],
        "rows": [
          [
            "7369",
            "SMITH",
            "CLERK"
          ],
          [
            "7499",
            "ALLEN",
            "SALESMAN"
          ],
          [
            "7566",
            "JONES",
            "MANAGER"
          ],
          [
            "7654",
            "MARTIN",
            "SALESMAN"
          ],
          [
            "7839",
            "KING",
            "PRESIDENT"
          ],
          [
            "7698",
            "BLAKE",
            "MANAGER"
          ],
          [
            "7900",
            "NULL",
            "CLERK"
          ],
          [
            "7934",
            "Ann",
            "CLERK"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM EMP\nWHERE  ENAME LIKE '%N';\n-- ㉡\nSELECT COUNT(*) FROM EMP\nWHERE  ENAME NOT LIKE '%N';\n-- ㉢\nSELECT COUNT(*) FROM EMP\nWHERE  UPPER(ENAME) LIKE '%N';\n-- ㉣\nSELECT COUNT(*) FROM EMP\nWHERE  ENAME LIKE '%N%';"
      }
    ]
  },
  {
    "id": 9928,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 29,
    "title": "아래 상품 테이블의 PRICE 를 [결과] 처럼 출력하는 SQL 로 옳은 것은? (Oracle 기준)",
    "options": [
      "SELECT 상품ID, COALESCE(PRICE, 0) AS PRICE FROM 상품;",
      "SELECT 상품ID, NVL2(PRICE, 0, PRICE) AS PRICE FROM 상품;",
      "SELECT 상품ID, IFNULL(PRICE, 0) AS PRICE FROM 상품;",
      "SELECT 상품ID, NULLIF(PRICE, 0) AS PRICE FROM 상품;"
    ],
    "correctIndex": 0,
    "explanation": "COALESCE 는 인수 중 처음으로 NULL 이 아닌 값을 돌려준다. PRICE 가 있으면 그 값, NULL 이면 0 이라 1000, 0, 0, 2000 이다. C 의 0 은 NULL 이 아니라 그대로 0 이다. 정답은 ①번이다(NVL(PRICE, 0) 도 같다). ② NVL2(a, b, c) 는 a 가 NULL 이 아니면 b, NULL 이면 c 라 0, NULL, 0, 0 이 된다. ③ IFNULL 은 MySQL 함수라 Oracle 에서는 오류다. ④ NULLIF(PRICE, 0) 은 PRICE 가 0 이면 NULL 을 돌려줘 1000, NULL, NULL, 2000 이 된다. 0 과 NULL 을 거꾸로 바꾼 셈이다. PostgreSQL 16 에서 실행하면 ① 1000·0·0·2000, ② 0·NULL·0·0, ④ 1000·NULL·NULL·2000 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "상품",
        "headers": [
          "상품ID",
          "PRICE"
        ],
        "rows": [
          [
            "A",
            "1000"
          ],
          [
            "B",
            "NULL"
          ],
          [
            "C",
            "0"
          ],
          [
            "D",
            "2000"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "[결과]",
        "headers": [
          "상품ID",
          "PRICE"
        ],
        "rows": [
          [
            "A",
            "1000"
          ],
          [
            "B",
            "0"
          ],
          [
            "C",
            "0"
          ],
          [
            "D",
            "2000"
          ]
        ]
      }
    ]
  },
  {
    "id": 9929,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 30,
    "title": "A(ID 1, 2, 3), B(ID 2, 3, 3, 4) 테이블과 행이 하나도 없는 C 테이블이 있다. 아래 ㉠, ㉡, ㉢ 의 결과로 옳은 것은?",
    "options": [
      "12, 0, 3",
      "12, 3, 3",
      "7, 0, 3",
      "12, 0, 12"
    ],
    "correctIndex": 0,
    "explanation": "CROSS JOIN 은 A 의 각 행을 B 의 모든 행과 짝지어 3 × 4 = 12행을 만든다. C 는 행이 없어 짝지을 상대가 없으므로 ㉡ 은 3 × 0 = 0행이다. ㉢ 은 12개 짝 중 WHERE 를 만족하는 것만 남겨 INNER JOIN 과 같아진다. ID 2 는 1쌍, ID 3 은 B 에 두 번 있어 2쌍이라 3 이다. 정답은 ①번이다. ② 는 빈 테이블과 조인해도 A 의 행이 남는다고 본 것, ③ 은 두 테이블 행 수를 더한 것, ④ 는 CROSS JOIN 에는 WHERE 가 적용되지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM A CROSS JOIN B;\n-- ㉡\nSELECT COUNT(*) FROM A CROSS JOIN C;\n-- ㉢\nSELECT COUNT(*)\nFROM   A CROSS JOIN B\nWHERE  A.ID = B.ID;"
      }
    ]
  },
  {
    "id": 9930,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 31,
    "title": "다음은 식별 관계로 연결된 네 테이블의 키 구성이다. 네 테이블을 상속된 키 전체로 조인하여 카티션 곱이 발생하지 않게 할 때, ON 절에 필요한 등호(=) 조건식의 총 개수는?",
    "options": [
      "3개",
      "4개",
      "5개",
      "6개"
    ],
    "correctIndex": 3,
    "explanation": "식별 관계에서는 부모의 PK가 자식의 PK와 FK로 상속되므로 복합키 전체를 조인 조건에 포함해야 한다. A-B는 A_ID 1개, B-C는 A_ID·B_ID 2개, C-D는 A_ID·B_ID·C_ID 3개로 1 + 2 + 3 = 6개이다. ① 3개는 조인 연산의 횟수일 뿐이고, ② 4개·③ 5개는 복합 외래키의 일부 조건을 누락한 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "테이블 키 구성 (A_ID~C_ID 는 A_ID, B_ID, C_ID)",
        "headers": [
          "테이블",
          "PK",
          "FK(상위 참조)"
        ],
        "rows": [
          [
            "A",
            "A_ID",
            "-"
          ],
          [
            "B",
            "A_ID, B_ID",
            "A_ID"
          ],
          [
            "C",
            "A_ID~C_ID",
            "A_ID, B_ID"
          ],
          [
            "D",
            "A_ID~D_ID",
            "A_ID~C_ID"
          ]
        ]
      }
    ]
  },
  {
    "id": 9931,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 32,
    "title": "아래 A, B, C 테이블에 SQL ㉠, ㉡ 을 실행했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "㉠ 8, ㉡ 4",
      "㉠ 6, ㉡ 4",
      "㉠ 7, ㉡ 4",
      "㉠ 7, ㉡ 6"
    ],
    "correctIndex": 2,
    "explanation": "집합 연산자는 NULL 끼리를 같은 값으로 보고, INTERSECT·UNION 은 결과에서 중복을 없앤다. A INTERSECT B 는 양쪽에 다 있는 2, NULL, 5 의 3 행이다. A 에 2 가 두 번 있어도 한 번만 남는다. ㉠ 의 UNION ALL 은 중복을 그대로 두므로 3 + 4 = 7 행이다. ㉡ 의 UNION 은 전체에서 중복을 없애 2, NULL, 5, 4 의 4 행이 된다(교집합의 NULL·5 와 C 의 NULL 두 개·5 가 하나씩으로 합쳐진다). 정답은 ③번이다. ① 은 INTERSECT 가 A 의 중복 2 를 그대로 둔다고 보았다. ② 는 NULL 은 비교할 수 없어 교집합에 들어가지 않는다고 보았다. ④ 는 UNION 에서 NULL 끼리 합쳐지지 않는다고 보았다. PostgreSQL 16 에서 실행한 행 수도 7, 4 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "V",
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
            "2",
            "c"
          ],
          [
            "4",
            "NULL",
            "d"
          ],
          [
            "5",
            "5",
            "e"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "V",
          "W"
        ],
        "rows": [
          [
            "1",
            "2",
            "p"
          ],
          [
            "2",
            "3",
            "q"
          ],
          [
            "3",
            "NULL",
            "r"
          ],
          [
            "4",
            "NULL",
            "s"
          ],
          [
            "5",
            "5",
            "t"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "C",
        "headers": [
          "ID",
          "V",
          "W"
        ],
        "rows": [
          [
            "1",
            "NULL",
            "x"
          ],
          [
            "2",
            "NULL",
            "y"
          ],
          [
            "3",
            "4",
            "z"
          ],
          [
            "4",
            "5",
            "w"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\n(SELECT V FROM A\n INTERSECT\n SELECT V FROM B)\nUNION ALL\nSELECT V FROM C;\n-- ㉡\n(SELECT V FROM A\n INTERSECT\n SELECT V FROM B)\nUNION\nSELECT V FROM C;"
      }
    ]
  },
  {
    "id": 9932,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 33,
    "title": "아래 사원 테이블에 대한 SQL 결과에서 C 의 LEVEL, D 의 LEVEL, 리프 노드(ISLEAF = 1)의 수로 옳은 것은? (Oracle 기준)",
    "options": [
      "3, 2, 2",
      "1, 1, 2",
      "3, 2, 1",
      "3, 3, 2"
    ],
    "correctIndex": 0,
    "explanation": "LEVEL 은 루트가 1 이고 아래로 내려갈수록 1씩 커진다. A 가 1, B·D 가 2, B 아래의 C 가 3 이다. CONNECT_BY_ISLEAF 는 자식이 없는 리프 노드에서 1 이다. 자식이 없는 C 와 D 가 리프라 2개다. 정답은 ①번이다. 리프 노드의 LEVEL 이 늘 1 인 것은 아니다. 리프인지 여부와 깊이(LEVEL)는 서로 다른 정보다. ② 는 리프의 LEVEL 이 1 이라고 본 것, ③ 은 가장 깊은 C 만 리프로 본 것, ④ 는 D 를 C 와 같은 깊이로 본 것이다.",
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
        "code": "SELECT 이름, LEVEL,\n       CONNECT_BY_ISLEAF AS ISLEAF\nFROM   사원\nSTART WITH 관리자 IS NULL\nCONNECT BY PRIOR 사번 = 관리자;"
      }
    ]
  },
  {
    "id": 9933,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 34,
    "title": "아래 TBL 테이블에 대한 네 식의 결과로 옳은 것은? ('SUM/COUNT(컬럼1), SUM/COUNT(*), AVG(컬럼1), AVG(NVL(컬럼1, 0))' 순서)",
    "options": [
      "150, 150, 200, 150",
      "200, 150, 200, 150",
      "200, 200, 200, 150",
      "200, 150, 150, 150"
    ],
    "correctIndex": 1,
    "explanation": "SUM(컬럼1) 은 NULL 을 빼고 600, COUNT(컬럼1) 은 값이 있는 3, COUNT(*) 는 행 수 4 다. 그래서 첫째 식은 600 / 3 = 200, 둘째 식은 600 / 4 = 150 이다. AVG(컬럼1) 은 NULL 을 빼고 계산해 SUM / COUNT(컬럼1) 과 같은 200 이고, NVL 로 NULL 을 0 으로 바꾸면 4행 모두 들어가 150 이다. 정답은 ②번이다. ① 은 COUNT(컬럼1) 도 NULL 을 센다고 본 것, ③ 은 COUNT(*) 도 NULL 행을 뺀다고 본 것, ④ 는 AVG 가 NULL 을 0 으로 본다고 생각한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
        "headers": [
          "ID",
          "컬럼1",
          "비고"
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
            "300",
            "d"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(컬럼1) / COUNT(컬럼1),\n       SUM(컬럼1) / COUNT(*),\n       AVG(컬럼1),\n       AVG(NVL(컬럼1, 0))\nFROM   TBL;"
      }
    ]
  },
  {
    "id": 9934,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 35,
    "title": "다음 SQL을 4건이 저장된 테이블에 실행했을 때 출력 결과는?",
    "options": [
      "2개 행이 출력된다 (1, 2번째 행)",
      "3개 행이 출력된다 (1, 2, 4번째 행)",
      "전체 행이 출력된다.",
      "아무 행도 출력되지 않는다."
    ],
    "correctIndex": 0,
    "explanation": "ROWNUM은 조건을 통과한 행에 순차적으로 부여된다. 1, 2번째 행은 ROWNUM이 1, 2로 조건(<> 3)을 통과하지만, 3번째 행은 ROWNUM 3이라 탈락하고 그다음 행도 다시 ROWNUM 3이 부여되어 계속 탈락한다. 따라서 1, 2번째 행만 출력된다. ② 는 ROWNUM 이 원래 행 번호처럼 고정된다고 본 결과, ③ 은 조건이 무시된다고 본 결과, ④ 는 ROWNUM > 2 처럼 첫 행부터 탈락하는 조건과 헷갈린 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL",
        "headers": [
          "NO",
          "COL",
          "VAL"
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
            "3",
            "C",
            "30"
          ],
          [
            "4",
            "D",
            "40"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   TBL\nWHERE  ROWNUM <> 3;"
      }
    ]
  },
  {
    "id": 9935,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 36,
    "title": "아래 판매 테이블에서 ㉠ GROUP BY ROLLUP(지역, 분기), ㉡ GROUP BY ROLLUP(분기, 지역), ㉢ GROUP BY CUBE(지역, 분기) 의 결과 행 수로 옳은 것은?",
    "options": [
      "9, 9, 11",
      "8, 9, 11",
      "9, 8, 10",
      "9, 8, 11"
    ],
    "correctIndex": 3,
    "explanation": "(지역, 분기) 조합은 5가지, 지역은 3가지, 분기는 2가지다. ROLLUP 은 인자 순서대로 오른쪽부터 빼며 소계를 만들므로 순서가 바뀌면 결과도 달라진다. ㉠ 은 조합 5 + 지역 소계 3 + 합계 1 = 9행, ㉡ 은 조합 5 + 분기 소계 2 + 합계 1 = 8행이다. ㉢ CUBE 는 순서와 상관없이 지역·분기 소계를 모두 만들어 5 + 3 + 2 + 1 = 11행이다. 정답은 ④번이다. ① 은 ROLLUP 이 인자 순서와 상관없다고 본 것, ② 는 두 ROLLUP 을 바꿔 본 것, ③ 은 CUBE 에서 하나를 빠뜨린 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "판매",
        "headers": [
          "지역",
          "분기"
        ],
        "rows": [
          [
            "서울",
            "Q1"
          ],
          [
            "서울",
            "Q2"
          ],
          [
            "부산",
            "Q1"
          ],
          [
            "부산",
            "Q2"
          ],
          [
            "대구",
            "Q1"
          ]
        ]
      }
    ]
  },
  {
    "id": 9936,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 37,
    "title": "사원 테이블에 아래 뷰 V10 을 만들었다. 이 뷰에 대한 설명으로 틀린 것은? (Materialized View 는 제외)",
    "options": [
      "V10 을 조회하면 뷰를 만들 때 저장해 둔 결과를 읽으므로 사원 테이블을 직접 조회할 때보다 빠르다.",
      "SELECT * FROM V10 WHERE 이름 = '김' 은 뷰 정의의 조건과 합쳐져 사원 테이블에서 실행된다.",
      "뷰를 만든 뒤 사원 테이블에 부서 10 인 행이 추가되면, 뷰를 다시 만들지 않아도 V10 에 보인다.",
      "급여 칼럼을 빼고 만들었으므로 V10 만 조회할 수 있는 사용자에게는 급여를 숨길 수 있다."
    ],
    "correctIndex": 0,
    "explanation": "일반 뷰는 SELECT 문 정의만 저장할 뿐 데이터를 따로 저장하지 않는다. V10 을 조회하면 그때마다 뷰 정의가 쿼리와 합쳐져 사원 테이블을 읽으므로(②) 새로 추가된 행도 바로 보인다(③). 그래서 뷰를 쓴다고 조회가 빨라지지는 않으며, 저장된 결과를 읽는다는 ① 이 틀렸다. 정답은 ①번이다. 뷰의 장점은 복잡한 쿼리를 감추는 편리성과, 보여 줄 칼럼·행만 골라 내놓는 보안성(④), 테이블 구조가 바뀌어도 뷰를 통해 쓰는 프로그램은 덜 바뀌는 독립성이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE VIEW V10 AS\n  SELECT 사번, 이름, 부서\n  FROM   사원\n  WHERE  부서 = 10;"
      }
    ]
  },
  {
    "id": 9937,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 38,
    "title": "다음 두 테이블에 SQL 을 각각 실행한 결과를 차례로 나열한 것은?",
    "options": [
      "2, 3",
      "3, 4",
      "3, 3",
      "6, 6"
    ],
    "correctIndex": 0,
    "explanation": "COUNT(DISTINCT 칼럼)은 NULL을 제외하고 서로 다른 값의 개수를 센다. 테이블1은 A, B 2종, 테이블2는 1, 2, 3 3종이므로 2, 3이다. ② 3, 4 는 NULL 도 하나의 값으로 센 결과이고, ③ 3, 3 은 테이블1 에서만 NULL 을 센 결과다. ④ 6, 6 은 DISTINCT 를 빼도(5, 6) 나오지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "테이블1",
        "headers": [
          "ID",
          "칼럼",
          "비고"
        ],
        "rows": [
          [
            "1",
            "A",
            "가"
          ],
          [
            "2",
            "A",
            "나"
          ],
          [
            "3",
            "A",
            "다"
          ],
          [
            "4",
            "B",
            "라"
          ],
          [
            "5",
            "B",
            "마"
          ],
          [
            "6",
            "NULL",
            "바"
          ],
          [
            "7",
            "NULL",
            "사"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "테이블2",
        "headers": [
          "ID",
          "칼럼",
          "비고"
        ],
        "rows": [
          [
            "1",
            "1",
            "가"
          ],
          [
            "2",
            "1",
            "나"
          ],
          [
            "3",
            "2",
            "다"
          ],
          [
            "4",
            "2",
            "라"
          ],
          [
            "5",
            "2",
            "마"
          ],
          [
            "6",
            "3",
            "바"
          ],
          [
            "7",
            "NULL",
            "사"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(DISTINCT 칼럼)\nFROM   테이블1;\n\nSELECT COUNT(DISTINCT 칼럼)\nFROM   테이블2;"
      }
    ]
  },
  {
    "id": 9938,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 39,
    "title": "아래 집합 연산 SQL 의 ( ? ) 자리에 대한 설명으로 옳은 것은? (Oracle 기준, EMP.SAL 과 DEPT.LOC_CD 는 NUMBER)",
    "options": [
      "ORDER BY NM 은 첫 번째 SELECT 의 별칭이라 오류가 난다.",
      "ORDER BY DNAME 처럼 두 번째 SELECT 의 칼럼 이름을 쓰면 오류가 난다.",
      "ORDER BY 2 처럼 위치 번호는 집합 연산에서 쓸 수 없다.",
      "두 번째 SELECT 의 LOC_CD 가 VARCHAR2 였다면 Oracle 이 숫자로 자동 변환해 그대로 실행한다."
    ],
    "correctIndex": 1,
    "explanation": "집합 연산의 결과 칼럼 이름은 첫 번째 SELECT 를 따른다(NM, SAL). 그래서 ORDER BY 에는 첫 번째 SELECT 의 칼럼 이름·별칭이나 위치 번호를 쓴다. 두 번째 SELECT 에만 있는 DNAME 은 결과 칼럼 이름이 아니라 오류다. 정답은 ②번이다. ① NM 은 결과 칼럼 이름이라 쓸 수 있다. ③ ORDER BY 2 도 된다. ④ Oracle 은 집합 연산의 같은 위치 칼럼이 숫자·문자처럼 타입 계열이 다르면 자동 변환하지 않고 오류(ORA-01790)를 낸다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT ENAME AS NM, SAL\nFROM   EMP\nUNION\nSELECT DNAME, LOC_CD\nFROM   DEPT\nORDER  BY ( ? );"
      }
    ]
  },
  {
    "id": 9939,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 40,
    "title": "아래 사원(부서, 급여) 테이블에 대한 SQL ㉠~㉣ 중 오류가 발생하는 것만 모두 고른 것은? (Oracle 19c 기준)",
    "options": [
      "㉡",
      "㉡, ㉢, ㉣",
      "㉡, ㉢",
      "㉢, ㉣"
    ],
    "correctIndex": 2,
    "explanation": "SELECT 절의 별칭은 SELECT 보다 나중에 처리되는 ORDER BY 에서만 쓸 수 있다. 그래서 ㉠ 은 되고, 먼저 처리되는 HAVING 에 별칭을 쓴 ㉡ 은 오류다. ㉢ 은 GROUP BY 에 없는 급여를 집계 없이 SELECT 해서 오류다. ㉣ 처럼 GROUP BY 없이 HAVING 만 쓰면 테이블 전체를 한 그룹으로 보므로 문법상 문제가 없다. 정답은 ③번이다. ① 은 ㉢ 의 GROUP BY 규칙을 놓친 것, ②·④ 는 GROUP BY 없이 HAVING 을 쓸 수 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 부서, SUM(급여) AS 합\nFROM   사원\nGROUP  BY 부서\nORDER  BY 합;\n-- ㉡\nSELECT 부서, SUM(급여) AS 합\nFROM   사원\nGROUP  BY 부서\nHAVING 합 > 100;\n-- ㉢\nSELECT 부서, 급여\nFROM   사원\nGROUP  BY 부서;\n-- ㉣\nSELECT SUM(급여)\nFROM   사원\nHAVING SUM(급여) > 0;"
      }
    ]
  },
  {
    "id": 9940,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 41,
    "title": "다음 SQL의 결과가 아래와 같을 때 괄호 (ㄱ)에 들어갈 것은?",
    "options": [
      "COLA",
      "COLB",
      "COLC",
      "COLA, COLB"
    ],
    "correctIndex": 1,
    "explanation": "USING 절에 지정한 컬럼은 결과의 맨 앞에 한 번만 나오고, 이어서 TBL1의 나머지 컬럼, TBL2의 나머지 컬럼 순으로 출력된다. 결과 컬럼 순서가 COLB, COLA, COLA, COLC이므로 USING (COLB)이다. ① USING (COLA) 였다면 COLA 가 맨 앞에 한 번 나오고, ③ COLC 는 TBL1 에 없어 USING 에 쓸 수 없으며, ④ 두 컬럼을 쓰면 COLA·COLB 가 모두 한 번씩만 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TBL1",
        "headers": [
          "COLA",
          "COLB"
        ],
        "rows": [
          [
            "KOREAN",
            "KIM"
          ],
          [
            "MATH",
            "LEE"
          ],
          [
            "ENGLISH",
            "PARK"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "TBL2",
        "headers": [
          "COLA",
          "COLB",
          "COLC"
        ],
        "rows": [
          [
            "KOREAN",
            "KIM",
            "17"
          ],
          [
            "KOREAN",
            "KIM",
            "25"
          ],
          [
            "ENGLISH",
            "PARK",
            "32"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   TBL1 RIGHT OUTER JOIN TBL2\n       USING ( ㄱ )\nWHERE  COLC >= 20;"
      },
      {
        "type": "table",
        "caption": "결과",
        "headers": [
          "COLB",
          "COLA",
          "COLA",
          "COLC"
        ],
        "rows": [
          [
            "KIM",
            "KOREAN",
            "KOREAN",
            "25"
          ],
          [
            "PARK",
            "ENGLISH",
            "ENGLISH",
            "32"
          ]
        ]
      }
    ]
  },
  {
    "id": 9941,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 42,
    "title": "빈 테이블 t1, t2, t3 에 ㉠ 을 실행한 결과와, 세 테이블을 비운 뒤 ㉡ 을 실행한 결과를 (t1, t2, t3) 행 수로 나열한 것은? (Oracle 기준)",
    "options": [
      "㉠ 3, 2, 1 / ㉡ 3, 0, 1",
      "㉠ 3, 2, 2 / ㉡ 3, 0, 2",
      "㉠ 3, 2, 2 / ㉡ 3, 2, 2",
      "㉠ 3, 2, 0 / ㉡ 3, 0, 2"
    ],
    "correctIndex": 1,
    "explanation": "INSERT ALL 은 행마다 WHEN 을 모두 검사해 참인 곳에 전부 넣고, 하나도 참이 아니면 ELSE 로 보낸다. 2 는 t1, 3 과 5 는 t1 과 t2 둘 다, 1 은 어느 WHEN 도 참이 아니라 t3 이다. NULL 은 비교가 모두 UNKNOWN 이라 참인 WHEN 이 없으므로 역시 ELSE 로 가 t3 이다. ㉠ 은 (3, 2, 2) 다. INSERT FIRST 는 처음 참이 된 WHEN 하나에만 넣는다. 3 과 5 도 첫 WHEN(c1 >= 2)에서 t1 으로 가고 t2 는 비어 (3, 0, 2) 가 된다. 정답은 ②번이다. ① 은 NULL 행이 ELSE 로도 가지 않고 버려진다고 본 값이다. ③ 은 ALL 과 FIRST 의 차이를 놓친 값이다. ④ 는 INSERT ALL 에서는 ELSE 가 쓰이지 않는다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "ts",
        "headers": [
          "id",
          "c1",
          "name"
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
            "5",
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
        "type": "sql",
        "code": "-- ㉠\nINSERT ALL\n  WHEN c1 >= 2 THEN INTO t1\n  WHEN c1 >= 3 THEN INTO t2\n  ELSE INTO t3\nSELECT c1 FROM ts;\n-- ㉡\nINSERT FIRST\n  WHEN c1 >= 2 THEN INTO t1\n  WHEN c1 >= 3 THEN INTO t2\n  ELSE INTO t3\nSELECT c1 FROM ts;"
      }
    ]
  },
  {
    "id": 9942,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 43,
    "title": "다음 SQL의 결과로 옳은 것은?",
    "options": [
      "공집합",
      "40, 'D' 한 행",
      "NULL, 'A' 한 행",
      "30, 40 두 행"
    ],
    "correctIndex": 1,
    "explanation": "조건은 NOT (COL1 = 1 OR COL2 IS NULL)이다. (NULL, 'A')는 COL1 = 1이 UNKNOWN이고 COL2 IS NULL이 거짓이라 전체가 UNKNOWN이 되어 제외된다. (1, NULL)과 (30, NULL)은 COL2 IS NULL이 참이라 제외된다. (40, 'D')만 조건을 만족한다. ① 은 (40, 'D') 를 놓친 것이고, ③ 은 UNKNOWN 을 참으로 본 결과, ④ 는 COL2 IS NULL 인 30 을 포함한 결과다.",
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
            "NULL",
            "'A'"
          ],
          [
            "1",
            "NULL"
          ],
          [
            "30",
            "NULL"
          ],
          [
            "40",
            "'D'"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   T\nWHERE  NOT ( COL1 = 1\n             OR COL2 IS NULL );"
      }
    ]
  },
  {
    "id": 9943,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 44,
    "title": "다음 EMP 테이블과 계층형 질의를 실행했을 때, 실행 결과의 괄호 안(ㄱ)에 들어갈 값은?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "START WITH MGR IS NULL 로 7782 와 7839 가 각각 루트가 되고, CONNECT BY MGR = PRIOR EMPNO 로 자식 방향으로 전개한다. CONNECT_BY_ROOT EMPNO 는 각 행이 어느 루트에서 펼쳐졌는지를 돌려준다. 7839 계층에는 루트 KING, 직속 7876·7900, 그리고 7900 아래 손자 7934(MILLER) 까지 4 행이 들어가 COUNT(*) 는 4 다. 7782 계층은 루트와 7844 로 2 건이라 제시된 결과와 맞는다. 정답은 ③번이다. ① 은 루트를 빼고 셌다. ② 는 직속 자식까지만 세고 손자 7934 를 빠뜨렸다. ④ 는 상위 사원 9999 가 없는 7950(FORD) 까지 넣었다. 7950 은 MGR 이 NULL 이 아니라 루트가 아니고, 9999 가 없어 어느 계층에도 연결되지 않는다. PostgreSQL 16 에서 재귀 CTE 로 루트별 건수를 세면 7782 는 2, 7839 는 4 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "NAME",
          "MGR"
        ],
        "rows": [
          [
            "7782",
            "CLARK",
            "NULL"
          ],
          [
            "7839",
            "KING",
            "NULL"
          ],
          [
            "7844",
            "ALLEN",
            "7782"
          ],
          [
            "7876",
            "ALLEN",
            "7839"
          ],
          [
            "7900",
            "SMITH",
            "7839"
          ],
          [
            "7934",
            "MILLER",
            "7900"
          ],
          [
            "7950",
            "FORD",
            "9999"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT CONNECT_BY_ROOT EMPNO\n         AS ROOT_EMPNO,\n       COUNT(*) AS CNT\nFROM   EMP\nSTART WITH MGR IS NULL\nCONNECT BY MGR = PRIOR EMPNO\nGROUP  BY CONNECT_BY_ROOT EMPNO\nORDER  BY ROOT_EMPNO;"
      },
      {
        "type": "table",
        "caption": "실행 결과",
        "headers": [
          "ROOT_EMPNO",
          "CNT"
        ],
        "rows": [
          [
            "7782",
            "2"
          ],
          [
            "7839",
            "( ㄱ )"
          ]
        ]
      }
    ]
  },
  {
    "id": 9944,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 45,
    "title": "아래 SALES 테이블에 대한 ㉠~㉢ 의 결과를 차례로 나열한 것은? (Oracle 기준)",
    "options": [
      "12, 12, 150",
      "7, 12, 150",
      "7, 7, 150",
      "7, 12, 280"
    ],
    "correctIndex": 1,
    "explanation": "UNPIVOT 은 칼럼 Q1·Q2·Q3 을 행으로 바꿔 원래 한 행이 세 행이 된다. 다만 기본값이 EXCLUDE NULLS 라 값이 NULL 인 칸은 행으로 만들지 않는다. ㉠ 은 12 칸 중 NULL 다섯 칸(100 의 Q2, 200 의 Q3, 300 의 세 칸)을 뺀 7 행이다. 300 은 세 칸이 모두 NULL 이라 한 행도 남지 않는다. ㉡ 은 INCLUDE NULLS 를 붙여 NULL 칸도 행이 되므로 12 행이다. ㉢ 은 ㉠ 의 7 행(20, 40, 50, 60, 70, 30, 10) 중 50 이하인 20, 40, 50, 30, 10 을 더해 150 이다. 정답은 ②번이다. ① 은 UNPIVOT 이 기본으로 NULL 칸도 행으로 만든다고 보았다. ③ 은 INCLUDE NULLS 를 무시했다. ④ 는 WHERE AMOUNT <= 50 을 적용하지 않은 전체 합이다. PostgreSQL 16 에서 칼럼을 행으로 펼쳐 같은 조건으로 계산한 결과도 7, 12, 150 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SALES",
        "headers": [
          "ID",
          "Q1",
          "Q2",
          "Q3"
        ],
        "rows": [
          [
            "100",
            "20",
            "NULL",
            "40"
          ],
          [
            "200",
            "50",
            "60",
            "NULL"
          ],
          [
            "300",
            "NULL",
            "NULL",
            "NULL"
          ],
          [
            "400",
            "70",
            "30",
            "10"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*)\nFROM   SALES\nUNPIVOT (AMOUNT FOR 분기\n         IN (Q1, Q2, Q3));\n-- ㉡\nSELECT COUNT(*)\nFROM   SALES\nUNPIVOT INCLUDE NULLS\n        (AMOUNT FOR 분기\n         IN (Q1, Q2, Q3));\n-- ㉢\nSELECT SUM(AMOUNT)\nFROM   SALES\nUNPIVOT (AMOUNT FOR 분기\n         IN (Q1, Q2, Q3))\nWHERE  AMOUNT <= 50;"
      }
    ]
  },
  {
    "id": 9945,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 46,
    "title": "로그인기록 테이블에 이순신 3행, 강감찬 2행이 있다. 아래 SQL ㉠~㉣ 에 대한 설명으로 가장 적절한 것은?",
    "options": [
      "㉠ 과 ㉡ 은 결과가 같고, ㉢ 과 ㉣ 은 오류다.",
      "㉠ 만 정상이고 나머지는 모두 오류다.",
      "㉠, ㉡, ㉣ 은 정상이고 ㉢ 만 오류다.",
      "네 SQL 모두 이순신 3 을 돌려준다."
    ],
    "correctIndex": 0,
    "explanation": "HAVING 에는 집계 함수뿐 아니라 GROUP BY 에 쓴 칼럼 조건도 쓸 수 있어 ㉠ 은 이순신 3 을 돌려준다. ㉡ 은 같은 조건을 WHERE 로 먼저 거른 것이라 결과가 같고, 그룹을 만들기 전에 행을 줄여 더 효율적이다. ㉢ 은 그룹을 만들기 전인 WHERE 에 집계 함수를 써 오류다. ㉣ 은 GROUP BY 에 없는 로그인일을 집계 없이 HAVING 에 써 오류다. 정답은 ①번이다. ② 는 WHERE 와 HAVING 을 함께 쓸 수 없다고 본 것, ③ 은 HAVING 에 아무 칼럼이나 쓸 수 있다고 본 것, ④ 는 문법 오류를 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 사용자명, COUNT(*)\nFROM   로그인기록\nGROUP  BY 사용자명\nHAVING 사용자명 = '이순신'\nAND    COUNT(*) > 2;\n-- ㉡\nSELECT 사용자명, COUNT(*)\nFROM   로그인기록\nWHERE  사용자명 = '이순신'\nGROUP  BY 사용자명\nHAVING COUNT(*) > 2;\n-- ㉢\nSELECT 사용자명, COUNT(*)\nFROM   로그인기록\nWHERE  COUNT(*) > 2\nGROUP  BY 사용자명;\n-- ㉣\nSELECT 사용자명, COUNT(*)\nFROM   로그인기록\nGROUP  BY 사용자명\nHAVING 로그인일 > SYSDATE - 7;"
      }
    ]
  },
  {
    "id": 9946,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 47,
    "title": "아래 TAB 테이블에 대한 ㉠, ㉡ 의 결과로 옳은 것은?",
    "options": [
      "㉠ 6, ㉡ 3",
      "㉠ 16, ㉡ 9",
      "㉠ 11, ㉡ 5",
      "㉠ 11, ㉡ 7"
    ],
    "correctIndex": 2,
    "explanation": "같은 테이블을 두 번 읽어 5 × 5 = 25 쌍을 만든 뒤 조건으로 거른다. NULL 이 들어간 쌍은 비교가 UNKNOWN 이라 모두 빠지므로, 1, 2, 2, 3 네 행끼리 16 쌍만 보면 된다. ㉠ 은 A 가 1 이면 B 네 행 모두(4쌍), A 가 2 인 두 행은 각각 B 의 2, 2, 3(3쌍씩 6쌍), A 가 3 이면 B 의 3(1쌍)이라 11 이다. ㉡ 은 같은 값을 빼고 A 가 1 이면 B 의 2, 2, 3(3쌍), A 가 2 인 두 행은 각각 B 의 3(2쌍)이라 5 다. 정답은 ③번이다. ① 은 중복 값을 하나로 보고 1, 2, 3 세 값끼리만 센 값이다. ② 는 NULL 을 가장 작은 값처럼 보고 NULL 쌍까지 센 값이다. ④ 는 2 가 든 두 행을 서로 다른 행이라는 이유로 '작다' 에도 넣어 2쌍을 더 센 값이다.",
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
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*)\nFROM   TAB A, TAB B\nWHERE  A.COL1 <= B.COL1;\n-- ㉡\nSELECT COUNT(*)\nFROM   TAB A, TAB B\nWHERE  A.COL1 < B.COL1;"
      }
    ]
  },
  {
    "id": 9947,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 48,
    "title": "TAB1에 3건이 저장된 상태에서 다음 SQL을 순서대로 수행한 뒤 SELECT COUNT(*) FROM TAB1;의 결과는?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctIndex": 2,
    "explanation": "COMMIT이 수행되면 그 이전에 지정된 SAVEPOINT는 모두 사라진다. 따라서 ROLLBACK TO S1은 오류가 발생하고 아무 것도 취소되지 않아 마지막 INSERT까지 모두 반영된다. 3 + 1 + 1 + 1 = 6건이다. COMMIT 이 S1 을 없앴으므로 ① 4·② 5 처럼 일부만 취소되는 일은 일어나지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "INSERT INTO TAB1 VALUES (...);\n-- 1건 추가\nSAVEPOINT S1;\nINSERT INTO TAB1 VALUES (...);\n-- 1건 추가\nCOMMIT;\nINSERT INTO TAB1 VALUES (...);\n-- 1건 추가\nROLLBACK TO S1;"
      }
    ]
  },
  {
    "id": 9948,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 49,
    "title": "Oracle에서 다음과 같이 테이블을 생성하였다. 제시된 ALTER TABLE 문을 각각 독립적으로 실행할 때 문법 오류가 발생하는 것은? (다른 테이블에서 EMP.EMPNO를 참조하는 외래키는 없다.)",
    "options": [
      "ALTER TABLE EMP DROP PRIMARY KEY;",
      "ALTER TABLE EMP DROP FOREIGN KEY;",
      "ALTER TABLE EMP DROP COLUMN DEPTNO;",
      "ALTER TABLE EMP ADD HIREDATE DATE DEFAULT SYSDATE;"
    ],
    "correctIndex": 1,
    "explanation": "Oracle에는 DROP FOREIGN KEY라는 독립 구문이 없다(MySQL 문법). 외래키는 제약조건 이름을 지정해 ALTER TABLE EMP DROP CONSTRAINT EMP_FK로 제거해야 한다. ① DROP PRIMARY KEY는 Oracle에서 사용할 수 있고, ③ DEPTNO는 EMP가 부모를 참조하는 단일 외래키 컬럼이라 DROP COLUMN이 가능하며, ④ 기본값이 있는 DATE 컬럼 추가도 정상 문법이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE DEPT (\n  DEPTNO NUMBER PRIMARY KEY\n);\n\nCREATE TABLE EMP (\n  EMPNO  NUMBER\n         CONSTRAINT EMP_PK PRIMARY KEY,\n  DEPTNO NUMBER\n         CONSTRAINT EMP_FK\n         REFERENCES DEPT(DEPTNO)\n);"
      }
    ]
  },
  {
    "id": 9949,
    "examSetId": "round-62",
    "examLabel": "제62회 (2026년 8월)",
    "round": 62,
    "subject": "2과목",
    "number": 50,
    "title": "다음 권한 부여·회수를 차례로 실행한 뒤, 철수와 영희가 T 테이블에 쓸 수 있는 권한을 바르게 나타낸 것은?",
    "options": [
      "철수: SELECT·DELETE·UPDATE / 영희: SELECT",
      "철수: SELECT·INSERT·DELETE·UPDATE / 영희: SELECT",
      "철수: DELETE·UPDATE / 영희: SELECT",
      "철수: SELECT·DELETE·UPDATE / 영희: SELECT·DELETE"
    ],
    "correctIndex": 0,
    "explanation": "롤 안에 롤을 넣으면 권한이 이어진다. 철수는 MGR 을 받았고 MGR 안에 STAFF 가 들어 있으므로 MGR 의 DELETE·UPDATE 와 STAFF 의 SELECT 를 모두 쓸 수 있다. 영희는 STAFF 만 받아 SELECT 만 쓸 수 있다. 마지막 REVOKE 로 STAFF 의 INSERT 가 회수되었으므로, STAFF 를 통해 INSERT 를 받던 철수와 영희 모두 INSERT 를 쓸 수 없다. 롤에서 한 번만 회수하면 그 롤을 받은 모든 사용자에게 바로 반영된다. 정답은 ①번이다. ② 는 롤에서 회수해도 이미 받은 사용자에게는 남는다고 착각한 결과다. ③ 은 MGR 안에 넣은 STAFF 의 권한이 철수에게 이어지지 않는다고 보았다. ④ 는 영희도 MGR 권한을 받은 것처럼 보았다. PostgreSQL 16 에서 같은 롤 구성을 만들어 확인하면 철수는 SELECT·DELETE 참, INSERT 거짓, 영희는 SELECT 만 참이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "GRANT SELECT, INSERT ON T TO STAFF;\nGRANT DELETE, UPDATE ON T TO MGR;\nGRANT STAFF TO MGR;\nGRANT MGR TO 철수;\nGRANT STAFF TO 영희;\nREVOKE INSERT ON T FROM STAFF;"
      }
    ]
  }
];
