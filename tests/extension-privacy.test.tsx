import { existsSync, readFileSync } from 'node:fs';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import ExtensionPrivacy, { metadata } from '../src/app/privacy/chrome-extension/page';
import { metadata as siteMetadata } from '../src/app/layout';
import nextConfig from '../next.config';

vi.mock('next/font/local', () => ({ default: () => ({ variable: 'local-font' }) }));
vi.stubGlobal('React', React);

const TITLE = 'Sutur Chrome extension: Privacy Policy';
const markup = renderToStaticMarkup(<ExtensionPrivacy />);
const article = markup.match(/<article[^>]*>[\s\S]*<\/article>/)?.[0] ?? '';

describe('/privacy/chrome-extension', () => {
  it('renders one heading naming the extension', () => {
    expect(markup.match(/<h1>/g)).toHaveLength(1);
    expect(markup).toContain('<h1>Sutur Chrome extension: Privacy Policy</h1>');
  });

  it('has its own title and canonical path', () => {
    expect(metadata.title).toEqual({ absolute: TITLE });
    expect(metadata.alternates?.canonical).toBe('/privacy/chrome-extension/');
  });

  // A page without its own openGraph and twitter inherits the layout's, and a shared link previews as the homepage.
  it('previews as itself when shared, with the site artwork', () => {
    const card = { title: TITLE, description: metadata.description, images: siteMetadata.openGraph?.images };
    expect(metadata.openGraph).toEqual({ type: 'website', siteName: 'Sutur', url: '/privacy/chrome-extension/', ...card });
    expect(metadata.twitter).toEqual({ card: 'summary_large_image', ...card });
  });

  it('is exported as a directory index, so the URL works with and without a trailing slash', () => {
    expect(nextConfig.trailingSlash).toBe(true);
  });

  it('gives the effective date', () => {
    expect(article).toContain('Effective <time dateTime="2026-12-23">23 December 2026</time>');
  });

  it('names the company, its address and how to reach it', () => {
    expect(article).toContain('Sutur Inc.<br/>1755 Highway 24 East, Vittoria, ON N0E 1W0, Canada<br/>');
    expect(article).toContain('Sutur Inc. is a US company.');
    expect(article).toContain('href="mailto:privacy@sutur.ai"');
    expect(article).toContain('href="tel:+15194100617"');
    expect(article).toContain('href="tel:+9613230063"');
  });

  it('keeps the Limited Use sentence and its link', () => {
    expect(article).toContain('The use of information received from Google APIs will adhere to the <a href="https://developer.chrome.com/docs/webstore/program-policies/policies">Chrome Web Store User Data Policy</a>, including the Limited Use requirements.');
  });

  it('states the one case where data from another tab’s download can be sent, as the consent page does', () => {
    expect(article).toContain('with one exception');
    expect(article).toContain('your download’s address and its file path on your computer can be sent, and your file can be removed');
  });

  it('names no AI provider and carries no draft note', () => {
    expect(article).not.toMatch(/OpenAI|ChatGPT|Anthropic|Claude|DeepSeek|OpenRouter|Parasail/i);
    expect(markup).not.toMatch(/draft|Alex decides/i);
    expect(markup).not.toContain('SUTUR-');
  });

  it('calls the product Sutur in its own text', () => {
    expect(article).toContain('Sutur');
    expect(article).not.toMatch(/rafic/i);
  });

  it('points the shared header and footer anchors back to the homepage', () => {
    for (const id of ['top', 'what', 'teams', 'control', 'start', 'faq', 'book']) expect(markup).toContain(`href="/#${id}"`);
    expect(markup).not.toMatch(/href="#/);
  });
});

// Reads the export, so it runs only after `npm run build`, like the rendered-JPEG test in og-metadata.
const built = new URL('../out/privacy/chrome-extension/index.html', import.meta.url);
it.skipIf(!existsSync(built))('builds the page with its own title and share URL', () => {
  const html = readFileSync(built, 'utf8');
  const url = 'https://sutur.ai/privacy/chrome-extension/';
  expect(html).toContain(`<title>${TITLE}</title>`);
  expect(html).toContain(`<link rel="canonical" href="${url}"/>`);
  expect(html).toContain(`<meta property="og:url" content="${url}"/>`);
  expect(html).toContain(`<meta property="og:title" content="${TITLE}"/>`);
  expect(html).toContain(`<meta name="twitter:title" content="${TITLE}"/>`);
});
