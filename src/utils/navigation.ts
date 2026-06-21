import { getCollection } from 'astro:content';

export interface NavItem {
  label: string;
  href: string;
  order: number;
}

/** Build navigation items dynamically from the pages content collection */
export async function getNavItems(): Promise<NavItem[]> {
  const pages = await getCollection('pages', ({ data }) => data.showInNav);

  return pages
    .map((page) => ({
      label: page.data.navLabel ?? page.data.title,
      href: `/${page.data.slug ?? page.id}`,
      order: page.data.order,
    }))
    .sort((a, b) => a.order - b.order);
}
