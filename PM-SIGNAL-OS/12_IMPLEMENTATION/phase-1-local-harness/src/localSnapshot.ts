import { productKey, type CandidateTheme, type Intent, type Signal } from "./core.js";

const DATABASE = "pm-signal-os-synthetic-snapshot";
const STORE = "snapshots";
const KEY = "active";
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_RECORDS = 1_000;
const INTENTS = new Set<Intent>(["complaint", "feature_request", "praise", "question", "comparison", "other", "unknown"]);

export interface SyntheticSnapshot {
  readonly version: 5;
  readonly question: string;
  readonly records: readonly Signal[];
  readonly products: readonly string[];
  readonly savedFilters: readonly SavedFilter[];
  readonly themes: readonly CandidateTheme[];
}

export interface SavedFilter {
  readonly name: string;
  readonly search: string;
  readonly product: string;
  readonly classification: Intent | "";
}

function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function bounded(value: unknown, max: number, allowEmpty = false): value is string {
  return typeof value === "string" && value.length <= max && (allowEmpty || value.length > 0);
}

function intent(value: unknown): value is Intent {
  return typeof value === "string" && INTENTS.has(value as Intent);
}

function timestamp(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/u.test(value) && Number.isFinite(Date.parse(value));
}

function validSignal(value: unknown): value is Signal {
  if (!object(value) || !object(value.provenance) || !Array.isArray(value.corrections)) return false;
  const provenance = value.provenance;
  if (!bounded(value.id, 68) || !/^sig_[0-9a-f]{64}$/u.test(value.id) || value.workspaceId !== "local_r1"
    || !bounded(value.product, 10_000) || !bounded(value.text, 10_000) || !bounded(value.dedupKey, 40_000)
    || !intent(value.modelIntent) || !intent(value.effectiveIntent) || value.corrections.length > 1_000
    || provenance.sourceId !== "source_demo" || provenance.sourceLabel !== "Local declared source" || provenance.sourceRights !== "synthetic"
    || !timestamp(provenance.capturedAt) || !timestamp(provenance.importedAt)
    || !Number.isInteger(provenance.inputRow) || (provenance.inputRow as number) < 2 || (provenance.inputRow as number) > 1_001) return false;
  if (value.externalId !== undefined && !bounded(value.externalId, 10_000)) return false;
  if (value.occurredAt !== undefined && (typeof value.occurredAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/u.test(value.occurredAt))) return false;
  if (value.rating !== undefined && (!Number.isInteger(value.rating) || (value.rating as number) < 1 || (value.rating as number) > 5)) return false;
  let previous: Intent = value.modelIntent;
  for (const correction of value.corrections) {
    if (!object(correction) || !bounded(correction.by, 128) || !/^[A-Za-z0-9_-]+$/u.test(correction.by)
      || !timestamp(correction.at) || !intent(correction.from) || !intent(correction.to) || correction.from !== previous) return false;
    previous = correction.to;
  }
  return previous === value.effectiveIntent;
}

