#!/usr/bin/env bash
# Runs every migration plus the security tests against a throwaway local Postgres.
# Requires Postgres 16 binaries (installed in the dev container). Nothing touches the real Supabase project.
set -euo pipefail
cd "$(dirname "$0")/.."

PGBIN=${PGBIN:-/usr/lib/postgresql/16/bin}
WORK=$(mktemp -d)
RUN_AS=""
if [ "$(id -u)" = "0" ]; then RUN_AS="runuser -u postgres --"; chown postgres "$WORK"; fi

cleanup() { $RUN_AS "$PGBIN/pg_ctl" -D "$WORK/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$WORK"; }
trap cleanup EXIT

$RUN_AS "$PGBIN/initdb" -D "$WORK/data" -U postgres -A trust >/dev/null
$RUN_AS "$PGBIN/pg_ctl" -D "$WORK/data" -o "-c listen_addresses='' -k $WORK" -l "$WORK/log" -w start >/dev/null

PSQL="$RUN_AS psql -h $WORK -U postgres -v ON_ERROR_STOP=1 -q -d postgres"
$PSQL -f supabase/tests/supabase_stubs.sql
for f in supabase/migrations/*.sql; do $PSQL -f "$f"; done
$PSQL -tA -f supabase/tests/rls_test.sql 2>&1 | sed 's/^psql:[^:]*:[0-9]*: //' | grep -E 'PASS|FAIL|ERROR|ALL '
