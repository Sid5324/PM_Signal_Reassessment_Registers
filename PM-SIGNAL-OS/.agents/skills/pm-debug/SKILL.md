---
name: pm-debug
description: Diagnose a PM Signal OS failure from its failing test and relevant implementation with minimal context expansion.
---

# PM Signal OS Debug

Start with the failing command, its relevant log tail, the target test, and the directly exercised source. Reproduce before changing behavior when practical.

State the suspected root cause, fix the narrow cause rather than symptoms, rerun the failing test, then run the immediate regression set. Preserve evidence and update traceability only if behavior is actually evidenced.

Escalate rather than guessing when failure resolution needs an architecture, source-rights, deployment, or cost decision.
