# Legions Website Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Revamp the Legions website into a warm, dignified service-club voice (Rotary/Lions/Kiwanis modeled) with a three-pillar page structure (Who We Are, What We Do, Get Involved) and sub-pages, removing the startup-slick tone.

**Architecture:** Keep the existing Next.js 14 app, design system, and components. The core change is copy, page routing, and navigation. Content lives in `src/content/site.json` (rewritten) plus a new `src/content/pages/` set of route data files. Existing `SignupForm`, `GlassSurface`, `ProjectPreviewCard`, hero, nav, and footer are reused. Roads for the 5 featured project pages are reparented under `/what-we-do`.

**Tech Stack:** Next.js 14 (App Router), React 18, TypeScript, existing CSS design system (dark `bg-deep`, teal `accent`, Inter body + Space Grotesk headings).

## Global Constraints (from spec, copied verbatim)

- **No em dashes anywhere, ever.** Not in headlines, body copy, or lists. Rewrite sentence structure entirely rather than using one. Zero exceptions. Also no en-dash used as a sentence separator. (U+2014 `—` and U+2013 `–` must not appear in any copy.)
- **Nothing may read as AI-generated.** No "it's not just X, it's Y" constructions. No rule-of-three throat-clearing openers. No "in a world where...". No summary-recap endings. No stock transitions like "moreover" or "furthermore."
- **No machine-smoothed, artificially uniform sentences.** Vary sentence length aggressively. No repeating rhythm or symmetrical paragraph structure.
- **Every claim, number, and fact must be real and specific.** Never invent statistics, quotes, dates, or events not explicitly provided. Missing info gets a clear note, never a fabricated gap-filler.
- **No corporate or startup-slick tone.** Warmth and dignity over cleverness.
- Footer shows "Legions. Dar es Salaam, Tanzania.", an Instagram link (instagram.com/legions.tz), and "© 2026 Legions Tz. All rights reserved." **No email address.**

---

### Task 1: Rewrite site content JSON in the service-club voice

**Files:**
- Rewrite: `src/content/site.json`
- Modify: none yet (types updated in Task 2)

**Interfaces:**
- Produces: a new `src/content/site.json` shape consumed by layout, nav, footer, and pages. Contains: `site` (brandLine, heroHeadline, heroSubhead, footerMeta, instagramUrl, copyrightText), `pillars` array (Who We Are / What We Do / Get Involved with eyebrow, title, intro, subLinks), `identity` (the Rotarian-style declarative opener), `story` (Our Story copy), `values` (4 values), `howWereRun`, `causes` (list), `impact` (3 stat blocks each with number + context), `getInvolved` copy, `donate` (Airtel Money detail), and `volunteer`/`join` copy.

- [ ] **Step 1: Write the rewritten `site.json`**

Rewrite all copy to the new voice. Preserve every real fact, number, and project name. No em dashes, no AI-isms, varied sentence length. Key content:

- identity opener (Rotarian style, one declarative sentence about who Legions is, not what it wants).
- story: Legions began 2022; students who would not wait until they were "old enough"; friends helping around the neighborhood grew into showing up wherever need is greatest, from food drives during Ramadhan to renovating housing for cancer patients. Every person regardless of age has something to give. Members give time because they want a better community. Some join for a single project and stay for years; others show up one afternoon and that is exactly the kind of help needed too. No minimum commitment to care about your city. The standard that ties every project: do the work ourselves, track every shilling, measure by what actually got done.
- values: Transparency (every donation tracked in to spent, any member or donor can ask to see it). Action (measured by what is done, not planned; project finished when work is visible). Opportunity for everyone (no experience, title, or age needed; most active members joined as high schoolers). Community first (every project responds to something real in Dar es Salaam).
- howWereRun: no paid staff, no office; projects planned and carried out by members, funded by donations raised through our own networks, completed by people who show up and do the physical work.
- causes: feeding families; supporting patients and families through healthcare; reforesting neighborhoods; building lasting infrastructure like clean water wells; clearing the coastline of waste.
- impact: 1,200+ fasting individuals fed through the 2026 Ramadhan food drive, 100% of funds directly to food; 170+ trees planted across Dar es Salaam with Humanitree; 1 hand pump well built in 2024 giving lasting clean water.
- donate: every shilling goes directly to the work (food packages, construction materials, paint, supplies); nothing held back for administration; every project publishes what it raised and how it was spent. Airtel Money: +255 688 972 009 (Imran Osman).
- footerMeta: "Legions. Dar es Salaam, Tanzania." instagramUrl: "https://instagram.com/legions.tz", copyrightText: "© 2026 Legions Tz. All rights reserved."

