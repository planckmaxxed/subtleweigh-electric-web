import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, statSync} from 'node:fs';

const root = new URL('../dist/', import.meta.url);
const read = file => readFileSync(new URL(file,root),'utf8');
const pages = readdirSync(root).filter(file=>file.endsWith('.html'));
const {entries, docs} = JSON.parse(read('library-data.js').slice('window.siteLibrary='.length).trim().slice(0,-1));

test('the shared library is present and searchable on every page',()=>{
  for(const page of pages) {
    const html=read(page);
    for(const file of ['library-data.js','library.js','navigation.js']) {
      assert.equal(html.split('src="'+file+'?v=').length,2,page+' · '+file);
    }
    assert.ok(entries.some(e=>e.href===page),page);
    assert.ok(!html.includes('company-profile-supplied.pdf'));
  }
  for (const href of [...entries.map(e=>e.href),...docs.map(d=>d.related)]) {
    const [path,anchor]=href.split('#');
    const page=path.split('?')[0];
    assert.ok(pages.includes(page),href);
    if(anchor)assert.ok(read(page).includes('id="'+anchor+'"'),href);
  }
});

test('each file, preview and searchable page is accounted for',()=>{
  assert.equal(new Set(docs.map(d=>d.id)).size,15);
  for(const d of docs) {
    assert.equal(statSync(new URL(d.url,root)).size,d.size,d.id);
    assert.ok(statSync(new URL(d.preview,root)).size>0);
    assert.equal(d.text.length,d.pages);
    assert.ok(d.text.every(text=>text.length>0),d.id);
    assert.ok(Object.keys(d.topics).every(n=>n>0&&n<=d.pages));
  }
  const lt=docs.find(d=>d.id==='lt');
  assert.equal(lt.pages,11);
  assert.match(lt.topics[8],/DGSP/);
  assert.match(lt.topics[9],/LDB/);
  assert.equal(docs.find(d=>d.id==='profile').pages,23);
  assert.match(read('index.html'),/Projects delivered<\/dt><dd data-count-to="5000"[^>]*>5,000\+/);
});

test('industry search links land on full sections with matching equipment guides',()=>{
  const html=read('industries.html');
  for(const key of ['dri','pellet','rolling','power-generation','cement','water']){
    assert.ok(html.includes('<section class="content-section ind-card-screen" id="'+key+'"'));
    assert.ok(html.includes('data-guide="'+key+'"'));
    assert.ok(html.includes('id="guide-'+key+'"'));
    const href='industries.html#'+key;
    assert.ok(entries.some(e=>e.href===href));
    assert.ok(read('index.html').includes('href="'+href+'"'));
  }
});
