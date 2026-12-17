// Notify IndexNow (Bing, Yandex, DuckDuckGo, etc.) about new/updated URLs.
// Usage: node scripts/indexnow.mjs <url1> [url2] ...
// If no URLs are given, submits the site's sitemap URLs (fetched from sitemap-0.xml).
// The key file must be publicly reachable at https://<host>/<key>.txt
import { readFileSync } from 'node:fs';

const HOST = 'learnchinese.com.de';
const KEY = '4f8a2c6e0b1d9357a4f8e2c6b0d19573';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

let urls = process.argv.slice(2).filter((u) => u.startsWith('http'));

if (urls.length === 0) {
  // Fall back to all URLs in the sitemap so a full re-ping is possible.
  try {
    const xml = await (await fetch(`https://${HOST}/sitemap-0.xml`)).text();
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  } catch (e) {
    console.error('Could not fetch sitemap:', e.message);
    process.exit(1);
  }
}

if (urls.length === 0) {
  console.error('No URLs to submit.');
  process.exit(1);
}

// IndexNow accepts at most 10,000 URLs per request.
const body = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls.slice(0, 10000),
});

const endpoints = ['https://api.indexnow.org/indexnow'];
const results = [];
for (const endpoint of endpoints) {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body,
    });
    const text = await res.text();
    results.push(`${endpoint}: ${res.status} ${text || '(no body)'}`);
  } catch (e) {
    results.push(`${endpoint}: ERROR ${e.message}`);
  }
}

console.log(`Submitted ${Math.min(urls.length, 10000)} URLs to IndexNow`);
for (const r of results) console.log('  ' + r);

// IndexNow treats 200 and 202 as success. Exit non-zero on anything else.
const ok = results.every((r) => /: (200|202) /.test(r));
process.exit(ok ? 0 : 1);
