# Claude Code task: fix the SEO, GEO and AEO issues on fpstest.pro

You are working in the fpstest repo (Next.js App Router, TypeScript, deployed on Vercel from `main`). An audit on 2026-12-02 found the issues below. Fix all of them in the order given, one phase at a time.

## Ground rules

1. Before changing anything, read `CLAUDE.md` and `AGENTS.md` and follow them. AGENTS.md says this Next.js version has breaking changes, so check `node_modules/next/dist/docs/` before you use any metadata or routing API you aren't sure of.
2. Read every file listed under "Critical Files" in CLAUDE.md before you touch any feature.
3. Don't change any URL, slug or route. Don't delete any page.
4. Don't change how the tools work (their React logic and measurements). Only change copy, metadata, schema and layout around them.
5. Match the existing code style: inline `CSSProperties` style tokens, the existing JSON-LD pattern (`<script type="application/ld+json" dangerouslySetInnerHTML=...>`) and the `BlogPost` data shape in `lib/blog-posts/types.ts`. If you add a field to `BlogPost`, make it optional so existing posts still compile.
6. All new copy: plain, direct English for gamers, short paragraphs, no hype. No em dashes or en dashes in new body copy; use commas, colons or short sentences. Contractions are fine.
7. Git: commit straight to `main`, one commit per phase, with clear messages (for example `seo: phase 1 trust and identity`). Before every commit run `npm run lint` and `npm run build`, and fix every error. Never commit a failing build. Push after each phase so Vercel deploys.
8. When everything is done, give me a short summary: files changed per phase, anything you skipped and why, and anything I must do by hand.

## Site facts to use

- Brand: FPS Test, https://fpstest.pro
- Owner and author: **Abdul Shakoor**
- Bio to build on: "Built by Abdul Shakoor, a freelance web developer and PC gamer from Pakistan, with 5+ years in video and web work."
- No author photo. Where a Person image is optional, leave it out.
- Public email: **hello@fpstest.pro**
- The only sameAs profile: the FPS Test Chrome extension, Web Store ID `cddobdpopdcfekelmgjnbdegmgkbfonn`. Use `https://chromewebstore.google.com/detail/cddobdpopdcfekelmgjnbdegmgkbfonn`. Put it in a constant in `lib/constants.ts` (for example `SITE.chromeExtensionUrl`) so it's easy to change later.

---

## Phase 1: Trust and identity (Critical)

