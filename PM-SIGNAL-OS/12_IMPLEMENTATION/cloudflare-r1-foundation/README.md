# Cloudflare R1 project foundation

This is a proposed D1-compatible schema with synthetic local SQLite contract tests for project name, research question, archive state and up to three product labels. It is not an application, deployed migration, Cloudflare runtime test, authentication system or authorization boundary.

Run `python -m unittest discover -s test -v` from this directory. No Cloudflare account or network request is needed for the test. SQLite success does not establish D1 compatibility; run a controlled synthetic D1 compatibility test only after the target and account cost controls are established.

The SQL uses prefixed names to make collision review easier, not to grant permission to apply it. Never apply it to an existing database until the owner confirms the target, existing schema and dependencies have been reviewed, a backup/recovery plan exists, and the migration is approved. Do not overwrite or repurpose the existing PM Intelligence deployment based on naming alone.

Before exposing a hosted endpoint: authenticate requests, derive `owner_id` from verified server-side identity, enforce ownership on every read and write including product operations, handle concurrent writes and budget exhaustion, and test cross-owner denial. The database does not enforce identity or normalize product names by itself; callers must supply a canonical normalized name and bind query values. Real data remains blocked until rights, retention, deletion and security controls are verified.
