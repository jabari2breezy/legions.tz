# Legions Full Rebrand: Design Spec

Date: 2026-09-06
Status: Approved by user

## Goal

Rebrand the Legions website to match the tone, structure, and rhythm of
long-established service clubs such as Rotary International, Lions Clubs
International, and Kiwanis International. The hero and the existing color
scheme stay unchanged. Everything else is fair game: structure, content,
typography, layout, and card usage.

## Non-Negotiables (override all other instructions)

1. **No em dashes anywhere. Ever.** Not in headlines, body copy, or lists.
   Rewrite the sentence structure rather than using one. Zero exceptions.
   (Also: no en-dash or n-dash-style separators used in place of a sentence
   break.)

2. **Nothing may read as AI-generated.** No "it's not just X, it's Y"
   constructions. No rule-of-three throat-clearing openers. No "in a world
   where...". No summary-recap endings like "at the end of the day." No stock
   transitions like "moreover" or "furthermore."

3. **No machine-smoothed, artificially uniform sentences.** Real human writing
   has unevenness. Vary sentence length aggressively. Do not let paragraphs
   fall into a repeating rhythm or symmetrical structure.

4. **Every claim, number, and fact must be real and specific.** Never invent
   statistics, quotes, dates, or events not explicitly provided. If information
   is missing, leave a clear note instead of fabricating a plausible-sounding
   gap-filler.

5. **No corporate or startup-slick tone.** This is a community organization,
   not a tech company. Warmth and dignity over cleverness.

## Decisions Locked with the User

- AMSEN Special Needs Visits stays as a featured project (fifth), written at
  full depth using the supplied content.
- Who We Are becomes one flowing page: Our Story first, then Our Values, then
  How We're Run. The story/values/how-were-run sub-route folders are removed.
- Typography pairing: Fraunces (headings) + Inter (body).

## Voice

- Confident, warm, dignified. Between an identity statement and a mission
  statement.
- Open with a short, declarative identity line, the way Rotary opens with
  "We are People of Action." One sentence that says who the organization is,
  not what it wants.
- Follow big claims with a concrete number or fact immediately after.
- Numbers always carry context, never sit alone.
- Plain, warm language over jargon. Avoid hollow nonprofit buzzwords
  ("impact," "empower," "community-driven") unless a sentence earns one with
  something specific right next to it.
- Structure content around causes, not just projects.
- Let real member quotes carry emotional weight where possible. Never invent a
  quote.
- Keep sentence rhythm varied but calmer and more even than a punchy ad.
- Membership sections are invitations, not pitches. "Find your place" rather
  than "sign up now."

## Typography

- `src/app/layout.tsx`: replace `Space_Grotesk` with `Fraunces` as
  `--font-heading`; keep `Inter` as `--font-body` and add a `500` weight.
- `src/app/globals.css` heading rules: keep uppercase (dignified, plaque-like)
  but change `letter-spacing` from `-0.03em` to `-0.01em` and `line-height`
  from `0.92` to approximately `1.05` so serif display type stays readable.
- Labels, stat values, and preview indexes stay on the heading font.

## Structure

### Who We Are (`/about`)
One flowing page. After the banner:
1. **Our Story** first, in full.
2. **Our Values** as a flowing list (title + body per value, no cards).
3. **How We're Run** as prose.

Delete the `story/`, `values/`, and `how-were-run/` sub-route folders. Update
the CTA that pointed at `/about/story` to use an in-page anchor.

### What We Do (`/what-we-do`)
- **Our Causes** as a simple list, no cards.
- **Impact by the numbers** as flowing stat rows, no cards.
- **Featured projects** as the project preview cards. These are the only cards
  retained outside individual project detail pages.

### Get Involved (`/get-involved`)
Landing links become a flowing list/sections instead of a `method-card` grid.
Volunteer/Donate/Join sub-pages keep their forms. Donate number stays
`+255 688 972 009` (Imran Osman).

### Redirects (`next.config.mjs`)
Add:
- `/about/story` -> `/about`
- `/about/values` -> `/about`
- `/about/how-were-run` -> `/about`

Existing redirects stay as-is.

## Field Log Removal

- Delete `src/components/FieldLog.tsx`.
- Remove both `<FieldLog>` renders in `src/app/what-we-do/[slug]/page.tsx`.
- Remove the `fieldLog` field from `ProjectData` and from all five project
  objects in `src/lib/projects.ts`.
