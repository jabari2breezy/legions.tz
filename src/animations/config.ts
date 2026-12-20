/** One place to tune the feel of the whole site. */
export const motion = {
  ease: {
    reveal: 'expo.out', // big entrances: headline, hero photo, page wipe
    soft: 'power3.out', // everything else
    scrub: 'none',
  },
  duration: { fast: 0.6, base: 0.9, slow: 1.2, count: 1.8, wipe: 0.7 },
  stagger: { tight: 0.05, base: 0.08, loose: 0.1 },
  distance: { rise: 40, numeral: 16 }, // px things travel when they rise in
  parallax: { desktop: 8, touch: 4 }, // yPercent of photo drift; touch is half
  drift: { desktop: 10, touch: 5 }, // xPercent the big Arabic word travels
  words: { from: 0.25 }, // starting opacity of scrubbed paragraph words
  accent: '#9a3a5a', // highlight colour on cream
  deepen: 0.45, // how much darker the Ramadhan section gets (0 to 1)
  grain: 0.05, // grain overlay opacity on cream
  cursor: { size: 14, grow: 84, lerp: 0.18 },
  lenis: { lerp: 0.09 },
  media: {
    desktop: '(min-width: 900px) and (pointer: fine)',
    touch: '(max-width: 899px), (pointer: coarse)',
    reduce: '(prefers-reduced-motion: reduce)',
  },
} as const

export type Ctx = { desktop: boolean; parallax: number; drift: number }
