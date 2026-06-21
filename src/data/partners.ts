/**
 * Partners — edit this single file to add, remove, or update partners.
 *
 * For each partner:
 *   - Add a logo image to public/images/partners/ (PNG, SVG, or JPG)
 *   - Set `logo` to the path, e.g. '/images/partners/my-org.png'
 *   - Omit `logo` to show a placeholder slot
 */

export interface Partner {
  name: string;
  type: 'community' | 'academic' | 'clinical' | 'advocacy' | 'other';
  description: string;
  location?: string;
  website?: string;
  /** Path to logo in /public, e.g. '/images/partners/org-name.png' */
  logo?: string;
  order: number;
  featured: boolean;
}

export const partners: Partner[] = [
  {
    name: 'Regional Disability Rights Network',
    type: 'advocacy',
    location: 'Local Community',
    description:
      'A community-based disability advocacy organization collaborating on patient education materials and community outreach events focused on healthcare accessibility.',
    logo: '/images/partners/regional-disability-rights.svg',
    order: 1,
    featured: true,
  },
  {
    name: 'University Dermatology Research Group',
    type: 'academic',
    location: 'Academic Partner',
    description:
      'An academic dermatology research group supporting literature review and evidence synthesis on disability-related dermatologic considerations.',
    logo: '/images/partners/university-dermatology.svg',
    order: 2,
    featured: true,
  },
  {
    name: 'Inclusive Health Clinic',
    type: 'clinical',
    location: 'Clinical Partner',
    description:
      'A clinical practice piloting accessible exam room protocols and staff training modules developed through our initiative.',
    logo: '/images/partners/inclusive-health-clinic.svg',
    order: 3,
    featured: false,
  },
];
