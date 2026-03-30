import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'ValueBet AI — Paris Sportifs Tennis Alimentés par XGBoost',
  description:
    'Identifiez les value bets sur le tennis avec notre IA XGBoost. Analyse de 2400+ matchs par jour. ROI moyen de +14.2%. Alertes Telegram instantanées.',
  keywords: [
    'value bet',
    'paris sportifs',
    'tennis',
    'XGBoost',
    'analyse tennis',
    'pronostics',
    'betting',
  ],
  openGraph: {
    title: 'ValueBet AI — Paris Sportifs Tennis',
    description:
      'L\'IA qui trouve les value bets que les bookmakers manquent. ROI moyen +14.2%.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ValueBet AI',
    description: 'Value bets tennis alimentés par XGBoost. ROI moyen +14.2%.',
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><circle cx='20' cy='20' r='19' stroke='%2339FF14' strokeWidth='2' fill='none'/><circle cx='20' cy='20' r='5' fill='%2339FF14'/></svg>",
        type: 'image/svg+xml',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-[#0a0a0a] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  )
}
