import type { Project as P } from '../data'
import Amsen from './projects/Amsen'
import Beach from './projects/Beach'
import Ramadhan from './projects/Ramadhan'
import Trees from './projects/Trees'
import Ujasiri from './projects/Ujasiri'

/** Every field note gets its own format, built around what the project did. */
export default function Project({ p }: { p: P }) {
  switch (p.slug) {
    case 'the-ramadhan-project':
      return <Ramadhan />
    case 'ujasiri-house-renovation':
      return <Ujasiri />
    case 'coastal-beach-cleanups':
      return <Beach />
    case 'tree-planting':
      return <Trees />
    default:
      return <Amsen />
  }
}
