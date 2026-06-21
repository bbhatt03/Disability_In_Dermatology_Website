/**
 * Site-wide configuration — edit this file to update branding,
 * navigation labels, and home page sections without touching components.
 */

export const site = {
  name: 'Disability in Dermatology',
  shortName: 'DiD',
  tagline: 'Advancing accessible, equitable dermatologic care for people with disabilities',
  description:
    'An advocacy initiative connecting patients, clinicians, and communities to improve dermatology access, ADA compliance, and skin health education for people with disabilities.',
  url: 'https://disabilityindermatology.org',
  email: 'contact@disabilityindermatology.org',
  yearFounded: 2025,
  /** Logo — replace src with your file (e.g. '/images/logo.png') and remove border styling in Logo.astro if desired */
  logo: {
    src: '/images/logo-placeholder.svg',
    alt: 'Disability in Dermatology logo',
    width: 48,
    height: 48,
  },
} as const;

/** Home page hero — edit text and CTA links here */
export const hero = {
  eyebrow: 'Advocacy Initiative',
  headline: 'Accessible dermatologic care for every patient',
  subheadline:
    'We partner with local organizations, clinicians, and patient advocates to improve how dermatology practices serve people with disabilities — from clinic design to skin health education.',
  primaryCta: { label: 'Our Initiative', href: '/initiative' },
  secondaryCta: { label: 'Learn About Us', href: '/about' },
} as const;

/** Mission pillars shown on the home page */
export const pillars = [
  {
    title: 'Physician Guidance',
    description:
      'Practical considerations for dermatologists caring for patients with mobility, sensory, cognitive, and communication disabilities.',
    href: '/initiative#physician-considerations',
  },
  {
    title: 'ADA in Practice',
    description:
      'How the Americans with Disabilities Act applies to dermatology offices — exam rooms, scheduling, communication, and reasonable accommodations.',
    href: '/initiative#ada-guidelines-for-dermatology-practices',
  },
  {
    title: 'Patient Resources',
    description:
      'Clear guidance on skin checks, when to seek dermatologic care, and how to prepare for an accessible clinic visit.',
    href: '/initiative#patient-resources',
  },
  {
    title: 'Community Partnerships',
    description:
      'Building local collaborations with disability organizations, health systems, and advocacy groups to expand reach and impact.',
    href: '/partners',
  },
] as const;

/** Call-to-action banner at the bottom of the home page */
export const homeCta = {
  headline: 'Join our growing network of partners and advocates',
  description:
    'Whether you are a clinician, patient advocate, or community organization, we welcome collaboration to advance disability-inclusive dermatology.',
  buttonLabel: 'View Partners',
  buttonHref: '/partners',
} as const;

/** Footer links — add or remove entries as needed */
export const footerLinks = [
  { label: 'About', href: '/about' },
  { label: 'Initiative', href: '/initiative' },
  { label: 'Partners', href: '/partners' },
  { label: 'Highlights', href: '/highlights' },
] as const;
