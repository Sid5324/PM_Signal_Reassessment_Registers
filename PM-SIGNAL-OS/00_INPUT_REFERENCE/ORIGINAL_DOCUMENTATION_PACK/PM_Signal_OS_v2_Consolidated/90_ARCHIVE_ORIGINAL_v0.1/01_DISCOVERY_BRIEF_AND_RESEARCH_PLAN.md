# 01 — Discovery Brief and Research Plan

## 1. Discovery objective

Determine whether product managers have a recurring, sufficiently painful problem in understanding competitor customer feedback and whether a lightweight evidence-led product can solve a narrow part of it better than current workflows.

## 2. Problem framing

PMs often need to answer:
- What are users struggling with in our product category?
- Which complaints are common across competitors?
- Which problems are new, growing or persistent?
- What has changed after a competitor release?
- Which findings are strong enough to justify further discovery?
- Where is the original evidence behind an insight?

Today, a PM may combine app-store reviews, spreadsheets, public discussions, changelogs, support tickets and manual research. The workflow can be fragmented, time-consuming and difficult to reproduce.

**This is a problem hypothesis, not yet a validated customer finding.**

## 3. Target users and roles

### Primary persona: Product Manager at a small/mid-sized digital product team
- Owns discovery, competitor research and prioritisation.
- Has limited research operations support.
- Uses spreadsheets, app-store pages, review tools, docs and AI assistants.
- Needs traceable evidence to influence design and engineering decisions.

### Secondary persona: Founder / product generalist
- Needs market understanding without a dedicated research team.
- Conducts competitor research periodically.
- Values fast setup and low cost.

### Tertiary persona: Product analyst / UX researcher
- Needs to synthesise qualitative evidence.
- Values taxonomy control, source provenance and export.

### Explicit non-target for first release
- Large enterprises requiring SSO, complex RBAC, data residency guarantees and deep CRM integrations.
- Teams seeking a full roadmap, sprint planning or issue-tracking replacement.
- Agencies requiring multi-client white-label reporting from day one.

## 4. Jobs to be done

**JTBD 1 — Competitor investigation**  
When I need to understand a product category, I want to compare real user complaints and requests across a small competitor set, so I can identify recurring problems without manually reading every review.

**JTBD 2 — Evidence-backed opportunity discovery**  
When I notice a possible customer problem, I want to inspect original evidence, dates, source quality and counter-evidence, so I can decide whether it deserves more research.

**JTBD 3 — Change detection**  
When competitor products release changes, I want to see whether relevant customer problems or requests change over time, so I can investigate potential product implications.

**JTBD 4 — Research communication**  
When I share findings with a team, I want a concise report with evidence links and limitations, so stakeholders can review the reasoning.

## 5. Discovery hypotheses

| ID | Hypothesis | Validation method | Evidence threshold |
|---|---|---|---|
| H1 | PMs spend meaningful time manually collecting competitor feedback | 8–12 interviews; workflow walkthrough | At least 5 describe a recent repeated workflow |
| H2 | Cross-competitor patterns are more useful than isolated sentiment summaries | Concept test with 3 competitor sample | Participants identify a decision-relevant insight |
| H3 | Source traceability materially increases trust | Prototype usability test | Users inspect evidence and rate trust higher than unlinked summary |
| H4 | PMs need trend history, not just one-time analysis | Interview + repeated task diary | At least 4 report monitoring/repeat need |
| H5 | Public data coverage is sufficient for a narrow first use case | Data collection spike | Repeatable collection with explicit coverage/limitations |
| H6 | Users will upload internal research to complement public data | Prototype test | Users can import sample CSV and understand privacy controls |
| H7 | A solo PM or founder is willing to pay or advocate for the tool | Pricing interviews / landing-page test | Behavioural signal, not only stated enthusiasm |

## 6. Interview plan

Recruit 8–12 people:
- 5–7 PMs from consumer/mobile products.
- 2–3 founders or product generalists.
- 1–2 UX researchers/product analysts.

Avoid pitching first. Ask about actual recent behaviour.

### Interview questions
1. Tell me about the last time you researched a competitor.
2. What triggered the research?
3. Which sources did you use?
4. Show me how you collected and organised the evidence, if possible.
5. How long did it take?
6. What was difficult or unreliable?
7. How did you decide which findings mattered?
8. How did you share the findings?
9. What happened after the research?
10. How often does this workflow happen?
11. What tools do you currently pay for or use?
12. What would make you distrust an automated analysis?

Do not ask leading questions such as “Would you use an AI tool that…?”

## 7. Research methods and artefacts

- Problem interviews.
- Workflow observation / screen-share walkthrough.
- Competitor product teardown.
- Data availability and quality spike.
- Concierge prototype: manually produce one report for a PM.
- Usability test of the evidence explorer.
- Landing-page positioning test.
- Pricing and willingness-to-pay interviews.

Required artefacts:
- Interview guide.
- Consent note.
- Participant screener.
- Interview notes.
- Evidence repository.
- Affinity map.
- JTBD statements.
- Opportunity Solution Tree.
- Assumption map.
- Research synthesis.
- Decision record.

## 8. Discovery success criteria

Do not move to full build unless:
- At least 5 of 8–12 interviewees describe a recent and repeated competitor-feedback workflow.
- At least 3 participants agree to test a working prototype with their own research task.
- A repeatable source pipeline can collect enough records to demonstrate useful patterns.
- Users can distinguish a supported insight from an unsupported model-generated statement.
- The prototype saves measurable time or improves evidence quality in a realistic task.

These are proposed decision gates, not external market benchmarks.

## 9. Research ethics

- Do not collect private or access-controlled material without permission.
- Do not imply that public reviews represent all customers.
- Do not expose reviewer personal information.
- Obtain consent before recording interviews.
- Redact personal data from uploaded research where possible.
- Keep participant quotes and research notes access-controlled.
