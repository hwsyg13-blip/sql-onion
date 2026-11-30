#!/bin/bash
# 검사기 묶음. wt-d21 에서 bash ../chk.sh
(service postgresql status >/dev/null 2>&1 || service postgresql start >/dev/null 2>&1)
for s in "validate-rounds.mjs --strict" check-question-quality.mjs check-answer-leak.mjs verify-sql-results.mjs audit-content.mjs verify-sql-pg.mjs; do
  out=$(node scripts/$s 2>&1)
  echo "== $s: $(echo "$out" | grep -E "Errors: [1-9]|ran [0-9]+|통과|없음|건너뜀|후보|mismatch|MISMATCH|❌|오류" | head -4 | tr '\n' ' ')"
done
npx vite build >/dev/null 2>&1 && echo "build ok" || echo "BUILD FAIL"
node scripts/check-content-tone.mjs 2>&1 | tail -6
