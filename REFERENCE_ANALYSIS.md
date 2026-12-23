# Reference Analysis — jochoi.me

> A teardown of the reference site and a plan for carrying its principles into ademolaoshingbesan.com.
> Use this as the source of truth during the redesign. Update §12 (Decisions) as choices are made.
>
> Analysed: 2 Dec 2026. Source: the live HTML/CSS/JS from `https://jochoi.me/`, plus headless-Chrome screenshots at 1440×900, 820×1180 and 390×844 of `/`, `/product`, `/about`, `/side-quests` and `/summit`.

---

## 0. How this was analysed, and what wasn't

**Method.** The whole site is one hand-written ~385 KB `index.html`: about 2,150 lines of inline CSS, about 1,100 lines of inline vanilla JS, and a small static shell. I downloaded it and read the CSS, markup and JS directly. The author's code comments state the intent behind most decisions, and several quotes below come from them. Screenshots confirmed the rendered result.

**Limitations. Treat these parts of the report as code-derived, not observed:**

- **Hover, click and scroll states were not observed live.** Installing a browser-automation tool (Playwright) was blocked in this session, so I couldn't script hovers or clicks. Every interaction below comes from the CSS selectors, keyframes and JS handlers that implement it. Those are exact (real timings, easings, distances), but I haven't watched them run.
- **Video playback wasn't observed.** The screenshots show posters or first frames only.
- **The mobile screenshot (390 px) is clipped on the right.** This is headless Chrome's minimum window width, not a site bug. Mobile behaviour is described from the `@media (max-width: 960px)` rules and the mobile-nav JS.
- **Not every case study was read in full.** There are 7 projects, each with bespoke illustrated sections. I read the shared case-study system (template, components, TL;DR, ending, scroll reveal) and saw `/summit` rendered. The one-off graphics for each project (Duet player, Summit journey map, FCCW CRM mockups) are covered by pattern only.

---

## 1. Overall design philosophy

**"A calm, fixed identity on the left; a lively, scrolling body of work on the right; and one toy that makes you want to click."**

1. **Two-panel "app", not a scrolling web page.** On desktop the site never feels like a long landing page. A 416 px identity column stays pinned while a single rounded "work card" holds whatever you're viewing. Navigation swaps the *contents* of these two panels; the frame never moves. It reads like a polished product, which suits a product designer.
2. **One idea, expressed everywhere: the dual identity.** Jo is "Marketing + Product Design". The whole system hangs off that split:
   - two colours (orange `#ff683f` = marketing, blue `#3f65ff` = product)
   - two characters
   - two filter tabs
   - a 6 px coloured dot on every role, skill and tag line
   - coloured keywords in the bio
   - case-study accents that switch by discipline
   - "See my other side" links at the end of each case study

   You learn the colour code in five seconds and it carries information from then on.
3. **Restraint as the base, play as the accent.** The chrome is almost monochrome: one cool-grey ground, one off-white surface, near-black ink, 14 px Geist. All the delight is concentrated in a few places: the characters, the springy pills, the hover reveal on project cards, confetti, stickers. Because the base is quiet, the playful moments read as intentional, not noisy.
4. **Work shown as motion, framed in brand colour.** Every project card is an autoplaying muted clip sitting in a block of the project's own brand colour, so the grid looks like a wall of living posters rather than screenshots.
5. **Craft in the details people feel but don't notice.** Examples:
   - The hero banner's side colour is sampled live from the video's edge pixels.
   - The hover reveal opens to exactly the caption's measured height.
   - The Disney and Sony clips are kept frame-synced.
   - The lids of the flying heads are positioned with trigonometry so they land just under the nav.
   - Every hover is gated to real mice.
   - `prefers-reduced-motion` disables everything.

**Why it works:** it is memorable (the characters), scannable (the colour code), fast to judge (a TL;DR and stats at the top of each case study), and every interaction rewards curiosity without blocking anyone who just wants to read.

---

## 2. Site structure and section hierarchy

It's a single page with four "views", switched by `body[data-view]`. Clean URLs come from `history.pushState`:

| Route | View | Left column (identity) | Right panel (content) |
|---|---|---|---|
| `/` | home (filter: All) | Nav tabs · "Jo Choi / Click on me ↓" · 2 characters · bio card + current roles | "All Projects" + count · 2-column project grid |
| `/marketing`, `/product` | home (filtered) | Same; the selected character "opens"; eyebrow reads "The **Product** Mind of" | Filtered grid; heading takes the lane colour |
| `/about` | about | Nav morphs to 2 pills (Back · Side Quests) · "About Me" + "Marketing \| Product Design" · characters (eyes follow cursor) · Education + Skills card | Story + photo carousel · Work Experience table · Campus Involvement cards |
| `/side-quests` | quests | Pills (Back · About Me) · "Side Quests / A creative collection" · sticker-pile card | Justified-row gallery of personal work (videos, branding) |
| `/<project>` e.g. `/summit` | case | Pills (Back to [tab] · Next Project) · project name + discipline · that lane's character only · facts card + "On this page" TOC | Intro card (title, year, hero, TL;DR, stats) · one card per chapter · ending |

