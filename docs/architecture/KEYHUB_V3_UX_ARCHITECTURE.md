# KeyHub V3 — UX Architecture
Status: Draft for user review
Decision: Architecture C — Creative Command Studio
Visual direction: Experimental Studio
Theme: Adaptive (system / light / dark)
Interaction: Playful, purposeful, keyboard-friendly
Scope: UX architecture only; no application implementation authorized

## 1. Product intent
KeyHub V3 is a fast, discoverable command library for Blender, CorelDRAW, and Adobe Illustrator. It should feel like a creative workspace rather than a static reference table. Users must be able to search, browse, switch applications, inspect a shortcut, and copy it without losing their place.

The experience combines two modes:
- **Command mode:** get to a known shortcut with minimal steps.
- **Discovery mode:** explore unfamiliar categories and learn useful shortcuts.

The two modes share one persistent workspace shell; they are not separate applications.

## 2. Design principles
1. Search is globally available, but never the only way to navigate.
2. Application and category navigation remain reachable while browsing results.
3. Every visible control has a clear action and immediate feedback.
4. Motion communicates state, hierarchy, and cause/effect; it is not decoration.
5. Visual personality comes from expressive typography, shape, color, and composition—not clutter.
6. The interface remains readable and efficient during long reference sessions.
7. Existing shortcut content is treated as source data, not redesigned or silently rewritten.
## 3. Information architecture

```text
KeyHub V3
├── Command Center
│   ├── Global Search
│   ├── Application Launchers
│   ├── Continue Exploring
│   └── Discovery Picks
├── Creative Workspace
│   ├── Application Switcher
│   ├── Category Explorer
│   ├── Shortcut Board
│   ├── Shortcut Detail
│   └── Context Actions
├── Discovery
│   ├── Random Shortcut
│   ├── Browse by Category
│   └── Recently Explored
└── Preferences
    ├── Theme
    ├── Keyboard Display
    └── Motion / Accessibility
```

### Persistent global shell
- **Top bar:** KeyHub identity, global search entry, current application context, theme control, preferences.
- **Application rail:** Blender, CorelDRAW, Illustrator; remains available across workspace and discovery.
- **Workspace canvas:** changes content without replacing the global shell.
- **Context panel:** optional shortcut details and related actions; collapsible and non-blocking.
- **Status feedback:** toast/inline status for copy, filter, and navigation actions.

On narrow screens, the application rail becomes a compact switcher and the category explorer becomes a drawer or horizontal, independently scrollable navigator. No essential navigation may require scrolling to the top of the page.
## 4. Primary screens and behavior

### 4.1 Command Center
Purpose: a useful starting point for both known-command lookup and casual exploration.

Content hierarchy:
1. Large command search field with a clear keyboard focus affordance.
2. Three application launch tiles with shortcut counts.
3. Discovery module with a rotating/seeded “Try a shortcut” suggestion.
4. Continue Exploring / recently opened categories (session-local unless persistence is approved).
5. Quick entry to the complete library.

Search behavior:
- Global search searches all three datasets.
- Results identify the source application and category.
- Selecting a result opens its application workspace and focuses the relevant category/entry.
- Empty and no-result states offer a useful next action; never show a blank panel.

### 4.2 Creative Workspace
Purpose: the main working area for browsing and referencing shortcuts.

Desktop composition:
- Left: persistent category explorer with counts and active state.
- Center: searchable shortcut board grouped by category.
- Right: optional detail inspector for the selected shortcut.
- Top of canvas: application identity, local search, result count, and view controls.

Category explorer:
- Remains visible while the center board scrolls.
- Supports category search when the category list is long.
- Shows only categories with visible results when a filter is active, unless the user explicitly selects “show all categories”.
- Selecting a category scrolls the board to its section and updates active state.
- Active category follows the section in view, without fighting manual selection.

