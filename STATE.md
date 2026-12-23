# AlgoPlay Project State

Last updated: 2026-12-23 (Standard C++ STL snippets on normal pages + manual C++ on Using Array / Circular / Sorting pages).

## 1. File Trees

### `src/`
```text
src/
├── App.jsx
├── index.css
├── main.jsx
├── components/
│   ├── .gitkeep
│   ├── AppBackground.jsx
│   ├── array/
│   │   ├── ArrayWorkspace.jsx
│   │   └── OperationInput.jsx
│   ├── layout/
│   │   └── AppNavbar.jsx
│   ├── linked-list/
│   │   ├── LinkedListInput.jsx
│   │   └── LinkedListWorkspace.jsx
│   ├── queue/
│   │   ├── QueueInput.jsx
│   │   └── QueueWorkspace.jsx
│   ├── simulation/
│   │   ├── CodePanel.jsx
│   │   ├── PlaybackControls.jsx
│   │   ├── TopicQuiz.jsx
│   │   └── WorkspaceLayout.jsx
│   ├── stack/
│   │   ├── StackInput.jsx
│   │   └── StackWorkspace.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── GlassCard.jsx
│       ├── GlassFilterDefs.jsx
│       ├── IconButton.jsx
│       ├── IconTile.jsx
│       ├── LiquidGlass.jsx
│       ├── NavPill.jsx
│       ├── SegmentedTabs.jsx
│       ├── Tag.jsx
│       ├── TextInput.jsx
│       └── index.js
├── data/
│   ├── arrayQuiz.js
│   ├── arrayTopicsConfig.js
│   ├── catalog.js
│   ├── codeSnippets.js
│   ├── linkedListQuiz.js
│   ├── queueQuiz.js
│   └── stackQuiz.js
├── engine/
│   ├── arraySteps.js
│   ├── arraySteps.test.js
│   ├── codeExecutionTrace.test.js
│   ├── linkedListSteps.js
│   ├── linkedListSteps.test.js
│   ├── queueSteps.js
│   ├── queueSteps.test.js
│   ├── searchSteps.js
│   ├── searchSteps.test.js
│   ├── sortSteps.js
│   ├── sortSteps.test.js
│   ├── stackSteps.js
│   └── stackSteps.test.js
├── hooks/
│   ├── useDocumentTitle.js
│   └── useSimulation.js
├── pages/
│   ├── .gitkeep
│   └── StyleguidePage.jsx
├── services/
│   └── .gitkeep
├── styles/
│   ├── .gitkeep
│   └── glass.css
├── utils/
│   ├── arrayValidation.js
│   ├── arrayValidation.test.js
│   ├── catalogUtils.js
│   ├── catalogUtils.test.js
│   ├── glassMode.js
│   ├── stackValidation.js
│   └── stackValidation.test.js
└── visualizers/
    ├── ArrayVisualizer.jsx
    ├── LinkedListVisualizer.jsx
    ├── QueueVisualizer.jsx
    └── StackVisualizer.jsx
```

### `.agents/skills/` (depth 2)
```text
.agents/skills/
├── algoplay-conventions/
│   └── SKILL.md
├── algoplay-glass-design/
│   └── SKILL.md
└── impeccable/
    ├── SKILL.md
    ├── agents/
    │   ├── impeccable_asset_producer.toml
    │   ├── impeccable_documenter.toml
    │   ├── impeccable_finish_reviewer.toml
    │   ├── impeccable_manual_edit_applier.toml
    │   ├── impeccable_motion_reviewer.toml
    │   └── openai.yaml
    ├── reference/
    │   ├── degraded/
    │   └── (40+ playbook/reference .md files: adapt, audit, craft, critique, polish, etc.)
    └── scripts/
        ├── data/
        ├── VERSION
        ├── command-metadata.json
        ├── engine-checksums.txt
        ├── impeccable
        ├── impeccable.cmd
        ├── live-browser-dom.js
        ├── live-browser-ignores.js
        ├── live-browser-session.js
        ├── live-browser.js
        └── modern-screenshot.umd.js
```

### `design-reference/`
- **`design-reference/` (singular): MISSING.**
- **`design-references/` (plural): EXISTS**, containing:
  - `admin-portal.html`
  - `dashboard-home.html`
  - `quiz-arena.html`
  - `visualization-workspace.html`
  - `workspace-layout.png`