**Navigation model**

- **Home:** a 3-way segmented control (All 7 · Marketing 4 · Product 3). Counts are part of the label.
- **Away from home:** the control morphs into two pills: **Back** (labelled with the tab you came from, e.g. "BACK TO PRODUCT") and a **forward/sideways** link ("SIDE QUESTS", "ABOUT ME", or "NEXT PROJECT").
- **Bio links:** inline links act as secondary navigation. "marketing" and "product design" filter the grid; underlined mono "SIDE QUESTS" and "ABOUT ME" open those views.
- **Case studies:** "Next project" stays inside the current filter. The ending also offers "See my other [lane] work" and a cross-over to the other lane.
- **Contact:** there's no contact page or footer. Contact is the email, LinkedIn and X icons in the bio card, plus "Say hi" in the mobile menu.

---

## 3. Visual design analysis

### Layout and grid (desktop > 960 px)

```
┌ 24 ┬────────── 416 ──────────┬ 24 ┬──────────────── fluid ────────────────┬ 24 ┐
│    │ [ nav pill (segmented) ] │    │ All Projects                  7 works │    │
│    │       Name / hint        │    │ ┌──────────────┐  ┌──────────────┐     │    │
│    │    (character stage)     │    │ │  col 1 card  │  │  col 2 card  │     │    │
│    │ ┌──────────────────────┐ │    │ └──────────────┘  └──────────────┘     │    │
│    │ │ card (bio / facts…)  │ │    │      ... scrolls under the frame ...   │    │
│    │ └──────────────────────┘ │    │                                        │    │
└────┴──────────────────────────┴────┴────────────────────────────────────────┴────┘
```

- `.app` is a CSS grid: `416px minmax(0,1fr)`, 24 px gap, 24 px padding all round.
- The left column is `position: sticky; top: 24px; height: 100vh - 48px`. The nav is on top, the name and characters sit in the middle, and the card fills the remaining height (`flex: 1`, scrolls internally if needed).
- **The "fixed card" trick.** The *page* scrolls natively (normal scrollbar, momentum, anchor links all work). A `position: fixed` `.work-frame`, with a 16 px radius and `box-shadow: 0 0 0 40px var(--ground)`, sits over the right panel. Its huge shadow paints the background colour *outside* a rounded rectangle, so content slides under crisp rounded corners and the 24 px gutters never move. You get an app-like fixed card without a nested scroll container.
- Spacing runs on a 4 px base with an 8 px rhythm (`--s1..--s12` = 4, 8, 12, 16, 24, 32, 40, 48). 24 px is the dominant gap everywhere: panel padding, grid gap, section gap.
- Radii: cards 16 px, media 12 px, inner images 8 px, pills 99 px.

### Background treatments

- Two-level surface system: ground `#e7e9f1` (cool lavender-grey) and surface `#f4f6f8` (near-white). Cards inside cards drop back to ground (stats, takeaways, the involvement cards on About), so depth comes from alternating tone, not from borders or shadows.
- Shadows are reserved for floating controls: pills, round buttons, chips and stickers.
- Project media sits on a solid **brand-colour mat**: Disney green `#28CD6A`, Sony yellow `#FFC53D`, Dimension pink `#FD65AF`, Summit blue `#5C90EA`, Duet lilac `#B8A1F2`, TroyLabs coral `#F15268`. Each project's colour appears on its card, its case-study hero, its "Up next" card and its swatch in the mobile menu.
- Case-study chapters cycle through a 6-colour pastel accent set (`#C7B2F6`, `#FFB3A8`, `#8EDFB4`, `#FFD36B`, `#A9C4FF`, `#FFC2E2`) for illustrations.

### Images and media

- Each card's `aspect-ratio` is set per project (3/2, 5/3, 4/3, 5/4, 1440/1108). Cards keep their natural shape, so the two columns stagger naturally.
- Video: `<video muted loop playsinline preload="metadata">` with `.webm` plus an `.mp4` fallback and a poster. An IntersectionObserver pauses clips that are off screen.
- About photos use `object-fit: cover` with a per-image `object-position`.
- Personal "polaroid" treatments appear in a few places: a white border, a 2° tilt and a soft shadow (Sony hero, involvement cards).

### Visual hierarchy

The page has one 40 px heading (the name). Almost everything else is 14 px. Hierarchy comes from **weight (400 vs 500), colour (ink vs 67% muted), mono uppercase labels, and position**, not from size. The result looks dense and editorial, like a well-made product UI.

---

## 4. Typography and colour

### Type

