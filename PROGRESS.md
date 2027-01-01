# BlenderKeys Progress

## 2026-12-26 — Shortcut library expansion

- Workspace: `D:\Documents\GitHub\BlenderKeys\BlenderKeys`
- Expanded the shortcut library from 34 categories / 337 entries to 39 categories / 384 entries.
- Added File Browser, Shader Editor, Geometry Nodes, Spreadsheet, and Asset Browser.
- Added Thai descriptions for every new shortcut entry.
- Added Thai category subtitles and icon mappings for all five categories.
- File Browser shortcuts and editor-specific controls were checked against the Blender 5.3 Manual.
- Node Editor navigation entries are scoped to Shader Editor and Geometry Nodes; they are not presented as universal shortcuts.
- Validation: JSON parse passed; 0 missing Thai descriptions; `node --check assets/scripts/scripts.js` passed; `git diff --check` passed.
- Browser visual review was not performed in this pass.
- GitHub push was not performed.

## Sources

- https://docs.blender.org/manual/en/5.3/editors/file_browser.html
- https://docs.blender.org/manual/en/5.3/editors/asset_browser.html
- https://docs.blender.org/manual/en/5.3/editors/spreadsheet.html
- https://docs.blender.org/manual/en/5.3/interface/controls/nodes/node_editors.html
- https://docs.blender.org/manual/en/5.3/interface/keymap/blender_default.html

## 2026-12-26 — Landing page visual refresh

- Replaced the abstract CSS-only intro with a dark, photo-led hero section.
- Added a locally stored Unsplash 3D artwork by Milad Fakurian, with source credit in the footer.
- Added clear Thai calls to action for shortcut search and browsing the full library.
- Added live category and shortcut totals sourced from the loaded JSON library.
- Added decorative G / R / S keycaps, restrained grid overlay, and SVG action icons.
- Kept the existing orange, charcoal, and neutral palette consistent with the rest of the interface.
- Added tablet and mobile hero layouts; generated 1440px and 390px viewport screenshots and reviewed the mobile result.
- Updated the topbar label to avoid hardcoding a stale Blender version number.
- Validation: JavaScript syntax passed; `git diff --check` passed; hero image downloaded and verified at 154,919 bytes.
- Temporary screenshots are removed after review. Local preview server is stopped. GitHub push was not performed.

## Visual asset source

- Milad Fakurian, Unsplash — https://unsplash.com/fr/photos/une-photo-dun-objet-noir-et-orange-Y7jY9iblRKM

## 2026-12-26 — Website icon refresh

- Replaced `assets/images/blenderkeys-mark.svg` with a custom BlenderKeys app mark: graphite keycap, orange 3D cube, and warm rim lighting in the existing charcoal/orange palette.
- Updated the primary and shortcut favicon references to the new SVG; removed the old ICO fallback from the HTML head.
- Updated browser theme color metadata to match the new icon.
- Validation: SVG XML parse passed; HTML icon references checked; `git diff --check` passed.
- GitHub push was not performed.


## 2026-12-26 — Favicon and app icon installation

- Generated raster icons from the existing custom `blenderkeys-mark.svg` without changing its artwork.
- Added PNG exports at 16, 32, 48, 180 (Apple Touch), 192, and 512 px.
- Built `assets/images/favicon.ico` with 16, 32, and 48 px PNG-backed entries.
- Added `assets/site.webmanifest` with 192 px and 512 px app icons and the existing charcoal theme colors.
- Updated `index.html` to reference SVG, PNG, ICO, Apple Touch Icon, and the web manifest.
- Verified all six PNG dimensions and confirmed visible orange-cube artwork in the raster outputs.
- Verified manifest and HTML references resolve to existing assets; validated ICO header and its 16/32/48 px entries.
- `node --check assets/scripts/scripts.js` and `git diff --check` passed.
- Browser-tab, bookmark, and mobile-home-screen appearance still require a live browser/device check; GitHub push not performed.


## 2026-12-26 — Sidebar brand icon correction

- Replaced the old inline monogram in the top-left sidebar brand with the custom `assets/images/blenderkeys-mark.svg` app icon.
- Removed the old orange tile styling so the graphite keycap artwork displays as designed; retained 44 px desktop and 36 px mobile sizing.
- Browser refresh may be required to see the updated local page; the published GitHub Pages site is unchanged until pushed.


## 2026-12-26 — CorelDRAW second-app planning

- Inspected the current BlenderKeys data-driven renderer, shortcut JSON, navigation generation, category metadata, and workspace structure.
- Decision: CorelDRAW will be a separate application library selected through an app switcher, not a category mixed into Blender.
- Proposed separate app registry and per-app JSON datasets with a shared renderer and app-specific category labels/icons.
- Recorded staged plan, acceptance criteria, research caveats, official Corel references, and next-step handoff in `HANDOFF_CORELDRAW.md`.
- No source code or shortcut data changed in this planning phase.
- Pending before implementation: confirm target CorelDRAW version and whether the library should represent factory defaults only or also include custom/workspace-dependent shortcuts.

## 2026-12-26 — CorelDRAW 2020 sample dataset
- Set the working baseline to CorelDRAW Graphics Suite 2020 for Windows and factory/default shortcuts only; custom accelerator tables remain out of scope.
- Added isolated sample dataset `assets/json/coreldraw.json` with 4 categories / 28 shortcuts: File & Document, Edit, Object & Arrange, Drawing Tools.
- All 28 entries include Thai explanations. Candidate Pick Tool/Space assignment was excluded because it was not verified in the official 2020 quick-reference card.
- Sources: CorelDRAW 2020 Windows Quick Reference Card and CorelDRAW 2020 User Guide (links recorded in `HANDOFF_CORELDRAW.md`).
- Validation: both JSON files parse; CorelDRAW sample 4/28/0 missing Thai; Blender remains 39/384/0 missing Thai; `node --check assets/scripts/scripts.js` passed; `git diff --check` passed with line-ending warnings only.
- No HTML/CSS/renderer changes; existing Blender JSON and other pre-existing worktree edits were not modified by this step. No commit/push.
- Next: implement Stage 1 multi-app registry/switcher with a minimal refactor, then verify Blender before expanding CorelDRAW data.

## 2026-12-26 — Multi-app foundation (Stage 1)
- Added `assets/json/apps.json` registry for Blender and CorelDRAW 2020 with separate JSON data sources and documentation links.
- Added topbar app selector and dynamic app-aware data loading, title, documentation link, hero copy/keycaps, totals, search placeholder, category labels/icons, and shortcut cards.
- Blender continues to use the original `assets/json/shortcuts.json` without migration; CorelDRAW uses `assets/json/coreldraw.json`.
- Blender mouse-action legend is hidden in the CorelDRAW view; topbar and selector have responsive styling.
- Validation: JavaScript syntax passed; registry and both datasets parse; Blender 39/384/0 incomplete; CorelDRAW 4/28/0 incomplete; `git diff --check` passed with line-ending warnings only.
- Headless Edge smoke test confirmed the local page rendered the default Blender library with 39 category cards. Full visual review and CorelDRAW switch interaction remain unverified.
- No commit/push. Next: verify both app states visually, then expand CorelDRAW categories in source-checked batches.

## 2026-12-26 — CorelDRAW visual identity pass
- Added an isolated CorelDRAW green theme using body[data-app="coreldraw"] tokens; Blender retains its orange palette.
- Green styling covers accent tokens, category card headers, hero overlay/CTA, and app selector.
- Updated the shared app loader to set the active app identity on the document body, so theme changes follow the selected library.
- Improved the native app selector size/contrast for easier switching; app selector continues to expose both Blender and CorelDRAW.
- Validation: JavaScript syntax passed; CSS theme selectors and green tokens confirmed present; git diff --check passed with line-ending warnings.
- CorelDRAW data expansion is not yet complete: dataset remains 4 categories / 28 entries. The official 2020 quick-reference card has been reviewed for the next verified expansion batch. No browser interaction/visual QA completed; no commit/push.

## 2026-12-26 — CorelDRAW landing page full green pass
- Extended the CorelDRAW-only theme across the full landing hero: deep green gradient background, tinted hero artwork, green grid, eyebrow/heading accent, body copy, primary and secondary CTAs, stats/status dots, floating keycaps, and app selector.
- Corrected the overlay target to the actual .hero-photo-shade element so the green contrast treatment applies to the visible hero image layer.
- All new rules are scoped to body[data-app="coreldraw"]; Blender landing colors remain unchanged.
- Validation: JavaScript syntax check passed; CSS selectors reviewed; git diff --check passed with existing line-ending warnings. No browser screenshot/visual QA performed in this pass.
- No commit/push.
## 2026-12-26 — CorelDRAW artwork and shortcut expansion
- Replaced the CorelDRAW landing hero's reused Blender artwork treatment with a separate locally stored CorelDRAW vector-art image from the official CorelDRAW site (`assets/images/coreldraw-hero.jpg`, 113,381 bytes).
- CorelDRAW now switches to its own image when selected; Blender continues to use `hero-abstract-orange.jpg`.
- Removed the hue-rotate/saturation tint filter from the CorelDRAW hero image. Green identity remains in the surrounding background, overlay, controls, and accents rather than recoloring the artwork.
- Expanded CorelDRAW 2020 data from 4 categories / 28 shortcuts to 10 categories / 73 shortcuts.
- Added View & Zoom, Effects & Adjustments, Text & Typography, Tools & Workspace, Object Alignment, and Nudge & Navigation.
- Added Thai category subtitles and descriptions for every new shortcut.
- Shortcut assignments were transcribed from the official CorelDRAW Graphics Suite 2020 Windows Quick Reference Card. Alignment commands require selected objects; arrow-key nudge entries are identified as directional controls.
- Validation: CorelDRAW JSON parses; 10 categories / 73 entries / 0 missing Thai descriptions. `node --check assets/scripts/scripts.js` passed. Hero image download verified at 113,381 bytes. `git diff --check` passed with line-ending warnings only.
- Browser visual QA and app-switch interaction QA were not performed in this pass. No commit/push.
## 2026-12-26 — CorelDRAW shortcut expansion and hero blend refinement
- Expanded the CorelDRAW 2020 dataset from 73 to 111 entries across 13 categories.
- Added verified menu shortcuts for object order/arrangement, dynamic guides and snapping, zoom/view controls, text formatting codes, fill/outline, object manager/selection, and page navigation.
- Added three additional categories: Fill & Outline, Object Manager & Selection, and Pages & Navigation. Added Thai category labels and Thai explanations for all entries.
- Added context notes where the published shortcut tables show overlapping combinations: Ctrl+F (Find Objects / Repeat Last Effect), Ctrl+F7 (Envelope / Object Manager), and Ctrl+T (Tone Curve / Text Properties). These are not silently treated as unique global bindings.
- Refined the CorelDRAW hero image transition with a transparent-to-solid mask at the artwork's left edge, layered green gradients, and responsive tablet/mobile mask adjustments. The artwork remains its original color; Blender styling remains isolated.
- Sources: CorelDRAW Graphics Suite 2020 Windows Quick Reference Card (pages 1–2); CorelDRAW official Formatting Codes and Zoom/Pan/Scroll help; CorelDRAW Community default shortcut list for selected tool/nudge references.
- Validation: JSON parse passed; 13 categories / 111 entries / 0 missing Thai descriptions; JavaScript syntax passed; exact shortcut collisions were enumerated and annotated; `git diff --check` passed with line-ending warnings only.
- Not verified: live browser visual review of the gradient blend or responsive crop. Playwright is not installed in the workspace; no browser screenshot was produced. No commit/push.

