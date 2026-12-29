# SketchUp 2026 Windows — QA evidence

## Automated tests
- Command: `node --test tests/*.test.cjs tests/*.test.mjs`
- Result: 29 passed / 0 failed.
- Syntax: `node --check v3/app.js`, `node --check lab/app.js`, `node --check assets/scripts/scripts.js` — passed.
- Diff hygiene: `git diff --check` — exit 0; only existing LF/CRLF normalization warnings.

## Dataset audit
- 8 applications / 111 categories / 1,365 shortcut records.
- SketchUp: 7 categories / 22 Windows default shortcuts.
- Missing Thai descriptions: 0; malformed shortcut token arrays: 0.

## Brand and UI evidence
- SketchUp icon URL returned HTTP 200 with `image/svg+xml`.
- Headless Edge DOM shows the SketchUp image source and 3D MODELING label in root navigation, V3 app rail and V3 landing card.
- AutoCAD remains 46px in the V3 rail and 68px on the V3 card; generic icons use 28px / 40px.

## Limitations
- Playwright, `@playwright/test` and Puppeteer were unavailable.
- Click-through interaction QA and pixel-level screenshot QA: NOT VERIFIED.
- No commit, push, publish or deployment.
