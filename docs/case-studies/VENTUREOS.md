# VentureOS — source-grounded founder opportunity planning

**Scope:** a private-source engineering prototype; invitation-only reviewer deployment verified on 2 January 2027. The public case study contains no credentials, private repository link or founder data.

## Problem and implementation

Early-stage founders need to shortlist programmes without mistaking historical programme descriptions for currently open calls. VentureOS retrieves and ranks source-linked programme records; checks known eligibility rules; flags missing inputs, stale evidence, and unverified calls; provides preparation tasks; and lets the founder explicitly save items for follow-up. It does not decide eligibility, promise funding or submit applications.

```mermaid
flowchart LR
  A[Founder question] --> B[FastAPI]
  B --> C[Hybrid lexical / LSA retrieval]
  C --> D[Source and eligibility checks]
  D --> E[Clarification and evidence-linked preparation]
  E --> F[Explicit save]
  F --> G[(Account-scoped PostgreSQL)]
```

The hosted reviewer uses a responsive HTML/CSS/JavaScript UI served by FastAPI, a bundled 50-record catalogue, TF-IDF/character features plus LSA retrieval, native deterministic workflow, and PostgreSQL 16. Optional LangGraph and MiniLM paths belong to separate local experiments; they are not the hosted runtime. The limited A2A v0.3 agent card is exposed; it is not a claim of full protocol compliance.

## Evidence and reproducibility

- Exact hosted candidate passed three CI jobs: regression and Docker acceptance, disposable PostgreSQL integration, and two real Chromium workflow tests.
- Hosted HTTP checks on 2 January: homepage and health returned 200, catalogue count 50, database reported PostgreSQL; private profile returned 401; unauthorized registration returned 403; agent-card URL used actual hosted HTTPS endpoint.
- The opportunity plan is a native bounded workflow, not a trained generative model. 50 records are programme catalogue entries, not 50 confirmed open calls. No deployment or model accuracy claims beyond the dated checks.

## Reviewer walkthrough

1. Search a programme such as NIDHI PRAYAS 2.0.
2. Review its official source and why the current call is unverified.
3. Inspect the preparation checklist; answer missing facts only if known.
4. Save the item to the application tracker explicitly.

Use synthetic founder details only. The invitation-only preview uses a temporary free PostgreSQL database (expires 1 February 2027). The stable artifact is this case study, not the temporary link. Before any public production launch: durable backups and tested restore, shared rate limits, account recovery, independent security review, live source refresh, independent retrieval evaluation and load testing.

## Portfolio-ready summary

Built an India-first founder workspace: source-linked search over 50 programme records, eligibility/uncertainty checks, and an account-scoped application tracker. Deployed and verified a time-limited FastAPI/PostgreSQL reviewer preview; no automatic submissions or eligibility guarantees.
