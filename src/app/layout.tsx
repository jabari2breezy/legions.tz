import type { Metadata } from 'next'
import { Marcellus, Plus_Jakarta_Sans, Aref_Ruqaa } from 'next/font/google'
import './globals.css'
import MotionRoot from '@/components/MotionRoot'

const display = Marcellus({ subsets: ['latin'], weight: '400', variable: '--font-display', display: 'swap' })
const body = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '700', '800'], variable: '--font-body', display: 'swap' })
const arabic = Aref_Ruqaa({ subsets: ['arabic'], weight: '700', variable: '--font-arabic', display: 'swap' })

export const metadata: Metadata = {
  title: { template: '%s | LEGIONS', default: 'LEGIONS | For the youth who inspire' },
  description: 'Legions is a youth-led, volunteer run non-profit in Dar es Salaam, Tanzania, easing the strain of poverty through nutrition, education and sanitation.',
  openGraph: {
    title: 'LEGIONS | For the youth who inspire',
    description: 'Youth-led, volunteer run non-profit in Dar es Salaam.',
    images: ['/og-card.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head>
        {/* Hide only the hero pieces that animate in, and only when motion will run. Shown again after 2.5s whatever happens. */}
        <script dangerouslySetInnerHTML={{ __html: "(function(d){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion-pending');setTimeout(function(){d.classList.remove('motion-pending')},2500)})(document.documentElement)" }} />
      </head>
      <body>
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
          <defs>
            <clipPath id="shield" clipPathUnits="objectBoundingBox">
              <path d="M0,.035 Q0,0 .035,0 H.965 Q1,0 1,.035 V.74 Q1,.79 .955,.815 L.5,1 L.045,.815 Q0,.79 0,.74 Z" />
            </clipPath>
            <clipPath id="arch" clipPathUnits="objectBoundingBox">
              <path d="M0,1 V.32 Q0,0 .5,0 Q1,0 1,.32 V1 Z" />
            </clipPath>
          </defs>
        </svg>
        <div className="site">
          <main>{children}</main>
        </div>
        <MotionRoot />
      </body>
    </html>
  )
}