- [ ] **Step 2: Check no em/en dashes in the file**

Run: `grep -n $'\u2014\|\u2013' src/content/site.json`
Expected: no matches (empty output). If matches, rewrite those lines.

- [ ] **Step 3: Check build still parses JSON**

Run: `node -e "JSON.parse(require('fs').readFileSync('src/content/site.json','utf8')); console.log('ok')"`
Expected: `ok`

- [ ] **Step 4: Commit**

```bash
git add src/content/site.json
git commit -m "feat(about): rewrite site content in service-club voice"
```

---

### Task 2: Update content types and route data helpers

**Files:**
- Modify: `src/lib/content.ts` (align `SiteContent` type to new site.json shape; keep `readContent`)
- Create: `src/lib/causes.ts` (list + impact data helpers)

**Interfaces:**
- Consumes: the new `site.json` shape from Task 1.
- Produces: typed `SiteContent` reflecting the new JSON; `readContent()` unchanged signature returning `SiteContent`.

- [ ] **Step 1: Update the `SiteContent` type**

Change the type in `src/lib/content.ts` to match the new JSON shape (site, pillars, identity, story, values, howWereRun, causes, impact, getInvolved, donate, volunteer, join). Keep `readContent()` and `getDefaultContent()` working. Since pages no longer read the old `pages.home`/`pages.about` shapes, drop those from the type.

- [ ] **Step 2: Create `src/lib/causes.ts`**

Export `CAUSES: string[]` and `IMPACT: { number: string; label: string; context: string }[]` and `FEATURED_PROJECTS: { slug: string; title: string; subtitle: string; href: string; headline: string; body: string[] }[]` with the five projects (ramadhan, ujasiri-house, tree-planting, amsen-visits, coastal-cleanups) using copy from the spec and real supplied details.

- [ ] **Step 3: Commit**

```bash
git add src/lib/content.ts src/lib/causes.ts
git commit -m "feat(about): add content types and causes helpers"
```

---

### Task 3: Update navigation and footer

**Files:**
- Modify: `src/components/Nav.tsx`
- Modify: `src/components/Footer.tsx`

**Interfaces:**
- Consumes: `site.json` (brandLine, instagramUrl, copyrightText, footerMeta) via props from layout.
- Produces: nav with pillar links (Home, Who We Are -> /about, What We Do -> /what-we-do, Get Involved -> /get-involved) and a "Find your place" CTA to /get-involved/volunteer; footer with no email.

- [ ] **Step 1: Rewrite `Nav.tsx` links**

Update the `links` array to: Home (/), Who We Are (/about), What We Do (/what-we-do), Get Involved (/get-involved). Add sub-page awareness so parents highlight on child routes via `pathname.startsWith`. Keep logo, brandline, mobile menu, and the CTA button (change label to "Find your place" -> /get-involved/volunteer).

- [ ] **Step 2: Rewrite `Footer.tsx`**

Remove the `email` prop. Show "Legions. Dar es Salaam, Tanzania." text, Instagram icon link to `instagramUrl`, and `copyrightText`. Update `layout.tsx` call site to stop passing `email`.

- [ ] **Step 3: Build check**

Run: `npm run build`
Expected: passes (no TS errors from removed `email` prop).

- [ ] **Step 4: Check no em/en dashes**

Run: `grep -n $'\u2014\|\u2013' src/components/Nav.tsx src/components/Footer.tsx`
Expected: no matches.

