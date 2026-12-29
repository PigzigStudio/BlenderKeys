# AutoCAD 2026 — Design, Plan & Handoff

## Scope
- Windows physical keyboard shortcuts and command-line aliases are stored in separate categories.
- Every record includes a Thai description.
- Alias notes explain that users type the alias in Command Line and press Enter; aliases are not physical hotkeys.

## Architecture
- Independent dataset: `assets/json/autocad.json`.
- Current inventory: 4 categories / 59 records — 33 physical keyboard shortcuts and 26 command aliases.
- App registry: `assets/json/apps.json`, seventh application.
- Reuse the existing token schema and renderer; no dependencies or shared UI changes.
- AutoCAD V3 uses the local vector mark `assets/images/autocad-product-mark.svg`, registered in `assets/json/apps.json`. Its tight `viewBox="0 0 430 389"` uses Autodesk AutoCAD vector geometry and a visible CAD label; V3 resolves the relative asset URL from the `v3/app.js` module location.

## Autodesk references
- AutoCAD 2026 Help: https://help.autodesk.com/view/ACD/2026/ENU/
- Autodesk shortcut guide: https://www.autodesk.com/shortcuts/autocad
- Validate against the installed AutoCAD version and Windows profile; customized aliases/keymaps may differ.

## Execution plan
1. Add dataset and physically separate command-alias category.
2. Register AutoCAD with its own dataset and official Help URL.
3. Add regression coverage for app #7, Thai descriptions, schema and alias separation.
4. Run focused/full tests, JSON validation, structural counts, browser smoke and `git diff --check`.

## Verification
- Pre-implementation RED test: NOT VERIFIED (the task gate required a four-worker plan before edits).
- All 10 Node regression files passed after updating the V2/V3 and icon-rendering contracts for seven apps; V3 unit tests passed 8/8 and V3 interaction tests passed 6/6.
- Structural scan: 7 apps / 104 categories / 1,343 described records; AutoCAD = 4 categories / 59 records (33 physical shortcuts + 26 aliases); all described records have Thai text and valid shortcut tokens.
- AutoCAD currently reuses `assets/images/blenderkeys-mark.svg` as a generic KeyHub icon. A dedicated `icon-autocad.svg` write attempt produced an invalid 6-byte artifact and is NOT referenced by the registry.
- `git diff --check` passed; Git emitted only LF/CRLF normalization warnings. Final `git status --short` was reviewed; existing unrelated dirty and untracked files were preserved.
- Browser visual/interaction QA: NOT VERIFIED (no browser screenshot or live interaction run in this task).
- No commit, push, publication or deployment authorized.

## AutoCAD logo visibility correction — verified
- Root cause: V3 overrode the registry icon with a padded external PNG and displayed it inside 30×30 px rail / 48×48 px card boxes. Increasing only the CSS box did not remove the image's internal whitespace.
- Replaced the external override with the local vector asset `assets/images/autocad-product-mark.svg`, using a tight 430×389 viewBox and a readable CAD label. AutoCAD registry now points to this local asset.
- V3 resolves the registry path relative to `v3/app.js`; dedicated desktop image dimensions are 46×46 px in the rail and 68×68 px on the landing card. Mobile rail prioritizes the AutoCAD mark so it remains visible at 390 px.
- Removed obsolete CDN-specific CSS selectors and added AutoCAD class-specific sizing. Other app icon sources and category overlays remain unchanged.
- Verification: full Node suite 28/28 passed; `node --check v3/app.js` passed; app registry JSON and SVG XML parsed; `git diff --check` exited 0 (only existing LF/CRLF normalization warnings).
- Microsoft Edge headless visual checks: desktop 1440 px landing/card and workspace/rail, plus mobile 390×844 workspace. The AutoCAD mark is visibly loaded and readable in all inspected views. Screenshots were captured and inspected; browser console diagnostics were not collected.
- The old unreferenced `assets/images/icon-autocad.svg` 6-byte artifact remains untouched; it is not used by the registry.
- No commit, push, publication or deployment.