## 2026-12-26 — Adobe Illustrator shortcut library
- Added Adobe Illustrator as a third independent app in `assets/json/apps.json`; Blender and CorelDRAW datasets remain separate.
- Added `assets/json/illustrator.json` with 14 categories and 228 Windows shortcut entries, each with Thai explanations. Coverage includes popular commands, documents, tools, drawing/path editing, selection, transforms, view/navigation, fills/strokes, typography, Live Paint, width profiles, function keys, and panels/workflow.
- Added app-specific hero artwork (`assets/images/illustrator-hero.png`) and a warm amber/brown Illustrator visual identity. The theme is scoped to `body[data-app="illustrator"]`; Blender orange and CorelDRAW green rules remain isolated.
- Updated shared app loader for Illustrator hero art/note, heading, Thai intro copy, sample keycaps, search placeholder, category labels/icons, docs link, and mouse legend/hero-credit visibility.
- Shortcut baseline: Adobe Illustrator for Windows. Primary source is Adobe's current desktop shortcut reference (updated Nov 13, 2026); supplementary text/panel/function-key entries were checked against Adobe's localized shortcut reference (updated Mar 5, 2026). User-customized shortcut sets are not included.
- Added contextual notes to reused key combinations; deduplicated repeated commands inside categories. Legacy function-key assignments are explicitly marked as version/workspace-sensitive.
- Validation: all app and shortcut JSON files parse; Illustrator = 14 categories / 228 entries / 0 incomplete records; `node --check assets/scripts/scripts.js` passed; `git diff --check` passed with only line-ending warnings.
- Existing `_qa-illustrator` screenshots are present. A fresh headless Edge screenshot attempt did not produce an output file, so final browser visual QA remains unverified. No commit/push.


## 2026-12-26 — Blender and Illustrator hero gradient seam correction
- Refined the landing hero artwork transition for Blender and Adobe Illustrator; the image now fades in through a multi-stop horizontal mask instead of starting at a visibly hard edge.
- Matched each transition overlay to its own charcoal/orange or warm brown/amber gradient, with a secondary bottom fade to integrate the artwork into the hero surface.
- Added tablet and mobile-specific mask positions and opacity so the transition remains gradual at narrower widths.
- CorelDRAW rules and its existing green blend were left unchanged.
- Validation: pending CSS/browser visual review; no commit/push.


## 2026-12-26 — Blender and Illustrator hero gradient seam correction
- Refined the landing hero artwork transition for Blender and Adobe Illustrator; the image now fades in through a multi-stop horizontal mask instead of starting at a visibly hard edge.
- Matched each transition overlay to its own charcoal/orange or warm brown/amber gradient, with a secondary bottom fade to integrate the artwork into the hero surface.
- Added tablet and mobile-specific mask positions and opacity so the transition remains gradual at narrower widths.
- CorelDRAW rules and its existing green blend were left unchanged.
- Validation: pending CSS/browser visual review; no commit/push.

## 2026-12-26 — GitHub Pages deployment check
- Confirmed `https://pigzigstudio.github.io/BlenderKeys/` responds with HTTP 200; the published site has not been removed.
- The live HTML is still the older Blender-only deployment (`Blender Shortcuts` title; no app selector or Adobe Illustrator content). The current local project contains the newer Blender/CorelDRAW/Illustrator work, but these changes remain uncommitted and unpublished.
- Confirmed local branch `main` tracks `origin/main`; both currently point to `fd1a81e` (`Update scripts.js`). Remote branch still exists.
- Generated a local Blender landing-page screenshot for QA. No commit or push performed.
## 2026-12-26 — Reframe as application-neutral KeyHub
- Changed the product structure from a Blender-first landing page to an application-neutral Shortcut Hub.
- The default entry screen is now a hub with independent library cards for Blender, CorelDRAW, and Adobe Illustrator; no shortcut dataset is loaded as the default app.
- Hub cards load category/shortcut totals from each app's own JSON dataset and use each application's existing hero artwork.
- Added a shared library selector with an "All applications" hub option. Selecting an app opens its existing shared shortcut browser; selecting the hub option or clicking the brand returns to the hub.
- Updated page title, description, breadcrumb, and visible brand copy to KeyHub.
- Preserved all three existing datasets and app-specific themes; no dataset migration or shortcut edits were made.
- Browser QA: Edge headless screenshot at 1440px confirms dark KeyHub landing, three app cards, correct individual counts, and 723 combined shortcuts. Local HTTP response = 200.
- Validation: `node --check assets/scripts/scripts.js` passed; all four JSON files parse; `git diff --check` passed with existing line-ending warnings.
- Not yet verified: click-through interaction for each card and mobile visual review. No commit/push.

- Follow-up responsive review: 390px mobile hub screenshot inspected; changed library cards to a vertical mobile layout and constrained card/content widths to avoid horizontal clipping.
- Remaining QA gap: programmatic/browser click-through for each app card and the library selector has not been automated (Playwright is not installed).

## 2026-12-26 � External browser rendering check
- Reproduced the current local page in a clean external Microsoft Edge headless session at 1440px. The page renders the KeyHub dashboard, all three app cards, and 723 total shortcuts; no hub-load error appears in the rendered DOM.
- Confirmed HTTP 200 for the HTML, stylesheet, app registry, JavaScript, and both CorelDRAW/Illustrator hero images.
- Added cache-busting version query strings to the CSS and JS references in index.html so an external browser does not reuse stale assets.
- Opened the external default browser to http://127.0.0.1:4173/?keyhub=20261226-fix1.
- Validation: node --check passed; git diff --check passed with existing LF/CRLF warnings.
- The exact user-side discrepancy is not yet identified because the external browser screenshot/error was not provided.

## 2026-12-26 � Center KeyHub in external desktop browsers
- Fixed the hub canvas alignment: the hub main panel now uses full available width up to 1440px and centers with automatic horizontal margins, instead of remaining anchored to the left edge on wider desktop viewports.
- Kept responsive side padding and the existing 1180px centered hub content width; mobile padding remains 15px.
- Bumped CSS and JS cache-busting query strings to keyhub-fix2 to prevent external browsers from reusing older layout assets.
- Verified local HTML, CSS, JS, and app registry respond successfully; node syntax check and git diff --check pass.
- Generated a 1920x1080 Edge headless screenshot and reopened the external browser at the cache-busted local URL. No commit/push.


