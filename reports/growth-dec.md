# Growth-Dec Report (Phases 1 to 3)

Branch: `growth-dec`. Not deployed. `npx tsc --noEmit` and `npm run build`
both pass after every phase. No new npm packages. No URLs changed. No new
English pages created. Tool stays first on screen on every page touched.

---

## PHASE 1 — Make /tools/ufo-test the best UFO test page

File: `app/tools/ufo-test/page.tsx` (page content + metadata)
Also: `lib/constants.ts` (sitemap lastModified bumped to 2026-12-07)

The tool component `components/tools/UfoTest.tsx` was NOT changed. It already
shows the detected refresh rate big at the top (Phase 1 item 2) and already
runs four labeled lanes at once at 30, 60, 120 and 144 FPS (Phase 1 item 3),
so those two requirements were already met.

### Title / H1 / meta (old -> new)

- Title (SEO): `UFO FPS Test: See 30 vs 60 vs 144 FPS` (36 chars, too short)
  -> `UFO Test: Alien FPS and Refresh Rate Test (60 to 240Hz)` (55 chars).
- H1: `UFO FPS Test — See 30, 60, 120 and 144 FPS` (contained an em dash,
  which breaks the no-em-dash rule) -> `UFO Test: Check Your FPS and Refresh Rate`.
- Meta description -> `Free UFO test, also the alien test. Watch motion at
  30, 60, 120 and 144 FPS, see your refresh rate, motion blur and ghosting.
  Works in your browser.` (147 chars, under 155). Mentions UFO, alien test,
  120/144, refresh rate, motion blur, ghosting, free, browser.
- WebApplication schema name: `UFO FPS Test` -> `UFO Test`.
- Breadcrumb label: `UFO FPS Test` -> `UFO Test`.

### New H2 content sections added (all with real, non-invented copy)

- `UFO Test at 120Hz` (~95 words) — what the 120 lane should look like vs 60,
  tied to the query "ufo test 120 fps".
- `UFO Test at 144Hz, 165Hz and 240Hz` (~110 words) + refresh-rate table.
  Table now includes a 165Hz row (was 60/120/144/240/360; now adds 165).
- `Why It Is Called the Alien Test` (~95 words) — alien / alien fps test /
  ovni naming.
- `Why My UFO Test Shows the Wrong Hz` (~150 words) — practical fixes list:
  Windows display settings, cable, correct port, power saving, browser/tabs,
  V-Sync/frame cap. No invented numbers.
- `How to Use the UFO Test on a Phone or Tablet` (~120 words) — mobile usage,
  brightness, battery saver, 90/120Hz phones.

Kept from before: `What Is the UFO Test?`, `How to Use the UFO Motion Test`,
`What the FPS Lanes Mean` (table), `Ghosting and Motion Blur` (table),
`How to Read Your UFO Test Results`. ("Tracks" relabeled to "lanes" for
consistency.)

### FAQ (rebuilt to 8 Qs, schema matches visible text exactly)

1. Is the UFO test free?
2. What does the UFO test at 120Hz show?
3. Can the UFO test show multiple frame rates at once?
4. How does the UFO test detect my refresh rate?
5. What is ghosting on the UFO test?
6. Does the UFO test work on a phone or tablet?
7. Is the UFO test the same as the alien or ovni test?
8. Is this the same tool as TestUFO? (the single fair, non-affiliated mention,
   placed only in an FAQ answer per the rules)

### Internal links from the UFO page (Phase 1 item 7)

- frame comparison: "frame rate comparison tool" (144Hz section)
- FPS reaction test: "FPS reaction test" (phone/tablet section)
- Valorant post: "a good FPS for Valorant" (144Hz section)
- Plus existing links to the Hz detector and the UFO blog guide.

### Owner result placeholder (Phase 1 item 6) — NEEDS OWNER INPUT

In `app/tools/ufo-test/page.tsx`:
```
const OWNER_RESULT: string = '' // [YOUR RESULT HERE]
```
While the string is empty, nothing renders. Fill it with your real monitor
result (model, detected Hz, what you saw) and a "My Own UFO Test Result"
section appears automatically. An example is in the comment just above it.

---

## PHASE 2 — Fix CTR on posts already on page 1

### /blog/good-fps-for-valorant — `lib/blog-posts/good-fps-for-valorant.ts`

- H1 title: `What Is a Good FPS for Valorant?` ->
  `Good FPS for Valorant: Is 60, 144 or 240 Enough?`
- metaTitle: `Good FPS for Valorant: Target Frame Rate & Best Settings` ->
  `Good FPS for Valorant: Is 60, 144 or 240 Enough?` (48 chars)
- metaDescription -> `What is a good FPS for Valorant? 60 is the floor, 144
  matches most monitors, and 240+ is ideal for ranked. Here is how much FPS
  you actually need and why.` (direct answer).
