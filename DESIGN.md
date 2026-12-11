# Legions — Care in motion

**Stack:** React 19 + Vite, GSAP ScrollTrigger, Lenis smooth scroll, three.js (loaded on demand for the heroes only).

## Concept

- **Idea:** the Legions mark — a figure inside its orbit — made physical. The hero is the mark as an extruded glass object that assembles itself on arrival and fans apart in depth as you scroll, the way a group gathers and then spreads out to work.
- **Signature:** the glass mark (home, about, get involved), a curtain transition between every page, and one scroll moment per section rather than a fade on everything.
- **Motion verb:** *gather, then spread.* Pieces assemble with an exponential ease-out; scroll fans them out.

## System (unchanged from the original site)

- **Palette:** navy `#071b46`, deep navy `#041534`, ink `#102c70`, paper `#f4f7fb`, cyan `#62f0d3`, signal blue `#145cbc`, sky `#72adff`. The 3D mark is lit by a studio of cyan, sky and navy panels so it never reflects grey.
- **Type:** DM Sans (display 700, tracking down to −0.065em on the wordmark), Playfair Display italic for the second line of every headline, DM Mono for labels and figures.
- **Ease:** `expo.out` / `cubic-bezier(.16,1,.3,1)` for entrances, `power4.inOut` for the curtain and menu iris.

## Page map

| Page | Hero | Scroll moments |
|---|---|---|
| Home | Glass mark + LEGIONS wordmark that parts as the mark fans out | Iris opens onto paper and the statement lights word by word · velocity marquee · field notes as a pinned horizontal gallery (desktop) or a stacked card deck (phone) · ledger figures roll |
| Proof of work | 3D ring of project photographs, turned by scroll or drag | Index rows with a pointer-following photograph |
| Project | Full-bleed photograph opening from a clipped frame | Intro lights word by word · sticky photo frame that wipes per chapter (desktop) / swipeable chapter cards (phone) · stats roll · horizontal gallery · next project |
| Who we are | Glass mark | Story paragraphs light as they cross centre · values accordion · photographs fly past in depth around "No paid staff" |
| Get involved | Glass mark | Form and donation panels; copy-number button |

## Code map

- `src/lib/mark.ts` — the mark as geometry, shared by the SVG mark and the 3D mark.
- `src/three/GlassMark.ts` — the WebGL scene (pure three.js, no React).
- `src/router.tsx` — history router and curtain transition.
- `src/lib/motion.ts` — Lenis, GSAP set-up, `useMotion`, number roll.
- `src/pages/*` — one file per page; `src/data.ts` holds every project fact and photograph.

## Accessibility and performance

- `prefers-reduced-motion`: no loader, no smooth scroll, no scroll scenes; the 3D mark renders one still frame; sticky tracks collapse to normal flow.
- The canvas pauses when off screen; phones get fewer segments, no transmission and a lower pixel ratio. Without WebGL the PNG mark stands in.
- Touch: tilt from device orientation instead of pointer; the custom cursor is desktop only.
