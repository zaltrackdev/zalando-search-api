#!/usr/bin/env bash
# Search Zalando – cURL example
# Usage: ZALTRACK_API_KEY=your-key bash search.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://www.zaltrack.dev/api/v1/search" \
  -H "Authorization: Bearer ${ZALTRACK_API_KEY}" \
  --data-urlencode 'query=nike trainers' \
  --data-urlencode marketplace=de
