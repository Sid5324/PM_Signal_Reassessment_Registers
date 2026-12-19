export const MAX_IMPORT_BYTES = 256 * 1024;
export const MAX_IMPORT_ROWS = 1_000;
export const MAX_FIELD_CHARS = 10_000;

const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const CANONICAL_COLUMNS = new Set([
  "product",
  "text",
  "external_id",
  "occurred_at",
  "rating",
]);

export type SourceRights = "authorized" | "synthetic" | "unknown";
export type Intent =
  | "complaint"
  | "feature_request"
  | "praise"
  | "question"
  | "comparison"
  | "other"
  | "unknown";

export interface ImportSource {
  readonly id: string;
  readonly label: string;
  readonly rights: SourceRights;
  readonly capturedAt: string;
}

export interface ImportBudget {
  readonly remainingImportOperations: number;
  readonly remainingWrites: number;
}

export interface ImportRequest {
  readonly workspaceId: string;
  readonly source: ImportSource;
  readonly csv: string;
  readonly columnMap: Readonly<Record<string, string>>;
  readonly existingDedupKeys?: ReadonlySet<string>;
  readonly budget: ImportBudget;
}

export interface ImportIssue {
  readonly row: number;
  readonly code:
    | "INVALID_HEADER"
    | "MISSING_REQUIRED"
    | "INVALID_DATE"
    | "INVALID_RATING"
    | "FIELD_TOO_LONG";
  readonly message: string;
}

export interface Provenance {
  readonly sourceId: string;
  readonly sourceLabel: string;
  readonly sourceRights: Exclude<SourceRights, "unknown">;
  readonly capturedAt: string;
  readonly importedAt: string;
  readonly inputRow: number;
}

export interface Signal {
  readonly id: string;
  readonly workspaceId: string;
  readonly product: string;
  readonly text: string;
  readonly externalId?: string;
  readonly occurredAt?: string;
  readonly rating?: number;
  readonly dedupKey: string;
  readonly provenance: Provenance;
  readonly modelIntent: Intent;
  readonly effectiveIntent: Intent;
  readonly corrections: readonly IntentCorrection[];
}

export interface IntentCorrection {
  readonly by: string;
  readonly at: string;
  readonly from: Intent;
  readonly to: Intent;
}

export interface ImportSummary {
  readonly receivedRows: number;
  readonly acceptedRows: number;
  readonly duplicateRows: number;
  readonly invalidRows: number;
  readonly reservedImportOperations: number;
  readonly requiredWrites: number;
}

export type ImportResult =
  | {
      readonly state: "rejected_source";
      readonly reason: string;
      readonly records: readonly Signal[];
      readonly issues: readonly ImportIssue[];
      readonly summary: ImportSummary;
    }
  | {
      readonly state: "paused_budget";
      readonly reason: string;
      readonly records: readonly Signal[];
      readonly issues: readonly ImportIssue[];
      readonly summary: ImportSummary;
    }
  | {
      readonly state: "succeeded";
      readonly records: readonly Signal[];
      readonly issues: readonly ImportIssue[];
      readonly acceptedDedupKeys: readonly string[];
      readonly summary: ImportSummary;
    };

export interface IntentCount {
  readonly intent: Intent;
  readonly count: number;
  readonly denominator: number;
  readonly evidenceIds: readonly string[];
}

export interface ProductIntentSummary {
  readonly product: string;
  readonly denominator: number;
  readonly counts: Readonly<Record<Intent, number>>;
}

export interface CandidateTheme {
  readonly id: string;
  readonly name: string;
  readonly signalIds: readonly string[];
  readonly counterSignalIds: readonly string[];
}

export interface OpportunityBrief {
  readonly title: string;
  readonly scope: string;
  readonly evidenceIds: readonly string[];
  readonly counterEvidenceIds: readonly string[];
  readonly limitations: readonly string[];
}

export type ClaimStatus = "published" | "stale";

export interface EvidenceClaim {
  readonly id: string;
  readonly workspaceId: string;
  readonly evidenceIds: readonly string[];
  readonly status: ClaimStatus;
}

