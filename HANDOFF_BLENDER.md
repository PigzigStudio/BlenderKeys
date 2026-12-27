# BlenderKeys — Blender 5.3 Coverage Handoff

## Scope and baseline
- Workspace: `D:\Documents\GitHub\BlenderKeys\BlenderKeys`
- Target: Blender 5.3 default keymap, Windows keyboard conventions.
- Dataset remains independent at `assets/json/shortcuts.json`.
- Baseline before this pass: 41 categories / 434 shortcut records.
- Current dataset after this pass: 41 categories / 443 shortcut records.
- CorelDRAW and Illustrator datasets were not edited in this pass.

## Blender changes
- Added six distinct verified workflow shortcuts: Repeat Last (Shift+R), Select Next Active (Shift+Ctrl+NumpadPlus), Select Previous Active (Shift+Ctrl+NumpadMinus), Pan View by Numpad (Ctrl+Numpad2/4/6/8), Zoom by Numpad (NumpadPlus/NumpadMinus), and Remove from Local View (Alt+NumpadSlash / Alt+Slash).
- Added Popular Shortcuts cross-listings for Repeat Last, Pan View by Numpad, and Zoom View by Numpad; these are intentional cross-listings, not duplicate errors.
- Corrected 3D view navigation labels/mappings: Top/Front/Right/Ortho now specify Numpad7/1/3/5; Bottom is Ctrl+Numpad7; opposite-side view is Numpad9; Back/Left use Ctrl+Numpad1/3.
- Added Numpad pan/zoom variants and clarified Local View alternatives.
- Corrected Delete entries to show X or Delete, with context notes about mode and selection-dependent options.
- Corrected UI labels: Ctrl+Alt+Q is Toggle Quad View; N is an editor Sidebar toggle, not a Properties menu; AccentGrave opens the 3D View Navigation Pie, not a header View menu.

## Three-app data checks
- Blender: 41 categories / 443 records.
- CorelDRAW 2020 Windows: 14 categories / 157 records; verified Polygon (Y), Spiral (A), LiveSketch (S), Smart Drawing (Shift+S), and Pan (H) against CorelDRAW Graphics Suite 2020 Quick Reference Card.
- Adobe Illustrator Windows: 14 categories / 261 records; verified Make a Clipping Mask (Ctrl+7) and Release a Clipping Mask (Alt+Ctrl+7) against Adobe's official Windows shortcut reference.
- All records in all three datasets have a non-empty English description, Thai description, and non-empty shortcut array. An encoding-integrity scan found zero question marks/replacement characters in Thai descriptions or context notes across all 861 records. Each app retains its own dataset path.

## Verification evidence
- `node tests/shortcut-library.test.cjs` — passed; validates required fields, independent app datasets, counts, the new Blender mappings, and the previously added CorelDRAW/Illustrator mappings.
- `node tests/cache-refresh.test.cjs` — passed.
- `node --check assets/scripts/scripts.js`, `node --check assets/scripts/cache-refresh.js`, and `node --check sw.js` — passed.
- `git diff --check` — exit 0; only existing LF/CRLF warnings.
- Local browser QA via agent-browser: hub shows 443 Blender / 157 CorelDRAW / 261 Illustrator, combined total 861; app switching works; search for Blender "repeat last" returns the Popular and General cross-listings; "select next active" returns one result; Illustrator "mask" returns two results; CorelDRAW "smart drawing" and Thai "รูปหลายเหลี่ยม" each return one result. No browser errors or console output were reported.
- Search corpus was verified to include English command names, Thai descriptions, and key tokens.

## Remaining NOT VERIFIED
- Blender runtime behavior in an installed Blender 5.3 application was not tested.
- Full manual-by-manual revalidation of every legacy Blender, CorelDRAW, and Illustrator mapping was not completed; this pass validates structure and targeted source-backed entries, not every historic shortcut claim.
- Existing Blender entry "Center Selected" using "Numpad ," remains NOT VERIFIED and should be checked against the installed Blender 5.3 keymap before release.
- Optional add-on categories (Bool-Tool and Node Wrangler) remain add-on/version dependent and were not fully audited in this pass.

## Sources
- Blender default keymap: https://docs.blender.org/manual/en/5.3/interface/keymap/blender_default.html
- Blender view navigation: https://docs.blender.org/manual/en/5.3/editors/3dview/navigate/navigation.html
- Blender view axes: https://docs.blender.org/manual/en/5.3/editors/3dview/navigate/viewpoint.html
- Blender Local View: https://docs.blender.org/manual/en/5.3/editors/3dview/navigate/local_view.html
- Blender Quad View: https://docs.blender.org/manual/en/5.3/editors/3dview/navigate/views.html
- Blender Repeat Last: https://docs.blender.org/manual/en/5.3/interface/undo_redo.html
- Blender mesh selection: https://docs.blender.org/manual/en/5.3/modeling/meshes/selecting/more_less.html
- Blender delete/dissolve: https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/mesh/delete.html
- CorelDRAW 2020 Windows Quick Reference Card: https://product.corel.com/help/CorelDRAW/540111137/Main/EN/Quick-Reference-Card/CorelDRAW-Graphics-Suite-2020-shortcuts.pdf
- Adobe Illustrator default shortcuts: https://helpx.adobe.com/th_th/illustrator/using/default-keyboard-shortcuts.html

## Release status
- No UI/renderer changes in this pass.
- No commit, push, or publish. Preserve the existing modified/untracked worktree; do not stage unrelated files.
