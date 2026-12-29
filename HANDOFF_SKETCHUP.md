# SketchUp 2026 — Windows shortcut library

## Integration
- App id: `sketchup`
- Baseline: SketchUp 2026 for Windows
- Dataset: `assets/json/sketchup.json`
- Registry: `assets/json/apps.json`
- Category overlay: `3D MODELING`
- Brand mark: `https://cdn.simpleicons.org/sketchup/0D6AA8`
- The icon is the blue SketchUp cube mark; it is not a generic KeyHub monogram.

## Coverage
- 11 categories / 49 records for SketchUp 2026 on Windows.
- 22 records are the published default tool shortcuts; 3 additional Windows command shortcuts are documented separately; 24 contextual modifier/tool-control records are kept separate from standalone command shortcuts.
- Every record has a Thai description and structured key tokens.
- Categories: Selection; Drawing & Shapes; Editing & Modification; Measurement & Materials; Camera & Navigation; Components & Display; Search & Commands; File & Editing Commands (Windows); Selection Modifiers (Contextual); Inference & Axis Locking (Contextual); Tool Modifiers (Contextual).
- Representative defaults: Select = Spacebar; Line = L; Rectangle = R; Circle = C; Move = M; Push/Pull = P; Rotate = Q; Scale = S; Tape Measure = T; Paint Bucket = B; Orbit = O; Pan = H; Zoom = Z; Zoom Extents = Shift+Z; Search = Shift+S; Select All = Ctrl+A; Deselect All = Ctrl+T; Undo = Alt+Backspace (Ctrl+Z also works).
- Tool-specific contextual records now cover Paint Bucket sampling; Eraser hide/smooth/undo-smoothing; Rotate copy and plane controls; Flip copy, axes and plane controls; Push/Pull repeated extrusion; Tape Measure mode cycling; and Rectangle square constraint. Mouse double-click is identified as a mouse action, not a keyboard shortcut.
- Orbit, Pan and Zoom mouse alternatives remain notes, not additional key records. Context modifiers require the named tool or selection state and are not global shortcuts.
- Flip tool mappings are sourced from the current SketchUp Help Center article last updated Nov 2, 2026; verify compatibility before backporting this data to older SketchUp versions.
- Sources for contextual mappings: https://help.sketchup.com/en/sketchup/selecting-geometry ; https://help.sketchup.com/en/sketchup/erasing-and-undoing ; https://help.sketchup.com/en/sketchup/softening-smoothing-and-hiding-geometry ; https://help.sketchup.com/en/sketchup/flipping-mirroring-rotating-and-arrays ; https://help.sketchup.com/en/sketchup/pushing-and-pulling-shapes-into-3d ; https://help.sketchup.com/en/sketchup/measuring-distance ; https://help.sketchup.com/en/sketchup/drawing-basic-shapes.

## Sources
- SketchUp Help Center — Default Keyboard Shortcuts: https://help.sketchup.com/en/default-keyboard-shortcuts
- SketchUp Help Center — Creating and Editing Shortcuts: https://help.sketchup.com/en/creating-and-editing-shortcuts
- SketchUp / Trimble article describing the current blue cube brand mark: https://sketchup.trimble.com/en/blog/article/sketchup-2021-building-a-foundation-for-success

## Integration notes
- SketchUp remains an independent dataset and is not mixed into Blender, AutoCAD or other application libraries.
- The V3 app rail and landing cards render registered icon sources, including local assets and absolute remote SVG URLs. AutoCAD retains its larger mark dimensions.
- Current combined inventory: 8 apps / 116 categories / 1,420 shortcut records. Per-app totals: Blender 443, CorelDRAW 157, Illustrator 261, Photoshop 172, After Effects 60, Premiere Pro 191, AutoCAD 87, SketchUp 49.
- Final data/regression verification: 34/34 Node tests passed; structural scan confirmed 8 apps / 116 categories / 1,420 described records, 0 missing Thai descriptions and 0 malformed shortcut token arrays; `git diff --check` exited 0 with existing LF/CRLF normalization warnings only.
- Browser click-through and pixel-level QA: NOT VERIFIED; this task changed data, regression tests and documentation only. No commit, push, publish or deployment.
- Verification: all 29 Node tests passed; structural scan confirms 8 apps / 111 categories / 1,365 records and no missing Thai descriptions or malformed key tokens.
- Headless Edge DOM confirms the SketchUp SVG and `3D MODELING` overlay in root navigation, V3 rail and V3 landing card. Icon endpoint returned HTTP 200 (`image/svg+xml`).
- Playwright/Puppeteer click-through and pixel screenshot QA: NOT VERIFIED; automation packages are unavailable.
- No commit, push, publish or deployment.
