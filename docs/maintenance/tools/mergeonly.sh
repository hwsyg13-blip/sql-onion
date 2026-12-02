#!/bin/bash
REPO=hwsyg13-blip/sql-onion; N=$1
until ms=$(gh api repos/$REPO/pulls/$N -q .mergeable_state) && [ "$ms" != unknown ]; do timeout 3 tail -f /dev/null || true; done; echo $ms
SHA=$(gh api repos/$REPO/pulls/$N -q .head.sha); S=$(gh api -X PUT repos/$REPO/pulls/$N/merge -f merge_method=squash -f sha=$SHA -q .sha); echo "merged $S"
n=0; until st=$(gh api "repos/$REPO/deployments?sha=$S" -q '.[0].statuses_url' 2>/dev/null) && [ -n "$st" ] && s=$(gh api "$st" -q '.[0].state') && { [ "$s" = success ] || [ "$s" = failure ] || [ "$s" = error ]; }; do n=$((n+1)); [ $n -gt 60 ] && break; timeout 10 tail -f /dev/null || true; done; echo "deploy: $s"
echo "RESULT $N ${S:0:7} $s"
