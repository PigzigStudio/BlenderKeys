# Adobe After Effects Shortcut Library — Specification

## Scope
- Add Adobe After Effects as the fifth built-in application in KeyHub Lab.
- Windows defaults only; do not mix macOS mappings or user-customized keymaps.
- Keep After Effects in its own dataset: `assets/json/aftereffects.json`.
- Reuse the existing app registry, dataset loader, category renderer, search, conflict detection, and shortcut display.

## Data contract
- Match the existing shortcut JSON schema: category arrays with `description`, `description_thai`, and `shortcut` token arrays.
- Every shortcut token has a non-empty `key` and the existing `class` convention.
- Context-dependent keys must include a Thai note when required to prevent misleading use.
- Do not invent shortcuts for commands that Adobe does not assign a default mapping.

## Initial coverage
- Popular commands, project/file management, composition/work area, timeline navigation, layer editing, views/panels, effects/animation, and render/output.
- Numeric-keypad-only shortcuts must be explicitly identified if added in a later expansion.
- Initial dataset: 8 categories; exact record count is validated by regression tests.

## Acceptance
- App registry contains unique id `aftereffects` and points to the independent dataset.
- All records have Thai descriptions and valid shortcut tokens.
- Existing four app datasets and their counts remain unchanged.
- Landing cards, app switcher, category filters, search, and stats include the fifth app.
- Browser interaction and visual QA are reported separately from automated tests.

## Source
- Adobe official reference: https://helpx.adobe.com/after-effects/desktop/get-started/keyboard-shortcuts/keyboard-shortcuts-reference.html
- Reference page last updated 5 May 2026.
