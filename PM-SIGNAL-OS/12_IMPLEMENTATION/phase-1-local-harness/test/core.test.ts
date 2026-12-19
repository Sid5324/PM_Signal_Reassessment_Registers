import { describe, expect, it } from "vitest";
import {
  MAX_IMPORT_BYTES,
  InMemoryEvidenceStore,
  InMemoryJobLedger,
  correctIntent,
  createOpportunityBrief,
  exportBriefMarkdown,
  importCsv,
  summariseByIntent,
} from "../src/core.js";

const importedAt = "2026-12-18T00:00:00.000Z";

function request(overrides: Partial<Parameters<typeof importCsv>[0]> = {}) {
  return {
    workspaceId: "workspace_1",
    source: {
      id: "source_1",
      label: "Synthetic survey",
      rights: "synthetic" as const,
      capturedAt: "2026-12-17T00:00:00.000Z",
    },
    csv: [
      "product,comment,id,date,rating",
      "Atlas,Please add CSV export,a-1,2026-12-01,5",
      "Atlas,The import is slow,a-2,2026-12-02,2",
      "Nova,Please add CSV export,a-1,2026-12-01,5",
      "Nova,,a-3,2026-12-03,4",
      "Nova,Good,a-4,not-a-date,4",
    ].join("\n"),
    columnMap: {
      product: "product",
      comment: "text",
      id: "external_id",
      date: "occurred_at",
      rating: "rating",
    },
    budget: { remainingImportOperations: 1, remainingWrites: 10 },
    ...overrides,
  };
}

