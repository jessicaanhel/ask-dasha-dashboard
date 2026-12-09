// Used only at build time by scripts/prerender.mjs, to write every page as ready HTML
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { GlobalStyle } from './GlobalStyle';
import { headHtml, llmsTxt, robotsTxt, sitemapXml } from './site/head';
import { LANGUAGES, PAGE_IDS, PAGE_PATHS } from './site/pages';

export const render = (url: string) =>
  renderToString(
    <React.StrictMode>
      <GlobalStyle />
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  );

// Every page in both languages, with its own <head>
export const pages = () =>
  PAGE_IDS.flatMap((id) =>
    LANGUAGES.map((language) => ({
      path: PAGE_PATHS[id][language],
      head: headHtml(id, language),
      language,
    })),
  );

// The "not found" page, served by Caddy for unknown addresses
export const notFoundPage = () => ({
  path: '/404',
  head: headHtml(null, 'nl'),
  language: 'nl' as const,
});

export { llmsTxt, robotsTxt, sitemapXml };