function parseSnapshot(raw: unknown): SyntheticSnapshot {
  if (typeof raw !== "string" || new TextEncoder().encode(raw).byteLength > MAX_BYTES) throw new Error("The saved snapshot is invalid or too large.");
  let value: unknown;
  try { value = JSON.parse(raw) as unknown; } catch { throw new Error("The saved snapshot is invalid or too large."); }
  if (!object(value) || (value.version !== 1 && value.version !== 2 && value.version !== 3 && value.version !== 4 && value.version !== 5) || !bounded(value.question, 10_000) || !Array.isArray(value.records)
    || value.records.length < 1 || value.records.length > MAX_RECORDS || !value.records.every(validSignal)) {
    throw new Error("The saved snapshot is invalid or unsupported.");
  }
  const records = value.records as Signal[];
  if (new Set(records.map((record) => record.id)).size !== records.length || new Set(records.map((record) => record.dedupKey)).size !== records.length) {
    throw new Error("The saved snapshot contains duplicate signals.");
  }
  const products: unknown = value.version === 1 ? [] : value.products;
  if (!Array.isArray(products) || products.length > 3 || !products.every((item) => bounded(item, 100) && productKey(item).length > 0)
    || new Set(products.map((item: string) => productKey(item))).size !== products.length) {
    throw new Error("The saved snapshot has invalid product selections.");
  }
  const savedFilters: unknown = value.version === 3 || value.version === 4 || value.version === 5 ? value.savedFilters : [];
  if (!Array.isArray(savedFilters) || savedFilters.length > 10 || !savedFilters.every((filter) =>
    object(filter) && bounded(filter.name, 80) && productKey(filter.name).length > 0
      && bounded(filter.search, 256, true) && bounded(filter.product, 10_000, true)
      && (filter.classification === "" || intent(filter.classification)))
    || new Set(savedFilters.map((filter: SavedFilter) => productKey(filter.name))).size !== savedFilters.length) {
    throw new Error("The saved snapshot has invalid filters.");
  }
  const rawThemes: unknown = value.version === 4 || value.version === 5 ? value.themes : [];
  if (!Array.isArray(rawThemes)) throw new Error("The saved snapshot has invalid themes.");
  const themes: unknown[] = value.version === 4
    ? rawThemes.map((theme: unknown) => object(theme) ? { id: theme.id, name: theme.name, signalIds: theme.signalIds, counterSignalIds: [] } : theme)
    : rawThemes;
  const knownSignals = new Set(records.map((record) => record.id));
  const validTheme = (theme: unknown): theme is CandidateTheme => {
    if (!object(theme) || !bounded(theme.id, 16) || !/^theme_[1-9]\d{0,3}$/u.test(theme.id)
      || !bounded(theme.name, 80) || productKey(theme.name).length === 0
      || !Array.isArray(theme.signalIds) || !Array.isArray(theme.counterSignalIds)) return false;
    const support = theme.signalIds;
    const counter = theme.counterSignalIds;
    return support.length > 0 && support.length <= MAX_RECORDS && counter.length <= MAX_RECORDS
      && support.every((id: unknown) => typeof id === "string" && knownSignals.has(id))
      && counter.every((id: unknown) => typeof id === "string" && knownSignals.has(id) && !support.includes(id))
      && new Set(support).size === support.length && new Set(counter).size === counter.length;
  };
  if (themes.length > 10 || !themes.every(validTheme)
    || new Set(themes.map((theme) => theme.id)).size !== themes.length
    || new Set(themes.map((theme) => productKey(theme.name))).size !== themes.length) {
    throw new Error("The saved snapshot has invalid themes.");
  }
  return { version: 5, question: value.question, records, products: products as string[], savedFilters: savedFilters as SavedFilter[], themes: themes as CandidateTheme[] };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    let rejected = false;
    request.onupgradeneeded = () => { request.result.createObjectStore(STORE); };
    request.onerror = () => reject(new Error("Browser storage is unavailable."));
    request.onblocked = () => { rejected = true; reject(new Error("Browser storage is blocked by another tab.")); };
    request.onsuccess = () => {
      if (rejected) { request.result.close(); return; }
      request.result.onversionchange = () => request.result.close();
      resolve(request.result);
    };
  });
}

async function transact(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest): Promise<unknown> {
  const db = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      let result: unknown;
      const transaction = db.transaction(STORE, mode);
      const request = action(transaction.objectStore(STORE));
      request.onsuccess = () => { result = request.result as unknown; };
      transaction.oncomplete = () => resolve(result);
      transaction.onabort = () => reject(new Error("Browser storage operation failed; the existing snapshot was not changed."));
      transaction.onerror = () => { /* The abort handler reports the failure. */ };
    });
  } finally { db.close(); }
}

export async function saveSyntheticSnapshot(question: string, records: readonly Signal[], products: readonly string[] = [], savedFilters: readonly SavedFilter[] = [], themes: readonly CandidateTheme[] = []): Promise<void> {
  const raw = JSON.stringify({ version: 5, question, records, products, savedFilters, themes });
  parseSnapshot(raw);
  await transact("readwrite", (store) => store.put(raw, KEY));
}

export async function loadSyntheticSnapshot(): Promise<SyntheticSnapshot | null> {
  const raw = await transact("readonly", (store) => store.get(KEY));
  return raw === undefined ? null : parseSnapshot(raw);
}

export async function deleteSyntheticSnapshot(): Promise<void> {
  await transact("readwrite", (store) => store.delete(KEY));
}
