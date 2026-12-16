#!/usr/bin/env bash
# Book a discovery call in Hex Digital's sandbox: list the times, request the
# first, then read the call back. The sandbox holds, emails and books nothing.
# Needs curl and jq.
set -euo pipefail

API="https://www.hexdigital.com/api/v1/sandbox"

# 1. The times on offer (the first page; follow nextCursor for more).
times=$(curl -fsS "$API/discovery-calls/times?limit=5")
echo "$times" | jq -r '.times[] | "\(.label)  \(.start)"'
start=$(echo "$times" | jq -r '.times[0].start')

# 2. Request the first one. confirms@example.com reads as confirmed.
call=$(curl -fsS -X POST "$API/discovery-calls" \
  -H "content-type: application/json" \
  -H "Idempotency-Key: $(uuidgen 2>/dev/null || cat /proc/sys/kernel/random/uuid)" \
  -d "$(jq -n --arg start "$start" '{
    start: $start,
    relationship: "prospective-client",
    name: "Sam Example",
    email: "confirms@example.com",
    company: "Example Ltd",
    role: "Head of Digital",
    exploring: ["Website redesign"],
    timing: "Want to start this quarter",
    budget: "Being agreed",
    summary: "We want to rebuild our marketing site on a headless CMS and would like to talk through the approach."
  }')")
echo "$call" | jq .
id=$(echo "$call" | jq -r '.id')

# 3. Whether the person has confirmed.
curl -fsS "$API/discovery-calls/$id" | jq '{id, status, label}'
