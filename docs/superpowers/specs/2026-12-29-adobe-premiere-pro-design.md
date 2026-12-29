# Adobe Premiere Pro — Design

## Intent
Add Adobe Premiere Pro as the sixth independent application in BlenderKeys so users can browse and search its Windows default shortcuts alongside the existing applications.

## Scope and constraints
- Add one independent dataset at `assets/json/premierepro.json`.
- Register one app record with official Adobe icon, shortcut reference, and `VIDEO EDITING` category tag.
- Windows defaults only; exclude macOS mappings and user-customized keysets.
- Keep existing app data, UI behavior, and unrelated worktree changes intact.
- Reuse the existing app registry, dataset schema, renderer, and search pipeline; no dependencies or new renderer features.

## Approaches
- Extend an existing dataset: rejected because it would mix applications and break independent counts.
- Build a separate Premiere Pro dataset and add one registry record: selected because it matches the five existing app architecture.

## Source
Adobe Default Keyboard Shortcuts: https://helpx.adobe.com/premiere/desktop/get-started/keyboard-shortcuts/default-keyboard-shortcuts.html (updated Jan 7, 2026). The published Windows column is authoritative; panel-specific commands retain context notes where needed.

## Acceptance
Six unique app IDs and datasets; Premiere category overlay and official SVG; complete Thai descriptions and tokenized key records; representative mappings match Adobe; all regression tests pass.
