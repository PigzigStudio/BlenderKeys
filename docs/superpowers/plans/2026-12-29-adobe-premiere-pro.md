# Adobe Premiere Pro Implementation Plan

> **For agentic workers:** Use the task's four-work-package PigZig MCP execution plan. Steps use checkbox syntax.

**Goal:** Add Premiere Pro as a sixth independent Windows shortcut library.

**Architecture:** Reuse the existing JSON dataset schema and app registry. Keep the Adobe SVG artwork intact and display VIDEO EDITING as separate category metadata.

**Tech Stack:** JSON, Node.js regression tests, existing BlenderKeys renderer.

**Spec:** `docs/superpowers/specs/2026-12-29-adobe-premiere-pro-design.md`

## Global Constraints
- Windows default shortcuts only; no macOS or custom mappings.
- Do not change the other five datasets or unrelated worktree changes.
- No new dependencies, commit, push, or deployment.

## Review Focus
- Repeated keys whose behavior depends on the active panel: preserve the panel context in category labels or notes.
- Comma, period, semicolon, slash, apostrophe, and bracket keys: preserve literal key tokens.
- App and dataset counts: update V2/V3 and aggregate tests consistently.
- Thai text integrity: validate every record.
- Official icon URL and category label: verify registry and live endpoint.

## Task 1: Dataset and app registration
- [x] Add `assets/json/premierepro.json` from Adobe's Windows default tables.
- [x] Add the sixth registry entry with independent dataset path, official icon, docs URL, and VIDEO EDITING tag.

## Task 2: Regression coverage
- [x] Regression contract authored before implementation; pre-implementation RED run was blocked by the task gate and is NOT VERIFIED.
- [x] Assert app identity, unique dataset, categories, Thai descriptions, tokens, and representative shortcut mappings.
- [x] Update aggregate, V2, and V3 inventory/count expectations.

## Task 3: Documentation and verification
- [x] Add design, handoff, and progress records.
- [x] Run focused and full Node suites, JSON structural scan, syntax checks, and git diff --check.
- [x] Perform read-only review; record browser QA separately as VERIFIED or NOT VERIFIED.
