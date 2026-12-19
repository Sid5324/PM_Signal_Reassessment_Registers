import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  InMemoryEvidenceStore,
  MAX_IMPORT_BYTES,
  correctIntent,
  createOpportunityBrief,
  exportBriefMarkdown,
  exportBriefCsv,
  importCsv,
  inspectCsvHeaders,
  summariseByIntent,
  summariseByProduct,
  type ImportResult,
  type Intent,
  type Signal,
  type SourceRights,
} from "./core.js";
import { deleteSyntheticSnapshot, loadSyntheticSnapshot, saveSyntheticSnapshot } from "./localSnapshot.js";

const SAMPLE = "product,comment,id,date,rating\nAtlas,Please add CSV export,a-1,2026-12-01,5\nAtlas,The import is slow,a-2,2026-12-02,2\nNova,Please add CSV export,a-1,2026-12-01,5\nNova,,a-3,2026-12-03,4";
const targets = ["", "product", "text", "external_id", "occurred_at", "rating"] as const;
const intents: readonly Intent[] = ["complaint", "feature_request", "praise", "question", "comparison", "other", "unknown"];
const blockedMappingKeys = new Set(["__proto__", "constructor", "prototype"]);

function preferredTarget(header: string): string {
  const normalized = header.toLowerCase();
  if (normalized === "product") return "product";
  if (["comment", "text", "review"].includes(normalized)) return "text";
  if (["id", "external_id"].includes(normalized)) return "external_id";
  if (["date", "occurred_at"].includes(normalized)) return "occurred_at";
  if (normalized === "rating") return "rating";
  return "";
}

function isBlockedMappingKey(header: string): boolean {
  return blockedMappingKeys.has(header.toLowerCase());
}

function suggestedMapping(headers: readonly string[]): Record<string, string> {
  const next = Object.create(null) as Record<string, string>;
  for (const header of headers) {
    if (!isBlockedMappingKey(header)) {
      const target = preferredTarget(header);
      if (target) next[header] = target;
    }
  }
  return next;
}

