# Shortcut Coverage Audit — 2026-12-29

## Scope and baseline
- Windows-only audit; Adobe After Effects is being added as the fifth independent application dataset in this pass.
- Blender: `assets/json/shortcuts.json` — 41 categories / 443 records.
- CorelDRAW 2020 for Windows: `assets/json/coreldraw.json` — 14 categories / 157 records.
- Adobe Illustrator for Windows: `assets/json/illustrator.json` — 14 categories / 261 records.
- Adobe Photoshop for Windows: `assets/json/photoshop.json` — 12 categories / 172 records.
- After Effects: `assets/json/aftereffects.json` — initial Windows dataset; count pending validation.
- Source: Adobe's official After Effects keyboard-shortcut reference, last updated 5 May 2026.

## Existing four-app baseline
- Total before After Effects: 81 categories / 1,033 records.
- Blender: `assets/json/shortcuts.json` — 41 categories / 443 records.
- CorelDRAW 2020 for Windows: `assets/json/coreldraw.json` — 14 categories / 157 records.
- Adobe Illustrator for Windows: `assets/json/illustrator.json` — 14 categories / 261 records.
- Adobe Photoshop for Windows: `assets/json/photoshop.json` — 12 categories / 172 records after splitting Previous Brush and Next Brush into separate records.
- Total: 81 categories / 1,033 records.
- Four-app regression coverage is complete: all 8 test files passed and Independent QA passed.
- Four-dataset structural scan: 81 categories / 1,033 records; 0 missing required fields, 0 malformed key tokens, and 0 replacement characters.
- `git diff --check` exited 0; only LF/CRLF normalization warnings were emitted.
- Worktree inspection after writing the audit documents showed multiple modified and untracked project files. Only `SHORTCUT_COVERAGE_AUDIT.md`, `DEVELOPMENT_PLAN.md`, and `PROGRESS.md` were created/updated by this audit; all other listed worktree items were preserved untouched.

## Resolved coverage gap — Illustrator
- Make a Clipping Mask — Windows `Ctrl+7` — is present in the current Illustrator dataset.
- Release a Clipping Mask — Windows `Alt+Ctrl+7` — is present in the current Illustrator dataset.
- Both mappings are covered by the shortcut-library and V2 regression assertions; do not add duplicate records.
- Adobe's official shortcut reference confirms both mappings. The official workflow requires a vector clipping path above the artwork and selection of the clipping path plus the artwork.
- Sources:
  - https://helpx.adobe.com/th_th/illustrator/using/default-keyboard-shortcuts.html
  - https://helpx.adobe.com/illustrator/desktop/manage-objects/edit-objects/create-clipping-masks.html

## Photoshop correction — Windows
- Actions Panel is corrected to `F9` (was `Alt + F9`).
- Brush navigation is represented as two distinct records: Previous Brush `,` and Next Brush `.`.
- Photoshop now has 12 categories / 172 records. The dataset does not declare a Photoshop version; version-specific customization behavior remains NOT VERIFIED.
- Adobe reference: https://helpx.adobe.com/content/dam/help/en/photoshop/using/default-keyboard-shortcuts/photoshop-keyboard-shortcuts.pdf

## Other coverage observations
- Illustrator already contains Group/Ungroup, Lock/Unlock, Hide/Show, Compound Path, Repeat Transform, Artboard Tool, Export for Screens, Package, and Pathfinder panel visibility. These should not be duplicated.
- Illustrator's Pathfinder boolean operations (Unite, Minus Front, Intersect, Exclude, Divide) are panel actions; the official panel reference describes them but does not assign individual default keyboard shortcuts. Do not invent shortcut mappings.
- CorelDRAW already includes Contour (Ctrl+F9), object alignment, text, fill/outline, page/navigation, and popular commands. PowerClip and shaping actions such as Weld/Trim/Intersect are useful workflow topics, but the reviewed CorelDRAW 2020 quick-reference card does not list default key assignments for them. Keep them out of the shortcut dataset unless an official default mapping is verified.
- Blender has broad editor coverage including File Browser, Shader Editor, Geometry Nodes, Spreadsheet, and Asset Browser. Its next pass should be a task-based core-workflow gap audit rather than adding entries solely to increase totals.

