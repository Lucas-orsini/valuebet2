export interface Match {
  id: string
  date: string
  match: string
  aiProb: number
  bookieOdds: number
  edge: number
  status: 'win' | 'loss'
  profit: string
}

export interface PricingPlan {
  id: string
  title: string
  price: string
  billing: string
  features: string[]
  missing?: string[]
  isBestValue: boolean
  highlight?: string
  badge?: string
}

export interface NavItem {
  label: string
  href: string
}

export interface Feature {
  icon: string
  title: string
  description: string
}

export interface StatCard {
  label: string
  value: string
  suffix?: string
  delta?: string
  isPositive?: boolean
}

export interface FooterLink {
  label: string
  href: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}