## 2. Git History & Status

### `git log --oneline -n 20`
```text
cbe4eab checkpoint before continuing
133216b Polish navbar sliding liquid-glass lens with hover pill and glint sweep
9c79ea6 Redesign navbar as floating liquid-glass capsule with sliding active pill
e9adab2 Add SVG liquid glass refraction for navbar and dock with dev tuning panel
49e6606 Rework glass design system, swap fonts, install Impeccable skill, fix audit issues
615930a Add design tokens, glass styles, UI primitives, and /styleguide
3be7bf3 Initial AlgoPlay project setup and agent skills
```

### `git status`
```text
On branch main
nothing to commit, working tree clean
```
*(Note: after this audit creates `STATE.md` and updates `.agents/skills/algoplay-conventions/SKILL.md`, those two files will be untracked/modified until committed.)*

## 3. Installed Dependencies (`package.json`, names only)

### `dependencies`
- `@fontsource/fraunces`
- `@fontsource/instrument-sans`
- `@fontsource/jetbrains-mono`
- `@tailwindcss/vite`
- `lucide-react`
- `motion`
- `react`
- `react-dom`
- `react-router-dom`
- `tailwindcss`

### `devDependencies`
- `@types/react`
- `@types/react-dom`
- `@vitejs/plugin-react`
- `oxlint`
- `vite`
- `vitest`

## 4. Skills in `.agents/skills/`

| Skill | One-line description | Version status |
| --- | --- | --- |
| `algoplay-conventions` | Project rules for AlgoPlay: stack, layer separation, semantic colors, data rules, and beginner working style. | **Changed** — initial Prompt 1 file, plus this audit adds the `STATE.md` rule to `Working style:`. |
| `algoplay-glass-design` | Visual design system: cream paper, ink linework, restrained frosted glass, performance rules, and SVG liquid glass for navbar/dock. | **Changed** — overwritten in Prompt 2B (performance rework) and appended in Prompt 2C (liquid glass section + tuned defaults). |
| `impeccable` | Frontend design, critique, audit, polish, typography, color, motion, and accessibility skill (`v4.13.16`). | **Installed external bundle** — copied unmodified from `github.com/pbakaus/impeccable` (`.agents/skills/impeccable/`) in Prompt 2B. |

## 5. Routes, Pages & UI Components

### Utilities (`src/utils/`)
- `glassMode.js` (`DEFAULT_GLASS_FILTER`, `detectGlassMode`).
- `catalogUtils.js` (`getItemPath`, `getCategory`, `getGroup`, `getItem`, `flattenItems`, `searchItems`, `countAvailable`, `getNeighbors`, `resolveLegacyTopic`).
- `catalogUtils.test.js` (21 passing Vitest unit tests).

### Data & Services (`src/data/`, `src/services/`)
- `src/data/catalog.js` (6 categories -> groups -> 71 topics: 40 available, 31 soon; all `built: false`, exact complexities, null for soon/unspecified).
- `src/services/mockApi.js` (`getQuizStats()` returning placeholder `{ questionCount: 48, topicCount }` computed from `catalog.js`).

### Pages (`src/pages/`)
- `HomePage.jsx` (asymmetric hero with `CatalogSearch` dropdown and `LiveStackPreview`, Section `01 Pick a structure` with 6 category cards using `countAvailable`, Section `02 Test yourself` using `getQuizStats()`).
- `CategoryPage.jsx` (breadcrumb `Home / Category`, section number, serif title, description, grouped sections with `TopicPill` links and Soon pills, 404 fallback for unknown category).
- `TopicPage.jsx` (breadcrumb `Home / Category / Group / Topic`, serif title, description, complexity panel with `—` fallback for null, grid-paper stage panel checking `built`, coming-soon state, `getNeighbors` prev/next available links inside group, and `More in this group` `TopicPill` row).
- `QuizPage.jsx` (`PageHeader` + fake-glass placeholder panel using `getQuizStats()`).
- `AdminPage.jsx` (`PageHeader` + fake-glass placeholder panel).
- `StyleguidePage.jsx`.
- `NotFoundPage.jsx` (`PageHeader` + fake-glass 404 panel with link back to `/`).

