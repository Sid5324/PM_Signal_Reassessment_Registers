# ADR-007 — Local-First Feasibility Profile

Status: PROVISIONAL  
Date: 2026-12-18

## Decision

Use a local, single-user, synthetic/authorised-fixture feasibility profile for the next R1 core experiments. Do not select a production storage, authentication provider, Cloudflare configuration or deployment target yet.

## Context

The current Cloudflare-first design is a proposed baseline, while free Worker CPU and account behavior are not locally validated. The existing harness has proved pure TypeScript contracts but no persistence or hosted authorisation. Selecting a hosted profile now would require material choices about identity, tenancy, data rights and infrastructure that remain unsupported by evidence.

## Consequences

- Enables scope, interaction and data-lifecycle work without paid services or an account.
- Keeps raw sources synthetic/authorised and in-memory for the current executable proof.
- Defers multi-user collaboration, tenant-isolation claims, connector work and Cloudflare/D1 implementation.
- Requires a later explicit ADR for durable local storage, and another for hosted deployment.

## Revisit trigger

The user chooses hosted multi-workspace, or the local vertical slice passes its functional/security evidence and needs persistence.
