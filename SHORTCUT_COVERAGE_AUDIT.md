# Shortcut Coverage Audit — 2026-12-27

## Scope and baseline
- Read-only audit of the three independent datasets; no shortcut data or application code was changed.
- Blender: `assets/json/shortcuts.json` — 41 categories / 434 entries; Popular Shortcuts: 48.
- CorelDRAW 2020 for Windows: `assets/json/coreldraw.json` — 14 categories / 152 entries; Popular Shortcuts: 41.
- Adobe Illustrator for Windows: `assets/json/illustrator.json` — 14 categories / 259 entries; Popular Shortcuts: 44.
- Total: 69 categories / 845 entries.
- All 845 entries have a non-empty English description, Thai description, and shortcut array in the inspected data.
- Worktree inspection after writing the audit documents showed multiple modified and untracked project files. Only `SHORTCUT_COVERAGE_AUDIT.md`, `DEVELOPMENT_PLAN.md`, and `PROGRESS.md` were created/updated by this audit; all other listed worktree items were preserved untouched.

## Confirmed high-priority gap — Illustrator
- Missing: Make a Clipping Mask — Windows `Ctrl+7`.
- Missing: Release a Clipping Mask — Windows `Alt+Ctrl+7`.
- The dataset contains Compound Path and Pathfinder-panel visibility, but neither is a substitute for Make/Release Clipping Mask.
- Adobe's official shortcut reference confirms both mappings. The official workflow requires a vector clipping path above the artwork and selection of the clipping path plus the artwork.
- Sources:
  - https://helpx.adobe.com/th_th/illustrator/using/default-keyboard-shortcuts.html
  - https://helpx.adobe.com/illustrator/desktop/manage-objects/edit-objects/create-clipping-masks.html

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
- Implement the two verified Illustrator clipping-mask entries first.
- Then audit Illustrator's everyday object/path/text/export workflows; audit CorelDRAW and Blender in separate batches.
- Do not add feature names such as PowerClip or Pathfinder operations as shortcut entries unless a default key assignment is supported by an authoritative source.
