import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

const root = new URL('../dist/', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const home = 'https://subtleweighelectric.com/';
const pages = readdirSync(root).filter(file => file.endsWith('.html'));

test('sitemap and canonical links agree on every production URL', () => {
  const urls = pages.map(page => home + (page === 'index.html' ? '' : page.slice(0, -5)));
  const locations = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(locations.sort(), [...urls].sort());
  assert.ok(read('robots.txt').includes('Sitemap: ' + home + 'sitemap.xml'));
  pages.forEach((page, i) => {
    const html = read(page);
    assert.equal(html.split('rel="canonical"').length, 2, page);
    assert.ok(html.includes('<link rel="canonical" href="' + urls[i] + '">'), page);
    assert.ok(html.includes('<meta property="og:url" content="' + urls[i] + '">'), page);
    assert.doesNotMatch(html, /href="tel:|noindex/i, page);
  });
});

test('homepage identifies the company and uses email for contact', () => {
  const html = read('index.html');
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  const org = data['@graph'].find(item => item['@type'] === 'Organization');
  const site = data['@graph'].find(item => item['@type'] === 'WebSite');
  assert.equal(org.url, home);
  assert.equal(site.url, home);
  assert.equal(site.publisher['@id'], org['@id']);
  assert.ok(html.includes('mailto:' + org.email));
  assert.ok(!('telephone' in org));
  assert.ok(read(new URL(org.logo).pathname.slice(1)).includes('<svg'));
});

test('indexed legacy links lead directly to current pages', () => {
  const rules = read('_redirects').split('\n').filter(line => line.startsWith('/')).map(line => line.trim().split(/\s+/));
  for (const [from, to] of Object.entries({about:'company', process:'automation', industrialpower:'power', 'blank-5-1':'swc64'})) {
    assert.deepEqual(rules.find(rule => rule[0] === '/' + from), ['/' + from, '/' + to, '301']);
    assert.ok(pages.includes(to + '.html'));
  }
});
