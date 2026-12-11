// Project facts and photography. Copy comes from Legions; photos live in /public/photos.
export type Project = {
  slug: string
  id: string
  name: string
  kicker: string
  hero: string
  photos: string[]
  intro: string
  body: string[]
  stats: [string, string][]
  tint: string
}

const set = (dir: string, n: number) => Array.from({ length: n }, (_, i) => `/photos/${dir}/${String(i + 1).padStart(2, '0')}.jpg`)

export const projects: Project[] = [
  {
    slug: 'the-ramadhan-project',
    id: '01',
    name: 'The Ramadhan Project',
    kicker: 'Citywide food drive',
    hero: '/photos/ramadhan/02.jpg',
    photos: set('ramadhan', 13),
    intro: 'Every year since 2024, Legions has run a Ramadhan Project to make sure fewer families in Dar es Salaam go without during the month of fasting.',
    body: [
      'The project has grown to include raising donations, visiting local orphanages to distribute food packages bought directly with those donations, and closing the season with a grand Iftar, where children from different orphanages come together to share a meal, celebrate unity, and mark the end of another year’s work.',
      'For the 2026 Ramadhan Project, our goal was to provide 150 families with food packages, each large enough to feed a household of at least five. We set out to raise 11.7 million shillings to make that happen. We surpassed that goal, and the extra funds meant more families were reached than we’d originally planned. Every shilling raised went back into the community.',
      'The grand Iftar that closes each year’s project has become one of our most meaningful events. Bringing children from different orphanages together to share one meal, rather than delivering food separately to each location, turns the end of the project into something the kids actually get to be part of, not just something done for them.',
      'In 2024, the Ramadhan Project closed with something more permanent than a meal. In partnership with the Ar-Rahmaan Foundation, Legions helped build a hand pump well for a community that needed reliable access to clean water. The well was donated in cherished memory of the Marhumeen of the Khaki family, a reminder that this kind of giving is meant to outlast the season it was built in.',
    ],
    stats: [['11.7M', 'TSh goal, surpassed'], ['150', 'family packages planned'], ['1,200+', 'fasting individuals fed']],
    tint: '#f0ca62',
  },
  {
    slug: 'ujasiri-house-renovation',
    id: '02',
    name: 'Ujasiri House Renovation',
    kicker: 'With Tumaini La Maisha',
    hero: '/photos/ujasiri/stairs-after.jpg',
    photos: set('ujasiri', 15).filter((p) => !/\/1[34]\.jpg$/.test(p)),
    intro: 'A warmer home for children and families navigating cancer treatment in Dar es Salaam.',
    body: [
      'Ujasiri House is a specialized boarding hostel in Dar es Salaam, run by Tumaini La Maisha (TLM), a non-profit dedicated to pediatric cancer care. It exists to give children undergoing chemotherapy and other long-term treatment at nearby facilities like Muhimbili National Hospital somewhere to stay with their families. Free housing, meals, and recreational space, all built around the reality that healing takes more than medicine.',
      'Legions took on the task of renovating the facility to make that environment feel less like a hospital and more like a home.',
      'The renovation wasn’t a one-day event. It took planning, fundraising, and coordination with TLM’s staff to make sure the work fit around the families already living there, followed by the members themselves spending real time on-site painting walls and murals until the job was done.',
    ],
    stats: [['100%', 'volunteer labour'], ['Dec 2023', 'completed'], ['1', 'home refreshed']],
    tint: '#ff7a7a',
  },
  {
    slug: 'coastal-beach-cleanups',
    id: '03',
    name: 'Coastal Beach Cleanups',
    kicker: 'With Nipe Fagio',
    hero: '/photos/beach/03.jpg',
    photos: set('beach', 6),
    intro: 'Ongoing efforts to clear our city’s coastline of waste, restoring the beaches our members grew up on.',
    body: [
      'In collaboration with Nipe Fagio, Legions has returned to the coast in 2023, 2024, 2025 and 2026, with over 100 volunteers every year.',
      'One 500 ml PET bottle or plastic bag left on a shore can fragment into thousands of secondary microplastics over a few years.',
      'Clearing it protects coastal marine life: the turtles, birds and crabs that live where our members grew up.',
    ],
    stats: [['0.5', 'metric tonnes collected'], ['100+', 'volunteers every year'], ['4', 'years on the coast']],
    tint: '#62f0d3',
  },
  {
    slug: 'tree-planting',
    id: '04',
    name: 'Tree Planting',
    kicker: 'With Humanitree',
    hero: '/photos/trees/07.jpg',
    photos: set('trees', 7),
    intro: 'Planting trees that leave something lasting behind, not just a headcount.',
    body: [
      'Legions runs its tree planting work in partnership with Humanitree, a Dar es Salaam-based organization focused on reforestation and environmental education, known for its “Let’s Plant Hope” initiative. Legions supplies the volunteers and Humanitree organizes and brands each event.',
      'The reasoning behind that scope was straightforward: trees alone help the environment, but pairing that with education and a school students are proud of builds something that lasts well past the planting day. As of the event’s completion, Maboresho ya Kijani was described as ongoing, with further phases of garden building and painting still to come.',
    ],
    stats: [['170+', 'trees planted'], ['45', 'volunteers aged 16–22'], ['9M', 'TSh fundraised budget']],
    tint: '#7be1a7',
  },
  {
    slug: 'amsen-special-needs-visits',
    id: '05',
    name: 'AMSEN Special Needs Visits',
    kicker: 'Al Muntazir Special Needs Center',
    hero: '/photos/amsen/05.jpg',
    photos: set('amsen', 8),
    intro: 'Recurring visits shaped around the students, their creativity, and relationships built over time.',
    body: [
      'Legions has returned to the Al Muntazir Special Needs Center across consecutive years, treating each visit as part of an ongoing relationship rather than a single appearance.',
      'The programme is built around the students: time together, activities, and room for volunteers to listen and learn. Across the 2023 term, the group held three events.',
      'The central lesson stays simple: autism is a special ability, not a disability. The students are not a backdrop for service; they are the people setting the tone.',
    ],
    stats: [['3', 'events in the 2023 term'], ['2', 'years visiting'], ['1', 'community built']],
    tint: '#72adff',
  },
]

export const projectUrl = (p: Project) => '/projects/' + p.slug
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!

export const causes = [
  'Feeding families in need',
  'Supporting patients and families through healthcare initiatives',
  'Reforesting neighborhoods across the city',
  'Building lasting infrastructure like clean water wells',
  'Clearing our coastline of waste',
  'Showing up for children with special needs',
]

export const impact: { n: string; unit?: string; label: string; href: string }[] = [
  { n: '1,200+', label: 'Fasting individuals fed through our Ramadhan food drives, with 100% of funds going directly to food procurement.', href: '/projects/the-ramadhan-project' },
  { n: '200+', label: 'Trees planted across Dar es Salaam in partnership with Humanitree.', href: '/projects/tree-planting' },
  { n: '1', label: 'Hand pump well built in 2024, providing lasting access to clean water for a community in need.', href: '/projects/the-ramadhan-project' },
  { n: '0.5', unit: 't', label: 'Tonnes of trash picked up from the coast.', href: '/projects/coastal-beach-cleanups' },
]

export const partners = ['Nipe Fagio', 'Humanitree', 'Tumaini La Maisha', 'Ar-Rahmaan Foundation', 'Al Muntazir Special Needs Center']
