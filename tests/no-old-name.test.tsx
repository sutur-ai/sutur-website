import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/font/local', () => ({ default: () => ({ variable: 'local-font' }) }));

import Home from '../src/app/page';
import { metadata as layoutMeta } from '../src/app/layout';
import { Capabilities } from '../src/components/capabilities/Capabilities';
import { Faq } from '../src/components/sections/Faq';
import { metadata as privacyMeta } from '../src/app/privacy/page';
import { metadata as termsMeta } from '../src/app/terms/page';
import { metadata as supportMeta } from '../src/app/support/page';
import { metadata as deleteMeta } from '../src/app/delete-account/page';

vi.stubGlobal('React', React);

// Lists every hit with its surroundings, so a failure names the text instead of dumping a page.
const oldNameHits = (text: string) => text.match(/.{0,40}rafic.{0,40}/gi) ?? [];
const metadataByPage = [
  ['layout', layoutMeta],
  ['/privacy', privacyMeta],
  ['/terms', termsMeta],
  ['/support', supportMeta],
  ['/delete-account', deleteMeta],
] as const;

describe('the old product name stays out of the site', () => {
  it('is not in the rendered home page', () => {
    expect(oldNameHits(renderToStaticMarkup(<Home />))).toEqual([]);
  });
  it('is not in the Capabilities text or the FAQ on their own', () => {
    expect(oldNameHits(renderToStaticMarkup(<Capabilities />))).toEqual([]);
    expect(oldNameHits(renderToStaticMarkup(<Faq />))).toEqual([]);
  });
  it.each(metadataByPage)('is not in the metadata export of %s, title template included', (_page, metadata) => {
    expect(oldNameHits(JSON.stringify(metadata))).toEqual([]);
  });
  it('is not in the home page markup that the check can see (guards against an empty render)', () => {
    expect(renderToStaticMarkup(<Home />)).toContain('Sutur');
  });
});
