/** The five projects that make up the Legions Ramadhan Project '27. */
export type LrpSection = { heading: string; body: string[] }
export type LrpProject = {
  slug: string
  number: string
  title: string
  partner?: string
  summary: string
  goal: string
  cover: string
  stats: { value: string; label: string }[]
  sections: LrpSection[]
  steps?: { title: string; body: string }[]
  gallery: string[]
}

const afya = (n: number) => `/projects/afya-jamii/afya-jamii-${n}.jpg`

export const lrpProjects: LrpProject[] = [
  {
    slug: 'family-ration-packages',
    number: '01',
    title: 'Family Ration Packages',
    summary: 'Food packages for 300 households, so families can enjoy the blessed month together.',
    goal: 'TZS 20M',
    cover: '/images/food.jpg',
    stats: [
      { value: '300', label: 'households in need' },
      { value: '65K', label: 'shillings fills one box for one family' },
      { value: '20M', label: 'shillings goal' },
    ],
    sections: [
      { heading: 'A tradition of every Ramadhan Project', body: ['Our food distribution brings relief when families need it most. It has been part of the Ramadhan Project since the first year, and this year we aim to provide food packages to 300 households.'] },
      { heading: 'What goes in a box', body: ['Each package, valued at approximately 65,000 shillings, is your direct support for one family during the month of Ramadhan. It includes sugar, rice, cooking oil, sembe, dates, beans and tambi.'] },
    ],
    gallery: ['/images/food.jpg', '/images/volunteers.jpg', '/images/hero.jpg'],
  },
  {
    slug: 'orphanage-iftar',
    number: '02',
    title: 'Orphanage Iftar',
    summary: 'A shared iftar for children from orphanages across Dar es Salaam.',
    goal: 'TZS 3.7M',
    cover: '/images/iftar.jpg',
    stats: [{ value: '3.7M', label: 'shillings goal' }],
    sections: [
      { heading: 'Breaking the fast together', body: ['We aim to host an iftar for children from orphanages across Dar es Salaam: a chance to break the fast together, share a meal, and remind every child that they are not alone.'] },
    ],
    gallery: ['/images/iftar.jpg', '/images/group.jpg'],
  },
  {
    slug: 'harvest-for-hope',
    number: '03',
    title: 'Harvest for Hope',
    summary: 'A 300 m² school garden at Charambe Primary, growing protein for children who go without lunch.',
    goal: 'TZS 1.8M',
    cover: '/images/harvest.jpg',
    stats: [
      { value: '4,000', label: 'students at Charambe Primary' },
      { value: '800', label: 'of them can afford lunch' },
      { value: '300 m²', label: 'school garden' },
    ],
    sections: [
      { heading: 'Hunger in the classroom', body: ['At Charambe Primary School, only 800 of 4,000 students can afford lunch. A lack of protein stunts a child’s ability to learn, feeding a cycle of poverty.'] },
      { heading: 'A garden that keeps giving', body: ['We are building a 300 m² garden at the school, growing crops like beans to provide much-needed protein. In the future, we hope to expand it even further.'] },
    ],
    gallery: ['/images/harvest.jpg', '/images/goal.jpg'],
  },
  {
    slug: 'water-well',
    number: '04',
    title: 'Water Well',
    partner: 'Travelport × Rotaract Club of Kairuki',
    summary: 'Clean water for a community in Mkuranga.',
    goal: 'Fully funded',
    cover: '/images/well.jpg',
    stats: [{ value: '1', label: 'well in Mkuranga' }],
    sections: [
      { heading: 'Water, close to home', body: ['Millions in Tanzania remain affected by water scarcity, with the support available being nowhere near enough.', 'Together with Travelport and Rotaract Club of Kairuki, in collaboration with Ar-Rahmaan Foundation, a well is being constructed in Mkuranga to quench the pain of the local community.'] },
    ],
    gallery: ['/images/well.jpg'],
  },
  {
    slug: 'afya-jamii',
    number: '05',
    title: 'Afya Jamii',
    partner: 'With Travelport Tanzania',
    summary: 'A full-day first aid and CPR workshop for the caretakers of orphanages in Dar es Salaam.',
    goal: 'Fully funded',
    cover: afya(1),
    stats: [
      { value: '1', label: 'full day of hands-on training' },
      { value: 'CPR', label: 'and first aid, taught in Swahili' },
    ],
    sections: [
      {
        heading: 'Why first aid',
        body: [
          'Across Dar es Salaam, basic medical emergency training is severely lacking across schools and orphanages. When a child chokes, faints, burns a hand or stops breathing, the first few minutes decide what happens next, and the person standing there is almost never a doctor. In an orphanage, it is the caretaker.',
          'Afya Jamii means “community health”. The idea is simple: put life-saving skills in the hands of the people who are already with the children every day.',
        ],
      },
      {
        heading: 'Who it is for',
        body: [
          'The workshop is built for the caretakers of select orphanages: the people who cook, clean, comfort and watch over children around the clock. Children sat in too, notebooks open, because knowing what to do in an emergency is not only an adult’s job.',
        ],
      },
      {
        heading: 'Who made it happen',
        body: [
          'Afya Jamii is run together with Travelport Tanzania, and it is fully funded. Legions volunteers organised the day, brought the equipment and led the sessions, so every shilling given to the Ramadhan Project can go to food, iftar and the school farm.',
        ],
      },
    ],
    steps: [
      { title: 'Learn the basics', body: '“Elimu ya Afya na Huduma ya Kwanza”: health education and first aid, taught in Swahili so every caretaker can follow and ask questions.' },
      { title: 'See it done', body: 'Volunteers demonstrated each technique on the floor in front of the room, from checking for a response to the recovery position.' },
      { title: 'Practise CPR', body: 'Hand placement, depth and rhythm of chest compressions, step by step, until it becomes something you can do under pressure.' },
      { title: 'Take it home', body: 'Questions, answers and notes, so the skills stay in the orphanage long after the day is over.' },
    ],
    gallery: [3, 2, 4, 5, 7, 9, 10, 6, 11, 8, 12, 13, 14, 15, 16].map(afya),
  },
]

export const getLrpProject = (slug: string) => lrpProjects.find((p) => p.slug === slug)