- Remove the `field-log` CSS from `src/app/globals.css`.

## Project Content

All five featured projects are written at matching depth in the house voice.

### The Ramadhan Project (`ramadhan`)
- Keep the existing narrative structure; enrich with the 2026 framing: goal of
  150 family packages (each feeding five or more people), the 11.7M shillings
  target that was raised and surpassed, the grand Iftar uniting children from
  different orphanages in one meal, and the 2024 hand-pump well built with the
  Ar-Rahmaan Foundation in memory of the Marhumeen of the Khaki family.

### Ujasiri House Renovation (`ujasiri-house`)
- Enrich with the TLM (Tumaini La Maisha) hostel context: a boarding hostel for
  pediatric cancer care, families of children undergoing chemotherapy at
  Muhimbili National Hospital staying free with meals and recreation.
- Include: members raised the money themselves, completion in December 2023,
  interior and exterior painted by hand, murals painted to soften the clinical
  feel, and the long coordination with TLM staff around families living there.

### Tree Planting (`tree-planting`)
- Rewrite so each of the two plantings gets its own full passage:
  1. **Tribute planting**, 14 October 2022, Sea View, Mwalimu Nyerere
     centenary, 100 coconut palms along the shore.
  2. **Maboresho ya Kijani** ("Greening Improvement"), 10 August 2024, at
     Muhimbili Primary School and Umoja wa Mataifa Primary School: 45
     volunteers aged 16 to 22, 70 trees in one afternoon, building gardens,
     hands-on environmental education, repainting school buildings, funded
     with a 9M shillings fundraiser and local sponsors/partners.
- Keep the ongoing work with Humanitree under "Let's Plant Hope" and the 170+
  tree total. The project is ongoing with further phases.

### AMSEN Special Needs Visits (`amsen-visits`)
- Replace current copy with the supplied detail: a recurring program of visits
  to Al Muntazir Special Needs (AMSEN), each term a small structured series
  rather than one-off visits.
- Term arc: 2022 term reflection (outdoor games, arts and crafts, science
  experiments); 2023 term of three events: 30 September model city building
  (roads, tunnels, greenery), 21 October board and outdoor games (Monopoly,
  UNO, Ludo, basketball), 4 November STEM (density experiment, gyroscopic paper
  plane).
- Include the volunteers' own words: autism as "a special ability rather than
  being a disability."

### Coastal Cleanups (`beach-cleanups`)
- Replace the current Coco Beach/Msasani stats with the supplied World Cleanup
  Day x Nipe Fagio record.
- Timeline: 7 October 2022 first cleanup at Selander Bridge Beach; 16-17
  September 2023 return under #LegionsWCDay23; 22 September 2024 citywide event
  with 463 participants (126 men, 222 women, 115 children and students), 302
  bags, 3,729.7 kg of waste, most common items plastic bottle caps, plastic
  containers, and polystyrene or foam pieces.
- Update title/wording to match Selander Bridge + citywide framing.
- Note the zero-waste mission of Nipe Fagio where it helps the story.

## Card Reduction Summary

Cards appear only for:
- Featured projects on `/what-we-do` (the `ProjectPreviewCard` grid).
- The `project-detail-shell` on individual project pages.

Values, causes, impact numbers, and Get Involved landing links become flowing
sections or simple lists.

## Mobile Pass

- Confirm single-column collapse on narrow viewports for forms, stat rows,
  before-after sliders, gallery rails, and the mobile nav.
- Tap targets sized for touch (approximately 44px minimum).
- No horizontal scroll. Type scales with existing clamp() utilities; adjust
  where needed.

## Quality Gates

- `grep -rn '—\|–' src` must return nothing.
- `grep -rn 'fieldLog\|field-log' src` must return nothing.
- Final build passes with `next build`.

## Commit Plan

1. This design doc (`docs/superpowers/specs/2026-09-06-legions-full-rebrand-design.md`).
2. Typography: `layout.tsx` fonts + `globals.css` heading rules.
3. Structure + field log removal + redirects.
4. Content: `projects.ts`, `site.json`, about/what-we-do/get-involved pages.
5. Mobile/CSS pass.
6. Push to main.