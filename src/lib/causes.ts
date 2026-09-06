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
    number: '3,729.7 kg',
    label: 'of waste cleared from the coast',
    context:
      'on World Cleanup Day 2024 with Nipe Fagio, 463 volunteers across the city, filling 302 bags.',
  },
  {
    number: '170+',
    label: 'trees planted',
    context:
      'across Dar es Salaam in partnership with Humanitree, from tribute plantings to whole school grounds.',
  },
  {
    number: '30+',
    label: 'families served daily',
    context:
      'at Ujasiri House, the Tumaini La Maisha hostel near Muhimbili, rebuilt for pediatric cancer care by volunteer hands.',
  },
  {
    number: '1',
    label: 'hand pump well built',
    context:
      'in 2024, providing lasting access to clean water for a community in need, donated in memory of the Marhumeen of the Khaki family.',
  },
]