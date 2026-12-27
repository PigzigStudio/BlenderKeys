# BlenderKeys — CorelDRAW Expansion Handoff

## Current status
- Planning and architecture inspection only; no application code or shortcut data changed in this phase.
- Workspace: `D:\Documents\GitHub\BlenderKeys\BlenderKeys`
- Existing Blender library: 39 categories / 384 shortcuts, loaded from `assets/json/shortcuts.json`.
- Current renderer is shared JavaScript, but the data URL and category icon/Thai-label maps are Blender-specific constants in `assets/scripts/scripts.js`.
- The sidebar navigation and all shortcut cards are generated from the active JSON object.

## Product direction
Add CorelDRAW as a second application library, not as one ordinary category inside Blender. Provide a clear application switcher (Blender / CorelDRAW), then reuse the same search, category navigation, shortcut cards, keycap styling, Thai explanations, and responsive layout. Keep each application's data separate so shortcuts and counts never mix.

## Proposed architecture
1. Add an application registry/config (for example `assets/json/apps.json`) with app id, display name, tagline, dataset path, documentation URL, and app-specific visual metadata.
2. Move shortcut datasets to independent files, preserving the existing Blender dataset byte-for-byte during the first architecture step (for example `assets/json/blender.json` and `assets/json/coreldraw.json`). Only move/rename Blender data after a verified copy and JSON equivalence check.
3. Add CorelDRAW-specific category labels and icon mappings without changing Blender category names or shortcut semantics.
4. Refactor the shared loader to load only the selected application's dataset; derive category count, shortcut count, search results, navigation, and headings from that app.
5. Keep the visual system consistent (charcoal/orange/white cards) while giving CorelDRAW a recognizable app identity through its own label/icon, not a separate unrelated theme.

## Staged execution plan
### Stage 0 — Freeze scope and architecture (this handoff)
- Preserve current working tree and all existing Blender content.
- Confirm target CorelDRAW version/workspace and define the data schema.
- No UI or data edits in this stage.

### Stage 1 — Multi-app foundation
- Add app registry and application switcher.
- Add separate dataset loading and active-app state.
- Verify Blender still shows exactly its current 39 categories / 384 shortcuts before adding CorelDRAW content.
- Test switching apps, search reset, counts, category navigation, collapse/expand, and direct page reload.

### Stage 2 — CorelDRAW shortcut research + data batches
- Start with a practical core set: File & Document; Selection; Object Transform; Align & Distribute; Grouping & Object Order; Shape/Node Editing; Drawing Tools; Text; Fill/Outline/Color; Pages & Layers; View/Zoom; Import/Export/Print.
- Add more specialist categories only after core coverage is verified.
- Every entry must include an English command name, Thai explanation, shortcut representation, and scope/context note where the command depends on selection, tool, text-edit mode, or a particular shortcut table.
- Separate default shortcuts from user-customizable assignments. Never present a tutorial's custom mapping as a factory default.

### Stage 3 — Visual assets and UX polish
- Add CorelDRAW-specific category icons and genuine command/example visuals where they improve recognition.
- Reuse generic mouse-action symbols only where their meaning is identical; do not use Blender-specific imagery for CorelDRAW commands.
- Review desktop, tablet, and mobile layouts; ensure the app switcher is easy to find and does not crowd the mobile header.

### Stage 4 — Verification and release handoff
- Validate JSON, required Thai descriptions, duplicate shortcuts, and conditional/context notes.
- Check all shortcut claims against official Corel documentation for the chosen version; record sources alongside the dataset/progress log.
- Run JavaScript syntax and `git diff --check`; perform browser checks at desktop/mobile sizes.
- Report exact changed files, tests actually run, unresolved items, and whether GitHub Pages was pushed. Do not commit/push without reviewing the full worktree scope.

## Research notes / caveats
- CorelDRAW supports multiple shortcut tables (including Main, Text Editing, Table Editing, Curve Editing, Anchor Editing, and Print Preview), and users can customize or export their shortcut lists. The library must identify the relevant context and distinguish defaults from custom mappings.
- Official documentation references:
  - https://product.corel.com/help/CorelDRAW/540227992/Versions/EN/Documentation/CorelDRAW-Customizing-keyboard-shortcuts.html
  - https://product.corel.com/help/CorelDRAW/540111147/CorelDRAW-en/CorelDRAW-Customize-keyboard-shortcuts.html
  - https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-Standard-toolbar.html
  - https://learn.corel.com/tutorials/how-to-customize-the-coreldraw-workspace/

## Acceptance criteria
- Blender library remains intact and independently selectable.
- CorelDRAW is a separate application, not a Blender category.
- Switching apps changes title, category list, counts, and search dataset together.
- No cross-app shortcut leakage or duplicate DOM ids.
- Thai explanations and contextual caveats are present throughout CorelDRAW data.
- Responsive UI works at desktop and mobile widths.
- Progress/handoff records clearly separate verified work from pending work.

## Next action
Begin Stage 0 only: confirm the CorelDRAW version and default/custom shortcut scope, then prepare a small CorelDRAW category/data sample for review before building the full library. Do not begin the full dataset until the sample structure is approved.