### Shared Components (`src/components/`)
- `AppBackground.jsx` (single static paper + radial gradient + faint grid layer).
- `CatalogSearch.jsx` (hero combobox searching `catalogUtils.searchItems` with top-8 dropdown, keyboard navigation, muted non-clickable Soon items, and empty state).
- `CategoryPopover.jsx` (fake-glass anchored popover with edge alignment, flip-above, notch, inner scroll fades, focus trap, Escape/outside/scroll/route close, and mobile bottom sheet).
- `TopicPill.jsx` (reusable pill link for available topics and muted aria-disabled Soon pill).
- `LiveStackPreview.jsx` (looping stack push 7/12/18 preview; static under `prefers-reduced-motion`).
- `PageHeader.jsx` (shared section number, serif title, and description header).
- `TopicCard.jsx` (reusable fake-glass link card for available topics; muted non-clickable `Soon` card for coming-soon topics).

### Routes (`src/App.jsx`, nested under `AppShell`)
- `/` → `src/pages/HomePage.jsx` (stub).
- `/topics/:category` → `src/pages/CategoryPage.jsx` (stub).
- `/visualize/:category/:group/:item` → `src/pages/TopicPage.jsx`.
- `/visualize/:topic` → `LegacyTopicRedirect` (redirects via `resolveLegacyTopic`, 404 when unknown).
- `/quiz` → `src/pages/QuizPage.jsx` (stub).
- `/admin` → `src/pages/AdminPage.jsx` (stub).
- `/styleguide` → `src/pages/StyleguidePage.jsx`.
- `*` → `src/pages/NotFoundPage.jsx` (stub).

### Hooks (`src/hooks/`)
- `useDocumentTitle.js` (sets `document.title` per route).

### Layout Components (`src/components/layout/`)
- `PageContainer.jsx` (shared centered container: `max-width: var(--content-max)` = `1280px`, `padding-inline: var(--page-gutter)` = `16px` mobile / `24px` desktop; vertical rhythm `--section-gap` = `48px` mobile / `72px` desktop via `.section-stack`).
- `AppShell.jsx` (skip link, single root `GlassFilterDefs`, `AppBackground`, `AppNavbar`, `Outlet`, quiet footer inside `PageContainer`).
- `AppNavbar.jsx` (floating liquid-glass capsule navbar matching `PageContainer` content box width; Topics also active on `/topics/*`, Visualizer also active on `/visualize/*`).
- `ScrollToTop.jsx` (scrolls window to top before paint on route pathname changes unless navigating to a URL hash).

### UI Components (`src/components/ui/`)
- `Button.jsx`
- `GlassCard.jsx` (renders fake-glass `.panel`, zero `backdrop-filter`)
- `GlassFilterDefs.jsx` (single hidden root `<svg>` defining `#algoplay-glass` and `#algoplay-grad-*`)
- `GlassPillContent.jsx` (shared sliding active lens, hover pill, glint sweep, and icon tile animation used by `AppNavbar` and `SegmentedTabs`)
- `IconButton.jsx`
- `IconTile.jsx` (gradient glyph stroke + top-left specular highlight, zero `backdrop-filter`)
- `LiquidGlass.jsx` (4-layer SVG refraction / blur-fallback wrapper for navbar and dock only)
- `NavPill.jsx`
- `SegmentedTabs.jsx` (fake-glass capsule tabs matching `AppNavbar`: no `backdrop-filter`, `fullWidth` prop spreads tabs evenly across full container width above `900px` and scrolls horizontally with soft fade edges below `900px`, active tab scrolls into view, arrow/Home/End keyboard navigation, reduced-motion support)
- `Tag.jsx`
- `TextInput.jsx`
- `index.js` (barrel export)

## 6. Prompt Progress Table