| Role | Font | Size / weight / tracking / leading |
|---|---|---|
| Base UI text | Geist | 14 px / 400 / 0 / 1.3 |
| Emphasis | Geist | 14 px / **500** (never bold 700) |
| Reading text (case studies, About story) | Geist | 15 px / 400 / 24 px line height |
| Name (h1) | Geist | 40 px / 600 / −0.02em / 1.2 |
| Eyebrow ("The Product Mind of") | Geist | 20 px / 600 / −0.01em |
| Panel headings ("All Projects") | Geist | 14 px / 500, coloured by lane |
| Case chapter title | Geist | 26 px / 500 / −0.02em (20 px in older layout, 22–20 px when narrow) |
| TL;DR sentence | Geist | 26 px / 500 / −0.02em / 1.3, max 30ch, key phrase in lane colour |
| Stat numbers | Geist | 32 px / 500 / −0.02em / 1 |
| Labels, pills, chapter kickers ("TL;DR", "THE CONTEXT", "BACK TO ALL PROJECTS") | **Geist Mono** | 12 px / 500 / +0.02em / UPPERCASE |
| Mock product UI inside case studies | DM Sans | Scaled with container-query units so mockups resize as one unit |

Two principles: **mono uppercase means "interface / label / navigation"; sans means "voice / content."** And numbers use `font-variant-numeric: tabular-nums` (dates, counts, stats).

### Colour tokens (verbatim from `:root`)

```css
--ground:  #e7e9f1;              /* page background */
--surface: #f4f6f8;              /* cards */
--ink:     #1a1a1a;              /* text, dark buttons, active tab chip */
--muted:   rgba(26,26,26,.67);
--faint:   rgba(26,26,26,.5);
--line:    rgba(26,26,26,.1);
--mkt: #ff683f;  --prd: #3f65ff; /* the two identity colours */
--mode: var(--ink);              /* swaps to --mkt / --prd with the active filter */
--ease: cubic-bezier(.34, 1.4, .5, 1);  /* the signature springy overshoot */
```

The page uses light mode only, set on purpose ("One light look, set explicitly, to match the Figma file").

---

## 5. Interactions and animations

> Every timing below is copied from the source. All hover effects sit inside `@media (hover: hover) and (pointer: fine)`, and `prefers-reduced-motion: reduce` kills all animation (`animation: none; transition-duration: .01s`).

### 5.1 Load-in choreography (once, about 1.3 s)
1. `html.ld-pre` hides the nav, name, card and work panel until fonts are ready (capped at 400 ms; a safety timeout removes it after 2.5 s).
2. **Nav pops** (0 ms, 0.7 s): keyframes scale 0.78 → 1.025 → 0.99 → 1.006 → 1. This is a hand-written damped spring.
3. **Name rises** (340 ms) and the **left card and work panel rise** (400 ms): `riseIn`, 14 px up with a fade.
4. **Project cards pop** one by one: `popIn` (scale 0.96 → 1, 10 px up), each 70 ms after the last, starting at 500 ms.
5. **Characters pop up from behind the card**: orange at 950 ms, blue at 1150 ms, with an overshooting curve. During the overshoot, a coloured "neck" pseudo-element fills the gap so the head never visibly detaches from the card.

### 5.2 The characters (signature interaction)
- **What they are:** two heads, each built from layers: a hair "lid" PNG, a face PNG, and an inline SVG with white eyes, pupils and an eyelid. The tools (camera, megaphone and brush for marketing; cursor, pen and vector for product) are hidden inside the head.
- **"Click on me ↓"** sits under the name, with a 1.6 s bobbing arrow.
- **Idle:** each head blinks at random every 2.6–6.4 s (the eyelid scales over the eyes in 0.26 s). On hover, the lid lifts 5 px.
- **Click (home only):**
  - Both lids fly off, rotate (−16.5° and +14°) and land just under the nav. JS computes their landing spot from the tilted lid's bounding box, so they never leave the window or cross into the right panel.
  - The tools pop out one at a time, each 70 ms after the last, then bob on a 3 s loop.
  - A **canvas confetti** burst fires in that character's palette: rectangles, dots and squiggles with gravity and drag.
  - The "Click on me" hint fades away, and the eyebrow "The Minds of" rises in above the name.
  - The name block re-centres (0.6 s spring) in whatever space is left between the flown lids and the tools, again measured in JS.
- **Choosing a filter** opens only that character. The other one drops 124 px out of view ("away"), the eyebrow swaps to "The Marketing Mind of", and the heading turns to the lane colour.
- **Away from home** the heads stay closed and their **pupils follow the cursor**, smoothed with a lerp factor of 0.14 per frame and capped at a 36-unit reach. Clicking a head makes it blink.
- **Purpose:** it turns the abstract "I do two things" into a toy. It also *is* the filter: picking a side opens that mind.

### 5.3 Navigation morph ("liquid pills")
- **Home:** a segmented control with a black **sliding indicator** (`transform` plus `width`, 0.35 s with a slight overshoot). Each tab shows mini character heads and a count badge. Hovering an unselected tab tilts its mini head by −6° and lifts it 2 px. Arrow keys move between tabs.
- **Leaving home:** the pill shapes live in a separate "blob" layer under an SVG **goo filter** (Gaussian blur, then an alpha-contrast colour matrix). The one wide pill stretches and splits into two pills (0.62 s, overshoot). The second blob "buds" (scale 0.7 → 1). The text crossfades on top (out in 0.12 s; in after a 0.3 s delay). It looks like a liquid droplet dividing.
- **Pill hovers:** the Back arrow nudges −3 px; the ↗ arrow nudges +2/−2 px.

