#!/usr/bin/env bash
# scripts/score.sh — SPF fitness function (the cheap, mechanizable half)
#
# Inheriting goal-md's runnable-fitness contract: this script outputs a score
# and a per-check breakdown that an agent (or a human) can read.
#
# Usage:
#   ./scripts/score.sh          # report only; exit 0 even on failures
#   ./scripts/score.sh --strict # exit non-zero if any check fails
#   ./scripts/score.sh --json   # machine-readable output (one JSON object)
#
# The cheap checks live here. The expensive/visual checks (does the page earn
# the press release? does the merchant trust this at 11pm?) stay in GOAL.md
# as read-aloud checks. Use both together.

set -uo pipefail

mode="report"
for arg in "$@"; do
  case "$arg" in
    --strict) mode="strict" ;;
    --json) mode="json" ;;
    -h|--help)
      sed -n '2,17p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *)
      echo "unknown arg: $arg" >&2
      exit 2
      ;;
  esac
done

# Find repo root (where package.json lives next to app/)
root="$(pwd)"
while [[ "$root" != "/" ]] && [[ ! -f "$root/package.json" || ! -d "$root/app" ]]; do
  root="$(dirname "$root")"
done
if [[ "$root" == "/" ]]; then
  echo "could not find SPF repo root (no package.json + app/ in ancestry)" >&2
  exit 2
fi
cd "$root"

declare -a results        # one line per check: status|name|detail
passed=0
total=0

check() {
  local name="$1"; local status="$2"; local detail="${3:-}"
  results+=("$status|$name|$detail")
  total=$((total + 1))
  [[ "$status" == "pass" ]] && passed=$((passed + 1))
}

# Check 1: no lorem ipsum anywhere under app/
if grep -rIli --include="*.tsx" --include="*.ts" -e "lorem" -e "ipsum" app/ 2>/dev/null | head -1 > /tmp/spf-c1; then
  if [[ -s /tmp/spf-c1 ]]; then
    check "no lorem ipsum" "fail" "$(cat /tmp/spf-c1)"
  else
    check "no lorem ipsum" "pass"
  fi
else
  check "no lorem ipsum" "pass"
fi
rm -f /tmp/spf-c1

# Check 2: no __PLACEHOLDER__ strings under app/
if grep -rE --include="*.tsx" --include="*.ts" "__[A-Z][A-Z_]+__" app/ 2>/dev/null | head -1 > /tmp/spf-c2; then
  if [[ -s /tmp/spf-c2 ]]; then
    check "no __PLACEHOLDER__ strings" "fail" "$(cat /tmp/spf-c2)"
  else
    check "no __PLACEHOLDER__ strings" "pass"
  fi
else
  check "no __PLACEHOLDER__ strings" "pass"
fi
rm -f /tmp/spf-c2

# Check 3: no round-thousand numbers (heuristic — $1000, $5000, $10000 etc.
# without a comma). Allows $1,000. False-positive prone — keep loose.
if grep -rE --include="*.tsx" --include="*.ts" -o '\$[0-9]{4,}([^,0-9]|$)' app/ 2>/dev/null | grep -E '\$[0-9]+(000+)([^,0-9]|$)' > /tmp/spf-c3; then
  if [[ -s /tmp/spf-c3 ]]; then
    check "no round-thousand numbers" "fail" "$(head -1 /tmp/spf-c3)"
  else
    check "no round-thousand numbers" "pass"
  fi
else
  check "no round-thousand numbers" "pass"
fi
rm -f /tmp/spf-c3

# Check 4: exactly one route (one page.tsx, no route.ts)
route_count=$(find app -type f \( -name "page.tsx" -o -name "route.ts" \) 2>/dev/null | wc -l | tr -d ' ')
if [[ "$route_count" == "1" ]]; then
  check "one route only" "pass"
else
  check "one route only" "fail" "found $route_count route files (expected 1)"
fi

# Check 5: no backend code (no app/api/, no non-allowlisted files in lib/)
# Allowlisted: lib/utils.ts (shadcn cn() helper). Adding business logic to lib/ is still a fail.
if [[ -d "app/api" ]]; then
  check "no backend code" "fail" "app/api/ exists"
else
  extra=$(find lib -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | grep -v "^lib/utils\.ts$" | head -1)
  if [[ -n "$extra" ]]; then
    check "no backend code" "fail" "lib/ contains non-allowlisted file: $extra"
  else
    check "no backend code" "pass"
  fi
fi

# Check 6: TypeScript clean
if pnpm check > /tmp/spf-c6.log 2>&1; then
  check "TypeScript clean" "pass"
else
  check "TypeScript clean" "fail" "see /tmp/spf-c6.log"
fi

# Check 7: no empty className attributes
if grep -rE --include="*.tsx" 'className=""' app/ 2>/dev/null | head -1 > /tmp/spf-c7; then
  if [[ -s /tmp/spf-c7 ]]; then
    check "no empty className" "fail" "$(cat /tmp/spf-c7)"
  else
    check "no empty className" "pass"
  fi
else
  check "no empty className" "pass"
fi
rm -f /tmp/spf-c7

# ---- output ----
if [[ "$mode" == "json" ]]; then
  printf '{"score":%d,"total":%d,"checks":[' "$passed" "$total"
  first=1
  for line in "${results[@]}"; do
    IFS='|' read -r status name detail <<< "$line"
    [[ $first -eq 0 ]] && printf ','
    printf '{"status":"%s","name":"%s","detail":"%s"}' \
      "$status" "$name" "$(echo "$detail" | sed 's/"/\\"/g')"
    first=0
  done
  printf ']}\n'
else
  for line in "${results[@]}"; do
    IFS='|' read -r status name detail <<< "$line"
    if [[ "$status" == "pass" ]]; then
      printf '[\033[32m✓\033[0m] %s\n' "$name"
    else
      printf '[\033[31m✗\033[0m] %s — %s\n' "$name" "$detail"
    fi
  done
  echo ""
  printf 'Score: %d/%d\n' "$passed" "$total"
fi

# Exit code
if [[ "$mode" == "strict" ]] && [[ "$passed" -lt "$total" ]]; then
  exit 1
fi
exit 0
