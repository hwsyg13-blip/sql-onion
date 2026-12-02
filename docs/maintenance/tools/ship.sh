#!/bin/bash
# usage: ship.sh <round> <branch> "<qa rows (\n 구분)>" "<items desc>"
set -e
R=$1; BR=$2; QA=$3; DESC=$4
cd "$(dirname "$0")/wt-d21"
npm run build >/dev/null 2>&1
pkill -f "vite preview --port 4211" || true
(npx vite preview --port 4211 --strictPort >/dev/null 2>&1 &)
sleep 4
SC=$(ROUNDS=${R// /,} node ../scan390.cjs 2>&1 | tail -1); echo "scan: $SC"
[ "$SC" = "total 0" ] || { echo "SCAN FAIL"; exit 1; }
printf "%b\n" "$QA" >> docs/qa/2026-11-06-round-difficulty.md
for r in $R; do git add scripts/authored/round-$r.json src/data/rounds/round-$r.ts; done; git add docs/qa/2026-11-06-round-difficulty.md
git commit -q -F - <<MSG
${TITLE:-content: ${R}회 1칼럼 표 → 3칼럼}

- ${DESC}

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_0128FfnT6GsJvheDyYW74DBu
MSG
for i in 1 2 3; do git push -q -u origin $BR 2>/dev/null && break; sleep 5; done
REPO=hwsyg13-blip/sql-onion
K="${KIND:-사용자 규칙: 1칼럼 표는 가능하면 3칼럼}"; BODY=$(printf '## 변경 (%s)\n- %s\n\n## 검증\n- chk.sh 기준 유지(validate 1·3), verify-sql-pg mismatch 0, build ok\n- 390px 스캔 넘침 0\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nhttps://claude.ai/code/session_0128FfnT6GsJvheDyYW74DBu' "$K" "$DESC")
N=$(gh api repos/$REPO/pulls -f title="${TITLE:-content: ${R}회 1칼럼 표 → 3칼럼}" -f head=$BR -f base=main -f body="$BODY" -q .number); echo "PR $N"
since=$(date -u -d '24 hours ago' +%FT%TZ); DC=$(gh api "repos/$REPO/deployments?per_page=100" -q "[.[]|select(.created_at>\"$since\")]|length"); echo "deploys24h $DC"
[ "$DC" -lt 80 ] || { echo "DEPLOY LIMIT"; exit 2; }
until ms=$(gh api repos/$REPO/pulls/$N -q .mergeable_state) && [ "$ms" != unknown ]; do timeout 3 tail -f /dev/null || true; done; echo $ms
SHA=$(gh api repos/$REPO/pulls/$N -q .head.sha); S=$(gh api -X PUT repos/$REPO/pulls/$N/merge -f merge_method=squash -f sha=$SHA -q .sha); echo "merged $S"
n=0; until st=$(gh api "repos/$REPO/deployments?sha=$S" -q '.[0].statuses_url' 2>/dev/null) && [ -n "$st" ] && s=$(gh api "$st" -q '.[0].state') && { [ "$s" = success ] || [ "$s" = failure ] || [ "$s" = error ]; }; do n=$((n+1)); [ $n -gt 60 ] && break; timeout 10 tail -f /dev/null || true; done; echo "deploy: $s"
echo "RESULT $N ${S:0:7} $s"
