import type { Metadata } from 'next';

export const SITE_NAME = 'Sutur';
export const previewImages = [{ url: '/og.jpg', type: 'image/jpeg', width: 1200, height: 630, alt: 'Sutur does the work. You approve what matters.' }];

// A page's openGraph and twitter replace the layout's whole object, so a page that sets
// its own link-preview card must carry the site name, type and artwork too.
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const cardTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, title: cardTitle, description, url: path, images: previewImages },
    twitter: { card: 'summary_large_image', title: cardTitle, description, images: previewImages },
  };
}
