import type { AboutPageContent, HomePageContent, SiteSettings } from "../types/sanity";
// Relative with .ts so the Studio and Node can load this file too
import { R2_URL } from "./r2-image.ts";

// Starting content: pre-fills the Studio forms, and shows on the site until they are published.
export const defaultSiteSettings: SiteSettings = {
  email: "thermalscientific2021@gmail.com",
  phone: "+91 9952204307",
  address: "Bavani Amman Kovil, No:4,\n1st Street, Manimedu, Thandalam,\nChennai-600122",
  hours: "Mon – Sat\n9:00 AM – 6:00 PM IST",
  socialLinks: [
    { label: "IndiaMART", url: "https://www.indiamart.com/thermalscientificinstruments" },
  ],
  personName: "Yagesh",
  personRole: "Director",
  enquiryTitle: "Let's Find the Right Equipment.",
};

export const defaultAboutPage: AboutPageContent = {
  title: "Every Laboratory Has a Purpose. We Help It Move Forward.",
  introHeading:
    "At Sayaro Scientific Instruments, we believe laboratory equipment is more than machinery — it is a part of the process that turns knowledge into results.",
  introText:
    "We bring together scientific laboratory instruments, practical laboratory solutions, and a growing vision for instrument manufacturing to support the people who work behind science every day.",
  cards: [
    {
      title: "Behind every experiment is a question.",
      text: "From educational laboratories taking their first steps to research facilities pushing boundaries.",
    },
    {
      title: "Behind every test is a decision.",
      text: "From water analysis to pharmaceutical research, every laboratory has its own purpose and challenges.",
    },
    {
      title: "Behind every discovery is a laboratory.",
      text: "Our approach begins with understanding what your laboratory needs — not simply what we can offer.",
    },
  ],
  rangeText:
    "With our expanding range of laboratory instruments, heating equipment, furnaces, and scientific accessories, we make laboratory sourcing more convenient and purposeful.",
  approachHeading:
    "From industrial facilities performing critical quality checks to educational labs taking their first steps in experimentation — we understand.",
  approachText:
    "That is why our approach begins with understanding what your laboratory needs — not simply what equipment we can offer.",
  closingText:
    "Our journey is built around one ambition: to become a name laboratories remember not just for the instruments they purchase, but for the confidence they gain in choosing us.",
};

export const defaultHomePage: HomePageContent = {
  heroTitle: "Precision equipment for laboratory applications",
  heroText:
    "Sterilization, incubation, thermal processing, airflow and temperature-controlled baths, matched to what your laboratory needs.",
  heroProducts: [
    { name: "Sterilization", examples: "Autoclaves and sterilizers", imageUrl: `${R2_URL}/home/range-autoclave-1798735626118_367.webp`, height: 290 },
    { name: "Life science", examples: "Incubators and test chambers", imageUrl: `${R2_URL}/home/range-chamber-1798735626118_291.webp`, height: 300 },
    { name: "Thermal processing", examples: "Ovens, furnaces and hot plates", imageUrl: `${R2_URL}/home/range-oven-1798735626118_394.webp`, height: 215 },
    { name: "Safety and airflow", examples: "Fume hoods and laminar flow", imageUrl: `${R2_URL}/home/range-fume-hood-1798735626118_156.webp`, height: 340 },
    { name: "Thermal baths", examples: "Water baths, oil baths and shakers", imageUrl: `${R2_URL}/home/range-water-bath-1798735626118_463.webp`, height: 130 },
  ],
  quote: "Precision equipment configured around your laboratory's requirements.",
  stats: [
    { value: 5, label: "Core product families" },
    { value: 40, suffix: "+", label: "Equipment models across all families" },
    { value: 5, label: "Service stages from design to support" },
  ],
  statement:
    "We supply laboratory and scientific equipment focused on quality and reliability. Our work spans sterilization, incubation, thermal processing, safety, and thermal baths.",
  statementText:
    "We work with laboratories to understand their requirements and recommend the right equipment for their applications.",
  servicesQuote:
    "Sayaro delivers reliable equipment on time. We've equipped our entire lab through them — quality and support have been consistently excellent.",
  whyIntro:
    "We combine precision engineering, custom manufacturing, and strict quality assurance to deliver laboratory equipment you can rely on.",
  whyCards: [
    {
      title: "Precision Engineering",
      text: "Advanced engineering solutions designed for accuracy, durability, and high operational performance across all laboratory applications.",
    },
    {
      title: "Custom Manufacturing",
      text: "Laboratory equipment tailored to your industry-specific requirements — capacity, dimensions, temperature range, and configuration.",
    },
    {
      title: "Quality Assurance",
      text: "Strict quality control procedures ensuring reliable performance and consistent product standards across every instrument we deliver.",
    },
  ],
  whyImageCards: [
    {
      title: "Experienced Team",
      text: "Skilled professionals with deep expertise in laboratory engineering, manufacturing, and scientific infrastructure solutions.",
    },
    {
      title: "End-to-End Support",
      text: "From design and fabrication to installation and ongoing support — complete laboratory solutions under one roof.",
    },
  ],
  rating: "4.9",
  ratingText: "Trusted by Labs Across India",
  contactTitle: "Need Laboratory Equipment? Let's Talk",
  contactText: "Share your requirements and we'll follow up.",
};