export type JobState = "pending" | "running" | "paused_budget" | "succeeded" | "failed";

export interface FeasibilityJob {
  readonly id: string;
  readonly workspaceId: string;
  readonly idempotencyKey: string;
  readonly state: JobState;
}

function emptySummary(): ImportSummary {
  return {
    receivedRows: 0,
    acceptedRows: 0,
    duplicateRows: 0,
    invalidRows: 0,
    reservedImportOperations: 0,
    requiredWrites: 0,
  };
}

function isOpaqueId(value: string): boolean {
  return /^[A-Za-z0-9_-]{1,128}$/.test(value);
}

function assertSafeId(value: string, label: string): void {
  if (!isOpaqueId(value)) {
    throw new Error(`${label} must be a 1–128 character opaque identifier.`);
  }
}

function normaliseHeader(value: string): string {
  return value.trim().toLowerCase();
}

function normaliseText(value: string): string {
  return value.normalize("NFKC").trim().replace(/\s+/gu, " ");
}

function assertBoundedField(value: string, row: number, issues: ImportIssue[]): boolean {
  if (value.length <= MAX_FIELD_CHARS) {
    return true;
  }
  issues.push({
    row,
    code: "FIELD_TOO_LONG",
    message: `A field exceeds the ${MAX_FIELD_CHARS} character limit.`,
  });
  return false;
}

function parseCsv(csv: string): string[][] {
  if (new TextEncoder().encode(csv).byteLength > MAX_IMPORT_BYTES) {
    throw new Error(`CSV exceeds the ${MAX_IMPORT_BYTES} byte limit.`);
  }

  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index] ?? "";
    if (quoted) {
      if (character === '"') {
        if (csv[index + 1] === '"') {
          field += '"';
          index += 1;
        } else {
          quoted = false;
        }
      } else {
        field += character;
      }
      continue;
    }

    if (character === '"') {
      if (field.length > 0) {
        throw new Error("CSV contains an unexpected quote in an unquoted field.");
      }
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && csv[index + 1] === "\n") {
        index += 1;
      }
      row.push(field);
      field = "";
      if (row.some((value) => value.length > 0)) {
        rows.push(row);
      }
      row = [];
    } else {
      field += character;
    }
  }

  if (quoted) {
    throw new Error("CSV has an unterminated quoted field.");
  }
  row.push(field);
  if (row.some((value) => value.length > 0)) {
    rows.push(row);
  }
  if (rows.length === 0) {
    throw new Error("CSV is empty.");
  }
  if (rows.length - 1 > MAX_IMPORT_ROWS) {
    throw new Error(`CSV exceeds the ${MAX_IMPORT_ROWS} row limit.`);
  }
  return rows;
}

export function inspectCsvHeaders(csv: string): readonly string[] {
  return (parseCsv(csv)[0] ?? []).map(normaliseHeader);
}

function validatedColumnMap(columnMap: Readonly<Record<string, string>>): Map<string, string> {
  const map = new Map<string, string>();
  const destinations = new Set<string>();
  for (const [rawHeader, rawDestination] of Object.entries(columnMap)) {
    const header = normaliseHeader(rawHeader);
    const destination = normaliseHeader(rawDestination);
    if (
      header.length === 0 ||
      DANGEROUS_KEYS.has(header) ||
      DANGEROUS_KEYS.has(destination) ||
      !CANONICAL_COLUMNS.has(destination) ||
      destinations.has(destination)
    ) {
      throw new Error("CSV column mapping is invalid.");
    }
    map.set(header, destination);
    destinations.add(destination);
  }
  if (!destinations.has("product") || !destinations.has("text")) {
    throw new Error("CSV mapping must include product and text.");
  }
  return map;
}

