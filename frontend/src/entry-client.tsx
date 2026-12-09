import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// The font comes from this site, not from Google, so visitors' IP addresses don't go to Google
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import App from './App';
import { GlobalStyle } from './GlobalStyle';

const container = document.getElementById('root') as HTMLElement;

const app = (
  <React.StrictMode>
    <GlobalStyle />
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Built pages arrive with their HTML already in place. The dev server sends only the
// <!--app-html--> placeholder comment, which is a node but not an element, so check elements.
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