### 5.4 Project card hover (the "lift reveal")
- **At rest:**
  - The card shows only the media, with a small round **category chip** in the bottom-left: the lane colour with an icon (megaphone or pen).
  - The text caption is hidden underneath the card.
  - On touch devices the caption is simply shown below the card.
- **On hover:**
  1. The media's `clip-path: inset(0 0 var(--rv) 0 round 12px)` pulls the card's bottom edge up by `--rv`. JS measures the caption's height plus 18 px on first hover, so the reveal opens exactly as far as it needs to.
  2. The video or image slides up `--rv/2` inside the clip, so the frame doesn't just crop; it drifts.
  3. The caption (one-liner + year) fades and rises into the uncovered space (delayed 0.08 s).
  4. The chip springs open: its padding grows, it rises 2 px, the hidden part expands from `max-width: 0` to show **title │ ROLE (mono) →**, the icon rotates by −16° and scales to 1.12, and the arrow nudges on a loop.
  5. The image scales slightly (1.025).
  - Easing is `cubic-bezier(.2,.8,.2,1)` (0.55 s) for the reveal and a springy `(.3,1.5,.5,1)` for the chip.
- **"Work in progress" cards:** a "🔒 Work in progress" tag follows the cursor inside the card, clamped to its edges.
- **Special card (TroyLabs):** the inset video sits on coral, while a hand-drawn logo and doodles "draw on" with stepped `stroke-dashoffset` the first time the card scrolls into view. After that, an `feTurbulence` displacement filter with a reseeded noise value gives the lines a hand-drawn "boil", and an animated film-grain overlay runs on top.

### 5.5 Other micro-interactions
- **Bio keywords:** an underline in the word's colour draws in from left to right (`background-size` 0 → 100%, 0.35 s). It works across line breaks via `box-decoration-break: clone`.
- **Mono underlined links:** the underline colour goes from 35% to 100% ink.
- **About carousel:**
  - Images crossfade over 0.45 s.
  - Counter: a "1/5" mono pill on a dark, blurred backdrop, announced with `aria-live`.
  - Arrows: round white buttons that scale to 1.06 on hover, with the arrow glyph nudging.
- **Campus-involvement cards:**
  - Each photo has its own resting tilt (−2°, 2°, −1°…) and a logo "sticker" stuck to its corner.
  - On hover, the photo and sticker tilt further in **opposite directions** and scale up.
  - The ↗ button moves up and to the right.
- **Instagram badges** (Side Quests and some case media): the icon is always visible, and on hover the label "View on Instagram" expands in.
- **Case "confidential" card:** the grey character peeks up from below, and a "shhh…" speech bubble springs in on hover.
- **"Up next" card:** the next project's character head peeks over the card and rises 10 px on hover, the thumbnail zooms to 1.04, and the arrow button moves 4 px.

### 5.6 View changes and page transitions
- There are no route-level transition effects. Each view change does three things:
  1. It replays a short `enter` fade: the left card fades only, and the right panel fades up 8 px with a 0.08 s delay.
  2. It scrolls to the top.
  3. It swaps the h1 text ("About Me", "Side Quests", or the project name).
- The left **card is the same element** across all views; only its contents swap, so the column feels continuous.
- **Opening a case study:** only the first screen animates. The author's comment says animating the whole tall page "made opening a case stutter". The hero picture settles from 102% to 100% over 0.9 s.
- **Grid filter change:** the grid is re-rendered and its columns fade up (0.35 s; the second column 50 ms later).

### 5.7 Scrolling
- **Case-study scroll reveal:** an IntersectionObserver (rootMargin −8% at the bottom) adds `.in` to each large block the first time it comes into view.
  - *Small cards* use `srvPop`: they start 26 px down at 90% scale with ±2.5° of alternating tilt, overshoot to −5 px at 102.5%, then settle.
  - *Wide panels* use `srvSoft`, a softer rise with no tilt.
  - **Rows of 3–4 equal cards are detected automatically** (same top edge, similar widths), and each card pops on its own, left to right, 90 ms apart.
  - TL;DR stat cards pop in one by one, starting 150 ms after the header.
- **Scroll-spy TOC:** in the left card, the "On this page" item for the section you're reading darkens, and its dot scales to 1.3 and takes the lane colour.
- There's no parallax, no scroll-jacking, and no custom cursor. Scrolling is native everywhere.

### 5.8 Cursor
There's no custom cursor. Cursor-*reactive* moments are the pupils that follow the pointer and the "Work in progress" tag that follows it inside locked cards.

---

## 6. Project gallery behaviour

- **Data-driven.** A JS array holds each project's `id`, title, role, one-liner, lane, year, poster, video, aspect ratio and flags (highlight, work-in-progress, sync). The grid, counts, mobile menu, next/previous order and case pages all derive from it.
- **Columns:** two explicit flex columns, filled **alternately** (`i % 2`). This isn't CSS masonry; the comment says "so the order you list projects in is the order people see them". It drops to one column at ≤600 px *and* at 961–1180 px, where the side column leaves the panel too narrow for two.
- **Filtering:** All / Marketing / Product. A filter change updates, together:
  - the URL
  - the tab indicator
  - the heading text and colour
  - the count ("3 works")
  - the eyebrow
  - the character state
  - the grid, with a fade
