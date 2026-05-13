#!/usr/bin/env bash
# Run the cohort baseline against the 20 gen-1 variants in spf-variants.
# Output: ~/src/spf-variants/.cohort/baseline.json + .md
set -euo pipefail
cd "$(dirname "$0")/.."
pnpm evaluate \
  --variants-dir "$HOME/src/spf-variants/app" \
  --goal "$HOME/src/spf-variants/GOAL.md" \
  --intake "$HOME/src/spf-variants/intake/example-tax-threshold.md" \
  --shape sequential \
  --output "$HOME/src/spf-variants/.cohort/baseline.json" \
  --verbose