**1.1 Rewrite `/about` (`app/about/page.tsx`)**
- Keep the H1 "About FPS Test" and the existing sections, but rewrite "Who Runs This Site" to name Abdul Shakoor and use the bio above. Add 2 or 3 sentences on why he built the tools (wanting accurate browser FPS, 1% low and frame time numbers without installing software) and how the tests are checked (requestAnimationFrame timing, results capped by display refresh rate).
- Add a short "Find FPS Test elsewhere" line that links to the Chrome extension.
- Remove the sentence about "the contact form below" (there's no form on this page). Replace it with a link to `/contact` and the email hello@fpstest.pro.
- Target about 500 to 600 words of body copy.
- Update the page's meta description to mention who built it.

**1.2 Email**
- In `components/ui/ContactForm.tsx`, change the visible mailto link and its text from `contact@toolsbracker.com` to `hello@fpstest.pro`.
- Search the whole repo (`grep -rn "toolsbracker" --include=*.ts* .`, ignoring node_modules) and replace every other user-facing mention.
- **Do NOT change the `to:` address in `app/api/contact/route.ts`.** Leave form submissions going to the current inbox, because hello@fpstest.pro forwarding isn't set up yet. Add a one-line comment there: `// TODO: switch to hello@fpstest.pro once forwarding is live`.

**1.3 Site-wide Organization + Person schema**
- Create one shared schema helper, for example `lib/schema.ts`, that exports:
  - `ORGANIZATION`: `@type: Organization`, `@id: https://fpstest.pro/#organization`, name, url, logo (`https://fpstest.pro/favicon-512x512.png`), description, `email: hello@fpstest.pro`, `founder: { '@id': 'https://fpstest.pro/#abdul-shakoor' }`, `sameAs: [chrome extension URL]`, and contactPoint (customer support, url /contact, email).
  - `AUTHOR`: `@type: Person`, `@id: https://fpstest.pro/#abdul-shakoor`, name "Abdul Shakoor", url `https://fpstest.pro/about`, jobTitle "Web Developer", `worksFor: { '@id': 'https://fpstest.pro/#organization' }`, `knowsAbout: ['frame rate', 'monitor refresh rate', 'input lag', 'PC gaming performance', 'web development']`.
- Output ORGANIZATION and AUTHOR together as one `@graph` JSON-LD block in `app/layout.tsx`, so they're on every page.
- Remove the separate ORG_SCHEMA from `app/about/page.tsx` so there aren't two conflicting Organization blocks. The About page can instead output an `AboutPage` schema whose `mainEntity` references the Person by `@id`.

**1.4 Blog author**
- In `app/blog/[slug]/page.tsx`, change the Article schema `author` from the Organization to `{ '@type': 'Person', '@id': 'https://fpstest.pro/#abdul-shakoor', name: 'Abdul Shakoor', url: 'https://fpstest.pro/about' }`. Keep `publisher` as the Organization (reference it by `@id`).
- Add a visible byline under the H1 of every post: "By Abdul Shakoor · Updated {lastModified, formatted like June 17, 2026}", where the name links to `/about`. Style it to match the existing date or meta text on the page.
- In `app/layout.tsx` metadata, set `authors: [{ name: 'Abdul Shakoor', url: 'https://fpstest.pro/about' }]`. Keep `creator: 'FPS Test'`.

Commit: `seo: phase 1 trust and identity`

---

## Phase 2: Technical SEO (High)

**2.1 Homepage og:image**
In `app/page.tsx`, the `openGraph` object overrides the layout's openGraph without `images`, so the homepage has no og:image. Add `images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'FPS Test: free online FPS tester' }]`, plus `type: 'website'` and `siteName: 'FPS Test'`. Check every other page that sets `openGraph` and add `images` (and `siteName`) wherever they're missing. Blog posts should keep using their hero image.

**2.2 Per-page Twitter tags**
Right now every page shares the layout's `twitter.title`. On every page that sets its own `title` and `description` (homepage, /tools, all 6 tools, /blog, each post, /about, /contact), add a `twitter: { card: 'summary_large_image', title, description }` that matches that page's openGraph title and description. Blog posts should use their hero image for `twitter.images`.

**2.3 Shorter tool titles**
The layout template adds ` | FPS Test` (11 characters), so each `title` value must be 49 characters or less. Use these:
- fps-test: `FPS Tester: Online FPS Benchmark with 1% Low`
- frame-comparison: `FPS Comparison: 60 vs 120 vs 144 FPS Side by Side`
- hz-detector: `Refresh Rate Test: Check Your Monitor Hz Online`
- ufo-test: `UFO FPS Test: See 30 vs 60 vs 144 FPS`
- fps-reaction-test: `FPS Reaction Test: How Fast Are Your Reflexes?`
- input-lag-test: `Input Lag Test: Measure Browser Response Latency`
Check that every final title (including the suffix) is 60 characters or less. Update each page's `openGraph.title` to match. Also trim the homepage meta description to 160 characters or less (it's about 175 now).

**2.4 Real sitemap dates**
In `app/sitemap.ts`, replace the single `CONTENT_DATE` for everything. Blog posts already use their own date, so keep that working through `post.lastModified`. For static pages and tools, add a `lastModified` map in `lib/constants.ts` (one ISO date per route), set to today's date for every page you change in this task. Remove `changeFrequency` and `priority` only if the Next.js docs in node_modules say they're deprecated; otherwise leave them.

**2.5 WebApplication schema on each tool**
On each of the 6 tool pages, add a `WebApplication` object next to the existing FAQPage and BreadcrumbList: name (the tool name), url (canonical), description (the meta description), `applicationCategory: 'UtilitiesApplication'`, `operatingSystem: 'Any'`, `browserRequirements: 'Requires JavaScript and a modern browser'`, `isAccessibleForFree: true`, `offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }`, and `publisher: { '@id': 'https://fpstest.pro/#organization' }`. Put a shared builder in `lib/schema.ts` instead of copying the object 6 times.

