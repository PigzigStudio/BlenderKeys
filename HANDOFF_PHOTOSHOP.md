# Photoshop Windows Shortcut Dataset Handoff

## Scope
- Dataset: `assets/json/photoshop.json`
- Platform: Windows only; keep the app registry and dataset independent.
- Current dataset: 12 categories / 172 records after the brush-navigation split.
- Dataset does not declare an explicit Photoshop version. Do not infer one; verify version-specific behavior in the installed app when needed.

## Applied corrections
- Actions Panel: corrected from `Alt + F9` to `F9`.
- Brush navigation: split into Previous Brush (`,`) and Next Brush (`.`) as separate records.
- Brush panel: Adobe's reference calls this the Brush panel. The existing `F5` mapping is consistent; the label may be aligned in a later documentation-only pass.

## Authoritative reference
- Adobe Photoshop Keyboard Shortcuts (official PDF): https://helpx.adobe.com/content/dam/help/en/photoshop/using/default-keyboard-shortcuts/photoshop-keyboard-shortcuts.pdf
- The PDF lists Show/Hide Actions panel as F9 and Previous Brush / Next Brush as comma / period.
- The reference is an official Adobe default-shortcut document, but the dataset has no version metadata. Version-specific customizations remain NOT VERIFIED.

## Known review items
- Repeated shortcut groups in non-Popular categories may be context-dependent. Do not delete them automatically.
- Add context notes only where the applicable panel, tool, mode, or selection state is supported by evidence.
- Recheck all 12 repeated-key groups before making broad normalization changes.

## Verification
- Focused four-app shortcut-library regression passed, including Photoshop's 172 records and corrected mappings.
- All 8 test files under `tests/` passed after updating the V2 and V3 inventory expectations; V3 unit tests passed 8/8 and V3 interaction tests passed 6/6.
- Four-dataset structural scan: 81 categories / 1,033 records; 0 missing required fields, 0 malformed key tokens, and 0 replacement characters.
- `git diff --check` exited 0; only existing LF/CRLF normalization warnings were emitted.
- Independent QA passed after a separate four-worker readback of the V2/V3 count contracts, progress history, and this handoff.
- No UI, renderer, deployment, commit, or push changes are included in this handoff.
