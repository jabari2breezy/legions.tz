# Legions Website Revamp: Design Spec

Date: 2026-09-06
Status: Approved in principle by user (pending written review)

## Goal

Revamp the Legions website so its tone, structure, and rhythm match long-established
international service clubs such as Rotary International, Lions Clubs International,
and Kiwanis International. The current site reads startup-slick and punchy; the new
site must read warm, dignified, and plain, structured around three pillar pages that
branch into sub-pages.

## Non-Negotiables (override all other instructions)

1. **No em dashes anywhere. Ever.** Not in headlines, body copy, or lists. Rewrite
   the sentence structure rather than using one. Zero exceptions. (Also: no en-dash
   n-dash-style separators used in place of a sentence break.)

2. **Nothing may read as AI-generated.** No "it's not just X, it's Y" constructions.
   No rule-of-three throat-clearing openers. No "in a world where...". No summary-recap
   endings like "at the end of the day." No stock transitions like "moreover" or
   "furthermore." Any sentence that could appear in a generic AI-written nonprofit
   blurb must be rewritten.

3. **No machine-smoothed, artificially uniform sentences.** Real human writing has
   unevenness. Vary sentence length aggressively. Do not let paragraphs fall into a
   repeating rhythm or symmetrical structure.

4. **Every claim, number, and fact must be real and specific.** Never invent
   statistics, quotes, dates, or events not explicitly provided. If information is
   missing, leave a clear note instead of fabricating a plausible-sounding gap-filler.

5. **No corporate or startup-slick tone.** This is a community organization, not a
   tech company. Warmth and dignity over cleverness.

## Voice

- Confident, warm, dignified. Between an identity statement and a mission statement.
- Open with a short, declarative identity line, the way Rotary opens with
  "We are People of Action." One sentence that says who the organization is, not what
  it wants.
- Follow big claims with a concrete number or fact immediately after.
- Numbers always carry context, never sit alone.
- Plain, warm language over jargon. Avoid hollow nonprofit buzzwords ("impact,"
  "empower," "community-driven") unless a sentence earns one with something specific
  right next to it.
- Structure content around causes, not just projects.
- Let real member quotes carry emotional weight where possible.
- Keep sentence rhythm varied but calmer and more even than a punchy ad. Reads like a
  confident paragraph, not a slogan.
- Membership sections are invitations, not pitches. "Find your place" rather than
  "sign up now."

## Page Structure (Next.js App Router)

### Who We Are (pillar landing -> /about)
- Our Story -> /about/story
- Our Values -> /about/values
- How We're Run -> /about/how-were-run

### What We Do (pillar landing -> /what-we-do)
- Our Causes (section on landing)
- Featured projects:
  - /what-we-do/ramadhan-project
  - /what-we-do/ujasiri-house
  - /what-we-do/tree-planting
  - /what-we-do/amsen-visits
  - /what-we-do/coastal-cleanups

### Get Involved (pillar landing -> /get-involved)
- Volunteer -> /get-involved/volunteer
- Donate -> /get-involved/donate
- Join -> /get-involved/join

### Redirects
Old flat routes re-parent to new paths so existing shared URLs / links still land:
- /about -> /about (home of Who We Are)
- /work -> /about/how-were-run
- /projects -> /what-we-do
- /projects/[slug] -> /what-we-do/[slug]
- /join -> /get-involved/join
- /volunteer -> /get-involved/volunteer

## Content Approach

- Primary content source: the user-provided brief (rewrite), used verbatim wherever
  possible, preserving every real number, project name, and fact.
- Secondary source: existing `src/lib/projects.ts` real specifics and the user's
  supplied real content for AMSEN Special Needs Visits and Coastal Cleanups (World
  Cleanup Day x Nipe Fagio). These become full featured project pages.
- Where information is genuinely missing (for example the Coastal Cleanup placeholder
  specifics beyond what was supplied), leave a clear note rather than inventing.
- Five featured projects: Ramadhan, Ujasiri House, Tree Planting, AMSEN, Coastal
  Cleanups.

## Files to Create / Change

- `src/content/site.json`: rewrite copy in new voice; new nested structure; no em dashes.
- `src/content/types.ts` (new): shared types for site + stories.
- `src/content/stories.ts` (new): pillar narrative copy (Who We Are, What We Do).
- `src/lib/projects.ts`: refresh project metadata/layout to match 5 projects, keep photos.
- Pages: re-parent/rewrite under the pillar structure above.
- `src/components/Nav.tsx`: update links to the three pillars + Get Involved CTAs.
- `src/components/Footer.tsx`: "Legions. Dar es Salaam, Tanzania." + Instagram + copyright.
- `next.config.mjs`: add redirects from old routes.

## Verification

- `npm run build` passes.
- No em dash (and no n-dash used as a sentence separator) anywhere in source or copy:
  grep check for the characters U+2014 and U+2013.
- Commit and push to origin (https://github.com/jabari2breezy/legions).

## Open Items / Flags

- Footer: do not show an email address. Footer shows "Legions. Dar es Salaam,
  Tanzania.", an Instagram link, and the copyright line, matching the brief.
  Instagram handle used is `@legions.tz` (instagram.com/legions.tz).
- Number reconciliation between brief and existing data (for example tree survival
  rate, beach volunteer counts) resolves in favor of the brief as the primary voice,
  preserving the existing real numbers only where they do not contradict; where the
  two sources differ on a number, the site notes the discrepancy rather than guessing.
