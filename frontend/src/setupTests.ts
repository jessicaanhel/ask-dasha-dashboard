// Adds matchers like toBeInTheDocument() to Vitest's expect
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Vitest has no automatic cleanup like Jest had, so unmount after every test
afterEach(() => cleanup());

// jsdom has no scrolling; the Dasha chat scrolls to its newest message
Element.prototype.scrollTo = () => {};
