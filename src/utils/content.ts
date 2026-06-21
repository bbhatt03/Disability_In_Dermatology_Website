import { partners as partnersData, type Partner } from '../data/partners';
import { getCollection } from 'astro:content';

export function getSortedPartners(): Partner[] {
  return [...partnersData].sort((a, b) => a.order - b.order);
}

export function getFeaturedPartners(): Partner[] {
  return getSortedPartners().filter((p) => p.featured);
}

/** Featured partners first, then others — up to `limit` for the home page */
export function getHomePagePartners(limit = 3): Partner[] {
  const sorted = getSortedPartners();
  const featured = sorted.filter((p) => p.featured);
  const rest = sorted.filter((p) => !p.featured);
  return [...featured, ...rest].slice(0, limit);
}

export async function getSortedHighlights() {
  const highlights = await getCollection('highlights');
  return highlights.sort((a, b) => {
    const orderDiff = a.data.order - b.data.order;
    if (orderDiff !== 0) return orderDiff;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

export async function getFeaturedHighlights(limit = 3) {
  const highlights = await getSortedHighlights();
  const featured = highlights.filter((h) => h.data.featured);
  return (featured.length > 0 ? featured : highlights).slice(0, limit);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export const partnerTypeLabels: Record<string, string> = {
  community: 'Community Organization',
  academic: 'Academic Institution',
  clinical: 'Clinical Partner',
  advocacy: 'Advocacy Group',
  other: 'Partner',
};

export const highlightCategoryLabels: Record<string, string> = {
  research: 'Research',
  guideline: 'Guideline',
  partnership: 'Partnership',
  education: 'Education',
  news: 'News',
};

/** Returns true if the link is an external URL */
export function isExternalLink(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}
