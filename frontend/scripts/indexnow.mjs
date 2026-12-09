// Tells Bing (and other IndexNow search engines) that pages are new or changed, so they get
// crawled within hours instead of weeks. ChatGPT search leans on Bing's index.
// Run after a deploy:  node scripts/indexnow.mjs
// The key is public on purpose: search engines check it at https://<site>/<key>.txt
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KEY = '0a16526ceb02aebca751cc0c3a008692';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sitemap = fs.readFileSync(path.join(root, 'dist', 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const host = new URL(urls[0]).host;

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList: urls }),
});
// 200 or 202 means accepted
console.log(`IndexNow: ${response.status} for ${urls.length} pages on ${host}`);