- Added a quick-answer table near the top ("Good FPS for Valorant at a
  Glance"): 60 / 100 / 144 / 200 / 240+ FPS, each with a short verdict. Only
  claims the post already supports.
- Added 4 question H2 sections matching the queries: `Is 60 FPS Good for
  Valorant?`, `Is 144 FPS Good for Valorant?`, `Is 200 FPS Good for
  Valorant?`, `Does FPS Matter in Valorant?`
- Internal links now in body: FPS test, UFO test, 1% low post, FPS reaction
  test (4 internal, meets the min-4 rule).
- lastModified -> 2026-12-07.
- Approx word count: ~700 -> ~1030 words (grew to fit the required new
  sections; topic demands it).

### /blog/1-percent-low-fps — `lib/blog-posts/1-percent-low-fps.ts`

- H1 title: `What Is 1% Low FPS and Why It Matters` ->
  `What Is 1% Low FPS? What Good 1% Lows Look Like`
- metaTitle -> same (47 chars). metaDescription kept (already answers).
- Kept the existing `quickAnswer` box as the 2-line answer at the top.
- Added a simple worked example table to the first section: two PCs both
  averaging 120 FPS, one with a 95 1% low (smooth), one with 45 (stutters).
  Illustrative, consistent with the post's own narrative.
- Internal links now in body: FPS test, good-FPS-for-gaming post, UFO test,
  frame comparison (4 internal).
- lastModified -> 2026-12-07.

### /blog/what-is-a-good-fps-for-gaming — `lib/blog-posts/what-is-a-good-fps-for-gaming.ts`

- metaTitle: `What Is a Good FPS for Gaming? 30 vs 60 vs 120 vs 144` ->
  `What Is a Good FPS for Gaming? 30 vs 60 vs 144 FPS` (per the plan).
- H1 title unchanged (`What Is a Good FPS for Gaming?`). metaDescription kept
  (already answers directly).
- Added a quick-answer table near the top ("Good FPS for Gaming at a
  Glance"): 30 / 60 / 120 / 144 / 240 FPS with verdicts.
- Internal links now in body: FPS test, Hz detector, UFO test, 1% low post
  (4 internal).
- lastModified -> 2026-12-07.

---

## PHASE 3 — Push frame comparison and FPS reaction test

### /tools/frame-comparison — `app/tools/frame-comparison/page.tsx`

- Added `What Changes at Each Frame Rate` section with the requested per-rate
  comparison table (30 vs 60 vs 120 vs 144 FPS; columns: Frame Rate, Frame
  Time, What You See, Best For).
- Added `60 FPS vs 144 FPS: Is the Difference Worth It?` section targeting the
  "60 fps vs 144 fps test" query, with links to the UFO test and the FPS test.
- Below-tool content is now ~620 words (within the 500 to 800 target),
  including a 4-item FAQ (already present, kept) and links to UFO test (x2),
  FPS test and the Hz detector.
- Title, H1, meta unchanged (already fine). No URL change.

### /tools/fps-reaction-test — `app/tools/fps-reaction-test/page.tsx`

- Added `Why FPS Reaction Time Is Its Own Thing` section (~140 words) to make
  the page clearly about reaction time in FPS games and distinct from a
  generic click/reaction test. No text copied from toolsbracker.com or any
  other site; written from scratch.
- Added 2 FAQs: "Is this the same as a generic reaction time test?" and
  "Can I use this to warm up before ranked?" (now 8 FAQs total, schema
  matches).
- Internal links now in body: UFO test, Valorant post (new) plus the existing
  Hz detector and input lag test (4 internal).
- Title, H1, meta unchanged. No URL change.

---

## Global rule compliance

- No invented stats, studies, quotes or test results. Frame-time figures
  (8.3ms at 120Hz, 6.9ms at 144Hz, 6.1ms at 165Hz, 4.2ms at 240Hz) are
  arithmetic (1000 / Hz). Example tables are labelled as illustrative.
- Voice kept gamer-to-gamer, short paragraphs, no em dashes (verified: 0
  em dashes in all six changed files).
- TestUFO appears exactly once, in a UFO-page FAQ answer, described as an
  independent, non-affiliated tool. Never in any title, H1 or meta.
- No design, wording or branding copied from Blur Busters TestUFO.

## Things skipped / deliberately NOT done

- Phase 4 (localization pt/es/id) and Phase 5 — not started, as instructed.
- `components/tools/UfoTest.tsx` logic left unchanged (it already satisfied
  Phase 1 items 2 and 3). The lanes are fixed at 30/60/120/144 rather than
  full/half/quarter of the detected rate; the fixed labels are better for the
  "ufo test 120 fps" / "144" queries, so this was kept on purpose.

## Post-merge addendum (ship pass)

- Valorant H1 restored to "What Is a Good FPS for Valorant?"; new SEO meta
  title kept.
- `/blog/ufo-fps-test` merged into `/tools/ufo-test`. New non-duplicate
  sections moved onto the tool page: "FPS vs Hz: Why Your Monitor Is the
  Bottleneck", "The Science Behind the Test" (sample and hold, persistence of
  vision, MPRT), "Why FPS Drops When You Move the Mouse", "How to Get the Most
  Accurate UFO Test Results" (G-Sync/FreeSync off, close apps, plug in). The
  wrong-Hz list gained an outdated-GPU-drivers entry and sharper cable detail.
  3 non-duplicate FAQs added (60 FPS on 144Hz, UFO test vs FPS counter, mouse
  polling). Duplicate sections/FAQs were dropped. FAQ schema still matches
  visible text.
- The post file was deleted, removed from `lib/blog-posts/index.ts` (so it
  drops out of the generated sitemap) and from `public/llms.txt`. A permanent
  redirect `/blog/ufo-fps-test -> /tools/ufo-test` was added in
  `next.config.ts`. Orphan hero image left in `public/images/blog/` (unused,
  harmless).

## Needs owner action

1. Fill `OWNER_RESULT` in `app/tools/ufo-test/page.tsx` with your real monitor
   result (optional, renders nothing until filled).
2. Review, then deploy (per the plan, deploy was intentionally not run).
3. Still outstanding from earlier rounds: add the Web3Forms env var in Vercel.