describe("Phase 1 deterministic import harness", () => {
  it("rejects an unknown-rights source before parsing data", async () => {
    const result = await importCsv(request({ source: { ...request().source, rights: "unknown" } }), importedAt);
    expect(result.state).toBe("rejected_source");
    expect(result.records).toEqual([]);
  });

  it("imports valid synthetic rows with provenance and reports duplicate/invalid rows", async () => {
    const result = await importCsv(request(), importedAt);
    expect(result.state).toBe("succeeded");
    if (result.state !== "succeeded") throw new Error("Expected success");
    expect(result.summary).toMatchObject({ receivedRows: 5, acceptedRows: 2, duplicateRows: 1, invalidRows: 2 });
    expect(result.records[0]?.provenance).toMatchObject({ sourceId: "source_1", sourceRights: "synthetic", inputRow: 2 });
    expect(result.issues.map((issue) => issue.code).sort()).toEqual(["INVALID_DATE", "MISSING_REQUIRED"]);
  });

  it("is idempotent when accepted deduplication keys are supplied on a retry", async () => {
    const first = await importCsv(request(), importedAt);
    if (first.state !== "succeeded") throw new Error("Expected success");
    const second = await importCsv(request({ existingDedupKeys: new Set(first.acceptedDedupKeys) }), importedAt);
    expect(second.state).toBe("succeeded");
    if (second.state !== "succeeded") throw new Error("Expected success");
    expect(second.records).toEqual([]);
    expect(second.summary.duplicateRows).toBe(3);
  });

  it("pauses before parsing when operation budget is exhausted", async () => {
    const result = await importCsv(request({ budget: { remainingImportOperations: 0, remainingWrites: 10 } }), importedAt);
    expect(result.state).toBe("paused_budget");
    expect(result.summary.receivedRows).toBe(0);
  });

  it("pauses without records when the bounded write reservation is insufficient", async () => {
    const result = await importCsv(request({ budget: { remainingImportOperations: 1, remainingWrites: 1 } }), importedAt);
    expect(result.state).toBe("paused_budget");
    expect(result.records).toEqual([]);
    expect(result.summary.requiredWrites).toBe(2);
  });

  it("rejects dangerous mapping keys and leaves Object.prototype untouched", async () => {
    const mapping = Object.create(null) as Record<string, string>;
    mapping.product = "product";
    mapping.comment = "text";
    mapping.__proto__ = "rating";
    await expect(importCsv(request({ columnMap: mapping }), importedAt)).rejects.toThrow("CSV column mapping is invalid");
    expect((Object.prototype as Record<string, unknown>).polluted).toBeUndefined();
  });

  it("bounds oversized input before record creation", async () => {
    const oversizedCsv = `product,comment\nAtlas,${"a".repeat(MAX_IMPORT_BYTES)}`;
    await expect(importCsv(request({ csv: oversizedCsv }), importedAt)).rejects.toThrow("CSV exceeds");
  });

  it("counts one malformed row once even when it has multiple validation issues", async () => {
    const csv = [
      "product,comment,id,date,rating",
      "Atlas,Useful,a-1,not-a-date,9",
    ].join("\n");
    const result = await importCsv(request({ csv }), importedAt);
    expect(result.state).toBe("succeeded");
    expect(result.summary).toMatchObject({ acceptedRows: 0, invalidRows: 1 });
    expect(result.issues).toHaveLength(2);
  });

  it("rejects calendar-invalid dates and duplicate headers", async () => {
    const invalidDate = [
      "product,comment,id,date,rating",
      "Atlas,Useful,a-1,2026-02-30,4",
    ].join("\n");
    const dateResult = await importCsv(request({ csv: invalidDate }), importedAt);
    expect(dateResult.summary).toMatchObject({ acceptedRows: 0, invalidRows: 1 });
    expect(dateResult.issues[0]?.code).toBe("INVALID_DATE");
    const duplicateHeaders = [
      "product,comment,comment",
      "Atlas,Useful,Again",
    ].join("\n");
    await expect(importCsv(request({ csv: duplicateHeaders, columnMap: { product: "product", comment: "text" } }), importedAt)).rejects.toThrow("headers must be unique");
  });

  it("supports deterministic analysis, preserved human correction, and stable evidence-only export", async () => {
    const result = await importCsv(request(), importedAt);
    if (result.state !== "succeeded") throw new Error("Expected success");
    const corrected = correctIntent(result.records[1]!, "reviewer_1", importedAt, "feature_request");
    const records = [result.records[0]!, corrected];
    const summary = summariseByIntent(records);
    const brief = createOpportunityBrief(records, "feature_request");
    const markdown = exportBriefMarkdown(brief);
    expect(corrected.corrections).toHaveLength(1);
    expect(summary).toEqual([expect.objectContaining({ intent: "feature_request", count: 2, denominator: 2 })]);
    expect(markdown).toContain("Supporting evidence IDs");
    expect(markdown).not.toContain("Please add CSV export");
  });

  it("renders a byte-stable UTF-8 Markdown template for a candidate brief", () => {
    const brief = {
      title: "Candidate feature request opportunity",
      scope: "2 of 2 imported records matched the deterministic rule.",
      evidenceIds: ["sig_alpha", "sig_beta"],
      counterEvidenceIds: [],
      limitations: [
        "This is deterministic rule-based triage, not a validated customer need.",
        "Review source coverage, denominators and representative evidence before deciding.",
      ],
    };
    const expected = [
      "# Candidate feature request opportunity",
      "",
      "## Scope",
      "2 of 2 imported records matched the deterministic rule.",
      "",
      "## Supporting evidence IDs",
      "- sig_alpha",
      "- sig_beta",
      "",
      "## Counter-evidence IDs",
      "",
      "## Limitations",
      "- This is deterministic rule-based triage, not a validated customer need.",
      "- Review source coverage, denominators and representative evidence before deciding.",
      "",
    ].join("\n");
    const first = exportBriefMarkdown(brief);
    const second = exportBriefMarkdown(brief);
    expect(first).toBe(expected);
    expect(second).toBe(first);
    expect(new TextDecoder().decode(new TextEncoder().encode(first))).toBe(first);
  });

  it("enforces workspace scope and makes only affected claims stale after source deletion", async () => {
    const imported = await importCsv(request(), importedAt);
    if (imported.state !== "succeeded") throw new Error("Expected success");
    const store = new InMemoryEvidenceStore();
    store.addSignals("workspace_1", imported.records);
    const claim = store.createClaim("workspace_1", "claim_1", [imported.records[0]!.id]);
    expect(claim.status).toBe("published");
    expect(store.getSignal("workspace_2", imported.records[0]!.id)).toBeUndefined();
    expect(() => store.createClaim("workspace_2", "claim_2", [imported.records[0]!.id])).toThrow("active workspace");
    const removed = store.deleteSource("workspace_1", "source_1");
    expect(removed).toHaveLength(2);
    expect(store.listSignals("workspace_1")).toEqual([]);
    expect(store.getClaim("workspace_1", "claim_1")?.status).toBe("stale");
  });

  it("uses an idempotent workspace-scoped job state machine and rejects invalid transitions", () => {
    const ledger = new InMemoryJobLedger();
    const first = ledger.start("workspace_1", "import_1");
    const retry = ledger.start("workspace_1", "import_1");
    expect(retry).toEqual(first);
    expect(ledger.transition("workspace_1", "import_1", "running").state).toBe("running");
    expect(ledger.transition("workspace_1", "import_1", "paused_budget").state).toBe("paused_budget");
    expect(ledger.recoverable("workspace_1")).toHaveLength(1);
    expect(() => ledger.transition("workspace_1", "import_1", "succeeded")).toThrow("Invalid job transition");
    expect(ledger.recoverable("workspace_2")).toEqual([]);
  });
});