## 2026-12-26 — Make the KeyHub home route obvious
- Added a dedicated, always-visible-in-library topbar link labelled “กลับหน้าแรก” with a left arrow and high-contrast warm accent styling; this is separate from the small brand mark so users can identify the navigation action immediately.
- The link is hidden on the hub dashboard and shown whenever an application shortcut library is opened; clicking it uses the existing KeyHub brand/home route behavior target (#hub).
- Added compact responsive sizing and placement so the control remains visible on tablet and mobile layouts.
- Bumped CSS/JS cache-busting references to `20261226-keyhub-fix3`.
- Validation: `node --check assets/scripts/scripts.js` passed; `git diff --check` passed with existing LF/CRLF warnings; source checks confirmed the link exists, is shown in library view, hidden on hub, and has styling.
- HTTP endpoint recheck was attempted but the PowerShell verification command had a syntax error; live HTTP/browser rendering is not verified in this pass. No commit/push.


## 2026-12-26 — Make the KeyHub home button functional
- Fixed the regression where the visible “กลับหน้าแรก” link only changed the URL fragment while the hub section remained hidden.
- Added a click handler that prevents the inert fragment navigation, switches the app view back to the KeyHub dashboard through `showHub()`, and returns the viewport to the top. The brand link now uses the same top-of-page behavior.
- Validation: `node --check assets/scripts/scripts.js` passed; `git diff --check` passed with only existing LF/CRLF warnings; source inspection confirms the home link now has a click handler that switches views and scrolls to the top. Browser click-through was not run. No commit/push.


## 2026-12-26 — Mandatory repository agent instructions
- Added root `AGENTS.md` as the mandatory entry protocol for AI agents and automated coding assistants.
- Agents must read `AGENTS.md`, `PROGRESS.md`, and relevant handoff documents before project exploration, planning, or edits; inspect current worktree state and preserve existing changes.
- Recorded DWB MCP preference, workspace binding, Skills policy, edit boundaries, prohibited destructive Git commands, publishing authorization, verification standards, and progress-log requirements.
- This file is intended to be the repository-level source of agent instructions. Compliance depends on the coding agent or tool recognizing and following `AGENTS.md`; it cannot technically force every arbitrary tool or model to obey it.
- No application source, shortcut data, or existing project assets changed. No commit/push.

## 2026-12-27 — Shortcut Library integrity audit (read-only)

- Audited the three independent shortcut datasets without changing shortcut data or application code.
- Blender: 39 categories, 16 section headers, 384 shortcut entries.
- CorelDRAW: 13 categories, 111 shortcut entries.
- Adobe Illustrator: 14 categories, 228 shortcut entries.
- Total: 723 shortcut entries across 66 categories; all three JSON datasets parse successfully.
- All shortcut entries have non-empty English and Thai descriptions; no malformed category arrays or empty shortcut token arrays were found.
- Blender has 13 incomplete shortcut displays ending in a separator: 8 Node Wrangler entries, 4 UV Editor entries, and 1 Graph Editor entry. The 8 Node Wrangler shortcuts are documented in the Blender 5.3 manual; the 4 UV shortcuts are documented in the Blender 5.3 UV selection manual. The Graph Editor Ctrl+ entry remains unresolved pending a direct source check.
- Blender has 18 repeated shortcut signatures within categories and 11 repeated descriptions; some are context-dependent, while several appear redundant or need clarification. No duplicate shortcut signatures were found within CorelDRAW categories.
- Illustrator has 8 repeated shortcut signatures within categories; all reviewed duplicate pairs carry context notes. Two plus-key representations are valid key names, not missing separators.
- CorelDRAW retains 3 cross-category shortcut overlaps already annotated in the dataset (Ctrl+F, Ctrl+T, Ctrl+F7).
- Sources checked: Blender 5.3 Default Keymap, Node Wrangler, and UV Selecting manuals (URLs below).
- NOT VERIFIED: live application keymap behavior, custom user keymaps, and full shortcut-by-shortcut source accuracy across all 723 entries.
- No shortcut JSON, renderer, CSS, or HTML files changed. No commit/push.

Sources:
- https://docs.blender.org/manual/en/5.3/interface/keymap/blender_default.html
- https://docs.blender.org/manual/en/5.3/addons/node_wrangler.html
- https://docs.blender.org/manual/en/5.3/editors/uv/selecting.html
## 2026-12-27 — Blender shortcut repairs and high-use library expansion

- Repaired all 13 incomplete Blender shortcut displays: 8 Node Wrangler, 4 UV Editor, and 1 Graph Editor. Replacements were checked against the Blender 5.3 manual; the Graph Editor Ctrl+T binding is confirmed as Use Timecode.
- Added a dedicated Popular Shortcuts category with 39 curated everyday commands so high-use shortcuts are directly discoverable.
- Added a separate Mesh Modeling category with 11 Edit Mode operations, including extrude, loop cut, bevel, inset, merge, fill, and dissolve.
- Expanded the Blender dataset from 39 categories / 384 entries to 41 categories / 425 entries.
- Corrected the reversed Next Workspace / Previous Workspace descriptions and bindings.
- Removed 9 redundant rows from General, Navigation, UV Editor, and Animation General. Kept 3 same-key cases where the operation is context-dependent, and clarified their Object Mode / Edit Mode or selection context.
- Added Thai category labels and icons for the new Popular Shortcuts and Mesh Modeling categories.
- Validation: shortcut JSON parses; 41 categories / 425 entries; 0 missing Thai descriptions or shortcut arrays; 0 dangling key separators; node --check assets/scripts/scripts.js passed; git diff --check passed with existing LF/CRLF warnings only.
- NOT VERIFIED: live Blender keymap behavior, custom user keymaps, and browser visual/click-through QA.
- Files changed in this task: assets/json/shortcuts.json, assets/scripts/scripts.js, and this PROGRESS.md entry. Other pre-existing worktree changes were preserved.
- No commit, push, or publish performed.

Sources:
- https://docs.blender.org/manual/en/5.3/interface/keymap/blender_default.html
- https://docs.blender.org/manual/en/5.3/addons/node_wrangler.html
- https://docs.blender.org/manual/en/5.3/editors/uv/selecting.html
- https://docs.blender.org/manual/en/5.3/editors/graph_editor/introduction.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/mesh/extrude.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/edge/loopcut_slide.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/edge/bevel.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/face/inset_faces.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/mesh/merge.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/vertex/make_face_edge.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/face/fill.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/mesh/delete.html

## 2026-12-27 — High-use shortcut coverage and data integrity repair

- Repaired 56 Blender Thai descriptions that had been stored as literal question marks; restored 6 corrupted section headings.
- Added explicit context notes to the 3 repeated Blender shortcut signatures (6 affected rows) so Object Mode / Edit Mode and selection-type differences are visible.
- Added a dedicated CorelDRAW 2020 Popular Shortcuts category with 41 curated, source-checked entries. CorelDRAW now has 14 categories / 152 shortcuts.
- Expanded Adobe Illustrator Popular Shortcuts from 13 to 44 entries (+31), adding common document, tool, view, selection, grouping, lock/hide, and guide commands. Illustrator now has 14 categories / 259 shortcuts.
- Updated CorelDRAW category Thai subtitle and icon mappings in the shared renderer.
- Validation: all three shortcut JSON files parse; Blender = 41 / 425, CorelDRAW = 14 / 152, Illustrator = 14 / 259; all shortcut entries have Thai descriptions and non-empty shortcut arrays; no literal question marks remain in descriptions; node --check assets/scripts/scripts.js passed; git diff --check passed with existing LF/CRLF warnings only.
- Headless Edge QA: local HTTP returned 200 and the 1440px KeyHub hub screenshot was visually reviewed; all 3 app cards and updated counts (Blender 425, CorelDRAW 152, Illustrator 259; total 836) render correctly. NOT VERIFIED: app-switch click-through, popular-category library rendering, and live application keymap behavior. Screenshot evidence: _qa-keyhub-popular-20261227.png.
- Total library: 836 shortcuts across 69 categories. No commit, push, or publish performed.

Sources:
- CorelDRAW 2020 Windows Quick Reference Card: https://product.corel.com/help/CorelDRAW/540111137/Main/EN/Quick-Reference-Card/CorelDRAW-Graphics-Suite-2020-shortcuts.pdf
- Adobe Illustrator default keyboard shortcuts (last updated Nov 13, 2026): https://helpx.adobe.com/illustrator/desktop/get-started/preferences-and-settings/default-keyboard-shortcuts-for-illustrator.html
- Blender 5.3 Default Keymap: https://docs.blender.org/manual/en/5.3/interface/keymap/blender_default.html


## 2026-12-27 — KeyHub QA continuation
- Reconnected to the existing BlenderKeys workspace and resumed Task `077e65d1-ebdc-4851-9eb4-d602e473eb51`; task preflight passed. No installed Skill was relevant to this QA pass, so none was activated or installed.
- Re-inspected the current worktree before testing. Existing modified files and untracked assets were preserved; no cleanup or reset operations were run.
- Recounted the three independent datasets from their actual category-object schema: Blender 41 categories / 425 shortcuts; CorelDRAW 14 / 152; Adobe Illustrator 14 / 259. Total remains 836 shortcuts across 69 categories.
- Data integrity checks: all three JSON files parse; all shortcut entries have Thai descriptions and non-empty shortcut arrays. Blender has 0 dangling key separators. Illustrator's two trailing plus-key forms are valid assignments (Add Anchor Point = `+`; Zoom In = `Ctrl++`), not incomplete records.
- Validation: `node --check assets/scripts/scripts.js` passed; `git diff --check` passed (only existing LF/CRLF warnings); local HTTP server returned 200 for index.html, CSS, JS, app registry, and all three datasets.
- Reviewed source wiring for hub cards, app selector, search, category navigation, and return-home action. These paths are present in the current JavaScript/HTML, but click-through behavior was not independently exercised.
- Browser visual QA: NOT VERIFIED. Edge headless produced a screenshot file in an initial attempt, but the subsequent DOM capture failed with a Chromium multiple-target error; no visual conclusion is recorded. Temporary QA artifacts and profile folders created in this pass were removed.
- No application source or shortcut dataset changed in this pass. Only this progress entry was appended. No commit, push, or publish performed.
- Remaining: run reliable browser click-through/visual QA for all three app cards, search, category navigation, Popular Shortcuts, and the home link; live application keymap behavior remains outside this browser pass.


## 2026-12-27 — Blender Popular Shortcuts expansion and KeyHub QA

- Expanded Blender Popular Shortcuts from 39 to 48 entries (+9): Extrude Region, Inset Faces, Loop Cut and Slide, Bevel Edges, Join Objects, Apply Transforms, Clear Location, Clear Rotation, and Clear Scale.
- Added Thai descriptions with Object Mode / Edit Mode and 3D Viewport context so these commands are not presented as universal shortcuts.
- Sources: Blender 5.3 Manual — Extrude Region, Inset Faces, Loop Cut and Slide, Bevel, Join, Apply, and Clear.
- Validation: all three datasets parse; Blender 41 categories / 434 shortcuts, CorelDRAW 14 / 152, Illustrator 14 / 259; 0 incomplete shortcut entries; 69 categories / 845 shortcuts total. `node --check assets/scripts/scripts.js` passed; `git diff --check` passed (existing LF/CRLF warnings only).
- Browser QA via agent-browser: opened the hub; verified CorelDRAW and Illustrator switching and counts; verified Blender Popular Shortcuts shows 48 entries, search for Extrude Region returns results, clearing search restores 434 shortcuts, and category navigation works. Home navigation verified. At 390px, hub and Blender library had no horizontal overflow.
- Accessibility audit on the hub: 0 violations; 1 color-contrast check was incomplete because gradient backgrounds prevented automated background-color determination.
- NOT VERIFIED: live shortcut behavior inside Blender/CorelDRAW/Illustrator applications. No commit, push, or publish performed.

Sources:
- https://docs.blender.org/manual/en/5.3/modeling/meshes/tools/extrude_region.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/face/inset_faces.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/edge/loopcut_slide.html
- https://docs.blender.org/manual/en/5.3/modeling/meshes/editing/edge/bevel.html
- https://docs.blender.org/manual/en/5.3/scene_layout/object/editing/join.html
- https://docs.blender.org/manual/en/5.3/scene_layout/object/editing/apply.html
- https://docs.blender.org/manual/en/5.3/scene_layout/object/editing/clear.html


## 2026-12-27 — Shortcut coverage audit and roadmap
- Bound the existing BlenderKeys workspace and started PigZig task `38f71ede-e2cd-42de-b3fd-e3d24daac5d9`.
- Read required project documents: `AGENTS.md`, `PROGRESS.md`, and `SKILLS.md`; reviewed Illustrator and CorelDRAW handoffs.
- Applied Skills: brainstorming, writing-plans, verification-before-completion. Searched local Skill libraries and GitHub; no additional Skill install was needed for this audit.
- Read-only dataset audit: Blender 41/434; CorelDRAW 14/152; Illustrator 14/259; total 69 categories / 845 entries.
- All 845 inspected entries contain English description, Thai description, and shortcut array. Current worktree status was clean at audit time.
- Confirmed Illustrator gap: Make Clipping Mask Ctrl+7 and Release Clipping Mask Alt+Ctrl+7; verified against Adobe's official shortcut reference and clipping-mask workflow guide.
- Recorded caution: PowerClip and Pathfinder/Weld/Trim/Intersect actions must not be added as shortcut entries without a documented default key mapping.
- Created `SHORTCUT_COVERAGE_AUDIT.md` and `DEVELOPMENT_PLAN.md`. No dataset, UI, renderer, or application code was changed.
- Validation: Node.js parsed and enumerated all three JSON datasets; no missing required description/shortcut fields found. `git diff --check` exited 0 with line-ending warnings only. Browser QA not run. No commit/push.
- Next: user reviews the plan; implementation starts with the two verified Illustrator clipping-mask entries after plan/execution approval.


## 2026-12-27 — Worktree status correction
- Correction: the earlier audit entry incorrectly stated that the worktree was clean. The verified `git status --short` output shows multiple modified and untracked files. This audit created/updated only `SHORTCUT_COVERAGE_AUDIT.md`, `DEVELOPMENT_PLAN.md`, and `PROGRESS.md`; all other listed files were preserved without edits.
- Verified `git diff --check` completed with exit code 0. It reported only LF/CRLF line-ending warnings in existing modified files; no whitespace errors.


## 2026-12-27 — Illustrator clipping-mask shortcuts (Phase 1)

- Added exactly two Windows entries to `assets/json/illustrator.json` under `Selection & Object Management`: Make a Clipping Mask (`Ctrl+7`) and Release a Clipping Mask (`Alt+Ctrl+7`).
- Added Thai descriptions and context notes: create the mask with a vector clipping path above the artwork and select both; select the clipping group before releasing.
- Source: Adobe official default keyboard shortcuts — https://helpx.adobe.com/th_th/illustrator/using/default-keyboard-shortcuts.html (Work with objects; Windows column).
- TDD evidence: pre-change assertion failed as expected because Make a Clipping Mask was absent (0 matches).
- Verification: JSON parse passed; targeted assertions passed for unique entries, Thai descriptions, exact key sequences, and context notes; Illustrator remains 14 categories and now has 261 entries; `git diff --check` passed with existing LF/CRLF warnings.
- No UI, renderer, app registry, or other shortcut dataset changes. No commit/push. Browser QA not required for this data-only change.


## 2026-12-27 — Phase 2 CorelDRAW 2020 shortcut coverage
- Audited the CorelDRAW 2020 Windows factory-default dataset against CorelDRAW Graphics Suite 2020 Quick Reference Card and the official 2020 User Guide.
- Added five missing Toolbox entries to `assets/json/coreldraw.json` → Drawing Tools: Polygon Tool (Y), Spiral Tool (A), LiveSketch Tool (S), Smart Drawing Tool (Shift+S), and Pan Tool (H). Each entry includes a Thai description and a version/source context note.
- Confirmed the requested core workflows are already represented where the official card documents shortcuts: Convert to Curves (Ctrl+Q); Align Left/Right/Top/Bottom/Center Horizontal/Center Vertical (L/R/T/B/C/E), Center to Page (P); Shape Tool (F10); Fill/Outline (F11/F12/Shift+F11/Shift+F12); Text (F8) and text commands.
- PowerClip, Weld, Trim, and Intersect remain excluded as shortcut entries: the official 2020 reference card does not assign default keyboard shortcuts to these operations; the User Guide documents them as menu/property-bar workflows. No mappings were invented.
- Current CorelDRAW dataset: 14 categories / 157 entries (previously 14 / 152). Popular Shortcuts was not changed; app datasets remain separate.
- TDD evidence: pre-edit assertion reported RED because all five Toolbox entries were absent. Post-edit assertions verified all five exact mappings, Thai descriptions, completeness of all entries, unchanged category count, and unique command names in Drawing Tools.
- Verification: JSON parse and data assertions passed; `node --check assets/scripts/scripts.js` passed; `git diff --check` completed with existing LF/CRLF warnings only. No UI/renderer files were edited.
- Sources: https://product.corel.com/help/CorelDRAW/540111137/Main/EN/Quick-Reference-Card/CorelDRAW-Graphics-Suite-2020-shortcuts.pdf ; https://product.corel.com/help/CorelDRAW/540111138/Main/Contents/Resources/en.lproj/CorelDRAW-2020.pdf (see Shape objects, Trim, Weld/Intersect, PowerClip, Align/Distribute, and keyboard shortcut customization sections).
- Worktree already contained multiple modified and untracked files before this phase. `assets/json/coreldraw.json` and `PROGRESS.md` are untracked in the current worktree; no unrelated files were changed, and no commit/push was performed.
- Not verified: live CorelDRAW runtime behavior, browser visual/interaction QA, and whether any user-customized accelerator table differs from factory defaults.

## 2026-12-27 — Illustrator mask-search investigation
- Investigated the report that searching `mask` does not find Adobe Illustrator shortcuts.
- Local Illustrator dataset contains both `Make a Clipping Mask` (`Ctrl+7`) and `Release a Clipping Mask` (`Alt+Ctrl+7`) under `Selection & Object Management`; both English descriptions and Thai descriptions include “Mask”.
- Traced the local renderer: `fillTable()` places the English description, Thai description, and key names into `row.dataset.search`; `searchTable()` token-matches that normalized text. The input event is connected to `searchTable()`. Static data-flow check confirms both mask records are present and match the search corpus.
- Confirmed the published GitHub Pages URL responds HTTP 200 but still serves the old `Blender Shortcuts` page; live HTML has no app selector and no KeyHub marker. Therefore the published site does not contain the local Adobe Illustrator library or the mask-search additions.
- Root cause for the published-site experience: deployment is stale, not a missing local mask record. No source/data fix was made. No commit, push, or publish performed because publishing requires explicit authorization.
- Local browser end-to-end interaction for the mask query was not run; the local matching path was inspected and data presence verified. Next step, if authorized: publish the current KeyHub project, then verify live Illustrator search for `mask`.
## 2026-12-27 — Automatic browser cache refresh

- Investigated the stale-site behavior against the live GitHub Pages response. The HTML response advertises `Cache-Control: max-age=600` and an old `Last-Modified` timestamp; this explains why a normal visit can reuse cached HTML while `Ctrl+Shift+R` bypasses it.
- Added `assets/scripts/cache-refresh.js`: registers the app service worker and checks the published HTML with a unique, no-store request every 60 seconds while the tab is visible. A changed release version triggers a cache-busted normal navigation automatically.
- Added root `sw.js`: network-first refresh for document navigations and app CSS/JavaScript/JSON, with Cache Storage fallback for offline reloads. The worker checks for its own update periodically and skips the waiting phase when a new worker is installed.
- Updated `index.html` to version the stylesheet, app script, and refresh checker together as `20261227-cache1`.
- Added `tests/cache-refresh.test.cjs` to enforce the release-version references, periodic update check, service-worker registration, fresh network requests, and offline fallback.
- TDD: the regression test first failed because the refresh checker did not exist; after implementation it passed.
- Browser QA on a local HTTP server: KeyHub rendered all three app libraries (Blender 434, CorelDRAW 157, Illustrator 261; total 852); the service worker controlled the page. Changing the release marker from `cache1` to `cache2` caused the open tab to navigate automatically to the new version without manual refresh; restoring the marker also triggered automatic navigation back.
- Browser QA: offline reload succeeded from Cache Storage. Illustrator search for `mask` returned 2 matches. No browser page errors were reported.
- Validation: `node tests/cache-refresh.test.cjs` passed; `node --check` passed for `cache-refresh.js`, `sw.js`, and the existing `scripts.js`; all app JSON datasets and `site.webmanifest` parsed; `git diff --check` exited 0 with pre-existing LF/CRLF warnings only.
- Release maintenance: when preparing a future release, update `data-app-version` and the three matching `?v=` asset values together; the regression test checks they remain synchronized.
- Live GitHub Pages was not modified. No commit, push, or publish was performed. The deployed site will receive this behavior only after a separately authorized publish; an already-open legacy page cannot run the new checker until it first loads the updated HTML.


## 2026-12-27 — Blender 5.3 shortcut coverage and three-app QA
- Started PigZig task `3296e2c7-e4d4-469a-ad94-29c4dbc197d9` in the existing BlenderKeys workspace; read `AGENTS.md`, `PROGRESS.md`, `SKILLS.md`, and `.pigzig/skill-registry.json`; reviewed the development plan and prior coverage audit.
- Activated the user-approved Skills: `systematic-debugging`, `test-driven-development`, `verification-before-completion`, and `playwright-core`. Local and GitHub Skill searches found no additional relevant shortcut-database Skill.
- Blender data changed from 41 categories / 434 records to 41 categories / 443 records. Added six unique verified shortcuts: Repeat Last (Shift+R), Select Next Active (Shift+Ctrl+NumpadPlus), Select Previous Active (Shift+Ctrl+NumpadMinus), Pan View (Ctrl+Numpad2/4/6/8), Zoom View (NumpadPlus/NumpadMinus), and Remove from Local View (Alt+NumpadSlash / Alt+Slash). Three Popular Shortcuts cross-listings were added intentionally.
- Corrected view-key labeling: Top/Front/Right/Ortho use Numpad7/1/3/5; Bottom uses Ctrl+Numpad7; opposite-side view uses Numpad9; Back/Left use Ctrl+Numpad1/3. Added context notes for Numpad usage and Local View.
- Corrected deletion alternatives to X or Delete and added mode/selection context notes without asserting unverified confirmation behavior. Corrected mislabeled UI records: Ctrl+Alt+Q is Toggle Quad View; N toggles an editor Sidebar; AccentGrave opens the 3D View Navigation Pie.
- CorelDRAW 2020 Windows remains 14 categories / 157 records. Verified Polygon (Y), Spiral (A), LiveSketch (S), Smart Drawing (Shift+S), and Pan (H) against the official 2020 Windows Quick Reference Card.
- Illustrator Windows remains 14 categories / 261 records. Verified Make a Clipping Mask (Ctrl+7) and Release a Clipping Mask (Alt+Ctrl+7) against Adobe's official default shortcut reference.
- Added `tests/shortcut-library.test.cjs` covering all three datasets' required fields, independent app registry paths, counts, and targeted shortcut mappings. The initial RED run failed on the incorrect Top View mapping; post-change regression checks passed.
- Verification: `node tests/shortcut-library.test.cjs` passed; `node tests/cache-refresh.test.cjs` passed; `node --check assets/scripts/scripts.js`, `node --check assets/scripts/cache-refresh.js`, and `node --check sw.js` passed; `git diff --check` exited 0 with existing LF/CRLF warnings only.
- Local agent-browser QA: hub counts 443 / 157 / 261 (total 861); app switching passed; Blender search for Repeat Last and Select Next Active passed; Illustrator search for `mask` returned two matches; CorelDRAW search for Smart Drawing and Thai Polygon wording each returned one match. No browser errors or console output were reported.
- Created `HANDOFF_BLENDER.md` with changes, sources, verification, and unresolved items. No UI/renderer files, CorelDRAW JSON, or Illustrator JSON were modified in this task.


## 2026-12-27 — Thai text encoding integrity follow-up
- Post-edit encoding scan detected question-mark replacement in Thai descriptions and context notes written by a PowerShell input path. Restored the affected Blender text using Unicode-safe escapes; no CorelDRAW or Illustrator data required repair.
- Extended `tests/shortcut-library.test.cjs` to reject question marks or Unicode replacement characters in every Thai description and context note across all three datasets.
- Re-ran both regression suites and JavaScript syntax checks; all passed. A full scan reports zero damaged Thai descriptions and zero damaged context notes across 861 records.
- Reloaded the local browser and verified Blender `repeat last` results show readable Thai descriptions and notes, with two expected cross-listed matches and no question marks.


## 2026-12-27 — Hybrid Premium Studio UI/UX redesign
- Started PigZig task `bc9777ce-9a79-4288-8dda-52457deea90d`; workspace: `D:\Documents\GitHub\BlenderKeys\BlenderKeys`. Read required project documents, reviewed installed Skills, recorded task-specific application evidence, and passed preflight.
- User selected and approved the Hybrid Premium Studio direction. Design specification: `docs/superpowers/specs/2026-12-27-hybrid-premium-studio-design.md`; implementation plan: `docs/superpowers/plans/2026-12-27-hybrid-premium-studio.md`.
- Updated `index.html` with persistent application navigation (All libraries, Blender, CorelDRAW, Illustrator) and category navigation labels.
- Updated `assets/css/styles.css` with a graphite sidebar, light reading workspace, white hub/library cards, refined search and shortcut cards, and responsive tablet/mobile layouts. App accents: Blender orange, CorelDRAW green, Illustrator purple. Added reduced-motion and stronger focus states.
- Updated `assets/scripts/scripts.js` so app navigation shares the existing independent dataset loading path and exposes synchronized active/aria-current state. Scoped `/` search focus to library view and protected input, textarea, select, and contenteditable targets.
- Extended `tests/shortcut-library.test.cjs` with UI navigation, keyboard guard, responsive, reduced-motion, and accent regression assertions. Existing three datasets and cache/service-worker source files were not edited in this task.
- Regression: `node tests/shortcut-library.test.cjs` passed (Blender 443, CorelDRAW 157, Illustrator 261; total 861); `node tests/cache-refresh.test.cjs` passed. `node --check` passed for `scripts.js`, `cache-refresh.js`, and `sw.js`. `git diff --check` exited 0 with existing LF/CRLF warnings only.
- Local agent-browser QA: hub displays 3 libraries and total 861; Blender/CorelDRAW/Illustrator switching and top selector synchronization passed; Illustrator `Ctrl + 7` search returned 2 results; Thai query `ตัด` returned 6; Escape cleared search; category navigation and collapse/expand aria state passed.
- Keyboard QA: `/` does not focus the hidden search from hub, focuses search in library view, and does not hijack contenteditable. Responsive widths: 1440, 768, and 390 px; after fixing tablet canvas width, document width matched viewport at all three widths. No browser page errors or console output. axe-core 4.12.1 reported 0 violations (CLI reported 0 incomplete; pass count was not populated).
- Preserved the pre-existing modified/untracked worktree. No dataset, cache-refresh, service-worker, deployment, commit, or push changes were made as part of this UI task. No publish performed.

## 2026-12-27 — KeyHub V2 Editorial Creative Library (initial implementation)

- Started PigZig task `ba62b110-5f9d-42c5-b69b-7e7e20996eee` in the existing BlenderKeys workspace. Read required project documents, reviewed Skills, recorded their use, and passed preflight.
- Implemented a separate V2 entry point under `v2/`; the existing root application remains V1 and was not edited by this task.
- Applied the approved **Editorial Creative Library** direction: warm ivory canvas, oversized serif editorial typography, asymmetric hero/stat composition, prominent global search, large image-led application cards, and responsive category-based shortcut browsing.
- Added `v2/core.mjs` for shared stats and search; `v2/app.js` for V2-only rendering and interaction; `v2/index.html`; and `v2/styles.css`.
- Reused the existing app registry and independent JSON datasets directly: Blender 443, CorelDRAW 157, Illustrator 261; total 861 shortcuts across 69 categories. No dataset copies or migrations were created.
- Added `tests/keyhub-v2.test.mjs`. TDD RED was observed before the V2 entry point existed; the completed V2 regression suite now passes.
- Features verified in browser: global and app-scoped search, English/Thai/key-sequence matching, app switching, category navigation, expand/collapse, clear/Escape, and slash-key search focus. All three card artwork assets loaded successfully.
- Responsive browser checks at 390 px and 768 px reported no horizontal overflow. The local V2 URL `http://localhost:4173/v2/` loaded successfully. The original root V1 URL `http://localhost:4173/` was also opened and retained its existing Shortcut Hub.
- Accessibility: axe-core 4.12.1 reported 0 violations on the V2 hub and library views; the hub retains one incomplete contrast check for decorative single-letter marks. No browser page errors or console errors were reported.
- Validation: `node tests/keyhub-v2.test.mjs`, `node tests/shortcut-library.test.cjs`, `node tests/cache-refresh.test.cjs`, and `node --check` for the V2/test JavaScript files passed. `git diff --check` exited 0 with existing LF/CRLF warnings only.
- Worktree already contains pre-existing modified/untracked project files. This task added only the V2 files, `tests/keyhub-v2.test.mjs`, and this progress entry; existing V1 and dataset files were preserved. No commit, push, publish, or deploy performed.

## 2026-12-27 — KeyHub V3 visual direction and prototype plan
- Started PigZig task 5d2fd4f2-dec2-4fbb-a798-7111127df939 in the existing BlenderKeys workspace; read AGENTS.md, PROGRESS.md, SKILLS.md, the V3 UX architecture, app handoffs, V2 source/tests, and the prior UI design spec/plan.
- Reviewed the installed Skill inventory, searched local Skill libraries and GitHub, recorded task-specific use of seven already-installed active Skills, and passed PigZig preflight.
- Captured the Git state before planning: branch main, HEAD fd1a81e, with pre-existing modified and untracked files. All were preserved.
- Baseline tests passed: tests/keyhub-v2.test.mjs, tests/keyhub-v2-interactions.test.mjs, tests/shortcut-library.test.cjs, and tests/cache-refresh.test.cjs.
- Prepared a distinct Experimental Studio visual direction and an isolated v3/ prototype plan. No application source, JSON dataset, V1, or V2 files were changed in this planning phase.
- Awaiting user approval of the visual direction and implementation plan before creating V3 application files. No commit, push, publish, or deployment.

## 2026-12-27 — KeyHub V3 prototype implementation start
- Started implementation task after user approval of the Creative Command Studio architecture, Experimental Studio visual direction, and isolated V3 prototype plan.
- Established the isolated `v3/` source directory and added initial V3 core and interaction contract tests; these tests are expected to remain RED until the corresponding implementation files are created.
- V1, V2, and all existing JSON datasets remain protected and unchanged. No commit, push, publish, or deployment.


## 2026-12-27 — KeyHub V3 prototype implementation complete
- Implemented isolated `v3/` route using the approved Creative Command Studio architecture and Experimental Studio visual direction: `v3/core.mjs`, `v3/index.html`, `v3/styles.css`, and `v3/app.js`.
- Added contract suites: `tests/keyhub-v3.test.mjs` and `tests/keyhub-v3-interactions.test.mjs`. Data/search contracts cover the three independent source libraries, Blender header exclusion, English/Thai search, app-scoped search, random discovery, and read-only dataset loading. Interaction contracts cover semantic navigation, category/board separation, app switching, distinct copy actions, theme, reduced motion, discovery, and responsive breakpoints.
- Four-worker implementation dispatch completed 4/4 at concurrency 4. Two subsequent four-worker correction dispatches addressed search-view restoration and accessible contrast; both completed 4/4. A further four-worker documentation/review dispatch records this handoff.
- Verification: 18/18 Node tests passed across V3, V2, shortcut-library, and cache-refresh suites. `node --check` passed for V3 modules. `git diff --check` exited 0; only existing LF/CRLF normalization warnings were emitted.
- Browser QA used the isolated agent-browser session against `http://127.0.0.1:4173/v3/`. Verified Blender/CorelDRAW/Illustrator switching, global search and no-result state, search-clear restoration, result-to-record navigation, category filtering and independent board scrolling, copy-key/copy-name success feedback, theme cycling, reduced-motion, random discovery, and Ctrl+K focus.
- Responsive QA at 1440, 1280, 900, 768, 390, and 360px found no horizontal overflow. Category navigation remained sticky and the shortcut board retained its own scroll region.
- axe-core 4.12.1 reported 0 violations in both light and dark themes. One contrast group remained incomplete because automated background detection could not determine some icon/category-heading backgrounds; it was not reported as a violation. Browser page errors and console output were empty.
- Protected scope: V1 root files, V2, and all JSON source datasets were not assigned to V3 implementation workers and were not rewritten by the V3 adapter tests. Existing user changes and untracked files were preserved. No dependencies installed, no commit, push, publish, or deployment.
- Next phase: optional production integration/release review is a separate approval gate; V3 remains isolated from V1 and V2.


## 2026-12-28 — PWA manifest icon path correction
- Corrected the 192px and 512px icon `src` paths in `assets/site.webmanifest` to resolve relative to the manifest directory (`images/...`) rather than duplicating the `assets/` segment.
- Scope is limited to the PWA manifest; no shortcut data, UI source, or app routes were changed.
- Manifest JSON parsing and resolved icon URL checks are assigned to the Main Worker integration verification for this task.
- No commit, push, publish, or deployment.


## 2026-12-28 — Hover regression, PWA manifest correction, and release
- Fixed mouse-action hover so each mouse icon highlights independently: changed the hover target from the entire key group to `.mouse-icon:hover`, restored pointer events on the image, and updated reduced-motion behavior.
- Corrected PWA manifest icon paths to resolve relative to `assets/site.webmanifest`; updated root asset cache-busting references to `20261228-hoverfix1`.
- Added `tests/mouse-hover.test.cjs` to guard independent key and mouse-icon hover behavior.
- Added `Start BlenderKeys.bat` as the duplicate-safe local launcher on port 4177, preserving the existing process if the port belongs to another app.
- Verification: all seven regression suites passed (including V2/V3 interactions); `node --check` passed for `scripts.js`, `cache-refresh.js`, and `sw.js`; manifest JSON and both icon files validated; `git diff --check` passed with LF/CRLF normalization warnings only.
- Remote `origin/main` was fetched and confirmed current before release preparation. Local browser visual QA was not rerun in this release task.
- Release commit and push status: pending at time of this entry; see Git history for the final result.

## 2026-12-28 — Social sharing preview metadata

- Added crawler-facing Open Graph and Twitter Card metadata to both the root redirect page and the direct `/lab/` page.
- Set the canonical URL to the clean GitHub Pages `/BlenderKeys/lab/` address so Facebook tracking parameters such as `fbclid` are not part of the canonical identity.
- Reused the existing `assets/images/hero-abstract-orange.jpg` artwork as the public absolute preview-image URL; no new image or shortcut dataset was created.
- Added `tests/social-preview.test.cjs` to check both routes, unique metadata, canonical URL, and preview image URL.
- Validation: `node tests/social-preview.test.cjs` passed; full Node regression suite passed **20/20** (0 failures; shortcut library total 1,032); `git diff --check` exited 0 with only LF/CRLF normalization warnings. Preview image dimensions: 1800x1013; public image URL returned HTTP 200 (`image/jpeg`).
- Release: commit `4713ae1935f0ab80939e4d4a24693e43abaece56` pushed to `origin/main`; GitHub Pages build/deploy workflow run `52326099139` completed successfully.
- Live crawler QA: Facebook externalhit user-agent fetched root, `/lab/`, and `/lab/?fbclid=example-share-test`; all returned HTTP 200. Canonical and `og:url` consistently resolve to the clean `/BlenderKeys/lab/` URL, and `og:image` is reachable.
- Remaining manual step: use Meta Sharing Debugger to request **Scrape Again** if Facebook still shows a cached older preview.

## 2026-12-28 — Promote KeyHub to the actual homepage
- Corrected the production entry so `/BlenderKeys/` serves the full KeyHub interface directly; it no longer redirects or navigates to `/lab/`.
- Root HTML owns the landing view and shortcut-library markup. It loads the existing app module and stylesheet from `/lab/` while a root base URL keeps application asset references rooted at `/BlenderKeys/`.
- Set canonical and Open Graph URL to `https://pigzigstudio.github.io/BlenderKeys/`; retained the existing social preview image.
- Changed the former `/lab/` entry into a compatibility redirect back to the root homepage.
- Updated `tests/social-preview.test.cjs` to assert that root contains the real app, uses root canonical metadata, and that the legacy route is not canonical.
- Root entry cache-busting advanced to v31; the former `/lab/` page is now a noindex compatibility redirect to the root.
- Added a root-focused social-preview regression that verifies the real homepage, root canonical/OG URL, direct app module, and `/lab/` noindex redirect.
- Verification, browser QA, deployment, commit, and push status: pending Main Worker integration and Independent QA.


## 2026-12-28 — Root homepage route follow-through
- Confirmed the root document contains the actual KeyHub interface, not a redirect or iframe; canonical and Open Graph URLs point to the project root.
- Corrected root-document image references to use project-root-relative asset URLs; app module and stylesheet remain loaded from the existing `lab/` bundle.
- Kept `/lab/` as a noindex compatibility redirect to the root, preserving query strings and URL fragments.
- Replaced the social-preview regression to enforce the root route, metadata, module/CSS references, image paths, and legacy redirect.
- Automated tests, browser QA, live deployment, commit, and push: pending verification; do not treat as released until independently confirmed.


## 2026-12-28 — Cache regression alignment after homepage promotion
- Full-suite verification found `tests/cache-refresh.test.cjs` still asserted that root redirects to `/lab/`, which contradicted the intended homepage route.
- Updated the cache regression to assert root app markup and v32 stylesheet/module references, plus the noindex `/lab/` compatibility redirect.
- Aligned social-preview regression with the same v32 cache-busting references.
- Re-run of all tests, browser QA, and release verification remains pending until Main Worker and Independent QA complete.


## 2026-12-28 — Align social-preview cache version
- Follow-up test run identified a stale `v31` expectation in `tests/social-preview.test.cjs` after the root assets advanced to `v32`.
- Updated both route regression suites to validate the same v32 stylesheet/module version as the root HTML.
- Full suite and browser QA remain pending independent verification.


## 2026-12-28 — Final route/cache regression alignment
- Added an explicit cache-refresh regression assertion for the root GitHub Pages base URL.
- Advanced root CSS and module cache-busting references together to v33 and aligned social-preview assertions.
- Verification and release remain pending until full-suite and Independent QA results are recorded.


## 2026-12-28 — Root app module cache version correction
- Fresh regression execution exposed a mismatch missed by the earlier read: root stylesheet was `v32`, but the root app module still referenced `v31`; both homepage regression tests require matching `v32` references.
- Root app module reference corrected from `v31` to `v32`; full regression and browser verification pending Main Worker / Independent QA.
- No commit, push, or deployment performed.


## 2026-12-28 — Root homepage promotion verification
- Changed files for this work: `index.html` (actual KeyHub UI at root; canonical/OG root URL; CSS and app module cache references both `v32`), `lab/index.html` (noindex compatibility redirect to root), `lab/core.mjs` (route-independent icon asset URL resolution), `tests/social-preview.test.cjs`, `tests/cache-refresh.test.cjs`, and `tests/shortcut-library.test.cjs` (asserts the app UI in root rather than the legacy redirect).
- Automated validation: all 8 test files under `tests/` with `.cjs`/`.mjs` extensions passed; V3 unit cases 8/8 and interaction cases 6/6; shortcut totals verified as Blender 443, CorelDRAW 157, Illustrator 261. `node --check` passed for `lab/app.js`, `lab/core.mjs`, and `lab/sfx.mjs`. `git diff --check` exited 0 with LF/CRLF normalization warnings only.
- Browser visual/interaction QA: NOT VERIFIED; `playwright`, `@playwright/test`, and `puppeteer` are unavailable in the workspace.
- Existing untracked QA screenshots, project gate files, and pre-existing worktree changes were preserved. No commit, push, or deployment performed; published GitHub Pages is not confirmed updated.


## 2026-12-29 — Photoshop Windows shortcut data correction
- Expanded `tests/shortcut-library.test.cjs` to load and validate Photoshop as the fourth dataset and assert the Actions Panel and separate brush-navigation mappings.
- TDD RED observed: the new regression failed on the existing Photoshop count (171 actual vs 172 expected), confirming the brush-navigation representation gap.
- The combined Next / Previous Brush record is being split into separate comma and period entries; the Actions Panel F9 correction and fresh full-suite verification remain pending.
- Scope remains Windows-only and limited to Blender, CorelDRAW 2020, Illustrator, and Photoshop. No UI, deploy, commit, or push changes.


## 2026-12-29 — Photoshop shortcut mappings corrected
- Split the combined brush-navigation record into Previous Brush (comma) and Next Brush (period), bringing Photoshop to 12 categories / 172 records.
- Second TDD RED run isolated the remaining mismatch: Actions Panel was stored as Alt + F9 while Adobe's official Windows shortcut reference specifies F9.
- The Actions Panel mapping is now corrected to F9; final regression and independent QA are still pending.


## 2026-12-29 — Align V2/V3 regression totals with Photoshop dataset
- Full-suite execution found two stale expected counts: `tests/keyhub-v2.test.mjs` and `tests/keyhub-v3.test.mjs` still expected 171 Photoshop records.
- Updating both assertions to the verified 172-record dataset and total four-app inventory of 1,033 records.
- No application UI, renderer, shortcut data, deployment, commit, or push changes in this follow-up.


## 2026-12-29 — Four-app shortcut audit and regression completion
- Corrected Photoshop Windows shortcuts: Actions Panel `F9`; Previous Brush `,`; Next Brush `.` as separate records. Photoshop now contains 12 categories / 172 records.
- Expanded `tests/shortcut-library.test.cjs` to validate all four independent datasets and the corrected Photoshop mappings.
- Updated `tests/keyhub-v2.test.mjs` and `tests/keyhub-v3.test.mjs` so both expect Photoshop 172 and the four-app total 1,033.
- Verification: all 8 test files under `tests/` passed; V3 unit tests 8/8 and V3 interaction tests 6/6. Four-dataset scan: 81 categories / 1,033 records, 0 missing required fields, 0 malformed key tokens, 0 replacement characters.
- `git diff --check` exited 0; only LF/CRLF normalization warnings were emitted. Independent QA passed.
- Photoshop dataset version metadata remains NOT VERIFIED. No UI, renderer, deployment, commit, or push changes.


## 2026-12-29 — Coverage audit documentation reconciliation
- Updated `SHORTCUT_COVERAGE_AUDIT.md` to reflect the final four-app state: 81 categories / 1,033 records, all 8 regression files passing, and Independent QA passed.
- Marked Illustrator's Ctrl+7 / Alt+Ctrl+7 clipping-mask coverage as already present; recorded the Photoshop F9 and separate brush-navigation corrections.
- This documentation-only follow-up changed no shortcut data, application code, UI, or renderer. No commit, push, or deployment.


## 2026-12-29 — Adobe After Effects fifth application
- Added `assets/json/aftereffects.json` as an independent Windows dataset with 8 categories / 60 shortcut records.
- Registered Adobe After Effects in `assets/json/apps.json` with the official Adobe shortcut reference and purple fallback theme metadata.
- Added the After Effects specification, implementation plan, and handoff documents.
- Extended the main shortcut-library regression test and V2 app registry/statistics expectations; V3 and full-suite updates remain in progress.
- Adobe source: https://helpx.adobe.com/after-effects/desktop/get-started/keyboard-shortcuts/keyboard-shortcuts-reference.html (last updated 5 May 2026).
- Initial focused regression passed; full suite exposed an outdated V2 four-app expectation, now being updated. Browser QA and final full-suite verification remain pending.
- No commit or push performed.

## 2026-12-29 — Adobe After Effects five-app integration verified
- Completed the fifth independent Windows shortcut library: Adobe After Effects, 8 categories / 60 records.
- All five datasets now total 89 categories / 1,093 shortcuts: Blender 443, CorelDRAW 157, Illustrator 261, Photoshop 172, After Effects 60.
- Updated V2 and V3 regression expectations for five apps and the 1,093-record total; the V3 adapter remains read-only.
- Final structural scan: 5 apps / 89 categories / 1,093 records; 0 missing required fields and 0 corrupted Thai/context text.
- All 8 Node regression files passed. JavaScript syntax checks passed for `lab/app.js`, `lab/core.mjs`, `lab/sfx.mjs`, and `assets/scripts/scripts.js`; `git diff --check` exited 0 with only LF/CRLF normalization warnings.
- Browser visual/interaction QA is NOT VERIFIED because Playwright, Playwright Core, and Puppeteer are not installed in the workspace. No screenshot QA was claimed.
- Existing unrelated modified/untracked files were preserved. No commit, push, publish, or deployment performed.

## 2026-12-29 — Local website launcher path correction
- Updated `Start BlenderKeys.bat` to serve the repository's parent directory and open `http://127.0.0.1:4177/BlenderKeys/`, matching the root homepage's `<base href="/BlenderKeys/">` and keeping local CSS, scripts, and images on valid paths.
- Preserved the existing port 4177 single-instance mutex, server ownership check, hidden Python HTTP server, and browser launch behavior.
- Validation: launched the BAT successfully; local homepage, stylesheet, app module, and After Effects JSON returned HTTP 200; JSON parsed as 8 categories / 60 records; a second launch retained the same listener PID (single server instance). Browser visual QA was not performed.
- No commit, push, publish, or deployment.

## 2026-12-29 — Five-app program icon visibility correction
- Registered explicit brand icon sources for Blender, CorelDRAW, Illustrator, Photoshop, and Adobe After Effects in `assets/json/apps.json`.
- Added a dedicated purple After Effects SVG data URI with the requested `AE` monogram; removed reliance on the generic name-derived fallback for that app.
- Updated `lab/app.js` to resolve registered icon URLs from the module location and synchronize real app icons into both the sidebar application switcher and landing cards.
- Added `app-brand-icon` sizing rules in `lab/styles.css` for sidebar and landing-card contexts.
- Added `tests/icon-rendering.test.cjs`; TDD RED was observed before registering icon sources, then the focused icon test passed.
- Validation: all 21 Node regression tests passed; `node --check lab/app.js` passed; `assets/json/apps.json` parsed; `git diff --check` exited 0 with line-ending normalization warnings only.
- Local HTTP checks returned 200 for the homepage, app module, stylesheet, and all four external SVG icon assets. The embedded After Effects SVG was decoded and its `AE` mark verified.
- Browser visual screenshot QA: NOT VERIFIED (Playwright/Puppeteer packages are unavailable in the workspace; headless Edge did not emit a DOM dump).
- No commit, push, publish, or deployment performed.

## 2026-12-29 — Adobe app icon family and category overlays
- Kept logo artwork separate from the category overlay; added explicit category labels for all five built-in apps: Blender 3D, CorelDRAW Vector, Illustrator Vector, Photoshop Raster, and After Effects Motion Graphics / VFX.
- Switched Illustrator, Photoshop, and After Effects to Adobe's official updated 2025 mnemonic SVG icon family so the three Adobe app marks share one design generation and typographic treatment.
- Updated `lab/app.js` to read the overlay from each app's `categoryLabel`, resolve Adobe's absolute SVG URLs, and guard MutationObserver updates against redundant DOM mutations.
- Refined the landing-card category badge in `lab/styles.css` to accommodate the longer Motion Graphics / VFX label.
- Updated `tests/icon-rendering.test.cjs` with regression checks for all five category labels, the three official Adobe SVG URLs, absolute URL support, and observer idempotence.
- TDD RED was observed before implementation. Final validation: all 9 Node regression test files passed; syntax checks passed for `lab/app.js`, `lab/core.mjs`, `lab/sfx.mjs`, and `assets/scripts/scripts.js`; `assets/json/apps.json` parsed; `git diff --check` exited 0 (LF/CRLF normalization warnings only).
- Adobe-hosted Illustrator, Photoshop, and After Effects SVG endpoints each returned HTTP 200.
- Browser visual/interaction QA: NOT VERIFIED because Playwright, Playwright Core runtime, and Puppeteer are not installed in this workspace.
- Files changed for this task: `assets/json/apps.json`, `lab/app.js`, `lab/styles.css`, and `tests/icon-rendering.test.cjs`.
- No commit, push, publish, or deployment performed.


## 2026-12-29 — Adobe Premiere Pro sixth application
- Added an independent Windows-only Premiere Pro shortcut dataset: 11 categories / 191 records.
- Registered the official Adobe Premiere Pro SVG icon and VIDEO EDITING category overlay.
- Source: Adobe default shortcuts, updated Jan 7, 2026.
- Regression contract was authored before implementation; its pre-implementation RED run was blocked by the task gate and is NOT VERIFIED. Final focused and full-suite GREEN results passed.
- No commit, push, publish, or deployment.


## 2026-12-29 — Adobe Premiere Pro final verification
- Premiere Pro is the sixth independent application: 11 categories / 191 Windows shortcut records; the combined registry now contains 6 apps / 100 categories / 1,284 shortcuts.
- Premiere-only structural scan: 0 missing Thai descriptions, 0 malformed shortcut arrays, and 0 invalid key tokens. The other five datasets were not changed in this task.
- Full Node test suite passed 22/22 with 0 failures, including the focused Premiere regression and updated V2/V3 inventory tests. JavaScript syntax checks passed; git diff --check exited 0 with line-ending normalization warnings only.
- Official Adobe Premiere Pro SVG endpoint returned HTTP 200.
- Browser QA verified the landing card, app navigation, 11-category library, Export Media search, loaded SVGs, and 390px responsive layout with no horizontal overflow. Browser page errors and console checks returned no entries.
- axe-core flagged one serious color-contrast violation in shared navigation/breadcrumb controls and two incomplete checks; these shared UI findings were recorded but not changed in this task. Pixel-level screenshot QA was not performed.
- The regression contract was written before implementation, but the pre-implementation RED run was blocked by the task gate and is NOT VERIFIED.
- No commit, push, publish, or deployment.


## 2026-12-29 — AutoCAD seven-app integration follow-through
- Updated V2 and V3 regression contracts to include AutoCAD as the seventh independent app: 4 categories / 59 records; revised library total is 1,343 described records.
- Updated the application icon regression to require the CAD / DRAFTING category overlay and a local icon path for AutoCAD.
- Registered AutoCAD with the existing local BlenderKeys mark as a generic fallback icon; no Autodesk product logo or proprietary icon is claimed.
- AutoCAD physical keyboard shortcuts and command aliases remain separate categories in `assets/json/autocad.json`; alias notes identify Command Line usage.
- Verification run: all 10 Node regression files passed, including V2, V3 (8/8 unit cases), V2/V3 interactions, icon rendering, cache, hover, social preview, shortcut library and Premiere Pro.
- V2 reports 1,343 total shortcuts; V3 adapter reports seven apps and does not rewrite source datasets. Structural totals: 7 apps / 104 categories / 1,343 described records; AutoCAD 4 / 59; no missing Thai descriptions or invalid shortcut token arrays among described records.
- Browser visual/interaction QA: NOT VERIFIED. No commit, push, publish or deployment.
- Note: an attempted dedicated `assets/images/icon-autocad.svg` write resulted in an invalid 6-byte artifact; it is not referenced by `apps.json`. The registry uses the existing valid generic mark instead. This artifact remains an unresolved cleanup item.


## 2026-12-29 — AutoCAD follow-up final verification
- Re-ran all 10 Node regression files after the final registry and test updates; all passed.
- Corrected structural scan confirmed 7 apps / 104 categories / 1,343 described records; AutoCAD remains 4 categories / 59 records. Missing Thai descriptions: 0. Invalid shortcut token arrays: 0.
- All referenced local app icons exist and contain valid SVG markup; AutoCAD uses the existing generic `blenderkeys-mark.svg` fallback.
- `git diff --check` exited 0; only Git LF/CRLF normalization warnings were emitted. Existing unrelated modified and untracked worktree files were preserved.
- Browser visual/interaction QA remains NOT VERIFIED. No commit, push, publish or deployment.


## 2026-12-29 — AutoCAD V3 logo and color correction
- Fixed V3's hard-coded rail glyph (B) and generic fallback purple accent.
- V3 now renders the square AutoCAD product mark (white A + CAD on the magenta tile) in the app rail and landing card. The app card preserves CAD / DRAFTING.
- V3 accent/surface are sourced from AutoCAD registry metadata: #e51050 / #1b1117; active rail, workspace accent, card and category selection use the AutoCAD red.
- Browser QA: desktop 1440x900 and mobile 390x844. Square icon loaded in both locations; mobile document/body width 390px with no horizontal overflow; browser errors and console logs empty.
- Verification: 10/10 Node regression files passed; V3 unit 9/9; V3 interaction 8/8; JS syntax checks passed; git diff --check exited 0 (LF/CRLF warnings only).
- No commit, push, publication or deployment.


## 2026-12-29 — AutoCAD logo visibility correction (verified)
- Root cause confirmed: V3 forced a padded external CDN PNG instead of using the registry icon; enlarging its CSS box alone did not enlarge the actual A/CAD artwork sufficiently.
- Added local vector asset `assets/images/autocad-product-mark.svg` with a tight 430×389 viewBox and visible CAD label; updated the AutoCAD registry entry to this local asset.
- V3 now resolves the registry icon relative to its module. AutoCAD mark renders at 46×46 px in the desktop rail and 68×68 px on the landing card; mobile styling prioritizes the AutoCAD icon so it stays visible at 390 px.
- Removed obsolete CDN URL selectors; all other app logo sources and category overlays remain unchanged.
- Regression updates: icon family test, V3 registry identity test, and narrow-width rail test. Full Node suite passed 28/28; V3-focused tests passed 20/20; JavaScript syntax, JSON parsing and SVG XML parsing passed.
- `git diff --check` exited 0 with only existing LF/CRLF normalization warnings. Existing unrelated modified/untracked worktree files were preserved.
- Edge headless screenshots captured and visually inspected at desktop 1440 px and mobile 390×844; AutoCAD logo is visible in the rail and landing card. Browser console diagnostics were not collected.
- The old unreferenced `assets/images/icon-autocad.svg` 6-byte artifact remains untouched and is not used by the registry.
- No commit, push, publication or deployment.

## 2026-12-29 — SketchUp 2026 Windows integration in progress
- Added a separate SketchUp shortcut dataset with 7 categories / 22 documented default shortcuts, each with a Thai description; Orbit, Pan, and Zoom include mouse alternatives as notes.
- Registered SketchUp as the eighth application with the official default-shortcut help page, a local blue geometric product mark, and the `3D MODELING` category overlay.
- Source: SketchUp Help Center — Default Keyboard Shortcuts (https://help.sketchup.com/en/default-keyboard-shortcuts); shortcut customization behavior (https://help.sketchup.com/en/creating-and-editing-shortcuts).
- Regression contracts were started in the preceding task; V2/V3 totals and icon/shortcut-library assertions still require final alignment and GREEN verification.
- Full Node suite, structural audit, SVG/JSON validation, browser QA, and final diff review: PENDING. No commit, push, publish, or deployment.


## 2026-12-29 — SketchUp regression and brand-source follow-up
- Updated the core shortcut-library test contract to include SketchUp's 7 categories / 22 default Windows shortcuts and the eight-app independent dataset registry.
- Updated the icon regression to require SketchUp's blue brand mark URL (`https://cdn.simpleicons.org/sketchup/0D6AA8`) and the `3D MODELING` category overlay; the failed 6-byte local SVG is no longer referenced by the app registry.
- V2/V3 totals and core shortcut assertions are being re-run; final pass/fail results and browser QA will be recorded after verification. No commit, push, publish, or deployment.


## 2026-12-29 — V3 registered application icon rendering in progress
- Correcting the V3 rail and landing cards to render each app's registered icon source, including local SVG assets and absolute remote SVG URLs; AutoCAD keeps its larger mark dimensions.
- Adding generic V3 icon sizing and regression coverage for SketchUp's registered blue mark and `3D MODELING` label.
- Full suite and live Edge DOM verification are pending after implementation. No commit, push, publish, or deployment.


## 2026-12-29 — SketchUp V3 brand renderer and handoff (verification pending)
- V3 now uses the registered icon source for every app in the application rail and landing cards; relative local icons and absolute remote SVGs are resolved separately, and AutoCAD retains its 46px rail / 68px card sizing.
- Added a V3 regression for the SketchUp logo and `3D MODELING` overlay; aligned the AutoCAD sizing regression with the generalized helper.
- Added `HANDOFF_SKETCHUP.md` and appended the eighth-app totals to `SHORTCUT_COVERAGE_AUDIT.md`.
- Full Node suite, headless Edge DOM inspection and `git diff --check` are pending final verification. No commit, push, publish or deployment.


## 2026-12-29 — SketchUp 2026 final verification
- Full Node regression suite: 29/29 passed, 0 failed.
- Structural scan: 8 apps / 111 categories / 1,365 shortcut records; SketchUp = 7 categories / 22 records; 0 missing Thai descriptions and 0 malformed key tokens.
- SketchUp blue SVG endpoint returned HTTP 200 (`image/svg+xml`). Headless Edge DOM confirmed the icon and `3D MODELING` overlay in root navigation, V3 app rail and V3 landing card. AutoCAD keeps 46px rail / 68px card dimensions; generic icons use 28px / 40px.
- `node --check` passed for `v3/app.js`, `lab/app.js`, and `assets/scripts/scripts.js`; `git diff --check` exited 0 with existing LF/CRLF warnings only.
- Playwright/Puppeteer click-through and pixel-level screenshot QA: NOT VERIFIED (packages unavailable). No commit, push, publish or deployment.


## 2026-12-29 — AutoCAD temporary override coverage
- Added 28 source-verified default Temporary Override Keys to `assets/json/autocad.json` as a separate category; existing keyboard shortcuts and 26 Command Line aliases remain separately classified.
- AutoCAD now contains 5 categories / 87 records. Combined inventory: 8 apps / 112 categories / 1,393 records.
- Added focused coverage tests for Blender/CorelDRAW, Adobe, AutoCAD and SketchUp. SketchUp remains at 22 because the official Windows default list contains 22; do not inflate it with mouse alternatives or unassigned functions.
- Updated shared-library, KeyHub V2 and V3 regression expectations for the new AutoCAD totals.
- Source: Autodesk AutoCAD 2026 Temporary Override Keys Reference — https://help.autodesk.com/view/ACD/2026/ENU/?guid=GUID-B4AC255C-DF3E-44BB-9235-6E91D53CBA90
- Verification: focused coverage tests 4/4 passed; full Node regression suite 33/33 passed, 0 failed; structural scan 8 apps / 112 categories / 1,393 records with 0 missing Thai descriptions and 0 malformed key tokens; `node --check` passed for V3, Lab and shared scripts; `git diff --check` exited 0 with existing LF/CRLF warnings only. Browser visual/click-through QA: NOT VERIFIED because no UI code changed in this data-only task. No commit, push, publish or deployment.


## 2026-12-29 — SketchUp Windows shortcut coverage expansion
- Expanded `assets/json/sketchup.json` from 7 categories / 22 records to 10 categories / 34 records.
- Added 3 documented Windows commands: Select All (Ctrl+A), Deselect All (Ctrl+T), and Undo (Alt+Backspace; Ctrl+Z also works).
- Added 9 contextual modifier mappings: Ctrl/Shift/Shift+Ctrl selection modifiers, four arrow-key inference locks, Shift inference lock, and Shift+Alt face-plane lock. These are explicitly labeled contextual, not standalone command shortcuts.
- Updated SketchUp coverage, shared shortcut-library, V2 and V3 regression expectations. V2 aggregate expected total is 1,405.
- Sources: https://help.sketchup.com/en/sketchup/selecting-geometry ; https://help.sketchup.com/en/sketchup/erasing-and-undoing ; https://help.sketchup.com/en/sketchup/introducing-drawing-basics-and-concepts ; https://help.sketchup.com/en/default-keyboard-shortcuts
- Final full-suite verification and `git diff --check` are being run after the count correction. Browser interaction QA remains NOT VERIFIED. No commit, push, publish or deployment.


## 2026-12-29 — SketchUp contextual tool coverage expansion and integration
- Expanded `assets/json/sketchup.json` from 10 categories / 34 records to 11 categories / 49 records (+15). New entries are grouped under `Tool Modifiers (Contextual)` and are not represented as standalone default command shortcuts.
- Added documented Windows contextual behaviors for Paint Bucket, Eraser, Rotate, Flip, Push/Pull, Tape Measure and Rectangle. The Push/Pull note distinguishes its double-click mouse action from the Ctrl keyboard modifier.
- Updated focused SketchUp, shared shortcut-library, KeyHub V2 and KeyHub V3 count assertions to 49 SketchUp records; corrected combined inventory is 8 apps / 116 categories / 1,420 records.
- Official sources include SketchUp Help Center articles for selection, erasing/smoothing, Flip/Rotate, Push/Pull, Tape Measure and basic shapes. The current Flip article is dated Nov 2, 2026; older-version compatibility is NOT VERIFIED.
- The first full Node run after dataset changes was 32/33; the sole failure was the stale KeyHub V3 expected count (34). V3 expectation was updated in the follow-up integration task. Final full-suite rerun, structural scan and `git diff --check` are PENDING until Main Worker verification.
- Browser visual/interaction QA: NOT VERIFIED (data and tests only; no UI changes). No commit, push, publish or deployment.


## 2026-12-29 — SketchUp contextual expansion: final integration verification
- Final full Node regression suite: 34/34 passed, 0 failed. V3 per-app counts include SketchUp 49 and an explicit combined total assertion of 1,420.
- Correct structural scan (using V3 count logic and excluding Blender header rows): Blender 443; CorelDRAW 157; Illustrator 261; Photoshop 172; After Effects 60; Premiere Pro 191; AutoCAD 87; SketchUp 49. Total: 8 apps / 116 categories / 1,420 records; missing Thai descriptions 0; malformed shortcut token arrays 0.
- `git diff --check` exited 0; existing LF/CRLF normalization warnings only.
- Updated `HANDOFF_SKETCHUP.md` and appended final state to `SHORTCUT_COVERAGE_AUDIT.md`; historical dated audit snapshots remain intact.
- Browser visual/click-through QA: NOT VERIFIED (data/test/docs-only changes). No commit, push, publish or deployment.

## 2026-12-29 — Multi-application shortcut expansion follow-up
- Added 80 documented or clearly contextual entries across five existing app libraries:
  - AutoCAD: +43 Windows keyboard combinations from Autodesk's 2026 Shortcut Keys Reference; separate from Command Line aliases and temporary override keys. Dataset now 6 categories / 130 records.
  - After Effects: +31 Windows defaults from Adobe's General, Projects, Preferences and Panels sections. Dataset now 9 categories / 91 records.
  - Premiere Pro: +2 panel-navigation shortcuts (clockwise / counterclockwise). Dataset now 12 categories / 193 records.
  - Photoshop: +3 alpha-channel mouse+keyboard selection modifiers; each is explicitly labeled contextual, not a standalone chord. Dataset now 13 categories / 175 records.
  - CorelDRAW 2020: +1 F1 Product Help Topics shortcut. Dataset now 15 categories / 158 records.
- Combined inventory after these additions: 8 apps / 121 categories / 1,500 described records. Per-app totals: Blender 443, CorelDRAW 158, Illustrator 261, Photoshop 175, After Effects 91, Premiere Pro 193, AutoCAD 130, SketchUp 49.
- Updated AutoCAD, Adobe, Premiere Pro, CorelDRAW, KeyHub V2, KeyHub V3 and shared shortcut-library regression contracts to reflect the added mappings and new aggregate totals.
- Sources:
  - Autodesk AutoCAD 2026 Shortcut Keys Reference: https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Customization/files/GUID-B6A9C126-230D-47F5-8973-464BC80E3736.htm
  - Adobe After Effects keyboard shortcuts reference: https://helpx.adobe.com/after-effects/desktop/get-started/keyboard-shortcuts/keyboard-shortcuts-reference.html
  - Adobe Premiere Pro keyboard panel navigation: https://helpx.adobe.com/premiere/desktop/get-started/set-up-accessibility-features/navigate-premiere-using-the-keyboard.html
  - Adobe Photoshop save and load selections: https://helpx.adobe.com/photoshop/desktop/create-masks/layer-masks/save-and-load-selections.html
  - CorelDRAW Graphics Suite 2020 Windows Quick Reference Card: https://product.corel.com/help/CorelDRAW/540111137/Main/EN/Quick-Reference-Card/CorelDRAW-Graphics-Suite-2020-shortcuts.pdf
- Focused app-level regression tests passed in the first verification pass. Full Node suite then reported 30 passed / 4 failed because aggregate V2/V3/shared inventory expectations were stale; those expectations have now been updated to the actual 1,500-record inventory. Final verification: node --test tests/*.test.cjs tests/*.test.mjs — 34/34 passed, 0 failed; structural scan 8 apps / 121 categories / 1,500 records, 0 missing Thai descriptions and 0 malformed key-token arrays; git diff --check exited 0 (LF/CRLF normalization warnings only).
- No commit, push, publish or deployment performed.


## 2026-12-29 — Current project status and next coverage pass
- Current inventory: 8 applications / 121 categories / 1,500 described shortcut records.
- Per-app records: Blender 443; CorelDRAW 2020 158; Illustrator 261; Photoshop 175; After Effects 91; Premiere Pro 193; AutoCAD 2026 130; SketchUp 2026 49.
- Latest completed data batch: +80 entries across AutoCAD (+43), After Effects (+31), Premiere Pro (+2), Photoshop (+3), and CorelDRAW (+1). Entries remain separated by application and contextual controls are labeled as contextual rather than standalone chords.
- Latest recorded verification: full Node regression 34/34 passed; structural scan 8 apps / 121 categories / 1,500 records, 0 missing Thai descriptions and 0 malformed key arrays; `git diff --check` exited 0 (LF/CRLF normalization warnings only).
- Website, app switching, and the shared library renderer are already implemented; they are not pending tasks. No UI rebuild or redundant website QA is part of the next data-only pass.
- Next work follows `DEVELOPMENT_PLAN.md`: audit remaining Illustrator workflow gaps against official Windows defaults, then CorelDRAW 2020 workflows, then Blender core workflows. Add only source-verified default mappings; preserve contextual notes and avoid duplicate records.
- Browser interaction/pixel QA: NOT VERIFIED for the latest data-only batch; no UI changes were made. No commit, push, publish, or deployment performed.
- This entry records the latest verified project state from the existing regression and structural-scan evidence; those checks were not rerun during this documentation-only update.


## 2027-01-01 — Facebook tracking-link compatibility
- Added an early URL cleanup script that removes known Facebook/share and advertising tracking parameters (`fbclid`, `mibextid`, `utm_*`, and common ad-click IDs) while preserving application query parameters and URL fragments.
- Loaded the cleanup script on both the current root homepage and the legacy `/lab/` redirect, so tracking parameters are removed before application startup or redirect.
- Bumped the service-worker cache namespace to `keyhub-runtime-20270101-1` so clients can retire the prior runtime cache when the updated worker activates.
- Added `tests/tracking-params.test.cjs` to verify removal, preservation, case-insensitive matching, and both route integrations.
- Validation: full Node regression suite passed **35/35** (0 failures); the new tracking-parameter test passed; `node --check assets/scripts/clean-tracking-params.js` passed; `git diff --check` exited 0 (existing LF/CRLF normalization warnings only).
- Live Facebook in-app-browser testing and deployment are NOT VERIFIED. No commit, push, publish, or deployment performed.


## 2027-01-01 — Facebook tracking-link follow-up verification
- Rebound the existing BlenderKeys workspace and reviewed `AGENTS.md`, the tracking cleanup script, root and legacy HTML entry points, service worker, focused regression, and existing Git worktree state.
- Re-ran `node --test tests/*.test.cjs tests/*.test.mjs`: 35/35 passed, 0 failed. `node --check assets/scripts/clean-tracking-params.js` passed; `git diff --check` exited 0 with line-ending normalization warnings only.
- Confirmed the public homepage is reachable, but the public script URL could not be inspected through the available web reader. Local changes remain uncommitted/unpushed; no published-version or Facebook in-app-browser verification is available.
- Deployment is intentionally not performed: project `AGENTS.md` explicitly prohibits commit, push, publish, or deploy without explicit user authorization. Existing unrelated worktree changes and untracked QA artifacts were preserved.
- Next required decision: user authorization to publish the existing pending website changes. After publication, verify the live script response and test the Facebook in-app browser on a phone. No product code changed in this verification-only round.


## 2027-01-01 — Facebook tracking-link parameter coverage
- Inspected the exact Facebook URL supplied for the mobile issue. It contains both `fbclid` and `_aem`; the existing cleanup list handled `fbclid` but omitted `_aem`.
- Added `_aem` to the tracking-parameter allowlist in `assets/scripts/clean-tracking-params.js` so it is removed together with Facebook click IDs while preserving functional query parameters and the URL fragment.
- Updated `tests/tracking-params.test.cjs` to reproduce the supplied parameter combination (`fbclid`, `_aem`, `utm_source`) and assert that only the functional `view=lab` parameter and fragment remain.
- Validation: full Node regression suite 35/35 passed; `node --check assets/scripts/clean-tracking-params.js` passed; `git diff --check` exited 0 with existing LF/CRLF normalization warnings.
- Live script delivery and Facebook in-app-browser behavior remain NOT VERIFIED. Public page reader can load the homepage but cannot inspect the script resource. No commit, push, publish, or deployment performed; explicit authorization remains required by project policy.


## 2027-01-01 — Facebook tracking cleanup final local verification
- Re-read `AGENTS.md`, `PROGRESS.md`, `HANDOFF_BLENDER.md`, the cleanup script, both HTML entry points, service worker, focused test, and current Git status.
- Confirmed the root page loads `assets/scripts/clean-tracking-params.js` before application scripts; the legacy `/lab/` page loads it before composing its redirect. The cleanup script removes `fbclid`, `_aem`, and other known tracking keys while retaining functional query keys and URL fragments.
- Full regression suite: `node --test tests/*.test.cjs tests/*.test.mjs` — 35/35 passed, 0 failed. JavaScript syntax checks for the cleanup script and `sw.js` passed. `git diff --check` exited 0; only existing LF/CRLF normalization warnings were emitted.
- No product code changed in this verification-only round. Existing modified and untracked worktree files were preserved. No commit, push, publish, or deploy performed.
- Live deployment and Facebook in-app-browser behavior remain NOT VERIFIED. Two earlier attempts to inspect the published script were unsuccessful; do not repeat the same reader attempt. The project policy still requires explicit authorization before publication.


## 2027-01-01 — Facebook tracking compatibility: round 7 final verification
- Rechecked the active project instructions, latest progress, Blender handoff, root/legacy entry points, tracking cleanup script, focused regression, and existing worktree state.
- Full Node regression: `node --test tests/*.test.cjs tests/*.test.mjs` — 35/35 passed, 0 failed. `node --check assets/scripts/clean-tracking-params.js` and `node --check sw.js` passed; `git diff --check` exited 0 with existing LF/CRLF warnings.
- Independent PowerShell assertions confirmed the root cleanup script executes before the app module and the legacy `/lab/` cleanup script executes before redirect.
- No product code changed in this verification round. Existing modified and untracked files were preserved; no commit, push, publish, deploy, process restart, or process termination performed.
- Public deployment and Facebook in-app-browser testing on a physical phone remain NOT VERIFIED. Earlier public-script inspection attempts already failed twice; do not repeat the same reader approach. Project policy requires explicit authorization before publication.
- STATUS: DONE for local verification; release/device acceptance remains pending user authorization and a real-device check.


## 2027-01-01 — Facebook tracking cleanup commit verification
- User explicitly authorized committing the existing Facebook tracking-link fix. Reviewed the current worktree and staged only the relevant files; unrelated modifications and QA artifacts are to remain untouched.
- Confirmed the root and legacy entry points load the cleanup script before application startup/redirect. The service-worker cache identifier is advanced to `keyhub-runtime-20270101-1` so clients request the refreshed runtime cache.
- Full regression: `node --test tests/*.test.cjs tests/*.test.mjs` — 35/35 passed, 0 failed. `node --check assets/scripts/clean-tracking-params.js`, `node --check sw.js`, and `git diff --check` passed (line-ending normalization warnings only).
- Commit is local only. No push, publish, deploy, process restart, or physical Facebook in-app-browser test was performed. Live deployment/device acceptance remains NOT VERIFIED.
