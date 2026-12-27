# BlenderKeys — Adobe Illustrator Handoff

## Current state
- Workspace: `D:\Documents\GitHub\BlenderKeys\BlenderKeys`
- Adobe Illustrator is a third independent app in the shared application selector.
- Dataset: `assets/json/illustrator.json` — 14 categories / 228 Windows shortcut entries.
- Artwork: `assets/images/illustrator-hero.png`; visual theme: warm amber/orange over a deep brown hero background.
- App registry: `assets/json/apps.json`; app-specific rendering lives in `assets/scripts/scripts.js` and `assets/css/styles.css`.

## Coverage
- Popular shortcuts and file/document management
- Selection and Artboard tools; drawing, paths, transforms, effects
- View/zoom, selection/object management, shape construction, anchor editing
- Fill/stroke/color, typography, Live Paint, variable-width profiles
- Function keys and panels/workflow

## Data scope and sources
- Target: Adobe Illustrator for Windows. Do not mix macOS shortcuts into this library.
- Primary source: Adobe desktop default keyboard shortcuts, updated Nov 13, 2026: https://helpx.adobe.com/illustrator/desktop/get-started/preferences-and-settings/default-keyboard-shortcuts-for-illustrator.html
- Supplementary Adobe reference for typography, panels, and function keys, updated Mar 5, 2026: https://helpx.adobe.com/th_th/illustrator/using/default-keyboard-shortcuts.html
- Custom keyboard sets are excluded. Some repeated keys are context-sensitive; entries carry notes. Legacy function-key assignments are marked as potentially version/workspace-sensitive.

## Verification status
- JSON parsing: passed for apps, Blender, CorelDRAW, and Illustrator datasets.
- Illustrator dataset: 14 categories / 228 entries / 0 missing Thai descriptions or shortcut arrays.
- JavaScript syntax: `node --check assets/scripts/scripts.js` passed.
- `git diff --check`: passed; only normal line-ending warnings remain.
- Browser visual QA and app-switch interaction QA: not freshly verified in this phase. Existing `_qa-illustrator.png` and `_qa-illustrator-small.jpg` are present; a fresh headless Edge screenshot attempt did not produce an output file.
- No commit or GitHub Pages push.

## Next actions
1. Run desktop/mobile browser QA for Blender, CorelDRAW, and Illustrator switching, including search, category navigation, and counts.
2. Review version-specific shortcut differences against the installed Illustrator build before release.
3. Regenerate the Illustrator screenshot after the browser QA environment is available.

## 2026-12-27 update — Popular shortcut coverage

- Expanded the existing Popular Shortcuts category from 13 to 44 entries (+31).
- Added commonly used document, tool selection, drawing, view, selection, grouping, lock/hide, panel, guide, and artboard commands.
- All additions use the Windows column from Adobe official default keyboard-shortcut reference; macOS mappings remain excluded.
- Current dataset: 14 categories / 259 shortcuts. Existing context notes for reused shortcuts and legacy function-key caveats remain in place.
- Validation: JSON parse and entry completeness passed. Headless Edge verified the hub cards/counts; Illustrator library click-through and popular-category rendering remain NOT VERIFIED. No commit/push.
