// TypeScript types for Sanity CMS data

export interface Slug {
  _type: 'slug'
  current: string
}

// Product
export interface Product {
  _id: string
  _type: 'product'
  title: string
  slug: Slug
  category: { _id: string; sector: string; slug: Slug }
  imageUrl: string
  featured: boolean
  overview?: string
  description?: string // Markdown
  specifications?: Array<{
    key: string
    value: string
  }>
  applications?: string[]
  quickFacts?: string[]
  industries?: Industry[]
}

// Industry
export interface Industry {
  _id: string
  _type: 'industry'
  sector: string
  slug: Slug
  description?: string
  imageUrl?: string
}

// Testimonial
export interface Testimonial {
  _id: string
  _type: 'testimonial'
  name: string
  role?: string
  company?: string
  imageUrl?: string
  quote: string
  rating: number
  order: number
}

// FAQ
export interface FAQ {
  _id: string
  _type: 'faq'
  question: string
  answer: string
  order: number
}

// Service
export interface Service {
  _id: string
  _type: 'service'
  title: string
  description?: string
  imageUrl?: string
  categories: Array<{ _id: string; sector: string; slug: Slug }>
  order: number
}


// Site settings (single document)
export interface SiteSettings {
  email: string
  phone?: string
  address?: string
  hours?: string
  socialLinks: Array<{ label: string; url: string }>
  personName?: string
  personRole?: string
  personImageUrl?: string
  enquiryTitle?: string
}

// Home page (single document)
export interface HomePageContent {
  heroTitle: string
  heroText?: string
  heroProducts: Array<{ name: string; examples?: string; imageUrl: string; height?: number; category?: string }>
  quote?: string
  stats: Array<{ value: number; suffix?: string; label: string }>
  statement?: string
  statementText?: string
  whyIntro?: string
  whyCards: Array<{ title: string; text?: string }>
  whyImageCards: Array<{ title: string; text?: string; imageUrl?: string }>
  rating?: string
  ratingText?: string
  contactTitle?: string
  contactText?: string
}

// About page (single document)
export interface AboutPageContent {
  title: string
  introHeading?: string
  introText?: string
  introImageUrl?: string
  cards: Array<{ title: string; text?: string }>
  rangeText?: string
  rangeImageUrl?: string
  approachHeading?: string
  approachText?: string
  approachImageUrl?: string
  closingText?: string
}
