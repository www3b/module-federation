#!/usr/bin/env bash
set -euo pipefail

apps=(home search core)

for app in "${apps[@]}"; do
  echo "==> Installing dependencies for ${app}"
  (cd "${app}" && pnpm install)
done

pids=()
for app in "${apps[@]}"; do
  echo "==> Starting dev server for ${app}"
  (cd "${app}" && pnpm dev) &
  pids+=("$!")
done

cleanup() {
  echo "==> Shutting down dev servers..."
  for pid in "${pids[@]:-}"; do
    kill "${pid}" 2>/dev/null || true
  done
}

trap cleanup EXIT INT TERM

fail=0
for pid in "${pids[@]}"; do
  if ! wait "${pid}"; then
    fail=1
  fi
done

exit "${fail}"