- [ ] **Step 5: Commit**

```bash
git add src/components/Nav.tsx src/components/Footer.tsx src/app/layout.tsx
git commit -m "feat(nav): restructure nav to three pillars and drop footer email"
```

---

### Task 4: Add redirects for old routes

**Files:**
- Modify: `next.config.mjs`

**Interfaces:**
- Consumes: new pillar routes (created in later tasks).
- Produces: permanent redirects from old paths to new ones.

- [ ] **Step 1: Add `redirects()` to next.config.mjs**

Map: /projects -> /what-we-do, /work -> /about, /join -> /get-involved/join, /volunteer -> /get-involved/volunteer. (Do not map /about since it stays.) Use 308 permanent redirects with `basePath: false`.

- [ ] **Step 2: Build check**

Run: `npm run build`
Expected: passes.

- [ ] **Step 3: Commit**

```bash
git add next.config.mjs
git commit -m "feat(routes): redirect old flat routes to pillar structure"
```

---

### Task 5: Who We Are pillar landing page

**Files:**
- Rewrite: `src/app/about/page.tsx`

**Interfaces:**
- Consumes: `site.json` (pillars[0], identity, story, values, howWereRun), `readContent()`, `causes` helpers.
- Produces: `/about` landing with Rotarian-style opener, Our Story summary, Our Values list, and links to /about/story, /about/values, /about/how-were-run.

- [ ] **Step 1: Write the `/about` page**

Use `page-banner` + `page-title` + `page-subtitle` classes. Open with the declarative identity line. Then a short story teaser with a link to Our Story. Then the four values (each a GlassSurface/detail-panel with title + body). Then a "How We're Run" summary with link. Warm, dignified, varied sentence length, no em dashes, no AI-isms.

- [ ] **Step 2: Check no em/en dashes**

Run: `grep -n $'\u2014\|\u2013' src/app/about/page.tsx`
Expected: no matches.

- [ ] **Step 3: Build check**

Run: `npm run build`
Expected: passes.

- [ ] **Step 4: Commit**

```bash
git add src/app/about/page.tsx
git commit -m "feat: build Who We Are pillar landing page"
```

---

### Task 6: Our Story, Our Values, and How We're Run sub-pages

**Files:**
- Create: `src/app/about/story/page.tsx`
- Create: `src/app/about/values/page.tsx`
- Create: `src/app/about/how-were-run/page.tsx`

**Interfaces:**
- Consumes: `site.json` (story, values, howWereRun), `readContent()`.

- [ ] **Step 1: Write `/about/story`**

Full "Our Story" narrative from the spec, broken into confident paragraphs with varied rhythm. No em dashes.

- [ ] **Step 2: Write `/about/values`**

The four values. Consider a short note above/below inviting someone to look at how values show up in the work. No em dashes, warm language.

- [ ] **Step 3: Write `/about/how-were-run`**

How We're Run plus the "Impact by the numbers" stat blocks (1,200+ fed, 170+ trees, 1 well) each with context, and the operational standard (do the work ourselves, track every shilling, measure by what got done).

- [ ] **Step 4: Check no em/en dashes in all three**

Run: `grep -rn $'\u2014\|\u2013' src/app/about`
Expected: no matches.

- [ ] **Step 5: Build check**

Run: `npm run build`
Expected: passes.

- [ ] **Step 6: Commit**

```bash
git add src/app/about
git commit -m "feat: add Our Story, Our Values, and How We're Run sub-pages"
```

---

### Task 7: What We Do pillar landing page

**Files:**
- Create: `src/app/what-we-do/page.tsx`

**Interfaces:**
- Consumes: `causes.ts` (CAUSES, IMPACT, FEATURED_PROJECTS), `readContent()`.
- Produces: `/what-we-do` with Our Causes list, Impact by the numbers, and cards/links to the five featured project pages.

- [ ] **Step 1: Write the `/what-we-do` landing**

