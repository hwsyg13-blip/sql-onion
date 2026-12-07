// Auto-generated from PDF + blog + scripts/authored/round-48.json
// 제48회 — 2023년 3월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_48: QuizQuestion[] = [
  {
    "id": 10600,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 1,
    "title": "데이터 모델링 작업 사례와 그 특징의 연결로 틀린 것은?",
    "options": [
      "업무 담당자 설명 중 관리할 대상만 골라 엔터티로 그렸다 — 추상화",
      "복잡한 업무를 약속된 표기법으로 그려 쉽게 이해하도록 했다 — 단순화",
      "'고객' 이 부서마다 다른 뜻이라 정의를 하나로 정했다 — 명확화",
      "조회가 잦은 집계 값도 중복이므로 어떤 경우에도 모델에 두지 않는다 — 정규화 원칙"
    ],
    "correctIndex": 3,
    "explanation": "데이터 모델링의 특징은 추상화(현실에서 관리할 대상만 골라 일정한 형식으로 표현), 단순화(약속된 표기법으로 쉽게 이해하게 표현), 명확화(애매함을 없애고 뜻을 하나로 정함)다. ①·②·③ 은 각각 이에 맞다. 정규화는 중복을 줄이는 기본 원칙이지만, 조회 성능 등 업무 요건에 따라 집계 값을 중복해 두는 반정규화도 모델링에서 결정한다. '어떤 경우에도 두지 않는다' 는 ④ 가 틀렸다. 정답은 ④번이다.",
    "_source": "authored"
  },
  {
    "id": 10601,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 2,
    "title": "아래 변경 SQL 중 3단계 스키마 구조에서 개념 스키마를 고쳐야 하는 것은? (Oracle 기준)",
    "options": [
      "CREATE VIEW 영업_고객 AS\nSELECT 고객명, 연락처\nFROM   고객;",
      "ALTER TABLE 고객\nADD (탈퇴일 DATE);",
      "CREATE INDEX 주문_IX1\nON 주문 (주문일);",
      "ALTER TABLESPACE 주문_TS\nRENAME DATAFILE\n  '/disk1/ord01.dbf'\nTO '/ssd1/ord01.dbf';"
    ],
    "correctIndex": 1,
    "explanation": "개념 스키마는 조직 전체 관점에서 테이블·칼럼·관계·제약을 통합해 정의한 것이다. ② 는 회사 전체가 쓰는 고객 테이블에 탈퇴일 칼럼을 추가하므로 데이터 구조 자체가 바뀌어 개념 스키마를 고쳐야 한다. 정답은 ②번이다. ① 영업팀만 쓰는 뷰는 사용자 관점의 외부 스키마다. ③ 인덱스와 ④ 데이터 파일 위치는 데이터가 저장되는 방식을 다루는 내부 스키마에 속한다. 물리적 독립성 덕분에 ③·④ 를 바꿔도 개념 스키마와 응용 프로그램은 그대로다.",
    "_source": "authored"
  },
  {
    "id": 10602,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 3,
    "title": "아래 은행 업무의 엔터티 ㉠~㉣ 을 발생 시점 기준(기본·중심·행위 엔터티)으로 바르게 분류한 것은?",
    "options": [
      "기본, 중심, 중심, 행위",
      "중심, 기본, 중심, 행위",
      "기본, 기본, 행위, 행위",
      "기본, 기본, 중심, 행위"
    ],
    "correctIndex": 3,
    "explanation": "기본 엔터티는 다른 엔터티에 기대지 않고 업무에 원래 있는 것으로, 자기만의 식별자를 가진다. 고객과 예금상품이 여기에 해당한다. 중심 엔터티는 기본 엔터티에서 생겨나 업무의 중심이 되고, 많은 행위 엔터티를 만들어 낸다. 고객과 예금상품이 만나 생기는 계좌가 그렇다. 행위 엔터티는 두 개 이상의 부모에서 생기고 데이터가 계속 쌓이는 것으로, 입출금내역이 해당한다. 정답은 ④번이다. ① 은 상품을 중심 엔터티로 본 것, ② 는 고객을 중심 엔터티로 본 것, ③ 은 계좌를 거래 기록처럼 행위 엔터티로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 고객: 은행과 거래하는 사람. 고객번호로 구별한다.\n㉡ 예금상품: 은행이 파는 예금 종류. 상품코드로 구별한다.\n㉢ 계좌: 고객이 예금상품에 가입하면 생긴다.\n㉣ 입출금내역: 계좌에서 돈이 들어오고 나갈 때마다 쌓인다."
      }
    ]
  },
  {
    "id": 10603,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 4,
    "title": "아래 관계 ㉠~㉢ 을 존재에 의한 관계와 행위에 의한 관계로 나누고, ERD 에서 둘을 어떻게 그리는지 바르게 짝지은 것은?",
    "options": [
      "존재, 행위, 존재 / 존재는 실선, 행위는 점선",
      "행위, 존재, 행위 / 같은 관계선으로 그린다",
      "존재, 행위, 행위 / 같은 관계선으로 그린다",
      "존재, 행위, 행위 / 존재는 실선, 행위는 점선"
    ],
    "correctIndex": 2,
    "explanation": "존재에 의한 관계는 어떤 행위가 없어도 상태로 이어져 있는 관계(소속), 행위에 의한 관계는 주문·작성처럼 어떤 행위가 일어나야 생기는 관계다. ㉠ 은 존재, ㉡·㉢ 은 행위에 의한 관계다. ERD 는 이 둘을 구분하지 않고 같은 관계선으로 그린다. 실선·점선은 식별자 관계 여부를 나타낼 뿐이다(존재·행위를 선 모양으로 나누는 것은 UML 의 연관·의존 관계). 정답은 ③번이다. ①·④ 는 ERD 의 실선·점선을 존재·행위 구분으로 본 것이고, ① 은 ㉢ 도 존재로 보았다. ② 는 ㉠ 과 ㉡ 을 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 사원은 부서에 소속된다.\n㉡ 고객이 상품을 주문한다.\n㉢ 회원이 게시글을 작성한다."
      }
    ]
  },
  {
    "id": 10604,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 5,
    "title": "주문 엔터티의 속성 중 조회 성능을 위해 다른 값으로 계산해 저장해 둔 파생 속성은?",
    "options": [
      "총주문금액",
      "주문일자",
      "주문번호",
      "배송지주소"
    ],
    "correctIndex": 0,
    "explanation": "파생 속성은 다른 속성으로 계산하거나 변형해 얻는 값을, 조회를 빠르게 하려고 따로 저장해 둔 속성이다. 총주문금액은 주문상세의 금액을 더한 값이라 파생 속성이다. 정답은 ①번이다. 주문일자·배송지주소는 업무에서 바로 얻는 기본 속성이고, 주문번호는 업무 규칙에 따라 새로 만든 설계 속성이다. 파생 속성은 원래 값이 바뀔 때마다 함께 고쳐야 하므로 꼭 필요한 것만 둔다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "· 주문번호: 시스템이 날짜 + 일련번호로 붙인다.\n· 주문일자: 고객이 주문한 날이다.\n· 배송지주소: 고객이 주문서에 적은 주소다.\n· 총주문금액: 주문상세의 수량과 단가로 정해지며, 목록 화면을 빠르게 보여 주려고 주문에도 저장해 둔다."
      }
    ]
  },
  {
    "id": 10605,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 6,
    "title": "아래 ERD 에 표시된 식별자 ①②③④ 의 분류로 올바르게 짝지어진 것은? (IE 표기법)",
    "options": [
      "주식별자 - 보조식별자 - 인조식별자 - 복합식별자",
      "보조식별자 - 주식별자 - 복합식별자 - 인조식별자",
      "주식별자 - 보조식별자 - 복합식별자 - 인조식별자",
      "주식별자 - 인조식별자 - 복합식별자 - 보조식별자"
    ],
    "correctIndex": 2,
    "explanation": "① 부서번호는 부서를 대표하는 주식별자, ② 주민등록번호는 사원을 유일하게 구분할 수 있지만 대표로 쓰지 않는 보조식별자(AK)다. ③ 교육이력은 사원번호와 수강일자 두 속성을 묶어 주식별자로 쓰므로 복합식별자, ④ 주문번호는 원래 식별자(사원번호 + 주문일자 + 일련번호)가 복잡해 인위적으로 만든 인조식별자다. 따라서 '주식별자 - 보조식별자 - 복합식별자 - 인조식별자' 인 ③ 이 정답이다. ※ 복원 자료에는 ③ 을 본질식별자, ④ 를 복합식별자로 짝지어 SQL 전문가 가이드의 식별자 분류(주문번호 = 인조식별자 예시)와 맞지 않아, 가이드 기준으로 ERD 와 보기를 정리했다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원·교육이력·구매신청",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    사원 ||--o{ 교육이력 : \"이수\"\n    사원 ||..o{ 구매신청 : \"신청\"\n    부서 {\n        string 부서번호 PK \"①\"\n    }\n    사원 {\n        string 사원번호 PK\n        string 부서번호 FK\n        string 주민등록번호 \"② AK1_1\"\n    }\n    교육이력 {\n        string 사원번호 PK,FK \"③\"\n        string 수강일자 PK \"③\"\n    }\n    구매신청 {\n        string 주문번호 PK \"④\"\n        string 사원번호 FK\n        string 주문일자\n    }"
      }
    ]
  },
  {
    "id": 10606,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 7,
    "title": "주문 엔터티를 설계하고 있다. 아래 후보 중 주문의 속성이 아니라 별도 엔터티로 관리해야 하는 것은?",
    "options": [
      "주문일자",
      "배송지",
      "주문금액",
      "결제수단코드"
    ],
    "correctIndex": 1,
    "explanation": "속성은 인스턴스마다 값 하나를 갖는, 더 나누지 않는 단위다. 배송지는 한 주문에 여러 개가 있을 수 있고, 각각 받는 사람·주소·연락처·상태라는 자기 속성을 가진다. 이렇게 여러 건이면서 스스로 설명할 속성을 가지면 속성이 아니라 엔터티(주문배송지)로 떼어 주문과 1:M 으로 이어야 한다. 정답은 ②번이다. 주문일자·주문금액·결제수단코드는 주문 한 건에 값이 하나씩이라 주문의 속성으로 충분하다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "업무 조건: 선물 주문은 한 주문을 여러 곳으로 나눠 보낼 수 있고, 배송지마다 받는 사람·주소·연락처·배송 상태를 따로 관리한다."
      }
    ]
  },
  {
    "id": 10607,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 8,
    "title": "아래 수강 테이블의 주식별자 후보 중 유일성은 만족하지만 최소성을 만족하지 못하는 것은?",
    "options": [
      "학번 + 과목코드",
      "학번 + 과목코드 + 학기 + 성적",
      "학번 + 과목코드 + 학기",
      "학번 + 학기"
    ],
    "correctIndex": 1,
    "explanation": "유일성은 모든 행을 구별할 수 있는지, 최소성은 그 가운데 하나라도 빼면 구별이 안 되는 최소 조합인지를 본다. 학번 + 과목코드 는 101 의 DB 재수강 때문에, 학번 + 학기 는 101 의 2025-2 두 과목 때문에 겹쳐 유일성부터 깨진다. 학번 + 과목코드 + 학기 는 업무 규칙상 겹치지 않고 셋 중 하나라도 빼면 겹치므로 둘 다 만족한다. 여기에 성적을 더한 조합은 여전히 유일하지만 성적을 빼도 구별되므로 최소성을 어긴다. 정답은 ②번이다. ①·④ 는 유일성을 만족하지 못하고, ③ 은 두 조건을 모두 만족한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "수강",
        "headers": [
          "학번",
          "과목코드",
          "학기",
          "성적"
        ],
        "rows": [
          [
            "101",
            "DB",
            "2025-1",
            "C"
          ],
          [
            "101",
            "DB",
            "2025-2",
            "A"
          ],
          [
            "101",
            "SQL",
            "2025-2",
            "B"
          ],
          [
            "102",
            "DB",
            "2025-1",
            "B"
          ]
        ]
      },
      {
        "type": "text",
        "content": "한 학생은 같은 학기에 같은 과목을 한 번만 듣는다. 재수강은 다른 학기에 한다."
      }
    ]
  },
  {
    "id": 10608,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 9,
    "title": "아래 ERD 의 관계 차수(Cardinality)와 관계 선택 사양(Optionality)을 올바르게 읽은 것은? (IE 표기법)",
    "options": [
      "부서와 사원은 1:M 관계이며, 소속 사원이 한 명도 없는 부서는 존재할 수 없다.",
      "사원은 반드시 하나의 부서에 소속되어야 한다.",
      "사원과 프로젝트는 프로젝트참여를 통해 M:N 관계를 이루며, 참여 사원이 한 명도 없는 프로젝트는 존재할 수 없다.",
      "프로젝트참여 한 건은 여러 사원과 연결될 수 있다."
    ],
    "correctIndex": 2,
    "explanation": "관계선 끝의 기호는 그 끝에 붙은 엔터티가 상대 한 건당 몇 개인지를 나타낸다. 세로선(|)은 반드시, 동그라미(o)는 없어도 됨, 까마귀발은 여러 개라는 뜻이다. 프로젝트와 프로젝트참여 사이에서 프로젝트참여 쪽 끝이 |{ 라 프로젝트마다 참여 행이 하나 이상 있어야 하고, 사원과 프로젝트참여 사이에서 프로젝트참여 쪽 끝이 o{ 라 사원 한 명은 여러 프로젝트에 참여할 수 있다. 프로젝트참여가 두 관계를 이어 주므로 사원과 프로젝트는 M:N 이고, 참여 사원이 없는 프로젝트는 있을 수 없다. 정답은 ③번이다. ① 부서와 사원 사이에서 사원 쪽 끝이 o{ 라 사원이 한 명도 없는 부서도 있을 수 있다. ② 같은 관계에서 부서 쪽 끝이 |o 라 사원 한 명에 부서가 0개 또는 1개이므로, 부서가 없는 사원도 있을 수 있다. ④ 사원과 프로젝트참여 사이에서 사원 쪽 끝이 || 라 프로젝트참여 한 건은 사원 정확히 한 명과 연결된다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원·프로젝트·프로젝트참여 ERD",
        "mermaid": "erDiagram\n    부서 |o..o{ 사원 : \"소속\"\n    부서 ||..o{ 프로젝트 : \"주관\"\n    사원 ||--o{ 프로젝트참여 : \"참여\"\n    프로젝트 ||--|{ 프로젝트참여 : \"배정\"\n    부서 {\n        string 부서코드 PK\n        string 부서명\n    }\n    사원 {\n        string 사원번호 PK\n        string 사원명\n        string 부서코드 FK\n    }\n    프로젝트 {\n        string 프로젝트번호 PK\n        string 프로젝트명\n        string 주관부서코드 FK\n    }\n    프로젝트참여 {\n        string 사원번호 PK,FK\n        string 프로젝트번호 PK,FK\n        string 역할\n    }"
      }
    ]
  },
  {
    "id": 10609,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "1과목",
    "number": 10,
    "title": "아래 ERD 를 테이블로 구현할 때의 설명으로 옳지 않은 것은?",
    "options": [
      "계정그룹 하나는 계정을 여러 개 가질 수도, 하나도 갖지 않을 수도 있다.",
      "계정.그룹ID 는 NOT NULL 외래키로 만들어야 한다.",
      "그룹이 없는 계정까지 그룹명과 함께 보려면 계정 기준 LEFT OUTER JOIN 이 필요하다.",
      "그룹ID 를 비운 채 계정을 INSERT 해도 외래키 오류가 나지 않는다."
    ],
    "correctIndex": 1,
    "explanation": "계정그룹 쪽 끝의 |o 는 계정 한 건에 계정그룹이 0개 또는 1개라는 뜻이다. 계정은 그룹 없이도 있을 수 있으므로 계정.그룹ID 는 NULL 을 허용해야 한다. NOT NULL 로 만들라는 ② 가 옳지 않다. 정답은 ②번이다. ① 계정 쪽 끝의 o{ 는 0개 이상이다. ③ INNER JOIN 은 그룹ID 가 NULL 인 계정을 빼므로 계정 기준 LEFT OUTER JOIN 을 써야 한다. ④ 외래키 칼럼이 NULL 이면 참조 검사를 하지 않아 오류가 나지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "계정그룹-계정 ERD",
        "mermaid": "erDiagram\n    계정그룹 |o..o{ 계정 : \"포함\"\n    계정그룹 {\n        string 그룹ID PK\n        string 그룹명\n    }\n    계정 {\n        string 계정ID PK\n        string 그룹ID FK\n    }"
      }
    ]
  },
  {
    "id": 10610,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 11,
    "title": "아래 선수 테이블에서 WHERE 조건 ㉠~㉣ 을 각각 적용했을 때 조회되는 행 수를 차례대로 나열한 것은? (Oracle 기준)",
    "options": [
      "2, 3, 5, 3",
      "2, 3, 4, 3",
      "2, 2, 5, 2",
      "2, 2, 4, 3"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 은 185 이상이라 190, 185 의 2행이다. ㉡ 은 '185 미만이 아니다' 이지만, 키가 NULL 인 라 는 키 < 185 가 UNKNOWN 이고 NOT UNKNOWN 도 UNKNOWN 이라 빠진다. 그래서 ㉠ 과 같은 2행이다. ㉢ 은 모든 값이 둘 중 하나에는 걸릴 것 같지만, NULL 은 두 비교가 모두 UNKNOWN 이라 빠지고 4행이다. ㉣ 은 NULL 을 0 으로 바꾼 뒤 비교하므로 라 가 포함되어 180, 0(라), 175 의 3행이다. 정답은 ④번이다. ① 과 ② 는 NOT 을 붙이면 NULL 행도 돌아온다고 본 것이고, ① 과 ③ 은 ㉢ 이 모든 행을 낸다고 본 것이다. ③ 은 ㉣ 에서도 NULL 이 빠진다고 보았다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "선수",
        "headers": [
          "이름",
          "키"
        ],
        "rows": [
          [
            "가",
            "190"
          ],
          [
            "나",
            "185"
          ],
          [
            "다",
            "180"
          ],
          [
            "라",
            "NULL"
          ],
          [
            "마",
            "175"
          ]
        ]
      },
      {
        "type": "text",
        "content": "㉠ WHERE 키 >= 185\n㉡ WHERE NOT (키 < 185)\n㉢ WHERE 키 >= 185 OR 키 < 185\n㉣ WHERE NVL(키, 0) < 185"
      }
    ]
  },
  {
    "id": 10611,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 12,
    "title": "아래 SQL ㉠~㉣ 중 별칭 연봉 을 써도 오류 없이 실행되는 것만 모두 고른 것은? (Oracle 19c 기준)",
    "options": [
      "㉠, ㉡",
      "㉡, ㉢",
      "㉡, ㉢, ㉣",
      "㉡"
    ],
    "correctIndex": 3,
    "explanation": "SELECT 문은 FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY 순서로 처리되고, 별칭은 SELECT 단계에서 생긴다. 그래서 SELECT 보다 먼저 처리되는 WHERE(㉠)·GROUP BY(㉢)·HAVING(㉣)에서는 별칭 연봉 을 알 수 없어 오류가 나고, SELECT 뒤에 처리되는 ORDER BY(㉡)에서만 쓸 수 있다. 정답은 ④번이다. 별칭 대신 급여 * 12 를 그대로 쓰면 WHERE 에서도 쓸 수 있다. ①·②·③ 은 SELECT 보다 먼저 처리되는 절에서도 별칭을 쓸 수 있다고 본 것이다(PostgreSQL 은 GROUP BY 의 별칭을 허용해 결과가 다르다).",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 부서, 급여 * 12 AS 연봉\nFROM   사원\nWHERE  연봉 > 3000;\n-- ㉡\nSELECT 부서, 급여 * 12 AS 연봉\nFROM   사원\nORDER  BY 연봉 DESC;\n-- ㉢\nSELECT 부서, 급여 * 12 AS 연봉\nFROM   사원\nGROUP  BY 부서, 연봉;\n-- ㉣\nSELECT 부서, 급여 * 12 AS 연봉\nFROM   사원\nHAVING 연봉 > 0;"
      }
    ]
  },
  {
    "id": 10612,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 13,
    "title": "아래 세 테이블에서 출연료가 8,888 이상인 출연의 영화명, 배우명, 출연료를 조회하는 SQL 로 옳은 것은?",
    "options": [
      "SELECT 출연.영화명, 영화.배우명,\n       출연.출연료\nFROM   배우, 영화, 출연\nWHERE  출연.출연료 >= 8888\nAND    출연.영화번호 = 영화.영화번호\nAND    출연.배우번호 = 배우.배우번호;",
      "SELECT 영화.영화명, 배우.배우명,\n       출연료\nFROM   배우, 영화, 출연\nWHERE  출연료 > 8888\nAND    출연.영화번호 = 영화.영화번호\nAND    출연.배우번호 = 배우.배우번호;",
      "SELECT 영화.영화명, 배우.배우명,\n       출연료\nFROM   배우, 영화, 출연\nWHERE  출연료 >= 8888\nAND    영화.영화번호 = 출연.영화번호;",
      "SELECT 영화.영화명, 배우.배우명,\n       출연료\nFROM   배우, 영화, 출연\nWHERE  출연료 >= 8888\nAND    출연.영화번호 = 영화.영화번호\nAND    출연.배우번호 = 배우.배우번호;"
    ],
    "correctIndex": 3,
    "explanation": "조회 결과는 출연료 9000 인 (하늘, 김)과 8888 인 (하늘, 이)의 2 행이어야 한다. ④ 는 영화명은 영화, 배우명은 배우, 출연료는 출연에서 가져오고, 출연–영화와 출연–배우 조인 조건을 모두 썼으며 '8,888 이상' 을 >= 로 표현해 이 2 행을 돌려준다. 정답은 ④번이다. ① 의 출연.영화명 은 출연 테이블에 없는 칼럼이라 오류다. ② 는 > 라서 출연료가 정확히 8888 인 (하늘, 이)가 빠진다. ③ 은 출연–배우 조인 조건이 없어 조건을 만족하는 출연 2 행이 배우 3 명과 모두 이어진다(카티션 곱, 6 행).",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "배우",
        "headers": [
          "배우번호",
          "배우명",
          "성별"
        ],
        "rows": [
          [
            "1",
            "김",
            "남"
          ],
          [
            "2",
            "이",
            "여"
          ],
          [
            "3",
            "박",
            "남"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "영화",
        "headers": [
          "영화번호",
          "영화명",
          "제작년도"
        ],
        "rows": [
          [
            "10",
            "하늘",
            "2020"
          ],
          [
            "20",
            "바다",
            "2022"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "출연",
        "headers": [
          "배우번호",
          "영화번호",
          "출연료"
        ],
        "rows": [
          [
            "1",
            "10",
            "9000"
          ],
          [
            "2",
            "10",
            "8888"
          ],
          [
            "3",
            "20",
            "5000"
          ],
          [
            "1",
            "20",
            "8887"
          ]
        ]
      }
    ]
  },
  {
    "id": 10613,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 14,
    "title": "아래 사원 테이블에 SQL 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 1,
    "explanation": "인라인 뷰 X 는 GROUP BY 가 아니라 윈도우 함수라 행을 줄이지 않고, 사원마다 자기 부서의 최고 연봉을 붙인다. 부서별 최고 연봉은 100 이 3000, 200 이 4500, 300 이 4500, 400 이 NULL 이다(값이 NULL 뿐이면 MAX 도 NULL). 바깥에서 자기 연봉이 부서 최고 연봉과 같은 사원만 남긴다. 100 의 강감찬, 200 의 김유신·김선달(동점 둘 다), 300 의 변사또가 남는다. 400 의 임꺽정은 NULL = NULL 이 참이 아니라 빠진다. 결과 4건이다(②). ① 3건은 동점자 중 한 명만 남긴다고 본 값, ③ 5건은 NULL 끼리 같다고 보고 임꺽정을 넣은 값, ④ 8건은 윈도우 함수 결과로 거르지 않은 전체 행 수다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원 테이블",
        "headers": [
          "사원ID",
          "부서ID",
          "사원명",
          "연봉"
        ],
        "rows": [
          [
            "001",
            "100",
            "홍길동",
            "2500"
          ],
          [
            "002",
            "100",
            "강감찬",
            "3000"
          ],
          [
            "003",
            "200",
            "김유신",
            "4500"
          ],
          [
            "004",
            "200",
            "김선달",
            "4500"
          ],
          [
            "005",
            "200",
            "유학생",
            "2500"
          ],
          [
            "006",
            "300",
            "변사또",
            "4500"
          ],
          [
            "007",
            "300",
            "박문수",
            "3000"
          ],
          [
            "008",
            "400",
            "임꺽정",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT Y.*\nFROM   (SELECT 사원ID,\n               MAX(연봉) OVER (\n                 PARTITION BY 부서ID)\n               AS 최고연봉\n        FROM   사원) X,\n       사원 Y\nWHERE  X.사원ID = Y.사원ID\nAND    X.최고연봉 = Y.연봉;"
      }
    ],
    "optionReferences": [
      [
        {
          "type": "table",
          "headers": [
            "사원ID",
            "부서ID",
            "사원명",
            "연봉"
          ],
          "rows": [
            [
              "002",
              "100",
              "강감찬",
              "3000"
            ],
            [
              "003",
              "200",
              "김유신",
              "4500"
            ],
            [
              "006",
              "300",
              "변사또",
              "4500"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "사원ID",
            "부서ID",
            "사원명",
            "연봉"
          ],
          "rows": [
            [
              "001",
              "100",
              "홍길동",
              "2500"
            ],
            [
              "005",
              "200",
              "유학생",
              "2500"
            ],
            [
              "007",
              "300",
              "박문수",
              "3000"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "사원ID",
            "부서ID",
            "사원명",
            "연봉"
          ],
          "rows": [
            [
              "003",
              "200",
              "김유신",
              "4500"
            ],
            [
              "006",
              "300",
              "변사또",
              "4500"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "사원ID",
            "부서ID",
            "사원명",
            "연봉"
          ],
          "rows": [
            [
              "003",
              "200",
              "김유신",
              "4500"
            ]
          ]
        }
      ]
    ]
  },
  {
    "id": 10614,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 15,
    "title": "아래 상품 테이블에 대한 WINDOW FUNCTION SQL 에 대한 설명으로 옳은 것은?",
    "options": [
      "GROUP BY 와 함께 사용했으므로 오류가 발생한다.",
      "ORDER BY 에 집계 함수를 사용해 오류가 발생한다.",
      "상품분류코드별 평균 상품가격을 서로 비교하여 -10,000 ~ +10,000 범위 내 상품분류코드 개수를 센다.",
      "전체 상품의 평균 상품가격을 서로 비교하여 -10,000 ~ +10,000 범위 내 상품 개수를 센다."
    ],
    "correctIndex": 2,
    "explanation": "이 SQL은 GROUP BY 상품분류코드로 분류별 평균 상품가격을 만든 뒤, 그 결과 행에 대해 윈도우 함수를 적용한다. OVER(ORDER BY AVG(상품가격) RANGE BETWEEN 10000 PRECEDING AND 10000 FOLLOWING)은 GROUP BY로 만들어진 각 행(상품분류코드)을 평균 상품가격으로 정렬한 뒤, 현재 분류의 평균을 기준으로 ±10,000 범위 내에 들어오는 상품분류코드 행의 개수를 센다. 즉 \"비슷한 평균가를 가진 분류가 몇 개인가\"를 반환하므로 ③번이 정답이다. ①·②는 GROUP BY와 윈도우 함수 결합이 정상 동작하지 않는다는 오해이고, ④는 상품 개별이 아닌 \"상품분류코드\" 단위로 비교한다는 점을 놓친 보기이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "상품 테이블",
        "headers": [
          "상품ID",
          "상품분류코드",
          "상품가격"
        ],
        "rows": [
          [
            "P001",
            "C01",
            "10000"
          ],
          [
            "P002",
            "C01",
            "12000"
          ],
          [
            "P003",
            "C02",
            "25000"
          ],
          [
            "P004",
            "C02",
            "27000"
          ],
          [
            "P005",
            "C03",
            "50000"
          ],
          [
            "P006",
            "C03",
            "55000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 상품분류코드,\n       AVG(상품가격) AS 상품가격,\n       COUNT(*) OVER(\n         ORDER BY AVG(상품가격)\n         RANGE BETWEEN 10000 PRECEDING\n               AND 10000 FOLLOWING)\n       AS 유사개수\nFROM   상품\nGROUP BY 상품분류코드;"
      }
    ]
  },
  {
    "id": 10615,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 16,
    "title": "아래 SQL 의 결과로 가장 적절한 것은?",
    "options": [
      "B 300 / A 200 / C 100 / A 50",
      "A 200 / A 50 / B 300 / C 100",
      "A 50 / C 100 / A 200 / B 300",
      "B 300 / A 200 / A 50 / C 100"
    ],
    "correctIndex": 1,
    "explanation": "첫 정렬 키 CASE 식은 ID = 'A' 면 1, 나머지는 2 라서 A 행들이 먼저 나온다. 같은 키 안에서는 AMT DESC 로 정렬하므로 A 200, A 50, 그다음 B 300, C 100 순이다(②). ① 은 CASE 키를 빼고 AMT 내림차순으로만 정렬한 순서, ③ 은 AMT 오름차순 순서이고, ④ 는 A 행이 먼저 나와야 한다는 첫 번째 정렬 키와 맞지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "ID",
          "AMT"
        ],
        "rows": [
          [
            "A",
            "50"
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
          ]
        ],
        "caption": "TBL 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT ID, AMT\nFROM   TBL\nORDER BY (CASE WHEN ID = 'A' THEN 1\n               ELSE 2 END),\n         AMT DESC;"
      }
    ]
  },
  {
    "id": 10616,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 17,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "2, -5, 5, 4.57",
      "-1, -5, 0, 4.57",
      "2, -4, 10, 4.56",
      "-1, -4, 0, 4.56"
    ],
    "correctIndex": 3,
    "explanation": "MOD 의 나머지는 나누어지는 수(-7)의 부호를 따른다. -7 = 3 × (-2) + (-1) 이라 A 는 -1 이다. CEIL 은 그 값 이상인 가장 작은 정수라 -4.1 은 -4 로 올라간다. ROUND 의 두 번째 인자 -1 은 십의 자리로 반올림하라는 뜻이라 4.567 은 0 이 된다. TRUNC(4.567, 2) 는 소수 둘째 자리 아래를 버려 4.56 이다. 정답은 ④번이다. ① 은 나머지를 늘 양수로 보고 -1 을 일의 자리로 읽은 것, ② 는 CEIL 을 0 에서 먼 쪽으로 올리고 TRUNC 를 반올림처럼 본 것, ③ 은 십의 자리 반올림을 10 으로 올린 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT MOD(-7, 3)         AS A,\n       CEIL(-4.1)         AS B,\n       ROUND(4.567, -1)   AS C,\n       TRUNC(4.567, 2)    AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10617,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 18,
    "title": "T 테이블에 칼럼 C 가 없을 때, 아래 ㉠~㉣ 중 오류가 발생하는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉡",
      "㉡, ㉣",
      "㉠, ㉡",
      "㉢, ㉣"
    ],
    "correctIndex": 1,
    "explanation": "Oracle 에서 칼럼은 ALTER TABLE … ADD (칼럼 타입 …) 으로 추가하고, DEFAULT 도 함께 줄 수 있다(㉠). 괄호 안에 여러 칼럼을 한 번에 추가할 수도 있다(㉢). ADD 뒤에 COLUMN 키워드를 쓰는 ㉡ 은 SQL Server·PostgreSQL 방식이라 Oracle 에서는 오류다. MODIFY 는 있는 칼럼을 바꾸는 명령이라, 없는 칼럼 C 를 MODIFY 하는 ㉣ 도 오류다. 정답은 ②번이다. ① 은 없는 칼럼도 MODIFY 로 만들 수 있다고 본 것, ③ 은 ADD 에 DEFAULT 를 줄 수 없다고 본 것, ④ 는 여러 칼럼을 한 번에 추가할 수 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nALTER TABLE T\n  ADD (C DATE DEFAULT SYSDATE);\n-- ㉡\nALTER TABLE T ADD COLUMN C DATE;\n-- ㉢\nALTER TABLE T\n  ADD (C1 NUMBER, C2 VARCHAR2(10));\n-- ㉣\nALTER TABLE T MODIFY (C DATE);"
      }
    ]
  },
  {
    "id": 10618,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 19,
    "title": "아래 사원 테이블에 대한 SQL ㉠, ㉡ 의 결과 행 수로 옳은 것은?",
    "options": [
      "3, 3",
      "4, 4",
      "4, 3",
      "3, 4"
    ],
    "correctIndex": 3,
    "explanation": "서브쿼리가 돌려주는 부서별 최고 급여는 (10, 500), (20, 400), (30, 500) 이다. ㉠ 은 다중 칼럼 서브쿼리라 부서와 급여를 한 쌍으로 비교한다. 김(10, 500), 최(20, 400), 정(30, 500) 만 맞아 3행이다. ㉡ 은 부서와 급여를 따로 비교해서, 급여가 최고 급여 목록 {500, 400} 중 하나이기만 하면 통과한다. 그래서 10번 부서의 최고는 아니지만 400 을 받는 이까지 들어와 4행이 된다. 정답은 ④번이다. ① 은 두 방식이 같다고 본 것, ② 는 ㉠ 도 따로 비교한다고 본 것, ③ 은 두 결과를 바꿔 본 것이다.",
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
            "10",
            "500"
          ],
          [
            "이",
            "10",
            "400"
          ],
          [
            "박",
            "20",
            "300"
          ],
          [
            "최",
            "20",
            "400"
          ],
          [
            "정",
            "30",
            "500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름 FROM 사원\nWHERE  (부서, 급여) IN\n       (SELECT 부서, MAX(급여)\n        FROM   사원\n        GROUP  BY 부서);\n-- ㉡\nSELECT 이름 FROM 사원\nWHERE  부서 IN (SELECT 부서\n               FROM   사원\n               GROUP  BY 부서)\nAND    급여 IN (SELECT MAX(급여)\n               FROM   사원\n               GROUP  BY 부서);"
      }
    ]
  },
  {
    "id": 10619,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 20,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준, 날짜 언어는 영어, 2023-06-10 은 토요일)",
    "options": [
      "6, JUNE, SAT, 4",
      "06, JUN, SA, 4",
      "06, JUN, SAT, 4",
      "06, JUN, SAT, 9"
    ],
    "correctIndex": 3,
    "explanation": "MM 은 두 자리 월이라 '06', MON 은 세 글자 약칭이라 'JUN', DY 는 요일 약칭이라 'SAT' 다. MONTH 는 월 이름 전체를 쓰되, 가장 긴 월 이름(SEPTEMBER, 9글자)에 맞춰 뒤를 공백으로 채운다. 그래서 'JUNE' 뒤에 공백 5개가 붙어 LENGTH 는 9 다. 공백 없이 쓰려면 'FMMONTH' 처럼 FM 을 붙인다. 정답은 ④번이다. ① 은 MM 을 한 자리로, MON 을 전체 이름으로 본 것, ② 는 DY 를 두 글자로 본 것, ③ 은 MONTH 의 공백 채우기를 놓친 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  TO_CHAR(D, 'MM')          AS A,\n  TO_CHAR(D, 'MON')         AS B,\n  TO_CHAR(D, 'DY')          AS C,\n  LENGTH(TO_CHAR(D, 'MONTH')) AS D\nFROM (SELECT TO_DATE('2023-06-10',\n        'YYYY-MM-DD') AS D FROM DUAL);"
      }
    ]
  },
  {
    "id": 10620,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 21,
    "title": "아래 EMP 테이블에 대한 ㉠~㉣ 의 결과 행 수를 차례로 나열한 것은? (Oracle 기준, HIRE_DT 는 DATE 타입으로 시각까지 저장)",
    "options": [
      "2, 2, 5, 5",
      "3, 2, 5, 5",
      "3, 2, 4, 5",
      "3, 2, 4, 6"
    ],
    "correctIndex": 2,
    "explanation": "DATE '2025-10-22' 는 그날 0시 0분 0초다. ㉠ 의 BETWEEN 은 양 끝을 포함하므로 10-21 0시(7002), 18시 45분(7003), 10-22 0시(7004)까지 3행이다. ㉡ 은 시각을 잘라 날짜만 비교하므로 10-21 의 두 행이다. ㉢ 의 LAST_DAY(DATE '2025-10-01') 은 2025-10-31 0시라, 그날 23시 59분 59초인 7005 는 빠지고 7001~7004 4행이다. ㉣ 은 11-01 0시 미만이므로 10월 전체인 7001~7005 5행이다. 정답은 ③번이다. ① 은 BETWEEN 이 끝 날짜 0시를 빼고, LAST_DAY 가 그날 끝까지 포함한다고 본 값이다. ② 는 LAST_DAY 를 10-31 23시 59분 59초로 본 값이다. ④ 는 < 를 <= 처럼 보고 11-01 0시(7006)까지 넣은 값이다. 한 달 범위는 ㉣ 처럼 '다음 달 1일 미만' 으로 쓰는 것이 안전하다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "HIRE_DT"
        ],
        "rows": [
          [
            "7001",
            "2025-10-20 17:30:00"
          ],
          [
            "7002",
            "2025-10-21 00:00:00"
          ],
          [
            "7003",
            "2025-10-21 18:45:00"
          ],
          [
            "7004",
            "2025-10-22 00:00:00"
          ],
          [
            "7005",
            "2025-10-31 23:59:59"
          ],
          [
            "7006",
            "2025-11-01 00:00:00"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   EMP\nWHERE  HIRE_DT\n       BETWEEN DATE '2025-10-21'\n           AND DATE '2025-10-22';\n-- ㉡\nSELECT *\nFROM   EMP\nWHERE  TRUNC(HIRE_DT)\n       = DATE '2025-10-21';\n-- ㉢\nSELECT *\nFROM   EMP\nWHERE  HIRE_DT >= DATE '2025-10-01'\nAND    HIRE_DT <= LAST_DAY(\n         DATE '2025-10-01');\n-- ㉣\nSELECT *\nFROM   EMP\nWHERE  HIRE_DT >= DATE '2025-10-01'\nAND    HIRE_DT < ADD_MONTHS(\n         DATE '2025-10-01', 1);"
      }
    ]
  },
  {
    "id": 10621,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 22,
    "title": "아래 사원 테이블에 대한 DENSE_RANK·RANK·FIRST_VALUE 결과로 옳은 것은?",
    "options": [
      "DENSE_RANK: 1, 2, 3, 4 (모두 다른 순위)",
      "RANK: 1, 4, 4, 4 (마지막 동순위 끝 처리)",
      "FIRST_VALUE: 2000 (각 행 모두)",
      "모두 다른 값"
    ],
    "correctIndex": 2,
    "explanation": "SAL 을 내림차순으로 놓으면 2000, 1500, 1500, 1500 이다. 1500 세 행은 동순위라 RANK 와 DENSE_RANK 모두 1, 2, 2, 2 가 된다. 동순위 뒤에 오는 행이 없으니 RANK 가 순위를 건너뛰는 차이도 드러나지 않는다. 그래서 ① 의 1, 2, 3, 4 와 ② 의 1, 4, 4, 4 는 틀렸다. FIRST_VALUE 는 정렬된 윈도우의 첫 행 값인 2000 을 모든 행에 똑같이 돌려주므로 ③ 이 옳다. RNK 와 D_RNK 가 같은 값이므로 ④ 도 틀렸다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "EMPNO",
          "ENAME",
          "SAL"
        ],
        "rows": [
          [
            "7001",
            "김",
            "2000"
          ],
          [
            "7002",
            "이",
            "1500"
          ],
          [
            "7003",
            "박",
            "1500"
          ],
          [
            "7004",
            "최",
            "1500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SAL,\n       RANK() OVER\n         (ORDER BY SAL DESC) AS RNK,\n       DENSE_RANK() OVER\n         (ORDER BY SAL DESC) AS D_RNK,\n       FIRST_VALUE(SAL) OVER\n         (ORDER BY SAL DESC) AS FV\nFROM   사원;"
      }
    ]
  },
  {
    "id": 10622,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 23,
    "title": "잔액이 100 으로 COMMIT 된 계좌에 두 트랜잭션이 아래 순서로 작업한다. T1 이 READ COMMITTED 일 때 ③·⑤ 의 조회 값과, T1 이 SERIALIZABLE 일 때 ⑤ 의 조회 값을 차례대로 나열한 것은? (Oracle 기준)",
    "options": [
      "50, 50, 50",
      "100, 50, 50",
      "100, 50, 100",
      "50, 50, 100"
    ],
    "correctIndex": 2,
    "explanation": "Oracle 은 COMMIT 되지 않은 변경을 다른 트랜잭션에 보여 주지 않는다(Dirty Read 없음). 그래서 ③ 은 어느 격리 수준에서든 100 이다. READ COMMITTED 는 문장을 실행하는 시점에 COMMIT 된 값을 읽는다. ④ 에서 T2 가 COMMIT 했으므로 ⑤ 는 50 이다. 같은 트랜잭션 안에서 같은 값을 두 번 읽었는데 결과가 달라지는 Non-Repeatable Read 다. SERIALIZABLE 은 트랜잭션이 시작된 시점(첫 조회)의 데이터를 끝까지 보므로 ⑤ 도 100 이다. 고립성(Isolation)을 가장 강하게 지키는 수준이다. 정답은 ③번이다. ① 과 ④ 는 COMMIT 전 값을 읽는 Dirty Read 가 일어난다고 본 것이고, ② 는 SERIALIZABLE 도 READ COMMITTED 처럼 새로 COMMIT 된 값을 읽는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "실행 순서",
        "headers": [
          "순서",
          "T1",
          "T2"
        ],
        "rows": [
          [
            "①",
            "조회 → 100",
            ""
          ],
          [
            "②",
            "",
            "50 으로 UPDATE"
          ],
          [
            "③",
            "조회",
            ""
          ],
          [
            "④",
            "",
            "COMMIT"
          ],
          [
            "⑤",
            "조회",
            ""
          ]
        ]
      }
    ]
  },
  {
    "id": 10623,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 24,
    "title": "아래 T 테이블에 대한 SQL 의 결과(SUM(A), SUM(B), COUNT(*))로 옳은 것은?",
    "options": [
      "18, 7, 2",
      "83, 45, 6",
      "53, 42, 4",
      "88, 55, 7"
    ],
    "correctIndex": 2,
    "explanation": "WHERE A >= B 가 참인 행만 남는다. (10, 5) 와 (8, 2) 는 A 가 크고, (20, 20) 과 (15, 15) 는 같아서 >= 를 만족한다. (5, 10) 은 거짓이고, A 나 B 가 NULL 인 (NULL, 3)·(30, NULL) 은 비교 결과가 UNKNOWN 이라 WHERE 를 통과하지 못한다. 남은 4행으로 SUM(A) = 10 + 20 + 15 + 8 = 53, SUM(B) = 5 + 20 + 15 + 2 = 42, COUNT(*) = 4 다(③). ① 은 >= 를 > 로 보고 같은 값 두 행을 뺀 값, ② 는 NULL 과의 비교도 통과한다고 보고 두 행을 더 넣은 값(SUM 은 NULL 을 빼고 더해 83, 45), ④ 는 WHERE 를 적용하지 않은 전체 합계다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "A",
          "B"
        ],
        "rows": [
          [
            "10",
            "5"
          ],
          [
            "20",
            "20"
          ],
          [
            "5",
            "10"
          ],
          [
            "NULL",
            "3"
          ],
          [
            "30",
            "NULL"
          ],
          [
            "15",
            "15"
          ],
          [
            "8",
            "2"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(A), SUM(B), COUNT(*)\nFROM   T\nWHERE  A >= B;"
      }
    ]
  },
  {
    "id": 10624,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 25,
    "title": "아래 테이블에 INSERT ㉠~㉤ 을 차례로 실행했을 때 성공하는 문장만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉠, ㉢",
      "㉠, ㉡, ㉢, ㉣",
      "㉠, ㉡, ㉢",
      "㉠, ㉢, ㉣"
    ],
    "correctIndex": 3,
    "explanation": "기본키는 UNIQUE 와 NOT NULL 을 함께 가지므로 ㉤ 처럼 ID 가 NULL 이면 실패한다. Oracle 의 복합 UNIQUE 는 칼럼이 모두 NULL 인 행은 검사하지 않지만, 일부만 NULL 이면 NULL 이 아닌 칼럼 값이 같은 행을 중복으로 본다. ㉠ (1, NULL) 은 처음이라 성공하고, ㉡ (1, NULL) 은 X 가 같고 Y 가 둘 다 NULL 이라 중복으로 실패한다. ㉢ 과 ㉣ 은 X, Y 가 모두 NULL 이라 몇 번이든 들어간다. 정답은 ④번이다. ① 은 모두 NULL 인 행도 한 번만 허용된다고 본 것이고, ② 는 NULL 이 하나라도 있으면 중복 검사를 하지 않는다고 본 것, ③ 은 거꾸로 일부 NULL 은 검사하지 않고 모두 NULL 인 행은 한 번만 허용한다고 본 것이다. 참고로 PostgreSQL 은 NULL 이 섞인 행을 서로 다른 값으로 보아 ㉡ 도 성공한다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE T (\n  ID NUMBER PRIMARY KEY,\n  X  NUMBER,\n  Y  NUMBER,\n  CONSTRAINT UQ UNIQUE (X, Y)\n);\n\n-- ㉠\nINSERT INTO T VALUES (1, 1, NULL);\n-- ㉡\nINSERT INTO T VALUES (2, 1, NULL);\n-- ㉢\nINSERT INTO T VALUES (3, NULL, NULL);\n-- ㉣\nINSERT INTO T VALUES (4, NULL, NULL);\n-- ㉤\nINSERT INTO T VALUES (NULL, 2, 2);"
      }
    ]
  },
  {
    "id": 10625,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 26,
    "title": "아래 T 테이블에 대한 NTILE(3) 함수 결과(GRP 컬럼, 위에서부터)로 옳은 것은?",
    "options": [
      "1, 1, 2, 2, 3, 3, 3",
      "1, 1, 1, 2, 2, 3, 3",
      "1, 1, 2, 2, 2, 3, 3",
      "1, 2, 3, 1, 2, 3, 1"
    ],
    "correctIndex": 1,
    "explanation": "NTILE(3) 은 정렬된 행을 3개 그룹으로 최대한 고르게 나누고, 나누어떨어지지 않는 나머지는 앞 그룹부터 한 행씩 더 준다. 7행 ÷ 3 = 2 나머지 1 이라 그룹 크기는 3, 2, 2 다. SAL 내림차순 800, 750, 700 이 1, 650, 600 이 2, 550, 500 이 3 이다(②). ① 은 나머지를 마지막 그룹에 준 결과, ③ 은 가운데 그룹에 준 결과, ④ 는 행마다 1, 2, 3 을 돌아가며 붙인 결과다. 표의 ID 순서가 아니라 SAL 내림차순으로 나눈다는 점도 함께 확인해야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "ID",
          "SAL"
        ],
        "rows": [
          [
            "1",
            "600"
          ],
          [
            "2",
            "800"
          ],
          [
            "3",
            "500"
          ],
          [
            "4",
            "750"
          ],
          [
            "5",
            "650"
          ],
          [
            "6",
            "550"
          ],
          [
            "7",
            "700"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID, SAL,\n       NTILE(3) OVER (\n         ORDER BY SAL DESC) AS GRP\nFROM   T\nORDER BY SAL DESC;"
      }
    ]
  },
  {
    "id": 10626,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 27,
    "title": "아래 T 테이블에 대한 SQL 중 결과 건수가 나머지와 다른 것은? (Oracle 기준, 표의 순서대로 읽힌다고 가정)",
    "options": [
      "SELECT * FROM T WHERE ROWNUM BETWEEN 2 AND 3;",
      "SELECT * FROM T WHERE ROWNUM < 3;",
      "SELECT * FROM (SELECT ROWNUM RN, ID FROM T) WHERE RN BETWEEN 2 AND 3;",
      "SELECT * FROM T WHERE ID > 3 AND ROWNUM <= 2;"
    ],
    "correctIndex": 0,
    "explanation": "ROWNUM 은 WHERE 조건을 통과한 행에 1부터 차례로 붙는다. ① 은 첫 행이 ROWNUM 1 이라 BETWEEN 2 AND 3 을 통과하지 못하고, 그 다음 행도 다시 1 이 되어 끝까지 한 행도 나오지 않는다(0건). 정답은 ①번이다. ② 는 ROWNUM 1, 2 두 건이다. ③ 은 인라인 뷰에서 ROWNUM 을 RN 이라는 일반 칼럼으로 먼저 굳혀 두었으므로 RN 2, 3 두 건이 나온다. ④ 는 ID > 3 을 통과한 4, 5 에 ROWNUM 1, 2 가 붙어 두 건이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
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
      }
    ]
  },
  {
    "id": 10627,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 28,
    "title": "아래 품목 테이블에 대한 SQL 수행 후 최종 COUNT 값은? (SQL Server 기준)",
    "options": [
      "0",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "SQL Server 에서는 BEGIN TRANSACTION 을 겹쳐 열어도, ROLLBACK 은 가장 바깥 트랜잭션이 시작된 시점까지 모두 취소한다. 그래서 두 번째 BEGIN TRANSACTION 뒤의 DELETE 와 세 번째 BEGIN TRANSACTION 뒤의 UPDATE 가 함께 취소되고, 앞에서 COMMIT 한 005 의 INSERT 만 남는다. 단가가 2000 인 행은 002·004·005 의 3건이다(③). ② 2 는 ROLLBACK 이 UPDATE 만 취소하고 002 삭제는 남는다고 본 값(004·005)이고, ④ 4 는 DELETE·UPDATE 가 모두 남는다고 본 값(001·003·004·005)이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "품목 테이블 (초기 상태)",
        "headers": [
          "품목ID",
          "단가"
        ],
        "rows": [
          [
            "001",
            "1000"
          ],
          [
            "002",
            "2000"
          ],
          [
            "003",
            "1000"
          ],
          [
            "004",
            "2000"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "CREATE TABLE 품목\n  (품목ID VARCHAR(3), 단가 NUMBER);\n-- 초기 데이터: 001 1000, 002 2000,\n--             003 1000, 004 2000\n\nBEGIN TRANSACTION;\nINSERT INTO 품목 VALUES ('005', 2000);\nCOMMIT;\n\nBEGIN TRANSACTION;\nDELETE FROM 품목 WHERE 품목ID = '002';\nBEGIN TRANSACTION;\nUPDATE 품목 SET 단가 = 2000\nWHERE 단가 = 1000;\nROLLBACK;\n\nSELECT COUNT(품목ID) FROM 품목\nWHERE 단가 = 2000;"
      }
    ]
  },
  {
    "id": 10628,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 29,
    "title": "아래 지역·매장·매출 테이블에 SQL ㉠, ㉡ 을 실행했을 때 ㉠ 의 행 수, ㉡ 의 행 수, ㉡ 에서 (부산, D) 행의 합계를 차례로 나열한 것은?",
    "options": [
      "6, 6, 0",
      "6, 7, NULL",
      "7, 7, NULL",
      "6, 7, 0"
    ],
    "correctIndex": 1,
    "explanation": "ROLLUP(지역명, 매장명) 은 매장별 행, 지역별 소계, 전체 합계를 만든다. ㉠ 은 INNER JOIN 이라 매출이 없는 D 가 빠져 매장 A·B·C 3행 + 지역 2행 + 합계 1행 = 6행이다. ㉡ 은 매출을 LEFT JOIN 해 D 도 남으므로 매장 4행 + 지역 2행 + 합계 1행 = 7행이다. D 의 금액은 모두 NULL 이라 SUM 도 0 이 아니라 NULL 이다. 정답은 ②번이다. 매출이 없는 매장(D)이 있으면 조인 방식에 따라 집계 결과가 달라진다. ① 은 LEFT JOIN 도 D 를 버린다고 본 것, ③ 은 INNER JOIN 에도 D 가 남는다고 본 것, ④ 는 NULL 만 더한 SUM 을 0 으로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "지역·매장·매출",
        "mermaid": "erDiagram\n    지역 ||..|{ 매장 : \"포함\"\n    매장 ||..o{ 매출 : \"발생\"\n    지역 {\n        int 지역ID PK\n        string 지역명\n    }\n    매장 {\n        int 매장ID PK\n        string 매장명\n        int 지역ID FK\n    }\n    매출 {\n        int 매출ID PK\n        int 매장ID FK\n        int 금액\n    }"
      },
      {
        "type": "table",
        "caption": "지역",
        "headers": [
          "지역ID",
          "지역명"
        ],
        "rows": [
          [
            "1",
            "서울"
          ],
          [
            "2",
            "부산"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "매장",
        "headers": [
          "매장ID",
          "매장명",
          "지역ID"
        ],
        "rows": [
          [
            "1",
            "A",
            "1"
          ],
          [
            "2",
            "B",
            "1"
          ],
          [
            "3",
            "C",
            "2"
          ],
          [
            "4",
            "D",
            "2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "매출",
        "headers": [
          "매장ID",
          "금액"
        ],
        "rows": [
          [
            "1",
            "10"
          ],
          [
            "1",
            "20"
          ],
          [
            "2",
            "30"
          ],
          [
            "3",
            "40"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT R.지역명, M.매장명, SUM(S.금액)\nFROM 지역 R\nJOIN 매장 M ON R.지역ID = M.지역ID\nJOIN 매출 S ON S.매장ID = M.매장ID\nGROUP BY ROLLUP(R.지역명, M.매장명);\n-- ㉡\nSELECT R.지역명, M.매장명, SUM(S.금액)\nFROM 지역 R\nJOIN 매장 M ON R.지역ID = M.지역ID\nLEFT JOIN 매출 S\n  ON S.매장ID = M.매장ID\nGROUP BY ROLLUP(R.지역명, M.매장명);"
      }
    ]
  },
  {
    "id": 10629,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 30,
    "title": "아래 SQL ㉠, ㉡, ㉢ 의 결과(COUNT(*))를 차례대로 나열한 것은? (Oracle 기준, T 는 ID 1, 2 의 두 행을 가진 테이블)",
    "options": [
      "3, 4, 2",
      "3, 6, 2",
      "3, 6, 4",
      "2, 4, 4"
    ],
    "correctIndex": 2,
    "explanation": "PRIOR 없이 CONNECT BY LEVEL <= n 만 쓰면 '앞 단계의 모든 행' 과 '테이블의 모든 행' 이 부모·자식으로 연결된다. ㉠ DUAL 은 한 행이라 단계마다 한 행씩 이어져 LEVEL 1, 2, 3 의 3행이 된다. 숫자 1~n 을 만드는 데 자주 쓰는 방법이다. ㉡ 은 T 가 두 행이다. LEVEL 1 에 2행이 있고, LEVEL 2 에서는 그 2행 각각에 T 의 2행이 모두 자식으로 붙어 2 × 2 = 4행이 생긴다. 합하면 6행이다. ㉢ 은 계층을 만든 뒤 WHERE 로 LEVEL 2 만 남기므로 4행이다. 정답은 ③번이다. ① 은 ㉡ 을 행 수 × 단계 수로 계산한 것이고, ② 는 ㉢ 에서 LEVEL 2 도 테이블 행 수만큼만 생긴다고 본 것, ④ 는 ㉠ 이 DUAL 한 행에서 LEVEL 1 을 빼고 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM DUAL\nCONNECT BY LEVEL <= 3;\n-- ㉡\nSELECT COUNT(*) FROM T\nCONNECT BY LEVEL <= 2;\n-- ㉢\nSELECT COUNT(*) FROM T\nWHERE LEVEL = 2\nCONNECT BY LEVEL <= 2;"
      }
    ]
  },
  {
    "id": 10630,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 31,
    "title": "아래 T 테이블에 대한 SQL 의 결과(A, B, C, D)로 옳은 것은?",
    "options": [
      "5, 3, 2, 3",
      "5, 5, 3, 3",
      "5, 3, 3, 4",
      "5, 3, 2, 2"
    ],
    "correctIndex": 0,
    "explanation": "COUNT(*) 는 NULL 행까지 모두 세어 5 다. COUNT(C1) 은 NULL 을 빼고 세어 3 이다. COUNT(DISTINCT C1) 도 NULL 을 빼고 서로 다른 값 '가', '나' 만 세어 2 다. D 는 NULL 이 '-' 로 바뀐 뒤 중복을 없애므로 '가', '나', '-' 세 값이 되어 3 이다. 정답은 ①번이다. ② 는 COUNT(칼럼) 도 NULL 을 센다고 본 것, ③ 은 DISTINCT 가 NULL 을 한 값으로 센다고 본 것, ④ 는 NVL 로 바뀐 '-' 두 개를 따로 센 것이다.",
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
            "가",
            "10"
          ],
          [
            "2",
            "가",
            "20"
          ],
          [
            "3",
            "NULL",
            "30"
          ],
          [
            "4",
            "나",
            "40"
          ],
          [
            "5",
            "NULL",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)              AS A,\n       COUNT(C1)             AS B,\n       COUNT(DISTINCT C1)    AS C,\n       COUNT(DISTINCT\n             NVL(C1, '-'))   AS D\nFROM   T;"
      }
    ]
  },
  {
    "id": 10631,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 32,
    "title": "아래 부서·사원·근태 테이블에서 SQL ㉠, ㉡ 을 차례로 실행했을 때 부서, 사원, 근태 테이블의 행 수로 옳은 것은? (실패한 문장은 그 문장만 취소된다)",
    "options": [
      "0, 0, 0",
      "1, 2, 1",
      "0, 0, 1",
      "1, 3, 1"
    ],
    "correctIndex": 1,
    "explanation": "㉠ 에서 D1 을 지우면 ON DELETE CASCADE 때문에 D1 소속 사원 1, 2 도 함께 지워야 한다. 그런데 사원 1 은 근태가 참조하고 있고, 근태 쪽 외래키에는 삭제 옵션이 없다. 자식이 남은 부모 행은 지울 수 없으므로 ㉠ 은 오류가 나고, 문장 전체가 취소되어 부서 D1 과 사원 1, 2 가 그대로 남는다. ㉡ 은 D2 를 지우면서 사원 3 을 함께 지운다. 사원 3 을 참조하는 근태가 없어 성공한다. 그래서 부서 1행(D1), 사원 2행(1, 2), 근태 1행이 남는다. 정답은 ②번이다. ① 은 CASCADE 가 근태까지 이어진다고 본 것이고, ③ 은 ㉠ 이 근태를 남긴 채 성공한다고 본 것, ④ 는 ㉡ 의 CASCADE 를 빠뜨린 것이다. 부서 테이블 자체를 DROP 할 때도 참조하는 외래키가 있으면 거부된다. Oracle 에서는 DROP TABLE 부서 CASCADE CONSTRAINTS 로 외래키 제약을 함께 지워야 한다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원·근태 ERD",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    사원 ||--o{ 근태 : \"기록\"\n    부서 {\n        string 부서코드 PK\n    }\n    사원 {\n        int 사번 PK\n        string 부서코드 FK\n    }\n    근태 {\n        int 사번 PK, FK\n        string 일자 PK\n    }"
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
        "caption": "근태",
        "headers": [
          "사번",
          "일자"
        ],
        "rows": [
          [
            "1",
            "11-03"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "CREATE TABLE 사원 (\n  사번     NUMBER PRIMARY KEY,\n  부서코드 VARCHAR2(5)\n    REFERENCES 부서(부서코드)\n    ON DELETE CASCADE);\nCREATE TABLE 근태 (\n  사번 NUMBER REFERENCES 사원(사번),\n  일자 VARCHAR2(5));\n-- ㉠\nDELETE FROM 부서\nWHERE  부서코드 = 'D1';\n-- ㉡\nDELETE FROM 부서\nWHERE  부서코드 = 'D2';"
      }
    ]
  },
  {
    "id": 10632,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 33,
    "title": "아래 판매 테이블에 SQL 을 실행했을 때 결과(출력 순서대로, '구분 합' 형식)로 옳은 것은? (Oracle 기준)",
    "options": [
      "대구 NULL, 부산 7, 서울 13, 미상 7, 미상 27",
      "대구 NULL, 부산 7, 서울 13, 합계 7, 합계 27",
      "대구 0, 부산 7, 서울 13, 미상 7, 합계 27",
      "대구 NULL, 부산 7, 서울 13, 미상 7, 합계 27"
    ],
    "correctIndex": 3,
    "explanation": "ROLLUP(지역) 은 지역별 행과 전체 합계 한 행을 만든다. 지역이 NULL 인 두 판매도 하나의 그룹(5 + 2 = 7)이 된다. GROUPING(지역) 은 전체 합계 행에서만 1 이다. 그래서 전체 합계 행은 '합계', 원래 지역이 NULL 인 그룹은 GROUPING 이 0 이라 NVL 로 '미상' 이 된다. 대구는 금액이 NULL 하나뿐이라 SUM 도 NULL 이다. 전체 합계는 10 + 5 + 7 + 3 + 2 = 27 이다. 정렬은 GROUPING 값(0 → 1) 다음 지역 오름차순이고, Oracle 은 NULL 을 가장 큰 값으로 보아 미상 그룹이 맨 뒤(합계 앞)에 온다. 정답은 ④번이다. ① 은 GROUPING 없이 NVL 만 쓴 것처럼 합계 행도 '미상' 으로 보았다. ② 는 지역이 NULL 인 그룹도 GROUPING 이 1 이라고 보았다. ③ 은 NULL 만 더한 SUM 을 0 으로 보았다. PostgreSQL 16 에서 실행한 결과도 같다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "판매",
        "headers": [
          "지역",
          "금액"
        ],
        "rows": [
          [
            "서울",
            "10"
          ],
          [
            "NULL",
            "5"
          ],
          [
            "부산",
            "7"
          ],
          [
            "서울",
            "3"
          ],
          [
            "NULL",
            "2"
          ],
          [
            "대구",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT CASE WHEN GROUPING(지역) = 1\n            THEN '합계'\n            ELSE NVL(지역, '미상')\n       END       AS 구분,\n       SUM(금액) AS 합\nFROM   판매\nGROUP  BY ROLLUP(지역)\nORDER  BY GROUPING(지역), 지역;"
      }
    ]
  },
  {
    "id": 10633,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 34,
    "title": "아래 성적 테이블에 SQL 을 실행했을 때 등급의 결과(점수 높은 순)로 옳은 것은?",
    "options": [
      "A, B, C, F",
      "A, B, C, NULL",
      "C, C, C, NULL",
      "C, C, C, F"
    ],
    "correctIndex": 3,
    "explanation": "검색 CASE 는 WHEN 을 위에서부터 차례로 검사하고, 처음 참이 된 WHEN 의 값을 돌려준 뒤 나머지는 보지 않는다. 95·85·72 는 모두 첫 조건 '>= 60' 에서 이미 참이라 C 가 되고, 아래의 B·A 조건까지 가지 못한다. 55 는 어느 WHEN 에도 맞지 않아 ELSE 의 F 다. 정답은 ④번이다. 그래서 범위 조건은 큰 값(>= 90)부터 적어야 한다. ① 은 가장 잘 맞는 조건을 골라 준다고 본 것, ②·③ 은 ELSE 가 있는데도 NULL 이 나온다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "성적",
        "headers": [
          "학번",
          "이름",
          "점수"
        ],
        "rows": [
          [
            "2101",
            "김",
            "95"
          ],
          [
            "2102",
            "이",
            "85"
          ],
          [
            "2103",
            "박",
            "72"
          ],
          [
            "2104",
            "최",
            "55"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름,\n       CASE WHEN 점수 >= 60 THEN 'C'\n            WHEN 점수 >= 80 THEN 'B'\n            WHEN 점수 >= 90 THEN 'A'\n            ELSE 'F'\n       END AS 등급\nFROM   성적\nORDER  BY 점수 DESC;"
      }
    ]
  },
  {
    "id": 10634,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 35,
    "title": "테이블 T(A, B, C) 에 아래처럼 뷰 V 를 만들었다. ㉠~㉢ 에 대한 답으로 옳은 것은? (Oracle 기준)",
    "options": [
      "2개 / CREATE OR REPLACE VIEW / 오류",
      "3개 / ALTER VIEW … AS / 오류",
      "2개 / ALTER VIEW … AS / A 만 보인다",
      "3개 / CREATE OR REPLACE VIEW / A 만 보인다"
    ],
    "correctIndex": 0,
    "explanation": "뷰는 만들 때의 SELECT 문 정의만 저장해 둔다. 그래서 T 에 칼럼이 늘어나도 V 는 정의대로 A, B 두 칼럼만 보여 준다(㉠). 뷰의 정의는 ALTER VIEW 로 바꿀 수 없고, CREATE OR REPLACE VIEW 로 다시 만들어야 한다(㉡). Oracle 의 ALTER VIEW 는 다시 컴파일하는 용도다. 뷰가 쓰는 칼럼 B 가 사라지면 V 는 사용할 수 없는 상태가 되어 조회하면 오류가 난다(㉢). 정답은 ①번이다. ② 와 ④ 는 뷰가 원래 테이블의 칼럼 추가를 따라간다고 본 것, ③ 은 남은 칼럼만 보여 준다고 본 것이다. PostgreSQL 은 뷰가 쓰는 칼럼을 아예 삭제하지 못하게 막는다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE VIEW V AS\n  SELECT A, B FROM T;"
      },
      {
        "type": "text",
        "content": "㉠ T 에 칼럼 D 를 추가한 뒤 SELECT * FROM V 의 칼럼 수는?\n㉡ V 가 C 도 보여 주도록 정의를 바꾸려면 어떤 명령을 쓰는가?\n㉢ T 에서 칼럼 B 를 삭제한 뒤 SELECT * FROM V 를 실행하면?"
      }
    ]
  },
  {
    "id": 10635,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 36,
    "title": "아래 A, B 테이블에 대해 SQL 의 빈칸에 UNION, UNION ALL, INTERSECT, MINUS 를 차례로 넣어 실행했을 때, 각 결과의 행 수로 옳은 것은? (Oracle 기준)",
    "options": [
      "UNION 5, UNION ALL 11, INTERSECT 3, MINUS 3",
      "UNION 7, UNION ALL 11, INTERSECT 2, MINUS 3",
      "UNION 5, UNION ALL 8, INTERSECT 3, MINUS 1",
      "UNION 5, UNION ALL 11, INTERSECT 3, MINUS 1"
    ],
    "correctIndex": 3,
    "explanation": "집합 연산자는 WHERE 의 비교와 달리 NULL 끼리를 같은 값으로 보고 중복을 제거한다. UNION 은 두 결과를 합친 뒤 중복을 없애 1, 2, 3, 4, NULL 의 5행이다. UNION ALL 은 중복을 그대로 두므로 6 + 5 = 11행이다. INTERSECT 는 양쪽에 모두 있는 값을 중복 없이 남겨 1, 3, NULL 의 3행이고, MINUS 는 A 에만 있는 값을 중복 없이 남겨 2 한 행이다. 정답은 ④번이다. ① 은 MINUS 가 A 의 중복을 남긴다고 보고(1, 2, NULL) 3으로 센 값, ② 는 NULL 끼리를 서로 다른 값으로 본 값(UNION 은 NULL 3개가 모두 남아 7, INTERSECT 는 NULL 이 빠져 2), ③ 은 UNION ALL 도 각 테이블 안의 중복을 먼저 없앤다고 본 값(4 + 4 = 8)이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "ID",
          "C1",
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
            "3",
            "라"
          ],
          [
            "5",
            "NULL",
            "마"
          ],
          [
            "6",
            "NULL",
            "바"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "ID",
          "C1",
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
            "3",
            "을"
          ],
          [
            "3",
            "3",
            "병"
          ],
          [
            "4",
            "4",
            "정"
          ],
          [
            "5",
            "NULL",
            "무"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT C1 FROM A\n(          )\nSELECT C1 FROM B;"
      }
    ]
  },
  {
    "id": 10636,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 37,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "SQL, xySQL, SQL, 5",
      "SQLxx, xySQLyx, SQL, 5",
      "SQLxx, xySQL, SQL, 3",
      "SQLxx, xySQL, SQL, 5"
    ],
    "correctIndex": 3,
    "explanation": "LTRIM 은 왼쪽에서만 지정한 문자를 지워 A 는 'SQLxx' 다. RTRIM 의 두 번째 인자 'xy' 는 문자열 통째가 아니라 '지울 문자들의 모음' 이라, 오른쪽 끝에서 x 나 y 가 아닌 글자가 나올 때까지 지운다. 그래서 B 는 'xySQL' 이다. TRIM 은 기본으로 양쪽을 지워 C 는 'SQL' 이다. D 는 바깥 공백만 지우고 가운데 공백은 남겨 'S Q L' 의 길이 5 다. 정답은 ④번이다. ① 은 LTRIM 이 양쪽을 지운다고 본 것, ② 는 RTRIM 의 'xy' 를 한 덩어리 문자열로 본 것, ③ 은 TRIM 이 가운데 공백까지 지운다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT LTRIM('xxSQLxx', 'x') AS A,\n       RTRIM('xySQLyx', 'xy') AS B,\n       TRIM('x' FROM 'xxSQLxx') AS C,\n       LENGTH(TRIM('  S Q L  ')) AS D\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10637,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 38,
    "title": "아래 T 테이블에 대한 SQL 의 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "4",
      "5",
      "7",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "ESCAPE '@' 로 정하면 @ 바로 뒤의 _ 나 % 는 와일드카드가 아니라 문자 그대로가 된다. 첫 조건 'A@_%' 는 'A_' 로 시작하는 값이라 A_B, A__B 두 건이다. AXB·AB_ 는 두 번째 글자가 _ 가 아니고, a_b 는 소문자라 맞지 않는다(Oracle 의 LIKE 는 대소문자를 구분한다). 둘째 조건 '%@%%' 는 % 문자가 들어 있는 값이라 A%B 한 건이다. 두 조건은 OR 이고 겹치는 행이 없으므로 3건, 정답은 ④번이다. ① 4 는 a_b 까지 대소문자 구분 없이 센 값이다. ② 5 는 첫 조건의 @_ 를 아무 한 글자로 읽어 A 로 시작하고 두 글자 이상인 값(A_B, AXB, A%B, AB_, A__B)을 센 것이다. ③ 7 은 둘째 조건까지 ESCAPE 를 무시해 '%%%' 가 모든 값과 맞는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "COL",
          "비고"
        ],
        "rows": [
          [
            "1",
            "A_B",
            "a"
          ],
          [
            "2",
            "AXB",
            "b"
          ],
          [
            "3",
            "A%B",
            "c"
          ],
          [
            "4",
            "AB_",
            "d"
          ],
          [
            "5",
            "_AB",
            "e"
          ],
          [
            "6",
            "A__B",
            "f"
          ],
          [
            "7",
            "a_b",
            "g"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   T\nWHERE  COL LIKE 'A@_%' ESCAPE '@'\n   OR  COL LIKE '%@%%' ESCAPE '@';"
      }
    ]
  },
  {
    "id": 10638,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 39,
    "title": "아래 사원·과정·신청 테이블에서 아직 신청하지 않은 (사원, 과정) 조합을 찾으려 한다. SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은?",
    "options": [
      "6, 4, 2",
      "5, 3, 3",
      "6, 3, 6",
      "6, 3, 3"
    ],
    "correctIndex": 3,
    "explanation": "㉠ CROSS JOIN 은 조인 조건 없이 모든 조합을 만들어 사원 3 명 × 과정 2 개 = 6 행이다. ㉡ 은 이 6 개 조합 가운데 신청에 같은 (이름, 과정명) 이 있는 3 건을 NOT EXISTS 로 빼서, 아직 신청하지 않은 (이, SQL), (박, SQL), (박, DB) 의 3 행이 남는다. ㉢ 은 신청을 거쳐 이어지는 실제 신청 내역이라 3 행이다. 6, 3, 3 이다. 정답은 ④번이다. ① 은 신청이 2 건이라고 보았다(김의 DB 신청을 놓침). ② 는 CROSS JOIN 을 행 수의 합으로 보았다. ③ 은 ㉢ 도 모든 조합을 만든다고 보았다. PostgreSQL 16 에서 실행한 결과도 6, 3, 3 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "사원·신청·과정 ERD",
        "mermaid": "erDiagram\n    사원 ||..o{ 신청 : \"신청함\"\n    과정 ||..o{ 신청 : \"받음\"\n    사원 {\n        string 이름 PK\n    }\n    신청 {\n        string 이름 FK\n        string 과정명 FK\n    }\n    과정 {\n        string 과정명 PK\n    }"
      },
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "부서",
          "직급"
        ],
        "rows": [
          [
            "김",
            "영업",
            "대리"
          ],
          [
            "이",
            "인사",
            "사원"
          ],
          [
            "박",
            "기획",
            "과장"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "과정",
        "headers": [
          "과정명",
          "시간",
          "강사"
        ],
        "rows": [
          [
            "SQL",
            "16",
            "정"
          ],
          [
            "DB",
            "24",
            "한"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "신청",
        "headers": [
          "이름",
          "과정명"
        ],
        "rows": [
          [
            "김",
            "SQL"
          ],
          [
            "이",
            "DB"
          ],
          [
            "김",
            "DB"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM 사원 CROSS JOIN 과정;\n-- ㉡\nSELECT E.이름, K.과정명\nFROM 사원 E CROSS JOIN 과정 K\nWHERE NOT EXISTS\n  (SELECT 1 FROM 신청 R\n   WHERE R.이름 = E.이름\n   AND   R.과정명 = K.과정명);\n-- ㉢\nSELECT * FROM 사원 E\nJOIN 신청 R ON E.이름 = R.이름\nJOIN 과정 K ON K.과정명 = R.과정명;"
      }
    ]
  },
  {
    "id": 10639,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 40,
    "title": "아래 사원 테이블에 계층형 SQL 을 실행한 결과로 옳은 것은? ('결과 행 수, 가장 큰 LEVEL, D 포함 여부' 순서, Oracle 기준)",
    "options": [
      "5, 3, 포함",
      "4, 3, 미포함",
      "4, 2, 미포함",
      "3, 3, 미포함"
    ],
    "correctIndex": 1,
    "explanation": "START WITH 관리자 IS NULL 이라 A 와 E 두 행이 각각 루트(LEVEL 1)가 된다. A 아래로 B(LEVEL 2), B 아래로 C(LEVEL 3)가 이어지고, 더 이어질 자식이 없으면 그 가지의 전개가 멈춘다. E 는 자식이 없어 혼자 끝난다. D 는 관리자 9 가 테이블에 없어 어느 루트에서도 닿지 못하므로 결과에 나오지 않는다. 그래서 A, B, C, E 의 4행이고 가장 큰 LEVEL 은 3 이다. 정답은 ②번이다. ① 은 연결되지 않은 행도 나온다고 본 것, ③ 은 C 까지 내려가지 않는다고 본 것, ④ 는 루트가 하나뿐이라고 본 것이다.",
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
            "9",
            "D"
          ],
          [
            "5",
            "NULL",
            "E"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 이름, LEVEL FROM 사원\nSTART WITH 관리자 IS NULL\nCONNECT BY PRIOR 사번 = 관리자;"
      }
    ]
  },
  {
    "id": 10640,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 41,
    "title": "아래 윈도우 함수 ㉠~㉤ 를 그룹 내 순위·집계·행 순서·비율 함수로 바르게 분류한 것은?",
    "options": [
      "순위, 집계, 행 순서, 비율, 행 순서",
      "순위, 집계, 비율, 행 순서, 집계",
      "집계, 순위, 행 순서, 비율, 순위",
      "순위, 집계, 행 순서, 집계, 비율"
    ],
    "correctIndex": 0,
    "explanation": "윈도우 함수는 그룹 내 순위 함수(RANK, DENSE_RANK, ROW_NUMBER), 집계 함수(SUM, AVG, MAX, MIN, COUNT), 행 순서 함수(FIRST_VALUE, LAST_VALUE, LAG, LEAD), 비율 함수(RATIO_TO_REPORT, PERCENT_RANK, CUME_DIST, NTILE)로 나뉜다. ㉠ 은 순위, ㉡ 은 집계, ㉢ 의 LAG 와 ㉤ 의 FIRST_VALUE 는 다른 행의 값을 가져오는 행 순서 함수, ㉣ 은 비율 함수다. 정답은 ①번이다. ② 는 LAG 를 비율 함수로, ③ 은 RANK 와 SUM 을 바꿔 보고, ④ 는 RATIO_TO_REPORT 를 집계 함수로 본 것이다. 사용자 정의(User Defined) 윈도우 함수라는 분류는 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ RANK\n㉡ SUM … OVER\n㉢ LAG\n㉣ RATIO_TO_REPORT\n㉤ FIRST_VALUE"
      }
    ]
  },
  {
    "id": 10641,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 42,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 출력되는 부서 순서로 옳은 것은? (Oracle 기준)",
    "options": [
      "A, B, C, NULL",
      "B, A, NULL, C",
      "A, B, C",
      "A, B, NULL, C"
    ],
    "correctIndex": 3,
    "explanation": "ORDER BY 의 숫자는 SELECT 목록의 순서다. 2 는 합계, 1 은 부서다. 먼저 부서별로 묶으면 A 500(300 + 200), B 500, C 400 이고, 부서가 NULL 인 정도 하나의 그룹이 되어 450 이다. 합계 내림차순으로 놓으면 500, 500, 450, 400 이다. 500 이 같은 A 와 B 는 두 번째 키인 부서 오름차순으로 A 가 먼저다. DESC 는 바로 앞의 2 에만 붙고 1 에는 붙지 않는다. 그래서 A, B, NULL, C 다. 정답은 ④번이다. ① 은 부서로 먼저 정렬했다. ② 는 DESC 가 두 키 모두에 걸린다고 보았다. ③ 은 부서가 NULL 인 행이 GROUP BY 에서 빠진다고 착각했다. PostgreSQL 16 에서 실행한 순서도 A, B, NULL, C 다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "사원ID",
          "사원명",
          "연봉",
          "부서"
        ],
        "rows": [
          [
            "1",
            "김",
            "300",
            "A"
          ],
          [
            "2",
            "이",
            "200",
            "A"
          ],
          [
            "3",
            "박",
            "500",
            "B"
          ],
          [
            "4",
            "최",
            "400",
            "C"
          ],
          [
            "5",
            "정",
            "450",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 부서, SUM(연봉) AS 합계\nFROM   EMP\nGROUP  BY 부서\nORDER  BY 2 DESC, 1;"
      }
    ]
  },
  {
    "id": 10642,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 43,
    "title": "아래 [학생] 테이블(표 순서대로 저장됨)에서 점수 상위 3명을 점수 내림차순으로 정확히 출력하는 SQL 은? (Oracle 기준)",
    "options": [
      "SELECT 이름 FROM 학생 WHERE ROWNUM <= 3 ORDER BY 점수 DESC;",
      "SELECT 이름 FROM (SELECT 이름, ROWNUM AS RN FROM 학생 ORDER BY 점수 DESC) WHERE RN <= 3;",
      "SELECT 이름 FROM (SELECT 이름 FROM 학생 ORDER BY 점수 DESC) WHERE ROWNUM <= 3;",
      "SELECT 이름 FROM (SELECT 이름 FROM 학생 ORDER BY 점수 DESC) WHERE ROWNUM = 3;"
    ],
    "correctIndex": 2,
    "explanation": "ROWNUM 은 행을 읽어 WHERE 를 통과하는 순서대로 붙고, ORDER BY 는 그 다음에 실행된다. 그래서 정렬을 먼저 끝낸 인라인 뷰 바깥에서 ROWNUM 을 걸어야 상위 N건이 된다. ③ 은 안쪽에서 점수 내림차순(나 90, 라 88, 다 85, …)으로 정렬한 뒤 앞의 세 행을 잘라 나, 라, 다 가 나온다. 정답은 ③번이다. ① 은 저장 순서대로 가·나·다 세 행에 ROWNUM 1~3 이 붙어 먼저 잘리고, 그 셋을 정렬해 나, 다, 가 가 된다. ② 는 인라인 뷰 안에서 ROWNUM 을 RN 으로 받았는데, 이 값도 ORDER BY 전에 저장 순서로 매겨지므로 가 1, 나 2, 다 3 이 되어 결과가 ① 과 같다. ④ 는 첫 행이 ROWNUM 1 을 받아야 2, 3 으로 이어지는데 첫 행부터 ROWNUM = 3 을 만족하지 못해 버려지므로 한 건도 나오지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "학생",
        "headers": [
          "이름",
          "점수"
        ],
        "rows": [
          [
            "가",
            "70"
          ],
          [
            "나",
            "90"
          ],
          [
            "다",
            "85"
          ],
          [
            "라",
            "88"
          ],
          [
            "마",
            "60"
          ],
          [
            "바",
            "80"
          ]
        ]
      }
    ]
  },
  {
    "id": 10643,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 44,
    "title": "아래 SQL 의 여섯 결과(ㄱ~ㅂ) 중 NULL 이 나오는 것만 모두 고른 것은?",
    "options": [
      "ㄴ, ㄷ, ㅁ",
      "ㄴ, ㅁ",
      "ㄴ, ㅁ, ㅂ",
      "ㄴ, ㄹ, ㅁ"
    ],
    "correctIndex": 1,
    "explanation": "WHERE ID > 1 로 (2, 20, NULL), (3, NULL, NULL), (4, 10, NULL) 세 행이 남는다. 집계 함수는 NULL 을 빼고 계산하고, 뺄 값만 남으면 COUNT 는 0, 나머지는 NULL 을 돌려준다. ㄱ COUNT(DISTINCT COL) 은 NULL 을 빼고 20·10 두 값이라 2. ㄴ SUM(COL2) 는 계산할 값이 없어 NULL. ㄷ 은 그 NULL 을 NVL 이 0 으로 바꿔 0. ㄹ AVG(COL) 은 NULL 을 빼고 (20 + 10) / 2 = 15. ㅁ MAX(COL2) 는 NULL. ㅂ COUNT(COL2) 는 0 이다. 따라서 NULL 은 ㄴ·ㅁ 두 개이고 정답은 ②번이다. ① 은 SUM 바깥의 NVL 을 놓쳐 ㄷ 도 NULL 로 봤고, ③ 은 COUNT 도 값이 없으면 NULL 이라고 봤으며, ④ 는 NULL 이 하나라도 섞이면 AVG 가 NULL 이 된다고 본 경우다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블 (COL2 는 모든 값이 NULL)",
        "headers": [
          "ID",
          "COL",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "10",
            "NULL"
          ],
          [
            "2",
            "20",
            "NULL"
          ],
          [
            "3",
            "NULL",
            "NULL"
          ],
          [
            "4",
            "10",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(DISTINCT COL),   -- ㄱ\n       SUM(COL2),             -- ㄴ\n       NVL(SUM(COL2), 0),     -- ㄷ\n       AVG(COL),              -- ㄹ\n       MAX(COL2),             -- ㅁ\n       COUNT(COL2)            -- ㅂ\nFROM   T\nWHERE  ID > 1;"
      }
    ]
  },
  {
    "id": 10644,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 45,
    "title": "아래 ERD 와 데이터에서 서브쿼리를 쓴 SQL ㉠~㉣ 의 결과를 차례대로 나열한 것은? (오류가 나면 '오류', 아니면 결과 행 수)",
    "options": [
      "3, 3, 1, 3",
      "오류, 3, 1, 2",
      "오류, 2, 1, 3",
      "3, 3, 1, 2"
    ],
    "correctIndex": 1,
    "explanation": "SELECT 절의 스칼라 서브쿼리는 메인 쿼리 한 행마다 값을 하나만 돌려줘야 한다. ㉠ 은 D1 에서 사원이 김, 이 두 명이라 서브쿼리가 2행을 돌려주므로 오류가 난다. ㉡ 은 MAX 로 한 값으로 줄였으므로 부서 3행이 모두 나온다. 사원이 없는 D3 은 서브쿼리 결과가 없어 NULL 이 되지만 행은 남는다. ㉢ 은 사번이 기본키라 서브쿼리가 한 행(D1)만 돌려주므로 = 로 비교해도 되고 1행이다. ㉣ 의 IN 은 서브쿼리 결과 {D1, D1, D2, NULL} 에 들어 있는지만 보므로(목록의 NULL 은 IN 결과에 영향이 없다), 사원이 두 명인 D1 도 한 번만 나와 2행이다. 정답은 ②번이다. ① 과 ④ 는 ㉠ 이 첫 사원만 골라 준다고 본 것이고, ① 과 ③ 은 ㉣ 이 조인처럼 D1 을 두 번 낸다고 본 것이다. ③ 은 ㉡ 에서 사원이 없는 D3 이 빠진다고도 보았다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "부서·사원 ERD",
        "mermaid": "erDiagram\n    부서 ||..o{ 사원 : \"소속\"\n    부서 {\n        string 부서코드 PK\n    }\n    사원 {\n        int 사번 PK\n        string 부서코드 FK\n        string 이름\n    }"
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
          "부서코드",
          "이름"
        ],
        "rows": [
          [
            "1",
            "D1",
            "김"
          ],
          [
            "2",
            "D1",
            "이"
          ],
          [
            "3",
            "D2",
            "박"
          ],
          [
            "4",
            "NULL",
            "최"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT D.부서코드,\n  (SELECT E.이름 FROM 사원 E\n    WHERE E.부서코드 = D.부서코드)\nFROM 부서 D;\n-- ㉡\nSELECT D.부서코드,\n  (SELECT MAX(E.이름) FROM 사원 E\n    WHERE E.부서코드 = D.부서코드)\nFROM 부서 D;\n-- ㉢\nSELECT * FROM 부서\nWHERE 부서코드 =\n  (SELECT 부서코드 FROM 사원\n    WHERE 사번 = 1);\n-- ㉣\nSELECT * FROM 부서\nWHERE 부서코드 IN\n  (SELECT 부서코드 FROM 사원);"
      }
    ]
  },
  {
    "id": 10645,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 46,
    "title": "아래 T1 테이블에 대한 SQL 의 결과(ㄱ / ㄴ / ㄷ / ㄹ) 로 옳은 것은?",
    "options": [
      "90 / 30 / 40 / NULL",
      "90 / 80 / 40 / NULL",
      "90 / 30 / 40 / 0",
      "90 / 30 / 40 / 30"
    ],
    "correctIndex": 0,
    "explanation": "ㄱ 은 COL2 의 NULL 을 빼고 50 + 10 + 30 = 90 이다. ㄴ 은 COL1 > 0 인 행이 (10, NULL, 10) 과 (20, 30, NULL) 이다. COL1 이 0 인 행은 0 > 0 이 거짓이고, COL1 이 NULL 인 행은 비교가 UNKNOWN 이라 빠진다. COL2 합은 NULL 을 빼고 30 이다. ㄷ 은 COL1 이 NULL 이 아니거나 COL3 이 NULL 인 행으로 첫째·셋째·넷째 행이 남아 NULL + 10 + 30 에서 NULL 을 빼고 40 이다. ㄹ 은 COL3 < 10 인 행이 (NULL, NULL, 5) 하나뿐이다. COL3 이 NULL 인 넷째 행은 비교가 UNKNOWN 이라 빠진다. 남은 COL2 가 NULL 뿐이라 SUM 은 0 이 아니라 NULL 이다. 정답은 ①번이다. ② 는 ㄴ 에서 COL1 이 NULL 인 행도 통과한다고 본 값(50 이 더해짐), ③ 은 더할 값이 모두 NULL 이면 SUM 이 0 이라고 본 값, ④ 는 ㄹ 에서 COL3 이 NULL 인 행도 통과한다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1 테이블",
        "headers": [
          "COL1",
          "COL2",
          "COL3"
        ],
        "rows": [
          [
            "10",
            "NULL",
            "10"
          ],
          [
            "NULL",
            "50",
            "10"
          ],
          [
            "0",
            "10",
            "10"
          ],
          [
            "20",
            "30",
            "NULL"
          ],
          [
            "NULL",
            "NULL",
            "5"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㄱ\nSELECT SUM(COL2) FROM T1;\n\n-- ㄴ\nSELECT SUM(COL2) FROM T1\nWHERE COL1 > 0;\n\n-- ㄷ\nSELECT SUM(COL2) FROM T1\nWHERE COL1 IS NOT NULL\n   OR COL3 IS NULL;\n\n-- ㄹ\nSELECT SUM(COL2) FROM T1\nWHERE COL3 < 10;"
      }
    ]
  },
  {
    "id": 10646,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 47,
    "title": "아래 SQL 을 실행했을 때 출력되는 ID 순서로 옳은 것은? (Oracle 기준)",
    "options": [
      "3, 6, 4, 1, 2, NULL",
      "NULL, 6, 4, 3, 2, 1",
      "NULL, 3, 6, 4, 1, 2",
      "3, 6, 4, 1, 2"
    ],
    "correctIndex": 2,
    "explanation": "정렬 키는 ID 가 1, 3 이면 ID × 3, 아니면 ID 그대로다. ID 1 → 3, 2 → 2, 3 → 9, 4 → 4, 6 → 6 이다. ID 가 NULL 인 행은 IN 비교가 UNKNOWN 이라 ELSE 로 가고, 키도 NULL 이다. Oracle 은 NULL 을 가장 큰 값처럼 다뤄 오름차순에서는 맨 뒤, 내림차순(DESC)에서는 맨 앞에 둔다(NULLS FIRST). 그래서 NULL, 9(ID 3), 6(ID 6), 4(ID 4), 3(ID 1), 2(ID 2) 순으로 출력된다. 정답은 ③번이다. ① 은 내림차순에서도 NULL 이 맨 뒤에 온다고 보았다. ② 는 CASE 식을 무시하고 ID 로만 정렬했다. ④ 는 키가 NULL 인 행이 결과에서 빠진다고 착각했다. ORDER BY 는 행을 거르지 않는다. PostgreSQL 16 도 DESC 의 기본값이 NULLS FIRST 라 같은 순서가 나온다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1 테이블",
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
          ],
          [
            "NULL",
            "마",
            "5"
          ],
          [
            "6",
            "바",
            "6"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID FROM TAB1\nORDER BY (CASE WHEN ID IN (1, 3)\n               THEN ID * 3\n               ELSE ID END) DESC;"
      }
    ]
  },
  {
    "id": 10647,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 48,
    "title": "아래 EMP 테이블에 대한 계층형 SQL 결과에서 (LEVEL 이 2 인 행 수, LF 가 1 인 행 수, 가장 큰 LEVEL) 로 옳은 것은?",
    "options": [
      "(3, 3, 4)",
      "(3, 4, 4)",
      "(3, 4, 3)",
      "(3, 5, 4)"
    ],
    "correctIndex": 1,
    "explanation": "A 에서 시작해 PRIOR 사원 = 매니저 로 아래로 내려가므로 A 가 LEVEL 1, 그 부하 B·C·D 가 LEVEL 2, E·F·G 가 LEVEL 3, H 가 LEVEL 4 다. LEVEL 2 는 3행, 가장 큰 LEVEL 은 4 다. CONNECT_BY_ISLEAF 는 자식이 없는 행(리프)이면 1 이다. E, F, H 와 부하가 없는 C 까지 4행이다. 정답은 ②번이다. ① 은 LEVEL 2 인 C 도 자식이 없어 리프라는 점을 놓쳤다. ③ 은 LEVEL 을 0 부터 센다고 본 값이다. ④ 는 자식이 하나뿐인 G 도 리프로 센 값이다.",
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
            "A",
            "(NULL)"
          ],
          [
            "B",
            "A"
          ],
          [
            "C",
            "A"
          ],
          [
            "D",
            "A"
          ],
          [
            "E",
            "B"
          ],
          [
            "F",
            "B"
          ],
          [
            "G",
            "D"
          ],
          [
            "H",
            "G"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 사원, LEVEL,\n       CONNECT_BY_ISLEAF AS LF\nFROM   EMP\nSTART WITH 매니저 IS NULL\nCONNECT BY PRIOR 사원 = 매니저;"
      }
    ]
  },
  {
    "id": 10648,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 49,
    "title": "아래 매출 테이블에 대한 SQL 에서 월이 2 인 행의 P1, P2, N1 값으로 옳은 것은?",
    "options": [
      "P1 100, P2 NULL, N1 120",
      "P1 150, P2 100, N1 200",
      "P1 120, P2 200, N1 100",
      "P1 100, P2 0, N1 120"
    ],
    "correctIndex": 3,
    "explanation": "LAG(금액) 은 바로 앞 행의 값이라 2월 행에서는 1월의 100 이다. LAG(금액, 2, 0) 은 두 행 앞의 값을 가져오는데, 2월보다 두 행 앞에는 행이 없으므로 세 번째 인자인 기본값 0 이 나온다. LEAD(금액) 은 바로 다음 행인 3월의 120 이다. 정답은 ④번이다. ① 은 기본값 인자를 무시한 것, ② 는 현재 행부터 센 것, ③ 은 LAG 와 LEAD 의 방향을 거꾸로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "매출",
        "headers": [
          "월",
          "금액"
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
            "3",
            "120"
          ],
          [
            "4",
            "200"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 월,\n       LAG(금액)\n         OVER (ORDER BY 월) AS P1,\n       LAG(금액, 2, 0)\n         OVER (ORDER BY 월) AS P2,\n       LEAD(금액)\n         OVER (ORDER BY 월) AS N1\nFROM   매출;"
      }
    ]
  },
  {
    "id": 10649,
    "examSetId": "round-48",
    "examLabel": "제48회 (2023년 3월)",
    "round": 48,
    "subject": "2과목",
    "number": 50,
    "title": "A_USER 가 아래처럼 B_USER 에게 권한을 주었다. B_USER 가 ㉠~㉣ 을 실행한 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "성공, 성공, 오류, 오류",
      "성공, 오류, 오류, 오류",
      "성공, 오류, 성공, 오류",
      "성공, 오류, 오류, 성공"
    ],
    "correctIndex": 1,
    "explanation": "GRANT 권한 ON 객체 TO 사용자 형식이며, UPDATE 는 (COL1) 처럼 칼럼을 지정해 줄 수 있다. B_USER 는 COL1 만 고칠 수 있어 ㉠ 은 성공하고 ㉡ 은 권한 부족으로 오류다. UPDATE 권한에는 조회 권한이 들어 있지 않아 ㉢ 도 오류다. WITH GRANT OPTION 없이 받은 권한은 남에게 다시 줄 수 없어 ㉣ 도 오류다. 정답은 ②번이다. ① 은 칼럼 지정을 무시한 것, ③ 은 UPDATE 권한이 SELECT 를 포함한다고 본 것, ④ 는 받은 권한을 자유롭게 다시 줄 수 있다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- A_USER 가 실행\nGRANT UPDATE (COL1) ON TB_A TO B_USER;\n\n-- B_USER 가 실행\n-- ㉠\nUPDATE A_USER.TB_A SET COL1 = 'X';\n-- ㉡\nUPDATE A_USER.TB_A SET COL2 = 'Y';\n-- ㉢\nSELECT * FROM A_USER.TB_A;\n-- ㉣\nGRANT UPDATE (COL1) ON A_USER.TB_A\n  TO C_USER;"
      }
    ]
  }
];
