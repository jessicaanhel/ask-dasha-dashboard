import { PageId } from '../site/pages';

export interface Faq {
  question: string;
  answer: string;
}

export interface Section {
  heading: string;
  paragraphs: string[];
}

// Everything a page needs for search engines and for its own text
export interface PageContent {
  // Browser tab and search result title; keep it under ~60 characters
  title: string;
  // Search result snippet; keep it around 150 characters
  description: string;
  // The page's <h1>
  heading: string;
  // Short name in the sidebar
  menuLabel: string;
  // The short answer, shown above the calculator
  intro?: string;
  // The longer explanation, shown below the calculator
  sections?: Section[];
  // Also published as FAQ structured data, so Google and AI search can quote it
  faq?: Faq[];
}

export type PagesContent = Record<PageId, PageContent>;
