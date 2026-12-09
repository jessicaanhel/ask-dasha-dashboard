import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { pageUrl } from './head';
import { SITE_NAME } from './pages';

// Puts the content of a <meta> or <link> tag in place, adding the tag if it isn't there yet
const setTag = (selector: string, create: () => HTMLElement, attribute: string, value: string) => {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
};

/*
 * Keeps title, description and canonical link right when the visitor moves to another page
 * without reloading. The full head (hreflang, structured data) is in each prerendered HTML file,
 * which is what search engines read.
 */
export const useDocumentHead = () => {
  const { language, pageId, t } = useLanguage();

  useEffect(() => {
    if (pageId === null) {
      document.title = `${t.layout.notFoundTitle} | ${SITE_NAME[language]}`;
      return;
    }
    const page = t.pages[pageId];
    document.title = page.title;
    setTag(
      'meta[name="description"]',
      () => Object.assign(document.createElement('meta'), { name: 'description' }),
      'content',
      page.description,
    );
    setTag(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
      'href',
      pageUrl(pageId, language),
    );
  }, [language, pageId, t]);
};
