export type ImpactItem = {
  number: string
  label: string
  context: string
}

export const CAUSES: string[] = [
  'Feeding families in need',
  'Supporting patients and families through healthcare initiatives',
  'Reforesting neighborhoods across the city',
  'Building lasting infrastructure like clean water wells',
  'Clearing our coastline of waste',
]

export const IMPACT: ImpactItem[] = [
  {
    number: '1,200+',
    label: 'fasting individuals fed',
    context:
      'through our 2026 Ramadhan food drive, with 100% of funds going directly to food procurement.',
  },
  {
    number: '170+',
    label: 'trees planted',
    context:
      'across Dar es Salaam in partnership with Humanitree, from tribute plantings to whole school grounds.',
  },
  {
    number: '1',
    label: 'hand pump well built',
    context:
      'in 2024, providing lasting access to clean water for a community in need, donated in memory of the Marhumeen of the Khaki family.',
  },
]
