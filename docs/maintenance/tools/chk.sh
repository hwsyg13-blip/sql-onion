#!/bin/bash
# 검사기 묶음. wt-d21 에서 bash ../chk.sh
(service postgresql status >/dev/null 2>&1 || service postgresql start >/dev/null 2>&1)
v=$(node scripts/validate-rounds.mjs --strict 2>&1); echo "== validate --strict: ERROR $(echo "$v" | grep -c "\[ERROR\]") · WARN $(echo "$v" | grep -c "\[WARN\]") (기준 1·3 = 51-2-29 NTILE 보기·48-43·54-36 ROWNUM 함정·49-49 개념형, 모두 오탐)"
for s in check-question-quality.mjs check-answer-leak.mjs verify-sql-results.mjs audit-content.mjs verify-sql-pg.mjs; do
  out=$(node scripts/$s 2>&1)
  echo "== $s: $(echo "$out" | grep -E "Errors: [1-9]|ran [0-9]+|통과|없음|건너뜀|후보|mismatch|MISMATCH|❌|오류" | head -4 | tr '\n' ' ')"
done
npx vite build >/dev/null 2>&1 && echo "build ok" || echo "BUILD FAIL"
node scripts/check-content-tone.mjs 2>&1 | tail -6
