# KeyHub Shortcut Library — Development Plan

**Goal:** Close practical, source-verified shortcut gaps across Illustrator, CorelDRAW, and Blender without damaging existing coverage.
**Architecture:** Keep the three JSON datasets independent and reuse the existing renderer. Add only verified default keyboard assignments; keep Popular Shortcuts as curated cross-listing.
**Tech Stack:** Existing JSON datasets, shared JavaScript renderer, current browser QA tooling.
**Audit:** `SHORTCUT_COVERAGE_AUDIT.md`

## Global constraints
- Target existing app/version/platform baselines; do not mix macOS shortcuts into Windows datasets.
- Preserve existing entries, categories, app switching, UI, and URL.
- No backend, accounts, new frameworks, or unrelated UI redesign.
- No invented mappings; distinguish command/menu actions from actual keyboard shortcuts.
- No commit, push, publish, or deploy without separate approval.

## Phase 1 — Illustrator essentials (first implementation batch)
- Add Make a Clipping Mask (`Ctrl+7`) and Release a Clipping Mask (`Alt+Ctrl+7`) to the appropriate existing Illustrator category.
- Add Thai descriptions and context notes: select a vector clipping path above the artwork together with the artwork.
- Check existing Group/Ungroup, Lock/Unlock, Hide/Show, Compound Path, Pathfinder panel, and Artboard entries before adding anything else.
- Next candidates for source audit: Pathfinder workflows, Join/Average paths, Create Outlines, artboard actions, and export/package workflows. Add only entries with official default mappings.

## Phase 2 — CorelDRAW essentials
- Audit PowerClip, Contour, Weld/Trim/Intersect, Convert to Curves, Align/Distribute, shape editing, fill/outline, and text workflows.
- Include only actions with a verified default keyboard shortcut for CorelDRAW 2020 Windows.
- PowerClip or shaping commands without a documented default key remain out of the shortcut dataset; do not invent bindings.

## Phase 3 — Blender essentials
- Audit common Object Mode/Edit Mode, mesh selection/editing, modifiers, UV, material/shading, animation, and render workflows.
- Use the existing Blender 5.3/manual-backed structure as baseline; identify omissions by task frequency and editor context.
- Keep editor-specific shortcuts scoped to their editor/mode.

## Phase 4 — Cross-app verification
- Validate JSON parsing, required English/Thai descriptions, shortcut arrays, and context notes.
- Review key collisions by app, context, and editor; distinguish legitimate context-sensitive reuse from conflicting assignments.
- Run JavaScript syntax, `git diff --check`, and browser checks for app switching, search, category navigation, counts, and responsive layout.
- Update handoff/progress records with exact evidence and remaining NOT VERIFIED items.

## Out of scope
- No dataset migration or schema rewrite.
- No changes to shared UI or renderer unless a verified implementation blocker requires a separately approved change.
- No automatic removal of repeated entries; Popular Shortcuts cross-listing is intentional.
- No custom user keymaps or non-default shortcut sets.

## Acceptance criteria
- Each new shortcut has an authoritative source, platform/version, Thai explanation, and context note where needed.
- No unsupported command is presented as a keyboard shortcut.
- Existing datasets and app switching remain intact.
- Every verification claim is backed by a fresh command or browser result.