Shortcut board:
- Cards prioritize the key combination, then English label and Thai description.
- Category sections can collapse independently; global expand/collapse is secondary.
- Density options may be offered only if they materially improve scanning.
### 4.3 Shortcut Detail
- Opens in the context panel on desktop and a sheet/modal on mobile.
- Shows the shortcut exactly as represented by source data.
- Shows English description, Thai description, and note when present.
- Primary action: copy shortcut.
- Secondary action: copy command name/description.
- Copy feedback names what was copied and confirms success or failure.
- Do not silently substitute an empty string when a shortcut contains icon/image markup; derive readable key text from the existing representation.

### 4.4 Discovery
- “Random shortcut” chooses from valid shortcut entries, not category headings.
- “Explore a category” opens the workspace at that category.
- “Recently explored” is session-local in the first release; persistent history requires separate approval.
- Recommendations must be transparent rules (e.g. popular category, under-explored category, random pick), not pretend to be AI-personalized.

### 4.5 Preferences
- Theme: System / Light / Dark.
- Motion: Full / Reduced; respect OS reduced-motion preference by default.
- Keyboard display: visual keycaps remain consistent with the shortcut data.
- Preferences are local UI state in the first release unless persistence is explicitly approved.

## 5. Core user flows

### Flow A — Find a known shortcut
1. Focus global search from any screen.
2. Type a command name, key, or description.
3. Scan grouped results with application and category context.
4. Select a result to open its workspace location.
5. Copy shortcut; receive explicit success feedback.

### Flow B — Browse an application
1. Select an application from the persistent app rail.
2. Workspace loads the application dataset.
3. Select a category from the always-reachable explorer.
4. Scan cards; optionally open detail.
5. Switch category or application without returning to the top or home.

### Flow C — Discover something new
1. Open Discovery or use the Command Center module.
2. Choose a random shortcut or category suggestion.
3. Preview the key and its explanation.
4. Open it in the workspace and continue browsing.
### Flow D — Switch application mid-task
1. Use the persistent application rail/switcher.
2. Preserve the global search query only when it is relevant to the destination.
3. Reset application-specific category selection when switching datasets.
4. Keep the user in the equivalent workspace mode; do not send them to the home screen.

## 6. Interaction and motion language
Playful means responsive and expressive, not noisy.

Approved interaction patterns:
- Keycaps have a subtle press/raise response on hover and activation.
- Cards use restrained lift, border, or accent changes to show focus/selection.
- Category changes animate the active marker and scroll position, not the entire page.
- Discovery can use a short shuffle/reveal transition with a reduced-motion alternative.
- Copy action gives immediate button feedback and a concise toast.
- Search results update promptly; avoid animated delays that slow lookup.
- Use consistent easing and short durations; avoid perpetual motion, parallax, and distracting background effects.

Every interaction must support pointer, keyboard, and touch where applicable. Focus must remain visible.

## 7. Adaptive visual system

### Direction
Experimental Studio: expressive, high-contrast, editorial, and tool-like. Use a controlled accent palette with a neutral foundation so the interface remains legible in long sessions.

### Theme behavior
- System follows the operating system preference.
- Light and Dark are explicit overrides.
- All surfaces, borders, text, muted states, shadows, focus rings, and keycaps must have paired theme tokens.
- Theme changes apply immediately without page reload.
- Avoid hard-coded colors in components; use semantic design tokens.

### Visual hierarchy
- Strong display typography for application identity and section titles.
- Compact, readable typography for shortcut metadata.
- Key combinations are the strongest element on shortcut cards.
- Thai and Latin text must share a compatible typographic rhythm and line-height.
- Color must not be the only indicator of active, selected, copied, or disabled states.
## 8. Responsive behavior

### Wide desktop
- Full application rail, category explorer, board, and optional detail inspector.
- Keep the center board as the primary visual focus.
- Limit excessive content width to preserve scanability.

### Compact desktop / tablet
- Application rail becomes compact.
- Detail inspector overlays or collapses.
- Category explorer can collapse but remains one action away.

### Mobile
- Single primary content column.
- Application switcher remains at the top.
- Category navigation opens as a drawer or horizontal category strip with independent scrolling.
- Shortcut detail uses a bottom sheet or full-screen panel.
- Touch targets meet comfortable sizing; no hover-only actions.

## 9. Data and application architecture