| Step | Status | Evidence (files) |
| --- | --- | --- |
| Prompt 1 — Setup and skills | **Done** | `package.json`, `vite.config.js`, `index.html`, `src/{pages,components,engine,visualizers,hooks,data,services,styles}/.gitkeep`, `.agents/skills/algoplay-conventions/SKILL.md`, `.agents/skills/algoplay-glass-design/SKILL.md`, commit `3be7bf3`. |
| Prompt 2 — Design tokens, `glass.css`, `AppBackground`, UI components, `/styleguide` with contrast table | **Done** | `src/index.css`, `src/styles/glass.css`, `src/components/AppBackground.jsx`, `src/components/ui/*.jsx`, `src/pages/StyleguidePage.jsx`, commit `615930a`. |
| Prompt 2B — Performance rework, Impeccable installed, font swap, icon tiles | **Done** | `.agents/skills/algoplay-glass-design/SKILL.md`, `.agents/skills/impeccable/`, `src/components/AppBackground.jsx`, `src/styles/glass.css`, `src/main.jsx`, `src/index.css`, `src/components/ui/IconTile.jsx`, `src/components/ui/GlassCard.jsx`, `src/pages/StyleguidePage.jsx`, `package.json` (`fraunces`, `instrument-sans`, `jetbrains-mono`), commit `49e6606`. |
| Prompt 2C — SVG liquid glass navbar and dock, filter defs, Chromium detection, slider panel | **Done** | `src/components/ui/GlassFilterDefs.jsx`, `src/components/ui/LiquidGlass.jsx`, `src/utils/glassMode.js`, `src/components/ui/IconTile.jsx`, `src/styles/glass.css`, `src/App.jsx`, `src/pages/StyleguidePage.jsx`, `.agents/skills/algoplay-glass-design/SKILL.md`, commit `e9adab2`. *(Scroll smoothness & slider values were not visually benchmarked in live Chrome during the session because Chrome remote debugging was unavailable.)* |

## 7. Extras Not in Prompts 1–2C

- **Floating capsule navbar redesign & sliding glass lens polish** (commits `9c79ea6`, `133216b`): pill-shaped navbar with `motion` `layoutId` sliding translucent droplet, cursor-following hover pill, diagonal light glint sweep, sculpted logo badge, and dark obsidian `Open Lab` CTA button in `src/pages/StyleguidePage.jsx` and `src/styles/glass.css`.
- **Extra checkpoint commit**: `cbe4eab checkpoint before continuing`.
- **Extra folder**: `src/utils/` (created to hold `glassMode.js` and `DEFAULT_GLASS_FILTER`).
- **Package rename**: installed `motion` (current official package for Framer Motion; import from `motion/react`) rather than legacy `framer-motion`.
- **Lint config update**: `.oxlintrc.json` adds `"ignorePatterns": [".agents/**"]` so vendored Impeccable scripts do not trigger lint warnings.
- **Extra cleanup (done):** removed unused Vite template files (`src/App.css`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, `public/icons.svg`), changed `package.json` `test` script to `"vitest run"`, and added `.env` and `desktop.ini` to `.gitignore`. Kept `public/favicon.svg` (used in `index.html`).

## 8. Interactive Element Audit (Step 2 — BEFORE → AFTER)

*Excluded (FINAL, untouched): `AppNavbar.jsx`, `SegmentedTabs.jsx`, `GlassPillContent.jsx`, and `.ui-lift` definition kept exclusively for `AppNavbar` `Open Lab`.*

