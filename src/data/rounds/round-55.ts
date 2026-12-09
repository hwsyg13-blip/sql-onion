// Auto-generated from PDF + blog + scripts/authored/round-55.json
// 제55회 — 2024년 11월 · 50문항
// ⚠ 직접 편집 금지. 출처별 데이터를 고친 뒤 'node scripts/build-quiz-bank.mjs' 재실행.
import type { QuizQuestion } from '../quizBank';

export const ROUND_55: QuizQuestion[] = [
  {
    "id": 10250,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 1,
    "title": "내부 스키마에 대한 설명으로 적절한 것을 모두 고른 것은?",
    "options": [
      "가, 다",
      "나, 라",
      "가, 라",
      "나, 다"
    ],
    "correctIndex": 1,
    "explanation": "내부 스키마는 물리적 저장 구조와 저장 장치에서의 저장 방식을 표현하며(나), DB 가 물리적으로 저장되는 형식을 정의한다(라). 가(외부 사용자 관점)는 외부 스키마, 다(조직 전체의 통합 관점)는 개념 스키마에 대한 설명이다. 따라서 ② 나, 라 이다. ① 가·다 는 외부·개념 스키마의 설명만 고른 것, ③ 은 가(외부)를, ④ 는 다(개념)를 넣었다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "가. 외부 사용자 관점에서 데이터를 표현한다.\n나. 물리적 저장 구조 및 저장 장치에서의 저장 방식을 표현한다.\n다. 조직 전체의 통합적 데이터 관점을 나타낸다.\n라. 내부 단계와 내부 스키마로 구성되며 DB 가 물리적으로 저장되는 형식을 정의한다."
      }
    ]
  },
  {
    "id": 10251,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 2,
    "title": "아래 엔터티 이름 후보 ㉠~㉤ 중 엔터티 명명 규칙에 맞는 것만 모두 고른 것은?",
    "options": [
      "㉠",
      "㉠, ㉣",
      "㉠, ㉣, ㉤",
      "㉠, ㉢, ㉣"
    ],
    "correctIndex": 1,
    "explanation": "엔터티 이름은 현업에서 쓰는 말로, 약어를 피하고, 단수 명사로 짓고, 모델 전체에서 하나뿐이어야 한다. ㉠ 고객과 ㉣ 주문상세는 규칙에 맞는다. ㉡ 은 복수형, ㉢ 은 영문 약어라 맞지 않는다. ㉤ 은 이미 있는 엔터티와 이름이 같아 유일해야 한다는 규칙을 어긴다. 같은 대상이라면 하나로 합치고, 다른 대상이라면 다른 이름을 붙여야 한다. 정답은 ②번이다. ① 은 주문상세처럼 두 단어를 붙인 이름도 안 된다고 본 것, ③ 은 주제영역이 다르면 이름이 같아도 된다고 본 것, ④ 는 약어를 허용한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 고객\n㉡ 상품들\n㉢ ORD_DTL\n㉣ 주문상세\n㉤ 고객 (영업 주제영역에 '고객' 이 이미 있는데 CS 주제영역에 새로 만든 엔터티)"
      }
    ]
  },
  {
    "id": 10252,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 3,
    "title": "아래 쇼핑몰 엔터티 중 기본 엔터티(키 엔터티)만 고른 것은?",
    "options": [
      "고객, 주문",
      "주문, 주문상세",
      "고객, 상품",
      "상품, 주문상세"
    ],
    "correctIndex": 2,
    "explanation": "기본 엔터티는 업무에 원래 있는 대상이라 다른 엔터티와의 관계 없이 독립적으로 생기고, 자기만의 주식별자를 가진다. 고객과 상품은 주문이 없어도 존재하고 고객번호·상품코드를 스스로 갖는다. 정답은 ③번이다. 주문은 고객과 상품이 있어야 생기는 중심 엔터티이고, 주문상세는 주문의 주식별자를 물려받아 업무 행위를 기록하는 행위 엔터티다. 주문이 주문번호를 따로 갖더라도 고객이 주문할 때 비로소 생기므로 기본 엔터티가 아니다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "엔터티와 주식별자",
        "headers": [
          "엔터티",
          "주식별자"
        ],
        "rows": [
          [
            "고객",
            "가입 때 고객번호 부여"
          ],
          [
            "상품",
            "등록 때 상품코드 부여"
          ],
          [
            "주문",
            "주문할 때 주문번호 생성"
          ],
          [
            "주문상세",
            "주문번호 + 순번"
          ]
        ]
      }
    ]
  },
  {
    "id": 10253,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 4,
    "title": "주식별자가 (학번, 과목코드)인 아래 수강 테이블에는 아직 아무도 신청하지 않은 새 과목의 과목명을 저장할 수 없다. 이 이상 현상과 이를 해결하는 정규화를 바르게 짝지은 것은?",
    "options": [
      "갱신 이상 — 제1정규화",
      "삽입 이상 — 제2정규화",
      "삭제 이상 — 제2정규화",
      "삽입 이상 — 제3정규화"
    ],
    "correctIndex": 1,
    "explanation": "과목명은 과목코드만으로 정해진다(C1 은 언제나 SQL). 주식별자 (학번, 과목코드) 의 일부에만 종속한 부분 종속이다. 새 과목 C4 의 과목명을 넣으려 해도 신청한 학생이 없으면 학번을 채울 수 없어 행을 만들 수 없다. 원하지 않는 값까지 있어야 저장할 수 있는 것이 삽입 이상이다. 부분 종속을 떼어 내 과목(과목코드, 과목명)을 만드는 제2정규화로 해결한다. 정답은 ②번이다. 갱신 이상은 같은 과목명이 여러 행에 있어 일부만 바뀌는 문제, 삭제 이상은 S3 의 수강을 지우면 C3 튜닝 정보까지 사라지는 문제다. 제3정규화는 이행 종속을 없애는 단계라 여기에 해당하지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "수강",
        "headers": [
          "학번",
          "과목코드",
          "과목명",
          "성적"
        ],
        "rows": [
          [
            "S1",
            "C1",
            "SQL",
            "A"
          ],
          [
            "S2",
            "C1",
            "SQL",
            "B"
          ],
          [
            "S1",
            "C2",
            "모델링",
            "A"
          ],
          [
            "S3",
            "C3",
            "튜닝",
            "B+"
          ],
          [
            "S2",
            "C2",
            "모델링",
            "C"
          ]
        ]
      }
    ]
  },
  {
    "id": 10254,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 5,
    "title": "아래 학생 테이블(주식별자: 학번)에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "수강과목 칸에 값이 여러 개 들어 있어 제1정규형을 만족하지 않는다.",
      "제1정규형으로 바꾸려면 과목마다 한 행으로 나누고, 주식별자를 (학번, 수강과목)으로 잡을 수 있다.",
      "과목마다 한 행으로 나누면 전체 행 수는 6이 된다.",
      "과목마다 한 행으로 나눈 뒤에는 이름이 주식별자 전체에 종속하므로 제2정규형도 만족한다."
    ],
    "correctIndex": 3,
    "explanation": "과목마다 한 행으로 나누면 주식별자는 (학번, 수강과목)이 되는데, 이름은 학번만 알면 정해진다. 주식별자의 일부에만 종속하는 부분 함수 종속이 남아 제2정규형을 만족하지 않으므로 ④ 가 옳지 않다. 제2정규형까지 가려면 학생(학번, 이름)과 수강(학번, 수강과목)으로 다시 나눠야 한다. ① 한 칸에 'DB, 자료구조' 처럼 값이 여럿 들어 있으면 원자값이 아니라 제1정규형 위반이다. ② 다중 값을 행으로 풀면 학번만으로는 행이 구별되지 않아 수강과목까지 주식별자에 넣는다. ③ S1 이 2행, S2 가 1행, S3 가 3행으로 모두 6행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "학생",
        "headers": [
          "학번",
          "이름",
          "수강과목"
        ],
        "rows": [
          [
            "S1",
            "김하늘",
            "DB, 자료구조"
          ],
          [
            "S2",
            "이바다",
            "DB"
          ],
          [
            "S3",
            "박구름",
            "운영체제, DB, 네트워크"
          ]
        ]
      }
    ]
  },
  {
    "id": 10255,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 6,
    "title": "아래 세 테이블은 모두 사원(기본키: 사번)과 식별자 관계다. 기본키가 사원상세는 (사번), 사원경력은 (사번, 경력순번), 사원자격은 (사번, 자격코드)일 때, 사원과 사원상세·사원경력·사원자격의 관계차수를 차례로 나열한 것은?",
    "options": [
      "1:1, 1:M, 1:1",
      "1:1, 1:M, 1:M",
      "1:M, 1:M, 1:M",
      "1:1, 1:1, 1:M"
    ],
    "correctIndex": 1,
    "explanation": "사원상세의 기본키는 사번 하나다. 한 사원에 사원상세 행이 많아야 하나라 1:1 이다(1001, 1002, 1003 이 한 번씩). 사원경력은 (사번, 경력순번) 이 기본키라 한 사번에 경력순번을 달리해 여러 행을 둘 수 있다(1001 의 1, 2). 1:M 이다. 사원자격도 (사번, 자격코드) 가 기본키라 한 사원이 여러 자격을 가질 수 있다(1002 의 SQLD, ADsP). 1:M 이다. 1:1, 1:M, 1:M 이다. 정답은 ②번이다. 식별자 관계라도 부모의 기본키만으로 자식의 기본키가 끝나면 1:1, 다른 칼럼이 더해지면 1:M 이 된다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원상세",
        "headers": [
          "사번",
          "주소",
          "취미"
        ],
        "rows": [
          [
            "1001",
            "서울",
            "등산"
          ],
          [
            "1002",
            "부산",
            "독서"
          ],
          [
            "1003",
            "대전",
            "NULL"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "사원경력",
        "headers": [
          "사번",
          "경력순번",
          "회사명"
        ],
        "rows": [
          [
            "1001",
            "1",
            "가전자"
          ],
          [
            "1001",
            "2",
            "나물산"
          ],
          [
            "1003",
            "1",
            "다상사"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "사원자격",
        "headers": [
          "사번",
          "자격코드",
          "취득일"
        ],
        "rows": [
          [
            "1001",
            "SQLD",
            "2023-05"
          ],
          [
            "1002",
            "SQLD",
            "2024-03"
          ],
          [
            "1002",
            "ADsP",
            "2024-11"
          ]
        ]
      }
    ]
  },
  {
    "id": 10256,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 7,
    "title": "아래 ㉠~㉣ 상황에서 지켜지지 않은 트랜잭션 특성을 바르게 짝지은 것은?",
    "options": [
      "㉠ 원자성 ㉡ 일관성 ㉢ 고립성 ㉣ 지속성",
      "㉠ 일관성 ㉡ 원자성 ㉢ 고립성 ㉣ 지속성",
      "㉠ 원자성 ㉡ 일관성 ㉢ 지속성 ㉣ 고립성",
      "㉠ 고립성 ㉡ 일관성 ㉢ 원자성 ㉣ 지속성"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 은 출금과 입금이 모두 반영되거나 모두 취소되어야 하는데 절반만 반영되었으니 원자성(Atomicity)이 깨졌다. ㉡ 은 트랜잭션이 끝난 뒤에도 데이터가 규칙(잔액 0 이상)을 만족해야 한다는 일관성(Consistency) 문제다. ㉢ 은 동시에 실행된 두 트랜잭션이 서로의 중간 결과에 영향을 받아 생긴 일이라 고립성(Isolation) 문제다. ㉣ 은 COMMIT 된 결과는 장애가 나도 남아 있어야 한다는 지속성(Durability)이 깨진 것이다. 정답은 ①번이다. ② 는 ㉠·㉡ 을, ③ 은 ㉢·㉣ 을 서로 바꿨고, ④ 는 ㉠ 과 ㉢ 을 바꿨다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 계좌 이체 도중 장애가 나서 출금만 반영되고 입금은 반영되지 않았다.\n㉡ 잔액은 0 이상이어야 한다는 규칙이 있는데, 이체가 끝난 뒤 잔액이 음수가 되었다.\n㉢ 두 사용자가 같은 좌석을 동시에 조회하고 예약해 둘 다 예약 성공 처리되었다.\n㉣ COMMIT 완료 메시지를 받은 직후 서버가 재시작되었는데, 반영한 내용이 사라졌다."
      }
    ]
  },
  {
    "id": 10257,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 8,
    "title": "아래 ㉠~㉢ 은 데이터 모델의 종류를 설명한 것이다. 바르게 짝지은 것은?",
    "options": [
      "네트워크형, 계층형, 관계형",
      "계층형, 네트워크형, 관계형",
      "관계형, 네트워크형, 계층형",
      "계층형, 관계형, 네트워크형"
    ],
    "correctIndex": 1,
    "explanation": "계층형 모델은 트리 구조로 부모와 자식이 1:N 이며, 자식은 부모를 하나만 가질 수 있어 M:N 을 바로 표현하지 못한다(㉠). 네트워크형 모델은 레코드가 여러 오너를 가질 수 있는 그래프 구조라 M:N 도 표현한다(㉡). 관계형 모델은 데이터를 테이블로 나타내고 키 값으로 관계를 맺는다(㉢). 정답은 ②번이다. ① 은 계층형과 네트워크형을 바꿔 본 것, ③ 은 계층형과 관계형을 바꿔 본 것, ④ 는 네트워크형과 관계형을 바꿔 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "㉠ 부모 하나에 자식이 여럿인 트리 구조라, 자식 레코드는 부모를 하나만 가진다.\n㉡ 한 레코드가 여러 부모(오너)를 가질 수 있어 M:N 관계도 표현할 수 있다.\n㉢ 데이터를 행과 열로 된 테이블로 나타내고, 칼럼 값(키)으로 테이블끼리 연결한다."
      }
    ]
  },
  {
    "id": 10258,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 9,
    "title": "아래 표에서 ㉠~㉣ 이 가리키는 데이터 모델 구성 요소를 바르게 짝지은 것은?",
    "options": [
      "인스턴스, 엔터티, 속성값, 속성",
      "엔터티, 속성, 인스턴스, 속성값",
      "속성, 인스턴스, 엔터티, 속성값",
      "엔터티, 인스턴스, 속성, 속성값"
    ],
    "correctIndex": 3,
    "explanation": "엔터티는 관리할 대상의 집합(회원), 인스턴스는 그 집합에 속한 하나하나(M2 행), 속성은 인스턴스를 설명하는 항목(등급 열), 속성값은 특정 인스턴스의 특정 속성에 들어 있는 값('Gold')이다. 정답은 ④번이다. ① 은 엔터티와 인스턴스, 속성과 속성값을 바꿔 본 것, ② 는 행과 열을 바꿔 본 것, ③ 은 표 전체와 열을 바꿔 본 것이다.",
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
          ]
        ]
      },
      {
        "type": "text",
        "content": "㉠ '회원' 표 전체가 나타내는 대상\n㉡ M2 행 하나\n㉢ '등급' 열\n㉣ M2 행의 등급 칸에 든 'Gold'"
      }
    ]
  },
  {
    "id": 10259,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "1과목",
    "number": 10,
    "title": "'한 사원은 한 부서에만 속한다' 는 규칙이 '한 사원이 여러 부서를 겸직할 수 있다' 로 바뀌었다. ERD 에서 달라지는 관계 표기 요소와 처리로 가장 적절한 것은?",
    "options": [
      "관계선택사양(Optionality) — 선 끝의 원(o)과 막대(|) 기호만 바꾼다.",
      "관계차수(Cardinality) — 1:M 이 M:N 이 되므로 부서와 사원 사이에 소속 엔터티를 두어 1:M 두 개로 푼다.",
      "관계명(Relationship Name) — 관계 이름을 '겸직' 으로 바꾸면 된다.",
      "관계차수(Cardinality) — 1:M 이 M:N 이 되므로 사원 테이블에 부서코드1, 부서코드2 칼럼을 둔다."
    ],
    "correctIndex": 1,
    "explanation": "관계차수는 한 엔터티의 인스턴스 하나에 상대 엔터티 인스턴스가 몇 개 대응하는지를 나타낸다. 사원 하나가 부서 여럿에 속할 수 있게 되면 부서-사원은 1:M 에서 M:N 으로 바뀐다. M:N 은 테이블로 바로 구현할 수 없어 소속(부서코드, 사원번호) 같은 엔터티를 두고 1:M 관계 두 개로 푼다. 정답은 ②번이다. ① 선택사양은 참여가 필수인지 선택인지를 나타낼 뿐 개수와는 관계없다. ③ 이름만 바꾸면 사원.부서코드 하나로는 여러 부서를 담지 못한다. ④ 칼럼을 늘리면 겸직 수가 칼럼 수로 묶이고 같은 의미의 칼럼이 반복되어 제1정규형을 어긴다.",
    "_source": "authored",
    "references": [
      {
        "type": "text",
        "content": "변경 전: 부서 1 ── M 사원 (사원.부서코드 FK)"
      }
    ]
  },
  {
    "id": 10260,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 11,
    "title": "부서 10 에 사원이 3명 있다. 아래 SQL ㉠~㉣ 중 오류가 발생하는 것만 모두 고른 것은?",
    "options": [
      "㉠, ㉡",
      "㉡",
      "㉠",
      "㉠, ㉣"
    ],
    "correctIndex": 2,
    "explanation": "= · > 같은 단일 행 비교 연산자 뒤의 서브쿼리는 한 행만 돌려줘야 한다. ㉠ 의 서브쿼리는 3행을 돌려주므로 오류다. 여러 행을 돌려주는 서브쿼리는 ㉡ 의 IN 이나 ㉢ 의 ALL·ANY 같은 다중 행 연산자와 함께 써야 한다. ㉣ 은 SELECT 절의 스칼라 서브쿼리인데, 부서번호마다 부서명이 하나라 행마다 값 하나를 돌려주므로 문제없다. 정답은 ③번이다. ① 은 IN 도 단일 행만 받는다고 본 것, ② 는 = 와 IN 을 바꿔 본 것, ④ 는 SELECT 절에는 서브쿼리를 쓸 수 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름 FROM 사원\nWHERE  급여 = (SELECT 급여 FROM 사원\n               WHERE  부서 = 10);\n-- ㉡\nSELECT 이름 FROM 사원\nWHERE  급여 IN (SELECT 급여 FROM 사원\n                WHERE  부서 = 10);\n-- ㉢\nSELECT 이름 FROM 사원\nWHERE  급여 > ALL (SELECT 급여\n                   FROM   사원\n                   WHERE  부서 = 10);\n-- ㉣\nSELECT 이름,\n       (SELECT 부서명 FROM 부서 D\n        WHERE  D.부서 = E.부서)\nFROM   사원 E;"
      }
    ]
  },
  {
    "id": 10261,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 12,
    "title": "기본키 칼럼 C 하나뿐인 빈 테이블 T 와, C 값이 2, 3, 1 인 S 테이블이 있다. 아래를 순서대로 실행할 때 마지막 SELECT 결과로 옳은 것은? (Oracle 기준, 오류가 난 문장 다음도 계속 실행)",
    "options": [
      "2",
      "4",
      "0",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "두 번째 INSERT 는 S 의 세 행을 한 문장으로 넣는데, 그중 1 이 이미 T 에 있어 기본키 위반 오류가 난다. Oracle 은 오류가 난 '문장' 하나만 통째로 취소한다. 그래서 같은 문장에서 먼저 들어가려던 2, 3 도 남지 않는다. 앞서 넣은 1 은 그 문장과 상관없어 그대로다. 이어서 4 를 넣고 COMMIT 하므로 T 는 1, 4 의 2행이다. 정답은 ①번이다. ② 는 오류 전까지 들어간 2, 3 이 남는다고 본 것, ③ 은 오류 하나로 트랜잭션 전체가 취소된다고 본 것, ④ 는 오류 뒤 문장은 실행되지 않는다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "INSERT INTO T VALUES (1);\nINSERT INTO T SELECT C FROM S;\nINSERT INTO T VALUES (4);\nCOMMIT;\nSELECT COUNT(*) FROM T;"
      }
    ]
  },
  {
    "id": 10262,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 13,
    "title": "아래 EMP 테이블에 SQL 을 실행했을 때 결과로 옳은 것은?",
    "options": [
      "",
      "",
      "",
      ""
    ],
    "correctIndex": 1,
    "explanation": "DENSE_RANK 는 같은 값에 같은 순위를 주되 다음 순위를 건너뛰지 않고 1 씩 올린다. PARTITION BY DEPT 로 부서별 순위를 따로 매기므로 DEPT 10 은 3000, 3000, 2500 에 대해 1, 1, 2 가 되고 DEPT 20 은 단독 행이라 1 이 된다. 테이블 행 순서대로 읽으면 1, 1, 2, 1 이다. RANK 였다면 세 번째가 3 으로 건너뛰었을 것이다. 정답은 ②번이다. ① 은 같은 3000 에 서로 다른 순위(1, 2)를 주고 2500 에도 2 를 준 결과라 어떤 순위 함수와도 맞지 않는다. ③ 은 같은 값에도 다른 번호를 주는 ROW_NUMBER, ④ 는 같은 순위 다음을 건너뛰는 RANK 의 결과다. PostgreSQL 16 에서도 DENSE_RANK 결과는 1, 1, 2, 1 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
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
            "3000"
          ],
          [
            "10",
            "2500"
          ],
          [
            "20",
            "5000"
          ]
        ],
        "caption": "EMP 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT DEPT, SAL,\n       DENSE_RANK() OVER (\n         PARTITION BY DEPT\n         ORDER BY SAL DESC) AS RNK\nFROM   EMP;"
      }
    ],
    "optionReferences": [
      [
        {
          "type": "table",
          "headers": [
            "DEPT",
            "SAL",
            "RNK"
          ],
          "rows": [
            [
              "10",
              "3000",
              "1"
            ],
            [
              "10",
              "3000",
              "2"
            ],
            [
              "10",
              "2500",
              "2"
            ],
            [
              "20",
              "5000",
              "1"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "DEPT",
            "SAL",
            "RNK"
          ],
          "rows": [
            [
              "10",
              "3000",
              "1"
            ],
            [
              "10",
              "3000",
              "1"
            ],
            [
              "10",
              "2500",
              "2"
            ],
            [
              "20",
              "5000",
              "1"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "DEPT",
            "SAL",
            "RNK"
          ],
          "rows": [
            [
              "10",
              "3000",
              "1"
            ],
            [
              "10",
              "3000",
              "2"
            ],
            [
              "10",
              "2500",
              "3"
            ],
            [
              "20",
              "5000",
              "1"
            ]
          ]
        }
      ],
      [
        {
          "type": "table",
          "headers": [
            "DEPT",
            "SAL",
            "RNK"
          ],
          "rows": [
            [
              "10",
              "3000",
              "1"
            ],
            [
              "10",
              "3000",
              "1"
            ],
            [
              "10",
              "2500",
              "3"
            ],
            [
              "20",
              "5000",
              "1"
            ]
          ]
        }
      ]
    ]
  },
  {
    "id": 10263,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 14,
    "title": "아래 TAB1 테이블에 대한 SQL 의 결과로 옳은 것은?",
    "options": [
      "4",
      "5",
      "8",
      "9"
    ],
    "correctIndex": 2,
    "explanation": "GROUP BY ROLLUP(COL1), COL1 은 ROLLUP(COL1) 이 만드는 (COL1) 과 () 각각에 뒤의 COL1 이 붙는다. 그래서 묶음은 (COL1, COL1) 과 (COL1) 인데, 둘 다 결국 COL1 별 묶음이라 같은 그룹이 두 번 나온다(Oracle 은 이 중복을 지우지 않는다). COL1 의 값은 A, B, C, NULL 4개다. 원래 값이 NULL 인 행도 하나의 그룹이다. 결과 4 × 2 = 8행이고 COUNT(*) 는 8 이다(③). ① 4 는 GROUP BY COL1 과 같다고 본 값, ② 5 는 ROLLUP(COL1) 만 있는 것처럼 총계 1행을 더한 값, ④ 9 는 중복 8행에 총계까지 더한 값이다. 뒤에 COL1 이 또 있으므로 총계 () 묶음은 만들어지지 않는다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "TAB1 테이블",
        "headers": [
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "A",
            "100"
          ],
          [
            "B",
            "200"
          ],
          [
            "C",
            "300"
          ],
          [
            "C",
            "400"
          ],
          [
            "NULL",
            "500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM (\n  SELECT COL1, SUM(COL2)\n  FROM   TAB1\n  GROUP BY ROLLUP(COL1), COL1\n);"
      }
    ]
  },
  {
    "id": 10264,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 15,
    "title": "Oracle 에서 아래 DDL 을 실행할 때 오류가 나는 곳과 그 이유로 옳은 것은?",
    "options": [
      "(1) 테이블 이름이 숫자로 시작한다.",
      "(2) PRIMARY KEY 는 칼럼 옆이 아니라 칼럼 정의를 모두 쓴 뒤 따로 적어야 한다.",
      "(3) DEFAULT 값으로 한글 문자열을 쓸 수 없다.",
      "(4) CHECK 제약은 칼럼 옆에 쓸 수 없고 ALTER TABLE 로만 추가한다."
    ],
    "correctIndex": 0,
    "explanation": "테이블·칼럼 이름은 문자로 시작해야 한다. 2026_ORDER 는 숫자로 시작해 (1)에서 오류가 난다. 정답은 ①번이다. ② PRIMARY KEY 는 칼럼 옆에 쓰는 칼럼 제약으로도, 맨 뒤에 CONSTRAINT ... PRIMARY KEY (...) 로도 쓸 수 있다. ③ DEFAULT 에는 칼럼 타입에 맞는 값이면 한글 문자열도 된다. ④ CHECK 도 칼럼 옆에 바로 쓸 수 있다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 2026_ORDER (     -- (1)\n  ORDER_NO NUMBER(10)\n           PRIMARY KEY,       -- (2)\n  CUST_NM  VARCHAR2(20)\n           DEFAULT '미정',    -- (3)\n  AMT      NUMBER(8,2)\n           CHECK (AMT >= 0)   -- (4)\n);"
      }
    ]
  },
  {
    "id": 10265,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 16,
    "title": "아래 T 테이블에 대한 SQL 들 중 집계 결과 집합이 나머지와 다른 것은?",
    "options": [
      "SELECT A, B, SUM(VAL) FROM T GROUP BY ROLLUP(A, B);",
      "SELECT A, B, SUM(VAL) FROM T GROUP BY GROUPING SETS((A, B), (A), ());",
      "SELECT A, B, SUM(VAL) FROM T GROUP BY GROUPING SETS((A, B), (A), (B));",
      "SELECT A, B, SUM(VAL) FROM T GROUP BY GROUPING SETS((), (A), (A, B));"
    ],
    "correctIndex": 2,
    "explanation": "① ROLLUP(A, B) 은 (A, B), (A), () 세 집계 레벨을 산출. ② 와 ④ 도 같은 세 레벨을 명시적으로 나열했을 뿐 결과 집합 동일. 그러나 ③ 은 () 총계 대신 (B) 레벨이 포함되어 결과 집합이 다르다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "A",
          "B",
          "VAL"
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
            "Y",
            "3",
            "40"
          ],
          [
            "Z",
            "2",
            "50"
          ]
        ]
      }
    ]
  },
  {
    "id": 10266,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 17,
    "title": "아래 T 테이블에 대한 SQL 과 동일한 결과를 반환하는 GROUP BY 절은?",
    "options": [
      "GROUPING SETS(A, B)",
      "GROUPING SETS((A, B), ())",
      "GROUPING SETS((A, B), (A))",
      "GROUPING SETS(A, B, ())"
    ],
    "correctIndex": 3,
    "explanation": "`ROLLUP(A)` 는 (A), () 를 산출. 여기에 B 를 GROUPING SETS 로 합치면 (A), (B), () 의 세 조합이 된다 — ④ 와 같다. ① 은 총계 () 가 빠졌고, ② 는 (A, B) 를 한 묶음으로 만들어 다르며, ③ 은 (B) 소계 대신 (A, B) 를 만든다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "A",
          "B",
          "SAL"
        ],
        "rows": [
          [
            "X",
            "1",
            "100"
          ],
          [
            "Y",
            "2",
            "200"
          ],
          [
            "X",
            "2",
            "150"
          ],
          [
            "Z",
            "1",
            "300"
          ],
          [
            "Y",
            "1",
            "250"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT A, B, SUM(SAL)\nFROM   T\nGROUP BY GROUPING SETS( ROLLUP(A), B );"
      }
    ]
  },
  {
    "id": 10267,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 18,
    "title": "아래 T 테이블에 대한 SQL 결과에서 세 번째 행의 (A, B, C) 로 옳은 것은? (Oracle 기준)",
    "options": [
      "(20, 10, '10')",
      "(NULL, NULL, '10')",
      "(NULL, 10, NULL)",
      "(NULL, NULL, NULL)"
    ],
    "correctIndex": 1,
    "explanation": "3번 행은 COL1 = 10, COL2 = NULL 이다. A 는 산술 연산에 NULL 이 하나라도 섞이면 결과가 NULL 이다. B 는 NVL 이 COL1 에만 걸려 있어 10 + NULL = NULL 이다. C 의 || 는 Oracle 에서 NULL 을 빈 문자열처럼 다루므로 '10' || NULL = '10' 이다. 정답은 ②번이다. ① 은 NULL 을 0 으로 계산한 값이다. ③ 은 NVL 이 COL2 에 걸린 것처럼 보고 B 를 10 으로, || 도 NULL 이 된다고 본 값이다. ④ 는 문자 연결도 산술처럼 NULL 이 된다고 본 값이다. PostgreSQL 같은 표준 DBMS 는 || 에 NULL 이 있으면 NULL 을 돌려주므로 Oracle 만의 동작이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "NO",
          "COL1",
          "COL2"
        ],
        "rows": [
          [
            "1",
            "NULL",
            "10"
          ],
          [
            "2",
            "10",
            "10"
          ],
          [
            "3",
            "10",
            "NULL"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT NO,\n       COL1 * 2 + COL2 * 2 AS A,\n       NVL(COL1, 0) + COL2 AS B,\n       COL1 || COL2        AS C\nFROM   T\nORDER BY NO;"
      }
    ]
  },
  {
    "id": 10268,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 19,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 A, B, C 의 값으로 옳은 것은?",
    "options": [
      "690, 690, 690",
      "440, 440, 690",
      "690, 440, 690",
      "NULL, 440, 690"
    ],
    "correctIndex": 2,
    "explanation": "A 는 칼럼마다 따로 더한 뒤 합친다. SUM 은 NULL 을 건너뛰므로 SUM(C1) = 100 + 200 + 300 = 600, SUM(C2) = 10 + 30 + 50 = 90 이고 A = 690 이다. B 는 행마다 C1 + C2 를 먼저 계산한다. 두 번째 행(200 + NULL)과 네 번째 행(NULL + 50)은 NULL 이 되어 SUM 에서 빠지고, 110 + 330 = 440 만 남는다. C 는 NVL 로 NULL 을 0 으로 바꾼 뒤 더하므로 110 + 200 + 330 + 50 = 690 이다. 정답은 ③번이다. ① 은 B 에서도 NULL 이 칼럼별로 건너뛰어진다고 보았다. ② 는 A 에서도 NULL 이 있는 행이 통째로 빠진다고 착각했다. ④ 는 C2 에 NULL 이 있으면 SUM(C2) 가 NULL 이 된다고 본 결과다. SUM 은 값이 모두 NULL 일 때만 NULL 이다. PostgreSQL 16 에서 NVL 을 COALESCE 로 바꿔 실행한 결과도 690, 440, 690 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "C1",
          "C2"
        ],
        "rows": [
          [
            "100",
            "10"
          ],
          [
            "200",
            "NULL"
          ],
          [
            "300",
            "30"
          ],
          [
            "NULL",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT SUM(C1) + SUM(C2) AS A,\n       SUM(C1 + C2)      AS B,\n       SUM(NVL(C1, 0)\n         + NVL(C2, 0))   AS C\nFROM   T;"
      }
    ]
  },
  {
    "id": 10269,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 20,
    "title": "아래 T1, T2 를 V 칼럼으로 LEFT, FULL, RIGHT OUTER JOIN 했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "LEFT 5, FULL 8, RIGHT 6",
      "LEFT 4, FULL 8, RIGHT 5",
      "LEFT 5, FULL 11, RIGHT 6",
      "LEFT 5, FULL 9, RIGHT 6"
    ],
    "correctIndex": 3,
    "explanation": "같은 값으로 이어지는 것은 3 뿐이다. T1 의 3 두 행이 T2 의 3 한 행과 이어져 2 행이 된다. NULL = NULL 은 참이 아니라 NULL 끼리는 이어지지 않는다. LEFT 는 2 행에 T1 의 짝 없는 1, 2, NULL 을 더해 5 행, RIGHT 는 T2 의 짝 없는 4, 5, 6, NULL 을 더해 6 행이다. FULL 은 2 + 3 + 4 = 9 행이다. 정답은 ④번이다. ① 은 NULL 끼리 이어진다고 보았다. ② 는 T1 의 중복된 3 을 한 번만 셌다. ③ 은 FULL 을 LEFT 와 RIGHT 를 더한 값으로 보아 이어진 2 행을 두 번 셌다. PostgreSQL 16 에서 실행한 결과도 5, 9, 6 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T1",
        "headers": [
          "ID",
          "V",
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
        "type": "table",
        "caption": "T2",
        "headers": [
          "ID",
          "V",
          "NAME"
        ],
        "rows": [
          [
            "1",
            "3",
            "갑"
          ],
          [
            "2",
            "4",
            "을"
          ],
          [
            "3",
            "5",
            "병"
          ],
          [
            "4",
            "6",
            "정"
          ],
          [
            "5",
            "NULL",
            "무"
          ]
        ]
      }
    ]
  },
  {
    "id": 10270,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 21,
    "title": "아래 네 테이블에 대한 SQL 의 결과 행 수는?",
    "options": [
      "2 건",
      "3 건",
      "4 건",
      "5 건"
    ],
    "correctIndex": 1,
    "explanation": "조인은 위에서부터 차례로 한다. T1 LEFT JOIN T2: 1-1, 2-2, 2-2(T2 에 2 가 두 개), 3-NULL, 4-4 로 5행. 이어서 LEFT JOIN T3 (T2.ID 기준): 1 과 2 두 행은 T3 와 짝이 있고, T2 가 NULL 인 행과 4 는 짝이 없어 T3 가 NULL 인 채 남아 여전히 5행. 마지막 INNER JOIN T4 ON T3.ID = T4.ID 는 짝이 있는 행만 남기므로 T3.ID 가 1 인 1행과 2 인 2행만 남고 NULL 인 행은 사라진다. 결과 3건이다(②). ① 2건은 T2 의 중복된 2 를 하나로 본 값, ③ 4건은 LEFT 조인이라 T1 의 4행이 그대로 남는다고 본 값, ④ 5건은 마지막 INNER JOIN 이 앞의 OUTER 결과를 줄이지 않는다고 본 값이다. 앞에서 OUTER 로 살린 행도 뒤의 INNER JOIN 에서 짝이 없으면 지워진다.",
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
            "2",
            "b",
            "20"
          ],
          [
            "3",
            "c",
            "30"
          ],
          [
            "4",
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
          "QTY"
        ],
        "rows": [
          [
            "1",
            "a",
            "10"
          ],
          [
            "2",
            "b",
            "20"
          ],
          [
            "2",
            "c",
            "30"
          ],
          [
            "4",
            "d",
            "40"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T3",
        "headers": [
          "ID",
          "GRADE",
          "QTY"
        ],
        "rows": [
          [
            "1",
            "a",
            "10"
          ],
          [
            "2",
            "b",
            "20"
          ],
          [
            "5",
            "c",
            "30"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "T4",
        "headers": [
          "ID",
          "FLAG",
          "QTY"
        ],
        "rows": [
          [
            "1",
            "a",
            "10"
          ],
          [
            "2",
            "b",
            "20"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COUNT(*)\nFROM   T1\nLEFT  OUTER JOIN T2 ON T1.ID = T2.ID\nLEFT  OUTER JOIN T3 ON T2.ID = T3.ID\nINNER JOIN T4 ON T3.ID = T4.ID;"
      }
    ]
  },
  {
    "id": 10271,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 22,
    "title": "아래 SQL 에서 마지막 인자(하위 표현식 번호)를 1, 2, 3, 4 로 바꿨을 때의 결과로 옳은 것은? (순서대로, Oracle 기준)",
    "options": [
      "1, 4, 4, 7",
      "1, 4, 5, 7",
      "1, 2, 3, 4",
      "1, 4, 5, 6"
    ],
    "correctIndex": 1,
    "explanation": "REGEXP_INSTR 의 마지막 인자는 몇 번째 괄호(하위 표현식)가 시작하는 위치를 돌려줄지 정한다. 괄호 번호는 여는 괄호가 나오는 순서대로 매긴다. 1번 (123) 은 1번째 글자, 2번 (4(56)(78)) 은 '4' 가 있는 4번째, 3번 (56) 은 5번째, 4번 (78) 은 7번째에서 시작한다. 정답은 ②번이다. ① 은 2번과 3번을 같은 위치로 본 것, ③ 은 위치 대신 괄호 번호를 돌려준다고 본 것, ④ 는 (78) 의 위치를 하나 앞으로 센 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT REGEXP_INSTR(\n         '12345678',\n         '(123)(4(56)(78))',\n         1, 1, 0, 'i', n)\nFROM   DUAL;"
      }
    ]
  },
  {
    "id": 10272,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 23,
    "title": "아래 SQL 의 결과(A, B, C, D)로 옳은 것은? (Oracle 기준)",
    "options": [
      "bc, bc, bc, bcd",
      "NULL, bc, bc, bcd",
      "bc, NULL, b, bd",
      "NULL, bc, b, NULL"
    ],
    "correctIndex": 1,
    "explanation": "정규식에서 * 는 앞 글자가 0번 이상 반복된다는 뜻이고, \\* 처럼 역슬래시를 붙이면 글자 그대로의 * 가 된다. A 는 'b*c' 라는 문자열을 찾는데 'abcd' 에 * 가 없어 NULL 이다. B 의 b*c 는 b 가 0번 이상 나온 뒤 c 가 오는 부분이라 'bc' 다. C 의 [bc]+ 는 b 나 c 가 1번 이상 이어진 부분이라 'bc' 다. D 의 b.?d 는 b, 아무 글자 0~1개, d 라 'bcd' 다. 정답은 ②번이다. ① 은 \\* 도 반복으로 본 것, ③ 은 반복 기호를 거꾸로 이해한 것, ④ 는 + 가 한 글자만 잡고 ? 가 꼭 한 글자를 요구한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "SELECT\n  REGEXP_SUBSTR('abcd', 'b\\*c')   AS A,\n  REGEXP_SUBSTR('abcd', 'b*c')   AS B,\n  REGEXP_SUBSTR('abcd', '[bc]+') AS C,\n  REGEXP_SUBSTR('abcd', 'b.?d')  AS D\nFROM DUAL;"
      }
    ]
  },
  {
    "id": 10273,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 24,
    "title": "아래 EMP 테이블에 대한 계층형 질의에서 순방향(부모 → 자식) 전개가 되도록 CONNECT BY 절을 완성하는 것은?",
    "options": [
      "PRIOR 사원번호 = 관리자번호",
      "PRIOR 관리자번호 = 사원번호",
      "사원번호 = 관리자번호",
      "PRIOR 사원번호 = PRIOR 관리자번호"
    ],
    "correctIndex": 0,
    "explanation": "순방향(부모→자식) 전개에서는 \"이전(부모) 행의 사원번호가 다음(자식) 행의 관리자번호와 일치\" 해야 하므로 `PRIOR 사원번호 = 관리자번호`. ② 는 자식→부모 역방향, ③ 은 PRIOR 없어 모든 행이 단일 그룹, ④ 는 PRIOR 가 양쪽이라 자기 참조라 무한.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "사원번호",
          "관리자번호"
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
        "code": "SELECT 사원번호, 관리자번호\nFROM   EMP\nSTART WITH 관리자번호 IS NULL\nCONNECT BY ( ? );"
      }
    ]
  },
  {
    "id": 10274,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 25,
    "title": "아래 SQL 의 결과로 출력되는 ID 로 옳은 것은? (Oracle 기준)",
    "options": [
      "2, 5",
      "2, 3, 4, 5",
      "2, 3, 4, 6",
      "1, 2, 4, 6"
    ],
    "correctIndex": 1,
    "explanation": "GRP 별로 따로 번호를 매긴다. A: VAL 내림차순에 동점(150)은 ID 순이라 ID 2 가 1, ID 3 이 2, ID 1(40) 이 3. B: Oracle 은 내림차순에서 NULL 이 맨 앞이라 ID 5(NULL) 가 1, ID 4(90) 가 2, ID 6(70) 이 3. RN <= 2 인 ID 는 2, 3, 4, 5 이고 ID 순으로 출력된다(②). ① 은 PARTITION BY 를 무시하고 전체에서 2명을 뽑은 결과(NULL 인 5 와 150 인 2), ③ 은 NULL 이 맨 뒤에 온다고 본 결과, ④ 는 오름차순으로 번호를 매긴 결과다. 150 이 동점이어도 ROW_NUMBER 는 번호를 1, 2 로 나누므로 두 명 모두 RN <= 2 에 든다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T 테이블",
        "headers": [
          "ID",
          "GRP",
          "VAL"
        ],
        "rows": [
          [
            "1",
            "A",
            "40"
          ],
          [
            "2",
            "A",
            "150"
          ],
          [
            "3",
            "A",
            "150"
          ],
          [
            "4",
            "B",
            "90"
          ],
          [
            "5",
            "B",
            "NULL"
          ],
          [
            "6",
            "B",
            "70"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT ID, RN\nFROM   (SELECT ID, VAL,\n               ROW_NUMBER() OVER (\n                 PARTITION BY GRP\n                 ORDER BY VAL DESC, ID)\n               AS RN\n        FROM   T)\nWHERE  RN <= 2\nORDER BY ID;"
      }
    ]
  },
  {
    "id": 10275,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 26,
    "title": "아래 로그인이력 테이블에 대한 SQL 의 (결과 행 수, M002 행의 일수) 로 옳은 것은? (Oracle 기준, 로그인일시는 DATE)",
    "options": [
      "(3, 2)",
      "(2, 1)",
      "(2, 2)",
      "(2, 3)"
    ],
    "correctIndex": 2,
    "explanation": "TRUNC(날짜) 는 시각을 버리고 그날 0시로 만든다. M001 은 05-01 두 번, 05-02 한 번이라 일수 2, 횟수 3 이다. M002 는 05-01 13:00 이 05-01, 05-02 00:00·09:00 이 05-02 라 일수 2, 횟수 3 이다. M003 은 횟수가 1 이라 HAVING 에서 빠진다. 결과는 2행이고 M002 의 일수는 2 다. 정답은 ③번이다. (3, 2) 는 HAVING 을 무시하고 M003 까지 센 값이다. (2, 1) 은 TRUNC 를 ROUND 처럼 보고 05-01 13:00 을 05-02 로 올린 값이다. (2, 3) 은 COUNT(DISTINCT …) 를 COUNT(*) 처럼 로그인 횟수로 센 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "로그인이력",
        "headers": [
          "회원ID",
          "로그인일시"
        ],
        "rows": [
          [
            "M001",
            "05-01 09:10"
          ],
          [
            "M001",
            "05-01 13:20"
          ],
          [
            "M001",
            "05-02 10:05"
          ],
          [
            "M002",
            "05-01 13:00"
          ],
          [
            "M002",
            "05-02 00:00"
          ],
          [
            "M002",
            "05-02 09:00"
          ],
          [
            "M003",
            "05-03 08:00"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 회원ID,\n  COUNT(DISTINCT TRUNC(로그인일시))\n    AS 일수,\n  COUNT(*) AS 횟수\nFROM   로그인이력\nGROUP BY 회원ID\nHAVING COUNT(*) >= 2;"
      }
    ]
  },
  {
    "id": 10276,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 27,
    "title": "아래 SQL ㉠~㉣ 중 오류가 발생하는 것만 모두 고른 것은? (Oracle 기준)",
    "options": [
      "㉢",
      "㉡, ㉢",
      "㉢, ㉣",
      "㉡, ㉢, ㉣"
    ],
    "correctIndex": 2,
    "explanation": "칼럼 별칭은 칼럼 뒤에 AS 와 함께, 또는 AS 없이 공백 하나 띄워 붙인다(㉠). 별칭에 공백이 들어가면 큰따옴표로 감싸야 하므로 ㉡ 은 되고, 따옴표 없이 띄어 쓴 ㉢ 은 오류다. ㉣ 처럼 '별칭 = 칼럼' 으로 칼럼 앞에 별칭을 두는 방식은 SQL Server 문법이라 Oracle 에서는 오류다. 정답은 ③번이다. ① 은 칼럼 앞에 별칭을 둘 수 있다고 본 것, ②·④ 는 큰따옴표로 감싼 별칭도 안 된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름 사원명 FROM 사원;\n-- ㉡\nSELECT 이름 AS \"사원 이름\" FROM 사원;\n-- ㉢\nSELECT 이름 AS 사원 이름 FROM 사원;\n-- ㉣\nSELECT 사원명 = 이름 FROM 사원;"
      }
    ]
  },
  {
    "id": 10277,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 28,
    "title": "아래 WHERE 절의 결과 행 수로 옳은 것은?",
    "options": [
      "5건",
      "3건",
      "2건",
      "1건"
    ],
    "correctIndex": 0,
    "explanation": "AND가 OR보다 우선하므로 `(고객번호='YY' AND 등급=1 AND 지역='서울') OR 고객번호='XX'`로 평가된다. 고객번호='XX'인 세 건(1·2·4행)과 YY이면서 등급=1·서울인 두 건(3·5행)이 모두 조건을 만족하여 최종 5건이 반환된다. ② 3건은 XX 행만, ③ 2건은 YY 행만 센 값이다. 괄호를 넣어 OR 를 먼저 묶었다면 4건이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "headers": [
          "고객번호",
          "등급",
          "지역"
        ],
        "rows": [
          [
            "XX",
            "1",
            "서울"
          ],
          [
            "XX",
            "2",
            "부산"
          ],
          [
            "YY",
            "1",
            "서울"
          ],
          [
            "XX",
            "1",
            "서울"
          ],
          [
            "YY",
            "1",
            "서울"
          ]
        ],
        "caption": "T 테이블"
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   T\nWHERE  고객번호 = 'XX'\n   OR  고객번호 = 'YY'\nAND    등급 = 1\nAND    지역 = '서울';"
      }
    ]
  },
  {
    "id": 10278,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 29,
    "title": "아래 EMP 테이블(MGR 은 상사의 EMPNO)에 대한 (㉠ 행 수, ㉡ 행 수, ㉢ 에서 G 가 NULL 인 행 수) 로 옳은 것은?",
    "options": [
      "(2, 3, 3)",
      "(2, 2, 3)",
      "(2, 3, 2)",
      "(3, 3, 3)"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 은 홍(A) → 부하(B: 이, 강) → 그 부하(C) 로 두 단계를 내려가 최, 김 2행이다. 박은 최의 부하라 홍에게는 증손자다. ㉡ 은 조부·부·손자로 이어지는 세 단계 사슬을 모두 찾으므로 홍-이-최, 홍-강-김, 이-최-박 3행이다. ㉢ 은 직원마다 상사의 상사(조부)를 LEFT JOIN 으로 붙인다. 홍은 상사가 없고, 이·강은 상사(홍)는 있지만 그 위가 없어 G 가 NULL 이다. 최·김·박은 각각 홍, 홍, 이가 붙는다. 그래서 NULL 은 3행이다. 정답은 ①번이다. ② 는 ㉡ 도 홍에서 시작하는 사슬만 센 값이다. ③ 은 상사가 있는 이·강은 G 도 채워진다고 본 값이다. ④ 는 ㉠ 에 증손자 박까지 넣은 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "ENAME",
          "MGR"
        ],
        "rows": [
          [
            "1001",
            "홍",
            "NULL"
          ],
          [
            "1002",
            "이",
            "1001"
          ],
          [
            "1003",
            "강",
            "1001"
          ],
          [
            "1004",
            "최",
            "1002"
          ],
          [
            "1005",
            "김",
            "1003"
          ],
          [
            "1006",
            "박",
            "1004"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠ 홍의 손자\nSELECT C.ENAME\nFROM   EMP A, EMP B, EMP C\nWHERE  A.ENAME = '홍'\nAND    B.MGR = A.EMPNO\nAND    C.MGR = B.EMPNO;\n-- ㉡ ㉠ 에서 A.ENAME 조건만 뺌\n-- ㉢\nSELECT C.ENAME, A.ENAME AS G\nFROM   EMP C\nLEFT JOIN EMP B ON C.MGR = B.EMPNO\nLEFT JOIN EMP A ON B.MGR = A.EMPNO;"
      }
    ]
  },
  {
    "id": 10279,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 30,
    "title": "아래 EMP, DEPT 테이블에 대한 SQL 중 결과 행 수가 나머지와 다른 것은?",
    "options": [
      "SELECT *\nFROM   EMP A INNER JOIN DEPT B\n       ON A.DEPT_NO = B.DEPT_NO;",
      "SELECT *\nFROM   EMP A INNER JOIN DEPT B\n       USING (DEPT_NO);",
      "SELECT *\nFROM   EMP A NATURAL JOIN DEPT B;",
      "SELECT *\nFROM   EMP A, DEPT B\nWHERE  A.DEPT_NO = B.DEPT_NO;"
    ],
    "correctIndex": 2,
    "explanation": "①·②·④ 는 모두 DEPT_NO 하나로만 조인한다. 사원 1, 2, 3 이 이어지고 DEPT_NO 가 NULL 인 사원 4 는 빠져 3 행이다(② 는 DEPT_NO 칼럼이 한 번만 나올 뿐 행 수는 같다). ③ NATURAL JOIN 은 이름이 같은 칼럼 DEPT_NO 와 LOC 를 모두 조건으로 쓴다. 사원 3 은 DEPT_NO 가 10 이지만 LOC 가 부산이라 영업(서울)과 이어지지 않는다. 사원 1, 2 의 2 행이다. 결과 행 수가 다른 것은 ③번이다. PostgreSQL 16 에서 ①·②·④ 는 3 행, ③ 은 2 행이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "DEPT_NO",
          "LOC"
        ],
        "rows": [
          [
            "1",
            "10",
            "서울"
          ],
          [
            "2",
            "20",
            "부산"
          ],
          [
            "3",
            "10",
            "부산"
          ],
          [
            "4",
            "NULL",
            "서울"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "DEPT",
        "headers": [
          "DEPT_NO",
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
            "30",
            "기획",
            "서울"
          ]
        ]
      }
    ]
  },
  {
    "id": 10280,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 31,
    "title": "고객 테이블에 고객ID 1, 2, 3, 4 가 있고, 계약 테이블의 고객ID 가 1, 3, NULL 일 때 '계약이 없는 고객' 을 찾는 SQL ㉠, ㉡, ㉢ 의 결과 행 수로 옳은 것은?",
    "options": [
      "2, 2, 2",
      "0, 0, 2",
      "0, 2, 2",
      "2, 2, 0"
    ],
    "correctIndex": 2,
    "explanation": "㉠ 의 NOT IN 은 '고객ID <> 1 AND <> 3 AND <> NULL' 인데, <> NULL 이 UNKNOWN 이라 어떤 행도 참이 되지 못해 0행이다. 서브쿼리에 NULL 이 하나만 섞여도 NOT IN 은 결과가 사라진다. ㉡ 의 NOT EXISTS 는 고객마다 같은 고객ID 의 계약 행이 있는지만 본다. NULL 행은 어떤 고객과도 같지 않아 영향이 없고, 2·4 의 2행이다. ㉢ 은 짝이 없는 고객의 계약 칼럼이 NULL 이 되는 것을 이용해 역시 2·4 의 2행이다. 정답은 ③번이다. ① 은 NOT IN 이 NULL 을 그냥 건너뛴다고 본 것, ② 는 NOT EXISTS 도 NULL 의 영향을 받는다고 본 것, ④ 는 외부 조인 결과에서 IS NULL 이 아무것도 잡지 못한다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT * FROM 고객\nWHERE  고객ID NOT IN\n       (SELECT 고객ID FROM 계약);\n-- ㉡\nSELECT * FROM 고객 C\nWHERE  NOT EXISTS\n       (SELECT 1 FROM 계약 K\n        WHERE  K.고객ID = C.고객ID);\n-- ㉢\nSELECT C.*\nFROM   고객 C LEFT JOIN 계약 K\n       ON C.고객ID = K.고객ID\nWHERE  K.고객ID IS NULL;"
      }
    ]
  },
  {
    "id": 10281,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 32,
    "title": "아래 ERD 와 데이터에 대한 SQL ㉠, ㉡ 의 결과로 옳은 것은?",
    "options": [
      "㉠ 3, ㉡ 3",
      "㉠ 6, ㉡ 8",
      "㉠ 6, ㉡ 7",
      "㉠ 6, ㉡ 6"
    ],
    "correctIndex": 1,
    "explanation": "고객 1 : 계약 N, 계약 1 : 상세내용 N 으로 이어지고, 상세내용은 반드시 계약 하나에, 계약은 반드시 고객 하나에 속한다. ㉠ 처럼 세 테이블을 일반 조인하면 상세내용 한 행마다 계약 하나, 고객 한 명이 붙으므로 결과는 상세내용 건수인 6 이다. ㉡ 은 고객을 기준으로 남긴다. 상세내용과 짝이 맞는 6행에 더해, 상세내용이 없는 계약 K4(C2) 가 1행, 계약이 없는 고객 C3 가 1행으로 남아 8 이다. 정답은 ②번이다. ① 은 조인 결과가 고객 수와 같다고 본 값, ③ 은 K4 나 C3 중 하나를 놓친 값, ④ 는 LEFT OUTER JOIN 도 짝이 없는 행을 버린다고 본 값이다.",
    "_source": "authored",
    "references": [
      {
        "type": "erd",
        "caption": "고객·계약·상세내용 ERD",
        "mermaid": "erDiagram\n    고객 ||..o{ 계약 : \"체결\"\n    계약 ||..o{ 상세내용 : \"구성\"\n    고객 {\n        string 고객번호 PK\n        string 고객명\n    }\n    계약 {\n        string 계약번호 PK\n        string 고객번호 FK\n    }\n    상세내용 {\n        string 상세번호 PK\n        string 계약번호 FK\n    }"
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "계약",
        "headers": [
          "계약번호",
          "고객번호"
        ],
        "rows": [
          [
            "K1",
            "C1"
          ],
          [
            "K2",
            "C1"
          ],
          [
            "K3",
            "C2"
          ],
          [
            "K4",
            "C2"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "상세내용",
        "headers": [
          "상세번호",
          "계약번호"
        ],
        "rows": [
          [
            "D1",
            "K1"
          ],
          [
            "D2",
            "K1"
          ],
          [
            "D3",
            "K2"
          ],
          [
            "D4",
            "K3"
          ],
          [
            "D5",
            "K3"
          ],
          [
            "D6",
            "K3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*)\nFROM   고객 A, 계약 B, 상세내용 C\nWHERE  A.고객번호 = B.고객번호\nAND    B.계약번호 = C.계약번호;\n\n-- ㉡\nSELECT COUNT(*)\nFROM   고객 A\n       LEFT OUTER JOIN 계약 B\n         ON A.고객번호 = B.고객번호\n       LEFT OUTER JOIN 상세내용 C\n         ON B.계약번호 = C.계약번호;"
      }
    ]
  },
  {
    "id": 10282,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 33,
    "title": "아래 T 테이블에 SQL 을 실행했을 때 결과 행 수와 첫 번째 행의 AAB, BBA 값으로 옳은 것은? (Oracle 기준)",
    "options": [
      "6행, AAB 3 · BBA 30",
      "10행, AAB 3 · BBA 30",
      "6행, AAB 30 · BBA 3",
      "별칭이 서로 달라 오류가 발생한다"
    ],
    "correctIndex": 0,
    "explanation": "집합 연산 결과의 칼럼 이름은 첫 번째 SELECT 를 따른다. 결과 칼럼은 AAB(첫째), BBA(둘째)이고, 아래 SELECT 에 붙인 별칭은 무시된다. UNION 은 중복을 없애므로 위쪽은 (1, 10), (2, 20), (3, 30), 아래쪽은 (10, 1), (20, 2), (30, 3) 으로 모두 6 행이다. ORDER BY BBA DESC 는 결과의 둘째 칼럼 기준이라 30, 20, 10, 3, 2, 1 순서가 되고 첫 행은 (3, 30) 이다. 정답은 ①번이다. ② 는 UNION 을 UNION ALL 처럼 보아 5 + 5 = 10 행으로 셌다. ③ 은 아래 SELECT 의 별칭대로 첫째 칼럼을 BBA 로 보고 정렬했다. ④ 는 두 SELECT 의 별칭이 달라도 칼럼 수와 데이터 타입만 맞으면 된다는 점을 놓쳤다. PostgreSQL 16 에서 실행한 결과도 6 행, 첫 행 (3, 30) 이다.",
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
            "10"
          ],
          [
            "2",
            "20"
          ],
          [
            "1",
            "10"
          ],
          [
            "3",
            "30"
          ],
          [
            "2",
            "20"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT COL1 AS AAB, COL2 AS BBA FROM T\nUNION\nSELECT COL2 AS BBA, COL1 AS AAB FROM T\nORDER BY BBA DESC;"
      }
    ]
  },
  {
    "id": 10283,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 34,
    "title": "아래 주문 테이블에 SQL 을 실행하려 한다. 빈칸에 ㉠, ㉡, ㉢ 을 각각 넣었을 때 조회되는 고객 수로 옳은 것은?",
    "options": [
      "3명, 2명, 1명",
      "3명, 3명, 1명",
      "2명, 2명, 1명",
      "3명, 2명, 2명"
    ],
    "correctIndex": 0,
    "explanation": "㉠ COUNT(*) 는 값과 상관없이 행을 센다. 세 고객 모두 3행이라 3명이다. ㉡ COUNT(구매번호) 는 NULL 이 아닌 값만 센다. C002 는 P4 하나뿐이라 1 이 되어 빠지고, C001(3)·C003(3) 2명이 남는다. ㉢ COUNT(DISTINCT 구매번호) 는 NULL 을 빼고 서로 다른 값만 센다. C001 은 P2 가 두 번이라 P1, P2 의 2 가 되어 빠지고, C003 1명만 남는다. 정답은 ①번이다. ② 는 COUNT(구매번호) 가 NULL 도 센다고 보았다. ③ 은 COUNT(*) 에서도 NULL 행이 빠진다고 착각했다. ④ 는 DISTINCT 가 중복된 P2 를 지우지 않는다고 본 결과다. PostgreSQL 16 에서 실행하면 ㉠ C001·C002·C003, ㉡ C001·C003, ㉢ C003 이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "주문 테이블",
        "headers": [
          "고객ID",
          "구매번호"
        ],
        "rows": [
          [
            "C001",
            "P1"
          ],
          [
            "C001",
            "P2"
          ],
          [
            "C001",
            "P2"
          ],
          [
            "C002",
            "P4"
          ],
          [
            "C002",
            "NULL"
          ],
          [
            "C002",
            "NULL"
          ],
          [
            "C003",
            "P5"
          ],
          [
            "C003",
            "P6"
          ],
          [
            "C003",
            "P7"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT 고객ID\nFROM   주문\nGROUP  BY 고객ID\nHAVING ( ? ) >= 3;"
      },
      {
        "type": "text",
        "content": "㉠ COUNT(*)\n㉡ COUNT(구매번호)\n㉢ COUNT(DISTINCT 구매번호)"
      }
    ]
  },
  {
    "id": 10284,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 35,
    "title": "아래 SQL 중 오류가 발생하는 문장은?",
    "options": [
      "(1)",
      "(2)",
      "(3)",
      "(4)"
    ],
    "correctIndex": 3,
    "explanation": "① (1) 부모에 'A' 를 넣고, ② (2) 자식의 FK 컬럼 COL1 에 NULL 을 넣는 것은 허용되며, ③ (3) COL1 = 'A' 는 부모에 있어 성공한다. (4) 는 부모 테이블에 없는 'B' 를 FK 컬럼에 넣으려 해 부모 키가 없다는 참조 무결성 위반(ORA-02291) 오류가 난다(④).",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE SQLD_55_34_01 (\n  COL1 VARCHAR2(50),\n  COL2 NUMBER,\n  COL3 VARCHAR2(50),\n  CONSTRAINT PK_01 PRIMARY KEY (COL1)\n);\n\nCREATE TABLE SQLD_55_34_02 (\n  COL4 VARCHAR2(50),\n  COL5 NUMBER,\n  COL1 VARCHAR2(50),\n  CONSTRAINT PK_02 PRIMARY KEY (COL4),\n  CONSTRAINT FK_02_01\n    FOREIGN KEY (COL1)\n    REFERENCES SQLD_55_34_01(COL1)\n);\n\n-- (1) INSERT INTO SQLD_55_34_01\n--     VALUES ('A', 100, '가');\n-- (2) INSERT INTO SQLD_55_34_02\n--     VALUES ('02_A', 100, NULL);\n-- (3) INSERT INTO SQLD_55_34_02\n--     VALUES ('02_B', 200, 'A');\n-- (4) UPDATE SQLD_55_34_02\n--     SET COL1 = 'B'\n--     WHERE COL4 = '02_A';"
      }
    ]
  },
  {
    "id": 10285,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 36,
    "title": "아래 트랜잭션 수행 후 COMMIT 으로 데이터베이스에 영구 반영되는 SQL 의 조합으로 옳은 것은?",
    "options": [
      "가, 라, 마",
      "가, 나, 라, 마",
      "가, 나, 다, 라, 마",
      "가, 마"
    ],
    "correctIndex": 0,
    "explanation": "ROLLBACK TO SAVEPOINT A 는 저장점 A 이후의 변경만 취소하고 그 이전의 변경은 유지한다. 따라서 A 이전에 실행된 (가) 는 살아남고 A 이후의 (나)·(다) 는 취소된다. 이후 실행된 (라)·(마) 는 롤백의 영향을 받지 않으므로 COMMIT 시점에 영구 반영되는 것은 (가), (라), (마) 세 개다. ② 와 ③ 은 ROLLBACK TO A 가 (나)·(다) 를 취소한다는 점을 놓쳤고, ④ 는 (라) 를 빠뜨렸다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- 트랜잭션 시작\n(가) SQL1\nSAVEPOINT A;\n(나) SQL2\nSAVEPOINT B;\n(다) SQL3\nROLLBACK TO SAVEPOINT A;\n(라) SQL4\n(마) SQL5\nCOMMIT;"
      }
    ]
  },
  {
    "id": 10286,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 37,
    "title": "C 칼럼 값이 300, NULL, 100 인 세 행이 있다. 아래 ㉠~㉣ 각각의 결과에서 첫 번째 행의 C 값을 차례대로 나열한 것은?",
    "options": [
      "100, 300, 100, NULL",
      "100, NULL, NULL, NULL",
      "NULL, 300, NULL, NULL",
      "100, NULL, 100, NULL"
    ],
    "correctIndex": 1,
    "explanation": "Oracle 은 NULL 을 가장 큰 값처럼 정렬한다. 그래서 ㉠ 오름차순은 100, 300, NULL 순서로 첫 행이 100 이고, ㉡ 내림차순은 NULL 이 맨 앞에 와서 첫 행이 NULL 이다. SQL Server 는 반대로 NULL 을 가장 작은 값처럼 보아 ㉢ 오름차순에서 NULL 이 먼저 나온다. ㉣ 은 Oracle 에서 NULLS FIRST 로 NULL 을 앞으로 보냈으므로 NULL 이다. 정답은 ②번이다. ① 은 내림차순에서도 NULL 이 맨 뒤로 간다고 보고 SQL Server 도 Oracle 처럼 본 것이다. ③ 은 Oracle 오름차순에서 NULL 이 먼저 온다고 거꾸로 본 것이고, ④ 는 SQL Server 의 NULL 정렬을 Oracle 과 같다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠ Oracle\nSELECT C FROM T ORDER BY C;\n-- ㉡ Oracle\nSELECT C FROM T ORDER BY C DESC;\n-- ㉢ SQL Server\nSELECT C FROM T ORDER BY C;\n-- ㉣ Oracle\nSELECT C FROM T\nORDER BY C NULLS FIRST;"
      }
    ]
  },
  {
    "id": 10287,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 38,
    "title": "아래 점수 테이블에 대한 SQL ㉠, ㉡ 의 결과로 옳은 것은? (Oracle 12c 이상)",
    "options": [
      "㉠ A, B / ㉡ B, C",
      "㉠ A, B, C / ㉡ C, D",
      "㉠ A, B, C, D / ㉡ B, C",
      "㉠ A, B, C / ㉡ B, C"
    ],
    "correctIndex": 3,
    "explanation": "㉠ 의 WITH TIES 는 2번째 행과 정렬 값이 같은 행까지 함께 가져온다. 2번째 행의 점수 80 과 같은 C 도 포함되어 A, B, C 다. ㉡ 은 앞의 1행(A)을 건너뛰고 다음 2행을 가져오므로 80점인 B, C 다. 정답은 ④번이다. ① 은 WITH TIES 를 ONLY 처럼 본 것, ② 는 OFFSET 1 을 두 행을 건너뛰는 것으로 본 것, ③ 은 WITH TIES 가 그다음 점수까지 가져온다고 본 것이다.",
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
            "90"
          ],
          [
            "B",
            "80"
          ],
          [
            "C",
            "80"
          ],
          [
            "D",
            "70"
          ],
          [
            "E",
            "60"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT 이름 FROM 점수\nORDER  BY 점수 DESC\nFETCH FIRST 2 ROWS WITH TIES;\n\n-- ㉡\nSELECT 이름 FROM 점수\nORDER  BY 점수 DESC\nOFFSET 1 ROWS FETCH NEXT 2 ROWS ONLY;"
      }
    ]
  },
  {
    "id": 10288,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 39,
    "title": "아래 사원 테이블에 대한 SQL 의 결과(A, B, C, D)로 옳은 것은?",
    "options": [
      "120, 120, 120, 5",
      "200, 120, 120, 3",
      "200, 200, 120, 3",
      "200, 120, 200, 3"
    ],
    "correctIndex": 1,
    "explanation": "집계 함수는 NULL 을 빼고 계산한다. AVG(보너스) 는 값이 있는 3명의 평균이라 600 / 3 = 200 이다. B 는 NULL 을 0 으로 바꾼 뒤 5명 평균이라 600 / 5 = 120 이다. C 는 SUM 이 NULL 을 빼고 600, COUNT(*) 는 5 라서 120 이다. D 의 COUNT(보너스) 는 NULL 을 빼고 3 이다. 정답은 ②번이다. ① 은 AVG 가 NULL 을 0 으로 계산한다고 본 것, ③ 은 NVL 의 효과를 놓친 것, ④ 는 COUNT(*) 도 NULL 행을 뺀다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "사원",
        "headers": [
          "이름",
          "보너스"
        ],
        "rows": [
          [
            "가",
            "100"
          ],
          [
            "나",
            "NULL"
          ],
          [
            "다",
            "200"
          ],
          [
            "라",
            "NULL"
          ],
          [
            "마",
            "300"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT AVG(보너스)             AS A,\n       AVG(NVL(보너스, 0))     AS B,\n       SUM(보너스) / COUNT(*)  AS C,\n       COUNT(보너스)           AS D\nFROM   사원;"
      }
    ]
  },
  {
    "id": 10289,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 40,
    "title": "아래 EMP 테이블에 대한 SQL 결과에서 EMPNO 가 2 인 행의 (S1, S2, S3) 로 옳은 것은?",
    "options": [
      "(13000, 13000, 21000)",
      "(8000, 13000, 21000)",
      "(13000, 21000, 21000)",
      "(8000, 13000, 13000)"
    ],
    "correctIndex": 0,
    "explanation": "S1 은 ORDER BY 만 있고 범위 절이 없어서 기본값 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW 가 적용된다. RANGE 는 정렬 값이 같은 행(동점)을 한꺼번에 포함하므로, 10번 부서 3000, 5000, 5000 에서 5000 인 두 행(2·3번)은 모두 3000 + 5000 + 5000 = 13000 이다. S2 는 ORDER BY 가 없어 부서 전체 합인 13000, S3 은 OVER () 라 전체 합 21000 이다. 정답은 ①번이다. ② 는 ROWS 처럼 한 행씩 누적해 2번을 3000 + 5000 = 8000 으로 본 값이다. ③ 은 PARTITION BY 만 있는 S2 를 전체 합으로 생각하면 나오는 값이다. ④ 는 S1 을 한 행씩 누적으로 보고, OVER () 도 부서별 합이라고 착각한 결과다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP",
        "headers": [
          "EMPNO",
          "DEPT",
          "SAL"
        ],
        "rows": [
          [
            "1",
            "10",
            "3000"
          ],
          [
            "2",
            "10",
            "5000"
          ],
          [
            "3",
            "10",
            "5000"
          ],
          [
            "4",
            "20",
            "4500"
          ],
          [
            "5",
            "20",
            "3500"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT EMPNO,\n  SUM(SAL) OVER (PARTITION BY DEPT\n                 ORDER BY SAL) AS S1,\n  SUM(SAL) OVER (PARTITION BY DEPT)\n    AS S2,\n  SUM(SAL) OVER () AS S3\nFROM   EMP;"
      }
    ]
  },
  {
    "id": 10290,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 41,
    "title": "아래 A, B 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과 행 수로 옳은 것은?",
    "options": [
      "6, 4, 3, 2",
      "6, 8, 3, 2",
      "4, 4, 3, 2",
      "6, 4, 2, 4"
    ],
    "correctIndex": 0,
    "explanation": "A UNION B 는 {1, 2, 3, 4} 의 4행, A INTERSECT B 는 {2, 3}, A MINUS B 는 {1} 이다. ㉠ 은 4행에 공통 값 2, 3 을 한 번 더 붙여 6행이 되고, 값도 1, 2, 2, 3, 3, 4 로 A UNION ALL B 와 같다. ㉡ 은 같은 집합끼리의 UNION 이라 중복이 없어져 4행, ㉢ 은 {2, 3} + {1} 로 A 와 같은 3행, ㉣ 은 {1, 4} 의 2행이다. 정답은 ①번이다. ② 는 UNION 도 중복을 남긴다고 본 것, ③ 은 ㉠ 의 UNION ALL 을 UNION 처럼 본 것, ④ 는 ㉢ 과 ㉣ 을 잘못 계산한 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "A",
        "headers": [
          "NO",
          "V",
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
          ]
        ]
      },
      {
        "type": "table",
        "caption": "B",
        "headers": [
          "NO",
          "V",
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
            "3",
            "을"
          ],
          [
            "3",
            "4",
            "병"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\n(SELECT V FROM A\n UNION\n SELECT V FROM B)\nUNION ALL\n(SELECT V FROM A\n INTERSECT\n SELECT V FROM B);\n-- ㉡\n(SELECT V FROM A\n UNION\n SELECT V FROM B)\nUNION\n(SELECT V FROM A\n UNION\n SELECT V FROM B);\n-- ㉢\n(SELECT V FROM A\n INTERSECT\n SELECT V FROM B)\nUNION ALL\n(SELECT V FROM A\n MINUS\n SELECT V FROM B);\n-- ㉣\n(SELECT V FROM A\n UNION\n SELECT V FROM B)\nMINUS\n(SELECT V FROM A\n INTERSECT\n SELECT V FROM B);"
      }
    ]
  },
  {
    "id": 10291,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 42,
    "title": "아래 T 테이블에 SQL ㉠~㉢ 을 실행했을 때 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "0, 0, 0",
      "0, 오류, NULL",
      "NULL, 오류, 0",
      "0, NULL, 오류"
    ],
    "correctIndex": 1,
    "explanation": "각 SQL 은 조건에 맞는 한 행으로 나눗셈을 한다. ㉠ 0 / 300 은 0 이다. ㉡ 300 / 0 은 0 으로 나누기라 오류가 난다(ORA-01476). WHERE 로 그 행이 골라졌으므로 계산을 피할 수 없다. ㉢ 100 / NULL 처럼 산술 연산에 NULL 이 섞이면 결과는 오류가 아니라 NULL 이다. 0, 오류, NULL 이다. 정답은 ②번이다. ① 은 0 으로 나눠도 0 이 된다고 보았다. ③ 은 ㉠ 과 ㉢ 을 바꿨다. ④ 는 ㉡ 과 ㉢ 을 바꿨다. PostgreSQL 16 에서도 ㉠ 0, ㉡ division by zero 오류, ㉢ NULL 이다.",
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
            "0",
            "300"
          ],
          [
            "300",
            "0"
          ],
          [
            "100",
            "NULL"
          ],
          [
            "NULL",
            "50"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COL1 / COL2 FROM T\nWHERE  COL1 = 0 AND COL2 = 300;\n-- ㉡\nSELECT COL1 / COL2 FROM T\nWHERE  COL1 = 300 AND COL2 = 0;\n-- ㉢\nSELECT COL1 / COL2 FROM T\nWHERE  COL1 = 100\nAND    COL2 IS NULL;"
      }
    ]
  },
  {
    "id": 10292,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 43,
    "title": "Oracle 에서 DELETE, TRUNCATE, DROP 에 대한 설명으로 옳은 것은?",
    "options": [
      "DELETE 와 TRUNCATE 는 테이블 구조를 남기고, TRUNCATE 는 WHERE 절로 일부 행만 지울 수 없다.",
      "TRUNCATE 는 DML 이므로 실행 뒤 ROLLBACK 으로 되돌릴 수 있다.",
      "DELETE 로 모든 행을 지우면 TRUNCATE 처럼 테이블이 쓰던 저장 공간도 처음 크기로 돌아간다.",
      "DROP 한 뒤에도 테이블 정의는 남아 있어 바로 INSERT 할 수 있다."
    ],
    "correctIndex": 0,
    "explanation": "DELETE 와 TRUNCATE 는 행만 지우고 테이블 구조는 남긴다. TRUNCATE 는 테이블 전체를 비우는 명령이라 WHERE 절이 없다. 정답은 ①번이다. ② TRUNCATE 는 DDL 이라 Oracle 에서 자동 COMMIT 되어 ROLLBACK 할 수 없다. ③ DELETE 는 행을 하나씩 지우며 기록을 남길 뿐 사용하던 공간을 돌려주지 않는다. 공간을 처음 상태로 돌리는 것은 TRUNCATE 다. ④ DROP 은 구조까지 지우므로 다시 CREATE 하기 전에는 INSERT 할 수 없다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "DELETE FROM EMP;\nTRUNCATE TABLE EMP;\nDROP TABLE EMP;"
      }
    ]
  },
  {
    "id": 10293,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 44,
    "title": "아래 수강 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과를 차례로 나열한 것은?",
    "options": [
      "4, 1, 2, 6",
      "3, 1, 2, 7",
      "3, 1, 3, 6",
      "3, 1, 2, 6"
    ],
    "correctIndex": 3,
    "explanation": "% 는 0 글자 이상, _ 는 정확히 한 글자를 뜻한다. ㉠ '%학' 은 '학' 으로 끝나는 값이라 물리학, 수학, 화학 의 3 이다. 통계학과는 '과' 로 끝나 빠진다. ㉡ '학%' 은 '학' 으로 시작하는 학습법 1 이다. ㉢ '_학' 은 두 글자이면서 '학' 으로 끝나는 수학, 화학 의 2 다. 물리학은 세 글자라 빠진다. ㉣ '%학%' 은 '학' 이 어디든 들어 있으면 되므로 NULL 을 뺀 6 이다. NULL 은 LIKE 비교가 UNKNOWN 이다. 3, 1, 2, 6 이다. 정답은 ④번이다. ① 은 ㉠ 에 통계학과를 넣었다. ② 는 ㉣ 에서 NULL 도 센다고 보았다. ③ 은 _ 를 '한 글자 이상' 으로 보아 물리학을 넣었다. PostgreSQL 16 에서 실행한 결과도 3, 1, 2, 6 이다.",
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
            "2101",
            "물리학",
            "3"
          ],
          [
            "2102",
            "수학",
            "2"
          ],
          [
            "2103",
            "공학개론",
            "3"
          ],
          [
            "2104",
            "학습법",
            "1"
          ],
          [
            "2105",
            "화학",
            "3"
          ],
          [
            "2106",
            "NULL",
            "2"
          ],
          [
            "2107",
            "통계학과",
            "3"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM 수강\nWHERE  과목 LIKE '%학';\n-- ㉡\nSELECT COUNT(*) FROM 수강\nWHERE  과목 LIKE '학%';\n-- ㉢\nSELECT COUNT(*) FROM 수강\nWHERE  과목 LIKE '_학';\n-- ㉣\nSELECT COUNT(*) FROM 수강\nWHERE  과목 LIKE '%학%';"
      }
    ]
  },
  {
    "id": 10294,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 45,
    "title": "아래 T 테이블에 SQL ㉠~㉣ 을 실행했을 때 결과를 차례로 나열한 것은?",
    "options": [
      "4, 3, 3, 3",
      "4, 2, 3, 3",
      "3, 2, 2, 3",
      "4, 2, 2, 3"
    ],
    "correctIndex": 3,
    "explanation": "㉠ NULL 이 아닌 값은 10, 30, 10, 0 의 4 개다. ㉡ VAL <> 10 은 30 과 0 의 2 행이다. NULL 은 비교 결과가 UNKNOWN 이라 빠진다. ㉢ NOT (VAL = 10) 도 NULL 행은 NOT UNKNOWN = UNKNOWN 이라 빠져 ㉡ 과 같은 2 행이다. ㉣ NVL 로 NULL 을 0 으로 바꾸면 ID 2 도 0 <> 10 이 참이 되어 30, 0, 0 의 3 행이다. 4, 2, 2, 3 이다. 정답은 ④번이다. ① 은 NULL 이 <> 비교를 통과한다고 보았다. ② 는 NOT 을 붙이면 NULL 행도 참이 된다고 보았다. ③ 은 ㉠ 에서 0 을 NULL 처럼 뺐다. PostgreSQL 16 에서 COALESCE 로 바꿔 실행한 결과도 4, 2, 2, 3 이다.",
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
            "1",
            "10"
          ],
          [
            "2",
            "NULL"
          ],
          [
            "3",
            "30"
          ],
          [
            "4",
            "10"
          ],
          [
            "5",
            "0"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT COUNT(*) FROM T\nWHERE  VAL IS NOT NULL;\n-- ㉡\nSELECT COUNT(*) FROM T\nWHERE  VAL <> 10;\n-- ㉢\nSELECT COUNT(*) FROM T\nWHERE  NOT (VAL = 10);\n-- ㉣\nSELECT COUNT(*) FROM T\nWHERE  NVL(VAL, 0) <> 10;"
      }
    ]
  },
  {
    "id": 10295,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 46,
    "title": "행이 2개 있는 EMP 테이블에 아래 ㉠, ㉡, ㉢ 을 각각 실행한 결과로 옳은 것은? (Oracle 기준)",
    "options": [
      "성공, 성공, 성공",
      "성공, 오류, 성공",
      "성공, 오류, 오류",
      "오류, 오류, 성공"
    ],
    "correctIndex": 1,
    "explanation": "칼럼 추가는 ALTER TABLE … ADD 로 한다. 이미 행이 있는 테이블에 칼럼을 추가하면 기존 행의 새 칼럼은 NULL 이 되므로 ㉠ 은 성공한다. ㉡ 은 기존 행의 C2 가 NULL 이 되어야 하는데 NOT NULL 이라 오류다. ㉢ 은 DEFAULT 0 이 기존 행에도 채워져 NOT NULL 을 만족하므로 성공한다. 정답은 ②번이다. ① 은 NOT NULL 칼럼도 그냥 추가된다고 본 것, ③ 은 DEFAULT 가 기존 행에 채워지지 않는다고 본 것, ④ 는 행이 있으면 칼럼 추가가 안 된다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "-- ㉠\nALTER TABLE EMP ADD (C1 NUMBER);\n-- ㉡\nALTER TABLE EMP\n  ADD (C2 NUMBER NOT NULL);\n-- ㉢\nALTER TABLE EMP\n  ADD (C3 NUMBER DEFAULT 0 NOT NULL);"
      }
    ]
  },
  {
    "id": 10296,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 47,
    "title": "아래처럼 자기 자신을 참조하는 사원 테이블에 INSERT ㉠~㉣ 을 차례로 실행할 때 오류가 발생하는 것만 모두 고른 것은?",
    "options": [
      "없음",
      "㉡",
      "㉡, ㉣",
      "㉠, ㉡"
    ],
    "correctIndex": 1,
    "explanation": "외래키는 같은 테이블의 기본키도 참조할 수 있다(관리자 → 사번). 참조 무결성은 넣는 순간 가리키는 행이 있는지로 검사한다. ㉠ 의 관리자 NULL 은 '관리자 없음' 이라 허용된다. ㉡ 은 아직 없는 사번 3 을 가리켜 오류다. ㉢ 은 있는 사번 1 을 가리켜 성공하고, 그 뒤의 ㉣ 은 사번 3 이 생겼으므로 같은 값인데도 성공한다(㉡ 이 실패해서 사번 2 도 중복이 아니다). 정답은 ②번이다. ① 은 같은 테이블 참조는 검사하지 않는다고 본 것, ③ 은 ㉣ 도 실패한다고 본 것, ④ 는 외래키에 NULL 을 넣을 수 없다고 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 사원 (\n  사번   NUMBER PRIMARY KEY,\n  관리자 NUMBER\n         REFERENCES 사원(사번)\n);\n-- ㉠\nINSERT INTO 사원 VALUES (1, NULL);\n-- ㉡\nINSERT INTO 사원 VALUES (2, 3);\n-- ㉢\nINSERT INTO 사원 VALUES (3, 1);\n-- ㉣\nINSERT INTO 사원 VALUES (2, 3);"
      }
    ]
  },
  {
    "id": 10297,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 48,
    "title": "회원 테이블에 ID 'A', 'B' 만 있을 때 아래 INSERT ㉠~㉣ 의 결과로 옳은 것은? ('㉠·㉡·㉢ 이 위배하는 무결성 / ㉣ 결과' 순서)",
    "options": [
      "참조, 도메인, 개체 / 성공",
      "참조, 도메인, 개체 / 오류",
      "개체, 도메인, 참조 / 성공",
      "참조, 개체, 도메인 / 오류"
    ],
    "correctIndex": 0,
    "explanation": "㉠ 은 회원에 없는 'C' 를 가리켜 외래키, 즉 참조 무결성을 어긴다. ㉡ 의 권수 7 은 CHECK 로 정한 값의 범위를 벗어나 도메인 무결성 위반이다. ㉢ 은 기본키에 NULL 을 넣어 개체 무결성 위반이다. 외래키 칼럼은 NULL 을 허용하므로(가리키는 회원이 아직 없다는 뜻) ㉣ 은 성공한다. 정답은 ①번이다. ② 는 외래키에 NULL 을 넣을 수 없다고 본 것, ③ 은 참조와 개체를 바꿔 본 것, ④ 는 CHECK 와 기본키 위반의 이름을 바꾸고 ㉣ 도 오류로 본 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "sql",
        "code": "CREATE TABLE 대출 (\n  번호   NUMBER PRIMARY KEY,\n  회원ID CHAR(1) REFERENCES 회원(ID),\n  권수   NUMBER\n         CHECK (권수 BETWEEN 1 AND 5)\n);\n\n-- ㉠\nINSERT INTO 대출 VALUES (1, 'C', 2);\n-- ㉡\nINSERT INTO 대출 VALUES (2, 'A', 7);\n-- ㉢\nINSERT INTO 대출 VALUES (NULL, 'B', 1);\n-- ㉣\nINSERT INTO 대출 VALUES (3, NULL, 1);"
      }
    ]
  },
  {
    "id": 10298,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 49,
    "title": "아래 T 테이블(문자 칼럼 V)에서 SQL ㉠, ㉡, ㉢ 으로 조회되는 행 수를 차례대로 나열한 것은? (Oracle 기본 정렬, 문자는 코드값으로 비교)",
    "options": [
      "4, 0, 3",
      "5, 0, 2",
      "4, 4, 3",
      "4, 0, 4"
    ],
    "correctIndex": 0,
    "explanation": "BETWEEN a AND b 는 V >= a AND V <= b 와 같다. 문자는 앞 글자부터 코드값으로 비교하고, 앞부분이 같으면 더 긴 쪽이 크다. 대문자(A~Z)는 소문자(a~z)보다 코드값이 작다. ㉠ 은 B, Bob, C, D 의 4행이다. Dan 은 'D' 로 시작하지만 'D' 보다 길어서 'D' 보다 크므로 빠진다. bob 은 소문자라 'D' 보다 커서 빠진다. ㉡ 은 V >= 'D' AND V <= 'B' 라 동시에 만족하는 값이 없어 0행이다. BETWEEN 은 범위를 거꾸로 써도 알아서 바꿔 주지 않는다. ㉢ 은 범위 밖인 A, bob, Dan 의 3행이다. NULL 은 BETWEEN 도 NOT BETWEEN 도 UNKNOWN 이라 어느 쪽에도 들지 않는다. 정답은 ①번이다. ② 는 Dan 을 'D' 범위 안으로 본 것이고, ③ 은 거꾸로 쓴 범위도 같은 결과를 낸다고 본 것, ④ 는 NULL 행을 NOT BETWEEN 쪽에 넣은 것이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "T",
        "headers": [
          "ID",
          "V",
          "비고"
        ],
        "rows": [
          [
            "1",
            "A",
            "a"
          ],
          [
            "2",
            "B",
            "b"
          ],
          [
            "3",
            "Bob",
            "c"
          ],
          [
            "4",
            "bob",
            "d"
          ],
          [
            "5",
            "C",
            "e"
          ],
          [
            "6",
            "D",
            "f"
          ],
          [
            "7",
            "Dan",
            "g"
          ],
          [
            "8",
            "NULL",
            "h"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "-- ㉠\nSELECT *\nFROM   T\nWHERE  V BETWEEN 'B' AND 'D';\n-- ㉡\nSELECT *\nFROM   T\nWHERE  V BETWEEN 'D' AND 'B';\n-- ㉢\nSELECT *\nFROM   T\nWHERE  V NOT BETWEEN 'B' AND 'D';"
      }
    ]
  },
  {
    "id": 10299,
    "examSetId": "round-55",
    "examLabel": "제55회 (2024년 11월)",
    "round": 55,
    "subject": "2과목",
    "number": 50,
    "title": "아래 EMP 테이블에 대한 SQL 에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "IN 절은 다중 행 서브쿼리를 허용한다.",
      "이름이 'JOHN' 인 직원이 두 명이어도 오류가 발생하지 않는다.",
      "서브쿼리 결과로 반환된 DEPT 값 중 하나라도 일치하면 외부 행이 반환된다.",
      "이름이 'JOHN' 인 직원이 두 명일 경우 오류가 발생한다."
    ],
    "correctIndex": 3,
    "explanation": "`IN` 절은 다중 행 서브쿼리를 허용하므로 EMPNM 이 'JOHN' 인 직원이 두 명이어도 서브쿼리는 두 행의 DEPT 를 반환하고 외부 IN 비교가 정상 동작한다. ④ \"두 명일 경우 오류 발생\" 은 잘못된 설명. ①·②·③ 은 IN 다중 행 서브쿼리에 대한 옳은 설명이다.",
    "_source": "authored",
    "references": [
      {
        "type": "table",
        "caption": "EMP 테이블",
        "headers": [
          "EMPNM",
          "DEPT"
        ],
        "rows": [
          [
            "JOHN",
            "10"
          ],
          [
            "JOHN",
            "20"
          ],
          [
            "SMITH",
            "10"
          ],
          [
            "KIM",
            "30"
          ]
        ]
      },
      {
        "type": "sql",
        "code": "SELECT *\nFROM   EMP\nWHERE  DEPT IN\n       (SELECT DEPT\n          FROM EMP\n         WHERE EMPNM IN\n               ('JOHN', 'SMITH'));"
      }
    ]
  }
];
