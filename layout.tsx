import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Abdirahman Sadeeq — Aspiring Consultant & Business Analyst',
  description:
    'Computer Science student at Newcastle University. Aspiring management consultant, business analyst, and strategy professional.',
  keywords: 'consulting, business analyst, strategy, graduate scheme, Newcastle University',
  openGraph: {
    title: 'Abdirahman Sadeeq',
    description: 'Aspiring Consultant & Business Analyst | Newcastle University',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