## 2026-12-26 execution update — Stage 0 and sample dataset
- Proceeded using CorelDRAW Graphics Suite 2020 for Windows as the working baseline, consistent with the existing project environment.
- Scope: factory/default shortcut assignments only. User-customized accelerator tables and workspace-specific assignments are excluded unless separately identified later.
- Created `assets/json/coreldraw.json` as an isolated sample dataset with 4 categories and 28 shortcut entries.
- Sample categories: File & Document, Edit, Object & Arrange, Drawing Tools.
- Every sample entry has an English command label, Thai explanation, and keycap sequence. A candidate Pick Tool/Space assignment was removed because it was not confirmed in the official 2020 quick-reference card.
- Official baseline source: CorelDRAW Graphics Suite 2020 Windows Quick Reference Card. The 2020 User Guide confirms separate shortcut tables for Main, Text Editing, Curve Editing, Anchor Editing, Print Preview, Print Merge, Table Editing, and Table Text Editing.
- Validation: both JSON datasets parsed; CorelDRAW sample = 4 categories / 28 shortcuts / 0 missing Thai descriptions; existing Blender dataset = 39 categories / 384 shortcuts / 0 missing Thai descriptions; `node --check assets/scripts/scripts.js` passed; `git diff --check` passed (line-ending warnings only).
- No renderer, HTML, CSS, or existing Blender JSON was edited in this step. Existing worktree changes were present before this step and were preserved.
- GitHub push/commit not performed.

### Next execution
Proceed to Stage 1: implement the application registry and app switcher with the smallest safe refactor. Keep the existing `assets/json/shortcuts.json` as Blender's active source for now; verify Blender counts and behavior before any rename/migration. Load `coreldraw.json` only after switching to CorelDRAW. Do not expand beyond the verified sample until the multi-app foundation is stable.

### Sources
- https://product.corel.com/help/CorelDRAW/540111137/Main/EN/Quick-Reference-Card/CorelDRAW-Graphics-Suite-2020-shortcuts.pdf
- https://product.corel.com/help/CorelDRAW/540111137/Main/EN/User-Guide/CorelDRAW-2020.pdf
- https://product.corel.com/help/CorelDRAW/540111137/Main/EN/User-Guide/CorelDRAW-2020.pdf#page=899


## 2026-12-26 execution update — Stage 1 multi-app foundation
- Added `assets/json/apps.json` as the application registry with Blender and CorelDRAW entries, separate dataset paths, documentation links, and keymap labels.
- Added an application selector to the top bar. The selected app drives the dataset loader, document title, keymap documentation link, hero title/copy, displayed counts, search placeholder, and shortcut-card content.
- Kept Blender on its existing `assets/json/shortcuts.json` path; no rename or migration was performed.
- Added CorelDRAW-specific category labels and icon mappings. Blender keeps its existing category metadata and visual behavior.
- Hid the Blender mouse-action legend when CorelDRAW is selected; hero keycaps change to CorelDRAW examples.
- Added responsive styling for the app selector and topbar.
- Validation: `node --check assets/scripts/scripts.js` passed; registry and both datasets parse; Blender = 39 categories / 384 shortcuts / 0 incomplete entries; CorelDRAW = 4 categories / 28 shortcuts / 0 incomplete entries; `git diff --check` passed with line-ending warnings only.
- Headless Edge smoke test loaded the local page and rendered the default Blender library (39 category cards). A full visual review and automated interaction verification of switching to CorelDRAW were not completed in this pass.
- No commit or GitHub push. Pre-existing worktree changes were preserved.

### Next execution
Complete a visual and interaction review of both app states, then expand the CorelDRAW dataset in source-verified batches (View, Object/Align, Text, Effects, Tools, Window, and Toolbox). Keep context-specific commands clearly marked and avoid presenting customizable accelerator assignments as universal defaults.

## 2026-12-26 execution update — CorelDRAW green identity pass
- Added green-only theme overrides in assets/css/styles.css scoped to body[data-app="coreldraw"]. Blender remains on the original orange tokens.
- Added document body app identity assignment in loadShortcuts(), so the theme follows the selected application.
- Enlarged the native app selector slightly and improved its CorelDRAW selected-state contrast. Both app options remain available from the top bar.
- Checks: node --check assets/scripts/scripts.js passed; CSS theme block and green token presence confirmed; git diff --check passed with line-ending warnings.
- Not yet verified: live browser switch interaction, desktop/mobile visual review.
- CorelDRAW dataset is still 4 categories / 28 shortcuts. Next data batch should cover View, Effects, Text, Window/Dockers, Other, Help, and verified Toolbox shortcuts from the official CorelDRAW 2020 Quick Reference Card. Keep menu commands and tool assignments distinct; do not invent shortcuts for tools with no listed key.
- Official source reviewed: https://product.corel.com/help/CorelDRAW/540111137/Main/EN/Quick-Reference-Card/CorelDRAW-Graphics-Suite-2020-shortcuts.pdf
- No commit/push.