| Element type | File(s) | BEFORE | AFTER |
| --- | --- | --- | --- |
| Category cards | `HomePage.jsx` | `group-hover:-translate-y-0.5`, `group-hover:text-cobalt-text`, arrow slide `translate-x-0.5`, cobalt open outline | `.glass-interactive-group` + `.glass-interactive` on `GlassCard`, `.is-open` uses white flare + neutral shadow, cobalt focus ring only on `:focus-visible` |
| Topic cards | `TopicCard.jsx` | `GlassCard interactive` (`ui-lift`), `group-hover:text-cobalt-text`, arrow slide | `.glass-interactive-group` + `.glass-interactive` on `GlassCard`; neutral hover flare, no lift/blue |
| Topic / popover pills | `TopicPill.jsx` | `ui-lift`, `hover:bg-white`, `hover:border-cobalt/45`, `hover:text-cobalt-text`, arrow slide | `.glass-interactive` on available pills; `Soon` pills keep dashed border, `cursor-not-allowed`, no veil/scale |
| Popover `View all` & `All {category}` links | `CategoryPopover.jsx`, `TopicPage.jsx` | `text-cobalt-text hover:underline` | `.glass-interactive rounded-full px-2.5 py-1.5 text-ink` |
| Hero search box & inputs | `TextInput.jsx`, `CatalogSearch.jsx` | Plain white input border, `hover:bg-white/90` dropdown rows, cobalt tint active highlight, arrow slide | `.glass-interactive` wrapper around transparent `<input>` with `has-[input:focus-visible]` cobalt outline; `.glass-interactive` on available dropdown rows (`is-hover` for arrow-key selection); `Soon` rows unstyled/disabled |
| Primary filled blue CTAs (`Open Visualizer`, `Go to Topics`, primary `Button`/`IconButton`) | `HomePage.jsx`, `NotFoundPage.jsx`, `Button.jsx`, `IconButton.jsx` | `ui-lift bg-cobalt text-white border-cobalt` (hover 16% white would drop contrast to 3.89:1) | `.glass-interactive .glass-interactive-strong bg-cobalt-text text-white border-cobalt-text` (hover 4.84:1, press 9.02:1) |
| Secondary / ghost buttons, `Open Quiz Arena`, `Back to ...` links | `Button.jsx`, `IconButton.jsx`, `HomePage.jsx`, `AdminPage.jsx`, `QuizPage.jsx`, `TopicPage.jsx` | `ui-lift`, `hover:bg-white/60` (ghost) | `.glass-interactive` |
| `NavPill` | `NavPill.jsx` | `ui-lift`, `hover:bg-white/60`, active cobalt text | `.glass-interactive`, active `text-ink` neutral border |
| Previous / Next topic cards | `TopicPage.jsx` | `ui-lift`, `hover:bg-white/85`, `hover:border-control-border`, `group-hover:text-cobalt-text`, arrow slides | `.glass-interactive` |
| Breadcrumb links | `CategoryPage.jsx`, `TopicPage.jsx` | `hover:text-ink transition-colors` | `.glass-interactive rounded px-1.5 py-0.5 -mx-1.5` |
| Footer links | `AppShell.jsx` | `hover:text-ink transition-colors` | `.glass-interactive rounded px-2 py-1 -mx-2` |
| Styleguide samples | `StyleguidePage.jsx` | Inherited `ui-lift` via `Button`, `IconButton`, `GlassCard`, `TextInput` | Automatically updated via shared primitives (Step 3 adds dedicated `Interaction states` section) |

## 9. Build & Test Results

- **`npm run lint`:** **PASS** (0 warnings, 0 errors after adding missing `Layers` import in `StyleguidePage.jsx`).
- **`npx vitest run` (`npm run test`):** **PASS** (1 test file, 21 passed).
- **`npm run build`:** **PASS** (clean Vite production build).
- **`AppNavbar.jsx`, `SegmentedTabs.jsx`, `GlassPillContent.jsx`:** **UNCHANGED** (`git diff df0810f` returned empty).
- **Elements that could not take `.glass-interactive` directly:**
  - Native `<input>` in `TextInput.jsx` (void element cannot render `::before`/`::after` pseudo-elements) → wrapped in a `.glass-interactive` container with a transparent `<input>` and `has-[input:focus-visible]` cobalt outline.
  - Native `<input type="range">` scrubber in `StyleguidePage.jsx` demo playback dock (replaced range track/thumb control) → left as native `accent-cobalt` range input.
  - Stretched overlay `<button>` inside `HomePage.jsx` category cards → visual `.glass-interactive` lives on `<GlassCard>` driven by `.glass-interactive-group` on `<article>`, and focus ring uses `:has(button:focus-visible)`.
  - Plain text links inside paragraphs: none currently exist outside UI controls/nav; global `a:focus-visible` uses `2px solid #2563EB` with `3px` offset.
- **Hover/press contrast verification (Node calculation):**
  - White surface pressed (`rgba(15,23,42,0.06)`): `#0F172A` **15.82:1**, `#475569` **6.71:1**, `#1D4ED8` **5.94:1**.
  - Cobalt-text primary button (`#1D4ED8`): rest **6.70:1**, hover (`16% white`) **4.84:1**, press (`20% black`) **9.02:1** *(changed from `#2563EB` which dropped to 3.89:1 under 16% white veil)*.
  - Dark button (`#0F172A`): hover (`16% white`) **11.04:1**, press (`20% black`) **18.66:1**.