- **Videos:** autoplay muted and pause when off screen. Optionally they play only on hover and rewind on leave. Paired videos are re-synced every 400 ms.
- **Side Quests gallery:** a **justified-rows** layout computed in JS.
  - Every piece keeps its aspect ratio, each row shares one height, and the widths add up to the panel width.
  - There are at most 3 pieces per row, very tall pieces are cropped to 3:5, and a lone piece in the last row "borrows" one from the row above.
  - Videos only play while that view is open.
- **Case pages** use a shared template:
  - Facts: Role / Timeline / Team / Deliverables-or-Tools.
  - Intro card: title, year, a hero in the brand colour, a TL;DR sentence with the result highlighted, and 2–3 stat cards.
  - Chapters: a mono-uppercase kicker ("THE PROBLEM"), a 26 px title and a two-column grid (heading left, text right), with full-width media panels.
  - **Explainer graphics are built in HTML/CSS, not screenshots.** Before/after cards, flows, research findings, "what we heard → what we changed" cards and mock product UIs are all live markup, scaled with container-query units. This keeps them crisp and lets them animate in.
  - Ending: an "Up next" card with a miniature of the next case's hero, plus two cross-links (more in this lane / the other lane).
  - Placeholder `[brackets]` render as muted text, so unfinished cases still look composed.

---

## 7. Navigation and UX analysis

**Strengths**
- **Fast to judge.** On desktop you see the person, what they do, where they've worked and real work on the first screen.
- **Little thinking required.** The colour code makes lanes legible anywhere. "Back to [where you came from]" and "Next in this lane" mean you never lose your place.
- **Rewards curiosity.** Characters, the liquid nav, confetti and stickers give you a reason to explore, but none of it gates the content.
- **Respects the reader.** Each case study leads with a TL;DR and stats; there's a sticky TOC with scroll-spy; reading text is set at 15/24; and motion is disabled for users who prefer reduced motion.
- **Accessibility done right:** `role="tab"` with arrow keys, `aria-live` on the photo counter, `aria-label` on icon buttons, `:focus-visible` rings in the lane colour, and hover-only effects gated so touch users never get stuck in a hover state.

**Weaknesses to avoid when rebuilding**
- **Everything is client-rendered by JS.** Project and case-study content is built from JS strings, so crawlers and link previews that don't run JS see very little. Mitigation: server-render every route (Next.js does this by default).
- **Some links have `href="#"`, with behaviour bolted on in JS.** Middle-click, "open in new tab" and no-JS visitors get nothing. Mitigation: use real `<Link>` hrefs everywhere.
- **The tabs pattern is incomplete:** no `aria-controls` or `tabpanel`. Locked cards are `div[aria-disabled]`.
- **A single 385 KB file with bespoke CSS for each case** doesn't scale to a CMS. Our version needs reusable blocks.
- **No footer or contact section.** Contact is easy to miss on desktop if you don't notice the icons.

---

## 8. Responsive design

| Breakpoint | Behaviour |
|---|---|
| > 1180 px | Full two-panel layout, 2-column grid, 3-column involvement cards, story and photo side by side on About |
| 961–1180 px | Two panels remain, but the **grid drops to 1 column**, involvement cards go to 2 columns, and the About photo moves under the story |
| ≤ 960 px | **One column.** The fixed frame is removed and the left column flows above the work (max 560 px wide, centred). The tab bar is replaced by a **fixed top pill** (mini heads + current location + chevron) that opens a dropdown menu with a blurred scrim. On case pages, **← Previous / Next →** pills flank it. Home hides part of the bio and the roles list so the work appears on the first screen. Characters show only on home. |
| ≤ 760 px | Case chapters become single-column, and stats and takeaways stack |
| ≤ 600 px | Grid is 1 column, characters scale to 0.86, and tabs lose their mini heads |
| ≤ 440 / 400 / 350 px | The mobile pill progressively drops its mini head, then the word "Project", then its arrow text, so the project name always fits |

- **Mobile case page:** the photo comes first, then a single title, then the facts as an inline 2×2 grid. The separate facts card and "On this page" TOC are dropped. Stats become slim rows, and a previous/next pair replaces the "Up next" card.
- **Container queries** (`.cs-read { container: csr / inline-size }`) drive case-study layout from the *reading column's* width, not the window's, so split-screen and small laptop windows get the right layout.
- **Height queries** handle short laptop screens: the case card tightens, and the title and characters lift slightly.

---

## 9. Reusable components to recreate

Each component below captures a **pattern** from the reference. None of Jo's content, art or identity carries over.