## 2026-12-26 follow-up — complete green landing page
- Expanded the CorelDRAW green identity to the complete landing hero, not only the accent token: deep green backdrop, green-tinted photo artwork, green grid/overlay, eyebrow and heading accents, description, both CTA states, hero stats/status marker, floating keycaps, caption, and selector.
- The previous overlay selector was corrected to target .hero-photo-shade (the actual element in index.html).
- CSS is strictly scoped to body[data-app="coreldraw"], preserving Blender's orange landing page.
- Validation: JavaScript syntax check passed; CSS selector inspection and git diff --check run (line-ending warnings only). No live browser visual QA in this pass.
- No commit/push.

## 2026-12-26 follow-up — CorelDRAW hero asset and shortcut expansion
- CorelDRAW hero now uses its own downloaded artwork asset from the official CorelDRAW website (`assets/images/coreldraw-hero.jpg`); it no longer reuses Blender's abstract orange hero photo.
- The CorelDRAW artwork is displayed in its original colors; the hue-rotate/saturation tint filter was removed. Green remains as the page's brand treatment, not as a filter over the artwork.
- `scripts.js` switches hero image and art-note caption by active app. Blender image remains unchanged.
- Expanded `coreldraw.json` to 10 categories / 73 shortcuts, adding View & Zoom, Effects & Adjustments, Text & Typography, Tools & Workspace, Object Alignment, and Nudge & Navigation.
- Added Thai category subtitles, Thai explanations, and selected-object context notes for alignment commands.
- Sources: official CorelDRAW 2020 Quick Reference Card: https://product.corel.com/help/CorelDRAW/540111137/Main/EN/Quick-Reference-Card/CorelDRAW-Graphics-Suite-2020-shortcuts.pdf ; official CorelDRAW artwork page: https://www.coreldraw.com/en/blog/introducing-ai-powered-creativity-coreldraw-graphics-suite/
- Checks: JSON parse and Thai-description count passed (10 / 73 / 0 missing); `node --check` passed; image file size verified; `git diff --check` passed with line-ending warnings.
- Not verified: visual browser review, app switching in browser, responsive crop. No commit/push.
## 2026-12-26 follow-up — CorelDRAW data batch and hero seam
- Dataset now contains 13 categories / 111 shortcuts (up from 10 / 73).
- New categories: Fill & Outline, Object Manager & Selection, Pages & Navigation.
- Added further verified commands in Object & Arrange, View & Zoom, Text & Typography, Effects & Adjustments, and Drawing Tools.
- All new entries have Thai explanations. Context notes mark overlapping shortcuts Ctrl+F, Ctrl+F7, Ctrl+T rather than implying that they are unique across every command context.
- Hero artwork transition now uses a left-edge transparency mask plus layered green gradients, with separate tablet/mobile adjustments. Original Corel artwork colors are retained.
- Sources: https://product.corel.com/help/CorelDRAW/540111137/Main/EN/Quick-Reference-Card/CorelDRAW-Graphics-Suite-2020-shortcuts.pdf ; https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-Formatting-codes.html ; https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-Zoom-pan-and-scroll.html ; https://community.coreldraw.com/collaborate/w/howto/8/complete-list-of-keyboard-shortcuts
- Validation: JSON 13/111/0 missing Thai; JS syntax passed; shortcut collisions enumerated and annotated; `git diff --check` passed with line-ending warnings.
- Browser visual review remains pending; no screenshot, commit, or GitHub push.

## 2026-12-26 — Product architecture reframed as KeyHub
- The product is now an application-neutral Shortcut Hub; Blender is one selectable library, not the home/default identity.
- The initial page is a hub dashboard that summarizes every registered app and links into the shared shortcut browser.
- The app registry remains the source of truth for the selectable libraries and their independent datasets.
- App-specific colors, artwork, category labels, and shared search/navigation remain inside each library view.
- Returning to the hub is supported through the "All applications" selector option and the KeyHub brand link.
- The hub currently registers Blender, CorelDRAW, and Adobe Illustrator. New applications should be added by registering a separate dataset and app metadata, not by extending Blender-specific navigation.
- Current QA: 1440px hub screenshot reviewed; app card counts and combined total (723) render correctly. Mobile and app-card click-through QA remain pending.
- Follow-up mobile screenshot review at 390px identified narrow card overflow; cards now stack artwork above details on mobile and constrain widths. Mobile visual pass completed after this correction.

## 2026-12-27 update — Popular shortcut coverage

- Added Popular Shortcuts as the first CorelDRAW category with 41 curated Windows shortcuts drawn from the official CorelDRAW Graphics Suite 2020 Quick Reference Card.
- The popular list covers file/document actions, clipboard/editing, grouping, page order, alignment, view/zoom, common toolbox tools, and nudge/navigation.
- Added Thai category label and icon mapping in assets/scripts/scripts.js.
- Current dataset: 14 categories / 152 shortcuts; factory/default CorelDRAW 2020 Windows scope remains unchanged.
- Validation: JSON parse and entry completeness passed. Headless Edge verified the hub cards/counts; CorelDRAW library click-through and popular-category rendering remain NOT VERIFIED. No commit/push.
