import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html = slug => readFileSync(new URL(`../dist/${slug}.html`, import.meta.url), 'utf8');
const main = page => page.split('<main id="main">')[1].split('</main>')[0];
const overview = html('weighing');
const products = ['ws400', 'liw', 'sff', 'rvf', 'bw', 'sfm', 'blms', 'swc64'];

test('all weighing products have an image, detail page, matching brochure and enquiry', () => {
  const catalogue = main(overview);
  const downloads = catalogue.split('id="downloads"')[1];
  const resources = main(html('resources'));
  for (const product of products) {
    const detail = main(html(product));
    const pdf = `href="assets/downloads/weighing/${product}.pdf"`;
    assert.ok(catalogue.includes(`href="${product}.html"`), product);
    const key = ['sff', 'sfm'].includes(product) ? 'sff-sfm' : product;
    const art = product === 'swc64' ? 'assets/weighing/products/swc64.webp'
      : product === 'ws400' ? 'assets/weighing/ws400-study.png' : `assets/weighing/studio/${key}.webp`;
    assert.ok(catalogue.includes(product === 'swc64' ? 'assets/weighing/controller-studio.webp' : art), product);
    assert.ok(detail.includes(art), product);
    assert.ok(detail.includes('<table'), product);
    for (const page of [downloads, resources, detail]) assert.ok(page.includes(pdf), product);
    assert.match(detail, /contact\.html\?area=Weighing&(?:amp;)?product=/);
  }
});

test('the overview keeps both acquisition diagrams and a manual cabinet gallery', () => {
  assert.doesNotMatch(overview, /weighing\/lab\.js|weighing-auto\.js|Trace the loop|Simulated response/);
  for (const layout of ['panel', 'field']) {
    assert.ok(overview.includes(`aria-controls="architecture-${layout}"`));
    assert.ok(overview.includes(`id="architecture-${layout}"`));
    assert.ok(overview.includes(`architecture-${layout}-mobile.svg`));
  }
  assert.equal(main(overview).match(/data-cabinet=/g).length, 4);
});

test('product views show only the improved illustration without comparison controls', () => {
  for (const slug of ['weighing', ...products]) {
    const page = html(slug);
    assert.doesNotMatch(page, /art-toggle|weighing\/artwork\.js|studio concept|brochure drawing/i);
    const figures = [...main(page).matchAll(/<figure class="showpiece [^"]+">([\s\S]*?)<\/figure>/g)];
    assert.equal(figures.length, slug === 'weighing' ? 7 : ['ws400', 'swc64'].includes(slug) ? 0 : 1);
    for (const [, body] of figures) {
      assert.equal(body.match(/<img /g)?.length, 1);
      assert.doesNotMatch(body, /<button|assets\/weighing\/products\//);
    }
  }
});