### Source of truth
Keep existing data files read-only:
- `assets/json/apps.json`
- `assets/json/shortcuts.json` (Blender)
- `assets/json/coreldraw.json`
- `assets/json/illustrator.json`

Audit baseline: 443 Blender shortcuts, 157 CorelDRAW shortcuts, 261 Illustrator shortcuts; 861 total. Blender source includes 22 non-shortcut header records which must not be counted or rendered as shortcut cards.

### Proposed V3 layers
1. **Data adapter:** loads existing JSON and normalizes records for display without mutating source objects.
2. **Search/index layer:** creates searchable text fields and application/category references.
3. **Navigation state:** current screen, app, category, query, selected shortcut, and filters.
4. **Presentation layer:** shell, workspace, category explorer, cards, inspector, discovery.
5. **Preference layer:** theme and motion settings; persistence decision deferred.

The adapter must preserve original shortcut key parts, English/Thai descriptions, and notes. Any icon-to-text conversion is a presentation concern, not a data rewrite.
## 10. State and URL model
Suggested navigable state:
- `view`: command | workspace | discovery
- `app`: blender | coreldraw | illustrator
- `category`: stable category identifier or source category key
- `q`: search query
- `shortcut`: optional selected shortcut identifier

Deep links should restore the relevant application, category, and query. Avoid index-based category addressing because ordering or filtering may change. A shortcut identifier should be derived deterministically from app + category + source position/key content without writing IDs back into JSON.

## 11. Accessibility and usability requirements
- Full keyboard navigation and visible focus.
- Global search has a discoverable shortcut; avoid intercepting typing in editable controls.
- Escape closes overlays and returns focus to the invoking control.
- Screen-reader labels for icon-only buttons and copy actions.
- WCAG AA contrast target for normal text and interactive states.
- Reduced-motion mode disables non-essential transitions.
- Do not communicate copy success, active category, or selected app by color alone.
- Empty, loading, error, and no-results states must be designed.
## 12. Acceptance criteria for the UX prototype
The interactive prototype is ready for review when:
1. A user can switch applications from any workspace state without returning home.
2. Category navigation remains reachable while the shortcut board scrolls.
3. Global search returns results across all three applications with clear source context.
4. Selecting a search result opens its correct app/category location.
5. Shortcut cards clearly distinguish key combination, English label, Thai explanation, and optional note.
6. Copy shortcut and copy description are separate, meaningful actions with success/failure feedback.
7. Random discovery never selects a Blender header record.
8. System / Light / Dark themes work across all screen regions.
9. Mobile category navigation and detail inspection are usable without hover.
10. Reduced-motion mode removes non-essential motion.
11. The prototype uses the existing JSON without changing it.
12. V1 and V2 remain untouched.

## 13. Delivery phases after UX approval
1. **Design system:** tokens, typography, spacing, responsive grid, keycap and card components.
2. **Static shell:** responsive global shell and screen hierarchy using representative data.
3. **Interactive prototype:** navigation, search, category switching, detail panel, copy feedback, discovery.
4. **Data integration:** read-only adapter for the three existing shortcut datasets.
5. **QA:** desktop/tablet/mobile, keyboard accessibility, theme contrast, search correctness, clipboard behavior, regression and dataset immutability.

Do not begin implementation until the user approves this UX architecture and a separate visual prototype direction.

## 14. Explicit non-goals / decisions deferred
- No edits to V1, V2, or existing JSON.
- No backend, account system, cloud sync, or user profiles.
- No persistent favorites/history until separately approved.
- No AI recommendations or generated shortcut descriptions.
- No new framework/dependency decision until the implementation plan.
- No data cleanup or shortcut correction bundled into the redesign.

## 15. Review checklist
- [ ] Approve the global shell and persistent navigation.
- [ ] Approve the Command Center / Workspace / Discovery screen model.
- [ ] Approve category explorer and shortcut detail behavior.
- [ ] Approve the playful interaction level and reduced-motion behavior.
- [ ] Approve adaptive theme behavior.
- [ ] Approve the read-only JSON integration boundary.
- [ ] Approve the acceptance criteria before prototype implementation.
