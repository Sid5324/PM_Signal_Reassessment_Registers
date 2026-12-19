---
name: pm-release-gate
description: Assess whether a PM Signal OS release has sufficient traced, executed evidence to move to the next release.
---

# PM Signal OS Release Gate

Read the release plan, canonical requirement/traceability rows, test evidence, risk register, dependency register, and current blockers. Verify each release acceptance scenario is executed with applicable evidence, not merely planned.

Check that security, accessibility, privacy/retention, budget, rollback, and deployment claims are supported for the chosen profile. Report `PASS`, `PARTIAL`, `FAIL`, or `BLOCKED` with exact gaps.

Never advance a release, deploy, or remove safeguards solely to meet a schedule.
