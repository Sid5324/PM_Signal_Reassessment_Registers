# ADR-009: Cloudflare-hosted R1 direction

Status: SELECTED by the project owner on 2026-12-19; implementation and live feasibility remain incomplete. Supersedes ADR-008's local-first R1 deployment decision, while retaining its synthetic evidence as feasibility work.

## Decision

Build R1 for Cloudflare hosting, with a small resource footprint. Prefer a single coherent application deployment and only the backing services needed by the confirmed design; do not create separate apps for individual features or automatically repurpose existing deployments. A Worker and D1 are candidates for server-side application logic and relational state; a final deployment topology depends on identifying the existing PM Intelligence resources and verifying compatibility.

The existing browser-only harness is reusable prototype and test evidence, not the selected production architecture. Existing local snapshots remain synthetic development artifacts; they are not Cloudflare storage or a migration mechanism for production data.

## Account discovery and boundaries

Read-only Cloudflare inventory on 2026-12-19 found one Worker (`pm-intelligence-api`), one Pages project (`pm-intelligence-web`) and one D1 database (`pm-intelligence-os`). The Worker is bound to that database and other services, and the Pages project has an existing production deployment. Similar names do not establish that these belong to PM Signal OS. The user was asked whether to reuse them; until that relationship and compatibility are established, do not change their code, bindings, database, settings or data.

The Cloudflare connection could not read subscriptions because it lacks Billing Read or Billing Write. The account's actual plan, current usage and exposure to overage charges are therefore unverified. Use no paid service, paid overage, billable model inference, paid upgrade or subscription. Avoid external resource creation or live requests with material usage until a target and no-spend controls are established. A free-tier allowance cannot be assumed to cap charges on a paid account. [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/); [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/).

## Required before hosted acceptance

- Confirm whether the existing PM Intelligence deployment is the intended target, then inspect its source ownership, configuration, bindings, data and compatibility without changing them. Preserve working services and avoid extra applications.
- Verify account plan, budget controls and existing usage; design for predictable bounded operations and handle exhausted quotas without enabling paid overages.
- Select server-side identity and enforce per-owner or per-workspace authorization on every operation. Test cross-owner access denial, direct API calls, inputs and export boundaries.
- Establish dataset rights, retention, deletion and recovery before admitting real data. Continue development with synthetic fixtures and deterministic, model-free paths.
- Execute controlled Cloudflare runtime, D1, migration, recovery and quota/error-path tests. Local SQLite and browser tests do not establish Cloudflare compatibility or release readiness.

The user's hosting preference authorizes the architecture direction; it does not establish rights over particular datasets or constitute release acceptance.
