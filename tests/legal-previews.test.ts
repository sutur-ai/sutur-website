import { describe, expect, it, vi } from 'vitest';

vi.mock('next/font/local', () => ({ default: () => ({ variable: 'local-font' }) }));

import { metadata as layoutMeta } from '../src/app/layout';
import { metadata as privacyMeta } from '../src/app/privacy/page';
import { metadata as termsMeta } from '../src/app/terms/page';
import { metadata as supportMeta } from '../src/app/support/page';
import { metadata as deleteMeta } from '../src/app/delete-account/page';

const pages = [
  ['/privacy', privacyMeta, 'Privacy Policy'],
  ['/terms', termsMeta, 'Terms of Service'],
  ['/support', supportMeta, 'Support'],
  ['/delete-account', deleteMeta, 'Delete your account'],
] as const;

describe.each(pages)('link preview of %s', (path, metadata, title) => {
  const og = metadata.openGraph as Record<string, unknown> | undefined;
  it('has its own title, description and url, not the home card', () => {
    expect(og?.title).toBe(`${title} | Sutur`);
    expect(og?.description).toBe(metadata.description);
    expect(og?.description).not.toBe(layoutMeta.description);
    expect(og?.url).toBe(path);
    expect(og?.url).toBe(metadata.alternates?.canonical);
  });
  it('keeps the site name, type and the shared artwork', () => {
    expect(og).toMatchObject({ type: 'website', siteName: 'Sutur', images: layoutMeta.openGraph?.images });
  });
  it('gives the Twitter card the same title, description and artwork', () => {
    expect(metadata.twitter).toMatchObject({
      card: 'summary_large_image',
      title: `${title} | Sutur`,
      description: metadata.description,
      images: layoutMeta.twitter?.images,
    });
  });
});

it('gives every legal page a different og:title and og:url', () => {
  const cards = pages.map(([, m]) => m.openGraph as { title: string; url: string });
  expect(new Set(cards.map((c) => c.title)).size).toBe(pages.length);
  expect(new Set(cards.map((c) => c.url)).size).toBe(pages.length);
});
