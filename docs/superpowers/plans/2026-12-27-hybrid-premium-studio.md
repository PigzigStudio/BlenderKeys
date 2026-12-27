# Implementation Plan — Hybrid Premium Studio

## Scope
Implement the approved design in the existing vanilla HTML/CSS/JS app. Preserve all existing uncommitted work. Only modify `index.html`, `assets/css/styles.css`, and `assets/scripts/scripts.js` if needed; add focused regression coverage under `tests/`. Do not edit JSON datasets, cache-refresh, service worker, dependencies, or deployment configuration.

## Sequence
1. **Baseline and safeguards**
   - Record current working-tree state and run existing shortcut-library/cache-refresh tests.
   - Inspect current responsive and keyboard behavior; retain all pre-existing edits.
2. **Navigation shell**
   - Keep the dark sidebar visible on hub and library views.
   - Add a compact application navigation group above the dynamic category list.
   - Ensure app navigation and the top selector both open the same independent data source.
3. **Hub and library visual system**
   - Convert the main canvas to a warm neutral/light workspace.
   - Restyle hub title, summary total, and three library cards as bright editorial cards with distinct orange/green/purple accents.
   - Refine topbar, library hero, search panel, category cards, keycaps, empty state, and footer for hierarchy and readability.
4. **Responsive and keyboard accessibility**
   - Add mobile sidebar treatment and responsive topbar/app navigation.
   - Ensure focus rings, semantic labels, reduced-motion handling, and no 390px horizontal overflow.
   - Make `/` focus search only in library view and only outside editable controls; preserve Escape clear behavior.
5. **Regression and browser QA**
   - Add focused tests for keyboard shortcut guards and app navigation state where practical.
   - Run all existing Node tests and syntax checks.
   - Use browser QA at desktop, tablet, and 390px mobile; verify all three app switches, search (Thai/English/key), category navigation, clear/empty state, collapse controls, and console.
6. **Handoff**
   - Review final diff and status; confirm protected datasets/cache/service-worker are unchanged by this task.
   - Update `PROGRESS.md` and handoff with actual evidence; no commit/push/publish.

## Acceptance gate
All design-spec criteria must pass or be explicitly marked NOT VERIFIED. Any discovered issue must be fixed and retested before task completion.

## Implementation notes
- The current hub hides the sidebar and uses a full dark canvas; change that view rule so the dark navigation rail persists while the workspace becomes light.
- The current app cards are generated from loaded JSON registry and datasets; preserve this data-driven construction and its live counts.
- The current library hero contains app-specific artwork and mouse legend; retain those features but reduce their visual dominance so search and shortcut content lead.
- Current Illustrator accent is orange; shift its shared tokens and focus treatment to a purple identity without changing its dataset or command data.
- Current slash handler also fires from non-input controls and while the hub search is hidden; scope it to library view and editable-target guards.
