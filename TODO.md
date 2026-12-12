# To do — ademolaoshingbesan.com

> What's left after the redesign, plus plans for SEO, analytics and a page-aware AI chat.
> Companion to `REFERENCE_ANALYSIS.md` (design decisions). Tick items off as they're done.
> Last updated: 12 Dec 2026 (chat front end, card cursor label, phone menu and résumé merged into `development` / PR #2).

---

## 0. Where things stand

- The redesign is built, tested on desktop and mobile (390 px), committed on `development` and open as **PR #2** (`development` → `main`). **Not merged; the live site is still the old version.**
- The PR #2 Vercel preview builds (fixed 10 Dec 2026 by adding `PAYLOAD_SECRET` to the Vercel project for Production and Preview). Previews are behind Vercel login.
- On 12 Dec 2026 `ai-chat-preview` was merged into `development`, so **PR #2 now includes** the AI chat front end, the project-card cursor label, the redesigned phone menu and the `/resume` page. Chat answers are still canned; there is no backend.
- A third migration, `add_resume_global` (the Résumé global in Payload), is **applied to the live Neon database** and seeded from the résumé text. It only adds tables.
- The first two database migrations are **already applied to the live Neon database** (`add_lanes_and_case_fields`, `add_image_placement`). Both only add things, so the live site, still on the old code, keeps working.
- Development-only placeholder designs show in the Show view (see `src/lib/case-study.ts`, "DEVELOPMENT ONLY"). They never appear in production builds.

---

## Agreed order (9 Dec 2026)
1. ~~Commit the redesign and open a PR (not merged / not live yet)~~ Done: PR #2
2. PostHog analytics (cookieless). Code done 12 Dec 2026; needs the key in Vercel
3. SEO basics
4. AI chat (Sonnet 5.5, pill entry, $10/month cap, Upstash rate limits, anonymous logs in Payload)

## 1. Ship the redesign (do first)

- [x] Commit the redesign.
- [x] Open a pull request `development` → `main` (PR #2); Vercel preview build passing.
- [ ] Check the Vercel preview on desktop and a real phone.
- [x] Chat front end joins PR #2 (merged into `development` 12 Dec 2026). It shows a "Preview" tag until the backend exists.
- [ ] Merge and deploy. The live database already has the new fields, so no migration is needed at deploy time.
- [ ] After deploy, spot-check the Payload admin at `/admin` (new fields: Lane, Brand colour, Cover video/shape, TL;DR, Stats, Placement; new **Résumé** global).

---

## 2. Content (only you can do this, in Payload)

- [ ] **Projects Two, Three and Four** are placeholders: add the real title, cover, **Brand colour** (fills the card frames on Home), **Lane**, TL;DR (wrap the result in `*asterisks*`) and 2–3 stats.
- [ ] **Show designs**: add Full-width Image / Image Grid blocks to each case study (Placement: Show, In the story, or Both).
- [ ] **Lanes on About**: set Lane on each Experience row and Skill (the dots currently rely on guesses from the titles).
- [ ] **Years**: Design Lever Inc and Unda Studio say just "Present"; add start years.
- [ ] **Experiments**: six still read "Experiment One… to fill in".
- [ ] **Files to drop into `public/`**: `icons/clay.svg`, `icons/granola.svg`, `icons/arsenal.png`. (`resume.pdf` is no longer needed: `/resume` has "Save as PDF".)
- [ ] **Résumé (Payload → Résumé)**: confirm the Unda Studio title ("Founder & Designer Engineer" vs "Design Engineer"); add links for MedGuard, LadX and DropHog (their buttons stay hidden until set); add Design Lever Inc and any other roles you want listed.
- [ ] Fix the typo in the project title "Designing **there** first website" → "their".

---

## 3. Performance (images)

- [ ] Serve resized images. Some uploads are huge (a Playground image is 7,680 px wide; covers load at full size).
  Options: Next's `<Image>` (needs the Blob domain in `next.config.ts`, already allowed) or Payload's `imageSizes` on the Media collection (new upload sizes, generated on upload).
- [ ] Add `width`/`height` (or aspect ratio) everywhere an image loads, to avoid layout shift.
- [ ] Run Lighthouse / PageSpeed on Home, About and a case study after deploy; aim for 90+ on Performance and Accessibility.

---

## 4. Polish

- [ ] **Contact on every page.** Since the footer was removed, About, Playground and case studies have no contact link on desktop. Add a small "Say hi" (email + LinkedIn) to their left cards.
- [x] **Résumé**: `/resume` page (12 Dec 2026), editable in Payload (Résumé global with tabs: Intro, Education, Experience, Projects, Leadership & community, Awards & certifications). Headings on top, Formatted / JSON views, "Save as PDF" with print styles. Linked from Home ("See my Résumé"), About ("Full résumé") and the phone menu.
- [x] **Project-card cursor label** (11 Dec 2026): a frosted capsule follows the cursor over cards: "Read case study", "View website", "Coming soon", "Still writing" (from the project's status and link).
- [x] **Phone menu** redesigned (11 Dec 2026): theme switch + Menu button; Work, About me, Playground, My résumé, then Get in touch. Lane tabs moved onto Home under "All work".
- [x] **Phone layout pass** (12 Dec 2026, 375 px): no sideways overflow on any page. Scroll ↑/↓ buttons hidden on phones (they covered text); the résumé's "On this page" list is hidden on phones so the content starts sooner.
- [x] **Reduced-motion check** (12 Dec 2026): with `prefers-reduced-motion`, no animation keeps running on any page, nothing stays hidden, and the chat's auto-scroll is instant.
- [ ] **Styled 404 page** in the site's look (characters looking lost would fit).
- [ ] **Accessibility pass**: keyboard-only walkthrough (nav tabs, characters, Tell / Show, design viewer, testimonials), screen-reader labels, focus rings in both themes.
- [ ] Remove the dev placeholder designs once every case study has real Show content (or keep them; they're dev-only).
- [ ] Commissioned character art (optional): the SVG characters are stand-ins built to be swapped (`src/components/site/characters.tsx`).

---

## 5. SEO plan (so the site ranks and links share well)

The good news: every page is already server-rendered, so search engines see the real content. What's missing is the metadata and signals around it.

**Technical basics**
- [ ] `src/app/sitemap.ts`: list `/`, `/about`, `/playground`, `/resume` and every `/projects/<slug>` from Payload (with `lastModified` from `updatedAt`).
- [ ] `src/app/robots.ts`: allow everything except `/admin` and `/api`; point to the sitemap.
- [ ] Canonical URLs on each page (`alternates.canonical`), and make `?lane=` / `?view=show` variants canonicalise to the base page.
- [ ] Per-page `<title>` + description: Home (positioning line), About (story summary), each case study (title + TL;DR, which is mostly done), Playground.

**Social previews (LinkedIn, X, Slack, WhatsApp)**
- [ ] Open Graph images generated with `next/og` (`opengraph-image.tsx`): one for the site (name + characters), one per case study (title, lane colour, cover).
- [ ] Twitter/X card tags (`summary_large_image`).

**Structured data (helps Google understand who you are)**
- [ ] JSON-LD `Person` on Home/About: name, job title "Product Designer & Design Engineer", links (LinkedIn, GitHub, Dribbble, Behance), alumniOf ALU.
- [ ] JSON-LD `CreativeWork` on each case study (name, description, date, author).

**Content signals**
- [ ] Descriptive `alt` text on every cover and design (add an Alt field use-guide in Payload; the Media collection already has `alt`).
- [ ] One clear `<h1>` per page (already true) and meaningful headings in case studies.
- [ ] Register the domain in **Google Search Console**, submit the sitemap, and watch the index coverage.
- [ ] Longer term: case-study text is the biggest SEO asset; real, specific write-ups rank better than anything technical.

---

## 6. Analytics — **PostHog, built; waiting for your key**

Decided 9 Dec 2026: PostHog only, kept simple. **No session replays** for now. **Cookieless mode, no cookie banner.**

**Setup**
- [x] Code is in (12 Dec 2026): `src/instrumentation-client.ts` starts PostHog (cookieless, no recordings, no autocapture, no surveys; pageviews on every route change; never on localhost or `/admin`). Traffic goes through `/ingest` on this domain (rewrites in `next.config.ts`). It does nothing until a key is set.
- [ ] **You:** create a PostHog project and turn on **cookieless mode** in its settings (Project settings → Web analytics). PostHog ignores cookieless events until this is on.
- [ ] **You:** in Vercel → Settings → Environment Variables, add `NEXT_PUBLIC_POSTHOG_KEY` (the project API key, starts `phc_`). Production only, unless you want to test on previews first. EU cloud only: also add `NEXT_PUBLIC_POSTHOG_HOST` = `https://eu.i.posthog.com`. Then redeploy.
- [ ] Exclude yourself: PostHog → Settings → "Filter out internal and test users", by your IP.

**What it answers (simple traffic)**
- Visitors and pageviews per page (Home, About, Playground, each case study).
- Where people come from (LinkedIn, X, Google, direct), and from which country/device.

**Events tracked** (named in `src/lib/analytics.ts`, from the link or button clicked)
| Event | When | Properties |
|---|---|---|
| `case_study_opened` | A project card on Home, Up next, or another project link | `slug`, `from` (home / up_next / …) |
| `lane_filter_changed` | All / Design / Engineering tab or a character is clicked | `lane`, `via` (tab / character / bio_link) |
| `case_view_switched` | Tell or Show is clicked | `slug`, `view` (tell / show) |
| `design_opened` | A design is opened in the full-screen viewer | `slug`, `design` |
| `playground_filter_changed` | All / Experiments / Visuals | `filter` |
| `live_site_clicked` | "View live site", or a card that links to a website | `slug`, `site`, `from` |
| `contact_clicked` | Email / LinkedIn / GitHub / Say hi | `channel`, `page` |
| `chat_opened` / `chat_message_sent` | AI chat | `page` (never the message text) |
| `resume_opened` | A link to `/resume` | `from` |
| `resume_saved` / `resume_view_switched` | "Save as PDF" / Formatted–JSON on `/resume` | `view` |
| `outbound_link_clicked` | Any other external link | `site`, `page` |

- [ ] A simple PostHog dashboard: visitors this week, top pages, top referrers, most-opened case studies, Tell vs Show split.

---

## 7. Page-aware AI chat — plan

**Idea:** a small "Ask me" chat that knows the whole site and, on each page, what's on that page. On a case study it can answer "what was the hardest decision here?"; on About, "what tools does he use?". It speaks *about* Ademola, never *as* him.

**Fits the site:** open it by clicking a character (the Design or Engineering character as the chat avatar), or with a small "Ask" pill in the left card.

### How it would work
1. **Knowledge**: the site is small enough to skip a search index (no RAG). A server route builds one text bundle from Payload: About story, experience, skills, tools, and every project's TL;DR, facts and chapter text.
2. **Page context**: the widget sends the current page (path + slug); the server adds that page's full content as context, so answers are tailored to where the visitor is.
3. **Model call**: a Next.js route handler (`src/app/api/chat/route.ts`, Node runtime) calls Claude with the official `@anthropic-ai/sdk`, **streaming** the reply token by token to the widget.
4. **Prompt caching**: the site bundle goes in the system prompt with `cache_control`, so after the first question it's read from cache at ~10% of the input price. The page-specific context and the visitor's question come after the cached part. (Payload edits change the bundle and naturally refresh the cache.)

### Model — **decided: Claude Sonnet 5.5** (`claude-sonnet-5-5`)

Decided 9 Dec 2026. Reference prices (Anthropic list, per million tokens):
| Model | ID | Input | Output | Fit |
|---|---|---|---|---|
| Claude Opus 5.5 | `claude-opus-5-5` | $4.00 | $20.00 | Best answers; default recommendation |
| Claude Sonnet 5.5 | `claude-sonnet-5-5` | $2.00 | $10.00 | Strong, half the price |
| Claude Haiku 5.5 | `claude-haiku-5-5` | $0.10 | $0.50 | Cheapest, fastest |

Rough feel on Sonnet 5.5: a cached site bundle of ~15K tokens plus a short answer is roughly **half a cent to two cents per question** (cache reads are $0.10 per million tokens on this model).

Settings to use: low `effort` for chat (fast, concise), streaming, and the server-side refusal **fallback** (`fallbacks: "default"`, which re-runs a declined request on another model automatically).

### Guardrails and cost control
- [ ] **Scope**: system prompt limits it to questions about Ademola, his work and how to contact him; politely declines anything else; never invents facts beyond the site content; points to email for anything it doesn't know.
- [ ] **Rate limiting** (decided): per visitor, e.g. 10 messages per 10 minutes and 30 per day, keyed on IP; a friendly "you've asked a lot, email me instead" message when hit. Stored in a small Redis (Upstash via the Vercel Marketplace) so limits hold across serverless instances. Plus bot protection (Vercel BotID) on the route.
- [ ] **Caps**: short replies (bounded `max_tokens`), a cap on conversation length, and a monthly **spend limit** set in the Anthropic Console.
- [ ] **Secrets**: `ANTHROPIC_API_KEY` stored in Vercel environment variables only; never sent to the browser.
- [ ] **Privacy + logging** (decided: anonymous): say in the widget that messages are processed by an AI provider. Log questions **anonymously** only (no IP, no name, no email; just the question, the page and a timestamp) to learn what visitors want to know. Answers that contain an email a visitor typed are not logged.
- [ ] **Quality check**: a small list of 20 realistic visitor questions to test answers against before launch.

### Front end — done (10 Dec 2026, branch `ai-chat-preview`)
- [x] Floating chat character, bottom-right on desktop; a page-tailored label slides out on hover ("Ask about my work" / "this case study" / "more about me" / "the playground"). Scroll ↑ / ↓ buttons stack above it; the theme switch moved top-right.
- [x] Chat panel (desktop card; bottom sheet on phones) with page-aware suggested questions and mock streamed answers, marked "Preview". On phones the chat character also sits bottom-right, and its label shows briefly on each new page. On `/resume` the label reads "Ask about my experience".
- [ ] Wire it to the real route below, then remove the mock answers and the Preview tag.

### Decisions
- [x] Model: **Claude Sonnet 5.5** (9 Dec 2026)
- [x] Logging: **anonymous** questions only (9 Dec 2026)
- [x] Rate limits: **yes**, per visitor (9 Dec 2026)
- [x] Entry point: an **"Ask about my work" pill** (left card on desktop, mobile menu on phones); the character is the chat's avatar. Not character clicks, which already switch lanes on Home (9 Dec 2026). *Changed 10 Dec 2026:* on desktop it's a floating chat character, bottom-right, with the label on hover.
- [x] Monthly budget: **$10/month** spend limit in the Anthropic Console (9 Dec 2026)
- [x] Rate-limit storage: **Upstash Redis** via the Vercel Marketplace (9 Dec 2026)
- [x] Anonymous logs: a Payload collection **"Chat questions"** (question, page, time) (9 Dec 2026)
