# 63회(2026-11-14) 기출 복원 검수 기록

## 출처
| 출처 | 확인 결과 |
|---|---|
| 문어CBT(sqldpass.com) 63회 정리본 `blog/past-exam/sqld-2026-63` · `past-exams/1792` | 50문항 전부 확인. 출제 포인트·표·SQL 값의 기준. 문장·해설·표 구성은 새로 씀(사이트 저작권 안내: 원문은 권리 주장 안 함, 사이트가 쓴 해설·그림·표·편집은 보호) |
| 유튜브 6편 — 데이널 1과목(aJemRTL2zl0), PATH 50문항(t3gZ5KBskBo), 시험 일주일 남은 널 위해 정답(cEXRynV4gV4), 축합격 1편 1~30(mcCYu_LaPwk)·2편 31~50(TBP-1ra4opI)·유형분석(6LiS0AqeOJg) | 제목·채널만 확인(oEmbed). 영상 내용은 이 작업 환경에서 열 수 없어 교차 대조 못 함 → 같은 번호 문항 보완은 영상 확인 후 후속 PR |

## 검증
- 정답 50개: 출처 정답과 직접 풀이 대조 → 모두 일치.
- SQL 결과형: PostgreSQL 16 재현 — 16(12), 23(999, 100), 24(8425), 25(VVIP, VIP), 26(NVL 만 NULL 위치 다름), 28(6, 6), 30(6), 31(1005 CNT 4·TOT 10, 1003 CNT 3, BETWEEN 으로 바꾸면 결과 다름), 32(EXCEPT → 1, 2), 37(1), 43(4, 9, 15, 12, 6, 6), 45(재귀 CTE 7·5·7·7), 48(2).
- Oracle 전용 동작(PG 와 다름): 41 NATURAL JOIN 칼럼에 T2. 접두어 → ORA-25155(PG 는 허용) — verify-sql-pg 에 이 경우를 '기대한 오류' 로 세는 규칙 추가. 50 CHAR 끼리 공백 채움 비교, 44 ROUND(날짜, 'MONTH'), 27 ROWNUM 은 Oracle 규칙으로 판정.
- 도식: 5(바커 표기 — 그림 설명 표), 6(M:N 해소 — 보기마다 mermaid ERD). 390px 캡처 확인, 63회 50문항 표 넘침 0, SQL 한 줄 39칸 이내.
- 검사기: validate --strict(기존 오탐 1·3 그대로), 품질·정답 노출·verify-sql-results(mismatch 0)·verify-sql-pg(mismatch 0)·audit(후보 없음)·말투 검사·build ok.

## 출처와 다르게 둔 것
- 32 보기의 EXCEPT 는 Oracle 기준 문항이라 MINUS 로 표기.
- 15·16·23 등 SQL 은 모바일 폭(39칸)에 맞춰 줄을 나눔. 값·정답은 그대로.
