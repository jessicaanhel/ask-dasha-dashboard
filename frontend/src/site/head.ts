// The <head> of each page: title, description, links to the other language and structured data.
// The prerender script writes it into every HTML file; useDocumentHead keeps the basics in step
// when the visitor moves between pages in the browser.
import { en } from '../i18n/en';
import { nl } from '../i18n/nl';
import { PageContent } from '../i18n/pageTypes';
import {
  findBlogPost,
  Language,
  LANGUAGES,
  PAGE_PATHS,
  PageId,
  SITE_NAME,
  SITE_URL,
} from './pages';

const PAGES: Record<Language, Record<PageId, PageContent>> = { nl: nl.pages, en: en.pages };

// Open Graph wants the full locale
const OG_LOCALE: Record<Language, string> = { nl: 'nl_NL', en: 'en_GB' };

export const pageUrl = (id: PageId, language: Language) => `${SITE_URL}${PAGE_PATHS[id][language]}`;

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// "<" inside JSON-LD could close the <script> tag early, so it's written as \u003c
const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const structuredData = (id: PageId, language: Language) => {
  const page = PAGES[language][id];
  const items: unknown[] = [];

  if (id === 'home') {
    items.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE_NAME[language],
      url: pageUrl('home', language),
      description: page.description,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      inLanguage: language,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    });
  }

  // Articles: who wrote it and when, so search engines and AI assistants can show and date it
  const post = findBlogPost(id);
  if (post) {
    const studio = {
      '@type': 'Organization',
      name: '1112studio',
      url: 'https://www.1112studio.com/',
    };
    items.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: page.heading,
      description: page.description,
      inLanguage: language,
      datePublished: post.published,
      dateModified: post.published,
      mainEntityOfPage: pageUrl(id, language),
      author: studio,
      publisher: studio,
    });
  }

  if (page.faq && page.faq.length > 0) {
    items.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: language,
      mainEntity: page.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  return items.map(jsonLd).join('\n');
};

// Full <head> content for one page, used when writing the HTML files
export const headHtml = (id: PageId | null, language: Language): string => {
  if (id === null) {
    // The "not found" page: never shown in search results
    const texts = language === 'en' ? en : nl;
    return [
      `<title>${escapeHtml(texts.layout.notFoundTitle)} | ${SITE_NAME[language]}</title>`,
      '<meta name="robots" content="noindex" />',
    ].join('\n');
  }

  const page = PAGES[language][id];
  const url = pageUrl(id, language);
  const alternates = LANGUAGES.map(
    (other) => `<link rel="alternate" hreflang="${other}" href="${pageUrl(id, other)}" />`,
  );

  return [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    // Visitors from other countries land on the Dutch default
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(id, 'nl')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME[language]}" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[language]}" />`,
    `<meta name="twitter:card" content="summary" />`,
    structuredData(id, language),
  ]
    .filter(Boolean)
    .join('\n');
};

// sitemap.xml with every page in both languages, each pointing at its translation
export const sitemapXml = (): string => {
  const entries = (Object.keys(PAGE_PATHS) as PageId[]).flatMap((id) =>
    LANGUAGES.map((language) => {
      const links = LANGUAGES.map(
        (other) =>
          `    <xhtml:link rel="alternate" hreflang="${other}" href="${pageUrl(id, other)}" />`,
      ).join('\n');
      return `  <url>\n    <loc>${pageUrl(id, language)}</loc>\n${links}\n  </url>`;
    }),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
};

// Search engines and AI assistants (ChatGPT, Claude, Perplexity) may read everything except the API
export const robotsTxt = (): string =>
  ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join(
    '\n',
  );

// A short plain-text map of the site for AI assistants (llmstxt.org)
export const llmsTxt = (): string => {
  const lines = [
    `# ${SITE_NAME.nl} / ${SITE_NAME.en}`,
    '',
    '> Free Dutch mortgage calculator in Dutch and English: gross and net monthly cost after the ' +
      'mortgage interest deduction, annuity vs linear, extra repayment or saving, profit when selling, ' +
      'WOZ value history per address and today’s rates from Dutch lenders. Not financial advice.',
    '',
  ];
  for (const language of LANGUAGES) {
    lines.push(language === 'nl' ? '## Nederlands' : '## English', '');
    for (const id of Object.keys(PAGE_PATHS) as PageId[]) {
      const page = PAGES[language][id];
      lines.push(`- [${page.heading}](${pageUrl(id, language)}): ${page.description}`);
    }
    lines.push('');
  }
  return lines.join('\n');
};