function parseOptionalDate(value: string): string | undefined {
  const normalised = value.trim();
  if (normalised.length === 0) {
    return undefined;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(normalised)) {
    return undefined;
  }
  const date = new Date(`${normalised}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== normalised) return undefined;
  return normalised;
}

function parseOptionalRating(value: string): number | undefined {
  const normalised = value.trim();
  if (normalised.length === 0) {
    return undefined;
  }
  const rating = Number(normalised);
  return Number.isInteger(rating) && rating >= 1 && rating <= 5 ? rating : undefined;
}

function classificationFor(text: string): Intent {
  const comparison = /\b(vs|versus|compared to|better than)\b/iu;
  const request = /\b(feature request|please add|would like|wish)\b/iu;
  const complaint = /\b(broken|crash|bug|slow|hate|cannot)\b/iu;
  const praise = /\b(love|great|excellent|thank)\b/iu;
  const question = /\?$/u;
  if (comparison.test(text)) return "comparison";
  if (request.test(text)) return "feature_request";
  if (complaint.test(text)) return "complaint";
  if (praise.test(text)) return "praise";
  if (question.test(text)) return "question";
  return "unknown";
}

async function fingerprint(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function issueForRow(row: number, code: ImportIssue["code"], message: string): ImportIssue {
  return { row, code, message };
}

export async function importCsv(request: ImportRequest, importedAt: string): Promise<ImportResult> {
  assertSafeId(request.workspaceId, "workspaceId");
  assertSafeId(request.source.id, "source.id");
  if (request.source.rights === "unknown") {
    return {
      state: "rejected_source",
      reason: "Source rights are unknown; collection is prohibited.",
      records: [],
      issues: [],
      summary: emptySummary(),
    };
  }
  if (request.budget.remainingImportOperations < 1) {
    return {
      state: "paused_budget",
      reason: "Import operation budget is exhausted before parsing.",
      records: [],
      issues: [],
      summary: emptySummary(),
    };
  }

  const rows = parseCsv(request.csv);
  const mappings = validatedColumnMap(request.columnMap);
  const headers = rows[0] ?? [];
  const headerIndexes = new Map<string, number>();
  headers.forEach((header, index) => {
    const normalised = normaliseHeader(header);
    if (normalised.length > 0 && headerIndexes.has(normalised)) {
      throw new Error("CSV headers must be unique.");
    }
    if (normalised.length > 0) {
      headerIndexes.set(normalised, index);
    }
  });

  for (const header of mappings.keys()) {
    if (!headerIndexes.has(header)) {
      throw new Error("CSV mapping refers to a missing header.");
    }
  }

  const existing = new Set(request.existingDedupKeys ?? []);
  const accepted = new Set<string>();
  const records: Signal[] = [];
  const issues: ImportIssue[] = [];
  let duplicates = 0;
  let invalidRows = 0;

  for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
    const rawRow = rows[rowIndex] ?? [];
    const rowNumber = rowIndex + 1;
    const values = new Map<string, string>();
    let invalid = false;

    for (const [header, destination] of mappings.entries()) {
      const index = headerIndexes.get(header);
      const value = index === undefined ? "" : rawRow[index] ?? "";
      if (!assertBoundedField(value, rowNumber, issues)) {
        invalid = true;
      }
      values.set(destination, value);
    }
    const product = normaliseText(values.get("product") ?? "");
    const text = normaliseText(values.get("text") ?? "");
    if (product.length === 0 || text.length === 0) {
      issues.push(issueForRow(rowNumber, "MISSING_REQUIRED", "Product and text are required."));
      invalid = true;
    }

    const occurredAtValue = values.get("occurred_at") ?? "";
    const occurredAt = parseOptionalDate(occurredAtValue);
    if (occurredAtValue.trim().length > 0 && occurredAt === undefined) {
      issues.push(issueForRow(rowNumber, "INVALID_DATE", "Date must use YYYY-MM-DD."));
      invalid = true;
    }
    const ratingValue = values.get("rating") ?? "";
    const rating = parseOptionalRating(ratingValue);
    if (ratingValue.trim().length > 0 && rating === undefined) {
      issues.push(issueForRow(rowNumber, "INVALID_RATING", "Rating must be an integer from 1 to 5."));
      invalid = true;
    }
    if (invalid) {
      invalidRows += 1;
      continue;
    }

    const externalId = normaliseText(values.get("external_id") ?? "");
    const dedupKey = externalId.length > 0
      ? `${request.source.id}\u001fexternal\u001f${externalId}`
      : `${request.source.id}\u001fcontent\u001f${product}\u001f${occurredAt ?? ""}\u001f${normaliseText(text).toLowerCase()}`;
    if (existing.has(dedupKey) || accepted.has(dedupKey)) {
      duplicates += 1;
      continue;
    }

    const id = `sig_${await fingerprint(`${request.workspaceId}\u001f${dedupKey}`)}`;
    const modelIntent = classificationFor(text);
    const provenance: Provenance = {
      sourceId: request.source.id,
      sourceLabel: request.source.label,
      sourceRights: request.source.rights,
      capturedAt: request.source.capturedAt,
      importedAt,
      inputRow: rowNumber,
    };
    const signal: Signal = {
      id,
      workspaceId: request.workspaceId,
      product,
      text,
      ...(externalId.length > 0 ? { externalId } : {}),
      ...(occurredAt === undefined ? {} : { occurredAt }),
      ...(rating === undefined ? {} : { rating }),
      dedupKey,
      provenance,
      modelIntent,
      effectiveIntent: modelIntent,
      corrections: [],
    };
    accepted.add(dedupKey);
    records.push(signal);
  }

  const summary: ImportSummary = {
    receivedRows: rows.length - 1,
    acceptedRows: records.length,
    duplicateRows: duplicates,
    invalidRows,
    reservedImportOperations: 1,
    requiredWrites: records.length,
  };
  if (request.budget.remainingWrites < records.length) {
    return {
      state: "paused_budget",
      reason: "Write budget is insufficient; no records were created.",
      records: [],
      issues,
      summary,
    };
  }
  return {
    state: "succeeded",
    records,
    issues,
    acceptedDedupKeys: [...accepted].sort(),
    summary,
  };
}

export function correctIntent(signal: Signal, by: string, at: string, to: Intent): Signal {
  assertSafeId(by, "correction actor");
  return {
    ...signal,
    effectiveIntent: to,
    corrections: [
      ...signal.corrections,
      { by, at, from: signal.effectiveIntent, to },
    ],
  };
}

export function summariseByIntent(records: readonly Signal[]): readonly IntentCount[] {
  const byIntent = new Map<Intent, Signal[]>();
  for (const record of records) {
    const existing = byIntent.get(record.effectiveIntent) ?? [];
    existing.push(record);
    byIntent.set(record.effectiveIntent, existing);
  }
  return [...byIntent.entries()]
    .map(([intent, signals]) => ({
      intent,
      count: signals.length,
      denominator: records.length,
      evidenceIds: signals.map((signal) => signal.id).sort(),
    }))
    .sort((left, right) => left.intent.localeCompare(right.intent));
}

export function productKey(value: string): string {
  return value.normalize("NFKC").trim().replace(/\s+/gu, " ").toLowerCase();
}

/** Counts only imported records; an absent product is not measured. */
export function summariseByProduct(records: readonly Signal[]): readonly ProductIntentSummary[] {
  const products = new Map<string, { product: string; denominator: number; counts: Record<Intent, number> }>();
  for (const record of records) {
    const key = productKey(record.product);
    let product = products.get(key);
    if (!product) {
      product = { product: record.product, denominator: 0, counts: { complaint: 0, feature_request: 0, praise: 0, question: 0, comparison: 0, other: 0, unknown: 0 } };
      products.set(key, product);
    }
    product.denominator += 1;
    product.counts[record.effectiveIntent] += 1;
  }
  return [...products.values()].sort((left, right) => left.product.localeCompare(right.product));
}

export function createOpportunityBrief(records: readonly Signal[], intent: Intent): OpportunityBrief {
  const supporting = records
    .filter((record) => record.effectiveIntent === intent)
    .map((record) => record.id)
    .sort();
  return {
    title: `Candidate ${intent.replaceAll("_", " ")} opportunity`,
    scope: `${supporting.length} of ${records.length} imported records have this current intent label.`,
    evidenceIds: supporting,
    counterEvidenceIds: [],
    limitations: [
      "This uses rule-based suggestions and human corrections, not a validated customer need.",
      "Review source coverage, denominators and representative evidence before deciding.",
      "Other signals have not been assessed as counter-evidence.",
    ],
  };
}

export function createThemeOpportunityBrief(records: readonly Signal[], theme: CandidateTheme): OpportunityBrief {
  const available = new Set(records.map((record) => record.id));
  const evidenceIds = theme.signalIds.filter((id) => available.has(id)).slice().sort();
  const counterEvidenceIds = theme.counterSignalIds.filter((id) => available.has(id)).slice().sort();
  return {
    title: `Candidate ${theme.name} opportunity`,
    scope: `${evidenceIds.length} of ${records.length} imported records are included in this manual theme.`,
    evidenceIds,
    counterEvidenceIds,
    limitations: [
      "This is a manually grouped candidate, not automatic clustering or a validated customer need.",
      "Counter-evidence is manually designated; other signals have not been assessed.",
      "Review source coverage, denominators and representative evidence before deciding.",
    ],
  };
}

function markdownInline(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replace(/[\r\n]+/gu, " ").replace(/[\\`*_[\]{}()!#|]/gu, "\\$&");
}

export function exportBriefMarkdown(brief: OpportunityBrief): string {
  return [
    `# ${markdownInline(brief.title)}`,
    "",
    "## Scope",
    brief.scope,
    "",
    "## Supporting evidence IDs",
    ...brief.evidenceIds.map((id) => `- ${id}`),
    "",
    "## Counter-evidence IDs",
    ...brief.counterEvidenceIds.map((id) => `- ${id}`),
    "",
    "## Limitations",
    ...brief.limitations.map((limitation) => `- ${limitation}`),
    "",
  ].join("\n");
}

function csvTextCell(value: string): string {
  const normalized = value.normalize("NFKC");
  const risky = /^[\s\u0000-\u001f\u007f]*[=+\-@]/u.test(normalized) || /^[\t\r\n]/u.test(value);
  const text = risky ? `text: ${value}` : value;
  return `"${text.replaceAll('"', '""')}"`;
}

/** Exports candidate metadata and opaque evidence IDs; never includes raw signal text. */
export function exportBriefCsv(brief: OpportunityBrief): string {
  const rows: readonly (readonly [string, string])[] = [
    ["section", "value"],
    ["title", brief.title],
    ["scope", brief.scope],
    ...brief.evidenceIds.map((id): [string, string] => ["supporting_evidence_id", id]),
    ...brief.counterEvidenceIds.map((id): [string, string] => ["counter_evidence_id", id]),
    ...brief.limitations.map((value): [string, string] => ["limitation", value]),
  ];
  return `${rows.map((row) => row.map(csvTextCell).join(",")).join("\r\n")}\r\n`;
}

function workspaceKey(workspaceId: string, id: string): string {
  assertSafeId(workspaceId, "workspaceId");
  assertSafeId(id, "record identifier");
  return `${workspaceId}\u001f${id}`;
}

/**
 * A local contract test double. All read/write methods require workspace scope;
 * it intentionally has no persistence or authentication implementation.
 */
export class InMemoryEvidenceStore {
  private readonly signals = new Map<string, Signal>();
  private readonly claims = new Map<string, EvidenceClaim>();

  addSignals(workspaceId: string, records: readonly Signal[]): void {
    assertSafeId(workspaceId, "workspaceId");
    for (const record of records) {
      if (record.workspaceId !== workspaceId) {
        throw new Error("Signal workspace does not match the write scope.");
      }
      this.signals.set(workspaceKey(workspaceId, record.id), record);
    }
  }

  getSignal(workspaceId: string, signalId: string): Signal | undefined {
    return this.signals.get(workspaceKey(workspaceId, signalId));
  }

  listSignals(workspaceId: string): readonly Signal[] {
    assertSafeId(workspaceId, "workspaceId");
    return [...this.signals.values()]
      .filter((signal) => signal.workspaceId === workspaceId)
      .sort((left, right) => left.id.localeCompare(right.id));
  }

  createClaim(workspaceId: string, claimId: string, evidenceIds: readonly string[]): EvidenceClaim {
    const uniqueEvidenceIds = [...new Set(evidenceIds)].sort();
    if (uniqueEvidenceIds.length === 0) {
      throw new Error("A claim needs at least one evidence identifier.");
    }
    for (const evidenceId of uniqueEvidenceIds) {
      if (this.getSignal(workspaceId, evidenceId) === undefined) {
        throw new Error("Evidence is not available in the active workspace.");
      }
    }
    const claim: EvidenceClaim = {
      id: claimId,
      workspaceId,
      evidenceIds: uniqueEvidenceIds,
      status: "published",
    };
    this.claims.set(workspaceKey(workspaceId, claimId), claim);
    return claim;
  }

  getClaim(workspaceId: string, claimId: string): EvidenceClaim | undefined {
    return this.claims.get(workspaceKey(workspaceId, claimId));
  }

  deleteSource(workspaceId: string, sourceId: string): readonly string[] {
    assertSafeId(workspaceId, "workspaceId");
    assertSafeId(sourceId, "sourceId");
    const removedSignalIds = [...this.signals.values()]
      .filter((signal) => signal.workspaceId === workspaceId && signal.provenance.sourceId === sourceId)
      .map((signal) => signal.id);
    for (const signalId of removedSignalIds) {
      this.signals.delete(workspaceKey(workspaceId, signalId));
    }
    const removed = new Set(removedSignalIds);
    for (const [key, claim] of this.claims.entries()) {
      if (claim.workspaceId === workspaceId && claim.evidenceIds.some((evidenceId) => removed.has(evidenceId))) {
        this.claims.set(key, { ...claim, status: "stale" });
      }
    }
    return removedSignalIds.sort();
  }
}

const ALLOWED_JOB_TRANSITIONS: Readonly<Record<JobState, readonly JobState[]>> = {
  pending: ["running", "paused_budget", "failed"],
  running: ["paused_budget", "succeeded", "failed"],
  paused_budget: ["pending"],
  succeeded: [],
  failed: ["pending"],
};

/**
 * State-machine proof only. A real job ledger must persist this state atomically.
 */
export class InMemoryJobLedger {
  private readonly jobs = new Map<string, FeasibilityJob>();

  start(workspaceId: string, idempotencyKey: string): FeasibilityJob {
    const key = workspaceKey(workspaceId, idempotencyKey);
    const existing = this.jobs.get(key);
    if (existing !== undefined) {
      return existing;
    }
    const job: FeasibilityJob = {
      id: `job_${workspaceId}_${idempotencyKey}`,
      workspaceId,
      idempotencyKey,
      state: "pending",
    };
    this.jobs.set(key, job);
    return job;
  }

  transition(workspaceId: string, idempotencyKey: string, to: JobState): FeasibilityJob {
    const key = workspaceKey(workspaceId, idempotencyKey);
    const current = this.jobs.get(key);
    if (current === undefined) {
      throw new Error("Job is not available in the active workspace.");
    }
    if (!ALLOWED_JOB_TRANSITIONS[current.state].includes(to)) {
      throw new Error(`Invalid job transition from ${current.state} to ${to}.`);
    }
    const updated = { ...current, state: to };
    this.jobs.set(key, updated);
    return updated;
  }

  recoverable(workspaceId: string): readonly FeasibilityJob[] {
    assertSafeId(workspaceId, "workspaceId");
    return [...this.jobs.values()]
      .filter((job) => job.workspaceId === workspaceId && (job.state === "pending" || job.state === "running" || job.state === "paused_budget"))
      .sort((left, right) => left.id.localeCompare(right.id));
  }
}
