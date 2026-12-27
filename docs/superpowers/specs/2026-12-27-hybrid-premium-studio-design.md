# Hybrid Premium Studio — BlenderKeys UI/UX Design

## Intent
Transform the current multi-application shortcut hub into a premium, efficient creative workspace. The primary job is finding and understanding a shortcut quickly, across Blender, CorelDRAW 2020, and Adobe Illustrator.

## Goals
- Establish a distinctive hybrid visual system: dark navigation rail, bright reading workspace, and restrained application-specific accents.
- Make the first screen clearly communicate the three independent shortcut libraries and their current totals.
- Prioritize search as the central workflow, including Thai/English descriptions and key-combination matching already supported by the renderer.
- Improve shortcut scanning: command name, Thai explanation, optional context note, and keycaps should have clear hierarchy.
- Improve navigation, keyboard access, responsive behavior, and visible focus states without adding visual clutter.
- Preserve the existing local-first architecture and cache-refresh behavior.

## Non-goals
- No shortcut dataset expansion or changes to any JSON records.
- No new framework, CSS library, icon package, backend, or external service.
- No publishing, deployment, commit, or push.
- No rewrite of the data-loading/search engine unless a small, necessary UI interaction requires it.

## Anti-goals
- Avoid heavy glassmorphism, excessive blur, oversized gradients, distracting motion, or dense dashboard widgets.
- Avoid hiding essential search controls behind menus or making keycaps smaller to fit more rows.
- Avoid merging the Blender, CorelDRAW, and Illustrator datasets or changing their mappings.

## Approaches considered
1. Dark Creative Studio: immersive dark surfaces and bright app accents. High visual impact, but long shortcut descriptions and Thai text are harder to read.
2. Modern Light Workspace: consistent light surfaces and typography. Strong readability, but weaker creative-studio identity and less distinct navigation.
3. Hybrid Premium Studio (selected): dark sidebar/navigation with a light content canvas, polished white cards, and restrained per-app accents. Balances visual identity with prolonged reading and search use; selected by the user.

## Design direction
- Sidebar: graphite/navy surface, brand mark, compact library label, category navigation with icon/name/count, clear active state, and subdued local-library status.
- Topbar: compact breadcrumb, clear return-to-hub action, application selector, and application documentation link.
- Hub: strong title and concise Thai explanation, total shortcut count, three distinct app cards with app identity, category/shortcut counts, and clear entry actions.
- Library hero: compact app-specific introduction; avoid letting decorative artwork compete with the search task.
- Search: prominent full-width search field, visible slash-key hint, clear action, result count, and concise helper text. Preserve current search matching behavior.
- Category navigation: readable active/hover/focus states, category counts, and predictable scroll-to-category behavior.
- Shortcut cards: bright surfaces, restrained borders/shadows, legible bilingual descriptions, context notes, and consistent keycap rendering.
- Motion: short, subtle transitions only; respect prefers-reduced-motion.

## Application identity
- Blender: warm orange accent.
- CorelDRAW: green accent.
- Adobe Illustrator: purple accent.
- Shared layout, spacing, typography, and interaction tokens remain consistent across apps; only the accent layer changes.

## Responsive and accessibility requirements
- Desktop: persistent sidebar and spacious reading canvas; avoid excessive content width.
- Tablet: reduce horizontal padding and allow topbar controls to wrap without collision.
- Mobile: collapse the sidebar into a compact navigation treatment; keep app selection and search easy to reach; no horizontal page overflow.
- All interactive controls must be keyboard reachable with visible focus.
- Search shortcut "/" must not steal keystrokes while typing in inputs or editable controls; Escape clears search only when search is focused.
- Use semantic labels and accurate expanded/collapsed states; maintain readable contrast and minimum practical touch targets.
- Honor reduced-motion preferences.

## Constraints and implementation boundaries
- Existing stack: vanilla HTML, CSS, and JavaScript.
- Primary UI files: `index.html`, `assets/css/styles.css`, and `assets/scripts/scripts.js` only if behavior changes are necessary.
- Keep `assets/json/apps.json`, all three shortcut datasets, `assets/scripts/cache-refresh.js`, and `sw.js` behavior unchanged.
- Existing worktree already contains modified and untracked project files. Preserve all existing changes; do not reset, clean, checkout, or overwrite unrelated files.
- Do not change the shared dataset schema or application-specific data paths.
- Keep external font loading as currently configured unless the design can be achieved without changing it.

## Acceptance criteria
1. Hub shows all three app libraries with counts sourced from loaded data, not hardcoded values.
2. Switching applications loads the matching independent dataset and applies its accent theme.
3. Search still matches English descriptions, Thai descriptions, key tokens, and category names; clear and empty states remain usable.
4. Category navigation scrolls to the selected category; collapse/expand controls expose correct accessible state.
5. Keyboard search focus and Escape behavior work without interfering with text entry.
6. Desktop, tablet, and mobile layouts remain readable and have no horizontal overflow at 390px width.
7. Focus visibility, reduced-motion support, and semantic labels are verified.
8. Existing shortcut-library and cache-refresh regression tests continue to pass.
9. No dataset, cache-refresh, service-worker, or publishing changes are included.

## Open implementation decisions
The implementer may choose exact spacing, type scale, component proportions, CSS token values, and whether the mobile sidebar becomes a compact top navigation or an off-canvas panel, provided all acceptance criteria and the selected visual direction are met. Prefer the simplest accessible approach compatible with the existing DOM and JavaScript.