Open with an intro in the service-club voice. "Our Causes" as a short list of broad areas. "Impact by the numbers" as stat blocks, each number with its context sentence. Then a featured-projects grid using `ProjectPreviewCard` or simple cards linking to each `/what-we-do/[slug]` page (built in Tasks 8-12). No em dashes.

- [ ] **Step 2: Build check + em dash check**

Run: `npm run build`
Run: `grep -n $'\u2014\|\u2013' src/app/what-we-do/page.tsx`
Expected: passes / no matches.

- [ ] **Step 3: Commit**

```bash
git add src/app/what-we-do
git commit -m "feat: build What We Do pillar landing page"
```

---

### Task 8: Featured project detail page scaffold

**Files:**
- Create: `src/app/what-we-do/[slug]/page.tsx`
- Modify: `src/lib/projects.ts` (refresh to 5 projects with correct slugs/layouts/images)
- Modify: `src/components/ProjectPreviewCard.tsx` (link href to new project path)

**Interfaces:**
- Consumes: `getProjectBySlug`, `projects` from `src/lib/projects.ts`; `generateStaticParams`.
- Produces: a dynamic project detail page at `/what-we-do/[slug]` handling all five slugs; back link to `/what-we-do`.

- [ ] **Step 1: Refresh `src/lib/projects.ts`**

Keep the 5 projects (ramadhan, ujasiri-house, tree-planting, amsen-visits, beach-cleanups). Add `headline`/`body: string[]` narrative fields with the real copy from the spec and user-supplied AMSEN/beach details. Keep images, stats (real numbers only), layout, fieldLog, compareImages.

- [ ] **Step 2: Update `ProjectPreviewCard.tsx`**

Change the card `href` from `/projects/${slug}` to `/what-we-do/${slug}`. Update the index numbers to match the 5 projects.

- [ ] **Step 3: Create `/what-we-do/[slug]/page.tsx`**

Adapt the existing `src/app/projects/[slug]/page.tsx` rendering but with: back link to /what-we-do, a narrative "page-detail-copy" section that renders `project.body` as upcoming prose paragraphs (from Task 9-12 per project), gallery, and next-project swipe linking within /what-we-do/. Replace the old hardcoded per-slug paragraph logic with the new `body` narrative text.

- [ ] **Step 4: Build check**

Run: `npm run build`
Expected: passes, static params generated for all 5.

- [ ] **Step 5: Em dash + commit**

Run: `grep -rn $'\u2014\|\u2013' src/app/what-we-do src/lib/projects.ts src/components/ProjectPreviewCard.tsx`
Expected: no matches.

```bash
git add src/lib/projects.ts src/components/ProjectPreviewCard.tsx src/app/what-we-do
git commit -m "feat: scaffold featured project detail pages under What We Do"
```

---

### Task 9: Write Ramadhan project narrative

**Files:**
- Modify: `src/lib/projects.ts` (Ramadhan `body`)

**Interfaces:**
- Consumes: `ProjectData.body`.
- Produces: Ramadhan narrative prose.

- [ ] **Step 1: Write the Ramadhan body copy**

Cover: run every year since 2024; fewer families going without during the month of fasting; raising donations, visiting local orphanages to distribute food packages bought with donations, grand Iftar bringing children from different orphanages together to share a meal. 2026 goal: 150 families, packages feeding households of at least five; raised 11.7 million shillings, surpassed goal, extra funds reached more families; every shilling went back into the community. The grand Iftar turns the ending into something kids get to be part of. 2024 closed with a hand pump well in partnership with Ar-Rahmaan Foundation, donated in memory of the Marhumeen of the Khaki family, giving clean water that outlasts the season.

No em dashes, plain warm language, varied rhythm.

- [ ] **Step 2: Em dash check + build**

Run: `grep -n $'\u2014\|\u2013' src/lib/projects.ts`
Run: `npm run build`
Expected: no matches / passes.

- [ ] **Step 3: Commit**

```bash
git add src/lib/projects.ts
git commit -m "feat: write Ramadhan project narrative"
```

---

### Task 10: Write Ujasiri House and Tree Planting narratives