| # | Component | Reference pattern | Notes for our build |
|---|---|---|---|
| 1 | `AppShell` | 416 px sticky identity column + fluid work panel + fixed frame overlay | In the shared `(my-app)` layout so the left column persists across routes |
| 2 | `WorkFrame` | `position: fixed` + `box-shadow: 0 0 0 40px var(--ground)` + clip-path | Desktop only (>960 px) |
| 3 | `LaneNav` | Segmented control, sliding indicator, count badges, arrow keys | Client component; driven by the URL |
| 4 | `NavMorph` | Goo-filter blob pills that split into Back / Forward | Client; triggered by the route segment |
| 5 | `IdentityToy` | Clickable signature object: idle micro-motion, an "open" state, confetti | **Must be original**; see §11 |
| 6 | `NameBlock` | Eyebrow + h1 + hint/subtitle swapped per view | Text derived from route and lane |
| 7 | `IdentityCard` | One card whose contents swap per view (bio / facts + TOC / education + skills / intro) | Server content in a client shell |
| 8 | `ProjectCard` | Brand-colour mat, autoplay video, lane chip that expands on hover, clip-path lift reveal | Mostly CSS; one measured CSS variable |
| 9 | `ProjectGrid` | Two alternating columns, collapse rules, fade on filter | Server-rendered list, client filter |
| 10 | `LaneDot` | 6 px coloured dot before roles, skills and tags | Tiny shared primitive |
| 11 | `MonoLabel` / `Pill` | Geist Mono 12 px, uppercase, +0.02em, dark-circle icon | Shared primitive |
| 12 | `KeywordLink` | Lane-coloured word with an underline that draws in | Used in the bio |
| 13 | `PhotoCarousel` | Crossfade, counter pill, round arrows, wrap-around | About |
| 14 | `ExperienceTable` | Org · ● role · dates rows with hairlines | About |
| 15 | `TiltCard` | Tilted photo + sticker that counter-rotate on hover | About (education or communities) |
| 16 | `JustifiedGallery` | JS justified rows, max 3 per row, orphan fix | Experiments / Visuals |
| 17 | `CaseFacts` + `CaseTOC` | Facts list + scroll-spy TOC with lane-coloured active dot | Left card on case pages |
| 18 | `CaseIntro` | Title/year, brand hero, TL;DR sentence, stat cards | Top of the case page |
| 19 | `CaseChapter` | Own card, mono kicker, 26 px title, 2-column body, full-width media | Maps to Payload blocks |
| 20 | `Reveal` | IntersectionObserver pop/soft-rise, row stagger, ±2.5° alternating tilt on small cards | Shared client wrapper |
| 21 | `CaseEnding` | "Up next" mini-hero card + 2 cross-links | Next/previous ordered within the lane |
| 22 | `MobileNavPill` + `MobileMenu` | Fixed pill, dropdown sheet, prev/next on case pages | ≤960 px |
| 23 | `LoadChoreography` | The `ld-pre` → `ld-in` staged entrance | CSS + one small client script |

---

## 10. Technical implementation recommendations

**Evidence about the reference's stack:** there is no framework. It's static HTML with inline CSS and vanilla JS. Fonts come from Google Fonts. There's no animation library: every effect is CSS transitions and keyframes, IntersectionObserver, requestAnimationFrame, `<canvas>` (confetti) and SVG filters. **We don't need an animation library either.**

**For this repo** (Next.js 16.3.4, React 19.2, Tailwind v4, Payload 3 + Postgres):

1. **Real routes, one persistent shell.**
   - Put `AppShell` (identity column, nav, frame) in `src/app/(my-app)/layout.tsx`. Next keeps layouts mounted across navigations, which reproduces the "same card, contents swap" continuity without a single-page app.
   - Routes: `/` with lane filters, `/about`, an Experiments/Visuals gallery, and `/projects/[slug]`. **Keep the existing `/projects/[slug]` URLs.**
   - Each page supplies its own left-card content. Use a parallel route slot (`@identity`) or a small client context keyed off `useSelectedLayoutSegment()`.
2. **Server-render all content** from Payload (as today). This fixes the reference's biggest weakness: SEO and link previews. Only the interactive parts become client components: lane nav, identity toy, filter, reveal, carousel, gallery layout, scroll-spy, mobile menu.
3. **Lane filter in the URL.**
   - Option A: a search param (`/?lane=design`). Simplest, works with Server Components.
   - Option B: segments (`/design`, `/engineering`), like the reference.
   - Either way, the filter is a real link, so it's shareable and works with back/forward.
