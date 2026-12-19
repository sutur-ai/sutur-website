import * as React from 'react';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Footer } from '../src/components/layout/Footer';
import { SUPPORT_PHONES } from '../src/lib/contact';

vi.stubGlobal('React', React);

const US = '<a class="nowrap" href="tel:+15194100617">+1 519 410 0617</a>';
const LB = '<a class="nowrap" href="tel:+9613230063">+961 3 230 063</a>';

describe('footer phone numbers', () => {
  const markup = renderToStaticMarkup(<Footer />);
  it('shows both numbers, each as its own tel: link', () => {
    expect(markup).toContain(US);
    expect(markup).toContain(LB);
    expect(markup.match(/href="tel:/g)).toHaveLength(2);
  });
  it('keeps every phone number on one line', () => {
    const links = markup.match(/<a [^>]*href="tel:[^>]*>/g) ?? [];
    expect(links).toHaveLength(2);
    for (const link of links) expect(link).toMatch(/class="nowrap"/);
  });
  it('lists the US number first', () => {
    expect(markup.indexOf(US)).toBeLessThan(markup.indexOf(LB));
  });
});

describe('the shared phone list', () => {
  it('holds exactly the two numbers, US first', () => {
    expect([...SUPPORT_PHONES]).toEqual(['+1 519 410 0617', '+961 3 230 063']);
  });
  it('is the only place either number is written in the site source', () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(tsx?|css)$/.test(name)) files.push(path);
      }
    };
    walk(join(__dirname, '../src'));
    const writers = files.filter((file) => /519\s?410\s?0617|\+?961\s?3\s?230\s?063/.test(readFileSync(file, 'utf8')));
    expect(writers.map((file) => file.slice(file.indexOf('src/')))).toEqual(['src/lib/contact.ts']);
  });
});
