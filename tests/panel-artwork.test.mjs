import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const read = file => readFileSync(new URL(file, dist), 'utf8');

test('every page using a panel studio photo includes its matching silhouette', () => {
  const found = new Set();
  for (const page of readdirSync(dist).filter(name => name.endsWith('.html'))) {
    const html = read(page);
    const images = html.matchAll(/<img\b[^>]*src="assets\/(pcc|mcc|apfc|vfd)-hero\.webp[^"]*"[^>]*>/g);
    for (const [img, key] of images) {
      found.add(key);
      const label = page + ' ' + key;
      const id = key + '-outline';
      assert.equal(html.split('id="' + id + '"').length, 2, label);
      assert.ok(read('identity/' + page.replace('.html', '.css')).includes('url(#' + id + ')'), label);
      // A different aspect ratio would shift the outline onto the equipment.
      const w = Number(img.match(/width="(\d+)"/)?.[1]);
      const h = Number(img.match(/height="(\d+)"/)?.[1]);
      assert.equal(w / h, 1659 / 948, label);
    }
  }
  assert.deepEqual([...found].sort(), ['apfc','mcc','pcc','vfd']);
});

test('the homepage and catalogue use identical MCC geometry', () => {
  const outline = file => read(file).match(/<clipPath id="mcc-outline"[\s\S]*?<\/clipPath>/)[0];
  assert.equal(outline('index.html'), outline('panels.html'));
});
