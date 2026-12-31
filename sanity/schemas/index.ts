// Export all schema definitions
import { product } from './product'
import { industry } from './industry'
import { testimonial } from './testimonial'
import { faq } from './faq'
import { service } from './service'
import { homePage } from './homePage'
import { aboutPage } from './aboutPage'
import { siteSettings } from './siteSettings'

export const schemaTypes = [product, industry, testimonial, faq, service, homePage, aboutPage, siteSettings]