**Files:**
- Modify: `src/lib/projects.ts`

**Interfaces:**
- Consumes: `ProjectData.body`.

- [ ] **Step 1: Write Ujasiri House body**

Ujasiri House is a specialized boarding hostel in Dar es Salaam run by Tumaini La Maisha (TLM), a non-profit for pediatric cancer care; free housing, meals, and recreational space for children in chemotherapy or long-term treatment near Muhimbili National Hospital. Legions renovated the facility to feel less like a hospital and more like a home; self-funded members raised money for materials, paint, supplies; completed December 2023 with members doing physical labor, painting interior and exterior by hand. Centerpiece: vibrant murals throughout the hostel to soften the clinical feel; planning, fundraising, coordination with TLM staff, members spending real time on site.

- [ ] **Step 2: Write Tree Planting body**

In partnership with Humanitree (a Dar es Salaam reforestation and environmental education organization, "Let's Plant Hope"); Legions supplies volunteers, Humanitree organizes and brands; goal is lasting behinds, not headcounts. More than 170 trees planted across two major projects. First: tribute planting October 14, 2022 at Sea View timed to Mwalimu Julius Nyerere's centenary; volunteers planted 100 coconut palms along the coast, chosen for how well they suit the sandy coastline and how long they live and bear fruit. Second: Maboresho ya Kijani ("Greening Improvement") on August 10, 2024 across Muhimbili Primary School and Umoja wa Mataifa Primary School, 45 volunteers aged 16-22 planted 70 trees in one afternoon; also building gardens in unused campus space, hands-on environmental education, repainting school buildings, funded through 9 million shillings raised with local sponsors. Reason: trees help, but education and a school students are proud of builds something lasting. Maboresho ya Kijani described as ongoing.

- [ ] **Step 3: Em dash check + build + commit**

```bash
grep -n $'\u2014\|\u2013' src/lib/projects.ts
npm run build
git add src/lib/projects.ts
git commit -m "feat: write Ujasiri House and Tree Planting narratives"
```

---

### Task 11: Write AMSEN and Coastal Cleanups narratives

**Files:**
- Modify: `src/lib/projects.ts`

**Interfaces:**
- Consumes: `ProjectData.body`.

- [ ] **Step 1: Write AMSEN body (user-supplied, verbatim facts)**

Recurring program of visits to Al Muntazir Special Needs (AMSEN) students; each term a small, structured series rather than one-off visits. 2023 term: first event collaborative building and design (model cities with roads, tunnels, greenery); second felt games (Monopoly, UNO, Ludo, outdoor basketball, one volunteer built a tower out of UNO cards); third on science and STEM (density experiment, gyroscopic-motion paper plane). Started 30 September 2023; 21 October 2023; 4 November 2023. Built on a program running in 2022 (outdoor games, arts and crafts, science experiments). Volunteers describe visits as reciprocal, reframing autism as, in their words, "a special ability rather than being a disability."

- [ ] **Step 2: Write Coastal Cleanups body (user-supplied, verbatim facts)**

Every September Legions joins Nipe Fagio (Tanzanian environmental and zero-waste organization) for World Cleanup Day. Started 2022 as a single cleanup, grown into one of the biggest annual mobilizations at the same coastal sites every year. October 7, 2022 at Selander Bridge Beach, volunteers bagging waste by hand. September 16-17, 2023 second cleanup at Selander Bridge under #LegionsWCDay23, larger public response. 2024 scaled dramatically: 463 volunteers (126 men, 222 women, 115 children/students) on 22 September collecting 302 bags weighing 3,729.7 kg; most common items plastic bottle caps, plastic containers, polystyrene/foam; full demographic and waste breakdown published.

- [ ] **Step 3: Em dash check + build + commit**

```bash
grep -n $'\u2014\|\u2013' src/lib/projects.ts
npm run build
git add src/lib/projects.ts
git commit -m "feat: write AMSEN and Coastal Cleanups narratives"
```

---

### Task 12: Get Involved pillar landing page