## Data-quality interpretation
- Repeated command/key pairs across Popular Shortcuts and their specialist category are intentional cross-listing, not automatically duplicates. Preserve these unless a specific erroneous duplicate is proven.
- Potential same-key overlaps inside a category require context review (tool, editor, selection state, mouse gesture); do not auto-delete or normalize them.
- Keep Windows mappings separate from macOS mappings and keep each app's dataset independent.

## Audit conclusion
- Five Windows datasets are registered independently: Blender, CorelDRAW 2020, Adobe Illustrator, Adobe Photoshop, and Adobe After Effects.
- Combined coverage: 89 categories / 1,093 shortcut records. After Effects contributes 8 categories / 60 records.
- Structural scan across all five datasets: 0 missing required fields, 0 malformed shortcut tokens, and 0 corrupted Thai/context text.
- All 8 Node regression files passed, including V2 and V3 five-app registry/count checks.
- JavaScript syntax checks passed for `lab/app.js`, `lab/core.mjs`, `lab/sfx.mjs`, and `assets/scripts/scripts.js`. `git diff --check` exited 0; only LF/CRLF normalization warnings were emitted.
- Browser visual/interaction QA is NOT VERIFIED because Playwright, Playwright Core, and Puppeteer are not installed in this workspace. No screenshot-based QA was claimed.
- Preserve the verified Illustrator clipping-mask mappings and the corrected Photoshop F9 / brush-navigation mappings. Future additions must remain source-checked; do not invent default mappings.
- No commit, push, or deployment performed.


## SketchUp 2026 Windows — eighth application
- SketchUp is registered as an independent Windows dataset: `assets/json/sketchup.json` — 7 categories / 22 records.
- Current inventory: 8 applications / 111 categories / 1,365 shortcut records. Per-app totals: Blender 443, CorelDRAW 157, Illustrator 261, Photoshop 172, After Effects 60, Premiere Pro 191, AutoCAD 59, SketchUp 22.
- SketchUp defaults are transcribed from the official Help Center keyboard-shortcut reference. Mouse alternatives for Orbit, Pan and Zoom are notes only, not additional key mappings.
- SketchUp category overlay: `3D MODELING`; icon: blue SketchUp cube mark via Simple Icons SVG CDN.
- All datasets currently have complete Thai descriptions and valid key-token arrays (verified in the current structural scan).
- Final full-suite and V3 browser verification are pending.


## Final verification — SketchUp 2026 Windows
- Full Node regression suite: 29/29 passed, 0 failed.
- Structural inventory: 8 apps / 111 categories / 1,365 records; SketchUp contributes 7 categories / 22 records.
- Missing Thai descriptions: 0. Malformed shortcut token arrays: 0.
- SketchUp SVG endpoint: HTTP 200, `image/svg+xml`.
- Headless Edge DOM confirms the brand mark and `3D MODELING` overlay in the root navigation, V3 app rail and V3 landing card.
- Playwright/Puppeteer click-through and pixel screenshot QA: NOT VERIFIED; the automation packages are unavailable.
- `git diff --check` exited 0; existing LF/CRLF normalization warnings only. No commit, push or deployment.


## 2026-12-29 — AutoCAD 2026 temporary override coverage expansion
- Added a dedicated `Temporary Override Keys` category with 28 default temporary override mappings from Autodesk's AutoCAD 2026 Temporary Override Keys Reference.
- Kept temporary overrides distinct from permanent keyboard shortcut keys and from Command Line aliases; each record is labeled in its context note.
- AutoCAD inventory is now 5 categories / 87 records: the prior 59 records plus 28 temporary override mappings. The 26 command aliases remain separately labeled and are not reclassified as physical keyboard shortcuts.
- Combined inventory is now 8 applications / 112 categories / 1,393 records (Blender 443, CorelDRAW 157, Illustrator 261, Photoshop 172, After Effects 60, Premiere Pro 191, AutoCAD 87, SketchUp 22).
- Focused coverage tests: 4/4 passed. Full Node regression suite: 33/33 passed, 0 failed. Structural scan: 8 apps / 112 categories / 1,393 records; 0 missing Thai descriptions and 0 malformed key tokens. `node --check` passed for V3, Lab and shared scripts; `git diff --check` exited 0 with existing LF/CRLF warnings only.
- Browser visual/click-through QA: NOT VERIFIED in this data-only task; no new UI code was changed. No commit, push, publish or deployment.
- Source: Autodesk — Temporary Override Keys Reference: https://help.autodesk.com/view/ACD/2026/ENU/?guid=GUID-B4AC255C-DF3E-44BB-9235-6E91D53CBA90


