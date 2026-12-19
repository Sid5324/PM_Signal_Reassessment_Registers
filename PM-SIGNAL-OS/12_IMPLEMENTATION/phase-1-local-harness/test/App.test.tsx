import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "../src/App.js";

afterEach(() => cleanup());

describe("Local Evidence Desk", () => {
  it("runs the synthetic import through an inspectable candidate brief without inference", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Load demonstration CSV" }));
    await user.click(screen.getByRole("button", { name: "Validate and import locally" }));
    expect(await screen.findByRole("heading", { name: "Signal ledger" })).toBeTruthy();
    expect(screen.getByText(/Import complete: 2 accepted, 1 invalid, 1 duplicates/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Download Markdown brief" })).toBeTruthy();
  });

  it("keeps a visible local correction history without recording a no-op correction", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Load demonstration CSV" }));
    await user.click(screen.getByRole("button", { name: "Validate and import locally" }));
    const intentControls = await screen.findAllByRole("combobox", { name: "Intent" });
    await user.selectOptions(intentControls[1]!, "feature_request");
    expect(screen.getByText("Corrected from complaint to feature request.")).toBeTruthy();
    expect(screen.getByRole("list", { name: "Correction history for Atlas row 3" }).children).toHaveLength(1);
    await user.selectOptions(intentControls[1]!, "feature_request");
    expect(screen.getByRole("list", { name: "Correction history for Atlas row 3" }).children).toHaveLength(1);
  });

  it("shows candidate evidence identifiers and every limitation without exposing raw evidence text", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Load demonstration CSV" }));
    await user.click(screen.getByRole("button", { name: "Validate and import locally" }));
    const candidate = await screen.findByRole("region", { name: "Candidate complaint opportunity" });
    expect(screen.getByRole("list", { name: "Supporting evidence identifiers" }).children).toHaveLength(1);
    expect(screen.getByRole("list", { name: "Counter-evidence identifiers" }).children).toHaveLength(1);
    expect(screen.getByRole("list", { name: "Limitations" }).children).toHaveLength(2);
    expect(candidate.textContent).not.toContain("Please add CSV export");
    expect(candidate.textContent).not.toContain("The import is slow");
  });
});
