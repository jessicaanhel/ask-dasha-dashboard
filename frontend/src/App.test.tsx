import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import App from './App';
import { headHtml, sitemapXml } from './site/head';
import { PAGE_IDS } from './site/pages';

// No backend in tests: API calls just never answer, so pages stay in their loading state
beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => new Promise(() => {})),
  );
});

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('languages', () => {
  test('the home page is Dutch', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', { level: 1, name: /hypotheekcalculator/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Vraag Dasha')).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('nl');
  });

  test('/en is English', () => {
    renderAt('/en');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Dutch mortgage calculator in English' }),
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });

  test('the language switch leads to the same page in the other language', () => {
    renderAt('/annuiteit-of-lineair');
    expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute(
      'href',
      '/en/annuity-or-linear',
    );
  });

  test('an unknown address shows "not found"', () => {
    renderAt('/does-not-exist');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Pagina niet gevonden' }),
    ).toBeInTheDocument();
  });
});

describe('search engines', () => {
  test('each page has a canonical link, its translation and FAQ data', () => {
    const head = headHtml('annuityVsLinear', 'nl');
    expect(head).toContain(
      '<link rel="canonical" href="https://vraagdasha.nl/annuiteit-of-lineair" />',
    );
    expect(head).toContain('hreflang="en" href="https://vraagdasha.nl/en/annuity-or-linear"');
    expect(head).toContain('"@type":"FAQPage"');
  });

  test('the "not found" page is kept out of search results', () => {
    expect(headHtml(null, 'nl')).toContain('noindex');
  });

  test('the sitemap lists every page in both languages', () => {
    const urls = sitemapXml().match(/<loc>/g) ?? [];
    expect(urls).toHaveLength(PAGE_IDS.length * 2);
  });
});