4. **Transitions.** Next 16.3 supports React `<ViewTransition>` (see `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`) and `<Link transitionTypes>` (added in 16.2). Use them for:
   - the right-panel crossfade/rise between routes (replacing the reference's `enter` class)
   - **morphing a project card's media into the case-study hero**, an upgrade the reference doesn't have

   Browsers without support just navigate normally.
5. **Styling.**
   - Define tokens in Tailwind v4 `@theme` in `globals.css`: ground, surface, ink, muted, line, the two lane colours, spacing steps, radii and the springy easing.
   - Put keyframes and the few complex selectors (clip-path reveal, goo filter, chip expansion) in plain CSS.
   - Add custom variants: `@custom-variant hover-fine (@media (hover:hover) and (pointer:fine))` and reduced-motion variants.
6. **Motion rules carried over:**
   - Springy overshoot curves for objects (`cubic-bezier(.34,1.4,.5,1)` and similar); smooth curves for surfaces (`(.2,.8,.2,1)`).
   - Stagger at 70–90 ms.
   - Animate only the first screen on navigation; reveal the rest on scroll.
   - Gate hover to real pointers.
   - Honour `prefers-reduced-motion` globally.
   - Pause videos when off screen.
7. **Media.** Use `next/image` for stills. For card clips, use `<video muted loop playsinline preload="metadata">` with WebM + MP4 + poster, stored in Payload Media (Vercel Blob is already wired). Preload the case-study hero after the home page has loaded, as the reference does.
8. **CMS schema changes needed** (Payload migrations):
   - `Projects`:
     - `lane` (select: the two lanes)
     - `role`
     - `brandColor`
     - `coverVideo` (upload) and `coverAspect`
     - `tldr` (rich text or text with emphasis)
     - `stats` (array of value/label), replacing the single `statValue`/`statLabel`
     - `wip` (boolean)
   - Existing fields cover `timeline`, `team`, `tools` and the content blocks. Chapter blocks need a `kicker` field.
   - `About`: add a `lane` to each skill and experience row, for the coloured dots.
9. **Accessibility above the reference:**
   - real hrefs everywhere
   - complete tabs semantics (or treat the lanes as plain links with `aria-current`, which suits URL-driven filters better)
   - a visible contact section and footer
   - keyboard access to the identity toy (a `<button>` with `aria-pressed`)

---

## 11. Translating it to Ademola's portfolio

### What we keep (principles)
- The **two-panel app layout** with a fixed frame and a persistent identity column.
- **One dual-identity idea expressed everywhere** through two colours, lane dots, a lane filter and lane-aware navigation.
- A **quiet, monochrome base with concentrated play.**
- **Work shown as motion on brand-colour mats**, with the clip-path hover reveal and expanding chip.
- **One signature toy** that you click, which also acts as the filter.
- Case studies that lead with **TL;DR + stats**, include a **scroll-spy TOC**, are **split into chapter cards**, use **HTML-built explainer graphics**, and end with a **lane-aware "Up next"**.
- The staged load-in, scroll reveals with row stagger, and strict reduced-motion and hover-gating.

### What we don't take
Jo's name, characters, heads, tools artwork, confetti palette, the exact orange and blue, copy ("The Minds of", "Click on me", "Side Quests", "A creative collection"), photos, stickers, case-study content and project brand colours. The *mechanics* are generic UI patterns; the *expression* has to be Ademola's.

### Ademola's duality

| Jo | Ademola |
|---|---|
| Marketing ↔ Product Design | **Design ↔ Engineering**: Product Designer and Design Engineer ("bridges product design and software engineering", per the About copy in the CMS) |
| Orange / blue | Two original lane colours (to choose; see §12) |
| Two characters with flying lids | An original **"design ↔ code" toy** (proposal below) |
| Side Quests | The existing **Experiments + Visuals** collections, merged into one gallery with a filter (name to choose) |
| Campus involvement | Communities and education: **African Leadership University, Software Engineering, best graduating student**; Break Into Tech community |
| Roles under the bio | AI Product & Automation Designer (stealth legaltech, Dubai) · Founding Product Designer @ Zidify · Product Designer @ Consumatech |

**Proposed identity toy: "Inspect me".** Ademola's name renders as if it were a selected Figma layer, with a thin selection box, corner handles and a size label. Clicking it toggles inspection:

- **Design lane:** redlines, spacing measurements and colour swatches spring out around the name.
- **Engineering lane:** the same name "compiles". A code panel springs out with the JSX/CSS for the name (font, size, tracking), and bracket and semicolon "confetti" bursts.
- **"All":** both sides open at once.

This keeps the reference's mechanic (a click-me object that opens, fires a celebratory burst and doubles as the lane filter) but says something only a design engineer would say. It also needs no illustration commission: it's SVG and CSS. Alternative: commission two original characters or avatars, if illustrated characters are preferred.

### Proposed page structure

| Route | Left column | Right panel |
|---|---|---|
| `/` (+ lane filter) | Lane nav (All · Design · Engineering, with counts) · "Ademola Oshingbesan" + toy · bio with lane-coloured keywords, links to About and the gallery, contact icons · current roles with lane dots and company chips | "Selected Work" + count · 2-column project grid |
| `/about` | Pills (← Back · Gallery ↗) · "About Me" + "Design \| Engineering" · Education, Skills (lane dots) and Certifications card | Story (4 CMS paragraphs, bold key phrases) + photo carousel · Experience table · How I Work (3 principles) · Testimonials |
| Gallery (`/experiments` and `/visuals`, or merged) | Pills · title + subtitle · intro + an original collage (his own visual work, not stickers) | Justified-row gallery, filterable (Experiments / Visuals) |
| `/projects/[slug]` | Pills (← Back to [lane] · Next Project ↗) · project name + lane · facts card + "On this page" TOC | Intro card (hero on the brand colour, TL;DR, stats) · chapter cards (Payload blocks) · Up next + cross-links |
| Mobile ≤960 px | Fixed pill + dropdown menu; prev/next on case pages | Stacked; case page shows the photo first and facts inline |

Plus a real **footer/contact strip** at the bottom of the right panel (email copy button, LinkedIn, Dribbble, Behance, Contra, résumé). The existing `copy-email-button.tsx` and `footer.tsx` can be reused.

### Content needed before the build looks right
- **Real projects.** The seeded projects are placeholders ("Project One… migrate from Framer"). I couldn't read the live Postgres content from here. For each project we need: lane, role, one-liner, year, brand colour, a 6–15 s muted cover clip (or a still), TL;DR, 2–3 stats, and chapter content.
- **Company chips** (small logos) for the roles list.
- **3–5 personal photos** for the About carousel (the `photos` field already exists).
- A **résumé PDF** at `public/resume.pdf` (the TODO in `src/lib/site-data.ts`).

---

## 12. Decisions

| # | Decision | Outcome | Decided by |
|---|---|---|---|
| 1 | Colour mode | **Light + dark.** Light: neutral greys, ground `#ececee`, surface `#f8f8f9`, ink `#18181b` (deliberately neither the reference's blue-lavender nor the earlier beige). Dark: ground `#0e0e11`, surface `#18181c`, ink `#ededf0`, lane colours lifted to `#9d80ff` / `#3cc993`. Follows the device setting until the visitor toggles (bottom-right button); choice saved | Ademola, 3 Dec 2026 |
| 2 | Lane names | **Design / Engineering** | Ademola, 3 Dec 2026 |
| 3 | Lane colours | **Design `#6d3fe6` (violet), Engineering `#0a7f57` (deep green).** Both ≥4.5:1 on the surface and with white text on top | Claude, at Ademola's request |
| 4 | Identity toy | **Two original characters** (Ademola chose characters over the "Inspect me" toy). Drawn in SVG as stand-ins for commissioned art: a violet frame-creature with a Bézier-handle antenna (opens with selection handles, pen nib, swatches, cursor, "96 × 96") and a green terminal-window creature with a status LED and blinking caret mouth (opens with `{ }`, `</>`, gear, `;`, "build ✓"). Swap the art in `src/components/site/characters.tsx`; the rig stays | Ademola (direction), Claude (art) |
| 5 | Fonts | **Geist + Geist Mono only.** Poppins and Ancizar Serif removed; names, page titles and placeholders all use Geist semibold | Ademola, 8 Dec 2026 |
| 6 | Gallery | Experiments + Visuals merged into **/playground** with a filter; /experiments and /visuals redirect (307) | Claude (recommendation applied) |
| 7 | Lane URL | `/?lane=design` / `/?lane=engineering`; /projects redirects to / | Claude (recommendation applied) |
| 8 | Testimonials | On About (read from the Home global's existing `testimonials`) | Claude (recommendation applied) |
| 9 | CMS | **Payload stays the CMS.** The reference is for UI, UX and interaction only | Ademola, 3 Dec 2026 |

Schema added in `src/migrations/20261202_223500_add_lanes_and_case_fields.ts` (additive only): Projects `lane`, `role`, `brandColor`, `coverVideo`, `coverAspect`, `wip`, `tldr`, `stats[]`; About `experience[].lane`, `skills[].lane`.


---

## Appendix A — Signature numbers, quick reference

- Layout: side column 416 px · gaps and padding 24 px · card radius 16 · media radius 12 · mobile breakpoint 960 · grid goes to 1 column at ≤600 and 961–1180
- Type: 14/1.3 base · 15/24 reading · 40/600 name · 26/500 chapter titles and TL;DR · 32/500 stats · mono labels 12/500/+0.02em, uppercase
- Springs: `cubic-bezier(.34,1.4,.5,1)` (general) · `(.3,1.5,.5,1)` (chips) · `(.45,1.45,.4,1)` 0.62 s (nav blobs) · `(.3,1.3,.5,1)` 0.35 s (tab indicator)
- Smooth: `cubic-bezier(.2,.8,.2,1)` 0.55 s (card reveal) · `(.22,1,.36,1)` 0.9 s (hero settle)
- Staggers: 70 ms (cards, tools) · 90 ms (scroll reveal) · 50 ms (grid columns)
- Load-in: nav 0 → name 340 → panels 400 → cards 500 + 70n → toy 950 / 1150 ms

## Appendix B — Reference artefacts (local, temporary)

Downloaded source and screenshots live in the session scratchpad and are not committed (they contain Jo Choi's personal content):
`/private/tmp/claude-503/-Users-macbookm1-ademolaoshingbesan-com/7cb71f7e-71f1-4643-8ef7-be028905df11/scratchpad/jochoi/` (`index.html`, `app.js`, `shots/*.png`). Re-download with `curl -sL https://jochoi.me/ -o index.html` if they're cleared.