## 2026-12-29 — SketchUp contextual and Windows command coverage expansion
- SketchUp 2026 Windows now contains 10 categories / 34 records: 22 published default tool shortcuts, 3 additional documented Windows commands, and 9 contextual modifier mappings.
- Added Windows Select All (Ctrl+A), Deselect All (Ctrl+T), and Undo (Alt+Backspace; Ctrl+Z also works).
- Contextual mappings are separately labeled: selection modifiers Ctrl, Shift, Shift+Ctrl; inference locks Up/Left/Right/Down arrows, Shift, and Shift+Alt.
- Current eight-app inventory: 8 applications / 115 categories / 1,405 records. SketchUp contributes 10 categories / 34 records; the other seven application datasets are unchanged.
- Sources: https://help.sketchup.com/en/sketchup/selecting-geometry ; https://help.sketchup.com/en/sketchup/erasing-and-undoing ; https://help.sketchup.com/en/sketchup/introducing-drawing-basics-and-concepts ; https://help.sketchup.com/en/default-keyboard-shortcuts
- Regression verification is being rerun after the V2 aggregate count correction. No commit, push, publish or deployment.


## 2026-12-29 — SketchUp contextual tool expansion: final verification
- Final SketchUp dataset: 11 categories / 49 records (22 published default tool shortcuts, 3 Windows command shortcuts, 9 existing contextual selection/inference records, and 15 added tool-specific contextual controls).
- Combined inventory: 8 apps / 116 categories / 1,420 records. Per-app totals: Blender 443, CorelDRAW 157, Illustrator 261, Photoshop 172, After Effects 60, Premiere Pro 191, AutoCAD 87, SketchUp 49.
- Regression: `node --test tests/*.test.cjs tests/*.test.mjs` — 34/34 passed, 0 failed. V3 checks each app count and the combined total of 1,420.
- Structural scan using the V3 `countShortcuts` logic (excluding Blender header rows): 0 missing Thai descriptions and 0 malformed shortcut token arrays.
- `git diff --check` exited 0; only existing LF/CRLF normalization warnings were emitted.
- Browser visual/click-through QA: NOT VERIFIED; no UI code changed. No commit, push, publish or deployment.


## 2026-12-29 — Current eight-application inventory (latest)
- Current total: 8 applications / 121 categories / 1,500 shortcut records.
- Blender: 41 categories / 443 records.
- CorelDRAW 2020: 15 categories / 158 records.
- Adobe Illustrator: 14 categories / 261 records.
- Adobe Photoshop: 13 categories / 175 records.
- Adobe After Effects: 9 categories / 91 records.
- Adobe Premiere Pro: 12 categories / 193 records.
- AutoCAD 2026: 6 categories / 130 records.
- SketchUp 2026: 11 categories / 49 records.
- Latest recorded full Node regression: 34/34 passed. Structural scan: 0 missing Thai descriptions and 0 malformed key arrays. `git diff --check`: exit 0 with line-ending normalization warnings only.
- This is the current inventory snapshot; earlier dated sections above are retained as historical snapshots and may show earlier counts.
- Next audit priority remains source-verified workflow gaps in Illustrator, CorelDRAW 2020, and Blender per `DEVELOPMENT_PLAN.md`. Do not add mappings merely to increase totals.
- Browser QA for the latest data-only changes: NOT VERIFIED. No commit, push, publish, or deployment.
