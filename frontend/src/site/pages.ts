// Every public page, with its address in each language. Routes, the language switch,
// the sitemap and the hreflang links are all built from this one list.

export type Language = 'nl' | 'en';

export type PageId =
  | 'home'
  | 'annuityVsLinear'
  | 'netMonthly'
  | 'wozHistory'
  | 'extraOrSave'
  | 'saleProfit'
  | 'mortgageTerms'
  | 'blog'
  | 'postBuyingCosts'
  | 'postFixedRate'
  | 'postTaxRefund'
  | 'dasha'
  | 'privacy';

// The live address. Change it here when the domain changes; nothing else needs to.
export const SITE_URL = 'https://vraagdasha.nl';

// Shown in the sidebar and in page titles
export const SITE_NAME: Record<Language, string> = {
  nl: 'Vraag Dasha',
  en: 'Ask Dasha',
};

// Dutch has no prefix because it's the default; English lives under /en
export const PAGE_PATHS: Record<PageId, Record<Language, string>> = {
  home: { nl: '/', en: '/en' },
  annuityVsLinear: { nl: '/annuiteit-of-lineair', en: '/en/annuity-or-linear' },
  netMonthly: { nl: '/netto-maandlast-berekenen', en: '/en/net-monthly-payment' },
  wozHistory: { nl: '/woz-waarde-historie', en: '/en/woz-value-history' },
  extraOrSave: { nl: '/extra-aflossen-of-sparen', en: '/en/extra-repayment-or-saving' },
  saleProfit: { nl: '/winst-verkoop-huis-berekenen', en: '/en/profit-selling-house' },
  mortgageTerms: { nl: '/hypotheekbegrippen', en: '/en/dutch-mortgage-terms' },
  blog: { nl: '/blog', en: '/en/blog' },
  postBuyingCosts: { nl: '/blog/kosten-huis-kopen', en: '/en/blog/costs-of-buying-a-home' },
  postFixedRate: {
    nl: '/blog/rentevaste-periode-kiezen',
    en: '/en/blog/choosing-a-fixed-rate-period',
  },
  postTaxRefund: {
    nl: '/blog/hypotheekrenteaftrek-terugkrijgen',
    en: '/en/blog/getting-your-mortgage-interest-refund',
  },
  dasha: { nl: '/vraag-dasha', en: '/en/ask-dasha' },
  privacy: { nl: '/privacy', en: '/en/privacy' },
};

export const PAGE_IDS = Object.keys(PAGE_PATHS) as PageId[];
export const LANGUAGES: Language[] = ['nl', 'en'];

// The question pages, in the order they appear in the menu
export const GUIDE_PAGES: PageId[] = [
  'annuityVsLinear',
  'netMonthly',
  'wozHistory',
  'extraOrSave',
  'saleProfit',
  'mortgageTerms',
];

// Blog articles, newest first. A new article: add its id to PageId and PAGE_PATHS, its texts to
// pages.nl.ts and pages.en.ts, and a line here.
export interface BlogPost {
  id: PageId;
  // ISO date, shown on the article and given to search engines
  published: string;
  // The tool on this site that goes with the article
  tool: PageId;
}

export const BLOG_POSTS: BlogPost[] = [
  { id: 'postBuyingCosts', published: '2026-12-09', tool: 'saleProfit' },
  { id: 'postFixedRate', published: '2026-12-09', tool: 'home' },
  { id: 'postTaxRefund', published: '2026-12-09', tool: 'netMonthly' },
];

export const findBlogPost = (id: PageId | null) =>
  BLOG_POSTS.find((post) => post.id === id) ?? null;

// "/en/annuity-or-linear/" and "/en/annuity-or-linear" are the same page
const normalize = (pathname: string) =>
  pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

export const findPage = (pathname: string): { id: PageId; language: Language } | null => {
  const path = normalize(pathname);
  for (const id of PAGE_IDS) {
    for (const language of LANGUAGES) {
      if (PAGE_PATHS[id][language] === path) return { id, language };
    }
  }
  return null;
};

// Pages that don't exist still need a language for the "not found" text
export const languageOfPath = (pathname: string): Language =>
  normalize(pathname) === '/en' || pathname.startsWith('/en/') ? 'en' : 'nl';
