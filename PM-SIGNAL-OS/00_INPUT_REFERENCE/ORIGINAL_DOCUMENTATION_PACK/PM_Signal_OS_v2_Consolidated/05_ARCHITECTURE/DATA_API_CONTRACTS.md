# Logical data model and API inventory
All tenant-owned records contain workspace_id, stable id, created_at, updated_at, version; enforce scope on every join. Immutable source snapshot and version records retain provenance subject to retention/deletion. Use optimistic concurrency for edits.

| Domain | Entities |
|---|---|
| Identity | User, Workspace, Membership, Permission |
| Research | ResearchProject, Question, Source, SourceSnapshot, ImportJob, Signal |
| Intelligence | Classification, Theme, ThemeMembership, Entity, Edge, Claim, Evidence, Citation |
| Discovery | Segment, Journey, JTBD, Problem, Opportunity, Solution |
| Decisions | Objective, Hypothesis, Experiment, Result, Decision, Alternative, Score |
| Delivery | Document, DocumentVersion, Requirement, Initiative, Release, Outcome, Learning |
| AI | Provider, Model, PriceVersion, PromptVersion, ContextSnapshot, DatasetVersion, TestCase, Rubric, EvalRun, EvalResult |
| Agents | Skill, Tool, WorkflowVersion, Execution, Approval, Trace, Span, Failure |
| Governance | AuditEvent, Policy, Risk, UsageRecord, Budget, Watchlist, Alert, DeletionRequest |

Many-to-many evidence links include relation (supports/contradicts/neutral), exact locator and version. Edges have type, validity interval and evidence. Evaluation runs pin dataset, prompt, model, retrieval, rubric and workflow configuration. Outcome records distinguish expected vs observed and association vs causation.

API prefix /api/v1; tenant inferred from authorised workspace selection. Proposed resources: /projects, /products, /sources, /imports, /signals, /themes, /evidence, /claims, /graph, /opportunities, /objectives, /hypotheses, /experiments, /decisions, /documents, /requirements, /models, /prompts, /datasets, /evaluations, /workflows, /executions, /approvals, /traces, /usage, /releases, /outcomes, /alerts, /members. R1 only exposes its vertical slice; future resources phased.

GET list uses cursor and limit; POST creates with idempotency key where applicable; PATCH uses version; DELETE follows retention policy. Job start returns 202 and job ID; status endpoint returns state and error reason. Error envelope: code, message, request_id, retryable, optional field errors. Never expose credentials or raw internal stack.

Indexes: workspace+id, source+external_id, project+product, job state+next_attempt, evaluation run+case, evidence target+relation; measure D1 row reads before adding indexes. SQL DDL and OpenAPI executable specifications still must be written and validated.
