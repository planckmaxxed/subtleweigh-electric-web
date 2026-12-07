from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json,sys
ROOT=Path(__file__).resolve().parents[1]/'dist'
class Page(HTMLParser):
 def __init__(self,text):
  super().__init__(); self.ids=set();self.refs=[];self.duplicates=[];self.feed(text)
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:
   if a['id'] in self.ids:self.duplicates.append(a['id'])
   self.ids.add(a['id'])
  for key in ('href','src'):
   if a.get(key):self.refs.append((tag,key,a[key]))
pages={p.name:Page(p.read_text()) for p in ROOT.glob('*.html')}
errors=[];checked=0
for filename,p in pages.items():
 for id in p.duplicates: errors.append(f'{filename}: duplicate id {id}')
 for tag,key,url in p.refs:
  u=urlsplit(url)
  if u.scheme or u.netloc or url.startswith('data:'):continue
  path=unquote(u.path) or filename
  target=ROOT/path
  checked+=1
  if not target.exists():errors.append(f'{filename}: missing {url}')
  elif u.fragment and target.suffix=='.html':
   dest=pages.get(target.name)
   if dest and unquote(u.fragment) not in dest.ids:errors.append(f'{filename}: missing anchor {url}')
print(json.dumps({'pages':len(pages),'local_references_checked':checked,'errors':errors},indent=2))
sys.exit(bool(errors))