- **Live Chrome DevTools check (device-mode tap, reduced-motion, keyboard focus):** **Pending manual check** — Chrome remote debugging (`DevToolsActivePort`) was unavailable in this session.

## 10. Array Operations Visualizers (Done)

- **Engine (`src/engine/arraySteps.js`, `src/engine/arraySteps.test.js`)**: Pure step-generating functions `accessSteps`, `insertSteps`, `deleteSteps`, `traverseSteps` returning immutable `{ array, size, highlights, labels, note, line }` snapshots.
- **Simulation Hook (`src/hooks/useSimulation.js`)**: Reusable playback controller (`index`, `play`, `pause`, `next`, `previous`, `reset`, `jumpTo`, `speed` 0.5x/1x/2x), reduced-motion autoplay guard, and timer cleanup on unmount.
- **Visualizer & Workspace (`src/visualizers/ArrayVisualizer.jsx`, `src/components/array/*`)**: Single-step renderer with semantic colors + icon/text labels and empty-array state, `SegmentedTabs` operation switching, demo -> your turn -> custom run -> C++ code line highlighting -> inline 3-question `TopicQuiz`, and input validation (`src/utils/arrayValidation.js`, capacity 10, typed limit 8, result carry-forward).
- **Catalog & TopicPage (`src/data/catalog.js`, `src/pages/TopicPage.jsx`)**: Marked `array/operations/{access,insert,delete,traverse}` as `built: true` and mounted `<ArrayWorkspace key={item.id} />` inside the stage card.
- **What is next**: Build Stack, Queue, Linked List, Tree, and Graph engines and visualizers, plus the full `/quiz` arena.

## 11. Array Searching & Sorting Visualizers (Done)

- **Search & Sort Engines (`src/engine/searchSteps.js`, `src/engine/sortSteps.js`, plus `.test.js`)**: Pure step-generating functions (`linearSearchSteps`, `binarySearchSteps`, `bubbleSortSteps`, `selectionSortSteps`, `insertionSortSteps`, `mergeSortSteps`, `quickSortSteps`) matching the exact C++ control flow, tracking comparisons/swaps/writes and stable element `ids` across duplicates.
- **Unified Topic Config & Validation (`src/data/arrayTopicsConfig.js`, `src/utils/arrayValidation.js`)**: Single config-driven `ArrayWorkspace.jsx` supporting all 11 Array topics (`operations`, `searching`, `sorting`), group-scoped `SegmentedTabs`, `OperationInput` target/array-only modes, and Binary Search unsorted guard with `"Sort my array"` action.
- **Visualizer Enhancements (`src/visualizers/ArrayVisualizer.jsx`)**: Renders pointer badges, dimmed ruled-out cells, Insertion Sort's lifted `key` card, Merge Sort's `temp[]` buffer row, active ranges, comparison/swap/write counters, and stable layout animations for duplicate elements.
- **Catalog & TopicPage (`src/data/catalog.js`, `src/pages/TopicPage.jsx`)**: Set `built: true` for all 7 Searching/Sorting items and mounted `ArrayWorkspace` for built `array`, `search`, and `sort` engines.

## 12. Stack Visualizers (Done)

- **Shared Simulation Controls (`src/components/simulation/{PlaybackControls,CodePanel,TopicQuiz}.jsx`)**: Moved out of `components/array/` without duplicating; `CodePanel` now takes a `topic` prop (`array` or `stack`).
- **Engine & Validation (`src/engine/stackSteps.js`, `src/engine/stackSteps.test.js`, `src/utils/stackValidation.js`, `src/utils/stackValidation.test.js`)**: Pure step generators for `push`, `pop`, `peek`, `isEmpty`, `isFull`, and demo sequences with capacity `5`, overflow/underflow lesson steps, and `line` keys matching `src/data/codeSnippets.js`.
- **Visualizer & Workspace (`src/visualizers/StackVisualizer.jsx`, `src/components/stack/{StackInput,StackWorkspace}.jsx`, `src/data/stackQuiz.js`)**: Bottom-to-top vertical stack slots with `TOP` pointer, dashed empty slots, side-by-side `data[CAPACITY]` view on `using-array`, persistent stack between user runs, `Reset stack`, and 3-question inline quizzes.
- **Catalog & TopicPage (`src/data/catalog.js`, `src/pages/TopicPage.jsx`)**: Set `built: true` for `push-pop`, `peek`, `is-empty`, `is-full`, and `using-array` only, leaving `postfix`, `prefix`, and `using-linked-list` as `soon`.
- **What is next**: Build Queue, Linked List, Tree, and Graph visualizers, plus the full `/quiz` arena.

