export interface ProjectData {
  slug: string
  title: string
  subtitle: string
  location: string
  description: string
  stats: { value: string; label: string }[]
  impactNote: string
  headline: string
  body: string[]
  images: string[]
  layout: 'numbers' | 'gallery' | 'horizontal' | 'counter' | 'narrative'
  compareImages?: { before: string; after: string }
  secondaryCompareImages?: { before: string; after: string }
}

export const projects: ProjectData[] = [
  {
    slug: 'ramadhan',
    title: 'The Ramadhan Project',
    subtitle: 'Citywide food drive',
    location: 'Dar es Salaam',
    description:
      'A citywide food drive with a simple rule. Every shilling raised goes straight to food.',
    stats: [
      { value: '11.7M', label: 'shillings raised past the goal' },
      { value: '150', label: 'family packages, each feeding five or more' },
      { value: '1,200+', label: 'fasting individuals reached' },
    ],
    impactNote:
      'Children from different orphanages sat down to one grand Iftar, a shared meal as the fast closed.',
    headline: 'Food first, faith kept',
    body: [
      'Ramadhan is a month of fasting, and for many families it is also a month of worry about how the evening meal will come together. Legions answered with a food drive built on one rule: every shilling raised goes straight to food.',
      'The season aimed high, at 11.7 million shillings, and the giving passed the goal. That money bought 150 family packages, each one built to feed five people or more. The team bought in bulk from wholesale suppliers so the same budget could stretch further.',
      'Hampers went directly to families and local orphanages. There was no overhead sitting between the fundraiser and the food, which is how we want every project to run.',
      'Beyond the hampers, children from different orphanages were brought together for a single grand Iftar. One table, one meal, one evening shared as the fast closed, across homes that might otherwise never have met.',
      'The giving has carried past the month in other directions too. In 2024, in memory of the Marhumeen of the Khaki family, Legions worked with the Ar-Rahmaan Foundation to build a hand-pump well, a small piece of the season that outlasted it.',
    ],
    images: Array.from(
      { length: 13 },
      (_, i) => `/projects/ramadhan-project/ramadhan-project-${i + 1}.jpg`
    ),
    layout: 'numbers',
  },
  {
    slug: 'ujasiri-house',
    title: 'Ujasiri House Renovation',
    subtitle: 'Tumaini La Maisha',
    location: 'Muhimbili National Hospital',
    description:
      'A boarding hostel for pediatric cancer care, rebuilt by volunteer hands.',
    stats: [
      { value: '30+', label: 'families served daily' },
      { value: '100%', label: 'volunteer labor' },
      { value: 'Dec 2023', label: 'completed' },
    ],
    impactNote:
      'Interior and exterior were painted by hand, with murals added to soften the clinical feel of a medical stay.',
    headline: 'Turning a house into a place of hope',
    body: [
      'Tumaini La Maisha means hope for life. The house near Muhimbili National Hospital is a boarding hostel for pediatric cancer care. Children come from across the country for treatment, and their families stay here free, with meals and recreation taken care of.',
      'The renovation began the way most Legions work does. Members raised the money themselves. Then the work started. Walls went up fresh interior and exterior, one hand-painted room after another, with repairs made everywhere families touch daily.',
      'Murals softened the clinical feel of a treatment stay. TLM staff were consulted throughout the process, because the people who run the hostel know the rhythms of families living there better than anyone else.',
      'The house was completed in December 2023 toward the end of a careful long coordination with TLM. Boys and girls, men and women, every hand on the site was a volunteer, and thirty or more families are served daily in the finished rooms.',
    ],
    images: [
      '/projects/ujasiri-house/before.jpg',
      '/projects/ujasiri-house/after.jpg',
      '/projects/ujasiri-house/before2.jpg',
      '/projects/ujasiri-house/after2.jpg',
      ...Array.from(
        { length: 15 },
        (_, i) => `/projects/ujasiri-house/ujasiri-house-${i + 1}.jpg`
      ),
    ],
    layout: 'gallery',
    compareImages: {
      before: '/projects/ujasiri-house/before.jpg',
      after: '/projects/ujasiri-house/after.jpg',
    },
    secondaryCompareImages: {
      before: '/projects/ujasiri-house/before2.jpg',
      after: '/projects/ujasiri-house/after2.jpg',
    },
  },
  {
    slug: 'beach-cleanups',
    title: 'Coastal Beach Cleanups',
    subtitle: 'World Cleanup Day, in step with Nipe Fagio',
    location: 'Selander Bridge and the city coast',
    description:
      '3,729.7 kg cleared from the coast by 463 volunteers in one citywide morning.',
    stats: [
      { value: '463', label: 'volunteers on 22 Sep 2024' },
      { value: '302', label: 'bags filled' },
      { value: '3,729.7 kg', label: 'of waste removed' },
    ],
    impactNote:
      'Plastic bottle caps, containers, and pieces of polystyrene and foam made up most of what came out of the sand.',
    headline: 'A cleaner coast, one pass at a time',
    body: [
      'World Cleanup Day comes every September, and Legions has been on the sand for it since 2022. The first cleanup, on 7 October 2022, took place at Selander Bridge Beach, and the work has widened with every year since.',
      'The return in 2023 ran under the banner #LegionsWCDay23. By 2024 the cleanups had grown citywide, stretching past a single beach to the coast around the city.',
      'The work happens in step with Nipe Fagio, a Tanzanian organization working toward zero waste. Its method shapes how the collection is sorted and hauled, so what is picked up does not simply pile up somewhere else.',
      'On 22 September 2024, 463 people turned out. One hundred and twenty-six men, 222 women, and 115 children and students. Together they filled 302 bags with 3,729.7 kilograms of waste. Plastic bottle caps, plastic containers, and pieces of polystyrene and foam were the most common finds in the sand.',
      'Each pass leaves the shore lighter than it was found. Sorted, hauled, and measured, the work lands where it can be seen and counted.',
    ],
    images: [
      ...Array.from(
        { length: 4 },
        (_, i) => `/projects/beach-cleanup/beach-cleanup-${i + 1}.jpg`
      ),
      '/projects/beach-cleanup/beach-cleanup-5.png',
      '/projects/beach-cleanup/beach-cleanup-6.png',
    ],
    layout: 'horizontal',
  },
  {
    slug: 'tree-planting',
    title: 'Tree Planting',
    subtitle: 'From Sea View to the public schools',
    location: 'Dar es Salaam',
    description:
      'Two plantings, 170+ trees in the ground, and a running promise to keep planting.',
    stats: [
      { value: '170+', label: 'trees in the ground so far' },
      { value: '100', label: 'coconut palms along Sea View' },
      { value: '70', label: 'trees at two city schools' },
    ],
    impactNote:
      'Student caretakers are assigned to water and watch the trees after the planting day.',
    headline: 'Trees that survive, because care came after the planting',
    body: [
      'The plantings started as a tribute. On 14 October 2022, for the centenary of Mwalimu Nyerere, one hundred coconut palms went into the ground along the shore at Sea View.',
      'The second planting came two years later. On 10 August 2024, under the banner Maboresho ya Kijani, which means greening improvement, forty-five volunteers aged 16 to 22 planted 70 trees at Muhimbili Primary School and Umoja wa Mataifa Primary School in a single afternoon.',
      'That day carried more than the trees. Gardens were built beside them, school buildings were repainted, and students learned hands-on about caring for the green around them.',
      'The work is paid for by member fundraisers and local sponsors and partners, with the project raising nine million shillings. Humanitree has been a steady partner throughout, under the banner Lets Plant Hope, and there are further phases planned.',
      'Care is built into the plan from the start. Student caretakers are assigned to water and watch the trees after the planting day, which is why the survival of the trees means more than the count alone. Together the two plantings have put more than 170 trees in the ground.',
    ],
    images: Array.from(
      { length: 7 },
      (_, i) => `/projects/tree-planting/tree-planting-${i + 1}.jpg`
    ),
    layout: 'counter',
  },
  {
    slug: 'amsen-visits',
    title: 'AMSEN Special Needs Visits',
    subtitle: 'Al Muntazir Special Needs Center',
    location: 'Dar es Salaam',
    description:
      'A recurring series of visits, with each term built around the students themselves.',
    stats: [
      { value: '3', label: 'events in the 2023 term' },
      { value: '2', label: 'consecutive years of visits' },
    ],
    impactNote:
      'Autism is a special ability rather than being a disability. The volunteers learned that from the students.',
    headline: 'A term of three visits, each one different',
    body: [
      'The program began in 2022 with a term of outdoor games, arts and crafts, and science experiments at the Al Muntazir Special Needs Center. It has grown into a recurring series, with every term structured around the students rather than around Legions.',
      'The 2023 term opened on 30 September with model cities. Students and volunteers built roads, tunnels, and green spaces together, turning ordinary tables into neighborhoods you could hold in your hands.',
      'October came with games. Monopoly, UNO, Ludo, and basketball filled the afternoon, and a tower built from UNO cards stood longer than anyone expected.',
      'November closed the term with science. A density experiment showed why some things float and others sink, and paper planes launched with a whirling gyroscope flew farther than anyone guessed they would.',
      'Volunteers call the visits a two-way exchange because they take home as much as they bring. The memory they carry most is a shift in understanding. Autism, they came to see, is a special ability rather than being a disability.',
    ],
    images: Array.from(
      { length: 8 },
      (_, i) => `/projects/amsen-visits/amsen-visits-${i + 1}.jpg`
    ),
    layout: 'narrative',
  },
]

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug)
}