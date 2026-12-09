// Writes every page as a ready HTML file into dist/, so search engines and AI assistants can read
// the text without running JavaScript. Runs after both Vite builds (see "build" in package.json).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const server = await import(path.join(root, 'dist-ssr', 'entry-server.js'));

const writePage = ({ path: pagePath, head, language }, fileName) => {
  const html = template
    .replace('<html lang="nl">', `<html lang="${language}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', server.render(pagePath));
  const target = path.join(dist, fileName);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
  console.log(`  ${pagePath} -> dist/${fileName}`);
};

console.log('Prerendering pages:');
for (const page of server.pages()) {
  // "/" -> index.html, "/en/annuity-or-linear" -> en/annuity-or-linear/index.html
  const fileName = page.path === '/' ? 'index.html' : path.join(page.path.slice(1), 'index.html');
  writePage(page, fileName);
}
writePage(server.notFoundPage(), '404.html');

fs.writeFileSync(path.join(dist, 'sitemap.xml'), server.sitemapXml());
fs.writeFileSync(path.join(dist, 'robots.txt'), server.robotsTxt());
fs.writeFileSync(path.join(dist, 'llms.txt'), server.llmsTxt());
console.log('  sitemap.xml, robots.txt, llms.txt');

// The server bundle was only needed for this step
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