## 13. Queue Visualizers (Done)

- **Engine (`src/engine/queueSteps.js`, `src/engine/queueSteps.test.js`)**: Pure step generators for `LinearQueue` (`enqueue`, `dequeue` with empty reset, `peekFront`, `isEmpty`, `isFull`) and `CircularQueue` (`enqueue`/`dequeue` modulo wrap-around with `count`), capacity `5`, overflow/underflow lesson steps, and linear false-full `showCircularLink` hint.
- **Visualizer & Workspace (`src/visualizers/QueueVisualizer.jsx`, `src/components/queue/{QueueInput,QueueWorkspace}.jsx`, `src/data/queueQuiz.js`, `src/data/codeSnippets.js`)**: Horizontal 5-slot queue with `FRONT`/`REAR` labels, dimmed dequeued linear slots, circular wrap-around pill indicator, `data[CAPACITY]` indices on `using-array`, persistent state across runs, `Reset queue`, and 3-question inline quizzes.
- **Catalog & TopicPage (`src/data/catalog.js`, `src/pages/TopicPage.jsx`)**: Set `built: true` for all 7 Queue items (`enqueue-dequeue`, `peek-front`, `is-empty`, `is-full`, `single-ended`, `circular`, `using-array`) and mounted `<QueueWorkspace key={item.id} />` for `queue` and `circularQueue` engines, leaving `double-ended`, `priority`, and `using-linked-list` as `soon`.
- **What is next**: Build Linked List, Tree, and Graph visualizers, plus the full `/quiz` arena.

## 14. Linked List Visualizers (Done)

- **Engine (`src/engine/linkedListSteps.js`, `src/engine/linkedListSteps.test.js`)**: Pure step generators for singly traversal, doubly `append` + forward/backward walks, `insertAt` (head/tail/position), `deleteAt` (head/tail/position + empty-list guard), `search`, and iterative `reverse` using stable node IDs (`{ id, value, nextId, prevId }`).
- **Visualizer & Workspace (`src/visualizers/LinkedListVisualizer.jsx`, `src/components/linked-list/{LinkedListInput,LinkedListWorkspace}.jsx`, `src/data/linkedListQuiz.js`, `src/data/codeSnippets.js`)**: Data + pointer node cards joined by SVG arrows (single, double `prev`/`next`, bypass arcs, and reversed left-pointing arrows with `prev`/`cur`/`next` labels), `HEAD`/`NULL` markers, persistent list carry-forward on insert/delete/reverse, `Reset list`, and 3-question inline quizzes.
- **Catalog & TopicPage (`src/data/catalog.js`, `src/pages/TopicPage.jsx`)**: Set `built: true` for all 7 Linked List items (`singly`, `doubly`, `traversal`, `insertion`, `deletion`, `searching`, `reverse`) and mounted `<LinkedListWorkspace key={item.id} />`, leaving `circular`, `merge`, and `comparison` as `soon`.
- **What is next**: Build Tree and Graph visualizers, plus the full `/quiz` arena.

## 15. Live Side-by-Side C++ Code Panel & Statement-Level Trace (Done)

