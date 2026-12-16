import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import {
  arrangements,
  exterior,
  zones,
  separation,
  route,
  lineup,
  plan,
  profile,
} from '../dist/artuk/drawings.js';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const read = (name) => readFileSync(join(root, name));
const hash = (name) => createHash('sha256').update(read(name)).digest('hex');

test('Partner deck and internal images stay outside the published site', () => {
  const files = readdirSync(root, { recursive: true });
  for (const name of files) {
    assert.doesNotMatch(
      name,
      /artuk-(assembly|acb-kit|mccb-kit|functional-frame|form-|segregated|technical-presentation)/i,
    );
    if (/\.(html|js|css|json)$/i.test(name)) {
      const found =
        /artuk-technical-presentation|ArTu K technical presentation|Open ABB presentation/i.test(
          read(name).toString(),
        );
      assert.equal(found, false, name);
    }
    if (/\.pdf$/i.test(name)) {
      assert.notEqual(hash(name), '6bbb0d54d1518a5bbd9e3e9be5b28466fab5193da9588fec78a2a621180e3c5b', name);
    }
  }
});
test('Original authorisation stays available with the dates and limitations', () => {
  const cert = 'assets/artuk-certificate-2026.pdf';
  assert.equal(hash(cert), '0c1a319bf00e8b1e533cc78df33de94dd603dcd24c1d8052fae0538e62bdf1c0');
  for (const page of ['resources', 'artuk', 'company']) {
    const body = read(page + '.html')
      .toString()
      .split('<main')[1];
    assert.ok(body.includes(cert), page);
    assert.match(body, /31 December 2026/);
  }
  const page = read('artuk.html').toString().replace(/\s+/g, ' ');
  assert.match(page, /1 February 2026/);
  assert.match(page, /using ABB components/);
  assert.match(page, /Ratings depend on the assembly\. Confirm the combination for your project\./);
});
test('Verification and ratings headers contain only the section label and title', () => {
  const page = read('artuk.html').toString().replace(/\s+/g, ' ');
  for (const id of ['verification', 'specifications']) {
    const header = page.split(`<section id="${id}">`)[1].split('</header>')[0];
    assert.match(header, /<header> <div> <p class="ak-tag">[^<]+<\/p> <h2>[^<]+<\/h2> <\/div> $/);
  }
});
test('IEC overview, ABB verification methods and the earlier classification stay accessible', () => {
  const section = read('artuk.html').toString().split('<section id="verification">')[1].split('</section>')[0];
  const targets = [...section.matchAll(/aria-controls="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(targets, ['iec-today', 'iec-tests', 'iec-before']);
  for (const target of targets) assert.ok(section.includes(`id="${target}"`));
  assert.equal(section.match(/class="ak-flowchart"/g).length, 2);
  assert.match(section, /Routine verification/);
  assert.match(section, /IEC 60439/);
  assert.match(section, /Abnormal heat and fire<\/th>\s*<td>TA<\/td>/);
});
test('Every technical illustration is distinct within its selector and has finite geometry', () => {
  assert.equal(arrangements.length, 4);
  for (const [render, n] of [
    [zones, 4],
    [route, 6],
    [lineup, 4],
    [plan, 3],
  ]) {
    const drawings = Array.from({ length: n }, (_, i) => render(i));
    assert.equal(new Set(drawings).size, n);
    for (const svg of drawings) {
      assert.match(svg, /^<svg .*aria-label=".+"/);
      assert.doesNotMatch(svg, /NaN|Infinity|undefined|<image/);
      if (render === lineup || render === route) assert.match(svg, /class="ak-flow"/);
    }
  }
  assert.notEqual(exterior(2, true), exterior(2, false));
  for (const p of ['flexible', 'shaped', 'flat', 'aluminium'])
    assert.doesNotMatch(profile(p), /NaN|undefined/);
});

test('Cubicle plan names every zone and links the four regions to their explanations', () => {
  const page = read('artuk.html').toString();
  const stages = page.split('class="ak-stages"')[1].split('</div>')[0];
  const labels = [...stages.matchAll(/<strong>([^<]+)<\/strong>/g)].map((match) => match[1]);
  assert.equal(labels.length, 4);
  for (const [index, label] of labels.entries()) {
    const drawing = zones(index);
    assert.ok(drawing.includes('FRONT DOOR'));
    assert.ok(drawing.includes('Selected zone: ' + label));
    for (const [i, name] of labels.entries()) {
      const region = drawing.split('data-zone="' + i + '"')[1].split('</g>')[0];
      assert.ok(region.includes('>' + name + '</text>'));
    }
  }
});

test('Separation keeps both circuits fixed and adds the correct partitions for the five partner forms', () => {
  const html = read('artuk.html').toString();
  const forms = [...html.matchAll(/data-form="(.*?)"/g)].map((m) => m[1]);
  assert.deepEqual(forms, ['1', '2a', '3a', '3b', '4b']);
  for (const [i, form] of forms.entries()) {
    const diagram = separation(form);
    assert.ok(html.includes('id="form-' + form + '"'));
    assert.equal((diagram.match(/<circle /g) || []).length, 2);
    assert.equal((diagram.match(/stroke="var\(--ak-wall\)"/g) || []).length, i);
    assert.equal(diagram.includes('M120 48V124'), i >= 2);
    assert.equal(diagram.includes('var(--ak-term-fill)'), i >= 3);
    assert.equal(diagram.includes('M120 124V176'), i === 4);
  }
});
