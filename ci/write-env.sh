#!/usr/bin/env bash
# CI only: writes this repo's env file from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the Built-in Agents will fail"
# The quickstart runtime and the page runtimes (doc: export OPENAI_API_KEY=... in the terminal running npx tsx server.ts;
# BuiltInAgent's openai: models read it)
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > MyCopilotApp/.env