**2.6 llms.txt**
Create `public/llms.txt` in the llms.txt format:
```
# FPS Test

> Free browser-based FPS and gaming performance tests by Abdul Shakoor. No download, no signup.

## Tools
- [FPS Test](https://fpstest.pro/tools/fps-test): one line description
... (all 6 tools)

## Guides
- [What Is a Good FPS for Gaming?](https://fpstest.pro/blog/what-is-a-good-fps-for-gaming): one line description
... (all 6 posts)

## About
- [About](https://fpstest.pro/about)
- [Contact](https://fpstest.pro/contact)
```
Build the descriptions from each page's meta description, shortened to one sentence.

Commit: `seo: phase 2 technical fixes`

---

## Phase 3: Content (High)

**3.1 UFO cannibalization (keep URL `/blog/ufo-fps-test`)**
The post and `/tools/ufo-test` both target "ufo fps test". Keep that keyword on the tool page and move the post to an informational, troubleshooting angle:
- `title` / H1: `Why Is My UFO Test Stuck at 60 FPS? Results Explained`
- `metaTitle`: `UFO Test Stuck at 60 FPS? Fixes and Results Explained` (49 chars or less before the suffix)
- New `metaDescription` (150 to 160 chars) about fixing a 60 FPS cap and reading UFO test results.
- Rewrite the intro so it's about troubleshooting and reading results. Move the "Why Is My UFO Test Stuck at 60 FPS?" section up so it's first.
- In the first 150 words, add an in-body link to `/tools/ufo-test` with the anchor text "UFO FPS test".
- Update its `excerpt` on the blog index.
- Set `lastModified` to today (keep `publishedAt` as it is).
- Check the tool page `/tools/ufo-test`: keep "UFO FPS Test" in its H1, and add a link to the post in its body using the anchor "why your UFO test is stuck at 60 FPS".

**3.2 Expand FPS Reaction Test (`app/tools/fps-reaction-test/page.tsx`)**
Today it's about 350 words with 3 FAQs. Bring it to 850 to 1,000 words. Keep the existing sections and add:
- "What Is a Good Reaction Time for FPS Games?": a table with tiers (for example under 150 ms elite, 150 to 200 ms competitive, 200 to 250 ms average, 250+ ms slow). Note that typical human visual reaction time averages about 250 ms.
- "How Monitor Hz and FPS Affect Your Reaction Time": frame time at 60, 144 and 240 Hz (16.7, 6.9 and 4.2 ms) and why the delay adds up. Link to `/tools/hz-detector` and `/tools/input-lag-test`.
- "How to Improve Your Reaction Time": a numbered list of 5 to 7 practical tips.
- Raise the FAQ count to 6, and update the FAQPage schema to match the visible FAQs exactly.

**3.3 Real `/tools` hub (`app/tools/page.tsx`)**
Add a 150 to 200 word intro under the H1 explaining what the tools measure and which one to start with. Under each tool link, add a 2 sentence description (what it measures, when to use it). Add an H2 "Which Test Should You Run?" with a short table: Goal | Tool (for example "Check my real frame rate" → FPS Test). Target 450+ words total. Update the CollectionPage schema to include an `ItemList` of the 6 tools.

Commit: `seo: phase 3 content`

---

## Phase 4: Answer engine optimization (Medium)

**4.1 Quick answer boxes**
- Add an optional `quickAnswer?: string` field to `BlogPost`, and render it right under the H1 and byline as a highlighted box (use the existing card style tokens and the accent color) with a small label "Quick answer".
- Write a 40 to 60 word quickAnswer for all 6 posts. It must directly answer the title question in the first sentence, with numbers. Example for the 1% low post: "1% low FPS is the average frame rate of your slowest 1% of frames. It shows stutter that average FPS hides. If your average is 144 FPS but your 1% low is 60, you'll feel hitches. Aim for a 1% low that's at least half your average."
- Make a small shared `QuickAnswer` component and add the same kind of box under the H1 of all 6 tool pages, answering the main question for each tool (for example "What is a UFO FPS test?", "How do I check my monitor refresh rate?").
- Count the words in each box and keep every one between 40 and 60.

