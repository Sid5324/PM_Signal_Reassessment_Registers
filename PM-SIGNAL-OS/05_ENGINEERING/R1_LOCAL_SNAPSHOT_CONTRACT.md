# R1 local synthetic snapshot contract

Status: PARTIAL synthetic feasibility implementation. See `TE-P2-018`.

## Behavior

The browser keeps an active session in memory by default. A user can explicitly save one synthetic session snapshot to this origin's IndexedDB, confirm replacement of the prior snapshot, restore it only into a session with no signals, staged CSV, selected products or saved filters, and separately confirm deletion of the saved snapshot. The snapshot includes the research question, up to three selected product labels, up to ten named ledger filters, up to ten manual candidate themes and their signal IDs, synthetic signal text, provenance and correction history; it does not contain the original selected file, staging text or downloaded exports. Saved names and search terms are included and must also be synthetic.

Version 5 stores a bounded JSON payload (2 MiB; 1,000 records) in a single transaction, including separate supporting and manually designated counter-evidence IDs for themes. Versions 1–4 are accepted and migrated in memory with absent fields defaulted to empty; they are not overwritten until an explicit save. Before writing or applying a restored payload, the implementation validates its version, synthetic declaration, basic field bounds, product selections, filters, themes and references, disjoint evidence roles, IDs, dates, correction chain and duplicate IDs/keys. A failed, missing or unsupported snapshot is not applied. Restoring reconstructs the local in-memory store and its demonstration claim. Late file reads and imports remain guarded by the session staging generation.

Only records declared `synthetic` are accepted into a saved snapshot. The interface disables the real-source option pending rights and lifecycle controls. A declaration is not proof that content is actually synthetic: users must not enter real or sensitive data into this feasibility prototype.

## Lifecycle and limits

- Snapshot storage is a separate copy. Removing current session signals does not delete it; the confirmation explains this, and the user must delete the snapshot separately. Downloaded files and the original CSV are also separate.
- Browser storage can be denied, cleared or evicted. It is not a backup, does not provide cross-device sync, encryption, user authentication, secure memory erasure, retention enforcement or production durability.
- Save is a point-in-time, explicit replacement; multiple tabs are not coordinated and a later confirmed save may replace a previous one. The UI prevents session removal while a snapshot operation in that tab is in progress, and refuses to apply a restore if staging or the research question changed while it was loading.
- A corrupted/unsupported payload is rejected; only version 1–4-to-5 in-memory migration exists. There is no export/import backup format or quota-recovery workflow yet. Error messages omit imported text.

## Required before real data or release acceptance

Establish rights per source, retention and deletion semantics across every copy, privacy/PII handling, device and access security, multi-tab conflict policy, schema migration, quota/eviction handling, backup/recovery, and full acceptance evidence. Do not describe the synthetic snapshot as production-ready or a complete R1 persistence implementation.