export function App() {
  const store = useRef(new InMemoryEvidenceStore());
  const dialogRef = useRef<HTMLDialogElement>(null);
  const keepSourceRef = useRef<HTMLButtonElement>(null);
  const questionRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const stagingGeneration = useRef(0);
  const snapshotBusyRef = useRef(false);
  const [question, setQuestion] = useState("Which recurring product problems have evidence across products?");
  const [sourceRights, setSourceRights] = useState<SourceRights>("unknown");
  const [csv, setCsv] = useState("");
  const [mapping, setMapping] = useState<Record<string, string>>(() => Object.create(null) as Record<string, string>);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [records, setRecords] = useState<readonly Signal[]>([]);
  const [search, setSearch] = useState("");
  const [productFilter, setProductFilter] = useState("");
  const [intentFilter, setIntentFilter] = useState("");
  const [message, setMessage] = useState("Choose a permitted source class to begin.");
  const [messageIsError, setMessageIsError] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [snapshotBusy, setSnapshotBusy] = useState(false);
  const headers = useMemo(() => { try { return inspectCsvHeaders(csv); } catch { return []; } }, [csv]);
  const summary = useMemo(() => summariseByIntent(records), [records]);
  const productSummary = useMemo(() => summariseByProduct(records), [records]);
  const visibleRecords = useMemo(() => {
    const query = search.normalize("NFKC").trim().toLowerCase();
    return records.filter((record) =>
      (!productFilter || record.product === productFilter)
      && (!intentFilter || record.effectiveIntent === intentFilter)
      && (!query || `${record.product}\n${record.text}`.normalize("NFKC").toLowerCase().includes(query))
    );
  }, [records, search, productFilter, intentFilter]);
  const candidateIntent = summary[0]?.intent ?? "unknown";
  const brief = useMemo(() => createOpportunityBrief(records, candidateIntent), [records, candidateIntent]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (deleteOpen && !dialog.open) {
      dialog.showModal();
      keepSourceRef.current?.focus();
    }
    if (!deleteOpen && dialog.open) dialog.close();
  }, [deleteOpen]);

  function announce(nextMessage: string, isError = false) {
    setMessage(nextMessage);
    setMessageIsError(isError);
  }

  function stageCsv(nextCsv: string) {
    stagingGeneration.current += 1;
    setCsv(nextCsv);
    setResult(null);
    try {
      setMapping(suggestedMapping(inspectCsvHeaders(nextCsv)));
    } catch {
      setMapping(Object.create(null) as Record<string, string>);
    }
  }

  function loadDemo() {
    if (fileInputRef.current) fileInputRef.current.value = "";
    stageCsv(SAMPLE);
    setSourceRights("synthetic");
    announce("Synthetic demonstration loaded. Review the mapping before validation.");
  }

  async function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.item(0);
    if (!file) return;
    const generation = ++stagingGeneration.current;
    if (file.size > MAX_IMPORT_BYTES) {
      announce(`Selected file exceeds the ${MAX_IMPORT_BYTES} byte local limit.`, true);
      event.currentTarget.value = "";
      return;
    }
    try {
      const text = await file.text();
      if (generation !== stagingGeneration.current) return;
      stageCsv(text);
      announce(`${file.name} staged in this browser session. Confirm source rights before import.`);
    } catch {
      if (generation !== stagingGeneration.current) return;
      announce("The selected file could not be read in this browser session.", true);
    }
  }

  function updateMapping(header: string, target: string) {
    if (isBlockedMappingKey(header)) return;
    stagingGeneration.current += 1;
    setMapping((current) => {
      const next = Object.create(null) as Record<string, string>;
      for (const [existingHeader, existingTarget] of Object.entries(current)) next[existingHeader] = existingTarget;
      next[header] = target;
      return next;
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const generation = ++stagingGeneration.current;
    if (question.trim().length === 0) {
      announce("A research question is required.", true);
      questionRef.current?.focus();
      return;
    }
    const columnMap: Record<string, string> = Object.create(null) as Record<string, string>;
    for (const header of headers) {
      const target = isBlockedMappingKey(header) ? "" : (mapping[header] ?? preferredTarget(header));
      if (target) columnMap[header] = target;
    }
    try {
      const next = await importCsv({
        workspaceId: "local_r1",
        source: { id: "source_demo", label: "Local declared source", rights: sourceRights, capturedAt: new Date().toISOString() },
        csv,
        columnMap,
        existingDedupKeys: new Set(records.map((record) => record.dedupKey)),
        budget: { remainingImportOperations: 1, remainingWrites: 100 },
      }, new Date().toISOString());
      if (generation !== stagingGeneration.current) return;
      setResult(next);
      if (next.state === "succeeded") {
        store.current.addSignals("local_r1", next.records);
        setRecords((current) => [...current, ...next.records]);
        if (next.records[0] && !store.current.getClaim("local_r1", "claim_demo")) {
          store.current.createClaim("local_r1", "claim_demo", [next.records[0].id]);
        }
        announce(`Import complete: ${next.summary.acceptedRows} accepted, ${next.summary.invalidRows} invalid, ${next.summary.duplicateRows} duplicates.`);
      } else {
        announce(next.reason, true);
      }
    } catch (error) {
      if (generation !== stagingGeneration.current) return;
      announce(error instanceof Error ? error.message : "Import could not be validated.", true);
    }
  }

  function downloadBrief(format: "markdown" | "csv") {
    const content = format === "markdown" ? exportBriefMarkdown(brief) : exportBriefCsv(brief);
    const type = format === "markdown" ? "text/markdown;charset=utf-8" : "text/csv;charset=utf-8";
    const url = URL.createObjectURL(new Blob([content], { type }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `pm-signal-candidate-brief.${format === "markdown" ? "md" : "csv"}`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function deleteSource() {
    if (snapshotBusyRef.current) return;
    stagingGeneration.current += 1;
    const removed = store.current.deleteSource("local_r1", "source_demo");
    setRecords([]);
    setCsv("");
    setMapping(Object.create(null) as Record<string, string>);
    setResult(null);
    setSourceRights("unknown");
    setSearch("");
    setProductFilter("");
    setIntentFilter("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    setDeleteOpen(false);
    announce(`Source removed locally. ${removed.length} signals removed; linked claim is stale.`);
  }

  async function runSnapshotAction(action: "save" | "restore" | "delete") {
    if (snapshotBusyRef.current) return;
    if (action === "save" && (records.length === 0 || records.some((record) => record.provenance.sourceRights !== "synthetic"))) {
      announce("Only a non-empty synthetic session can be saved locally.", true);
      return;
    }
    if (action === "restore" && (records.length > 0 || csv.length > 0)) {
      announce("Remove current session signals and staged CSV before restoring a snapshot.", true);
      return;
    }
    const prompt = action === "save"
      ? "Save this synthetic session in this browser? This replaces any previous saved snapshot."
      : action === "restore"
        ? "Restore the saved synthetic snapshot? This replaces the current research question."
        : "Delete the saved synthetic snapshot from this browser? The current session and downloaded files remain.";
    if (!window.confirm(prompt)) return;
    snapshotBusyRef.current = true;
    setSnapshotBusy(true);
    const generation = stagingGeneration.current;
    const originalQuestion = question;
    try {
      if (action === "save") {
        await saveSyntheticSnapshot(question, records);
        announce("Synthetic snapshot saved in this browser. It is a separate copy until deleted.");
      } else if (action === "delete") {
        await deleteSyntheticSnapshot();
        announce("Saved synthetic snapshot removed from this browser. Current session was not changed.");
      } else {
        const snapshot = await loadSyntheticSnapshot();
        if (!snapshot) { announce("No saved synthetic snapshot was found.", true); return; }
        if (generation !== stagingGeneration.current || questionRef.current?.value !== originalQuestion) {
          announce("Session input changed while restoring; the snapshot was not applied.", true);
          return;
        }
        const restoredStore = new InMemoryEvidenceStore();
        restoredStore.addSignals("local_r1", snapshot.records);
        if (snapshot.records[0]) restoredStore.createClaim("local_r1", "claim_demo", [snapshot.records[0].id]);
        store.current = restoredStore;
        stagingGeneration.current += 1;
        setQuestion(snapshot.question);
        setRecords(snapshot.records);
        setResult(null);
        setSearch("");
        setProductFilter("");
        setIntentFilter("");
        announce(`Synthetic snapshot restored locally: ${snapshot.records.length} signals.`);
      }
    } catch (error) {
      announce(error instanceof Error ? error.message : "The browser storage operation failed.", true);
    } finally {
      snapshotBusyRef.current = false;
      setSnapshotBusy(false);
    }
  }

  function updateIntent(record: Signal, nextIntent: Intent) {
    if (record.effectiveIntent === nextIntent) return;
    const corrected = correctIntent(record, "local_user", new Date().toISOString(), nextIntent);
    store.current.addSignals("local_r1", [corrected]);
    setRecords((current) => current.map((signal) => signal.id === record.id ? corrected : signal));
    announce(`Intent corrected locally from ${record.effectiveIntent.replaceAll("_", " ")} to ${nextIntent.replaceAll("_", " ")}. History is shown in the ledger.`);
  }

  return <div className="app-shell">
    <a className="skip-link" href="#main">Skip to workspace</a>
    <header>
      <p className="eyebrow">PM SIGNAL / LOCAL EVIDENCE DESK</p>
      <h1>Make the evidence inspectable.</h1>
      <p className="lede">A no-network, no-model local proof. Candidate findings are never decisions.</p>
    </header>
    <main id="main">
      <section className="note" aria-label="Local data boundary"><strong>Local-only boundary</strong><span>Session memory by default. Optional synthetic snapshots stay in this browser. No cloud sync, external source, or model inference.</span></section>
      <section className="panel snapshot-panel" aria-labelledby="snapshot-title">
        <h2 id="snapshot-title">Synthetic session snapshot</h2>
        <p>Optional browser-local copy for synthetic data only. Saving replaces the previous snapshot. Browser storage can be cleared or evicted; this is not a backup or secure storage for real data.</p>
        <button type="button" className="quiet" disabled={snapshotBusy || records.length === 0} onClick={() => void runSnapshotAction("save")}>Save synthetic snapshot</button>
        <button type="button" className="quiet" disabled={snapshotBusy || records.length > 0 || csv.length > 0} onClick={() => void runSnapshotAction("restore")}>Restore synthetic snapshot</button>
        <button type="button" className="quiet" disabled={snapshotBusy} onClick={() => void runSnapshotAction("delete")}>Delete saved snapshot</button>
        <p className="helper">Removing session signals does not remove a saved snapshot or downloaded exports; delete the snapshot separately.</p>
      </section>
      <form onSubmit={submit} className="import-grid">
        <section className="panel">
          <p className="step">01 / frame</p>
          <label htmlFor="question">Research question</label>
          <textarea ref={questionRef} id="question" value={question} onChange={(event) => setQuestion(event.target.value)} aria-invalid={question.trim().length === 0 || undefined} aria-describedby="question-help" rows={3} />
          <p id="question-help" className="helper">Required. This stays in session memory and frames the local review.</p>
          <label htmlFor="rights">Source rights</label>
            <select id="rights" value={sourceRights} onChange={(event) => { stagingGeneration.current += 1; setSourceRights(event.target.value as SourceRights); }}>
            <option value="unknown">Not confirmed - import blocked</option>
            <option value="synthetic">Synthetic demonstration</option>
              <option value="authorized" disabled>Authorised real data — not enabled yet</option>
          </select>
          <button type="button" className="quiet" onClick={loadDemo}>Load demonstration CSV</button>
        </section>
        <section className="panel">
          <p className="step">02 / map</p>
          <label htmlFor="csv-file">Use local CSV file</label>
          <input ref={fileInputRef} id="csv-file" type="file" accept=".csv,text/csv" onChange={chooseFile} aria-describedby="csv-file-help" />
          <p id="csv-file-help" className="helper">Maximum {MAX_IMPORT_BYTES} bytes. The browser reads the selected file; no path or file content is sent to a service.</p>
          <p className="helper">New imports add unique signals to this session; existing signals and corrections remain.</p>
          <label htmlFor="csv">CSV text</label>
          <textarea id="csv" value={csv} onChange={(event) => { stagingGeneration.current += 1; setCsv(event.target.value); setResult(null); }} placeholder="Paste authorised CSV text or select a local CSV." aria-describedby="csv-file-help" rows={8} />
          {headers.length > 0 && <fieldset>
            <legend>Column mapping</legend>
            {headers.map((header) => {
              const blocked = isBlockedMappingKey(header);
              return <label className="mapping" key={header}>
                <span>{header}{blocked ? " (blocked key)" : ""}</span>
                <select value={blocked ? "" : (mapping[header] ?? preferredTarget(header))} disabled={blocked} onChange={(event) => updateMapping(header, event.target.value)}>
                  {targets.map((target) => <option key={target} value={target}>{target || "Ignore"}</option>)}
                </select>
              </label>;
            })}
          </fieldset>}
          <button type="submit" disabled={sourceRights === "unknown" || !csv}>Validate and import locally</button>
        </section>
      </form>
      <p className={`status${messageIsError ? " status-error" : ""}`} role={messageIsError ? "alert" : "status"}>{message}</p>
      {result && <section className="result panel" aria-labelledby="result-title">
        <p className="step">03 / inspect</p>
        <h2 id="result-title">Import result: {result.state.replaceAll("_", " ")}</h2>
        <dl><div><dt>Accepted</dt><dd>{result.summary.acceptedRows}</dd></div><div><dt>Invalid</dt><dd>{result.summary.invalidRows}</dd></div><div><dt>Duplicate</dt><dd>{result.summary.duplicateRows}</dd></div></dl>
        {result.issues.length > 0 && <ul className="issues">{result.issues.map((issue, index) => <li key={`${issue.row}-${index}`}>Row {issue.row}: {issue.message}</li>)}</ul>}
      </section>}
      {records.length > 0 && <section className="panel comparison-panel" aria-labelledby="comparison-title">
        <p className="step">04 / compare</p>
        <h2 id="comparison-title">Imported feedback by product</h2>
        <p>Counts use the current intent labels for imported signals. Zero means none in this imported set; products without imported signals are not measured. Unknown is a separate label. These are not validated themes or market-wide findings.</p>
        <div className="table-scroll" role="region" aria-label="Scrollable product comparison" tabIndex={0}><table>
          <caption>Intent counts and imported-signal denominators by product</caption>
          <thead><tr><th scope="col">Product</th><th scope="col">Imported signals</th>{intents.map((intent) => <th scope="col" key={intent}>{intent.replaceAll("_", " ")}</th>)}</tr></thead>
          <tbody>{productSummary.map((product) => <tr key={product.product}><th scope="row">{product.product}</th><td>{product.denominator}</td>{intents.map((intent) => <td key={intent}>{product.counts[intent]}</td>)}</tr>)}</tbody>
        </table></div>
      </section>}
      {records.length > 0 && <section className="workspace">
        <section className="panel">
          <p className="step">05 / evidence</p>
          <h2>Signal ledger</h2>
          <fieldset className="ledger-filters">
            <legend>Filter the signal ledger</legend>
            <label htmlFor="ledger-search">Search signal text or product</label><input id="ledger-search" type="search" maxLength={256} value={search} onChange={(event) => setSearch(event.target.value)} />
            <label htmlFor="ledger-product">Product</label><select id="ledger-product" value={productFilter} onChange={(event) => setProductFilter(event.target.value)}><option value="">All products</option>{productSummary.map(({ product }) => <option key={product} value={product}>{product}</option>)}</select>
            <label htmlFor="ledger-classification">Classification filter</label><select id="ledger-classification" value={intentFilter} onChange={(event) => setIntentFilter(event.target.value)}><option value="">All intents</option>{intents.map((intent) => <option key={intent} value={intent}>{intent.replaceAll("_", " ")}</option>)}</select>
            <button type="button" className="quiet" onClick={() => { setSearch(""); setProductFilter(""); setIntentFilter(""); }}>Clear ledger filters</button>
            <p aria-live="polite">Showing {visibleRecords.length} of {records.length} session signals. Comparison and candidate use all session signals.</p>
          </fieldset>
          {visibleRecords.length === 0 && <p>No signals match these filters.</p>}
          <div className="ledger">{visibleRecords.map((record) => <article key={record.id}>
            <p className="tag">{record.product} - row {record.provenance.inputRow}</p>
            <p>{record.text}</p>
            <details className="provenance">
              <summary>Source and provenance</summary>
              <dl>
                <div><dt>Evidence ID</dt><dd><code>{record.id}</code></dd></div>
                <div><dt>Source</dt><dd>{record.provenance.sourceLabel}</dd></div>
                <div><dt>Rights declaration</dt><dd>{record.provenance.sourceRights === "synthetic" ? "Synthetic demonstration" : "User declared authorised"}</dd></div>
                <div><dt>Input row</dt><dd>{record.provenance.inputRow}</dd></div>
                <div><dt>Source recorded at</dt><dd><time dateTime={record.provenance.capturedAt}>{record.provenance.capturedAt}</time></dd></div>
                <div><dt>Imported at</dt><dd><time dateTime={record.provenance.importedAt}>{record.provenance.importedAt}</time></dd></div>
              </dl>
              <p>Times record this local import session, not when the original feedback was collected.</p>
            </details>
            <label>Intent <select value={record.effectiveIntent} onChange={(event) => updateIntent(record, event.target.value as Intent)}>{intents.map((intent) => <option key={intent}>{intent}</option>)}</select></label>
            <small>Rule-based suggestion: {record.modelIntent}</small>
            {record.corrections.length > 0 && <ol className="correction-history" aria-label={`Correction history for ${record.product} row ${record.provenance.inputRow}`}>{record.corrections.map((correction, index) => <li key={`${correction.at}-${index}`}><span>Corrected from {correction.from.replaceAll("_", " ")} to {correction.to.replaceAll("_", " ")}.</span><small>Local session record: {correction.at.slice(0, 19).replace("T", " ")} UTC</small></li>)}</ol>}
          </article>)}</div>
        </section>
        <section className="panel candidate-panel" aria-labelledby="candidate-title">
          <p className="step">06 / candidate</p>
          <h2 id="candidate-title">{brief.title}</h2>
          <p>{brief.scope}</p>
          <ul>{summary.map((item) => <li key={item.intent}><strong>{item.intent.replaceAll("_", " ")}</strong>: {item.count} / {item.denominator}</li>)}</ul>
          <div className="candidate-details">
            <section aria-labelledby="supporting-evidence-heading">
              <h3 id="supporting-evidence-heading">Supporting evidence identifiers</h3>
              {brief.evidenceIds.length > 0
                ? <ul aria-labelledby="supporting-evidence-heading">{brief.evidenceIds.map((evidenceId) => <li key={evidenceId}><code>{evidenceId}</code></li>)}</ul>
                : <p className="candidate-empty">No supporting evidence identifiers for this candidate scope.</p>}
            </section>
            <section aria-labelledby="counter-evidence-heading">
              <h3 id="counter-evidence-heading">Counter-evidence identifiers</h3>
              {brief.counterEvidenceIds.length > 0
                ? <ul aria-labelledby="counter-evidence-heading">{brief.counterEvidenceIds.map((evidenceId) => <li key={evidenceId}><code>{evidenceId}</code></li>)}</ul>
                : <p className="candidate-empty">No counter-evidence identifiers for this candidate scope.</p>}
            </section>
            <section aria-labelledby="candidate-limitations-heading">
              <h3 id="candidate-limitations-heading">Limitations</h3>
              <ul aria-labelledby="candidate-limitations-heading">{brief.limitations.map((limitation) => <li className="limitation" key={limitation}>{limitation}</li>)}</ul>
            </section>
          </div>
          <button type="button" onClick={() => downloadBrief("markdown")}>Download Markdown brief</button>
          <button type="button" className="quiet" onClick={() => downloadBrief("csv")}>Download CSV brief</button>
          <button type="button" className="danger" disabled={snapshotBusy} onClick={() => setDeleteOpen(true)}>Delete declared source</button>
        </section>
      </section>}
      <dialog ref={dialogRef} className="dialog" aria-labelledby="delete-title" aria-describedby="delete-description" onCancel={(event) => { event.preventDefault(); setDeleteOpen(false); }} onClose={(event) => { if (!event.currentTarget.open) setDeleteOpen(false); }}>
        <div className="dialog-card">
          <h2 id="delete-title">Remove this local source?</h2>
          <p id="delete-description">This removes session signals, clears all staged CSV text and the selected file, and marks a linked claim stale. Saved snapshots and downloaded files remain until removed separately. This cannot be undone in the current session.</p>
          <button type="button" className="danger" onClick={deleteSource}>Remove source</button>
          <button ref={keepSourceRef} type="button" className="quiet" onClick={() => setDeleteOpen(false)}>Keep source</button>
        </div>
      </dialog>
    </main>
  </div>;
}
