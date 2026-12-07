// Auto-generated from PDF + blog + scripts/authored/round-45.json
// 제45회 — 2022년 5월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_45: QuizQuestion[] = [
  {
    "id": 10750,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 1,
    "title": "성능 데이터 모델링을 아래 ㉠~㉥ 단계로 진행할 때 올바른 순서는?",
    "options": [
      "㉡ → ㉠ → ㉢ → ㉣ → ㉤ → ㉥",
      "㉢ → ㉣ → ㉡ → ㉠ → ㉤ → ㉥",
      "㉡ → ㉢ → ㉣ → ㉤ → ㉠ → ㉥",
      "㉡ → ㉢ → ㉣ → ㉠ → ㉤ → ㉥"
    ],
    "correctIndex": 3,
    "explanation": "성능 모델링은 먼저 정규화를 정확히 해 두고(㉡), 테이블별 데이터 양을 산정하고(㉢), 어떤 업무가 많이 실행되는지 파악한 뒤(㉣), 그 근거로 필요한 곳만 반정규화한다(㉠). 그다음 이력 모델·PK·FK·슈퍼·서브타입을 조정하고(㉤), 마지막으로 성능 관점에서 모델을 검증한다(㉥). 정답은 ④번이다. ① 은 용량과 트랜잭션을 보기도 전에 반정규화부터 한 것으로, 근거 없는 중복만 늘린다. ② 는 정규화보다 용량 산정을 앞에 둔 것, ③ 은 반정규화를 조정 단계 뒤로 미룬 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 반정규화를 한다.\n㉡ 정규화를 한다.\n㉢ 데이터 용량을 산정한다.\n㉣ 트랜잭션 유형(조회·입력이 많은 업무)을 파악한다.\n㉤ 이력 모델, PK·FK, 슈퍼·서브타입을 조정한다.\n㉥ 성능 관점에서 데이터 모델을 검증한다."
      }
    ]
  },
  {
    "id": 10751,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 2,
    "title": "아래 설명을 참고할 때, 속성에 대한 설명으로 가장 적절하지 않은 것은?",
    "options": [
      "예금분류는 코드 엔터티를 별도로 구분하고, 값에는 코드값만 포함한다.",
      "원금, 예치기간은 기본(Basic) 속성이다.",
      "이자와 이자율은 파생(Derived) 속성이다.",
      "예금분류는 설계(Designed) 속성이다."
    ],
    "correctIndex": 2,
    "explanation": "이자는 원금에 이자율과 예치기간을 적용해 계산한 값이라 파생 속성이 맞다. 그러나 이자율은 은행이 정해 입력하는 값이라 계산으로 얻는 속성이 아니고 기본 속성이다. 이자와 이자율을 모두 파생 속성이라고 한 ③ 이 적절하지 않다. ① 예금분류는 코드 엔터티로 분리하고 코드값(01·02)만 두는 것이 맞고, ② 원금·예치기간은 업무에서 바로 정해지는 기본 속성이며, ④ 예금분류 코드는 업무에 원래 없던 값을 설계하면서 부여한 설계 속성이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "OO은행은 예금분류(일반예금·특별예금 등)의 원금, 예치기간, 이자율을 관리하고자 한다. 또한 원금에 대한 이자율을 적용하여 계산된 이자를 별도 속성으로 관리하며, 일반예금·특별예금 등에 대해서는 코드를 부여(예: 01-일반예금, 02-특별예금)한다."
      }
    ]
  },
  {
    "id": 10752,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 3,
    "title": "아래 [고객] 엔터티를 참고할 때, 인스턴스에 대한 설명으로 가장 적절하지 않은 것은?",
    "options": [
      "인스턴스는 엔터티의 실질적인 값에 해당한다.",
      "하나의 엔터티는 여러 개의 인스턴스를 포함할 수 있다.",
      "인스턴스는 속성이 없어도 존재할 수 있다.",
      "인스턴스는 각 속성에 대응하는 값의 집합으로 구성된다."
    ],
    "correctIndex": 2,
    "explanation": "인스턴스는 엔터티에 속한 데이터 한 건이고, 엔터티가 정의한 속성마다 값을 하나씩 가진 묶음이다. 고객 인스턴스 하나는 고객번호·고객이름·고객아이디 값의 조합으로 이루어지므로 속성 없이는 인스턴스가 존재할 수 없다. 정답은 ③번이다. ① 인스턴스는 엔터티의 실제 값(한 건의 데이터)이고, ② 고객 엔터티 하나에 여러 고객 인스턴스가 들어가며, ④ 인스턴스가 속성값의 집합이라는 설명은 옳다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객 엔터티",
        "mermaid": "erDiagram\n    고객 {\n        string 고객번호 PK\n        string 고객이름\n        string 고객아이디\n    }",
        "instanceTable": {
          "of": "고객",
          "headers": [
            "고객번호",
            "고객이름",
            "고객아이디"
          ],
          "rows": [
            [
              "10001",
              "정고객",
              "AAA1"
            ],
            [
              "10002",
              "김고객",
              "BBB2"
            ],
            [
              "10003",
              "박고객",
              "CCC3"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": 10753,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 4,
    "title": "아래 ERD에 대한 설명으로 가장 적절하지 않은 것은? (IE 표기법)",
    "options": [
      "관리자가 없는 사원이 있을 수 있다.",
      "한 사원이 여러 사원을 관리할 수 있다.",
      "모든 사원은 반드시 하나의 부서에 소속된다.",
      "부서장이 지정되지 않은 부서는 존재할 수 없다."
    ],
    "correctIndex": 3,
    "explanation": "관계선 끝의 기호는 그 끝에 붙은 엔터티가 상대 한 건당 몇 개인지를 나타낸다. 세로선(|)은 반드시, 동그라미(o)는 없어도 됨, 까마귀발은 여러 개라는 뜻이다. '부서장' 관계에서 사원 쪽 끝이 |o 라 부서 하나에 부서장이 0명 또는 1명이므로, 부서장이 비어 있는 부서도 있을 수 있다. 그래서 ④ 가 틀렸다. ① 사원이 사원을 참조하는 '관리' 관계(순환 관계)에서 관리자 쪽 끝이 |o 라 대표처럼 관리자가 없는 사원이 있을 수 있다. ② 반대쪽 끝이 o{ 라 한 사원이 여러 사원을 관리할 수 있다. ③ '소속' 관계의 부서 쪽 끝이 || 라 사원은 반드시 부서 하나에 속한다. 같은 두 엔터티 사이에도 의미가 다르면 소속·부서장처럼 관계를 여러 개 그릴 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    사원 |o..o| 부서 : \"부서장\"\n    사원 |o--o{ 사원 : \"관리\"\n    부서 {\n        string 부서번호 PK\n        string 부서명\n        string 부서장사번 FK\n    }\n    사원 {\n        string 사번 PK\n        string 이름\n        string 부서번호 FK\n        string 관리자사번 FK\n    }"
      }
    ]
  },
  {
    "id": 10754,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 5,
    "title": "아래 ERD 와 업무 상황 ㉠~㉣ 중, 배송을 주문과 비식별자 관계(주문번호를 일반 속성으로 받음)로 둔 근거로 알맞은 것만 모두 고른 것은?",
    "options": [
      "㉠",
      "㉠, ㉡",
      "㉡, ㉢",
      "㉠, ㉡, ㉣"
    ],
    "correctIndex": 3,
    "explanation": "부모의 주식별자를 자식의 주식별자에 넣는 것이 식별자 관계, 일반 속성으로만 받는 것이 비식별자 관계다. ㉠ 처럼 부모(주문) 없이 자식(배송)이 생길 수 있으면 주문번호가 비어 있을 수 있으므로 주식별자에 넣을 수 없다. ㉡ 처럼 부모와 자식의 생명주기가 다르면 자식을 부모에 묶지 않는 편이 맞다. ㉣ 처럼 자식이 자기 식별자로 충분히 구분된다면 부모 키를 주식별자에 넣어 키를 길게 만들 이유가 없다. ㉢ 은 생명주기가 같아 오히려 식별자 관계의 근거다. 정답은 ④번이다. ① 과 ② 는 자식 자체 식별자로 충분한 경우(㉣)를 빠뜨린 것이고, ③ 은 생명주기가 같은 ㉢ 을 비식별자 근거로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "주문·배송 ERD",
        "mermaid": "erDiagram\n    주문 |o..o{ 배송 : \"발생\"\n    주문 {\n        string 주문번호 PK\n    }\n    배송 {\n        string 배송번호 PK\n        string 주문번호 FK\n    }"
      },
      {
        "type": "text",
        "content": "㉠ 창고 간 이동처럼 주문 없이 생기는 배송도 등록한다.\n㉡ 주문이 취소·삭제되어도 배송 이력은 5년간 따로 보관한다.\n㉢ 배송은 언제나 주문과 함께 생기고 주문과 함께 지워진다.\n㉣ 배송은 자체 배송번호만으로 조회·추적한다."
      }
    ]
  },
  {
    "id": 10755,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 6,
    "title": "DBMS 를 Oracle 에서 PostgreSQL 로 바꾸는 차세대 프로젝트에서, 기존 시스템 산출물 중 새 시스템에 가장 그대로 가져다 쓰기 좋은 것은?",
    "options": [
      "개념 모델: 주제영역과 핵심 엔터티만 그린 그림",
      "논리 모델: 속성·식별자·관계를 정하고 정규화까지 마친 모델",
      "물리 모델: Oracle 데이터 타입·파티션·인덱스까지 정한 모델",
      "운영 DB 의 테이블 생성 스크립트"
    ],
    "correctIndex": 1,
    "explanation": "논리 모델은 업무의 키·속성·관계를 정확히 표현하면서도 특정 DBMS 에 묶이지 않아 재사용성이 가장 높다. DBMS 가 바뀌어도 논리 모델은 그대로 두고 물리 설계만 다시 하면 된다. 정답은 ②번이다. ① 개념 모델은 추상화 수준이 높아 속성과 식별자가 없으니 다시 자세히 설계해야 한다. ③·④ 는 Oracle 에 맞춘 타입·저장 구조가 들어 있어 다른 DBMS 에 그대로 쓰기 어렵다.",
    "_source": "authored"
  },
  {
    "id": 10756,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 7,
    "title": "아래 ERD 의 속성 중 파생(Derived) 속성으로만 짝지어진 것은?",
    "options": [
      "주문일자, 수량, 단가",
      "주문번호, 고객등급코드, 금액",
      "총주문금액, 단가, 주문일자",
      "총주문금액, 금액, 최초주문일자"
    ],
    "correctIndex": 3,
    "explanation": "파생 속성은 다른 속성에서 계산하거나 집계해 얻을 수 있는 속성이다. 금액은 수량 × 단가, 총주문금액은 그 주문에 딸린 주문상세 금액의 합, 최초주문일자는 그 고객의 주문일자 중 가장 이른 값이라 셋 다 파생 속성이다(④). 주문일자·수량·단가는 업무에서 그대로 입력되는 기본 속성이고(단가는 주문 시점에 정해 넣는 값이다), 주문번호처럼 시스템이 부여한 일련번호와 고객등급코드 같은 코드값은 설계하면서 만든 설계 속성이다. ① 은 기본 속성만, ② 는 설계 속성 둘에 파생 속성 하나, ③ 은 파생 속성 하나에 기본 속성 둘을 섞었다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상세",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"한다\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    고객 {\n        string 고객번호 PK \"시스템이 부여한 일련번호\"\n        string 고객명\n        string 고객등급코드 \"G1~G4 코드\"\n        date 최초주문일자 \"그 고객 주문일자 중 가장 이른 날\"\n    }\n    주문 {\n        string 주문번호 PK \"시스템이 부여한 일련번호\"\n        string 고객번호 FK\n        date 주문일자\n        int 총주문금액 \"주문상세 금액의 합\"\n    }\n    주문상세 {\n        string 주문번호 PK,FK\n        int 상세순번 PK\n        int 수량\n        int 단가 \"주문 시점 판매가(입력값)\"\n        int 금액 \"수량 x 단가\"\n    }"
      }
    ]
  },
  {
    "id": 10757,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 8,
    "title": "아래 ERD(IE 표기법)를 읽은 결과로 옳은 것은? ('부서:사원 관계차수, 사원:사물함 관계차수, 사물함이 없는 사원, 배정된 사원이 없는 사물함' 순서)",
    "options": [
      "1:M, 1:M, 있을 수 있음, 있을 수 있음",
      "1:M, 1:1, 있을 수 있음, 있을 수 없음",
      "1:M, 1:1, 있을 수 없음, 있을 수 있음",
      "M:N, 1:1, 있을 수 있음, 있을 수 없음"
    ],
    "correctIndex": 1,
    "explanation": "IE 표기법에서 관계선 끝의 까마귀발은 '여럿', 세로줄은 '하나' 를 뜻하고(관계차수), 동그라미는 참여하지 않아도 된다는 뜻이다(관계선택사양). 부서 쪽은 세로줄 하나, 사원 쪽은 까마귀발이라 부서:사원 은 1:M 이다. 사원:사물함 은 양쪽 끝이 모두 '하나' 라 1:1 이다. 사물함 쪽 끝에 동그라미가 있어 사물함을 받지 않은 사원이 있을 수 있고, 사원 쪽 끝은 세로줄 둘(반드시 하나)이라 사물함은 꼭 한 사원에게 배정되어야 한다. 정답은 ②번이다. ① 은 사원:사물함 을 1:M 으로 보고 사원 쪽 필수 표시를 놓친 것, ③ 은 동그라미가 붙은 쪽을 반대로 읽은 것, ④ 는 부서:사원 을 M:N 으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원·사물함 ERD",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    사원 ||..o| 사물함 : \"배정\"\n    부서 {\n        string 부서코드 PK\n        string 부서명\n    }\n    사원 {\n        string 사번 PK\n        string 부서코드 FK\n    }\n    사물함 {\n        string 사물함번호 PK\n        string 사번 FK\n    }"
      }
    ]
  },
  {
    "id": 10758,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 9,
    "title": "속성은 업무에서 관리하는, 의미상 더 이상 나누지 않는 최소 단위다. 아래 업무 조건에서 고객 엔터티의 주소를 설계한 방법으로 가장 적절한 것은?",
    "options": [
      "주소 하나의 속성으로 두고 집계할 때 문자열을 잘라 쓴다.",
      "시, 구, 상세주소 세 속성으로 나눈다.",
      "주소를 별도 엔터티로 분리하고 고객과 1:M 관계를 맺는다.",
      "시·구는 주소에서 계산되므로 파생 속성으로 추가한다."
    ],
    "correctIndex": 1,
    "explanation": "무엇이 '더 이상 나누지 않는 단위' 인지는 업무가 정한다. 이 업무는 시·구를 따로 집계하고 구 단위로 배송을 묶으므로 시와 구가 각각 의미 있는 값이다. 그래서 시, 구, 상세주소로 나누는 것이 맞다. 정답은 ②번이다. ① 처럼 한 칸에 두면 '강남구' 와 '강남 구' 처럼 쓰는 방식이 달라질 때 집계가 틀어지고, 시·구 값의 범위(도메인)도 정할 수 없다. ③ 은 고객마다 주소가 하나라는 조건과 맞지 않는다. ④ 는 원래 값을 쪼개 담아야 할 것을 계산 값처럼 겹쳐 두어, 주소와 시·구가 서로 다른 값이 될 위험만 생긴다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "고객",
        "headers": [
          "고객번호",
          "주소"
        ],
        "rows": [
          [
            "C1",
            "서울시 강남구 테헤란로 1"
          ],
          [
            "C2",
            "부산시 해운대구 우동 3"
          ]
        ]
      },
      {
        "type": "text",
        "content": "업무 조건: 매달 시·구별 고객 수를 집계하고, 같은 구 고객에게 묶음 배송을 한다. 주소는 고객마다 하나다."
      }
    ]
  },
  {
    "id": 10759,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "1과목",
    "number": 10,
    "title": "아래 수강 테이블(기본키: 학번 + 과목코드)과 함수 종속을 보고, 부분 함수 종속만 없애 제2정규형으로 만든 결과로 옳은 것은?",
    "options": [
      "수강(학번, 과목코드, 성적, 이름) / 과목(과목코드, 과목명, 교수번호, 교수명)",
      "수강(학번, 과목코드, 성적) / 학생(학번, 이름) / 과목(과목코드, 과목명, 교수번호) / 교수(교수번호, 교수명)",
      "수강(학번, 과목코드, 성적) / 학생(학번, 이름) / 과목(과목코드, 과목명, 교수번호, 교수명)",
      "수강(학번, 과목코드, 성적, 교수번호) / 학생(학번, 이름) / 과목(과목코드, 과목명) / 교수(교수번호, 교수명)"
    ],
    "correctIndex": 2,
    "explanation": "제2정규형은 기본키의 일부에만 종속된 속성(부분 함수 종속)을 떼어 내는 단계다. 이름은 학번에만, 과목명·교수번호는 과목코드에만 종속되므로 각각 학생(학번, 이름), 과목(과목코드, 과목명, 교수번호)으로 나간다. 교수명은 과목코드 → 교수번호 → 교수명 으로 과목코드에 딸려 있으니 과목 쪽으로 함께 간다. 키 전체에 종속된 성적만 수강에 남는다. 정답은 ③번이다. ① 은 학번 → 이름 의 부분 종속이 남아 있다. ② 는 이행 종속(교수번호 → 교수명)까지 없앤 제3정규형이라 '부분 종속만 없앤 결과' 가 아니다. ④ 는 교수번호를 과목이 아닌 수강에 두어, 교수번호가 과목코드에만 종속되는 부분 종속이 그대로 남는다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "수강(학번, 과목코드, 성적, 이름, 과목명, 교수번호, 교수명)"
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
            "학번 + 과목코드",
            "성적"
          ],
          [
            "학번",
            "이름"
          ],
          [
            "과목코드",
            "과목명, 교수번호"
          ],
          [
            "교수번호",
            "교수명"
          ]
        ]
      }
    ]
  },
  {
    "id": 10760,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 11,
    "title": "빈 테이블 T 에 아래 INSERT 세 개를 실행한 뒤 SELECT SUM(B), COUNT(C) FROM T 의 결과로 옳은 것은?",
    "options": [
      "15, 2",
      "10, 2",
      "10, 3",
      "5, 2"
    ],
    "correctIndex": 1,
    "explanation": "INSERT 에서 칼럼 목록에 빠진 칼럼은 DEFAULT 가 있으면 그 값, 없으면 NULL 이 들어간다. 첫 행은 (1, 5, NULL), 셋째 행은 SELECT 결과를 넣는 INSERT … SELECT 로 (3, 5, 4) 가 된다. 둘째 행처럼 NULL 을 직접 넣으면 DEFAULT 가 있어도 NULL 이 들어가 (2, NULL, 3) 이다. 그래서 SUM(B) = 5 + 5 = 10, 값이 있는 C 는 3 과 4 라 COUNT(C) = 2 다. 정답은 ②번이다. ① 은 NULL 을 직접 넣어도 DEFAULT 가 들어간다고 본 것, ③ 은 COUNT 가 NULL 도 센다고 본 것, ④ 는 INSERT … SELECT 행에 DEFAULT 가 들어가지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T (\n  A NUMBER,\n  B NUMBER DEFAULT 5,\n  C NUMBER\n);\nINSERT INTO T (A) VALUES (1);\nINSERT INTO T VALUES (2, NULL, 3);\nINSERT INTO T (A, C)\n  SELECT 3, 4 FROM DUAL;"
      }
    ]
  },
  {
    "id": 10761,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 12,
    "title": "아래 네 식 중 결과가 나머지와 다른 것은? (Oracle 기준)",
    "options": [
      "CEIL(-22.5)",
      "FLOOR(-22.5)",
      "ROUND(-22.5)",
      "TRUNC(-23.9)"
    ],
    "correctIndex": 0,
    "explanation": "음수에서는 방향을 헷갈리기 쉽다. CEIL 은 그 수보다 크거나 같은 가장 작은 정수라 -22.5 보다 큰 쪽인 -22 다. FLOOR 는 작거나 같은 가장 큰 정수라 -23, ROUND 는 0.5 를 0 에서 먼 쪽으로 보내 -23, TRUNC 는 소수점 아래를 버려 0 쪽으로 가므로 -23.9 → -23 이다. ②·③·④ 가 모두 -23 이고 ① 만 -22 다. 정답은 ①번이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ①\nSELECT CEIL(-22.5) FROM DUAL;\n-- ②\nSELECT FLOOR(-22.5) FROM DUAL;\n-- ③\nSELECT ROUND(-22.5) FROM DUAL;\n-- ④\nSELECT TRUNC(-23.9) FROM DUAL;"
      }
    ]
  },
  {
    "id": 10762,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 13,
    "title": "선수ID 1 인 손흥민이 속한 팀의 모든 선수 포지션을 'FW' 로 바꾸려 한다. 이름이 같은 선수가 있을 때 의도대로 동작하는 SQL 은?",
    "options": [
      "UPDATE 선수 SET 포지션 = 'FW' WHERE 이름 = '손흥민';",
      "UPDATE 선수 SET 포지션 = 'FW' WHERE 팀ID = (SELECT 팀ID FROM 선수 WHERE 이름 = '손흥민');",
      "UPDATE 선수 SET 포지션 = 'FW' WHERE 팀ID IN (SELECT 팀ID FROM 선수 WHERE 이름 = '손흥민');",
      "UPDATE 선수 SET 포지션 = 'FW' WHERE 팀ID = (SELECT 팀ID FROM 선수 WHERE 선수ID = 1);"
    ],
    "correctIndex": 3,
    "explanation": "바꿀 대상은 선수ID 1 이 속한 T1 팀의 선수(1, 2)다. ④ 는 서브쿼리가 선수ID 로 한 행만 찾아 T1 을 돌려주므로 선수 1, 2 만 바뀐다. 정답은 ④번이다. ① 은 이름이 같은 두 손흥민(1, 4)만 바꾼다. ② 는 서브쿼리가 T1, T3 두 행을 돌려줘 = 비교에서 오류가 난다(단일 행 서브쿼리 자리에 여러 행). ③ 은 오류는 없지만 T1, T3 두 팀을 모두 바꿔 선수 1, 2, 4 가 바뀐다. 이름처럼 중복될 수 있는 값 대신 식별자로 찾아야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "선수",
        "headers": [
          "선수ID",
          "이름",
          "팀ID",
          "포지션"
        ],
        "rows": [
          [
            "1",
            "손흥민",
            "T1",
            "MF"
          ],
          [
            "2",
            "황희찬",
            "T1",
            "DF"
          ],
          [
            "3",
            "김민재",
            "T2",
            "DF"
          ],
          [
            "4",
            "손흥민",
            "T3",
            "GK"
          ]
        ]
      }
    ]
  },
  {
    "id": 10763,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 14,
    "title": "SNS_LOG(SNS, 사용자, 추천점수) 테이블에 대한 SQL ㉠~㉣ 중 오류가 발생하는 것만 모두 고른 것은?",
    "options": [
      "㉡",
      "㉡, ㉣",
      "㉠",
      "㉠, ㉢"
    ],
    "correctIndex": 2,
    "explanation": "GROUP BY 를 쓰면 SELECT 에는 GROUP BY 에 쓴 칼럼이나 집계 함수만 올 수 있다. ㉠ 은 그룹으로 묶지 않은 사용자를 그대로 보여 주려 해 한 그룹에 값이 여럿이라 오류다. 반대로 GROUP BY 에 쓴 칼럼을 SELECT 에 모두 보여 줄 필요는 없어 ㉡(사용자로도 나눠 행이 더 많아질 뿐)과 ㉢ 은 된다. ㉣ 처럼 사용자를 MAX 같은 집계 함수로 감싸면 그룹마다 값이 하나라 된다. 정답은 ③번이다. ① 과 ② 는 GROUP BY 칼럼을 모두 SELECT 해야 한다고 본 것이고, ② 는 문자 칼럼에는 MAX 를 쓸 수 없다고도 본 것이다. ④ 는 GROUP BY 칼럼을 빼면 오류라고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT SNS, 사용자, SUM(추천점수)\nFROM   SNS_LOG\nGROUP  BY SNS;\n-- ㉡\nSELECT SNS, SUM(추천점수)\nFROM   SNS_LOG\nGROUP  BY SNS, 사용자;\n-- ㉢\nSELECT SUM(추천점수)\nFROM   SNS_LOG\nGROUP  BY SNS;\n-- ㉣\nSELECT SNS, MAX(사용자), SUM(추천점수)\nFROM   SNS_LOG\nGROUP  BY SNS;"
      }
    ]
  },
  {
    "id": 10764,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 15,
    "title": "아래 업무 규칙 ㉠~㉢ 을 지키는 방법으로 가장 알맞게 짝지은 것은?",
    "options": [
      "트리거, CHECK 제약, 애플리케이션 로직",
      "CHECK 제약, 애플리케이션 로직, 트리거",
      "CHECK 제약, 트리거, 애플리케이션 로직",
      "Lock, 트리거, CHECK 제약"
    ],
    "correctIndex": 2,
    "explanation": "데이터 무결성은 제약조건(Constraint), 트리거, 애플리케이션 로직으로 지킨다. 한 칼럼 값의 범위처럼 단순한 규칙(㉠)은 CHECK 제약이 가장 확실하다. 한 테이블에 변경이 생기면 다른 테이블도 자동으로 바꿔야 하는 규칙(㉡)은 트리거로 처리한다. 등급별 한도 계산과 화면 안내까지 필요한 복잡한 규칙(㉢)은 애플리케이션 로직이 알맞다. 정답은 ③번이다. ④ 의 Lock 은 여러 트랜잭션이 동시에 같은 데이터를 고치지 못하게 하는 동시성 제어 수단이라, 값이 규칙에 맞는지 정하는 무결성 방법이 아니다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 주문수량은 1 이상이어야 한다.\n㉡ 주문이 들어오면 상품 재고를 자동으로 줄인다.\n㉢ 회원 등급마다 하루 주문 한도를 다르게 두고, 넘으면 화면에 안내 문구를 띄운다."
      }
    ]
  },
  {
    "id": 10765,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 16,
    "title": "아래 두 테이블에 대한 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은? (Oracle 기준)",
    "options": [
      "3, 5, 8",
      "3, 6, 8",
      "2, 5, 8",
      "2, 4, 8"
    ],
    "correctIndex": 2,
    "explanation": "MINUS 와 UNION 은 결과에서 중복을 없앤다. 이때 집합 연산자는 WHERE 의 = 비교와 달리 NULL 끼리를 같은 값으로 본다. ㉠ 은 A 의 1, 2, 3, NULL 중 B 에도 있는 2 와 NULL 을 빼서 1, 3 의 2행이다. ㉡ 은 두 테이블 값을 합친 뒤 중복을 없애 1, 2, 3, NULL, 4 의 5행이다. ㉢ 의 UNION ALL 은 중복을 그대로 두어 5 + 3 = 8행이다. 정답은 ③번이다. ① 은 MINUS 에서 NULL 이 빠지지 않는다고 본 것, ② 는 NULL 끼리 다르다고 보아 UNION 에 NULL 을 두 번 센 것, ④ 는 UNION 이 NULL 을 버린다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "C",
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
            "1",
            "b"
          ],
          [
            "3",
            "2",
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
          "C",
          "W"
        ],
        "rows": [
          [
            "1",
            "2",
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
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT C FROM A\nMINUS\nSELECT C FROM B;\n-- ㉡\nSELECT C FROM A\nUNION\nSELECT C FROM B;\n-- ㉢\nSELECT C FROM A\nUNION ALL\nSELECT C FROM B;"
      }
    ]
  },
  {
    "id": 10766,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 17,
    "title": "아래처럼 CTAS 로 T2 를 만들었다. T2 에 그대로 옮겨 오는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉠, ㉡",
      "㉠, ㉡, ㉣",
      "㉠, ㉡, ㉢, ㉣",
      "㉠, ㉡, ㉣, ㉤"
    ],
    "correctIndex": 1,
    "explanation": "CTAS(CREATE TABLE … AS SELECT)는 SELECT 결과로 새 테이블을 만들므로 데이터와 칼럼 이름·타입은 그대로 옮겨진다. 제약조건은 NOT NULL 만 따라오고, PRIMARY KEY·UNIQUE·FOREIGN KEY·CHECK 같은 다른 제약과 DEFAULT 값은 옮겨지지 않는다. 그래서 ㉠, ㉡, ㉣ 이다. 정답은 ②번이다. 필요한 제약은 CTAS 뒤에 ALTER TABLE 로 다시 추가해야 한다. 구조만 복사하려면 WHERE 1 = 2 처럼 거짓 조건을 붙인다. ① 은 NOT NULL 도 빠진다고 본 것, ③ 은 기본키까지 옮겨진다고 본 것, ④ 는 DEFAULT 도 옮겨진다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T (\n  ID   NUMBER PRIMARY KEY,\n  NAME VARCHAR2(10) NOT NULL,\n  AMT  NUMBER DEFAULT 0\n);\n\nCREATE TABLE T2 AS\n  SELECT * FROM T;"
      },
      {
        "type": "text",
        "content": "㉠ T 의 데이터\n㉡ 칼럼 이름과 데이터 타입\n㉢ ID 의 PRIMARY KEY\n㉣ NAME 의 NOT NULL\n㉤ AMT 의 DEFAULT 0"
      }
    ]
  },
  {
    "id": 10767,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 18,
    "title": "아래 사원 테이블에 대한 SQL 결과에서 C 행의 F, L1, L2 값으로 옳은 것은?",
    "options": [
      "F B, L1 C, L2 A",
      "F B, L1 A, L2 A",
      "F A, L1 C, L2 A",
      "F B, L1 C, L2 C"
    ],
    "correctIndex": 0,
    "explanation": "C 는 영업 부서라 영업 안에서 급여 내림차순으로 B(500), C(400), A(300) 순서다. F 의 FIRST_VALUE 는 파티션의 첫 행인 B 다. 윈도우 절 없이 ORDER BY 만 쓰면 범위가 '파티션 처음부터 현재 행까지' 라, L1 의 LAST_VALUE 는 C 행에서 범위의 마지막인 C 자신이다. L2 는 범위를 파티션 끝까지로 넓혀서 마지막 행인 A 가 된다. 정답은 ①번이다. ② 는 ORDER BY 만 있어도 파티션 전체를 본다고 착각한 것, ③ 은 FIRST_VALUE 를 급여가 가장 낮은 값으로 본 것, ④ 는 L2 의 범위 확장을 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "부서",
          "이름",
          "급여"
        ],
        "rows": [
          [
            "영업",
            "A",
            "300"
          ],
          [
            "영업",
            "B",
            "500"
          ],
          [
            "영업",
            "C",
            "400"
          ],
          [
            "개발",
            "D",
            "200"
          ],
          [
            "개발",
            "E",
            "600"
          ],
          [
            "인사",
            "F",
            "350"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름,\n  FIRST_VALUE(이름) OVER (\n    PARTITION BY 부서\n    ORDER BY 급여 DESC\n  ) AS F,\n  LAST_VALUE(이름) OVER (\n    PARTITION BY 부서\n    ORDER BY 급여 DESC\n  ) AS L1,\n  LAST_VALUE(이름) OVER (\n    PARTITION BY 부서\n    ORDER BY 급여 DESC\n    ROWS BETWEEN UNBOUNDED PRECEDING\n             AND UNBOUNDED FOLLOWING\n  ) AS L2\nFROM 사원;"
      }
    ]
  },
  {
    "id": 10768,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 19,
    "title": "아래 EMP 테이블에 대한 SQL 의 결과(이름)로 옳은 것은?",
    "options": [
      "바",
      "나",
      "마",
      "오류가 발생한다"
    ],
    "correctIndex": 2,
    "explanation": "서브쿼리는 직급별 인원을 세어 2명 이상인 직급만 돌려준다. 사원은 3명, 대리는 2명, 과장은 1명이라 사원·대리가 남는다. 바깥 쿼리는 이 두 직급의 사람(가·나·다·라·마)을 나이 내림차순으로 정렬해 첫 행만 가져오므로 40세인 마가 나온다. 정답은 ③번이다. ① 은 HAVING 조건을 놓치고 전체에서 가장 나이 많은 사람을 고른 것, ② 는 '2명 이상' 을 '2명 초과' 로 읽어 사원만 남긴 것, ④ 는 서브쿼리와 FETCH 를 함께 쓸 수 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "이름",
          "직급",
          "나이"
        ],
        "rows": [
          [
            "가",
            "사원",
            "25"
          ],
          [
            "나",
            "사원",
            "31"
          ],
          [
            "다",
            "사원",
            "28"
          ],
          [
            "라",
            "대리",
            "35"
          ],
          [
            "마",
            "대리",
            "40"
          ],
          [
            "바",
            "과장",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름\nFROM   EMP\nWHERE  직급 IN (SELECT   직급\n               FROM     EMP\n               GROUP BY 직급\n               HAVING   COUNT(*) >= 2)\nORDER  BY 나이 DESC\nFETCH  FIRST 1 ROWS ONLY;"
      }
    ]
  },
  {
    "id": 10769,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 20,
    "title": "아래 [주문] 테이블(커밋된 상태)에 SQL 을 차례로 수행했을 때 마지막 SELECT 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "1100",
      "1800",
      "ROLLBACK TO SAVEPOINT SP2 에서 오류가 난다",
      "1400"
    ],
    "correctIndex": 3,
    "explanation": "같은 이름으로 SAVEPOINT 를 다시 만들면 앞의 SP1 은 지워지고 새 위치(DELETE 다음)가 SP1 이 된다. 그래서 첫 ROLLBACK TO SAVEPOINT SP1 은 INSERT 4 만 취소한다. SP2 는 새 SP1 보다 먼저 만들어졌으므로 그대로 남아 있고, ROLLBACK TO SAVEPOINT SP2 가 DELETE 를 취소해 3번 행(300)이 돌아온다. 금액을 두 배로 바꾼 UPDATE 는 SP2 앞이라 살아 있다. 이어서 5번 행을 넣고 COMMIT 하면 200 + 400 + 300 + 500 = 1400 이다. 정답은 ④번이다. ① 1100 은 SP2 로 되돌린 것을 빼먹고 3번 행이 지워진 채로 본 값이다. ② 1800 은 INSERT 4 까지 남는다고 본 값이다. ③ 은 SP1 을 처음 위치로 보고, 그 앞으로 되돌리면 SP2 가 지워진다고 생각한 경우다. 같은 이름을 다시 쓰면 앞의 것이 사라진다는 점이 핵심이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "번호",
          "금액"
        ],
        "rows": [
          [
            "1",
            "100"
          ],
          [
            "2",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "INSERT INTO 주문 VALUES (3, 300);\nSAVEPOINT SP1;\nUPDATE 주문 SET 금액 = 금액 * 2\n WHERE 번호 <= 2;\nSAVEPOINT SP2;\nDELETE FROM 주문 WHERE 번호 = 3;\nSAVEPOINT SP1;\nINSERT INTO 주문 VALUES (4, 400);\nROLLBACK TO SAVEPOINT SP1;\nROLLBACK TO SAVEPOINT SP2;\nINSERT INTO 주문 VALUES (5, 500);\nCOMMIT;\n\nSELECT SUM(금액) FROM 주문;"
      }
    ]
  },
  {
    "id": 10770,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 21,
    "title": "아래 판매 테이블에 SQL 을 실행했을 때 (서울, NULL) 소계 행, (NULL, P1) 소계 행, (NULL, NULL) 합계 행의 G 값을 차례로 나열한 것은?",
    "options": [
      "1, 2, 2",
      "2, 1, 3",
      "1, 2, 3",
      "0, 0, 1"
    ],
    "correctIndex": 2,
    "explanation": "GROUPING_ID(지역, 상품) 은 각 칼럼의 GROUPING 값(집계로 묶여 NULL 이 된 칼럼이면 1)을 이어 붙인 2진수를 10진수로 바꾼 값이다. 앞 칼럼이 높은 자리다. ㉠ 은 상품만 묶였으니 2진수 01 이라 1, ㉡ 은 지역만 묶였으니 10 이라 2, ㉢ 은 둘 다 묶였으니 11 이라 3 이다. 정답은 ③번이다. ① 은 합계 행도 한 칼럼만 묶인 것으로 본 것, ② 는 자리의 높낮이를 거꾸로 본 것, ④ 는 소계 행을 일반 행처럼 0 으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "판매",
        "headers": [
          "지역",
          "상품",
          "수량"
        ],
        "rows": [
          [
            "서울",
            "P1",
            "10"
          ],
          [
            "서울",
            "P2",
            "20"
          ],
          [
            "부산",
            "P1",
            "30"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 지역, 상품, SUM(수량),\n       GROUPING_ID(지역, 상품) AS G\nFROM   판매\nGROUP  BY CUBE(지역, 상품);"
      }
    ]
  },
  {
    "id": 10771,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 22,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "S, SE, NULL, SE",
      "SE, SE, E, SE",
      "SE, SE, NULL, SE",
      "SE, ATABASE, NULL, SE"
    ],
    "correctIndex": 2,
    "explanation": "'DATABASE' 는 D(1) A(2) T(3) A(4) B(5) A(6) S(7) E(8) 순서다. A 는 길이를 생략해 7번째부터 끝까지라 'SE' 다. B 의 시작 위치 -2 는 끝에서 두 번째 글자부터라는 뜻이라 역시 'SE' 다. C 처럼 길이가 음수면 Oracle 은 NULL 을 돌려준다. D 는 INSTR 로 찾은 'S' 의 위치 7 에서 2글자를 잘라 'SE' 다. 정답은 ③번이다. ① 은 길이를 생략하면 한 글자만 자른다고 본 것, ② 는 음수 길이를 2 로 바꿔 계산한 것, ④ 는 음수 위치를 앞에서 두 번째로 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT SUBSTR('DATABASE', 7) AS A,\n       SUBSTR('DATABASE', -2) AS B,\n       SUBSTR('DATABASE', 8, -2) AS C,\n       SUBSTR('DATABASE',\n         INSTR('DATABASE', 'S'), 2)\n         AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10772,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 23,
    "title": "아래 T1, T2 테이블에 대해 SQL 의 결과가 COL1 = 3 한 행만 나오게 하려 한다. 빈칸 (ㄱ) 에 들어갈 조건으로 옳은 것은?",
    "options": [
      "NOT EXISTS (SELECT 1 FROM T2 B WHERE B.COL1 = A.COL1)",
      "EXISTS (SELECT 1 FROM T2 B WHERE B.COL1 = A.COL1)",
      "COL1 IN (SELECT COL1 FROM T2)",
      "COL1 < (SELECT MAX(COL1) FROM T2)"
    ],
    "correctIndex": 0,
    "explanation": "T1 의 COL1 은 1, 2, 3 이고 T2 에는 1, 2 만 있으므로, 3 만 남기려면 T2 에 같은 값이 없는 T1 행을 골라야 한다. 상관 서브쿼리를 NOT EXISTS 로 감싼 ① 이 그렇게 동작해 결과가 3 한 행이다. ② EXISTS 와 ③ IN 은 반대로 T2 에도 있는 1, 2 를 돌려주고, ④ 는 T2 의 최댓값 2 보다 작은 1 만 돌려준다. ※ 복원 자료의 문제 문장('A 테이블과 B 테이블에 적용할 조건절')이 표의 테이블 이름과 달라 헷갈린다는 제보가 있어 문장을 정리했다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "COL1",
          "COL2"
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T2",
        "headers": [
          "COL1",
          "COL2"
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
        "code": "SELECT COL1\nFROM   T1 A\nWHERE  (  ㄱ  );"
      }
    ]
  },
  {
    "id": 10773,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 24,
    "title": "아래 ERD 와 데이터에 대한 SQL 의 결과(COUNT(*))와, 다섯 테이블을 빠짐없이 연결하는 데 필요한 최소 조인 조건 수로 옳은 것은?",
    "options": [
      "COUNT(*) 3, 최소 조인 조건 4개",
      "COUNT(*) 4, 최소 조인 조건 4개",
      "COUNT(*) 4, 최소 조인 조건 5개",
      "COUNT(*) 8, 최소 조인 조건 4개"
    ],
    "correctIndex": 1,
    "explanation": "테이블 N개를 빠짐없이 연결하려면 조인 조건이 최소 N - 1개 필요하므로 다섯 테이블은 4개다. 그런데 이 SQL 에는 상품과 카테고리를 잇는 D.카테고리ID = E.카테고리ID 가 빠져 있다. 앞의 세 조건으로 고객·주문·주문상세·상품은 주문상세 4행에 맞춰 4행이 되고, 카테고리는 조인 없이 카테고리명 = '문구' 인 K1 한 행만 남아 이 4행에 그대로 곱해진다. 그래서 가방(K2) 주문 행까지 '문구' 와 붙어 COUNT(*) 는 4 × 1 = 4 다. 정답은 ②번이다. ① 3 은 빠진 조인 조건이 있다고 보고 문구 상품(볼펜·노트) 주문 3행만 센 값, ③ 은 최소 조인 조건을 테이블 수만큼 5개로 본 것, ④ 8 은 카테고리명 조건을 놓치고 카테고리 2행이 모두 곱해진다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·주문·주문상세·상품·카테고리 ERD",
        "mermaid": "erDiagram\n    고객 ||..o{ 주문 : \"한다\"\n    주문 ||--|{ 주문상세 : \"포함\"\n    상품 ||--o{ 주문상세 : \"주문됨\"\n    카테고리 ||..o{ 상품 : \"분류\"\n    고객 {\n        string 고객ID PK\n        string 고객명\n    }\n    주문 {\n        string 주문ID PK\n        string 고객ID FK\n        date 주문일자\n    }\n    주문상세 {\n        string 주문ID PK,FK\n        string 상품ID PK,FK\n        int 수량\n    }\n    상품 {\n        string 상품ID PK\n        string 상품명\n        string 카테고리ID FK\n    }\n    카테고리 {\n        string 카테고리ID PK\n        string 카테고리명\n    }"
      },
      {
        "type": "table",
        "caption": "고객",
        "headers": [
          "고객ID",
          "고객명"
        ],
        "rows": [
          [
            "C1",
            "김하늘"
          ],
          [
            "C2",
            "이바다"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "주문",
        "headers": [
          "주문ID",
          "고객ID",
          "주문일자"
        ],
        "rows": [
          [
            "O1",
            "C1",
            "2025-03-02"
          ],
          [
            "O2",
            "C1",
            "2025-03-09"
          ],
          [
            "O3",
            "C2",
            "2025-03-09"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "주문상세",
        "headers": [
          "주문ID",
          "상품ID",
          "수량"
        ],
        "rows": [
          [
            "O1",
            "P1",
            "1"
          ],
          [
            "O1",
            "P2",
            "2"
          ],
          [
            "O2",
            "P2",
            "1"
          ],
          [
            "O3",
            "P3",
            "5"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "상품",
        "headers": [
          "상품ID",
          "상품명",
          "카테고리ID"
        ],
        "rows": [
          [
            "P1",
            "볼펜",
            "K1"
          ],
          [
            "P2",
            "노트",
            "K1"
          ],
          [
            "P3",
            "가방",
            "K2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "카테고리",
        "headers": [
          "카테고리ID",
          "카테고리명"
        ],
        "rows": [
          [
            "K1",
            "문구"
          ],
          [
            "K2",
            "잡화"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   고객 A, 주문 B, 주문상세 C,\n       상품 D, 카테고리 E\nWHERE  A.고객ID = B.고객ID\nAND    B.주문ID = C.주문ID\nAND    C.상품ID = D.상품ID\nAND    E.카테고리명 = '문구';"
      }
    ]
  },
  {
    "id": 10774,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 25,
    "title": "아래 T 테이블로 출력 결과를 얻으려 한다. SELECT A, B, SUM(V) FROM T 뒤에 올 GROUP BY 절로 적절하지 않은 것은? (정렬은 무시)",
    "options": [
      "GROUP BY ROLLUP(A, B)",
      "GROUP BY GROUPING SETS((A, B), A, ())",
      "GROUP BY CUBE(A, B) HAVING NOT (GROUPING(A) = 1 AND GROUPING(B) = 0)",
      "GROUP BY A, ROLLUP(B)"
    ],
    "correctIndex": 3,
    "explanation": "결과에는 (A, B) 합계, A 소계, 전체 합계가 있다. ① ROLLUP(A, B) 와 ② GROUPING SETS((A, B), A, ()) 는 이 세 묶음을 그대로 만든다. ③ CUBE(A, B) 는 (A, B), A, B, 전체 네 묶음을 만드는데, HAVING 으로 B 만의 소계(GROUPING(A) = 1, GROUPING(B) = 0)를 빼면 나머지 세 묶음이 남아 같다. ④ A, ROLLUP(B) 는 A 를 항상 묶은 채 (A, B) 와 A 만 만들어 전체 합계 35 행이 없다. 정답은 ④번이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "A",
          "B",
          "V"
        ],
        "rows": [
          [
            "X",
            "p",
            "10"
          ],
          [
            "X",
            "q",
            "20"
          ],
          [
            "Y",
            "p",
            "5"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "출력 결과",
        "headers": [
          "A",
          "B",
          "SUM(V)"
        ],
        "rows": [
          [
            "X",
            "p",
            "10"
          ],
          [
            "X",
            "q",
            "20"
          ],
          [
            "X",
            "NULL",
            "30"
          ],
          [
            "Y",
            "p",
            "5"
          ],
          [
            "Y",
            "NULL",
            "5"
          ],
          [
            "NULL",
            "NULL",
            "35"
          ]
        ]
      }
    ]
  },
  {
    "id": 10775,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 26,
    "title": "아래 A, B 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수를 차례로 나열한 것은?",
    "options": [
      "4, 4, 6, 4",
      "4, 3, 6, 3",
      "3, 3, 6, 3",
      "4, 3, 6, 4"
    ],
    "correctIndex": 3,
    "explanation": "㉠ FULL OUTER JOIN 은 KEY 1 이 B 없이 1행, KEY 2 는 A 의 두 행이 B 의 한 행과 각각 맞아 같은 내용의 2행, KEY 3 이 A 없이 1행으로 4행이다. ㉡ 은 LEFT(3행)와 RIGHT(3행)를 UNION 하는데, UNION 은 중복을 없애므로 KEY 2 의 같은 두 행이 한 행으로 합쳐져 3행이 된다. 원래 데이터에 있던 중복까지 사라지는 것이다. ㉢ UNION ALL 은 겹치는 KEY 2 행을 양쪽에서 모두 가져와 6행이다. ㉣ 은 RIGHT 쪽에서 A 에 짝이 없는 행(KEY 3)만 붙이므로 3 + 1 = 4 행으로 FULL OUTER JOIN 과 같다. 정답은 ④번이다. ① 은 UNION 이 원래 데이터의 중복은 남긴다고 본 값이다. ② 는 ㉣ 에서도 중복이 합쳐진다고 생각하면 나오는 값이다. ③ 은 FULL OUTER JOIN 도 같은 행을 하나로 합친다고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "KEY",
          "VAL"
        ],
        "rows": [
          [
            "1",
            "AA1"
          ],
          [
            "2",
            "AA2"
          ],
          [
            "2",
            "AA2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "KEY",
          "VAL"
        ],
        "rows": [
          [
            "2",
            "BB2"
          ],
          [
            "3",
            "BB3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM A FULL OUTER JOIN B\n    ON A.KEY = B.KEY;\n-- ㉡\nSELECT * FROM A LEFT JOIN B\n    ON A.KEY = B.KEY\nUNION\nSELECT * FROM A RIGHT JOIN B\n    ON A.KEY = B.KEY;\n-- ㉢\nSELECT * FROM A LEFT JOIN B\n    ON A.KEY = B.KEY\nUNION ALL\nSELECT * FROM A RIGHT JOIN B\n    ON A.KEY = B.KEY;\n-- ㉣\nSELECT * FROM A LEFT JOIN B\n    ON A.KEY = B.KEY\nUNION ALL\nSELECT * FROM A RIGHT JOIN B\n    ON A.KEY = B.KEY\nWHERE  A.KEY IS NULL;"
      }
    ]
  },
  {
    "id": 10776,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 27,
    "title": "아래 고객·주문 테이블에서 주문이 없는 고객까지 모든 고객에 대해 :시작 ~ :종료 기간의 주문 금액 합계를 구하는 SQL 로 가장 적절한 것은?",
    "options": [
      "SELECT C.고객ID, SUM(O.금액)\nFROM   고객 C, 주문 O\nWHERE  O.주문일 BETWEEN :시작\n                     AND :종료\nGROUP  BY C.고객ID;",
      "SELECT C.고객ID, SUM(O.금액)\nFROM   주문 O, 고객 C\nWHERE  C.고객ID = O.고객ID(+)\nGROUP  BY C.고객ID;",
      "SELECT C.고객ID,\n       (SELECT SUM(금액) FROM 주문\n        WHERE  고객ID = C.고객ID)\nFROM   고객 C;",
      "SELECT C.고객ID, SUM(O.금액)\nFROM   고객 C LEFT OUTER JOIN 주문 O\n       ON C.고객ID = O.고객ID\n      AND O.주문일 BETWEEN :시작\n                       AND :종료\nGROUP  BY C.고객ID;"
    ],
    "correctIndex": 3,
    "explanation": "고객 전체를 남기려면 고객을 기준으로 LEFT OUTER JOIN 하고, 기간 조건은 ON 절에 함께 둬야 한다(④). 그래야 기간 안에 주문이 없는 고객도 금액이 NULL 인 행으로 남는다. ① 은 고객-주문 조인 조건이 없어 카티션 곱이 되고, 기간 조건이 WHERE 에 있어 주문 없는 고객도 남지 않는다. ② 는 (+) 외부조인으로 고객은 모두 남지만 기간 조건이 없고, ③ 스칼라 서브쿼리도 기간 조건이 없어 전체 기간을 합산한다. 참고로 ④ 의 기간 조건을 WHERE 로 옮기면 조인 뒤에 필터가 적용되어 주문 없는 고객 행(주문일 NULL)이 걸러진다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "고객 테이블",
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
        "caption": "주문 테이블",
        "headers": [
          "주문ID",
          "고객ID",
          "주문일",
          "금액"
        ],
        "rows": [
          [
            "O01",
            "C001",
            "2025-01-15",
            "10000"
          ],
          [
            "O02",
            "C001",
            "2025-02-10",
            "5000"
          ],
          [
            "O03",
            "C002",
            "2024-12-30",
            "8000"
          ]
        ]
      }
    ]
  },
  {
    "id": 10777,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 28,
    "title": "아래 T1 테이블에 두 행이 들어 있을 때, 다음 INSERT 문 중 오류 없이 수행되는 것은?",
    "options": [
      "INSERT INTO T1 VALUES (3, NULL, 300, 1);",
      "INSERT INTO T1 (C1, C3, C4) VALUES (3, 100, 2);",
      "INSERT INTO T1 (C1, C3, C4) VALUES (3, NULL, NULL);",
      "INSERT INTO T1 VALUES (3, 30, 300, 0);"
    ],
    "correctIndex": 2,
    "explanation": "③ 은 C2 를 적지 않았으므로 DEFAULT 0 이 들어가 NOT NULL 을 지킨다. C3 의 UNIQUE 는 NULL 끼리는 중복으로 보지 않아 2번 행에 NULL 이 있어도 또 넣을 수 있다. C4 의 CHECK (C4 > 0) 은 NULL 이면 결과가 알 수 없음(UNKNOWN)이 되는데, CHECK 는 거짓일 때만 막으므로 통과한다. 정답은 ③번이다. ① 은 C2 에 NULL 을 직접 적었다. DEFAULT 는 값을 생략했을 때만 쓰이므로 NOT NULL 오류가 난다. ② 는 C3 에 이미 있는 100 을 넣어 UNIQUE 오류다. ④ 는 C4 가 0 이라 CHECK (C4 > 0) 이 거짓이 되어 오류다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T1 (\n  C1 NUMBER PRIMARY KEY,\n  C2 NUMBER DEFAULT 0 NOT NULL,\n  C3 NUMBER UNIQUE,\n  C4 NUMBER CHECK (C4 > 0)\n);"
      },
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "C1",
          "C2",
          "C3",
          "C4"
        ],
        "rows": [
          [
            "1",
            "10",
            "100",
            "5"
          ],
          [
            "2",
            "20",
            "NULL",
            "7"
          ]
        ]
      }
    ]
  },
  {
    "id": 10778,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 29,
    "title": "아래 T 테이블에 대한 SQL 의 결과(DEPT, X, Y)로 옳은 것은?",
    "options": [
      "(A, 10, 15), (B, 0, 0), (C, 15, 15)",
      "(A, 15, 15), (B, 0, 0), (C, 15, 15)",
      "(A, 10, 15), (B, NULL, 0), (C, 15, 15)",
      "(A, 10, 15), (B, 0, 0), (C, 30, 30)"
    ],
    "correctIndex": 0,
    "explanation": "NVL 이 AVG 안에 있느냐 밖에 있느냐가 핵심이다. X = AVG(NVL(C1, 0)) 은 먼저 NULL 을 0 으로 바꾼 뒤 평균을 내므로 NULL 행도 분모에 들어간다. A 는 (10 + 0 + 20) / 3 = 10, B 는 (0 + 0) / 2 = 0, C 는 (30 + 0) / 2 = 15 다. Y = NVL(AVG(C1), 0) 은 NULL 을 빼고 평균을 낸 뒤 결과가 NULL 일 때만 0 으로 바꾼다. A 는 (10 + 20) / 2 = 15, B 는 값이 모두 NULL 이라 AVG 가 NULL 이고 NVL 로 0, C 는 (30 + 0) / 2 = 15 다. 정답은 ①번이다. ② 는 X 에서도 NULL 행을 분모에서 뺀 값, ③ 은 값이 모두 NULL 인 그룹은 NVL 을 거쳐도 AVG 가 NULL 이라고 본 값, ④ 는 0 도 NULL 처럼 평균에서 빠진다고 본 값이다(0 은 엄연한 값이라 분모에 들어간다).",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "DEPT",
          "C1"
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
            "A",
            "20"
          ],
          [
            "B",
            "NULL"
          ],
          [
            "B",
            "NULL"
          ],
          [
            "C",
            "30"
          ],
          [
            "C",
            "0"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT DEPT,\n       AVG(NVL(C1, 0)) AS X,\n       NVL(AVG(C1), 0) AS Y\nFROM   T\nGROUP BY DEPT\nORDER BY DEPT;"
      }
    ]
  },
  {
    "id": 10779,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 30,
    "title": "아래 다중 테이블 INSERT FIRST 결과의 행 수 (TABLE1, TABLE2, TABLE3)로 옳은 것은?",
    "options": [
      "(3, 1, 0)",
      "(2, 1, 0)",
      "(2, 0, 1)",
      "(1, 1, 1)"
    ],
    "correctIndex": 2,
    "explanation": "INSERT FIRST는 먼저 만족한 WHEN 절로만 분기한다. N1=1은 ELSE(TABLE3), N1=2와 N1=5는 첫 WHEN(TABLE1)으로 이동하므로 TABLE1=2, TABLE2=0, TABLE3=1이다. 정답은 ③번이다. ② (2, 1, 0) 은 INSERT ALL 처럼 5 를 TABLE2 에도 넣고 ELSE 행을 빠뜨린 값(INSERT ALL 이면 (2, 1, 1))이고, ④ (1, 1, 1) 은 5 가 더 좁은 두 번째 WHEN 으로 간다고 본 값이다. INSERT FIRST 는 위에서부터 처음 참인 WHEN 하나만 따른다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TABLE0",
        "headers": [
          "ID",
          "N1",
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
            "5",
            "다"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "INSERT FIRST\n  WHEN N1 >= 2 THEN\n    INTO TABLE1(N1) VALUES (N1)\n  WHEN N1 >= 3 THEN\n    INTO TABLE2(N1) VALUES (N1)\n  ELSE\n    INTO TABLE3 VALUES (N1)\nSELECT N1 FROM TABLE0;"
      }
    ]
  },
  {
    "id": 10780,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 31,
    "title": "아래 네 테이블에 대한 SQL 의 결과 행 수로 옳은 것은?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "(+) 가 붙은 쪽이 짝이 없을 때 NULL 로 채워지는 쪽이다. T2.COL1(+) = T1.COL1 은 T1 기준으로 T2 를 LEFT JOIN 하고, T3.COL1(+) = T2.COL1 은 그 결과를 기준으로 T3 를 LEFT JOIN 하며, 마지막 T4.COL1 = T3.COL1 은 (+) 가 없어 INNER JOIN 이다. 먼저 T1 과 T2 를 붙이면 1-1, 2-2, 2-2(T2 에 2 가 두 개), 3-NULL, 4-NULL 로 5행이다. T3 를 붙여도 T2 가 1·2 인 3행은 짝이 있고 나머지 2행은 NULL 이라 그대로 5행이다. 마지막으로 T4 와 INNER JOIN 하면 T3 가 1 인 1행은 T4 의 1 두 개와 붙어 2행, T3 가 2 인 2행은 T4 의 2 하나와 붙어 2행이 되고, T3 가 NULL 인 행은 사라진다. 결과 4행이다(③). ① 2 는 중복을 무시하고 공통 키(1, 2)만 센 값, ② 3 은 T4 의 1 중복을 놓친 값(1 + 2), ④ 5 는 마지막 INNER 조인이 앞의 OUTER 결과를 줄이지 않는다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1 테이블",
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
        "caption": "T2 테이블",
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
        "caption": "T3 테이블",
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
            "6",
            "다",
            "3"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T4 테이블",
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
            "1",
            "나",
            "2"
          ],
          [
            "2",
            "다",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   T1, T2, T3, T4\nWHERE  T2.COL1(+) = T1.COL1\nAND    T3.COL1(+) = T2.COL1\nAND    T4.COL1    = T3.COL1;"
      }
    ]
  },
  {
    "id": 10781,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 32,
    "title": "행이 10건 있는 T 테이블에 대한 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은? (Oracle 기준)",
    "options": [
      "1, 0, 3, 2",
      "1, 2, 3, 2",
      "1, 0, 3, 0",
      "1, 0, 2, 0"
    ],
    "correctIndex": 2,
    "explanation": "ROWNUM 은 WHERE 조건을 통과한 행에 1 부터 차례로 붙는다. 첫 행은 늘 ROWNUM 1 로 검사받으므로, 1 을 포함하는 조건(㉠ = 1, ㉢ <= 3)만 결과를 낸다. ㉠ 은 1건, ㉢ 은 3건이다. ㉡ 의 > 1 은 첫 행이 1 이라 걸러지고, 다음 행도 다시 1 을 받아 걸러지기를 반복해 0건이다. ㉣ 의 BETWEEN 2 AND 3 도 같은 이유로 0건이다. 정답은 ③번이다. ①·② 는 ROWNUM 이 원래 행 번호처럼 고정되어 있다고 본 것, ④ 는 <= 3 을 3 미만으로 본 것이다. 2~3번째 행을 원하면 인라인 뷰에서 ROWNUM 에 별칭을 붙인 뒤 바깥에서 거른다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM T WHERE ROWNUM = 1;\n-- ㉡\nSELECT * FROM T WHERE ROWNUM > 1;\n-- ㉢\nSELECT * FROM T WHERE ROWNUM <= 3;\n-- ㉣\nSELECT * FROM T\nWHERE  ROWNUM BETWEEN 2 AND 3;"
      }
    ]
  },
  {
    "id": 10782,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 33,
    "title": "아래 두 테이블에 대해 NOT IN 서브쿼리를 사용한 SQL 의 결과로 옳은 것은?",
    "options": [
      "T1의 모든 행",
      "T3에 없는 A.N1에 해당하는 행",
      "0건",
      "오류 발생"
    ],
    "correctIndex": 2,
    "explanation": "`NOT IN` 목록에 NULL 이 포함되면 `A.N1 <> NULL` 평가가 UNKNOWN 이 되어 어떤 행에서도 조건이 TRUE 로 평가되지 않는다. 따라서 매칭되지 않는 행조차 결과에서 제외되어 0 건이 반환된다. 정답은 ③번이다. ② T3 에 없는 1 만 나오게 하려면 서브쿼리에서 NULL 을 빼야(WHERE B.N1 IS NOT NULL) 하고, ① 2·3 은 T3 에 있으므로 어떤 경우에도 모든 행이 나오지 않으며, NULL 이 있어도 문법 오류는 아니라 ④ 오류가 나지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1 테이블",
        "headers": [
          "N1",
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
        "caption": "T3",
        "headers": [
          "N1",
          "NAME",
          "QTY"
        ],
        "rows": [
          [
            "2",
            "갑",
            "4"
          ],
          [
            "3",
            "을",
            "5"
          ],
          [
            "NULL",
            "병",
            "6"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   T1 A\nWHERE  A.N1 NOT IN\n       (SELECT B.N1 FROM T3 B);"
      }
    ]
  },
  {
    "id": 10783,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 34,
    "title": "아래 T 테이블에 대한 두 SQL 의 결과에 대한 설명으로 옳은 것은?",
    "options": [
      "두 SQL 모두 NULL 을 0 으로 치환한 뒤 합산하므로 결과가 항상 동일하다.",
      "(가) 는 NULL 을 0 으로 개별 치환 후 합하므로 모든 행이 반영되지만, (나) 는 COL1 또는 COL2 가 NULL 인 행은 NULL 이 되어 SUM 에서 제외된다.",
      "(나) 는 NULL 행을 SUM 대신 0 으로 보정하므로 (가) 보다 항상 큰 값을 반환한다.",
      "(가) 는 외곽에서만 NVL 을 적용하므로 (나) 보다 항상 작은 값을 반환한다."
    ],
    "correctIndex": 1,
    "explanation": "NULL 이 섞인 산술 연산은 결과가 NULL 이다. (가) 는 컬럼마다 NVL 로 NULL 을 0 으로 바꾼 뒤 더하므로 모든 행이 합계에 들어가 (10 + 20) + (0 + 30) + (40 + 0) + (50 + 50) = 200 이다. (나) 는 COL1 + COL2 가 NULL 인 둘째·셋째 행이 SUM 에서 빠져 30 + 100 = 130 이다. 그래서 ② 가 옳다. ① 은 결과가 200 과 130 으로 달라 틀리고, ③ 은 (나) 가 NULL 행을 0 으로 보정하지 않고 더 작은 값을 내므로 틀리며, ④ 는 (가) 가 NVL 을 안쪽 컬럼마다 적용해 더 큰 값을 내므로 틀리다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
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
            "NULL",
            "30"
          ],
          [
            "40",
            "NULL"
          ],
          [
            "50",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- (가)\nSELECT SUM(NVL(COL1, 0) + NVL(COL2, 0))\nFROM T;\n\n-- (나)\nSELECT NVL(SUM(COL1 + COL2), 0) FROM T;"
      }
    ]
  },
  {
    "id": 10784,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 35,
    "title": "아래 T 테이블에 대한 네 SQL (가)~(라) 중 결과가 나머지와 다른 것은?",
    "options": [
      "(가)",
      "(나)",
      "(다)",
      "(라)"
    ],
    "correctIndex": 1,
    "explanation": "(가) 는 COL1 이 A·B 이거나 COL2 가 c 가 아닌 행이라 A, B 두 행이다. (다) 는 두 SELECT 결과(A, B 와 A, B)를 UNION 으로 합치며 중복을 없애 A, B 이고, (라) 는 IN 을 OR 로 풀어 쓴 것이라 (가) 와 같다. (나) 만 UNION ALL 이라 중복을 남겨 A, B, A, B 네 행이 나오므로 결과가 다르다. 정답은 ②다.",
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
            "A",
            "a"
          ],
          [
            "B",
            "b"
          ],
          [
            "C",
            "c"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "-- (가)\nSELECT COL1 FROM T\nWHERE COL1 IN ('A', 'B')\n   OR COL2 <> 'c';\n\n-- (나)\nSELECT COL1 FROM T\nWHERE COL1 IN ('A', 'B')\nUNION ALL\nSELECT COL1 FROM T WHERE COL2 <> 'c';\n\n-- (다)\nSELECT COL1 FROM T\nWHERE COL1 IN ('A', 'B')\nUNION\nSELECT COL1 FROM T WHERE COL2 <> 'c';\n\n-- (라)\nSELECT COL1 FROM T\nWHERE COL1 = 'A' OR COL1 = 'B'\n   OR COL2 <> 'c';"
      }
    ]
  },
  {
    "id": 10785,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 36,
    "title": "아래 SQLD49 테이블에 대한 네 SQL 중 결과가 다른 것은? (괄호 우선순위 문제)",
    "options": [
      "SELECT * FROM SQLD49 WHERE V1 = 'A' AND V2 IN ('T1','T2','T3');",
      "SELECT * FROM SQLD49 WHERE V1 = 'A' AND V2 = 'T1' OR V2 = 'T2' OR V2 = 'T3';",
      "SELECT * FROM SQLD49 WHERE (V1, V2) IN (('A','T1'), ('A','T2'), ('A','T3'));",
      "SELECT * FROM SQLD49 WHERE V1 = 'A' AND (V2 = 'T1' OR V2 = 'T2' OR V2 = 'T3');"
    ],
    "correctIndex": 1,
    "explanation": "② 는 AND 가 OR 보다 우선순위가 높아 `(V1='A' AND V2='T1') OR V2='T2' OR V2='T3'` 로 해석되므로 V1 이 'A' 가 아닌 행도 포함된다. 나머지 ①·③·④ 는 모두 V1='A' 인 행만 대상으로 V2 가 T1/T2/T3 인 경우를 조회한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SQLD49 테이블",
        "headers": [
          "N1",
          "V1",
          "V2"
        ],
        "rows": [
          [
            "1",
            "A",
            "T1"
          ],
          [
            "2",
            "A",
            "T2"
          ],
          [
            "3",
            "B",
            "T2"
          ],
          [
            "4",
            "A",
            "T4"
          ],
          [
            "5",
            "C",
            "T3"
          ]
        ]
      }
    ]
  },
  {
    "id": 10786,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 37,
    "title": "아래 수강·학생·과목 테이블에서 학점이 4.0 을 넘는 과목이 하나라도 있는 학생의 이름을 학생당 한 번씩 구하는 SQL 로 올바른 것은?",
    "options": [
      "SELECT 이름 FROM 수강, 학생 WHERE 수강.학번 = 학생.학번 GROUP BY 이름 HAVING MAX(학점) > 4;",
      "SELECT 이름 FROM 수강, 학생 WHERE 수강.학번 = 학생.학번 GROUP BY 학생.학번, 이름 HAVING MAX(학점) > 4;",
      "SELECT 이름 FROM 수강, 학생 WHERE 수강.학번 = 학생.학번 AND 학점 > 4;",
      "SELECT 이름 FROM 수강 GROUP BY 학번 HAVING MAX(학점) > 4;"
    ],
    "correctIndex": 1,
    "explanation": "학생 단위로 묶으려면 학번으로 GROUP BY 해야 하고, 학번은 수강·학생 두 테이블에 모두 있으므로 학생.학번 처럼 한정해야 한다. MAX(학점) > 4 는 4.0 을 넘는 과목이 하나라도 있다는 뜻이다(②). ① 은 이름만으로 묶어 동명이인을 한 사람으로 합치고, ③ 은 4.0 을 넘는 과목 수만큼 이름이 중복해 나오며, ④ 는 수강 테이블에 없는 이름 컬럼을 조회해 오류다. ※ 복원 자료는 문제 문장('특정 과목의 학점이 4.0 이상')과 보기 조건(> 4)이 맞지 않고 ② 의 학번 이 한정되지 않아 오류가 나는 형태여서, 문장과 보기를 정리했다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "수강",
        "headers": [
          "학번",
          "과목",
          "학점"
        ],
        "rows": [
          [
            "1",
            "DB",
            "4.5"
          ],
          [
            "1",
            "OS",
            "3.0"
          ],
          [
            "2",
            "DB",
            "3.5"
          ],
          [
            "3",
            "NW",
            "4.3"
          ],
          [
            "3",
            "DB",
            "4.1"
          ]
        ]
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
            "1",
            "김",
            "전산"
          ],
          [
            "2",
            "이",
            "통계"
          ],
          [
            "3",
            "김",
            "경영"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "과목",
        "headers": [
          "과목명",
          "학점수",
          "담당"
        ],
        "rows": [
          [
            "DB",
            "3",
            "정"
          ],
          [
            "OS",
            "3",
            "한"
          ],
          [
            "NW",
            "2",
            "윤"
          ]
        ]
      }
    ]
  },
  {
    "id": 10787,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 38,
    "title": "N1 값이 1, NULL, 3 인 SQLD 테이블에 대한 SQL ㉠~㉣ 의 결과 행 수로 옳은 것은?",
    "options": [
      "0, 1, 2, 0",
      "0, 0, 1, 0",
      "0, 1, 1, 0",
      "0, 1, 1, 3"
    ],
    "correctIndex": 2,
    "explanation": "㉠ 의 1 = 2 는 늘 거짓이라 오류 없이 0건이다. ㉡ 은 앞이 거짓이라도 OR 뒤의 N1 IS NULL 이 참인 NULL 행 1건이 남는다. ㉢ 에서 N1 = 1 은 1 행에서 참, 3 행에서 거짓, NULL 행에서 UNKNOWN 이다. NOT 을 붙이면 3 행만 참이 되고 UNKNOWN 은 그대로 UNKNOWN 이라 1건이다. ㉣ 의 N1 > NULL 은 모든 행에서 UNKNOWN 이고, TRUE AND UNKNOWN 도 UNKNOWN 이라 0건이다. 정답은 ③번이다. ① 은 NOT 이 NULL 행도 살린다고 본 것, ② 는 OR 의 한쪽이 거짓이면 전체가 거짓이라고 본 것, ④ 는 1 = 1 이 참이면 뒤의 조건을 보지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT N1 FROM SQLD WHERE 1 = 2;\n-- ㉡\nSELECT N1 FROM SQLD\nWHERE  1 = 2 OR N1 IS NULL;\n-- ㉢\nSELECT N1 FROM SQLD\nWHERE  NOT (N1 = 1);\n-- ㉣\nSELECT N1 FROM SQLD\nWHERE  1 = 1 AND N1 > NULL;"
      }
    ]
  },
  {
    "id": 10788,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 39,
    "title": "아래 사원 테이블에 SQL 을 실행했을 때 출력되는 이름으로 옳은 것은?",
    "options": [
      "A, B, E",
      "B, E, G",
      "B, E, F",
      "B, E"
    ],
    "correctIndex": 3,
    "explanation": "서브쿼리가 바깥 행의 E.부서 를 참조하는 상관 서브쿼리라, 행마다 그 사원 부서의 평균 급여와 비교한다. AVG 는 NULL 을 빼고 평균을 낸다. 영업은 C 의 NULL 을 빼고 (300 + 500) / 2 = 400 이라 B 만 넘는다. 개발 평균도 400 이라 E 만 넘는다. 인사는 F 의 급여가 NULL 뿐이라 평균도 NULL 이고, NULL 과의 비교는 UNKNOWN 이라 빠진다. 총무는 G 혼자라 평균이 450 이고, 같은 값은 '보다 크다' 에 들지 않는다. B, E 다. 정답은 ④번이다. ① 은 영업의 NULL 을 0 으로 쳐서 평균을 약 266.7 로 낮춰 A 까지 넣었다. ② 는 > 를 >= 로 보아 G 를 넣었다(부서 조건 없이 전체 평균 410 과 비교해도 같은 답이 나온다). ③ 은 급여가 NULL 인 F 도 평균과 같아 통과한다고 착각했다. PostgreSQL 16 에서 실행한 결과도 B, E 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "부서",
          "이름",
          "급여"
        ],
        "rows": [
          [
            "영업",
            "A",
            "300"
          ],
          [
            "영업",
            "B",
            "500"
          ],
          [
            "영업",
            "C",
            "NULL"
          ],
          [
            "개발",
            "D",
            "200"
          ],
          [
            "개발",
            "E",
            "600"
          ],
          [
            "인사",
            "F",
            "NULL"
          ],
          [
            "총무",
            "G",
            "450"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름\nFROM   사원 E\nWHERE  급여 > (SELECT AVG(급여)\n               FROM   사원\n               WHERE  부서 = E.부서);"
      }
    ]
  },
  {
    "id": 10789,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 40,
    "title": "아래 SQL의 결과 행 수로 옳은 것은? (LEFT OUTER JOIN의 ON 조건과 WHERE 조건 차이)",
    "options": [
      "2건",
      "3건",
      "5건",
      "6건"
    ],
    "correctIndex": 1,
    "explanation": "ON 절은 T2 의 어떤 행을 붙일지만 정하고 T1 행은 모두 남긴다. TYPE = 'X' 인 T2 행은 ID 1 에 두 개(SEQ 10, 11), ID 2 에 하나(SEQ 20)라 조인 직후에는 (1,10) (1,11) (2,20) 에 짝이 없는 ID 3·4·5 의 NULL 행 3개를 더해 6행이다. ID 4 의 TYPE 은 NULL 이라 'X' 와 비교하면 UNKNOWN 이 되어 붙지 않고, T2 에만 있는 ID 6 은 LEFT 조인이라 나오지 않는다. 이어서 WHERE T2.TYPE = 'X' 가 NULL 행 3개를 지워 최종 3건이다(②). ① 2건은 ID 1 에 X 가 두 번 붙는 것을 놓친 값, ③ 5건은 LEFT 조인이라 T1 의 5행이 그대로 남는다고 본 값, ④ 6건은 WHERE 를 적용하기 전의 행 수다. 오른쪽 테이블 조건을 WHERE 에도 쓰면 결과는 INNER JOIN 과 같아진다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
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
        "type": "table",
        "caption": "T2",
        "headers": [
          "SEQ",
          "ID",
          "TYPE"
        ],
        "rows": [
          [
            "10",
            "1",
            "X"
          ],
          [
            "11",
            "1",
            "X"
          ],
          [
            "12",
            "1",
            "Y"
          ],
          [
            "20",
            "2",
            "X"
          ],
          [
            "30",
            "3",
            "Y"
          ],
          [
            "40",
            "4",
            "NULL"
          ],
          [
            "60",
            "6",
            "X"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT T1.ID, T1.NAME, T2.SEQ\nFROM   T1 LEFT OUTER JOIN T2\nON     T1.ID = T2.ID AND T2.TYPE = 'X'\nWHERE  T2.TYPE = 'X';"
      }
    ]
  },
  {
    "id": 10790,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 41,
    "title": "아래 실행 계획에서 각 단계가 실행되는 순서로 옳은 것은? (Oracle 기준, 왼쪽 숫자는 ID)",
    "options": [
      "0 → 1 → 2 → 3 → 4",
      "2 → 4 → 3 → 1 → 0",
      "4 → 3 → 2 → 1 → 0",
      "2 → 3 → 4 → 1 → 0"
    ],
    "correctIndex": 1,
    "explanation": "실행 계획은 안쪽(들여쓰기가 깊은 쪽)부터, 같은 깊이에서는 위쪽부터 읽고, 자식이 끝나야 부모가 결과를 받는다. NESTED LOOPS(1)의 첫 자식인 DEPT 전체 읽기(2)가 선행 테이블로 먼저 실행된다. 이어 두 번째 자식 3 을 처리하는데, 3 은 자식인 인덱스 범위 스캔(4)으로 ROWID 를 얻은 뒤 EMP 행을 읽는다. 그래서 2 → 4 → 3 → 1 → 0 이다. 정답은 ②번이다. ① 은 위에서부터 그대로 읽은 것, ③ 은 가장 깊은 4 부터 시작해 선행 테이블을 놓친 것, ④ 는 인덱스보다 테이블을 먼저 읽는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "0 SELECT STATEMENT\n1   NESTED LOOPS\n2     TABLE ACCESS FULL  DEPT\n3     TABLE ACCESS BY INDEX ROWID\n                         EMP\n4       INDEX RANGE SCAN\n                 EMP_DEPT_IDX"
      }
    ]
  },
  {
    "id": 10791,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 42,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 결과 행 수, 직급이 사원인 소계 행의 AVG(급여), 전체 합계 행의 AVG(급여)를 차례로 나열한 것은?",
    "options": [
      "9, 350, 450",
      "10, 233.3, 450",
      "10, 350, 360",
      "10, 350, 450"
    ],
    "correctIndex": 3,
    "explanation": "CUBE(부서, 직급) 은 (부서, 직급), (부서), (직급), () 네 묶음을 모두 만든다. 실제 (부서, 직급) 조합은 영업·사원, 영업·대리, 인사·사원, 인사·과장 의 4 개, 부서는 2 개, 직급은 사원·대리·과장 3 개라 4 + 2 + 3 + 1 = 10 행이다. 직급이 사원인 소계는 300, 400, NULL 의 평균인데, AVG 는 NULL 을 빼고 (300 + 400) / 2 = 350 이다. 전체 합계 행도 NULL 을 빼고 (300 + 500 + 400 + 600) / 4 = 450 이다. 10, 350, 450 이다. 정답은 ④번이다. ① 은 영업·사원 두 행을 서로 다른 조합으로 셌거나 CUBE 의 묶음을 하나 빠뜨렸다. ② 는 사원 소계에서 NULL 을 0 으로 보아 3 으로 나눴다. ③ 은 전체 평균에서 NULL 을 0 으로 보아 5 로 나눴다. PostgreSQL 16 에서 실행한 결과도 10 행, 350, 450 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "부서",
          "직급",
          "급여"
        ],
        "rows": [
          [
            "영업",
            "사원",
            "300"
          ],
          [
            "영업",
            "대리",
            "500"
          ],
          [
            "인사",
            "사원",
            "400"
          ],
          [
            "인사",
            "과장",
            "600"
          ],
          [
            "영업",
            "사원",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 부서, 직급, AVG(급여)\nFROM EMP\nGROUP BY CUBE(부서, 직급);"
      }
    ]
  },
  {
    "id": 10792,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 43,
    "title": "같은 이름의 칼럼이 하나도 없는 아래 두 테이블에 대해 SQL ㉠~㉣ 의 결과(COUNT(*))를 차례대로 나열한 것은?",
    "options": [
      "9, 9, 9, 3",
      "9, 0, 9, 3",
      "9, 오류, 9, 3",
      "9, 3, 9, 3"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 처럼 조인 조건 없이 테이블을 나열하면 3 × 3 = 9행의 카티션 곱이 나오고, ANSI 문법의 ㉢ CROSS JOIN 도 같은 9행이다. ㉡ NATURAL JOIN 은 이름이 같은 칼럼을 모두 찾아 등가 조건으로 쓰는데, 두 테이블에는 같은 이름의 칼럼이 없다. 비교할 조건이 하나도 없으니 오류나 0행이 아니라 CROSS JOIN 처럼 9행이 나온다. ㉣ 은 급여가 하한과 상한 사이인 등급만 붙이는 비등가 조인이라 직원마다 한 행씩 3행이다. 정답은 ①번이다. ② 와 ③ 은 같은 이름 칼럼이 없으면 NATURAL JOIN 이 0행을 내거나 실패한다고 본 것이고, ④ 는 NATURAL JOIN 이 알아서 범위 조건을 찾는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "직원",
        "headers": [
          "사번",
          "급여"
        ],
        "rows": [
          [
            "1",
            "150"
          ],
          [
            "2",
            "250"
          ],
          [
            "3",
            "350"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "급여등급",
        "headers": [
          "등급",
          "하한",
          "상한"
        ],
        "rows": [
          [
            "A",
            "100",
            "199"
          ],
          [
            "B",
            "200",
            "299"
          ],
          [
            "C",
            "300",
            "399"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM 직원, 급여등급;\n-- ㉡\nSELECT COUNT(*) FROM 직원\nNATURAL JOIN 급여등급;\n-- ㉢\nSELECT COUNT(*) FROM 직원\nCROSS JOIN 급여등급;\n-- ㉣\nSELECT COUNT(*) FROM 직원 E\nJOIN 급여등급 G\n  ON E.급여 BETWEEN G.하한\n               AND G.상한;"
      }
    ]
  },
  {
    "id": 10793,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 44,
    "title": "아래 계층형 쿼리 결과에서 C3 컬럼의 네 번째 값은?",
    "options": [
      "B",
      "D",
      "E",
      "F"
    ],
    "correctIndex": 2,
    "explanation": "계층형 질의는 한 가지를 끝까지 내려간 뒤 다음 형제로 넘어가는 깊이 우선 순서로 출력한다. ORDER SIBLINGS BY 는 이 순서를 유지한 채 같은 부모를 둔 형제끼리만 정렬한다. A 의 자식은 B(2)·C(3)·G(7) 인데 C1 내림차순이라 G, C, B 순이다. G 는 자식이 없고, C 아래에 E, B 아래에 F(6)·D(4) 가 내림차순으로 온다. 출력은 A, G, C, E, B, F, D 이고 네 번째는 E 다(③). ① B 는 레벨 순서대로(A 다음 G·C·B) 출력된다고 본 결과, ② D 는 ORDER BY C1 DESC 처럼 계층과 상관없이 전체를 정렬한 결과(G, F, E, D …), ④ F 는 형제를 오름차순으로 본 결과(A, B, D, F …)다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SQLD44",
        "headers": [
          "C1",
          "C2",
          "C3"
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
            "1",
            "C"
          ],
          [
            "4",
            "2",
            "D"
          ],
          [
            "5",
            "3",
            "E"
          ],
          [
            "6",
            "2",
            "F"
          ],
          [
            "7",
            "1",
            "G"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT C1, C2, C3\nFROM   SQLD44\nCONNECT BY PRIOR C1 = C2\nSTART WITH C1 = 1\nORDER SIBLINGS BY C1 DESC;"
      }
    ]
  },
  {
    "id": 10794,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 45,
    "title": "아래 계층형 쿼리의 결과로 옳은 것은? (출력 순서대로)",
    "options": [
      "MILLER, SCOTT",
      "MILLER, SCOTT, KING",
      "MILLER, FORD",
      "MILLER, SCOTT, JOHN, KING"
    ],
    "correctIndex": 1,
    "explanation": "Oracle 은 START WITH 와 CONNECT BY 의 순서를 바꿔 써도 된다. START WITH C1 = 5 라 MILLER 에서 시작한다. CONNECT BY C1 = PRIOR C2 는 방금 읽은 행의 C2(상위 번호)를 C1 으로 가진 행을 찾으므로 위로 올라가는 역방향이다. MILLER(C2 = 3), SCOTT(C2 = 2), JOHN(C2 = 1), KING(C2 = NULL) 순으로 올라가고 KING 에서 끝난다. 계층을 다 만든 뒤 WHERE C1 <> 2 가 JOHN 한 행만 빼므로 MILLER, SCOTT, KING 이다(②). ① 은 WHERE 조건을 CONNECT BY 에 쓴 것처럼 JOHN 에서 전개가 끊긴다고 본 결과이고, ③ 은 PRIOR 방향을 거꾸로 읽어 MILLER 의 자식(FORD)으로 내려간 결과, ④ 는 WHERE 를 적용하지 않은 결과다. ADAMS·ALLEN 은 MILLER 의 경로에 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SQLD45",
        "headers": [
          "C1",
          "C2",
          "C3"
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
            "JOHN"
          ],
          [
            "3",
            "2",
            "SCOTT"
          ],
          [
            "4",
            "1",
            "ADAMS"
          ],
          [
            "5",
            "3",
            "MILLER"
          ],
          [
            "6",
            "5",
            "FORD"
          ],
          [
            "7",
            "4",
            "ALLEN"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT C3\nFROM   SQLD45\nWHERE  C1 <> 2\nCONNECT BY C1 = PRIOR C2\nSTART WITH C1 = 5;"
      }
    ]
  },
  {
    "id": 10795,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 46,
    "title": "아래 권한 ㉠~㉣ 중 다른 사용자에게 다시 줄 수 있게 하려면 WITH ADMIN OPTION 을 붙여 GRANT 해야 하는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉡, ㉣",
      "㉠",
      "㉠, ㉡, ㉢",
      "㉠, ㉢"
    ],
    "correctIndex": 3,
    "explanation": "권한을 주고 회수하는 GRANT·REVOKE 는 DCL 이다. 권한은 DB 전체에 대한 시스템 권한(CREATE TABLE, CREATE SESSION 등)과 특정 객체에 대한 객체 권한(SELECT ON 주문 등)으로 나뉜다. 시스템 권한을 다시 줄 수 있게 하려면 WITH ADMIN OPTION, 객체 권한은 WITH GRANT OPTION 을 붙인다. 그래서 ㉠, ㉢ 이다. 정답은 ④번이다. ① 은 객체 권한에 ADMIN OPTION 을 쓴다고 본 것, ② 는 CREATE SESSION 을 놓친 것, ③ 은 객체 권한을 섞은 것이다. 두 옵션은 회수할 때도 달라, GRANT OPTION 으로 준 객체 권한만 회수가 연쇄된다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ CREATE TABLE\n㉡ SELECT ON 주문\n㉢ CREATE SESSION\n㉣ UPDATE ON 주문"
      }
    ]
  },
  {
    "id": 10796,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 47,
    "title": "아래 8개 행 데이터에 대한 NTILE(3) 그룹별 건수 결과의 빈칸 (ㄱ), (ㄴ) 으로 옳은 것은?",
    "options": [
      "ㄱ 3, ㄴ 2",
      "ㄱ 2, ㄴ 3",
      "ㄱ 3, ㄴ 3",
      "ㄱ 2, ㄴ 2"
    ],
    "correctIndex": 0,
    "explanation": "NTILE(3) 은 8개 행을 3개 그룹으로 최대한 고르게 나누고, 나누어떨어지지 않는 나머지는 앞 그룹부터 한 행씩 더 준다. 8 = 3 + 3 + 2 라 첫 그룹 3건, 두 번째 그룹 3건, 세 번째 그룹 2건이다. (ㄱ) 은 첫 그룹이라 3, (ㄴ) 은 세 번째 그룹이라 2 이고 정답은 ①번이다. ② 는 첫 그룹과 세 번째 그룹을 바꿨고, ③ 은 3 + 3 + 3 = 9 행, ④ 는 2 + 3 + 2 = 7 행이라 8 행과 맞지 않는다.",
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
          ],
          [
            "8",
            "80",
            "아"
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
            "1",
            "(ㄱ)"
          ],
          [
            "2",
            "3"
          ],
          [
            "3",
            "(ㄴ)"
          ]
        ]
      }
    ]
  },
  {
    "id": 10797,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 48,
    "title": "아래 SQL의 빈칸에 들어갈 윈도우 절로 옳은 것은?",
    "options": [
      "ROWS",
      "GROUPS",
      "PARTITION",
      "RANGE"
    ],
    "correctIndex": 3,
    "explanation": "현재 값에서 +0 ~ +50 범위에 속하는 값들의 COUNT를 구해야 하므로, 물리적 행이 아닌 값의 범위를 기준으로 하는 RANGE를 사용한다. ① ROWS는 행 단위로 누적한다. 정답은 ④번이다. ② GROUPS 는 값이 아니라 같은 값끼리 묶은 그룹 개수로 범위를 정하는 단위라 50 FOLLOWING 이 값 +50 이 아니라 50 개 그룹 뒤를 뜻하게 되고, ③ PARTITION 은 PARTITION BY 로 행을 나눌 때 쓰는 키워드라 프레임 단위 자리에 올 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SQLD48",
        "headers": [
          "V1",
          "N1"
        ],
        "rows": [
          [
            "A",
            "100"
          ],
          [
            "B",
            "150"
          ],
          [
            "C",
            "1400"
          ],
          [
            "D",
            "450"
          ],
          [
            "E",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT V1, N1,\n       COUNT(N1) OVER (\n         ORDER BY N1 (  ㄱ  )\n         BETWEEN 0 PRECEDING\n             AND 50 FOLLOWING) AS CNT\nFROM   SQLD48;"
      }
    ]
  },
  {
    "id": 10798,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 49,
    "title": "아래 SQLD49 테이블에 대한 SQL 의 결과 행 수로 옳은 것은?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "AND 가 OR 보다 먼저 계산되므로 조건은 (V1 = 'A' AND V2 = 'T1') OR V2 = 'T2' OR V1 IS NULL 이다. 1행 (A, T1) 은 첫 조건, 2행 (B, T2) 와 4행 (A, T2) 는 두 번째 조건, 3행 (NULL, T3) 은 세 번째 조건으로 참이다. 5행 (A, NULL) 은 V2 가 NULL 이라 V2 = 'T1' 과 V2 = 'T2' 가 모두 UNKNOWN 이고 V1 IS NULL 은 거짓이어서 남지 않는다. 6행 (C, T1) 은 어느 조건도 참이 아니다. 결과는 4건이다(③). ① 2 는 V1 = 'A' 가 OR 전체에 걸린다고 본 값(1·4행), ② 3 은 V1 = 'A' AND (V2 = 'T1' OR V2 = 'T2') 로 묶었다고 본 값(1·3·4행), ④ 5 는 NULL 과의 비교를 참으로 보고 5행까지 넣은 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SQLD49 테이블",
        "headers": [
          "N1",
          "V1",
          "V2"
        ],
        "rows": [
          [
            "1",
            "A",
            "T1"
          ],
          [
            "2",
            "B",
            "T2"
          ],
          [
            "3",
            "NULL",
            "T3"
          ],
          [
            "4",
            "A",
            "T2"
          ],
          [
            "5",
            "A",
            "NULL"
          ],
          [
            "6",
            "C",
            "T1"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   SQLD49\nWHERE  V1 = 'A' AND V2 = 'T1'\n   OR  V2 = 'T2'\n   OR  V1 IS NULL;"
      }
    ]
  },
  {
    "id": 10799,
    "examSetId": "round-45",
    "examLabel": "제45회 (2022년 5월)",
    "round": 45,
    "subject": "2과목",
    "number": 50,
    "title": "아래 SQLD50 테이블에 SQL ㉠, ㉡, ㉢ 을 실행했을 때 COUNT(*) 결과로 옳은 것은?",
    "options": [
      "4, 3, 6",
      "4, 3, 3",
      "4, 3, 7",
      "4, 6, 6"
    ],
    "correctIndex": 0,
    "explanation": "LIKE 에서 _ 는 아무 글자 하나, % 는 0글자 이상을 뜻한다. ㉠ 은 두 번째 글자가 L 인 값이다. ALX, CL_ARE, BL%X 에 더해 첫 글자가 실제 밑줄인 _LEE 도 두 번째 글자가 L 이라 4건이다. A_LX 는 두 번째 글자가 밑줄이라 빠진다. ㉡ 은 ESCAPE '\\' 로 \\_ 를 '진짜 밑줄 문자' 로 바꿨다. 밑줄이 들어 있는 A_LX, CL_ARE, _LEE 의 3건이다. ㉢ 의 _ 는 이스케이프하지 않았으니 '아무 글자 하나' 라서, 한 글자 이상인 값은 모두 맞는다. NULL 은 LIKE 비교가 UNKNOWN 이라 빠지고 6건이다. 정답은 ①번이다. ② 는 ㉢ 의 _ 도 진짜 밑줄로 보았다. ③ 은 NULL 행도 % 에 맞는다고 착각했다. ④ 는 ㉡ 에서 ESCAPE 가 효과가 없다고 보았다. PostgreSQL 16 에서 실행한 결과도 4, 3, 6 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "SQLD50",
        "headers": [
          "N1",
          "V1"
        ],
        "rows": [
          [
            "1",
            "SMITH"
          ],
          [
            "2",
            "A_LX"
          ],
          [
            "3",
            "ALX"
          ],
          [
            "4",
            "CL_ARE"
          ],
          [
            "5",
            "BL%X"
          ],
          [
            "6",
            "_LEE"
          ],
          [
            "7",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM SQLD50\nWHERE  V1 LIKE '_L%';\n-- ㉡\nSELECT COUNT(*) FROM SQLD50\nWHERE  V1 LIKE '%\\_%' ESCAPE '\\';\n-- ㉢\nSELECT COUNT(*) FROM SQLD50\nWHERE  V1 LIKE '%_%';"
      }
    ]
  }
];
