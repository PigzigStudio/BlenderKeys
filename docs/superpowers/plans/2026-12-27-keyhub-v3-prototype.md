# KeyHub V3 — Visual Prototype Implementation Plan
Status: Proposed; implementation not authorized until user review
Design source: docs/architecture/KEYHUB_V3_VISUAL_DIRECTION.md
UX source: docs/architecture/KEYHUB_V3_UX_ARCHITECTURE.md

## Scope and protected boundaries
- Build V3 as a fully separate entry point under v3/.
- Keep V1 root application and every file under v2/ unchanged.
- Read, never rewrite, assets/json/apps.json and the three independent shortcut datasets.
- No dependencies, framework migration, backend, account, cloud sync, or deployment.
- No commit, push, publish, or cleanup of existing worktree changes.
- Only create V3 files, focused V3 tests, and documentation/progress updates.

## Proposed file map
- v3/index.html — isolated V3 document shell and semantic landmarks.
- v3/styles.css — V3-only tokens, responsive layout, component states, and themes.
- v3/core.mjs — read-only data adapter, valid-entry filtering, search, stable record identity, and stats.
- v3/app.js — view state, navigation, rendering, event handling, clipboard feedback, discovery, and theme controls.
- tests/keyhub-v3.test.mjs — dataset contract, counts, filtering, search, stable identity, and source immutability assertions.
- tests/keyhub-v3-interactions.test.mjs — structural/interaction contracts testable without a browser.
- Browser QA — use installed browser automation; do not add Playwright as a dependency unless unavailable and separately approved.
- Existing JSON and V1/V2 source files are protected and must not appear in the changed-file list.

## Phase 0 — Baseline and isolation
1. Record current Git worktree state; preserve all modified and untracked files.
2. Run existing V2, shortcut-library, and cache-refresh regression tests before creating V3.
3. Confirm the V3 route is not already present; inspect any collision before writing.
4. Create a file-scope allowlist for V3 and documentation only.
5. Keep the current V2 browser tab untouched.

## Phase 1 — Data adapter (TDD)
1. Add tests for app registry loading, independent dataset paths, counts (443 / 157 / 261), and total (861).
2. Assert Blender header records are excluded from shortcut counts, search, and random selection.
3. Add tests for English, Thai, key-token, and app-scoped search.
4. Observe RED before implementing v3/core.mjs.
5. Implement pure read-only normalization; do not mutate source objects or write IDs into JSON.
6. Run tests and compare source-file hashes before/after.

## Phase 2 — Visual shell
1. Create v3/index.html and v3/styles.css only.
2. Build persistent app rail, global command bar, Command Center, workspace columns, category explorer, shortcut board, inspector, and responsive navigation states.
3. Add semantic design tokens for Light/Dark/System and app identity accents.
4. Use representative records from the real read-only datasets.
5. Verify initial layout at wide desktop, compact desktop/tablet, and mobile widths before wiring interactions.

## Phase 3 — Interactive prototype (TDD)
1. App switching from all V3 views; preserve the current screen mode.
2. Global and app-scoped search; selecting a result opens its exact app/category/record.
3. Independent category navigation and board scrolling; active category follows scroll without fighting user input.
4. Shortcut detail inspector and mobile sheet.
5. Separate copy-key and copy-description actions with confirmed success/failure feedback.
6. Discovery actions that select valid shortcut entries only.
7. System/Light/Dark theme controls and reduced-motion behavior.
8. Keyboard behavior: Ctrl/⌘+K, guarded /, Escape close/restore focus, visible focus states.
9. Observe RED for each behavior before the smallest implementation change.

## Phase 4 — Browser QA and regression
- Desktop: 1440px and 1280px.
- Tablet: 768px and 900px.
- Mobile: 390px and 360px.
- Verify app switching, global search, Thai/English/key search, category selection while scrolling, inspector open/close, clipboard success/failure, discovery validity, theme changes, and reduced motion.
- Verify no horizontal overflow, no page errors, no console errors, and no inaccessible icon-only controls.
- Run all existing tests plus new V3 tests and syntax checks.
- Compare protected JSON hashes and verify V1/V2 files are unchanged.
- Inspect final Git diff and report every unverified check honestly.

## Phase 5 — Handoff
- Update PROGRESS.md with exact changed files, actual test/browser evidence, remaining gaps, and no-commit/no-push status.
- Add a V3 handoff only if the prototype is implemented and reviewed.
- Stop for user review before production integration, default-route change, or publishing.

## Approval gates
- Gate A — Visual direction: user approves the separate visual direction document.
- Gate B — Prototype implementation: user approves this file map and plan.
- Gate C — Integration/release: separate explicit approval required; V3 remains isolated by default.