**Files:**
- Create: `src/app/get-involved/page.tsx`

**Interfaces:**
- Consumes: `site.json` (getInvolved copy), `readContent()`.
- Produces: `/get-involved` with the invitation copy and links to Volunteer, Donate, and Join.

- [ ] **Step 1: Write the `/get-involved` landing**

Open "Find your place at Legions" in an invitation tone, not a pitch. Summarize: whether you have an afternoon or a standing weekly commitment, there is a place for you; every project depends on people giving time; every skill has a use (physical labor, photography, fundraising, spreading the word); you do not need experience, you need to show up. Three links/cards: Volunteer, Donate, Join. No em dashes.

- [ ] **Step 2: Build check + em dash check + commit**

```bash
npm run build
grep -n $'\u2014\|\u2013' src/app/get-involved/page.tsx
git add src/app/get-involved
git commit -m "feat: build Get Involved pillar landing page"
```

---

### Task 13: Volunteer, Donate, and Join sub-pages

**Files:**
- Create: `src/app/get-involved/volunteer/page.tsx`
- Create: `src/app/get-involved/donate/page.tsx`
- Create: `src/app/get-involved/join/page.tsx`

**Interfaces:**
- Consumes: `site.json`, `SignupForm` component.

- [ ] **Step 1: Write Volunteer page**

Invitation copy: tell us about yourself and why you would like to get involved; a real person reads every submission and follows up to help you find the project that fits your time and skills. Fields: Full name, Email, Why you'd like to volunteer. Reuse `SignupForm` (type="volunteer").

- [ ] **Step 2: Write Donate page**

Invitation copy: every shilling goes directly to the work (food packages, construction materials, paint, supplies); nothing held back for administration; every project publishes what it raised and how it was spent. Show Airtel Money: +255 688 972 009 (Imran Osman). No em dashes.

- [ ] **Step 3: Write Join page**

Invitation copy reflecting "find your place." Reuse `SignupForm` (type="interest"). Fields per brief: Full name, Email, Why you'd like to volunteer.

- [ ] **Step 4: Build check + em dash check + commit**

```bash
npm run build
grep -rn $'\u2014\|\u2013' src/app/get-involved
git add src/app/get-involved
git commit -m "feat: add Volunteer, Donate, and Join pages"
```

---

### Task 14: Remove old flat pages and final verification

**Files:**
- Delete: `src/app/projects/page.tsx`, `src/app/work/page.tsx`, `src/app/join/page.tsx`, `src/app/volunteer/page.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: clean route tree with only the pillar structure.

- [ ] **Step 1: Delete obsolete page files**

Remove `src/app/projects/page.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/work/page.tsx`, `src/app/join/page.tsx`, `src/app/volunteer/page.tsx` (the new /what-we-do/[slug], /get-involved/join, /get-involved/volunteer replace them). Keep `/api/signup`.

- [ ] **Step 2: Full build**

Run: `npm run build`
Expected: passes with no references to deleted routes.

- [ ] **Step 3: Em dash sweep across all source and content**

Run: `grep -rn $'\u2014\|\u2013' src --include='*.tsx' --include='*.ts' --include='*.json'`
Expected: no matches in authored content. (Note: existing untouched CSS may contain none; if any em/en dash exists in copy, rewrite it.)

- [ ] **Step 4: Lint check**

Run: `npm run lint`
Expected: passes.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: finish pillar restructure and remove old flat pages"
```

---

### Task 15: Push to origin

- [ ] **Step 1: Push**

```bash
git push origin HEAD
```
Expected: push succeeds to https://github.com/jabari2breezy/legions.

## Self-Review Notes

- Spec coverage: all five non-negotiables enforced via grep checks per task; three pillars each with sub-pages; 5 featured projects with reparented routes and redirects; footer email removed; real facts preserved; donation/volunteer/join pages built.
- Type consistency: `readContent()`/`getDefaultContent()` keep signatures; `ProjectData` gains `headline`/`body` arrays consumed uniformly by the detail page; `ProjectPreviewCard` href updated once.
