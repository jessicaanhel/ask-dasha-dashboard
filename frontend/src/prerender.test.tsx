import React from 'react';
import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { beforeEach, expect, test, vi } from 'vitest';
import App from './App';
import { GlobalStyle } from './GlobalStyle';
import { render } from './entry-server';
import { LANGUAGES, PAGE_IDS, PAGE_PATHS } from './site/pages';

// No backend in tests: API calls never answer, the same "loading" state as in the HTML file
beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => new Promise(() => {})),
  );
});

/*
 * The browser must pick up the prerendered HTML exactly as it is. If the first render in the
 * browser differs (a date, window size, random id...), React throws the page away and draws it
 * again, which flickers and wastes the prerendering.
 */
test.each(PAGE_IDS.flatMap((id) => LANGUAGES.map((language) => PAGE_PATHS[id][language])))(
  'the prerendered page %s hydrates without mismatches',
  async (path) => {
    window.history.pushState({}, '', path);
    const container = document.createElement('div');
    container.innerHTML = render(path);
    document.body.appendChild(container);

    const errors: string[] = [];
    await act(async () => {
      hydrateRoot(
        container,
        <React.StrictMode>
          <GlobalStyle />
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </React.StrictMode>,
        { onRecoverableError: (error) => errors.push(String(error)) },
      );
    });

    expect(errors).toEqual([]);
    container.remove();
  },
);