**4.2 Numbered steps + HowTo schema**
- `how-to-increase-fps-in-fortnite` and `how-to-increase-fps-in-minecraft`: add an optional `steps?: { name: string; text: string }[]` field to `BlogPost`. Turn each post's main fixes into 6 to 8 steps, render them as a numbered `<ol>` in a section called "Step by Step: How to Increase FPS in [Game]", and output `HowTo` JSON-LD from the same data (name, step array with `HowToStep` name and text, totalTime if it makes sense). Keep the existing prose sections, but trim any repeated content.
- On the homepage section "How to Test Your FPS Online", render the steps as an `<ol>` and add matching `HowTo` JSON-LD.
- On each tool page section titled "How to Use ..." or "How to Take ...", make sure the steps are an `<ol>` and add `HowTo` JSON-LD.

**4.3 Outbound sources**
Add 2 or 3 real, authoritative outbound links to each of the 6 posts, placed inline where the claim is made. Only link to official or well-known sources, for example Blur Busters (blurbusters.com) and TestUFO (testufo.com) for the UFO post, NVIDIA's Reflex page for latency claims, Riot's Valorant support pages for Valorant settings, Epic's Fortnite support for Performance Mode, Microsoft support for Windows display or Game Bar steps, and Sodium on Modrinth for Minecraft. Use `rel="noopener"` and `target="_blank"`. If you can't verify that a URL exists, use the site's homepage instead of guessing a deep link. If content is stored as plain strings in the BlogPost data, check how `content` is rendered first (markdown, HTML or plain) and add links in the format the renderer supports. If it supports none, add an optional `sources?: { label: string; url: string }[]` field and render a "Sources" list at the end of each post.

**4.4 FAQ headings**
Wherever FAQ questions render as plain text (blog posts and tool pages), render each question as an `<h3>`, keeping the current look with styles. The FAQPage schema must match the visible questions and answers exactly.

Commit: `seo: phase 4 answer engine optimization`

---

## Phase 5: Cleanup (Quick wins)

1. Link the unlinked mentions: every "the free FPS test on this site" → `/tools/fps-test`, and every "our free UFO motion test" or "Monitor Hz Detector" mention in body copy that isn't a link → the matching tool. Search all posts and tool pages.
2. Fix the typo "5times" → "5 times" on `/tools/input-lag-test`.
3. Remove or rename the first H2s that repeat the H1 word for word on `/tools/fps-reaction-test` ("FPS Reaction Test"), `/tools/hz-detector` ("Refresh Rate Test") and `/tools/input-lag-test` ("Input Lag Test"). If it's the heading above the tool widget, change it to something like "Start the Test", or make it a visually hidden label instead of an H2.
4. Fix mismatched image alts: in `good-fps-for-valorant`, change the hero alt (currently about the reaction time test) to describe Valorant FPS targets. In `how-to-increase-fps-in-fortnite`, change the hero alt (currently "FPS comparison tool...") to describe boosting Fortnite FPS. Check every other `heroAlt` and section image alt, and make sure each one describes the actual image and topic.
5. Make sure every page has exactly one H1.

Commit: `seo: phase 5 cleanup`

---

## Final checks before your summary

- `npm run lint` and `npm run build` pass with no errors.
- Start the production build locally (`npm run start`) and, with curl, confirm on `/`, `/tools/fps-test`, `/blog/1-percent-low-fps` and `/about` that:
  - each page has og:image, a unique twitter:title, and the right canonical
  - the JSON-LD parses as valid JSON (pipe it through `node -e` and JSON.parse), and contains the expected types (Organization and Person on every page, WebApplication + FAQPage + BreadcrumbList + HowTo on tools, Article with a Person author on posts)
  - `/llms.txt` and `/sitemap.xml` load, and the sitemap shows the new dates
- `grep` the built output and the source for any leftover `contact@toolsbracker.com` outside `app/api/contact/route.ts`.
- List every final page title with its character count.

## Things for me to do by hand (put these in your summary)

- Set up email forwarding for hello@fpstest.pro (for example ImprovMX, free) and then change the `to:` address in `app/api/contact/route.ts`.
- After deploy, test 3 URLs in Google's Rich Results Test, then request indexing in Search Console for the homepage, /about, /tools and the UFO post.