- **Shared `WorkspaceLayout` (`src/components/simulation/WorkspaceLayout.jsx`, `src/index.css`)**: Two-column layout at `>=1024px` (~60% stage/controls/input left, ~40% sticky `CodePanel` right, `--content-max: 1360px`); single column below `1024px` with compact stage height so code appears directly underneath.
- **Enhanced `CodePanel` (`src/components/simulation/CodePanel.jsx`)**: Visible from the start across all 30 built topics (during demo, idle, and user runs), scrolls strictly inside its fixed-height container (`max-h-[340px] lg:max-h-[540px]`) without scrolling the page, shows `▶` + line number + tinted background + left bar, displays recursion/helper `callLabel` badges (e.g. `mergeSort(0, 2)`), and focuses the hovered/selected action before a run with no highlight.
- **Statement-Level Engine Traces (`src/engine/*Steps.js`, `src/engine/codeExecutionTrace.test.js`)**: Added missing final false loop-condition steps, helper-call steps, `rev-init-cur` / `rev-advance-cur`, and `del-free` / `del-return` steps without inflating comparison/swap counters, and kept `Attempt quiz` gated on the first completed user run.
- **What is next**: Build Tree and Graph visualizers, plus the full `/quiz` arena.

## 16. Standard C++ STL Snippets vs Manual Implementations (Done)

- **Code Snippets (`src/data/codeSnippets.js`)**: Switched normal pages to standard C++ (`std::vector` for array operations, `std::find`/`std::lower_bound` for linear/binary search, `std::stack` for normal stack pages, `std::queue` for normal queue pages, `std::forward_list` for singly linked list pages, and `std::list` for doubly linked list), commenting AlgoPlay's explicit visual capacity limits (10 for vector, 5 for stack/queue). Kept manual implementations on `stack/implementation/using-array`, `queue/implementation/using-array`, `queue/types/circular`, and all five sorting pages.
- **Honest Step Sync & `std::queue` Behavior (`src/engine/*Steps.js`, `src/visualizers/QueueVisualizer.jsx`, `src/components/{stack,queue}/`)**: Kept STL call lines (`v.insert()`, `v.erase()`, `std::find()`, `std::lower_bound()`, `list.reverse()`, `std::next()`, `insert_after()`, `erase_after()`) highlighted across internal teaching steps with `"Happening inside ..."` notes; never highlight `#include` or comments. Added `stdQueue*` steps (and `{ mode: 'std' | 'manual' }` on stack steps) so normal `std::queue` pages free capacity immediately on dequeue without wasted front slots.
- **Quizzes & Tests (`src/data/*Quiz.js`, `src/engine/*.test.js`)**: Reviewed and updated quiz questions for all updated pages to match the displayed C++ containers/methods and verified all 142 tests across 10 test suites pass.
- **What is next**: Build Tree and Graph visualizers, plus the full `/quiz` arena.

## 9. Problems & Unfinished Items / What Is Next

1. **Folder name mismatch:** `algoplay-conventions/SKILL.md` references `design-reference/*.html`, but the folder on disk is `design-references/` (plural).
2. **No tests exist yet:** `vitest` is installed and configured (`"test": "vitest run"`), so `npx vitest run` exits with code `1` (`No test files found`).
3. **Routes linked by `AppNavbar` do not exist yet (next prompt):** `/visualize/stack`, `/quiz`, and `/admin` routes plus real pages (Topics home, Visualizer workspace, Quiz Arena, Admin Portal) need to be added next.
4. **Demo-only dock still lives inside `StyleguidePage.jsx`:** playback dock is not extracted into a shared layout component yet.
5. **Real app layers are still empty:** `src/data/`, `src/engine/`, `src/hooks/`, `src/services/`, and `src/visualizers/` only contain `.gitkeep`.
6. **`NavPill.jsx` barely used:** only used once on the placeholder `SetupHome` screen in `src/App.jsx`, because `AppNavbar.jsx` uses React Router `NavLink` with `motion.span`.
7. **Live Chrome visual check pending:** SVG `feTurbulence` scroll FPS, `refraction` edge warping, and final baseline slider values have not been visually verified in Chrome yet (`feImage` fallback can be swapped in if needed).
9. **Impeccable critique follow-up (`P2`/`P3`, optional):** non-blocking polish items from Assessment A remain open (e.g., ready-vs-planned count & collapsing dense Soon groups in Tree/Graph popovers, `scrollIntoView` + `aria-live` on `CatalogSearch`, description indexing in `searchItems`, per-popover frozen exit position, `min-h-[44px]` mobile pills, token cleanup on `rounded-t-[16px]`/`text-[10px]`, and manual live browser check at 390px/768px/1440px + keyboard walkthrough).
