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
