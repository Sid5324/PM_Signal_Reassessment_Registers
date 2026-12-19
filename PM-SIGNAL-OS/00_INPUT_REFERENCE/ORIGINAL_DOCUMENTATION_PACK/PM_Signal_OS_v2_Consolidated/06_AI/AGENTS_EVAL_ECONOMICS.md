# AI Studio, smart work and evaluation
Execution levels: 1 deterministic (cost, scoring, filters), 2 bounded model call (classification/draft), 3 delegated workflow (research/evaluation), 4 scheduled monitoring. Human owns strategy, launch and external write approvals.

Skill contract: id/version, objective, input/output schema, context selectors, tools, permissions, maximum steps/tokens/time/cost, retries, validation, approval and trace. Skills: research planning, source discovery, verification, customer synthesis, JTBD, market sizing, model comparison, AI suitability, prompt/RAG assessment, rubric generation, test cases, failure clustering, strategy challenge, document drafting, growth analysis, outcome review.

Agent flow: intent → context retrieval → plan → budget/permission preflight → deterministic tools and bounded calls → schema validation → evidence verification → approval → deliverable and trace. Treat documents as untrusted data. Cancel/stop limits and persist intermediate state.

AI configuration pins provider/model, parameters, prompt version, context snapshot, tool schema, retrieval config and workflow version. Evaluation compares configurations on same holdout dataset; separate dev from holdout; report incomplete runs and non-determinism. Metrics: task success, correctness, groundedness, retrieval recall/precision, tool correctness, privacy, structured output validity, latency, cost and escalation. Calibrate judge against human labels, do not treat synthetic tests as customer validation.

Cost per successful task = total inference + retry + tool costs divided by number of successful tasks; undefined if zero successes. Include price version, currency, token counts, assumptions, caching and unknown costs. Use hard quota reservations and deterministic fallback.

Responsible AI: no unauthorised actions, no secret leakage, explicit fallback/abstention, critical test failures block recommendation. Release snapshots compare model/prompt/data/retrieval/tools/workflow; shadow/canary and rollback only where external systems permit. Trace failures can become proposed test cases after redaction and human approval.
