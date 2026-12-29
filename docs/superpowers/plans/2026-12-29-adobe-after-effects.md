# Adobe After Effects — Implementation Plan

## Goal
Add Adobe After Effects as a fifth independent Windows shortcut library without changing the four existing datasets.

## Work packages
1. Dataset: create `assets/json/aftereffects.json` using the existing token schema and Thai descriptions.
2. Registry: register the app and its Adobe reference URL in `assets/json/apps.json`.
3. UI compatibility: rely on the shared registry-driven loader, renderer, search, category navigation, and statistics. Supply app color/surface metadata for the purple identity.
4. Regression: include After Effects in structural validation and assert category/record totals plus representative official mappings.
5. Documentation: record scope, source, coverage, and verification status in the spec, handoff, audit, and progress log.

## Verification sequence
- Parse app registry and all five shortcut datasets.
- Run `tests/shortcut-library.test.cjs` and the complete repository test suite.
- Run JavaScript syntax checks for the shared scripts.
- Run `git diff --check`.
- If browser tooling is available, verify landing card, app switcher, category filter, search, and theme in the browser; otherwise mark browser QA NOT VERIFIED.

## Constraints
- Windows default shortcuts only.
- Keep keypad-specific behavior explicit when included.
- Preserve all pre-existing unrelated changes.
- No commit or push without a separate request.
