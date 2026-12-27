# KeyHub V3 — Visual Direction
Status: Proposal for user review
Product architecture: Creative Command Studio
Visual direction: Experimental Studio
Theme model: Adaptive — System / Light / Dark
Interaction model: Playful, purposeful, keyboard-first

## 1. Design thesis
Build a creative command instrument, not another editorial catalogue. The interface should feel precise and tactile: a persistent control rail, a high-visibility command surface, modular shortcut tiles, and an inspector that behaves like a tool panel. Visual energy comes from typography, asymmetry, app accents, and responsive controls—not blur, decorative gradients, or excessive animation.

V3 must look and behave materially different from the V2 Editorial Creative Library. V2 remains intact and independently usable.

## 2. Visual language
- Base: graphite/ink structure with warm neutral work surfaces; dark mode inverts surface hierarchy without lowering contrast.
- Signature accent: vivid studio-lime for global actions and active system states; never use it as the sole state indicator.
- Application accents: Blender orange, CorelDRAW green, Illustrator violet. Use these as identity markers, not full-page color washes.
- Typography: expressive display face for screen titles; compact sans for controls and metadata; compatible Thai font with generous line-height.
- Geometry: purposeful mix of squared instrument panels and softly rounded shortcut tiles. Avoid pill-shaped controls everywhere.
- Texture: sparse fine rules, indexed labels, and tiny technical annotations. No noisy grids behind body copy.
- Depth: solid surface contrast and restrained shadows; no heavy glassmorphism or overlapping blur.

## 3. Layout system
### Desktop
- Persistent left application rail with brand, three apps, and primary destinations.
- Global command bar at the top of the content region; search remains reachable on every screen.
- Workspace uses a 12-column grid: category explorer, shortcut board, and optional detail inspector.
- The shortcut board owns its scroll container. Category navigation stays sticky and independently usable.
- Detail inspector is non-blocking and can collapse without changing the selected result.
### Tablet
- Compact application rail; category explorer becomes a drawer or narrow dock.
- Detail inspector overlays or collapses; the board remains the primary region.
- Controls wrap deliberately; no horizontal page overflow.
### Mobile
- One content column with persistent compact app switcher.
- Category explorer opens as a searchable drawer or horizontal independently scrollable strip.
- Detail uses a bottom sheet/full-screen panel.
- Touch targets remain practical; no hover-only actions.

## 4. Screen composition
### Command Center
- Large command search with Ctrl/⌘+K and / hints.
- Three application launch modules with live shortcut/category totals.
- A small Try a command discovery feature and a clear path into the full library.
- Recent exploration stays session-local; do not add persistent history or accounts.
### Creative Workspace
- Application identity and local result context at the top.
- Persistent category explorer with category counts and visible active state.
- Shortcut board cards show key combination first, English command second, Thai explanation third, optional note last.
- Inspector shows the exact source record and meaningful actions.
### Discovery
- Random valid shortcut and browse-by-category actions.
- Random selection excludes Blender header records and empty entries.
- Recommendations are deterministic and transparent, not described as AI-personalized.
### Preferences
- System / Light / Dark theme.
- Full / Reduced motion; default respects OS preference.
- First release preferences remain in-memory/session-local unless persistence is separately approved.

## 5. Interaction principles
- Search updates immediately; no artificial delay.
- App switching preserves the current screen mode and never forces a trip to Command Center.
- Category selection scrolls only the board, not the whole page.
- Active category follows scroll position but does not override deliberate manual navigation.
- Shortcut copy and description copy are distinct, clearly named actions.
- Copy feedback reports actual success or failure; never display success before clipboard confirmation.
- Keycaps respond with a subtle press state; transitions are short and disabled in reduced-motion mode.
- Escape closes overlays and restores focus to the invoking control.

## 6. Color and theme tokens
Define semantic tokens rather than hard-coded component colors:
- --surface-canvas, --surface-panel, --surface-raised
- --text-primary, --text-secondary, --text-muted
- --border-subtle, --border-strong
- --accent-global, --accent-app
- --state-success, --state-warning, --focus-ring
- --keycap-face, --keycap-edge, --keycap-text

System theme follows prefers-color-scheme; explicit Light/Dark overrides it. Theme changes apply without reload. Every state must remain distinguishable without color alone.

## 7. Data and technical boundaries
- New entry point: v3/; do not repurpose or overwrite V1 root files or V2.
- Vanilla HTML, CSS, and JavaScript modules; no new framework or dependency in the prototype.
- Read existing assets/json/apps.json and the three independent datasets directly.
- Treat all JSON files as immutable source data. Normalize records in memory only.
- Blender's 22 header records are not valid shortcut entries and must not enter counts, search results, or random discovery.
- Do not add persistent history, favorites, accounts, cloud sync, or generated shortcut content.

## 8. Acceptance review
1. V3 has a separate route and does not alter V1 or V2.
2. The first screen and workspace have a distinct visual identity from V2.
3. App switching works from every V3 view.
4. Category navigation remains reachable during board scrolling.
5. Global search spans all apps and opens the correct app/category/record.
6. Copy shortcut and copy description are distinct and report real outcomes.
7. System/Light/Dark themes cover all surfaces and controls.
8. Reduced motion is respected.
9. Responsive layouts work at desktop, tablet, and mobile widths without horizontal overflow.
10. Existing JSON files remain byte-for-byte unchanged.