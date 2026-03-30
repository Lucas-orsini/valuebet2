import type { Match, PricingPlan, NavItem, FooterColumn } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Méthode', href: '#method' },
  { label: 'Résultats', href: '#track-record' },
  { label: 'Tarifs', href: '#pricing' },
]

export const HERO_BADGES: string[] = [
  'XGBoost · 2 400+ matchs/jour',
  'ROI moyen +14.2%',
  'Alertes Telegram',
]

export interface HowItWorksStep {
  number: string
  icon: string
  title: string
  description: string
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    icon: 'brain',
    title: 'Collecte & Analyse',
    description:
      'Notre IA analyse en temps réel les cotes de 12+ bookmakers. Modèles XGBoost entraînés sur 5 ans de données ATP.',
  },
  {
    number: '02',
    icon: 'trending-up',
    title: 'Détection d\'Edge',
    description:
      'Identification des value bets : quand la cote d\'un bookmaker dépasse la probabilité estimée par notre modèle.',
  },
  {
    number: '03',
    icon: 'send',
    title: 'Alerte Instantanée',
    description:
      'Notification Telegram en moins de 30s avec le match, la côte, l\'edge estimé et le stakes recommandé.',
  },
]

export const MATCHES: Match[] = [
  {
    id: '1',
    date: '15/07',
    match: 'Sinner vs. Medvedev',
    aiProb: 52.3,
    bookieOdds: 1.95,
    edge: 4.8,
    status: 'win',
    profit: '+2.4u',
  },
  {
    id: '2',
    date: '14/07',
    match: 'Alcaraz vs. Djokovic',
    aiProb: 48.1,
    bookieOdds: 2.10,
    edge: 3.2,
    status: 'win',
    profit: '+1.8u',
  },
  {
    id: '3',
    date: '13/07',
    match: 'Rune vs. Fritz',
    aiProb: 55.0,
    bookieOdds: 1.75,
    edge: 2.9,
    status: 'loss',
    profit: '-1.0u',
  },
  {
    id: '4',
    date: '12/07',
    match: 'Paul vs. Shelton',
    aiProb: 61.2,
    bookieOdds: 1.85,
    edge: 5.4,
    status: 'win',
    profit: '+3.1u',
  },
  {
    id: '5',
    date: '11/07',
    match: 'Tsitsipas vs. Rublev',
    aiProb: 49.5,
    bookieOdds: 2.00,
    edge: 1.5,
    status: 'win',
    profit: '+0.8u',
  },
  {
    id: '6',
    date: '10/07',
    match: 'Auger-A. vs. Cerundolo',
    aiProb: 58.0,
    bookieOdds: 1.70,
    edge: 3.8,
    status: 'win',
    profit: '+2.2u',
  },
  {
    id: '7',
    date: '09/07',
    match: 'De Minaur vs. Draper',
    aiProb: 53.7,
    bookieOdds: 1.90,
    edge: 2.1,
    status: 'loss',
    profit: '-1.0u',
  },
  {
    id: '8',
    date: '08/07',
    match: 'Hurricane vs. Mensik',
    aiProb: 67.3,
    bookieOdds: 1.55,
    edge: 6.8,
    status: 'win',
    profit: '+3.9u',
  },
  {
    id: '9',
    date: '07/07',
    match: 'Garin vs. Tiafoe',
    aiProb: 44.2,
    bookieOdds: 2.35,
    edge: 2.7,
    status: 'win',
    profit: '+1.5u',
  },
  {
    id: '10',
    date: '06/07',
    match: 'Bublik vs. Etcheverry',
    aiProb: 56.8,
    bookieOdds: 1.80,
    edge: 4.1,
    status: 'win',
    profit: '+2.3u',
  },
]

export const STAT_CARDS = [
  { label: 'ROI Moyen', value: '+14.2', suffix: '%' },
  { label: 'Taux de réussite', value: '62', suffix: '%' },
  { label: 'Paris/jour', value: '15+', suffix: '' },
  { label: 'Yield', value: '+5.1', suffix: '%' },
]

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    title: 'Starter',
    price: '0€',
    billing: '/ mois',
    features: [
      '5 alerts Telegram/jour',
      'Cotes de 3 bookmakers',
      'Historique 7 jours',
      'Accès mobile',
    ],
    missing: [
      'Cotes en temps réel',
      'Paris combinés',
      'Support prioritaire',
    ],
    isBestValue: false,
  },
  {
    id: 'pro',
    title: 'Pro',
    price: '29€',
    billing: '/ mois',
    features: [
      'Alertes illimitées',
      'Cotes de 12+ bookmakers',
      'Historique complet',
      'Paris combinés',
      'Support prioritaire',
    ],
    isBestValue: true,
    badge: '7 jours gratuits',
  },
]

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Produit',
    links: [
      { label: 'Méthode', href: '#method' },
      { label: 'Résultats', href: '#track-record' },
      { label: 'Tarifs', href: '#pricing' },
    ],
  },
  {
    title: 'Ressources',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Guide Value Bets', href: '#' },
      { label: 'Glossaire', href: '#' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: 'CGU', href: '#' },
      { label: 'Confidentialité', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
]

export const PAYMENT_METHODS: string[] = [
  'Visa',
  'Mastercard',
  'CB',
  'Stripe',
]
