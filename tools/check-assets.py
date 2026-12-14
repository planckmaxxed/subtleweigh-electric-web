"""Check runtime dependencies, including the site's explicitly dynamic image sets."""
from pathlib import Path
from urllib.parse import unquote, urlsplit
from html import unescape
import json
import re
import sys

from light_theme import image_paths, light_image_path

ROOT = Path(__file__).resolve().parents[1] / 'dist'
references = set()

def add(source, value):
    value = unescape(value).strip()
    url = urlsplit(value)
    if url.scheme or url.netloc or not url.path or '${' in value:
        return
    target = (ROOT if url.path.startswith('/') else source.parent) / unquote(url.path.lstrip('/'))
    references.add((str(source.relative_to(ROOT)), target.resolve()))

for source in ROOT.rglob('*'):
    if source.suffix not in {'.html', '.css', '.js', '.svg'}:
        continue
    text = unescape(source.read_text())
    # Includes gallery JSON, menu data and data-enlarge image attributes.
    for value in re.findall(r'assets/[\w./-]+\.(?:webp|png|jpe?g|svg|pdf|pptx|woff2|json)\b', text):
        add(ROOT / 'index.html', value)
    if source.suffix == '.css':
        for value in re.findall(r'url\(\s*[\'"]?([^\s)\'"]+)', text):
            add(source, value)
    if source.suffix == '.js':
        for value in re.findall(r'(?:\bfrom\s*|\bimport\s*\(?\s*)[\'"]([^\'"]+)[\'"]', text):
            add(source, value)

# Check every class portrait and its small menu image in all three variants.
careers = (ROOT / 'careers.js').read_text()
for base in re.findall(r"art:'(assets/careers/[\w-]+)'", careers):
    for look in ('male', 'source', 'female'):
        for suffix in ('', '-thumb'):
            add(ROOT / 'careers.html', f'{base}-{look}{suffix}.webp')

# These two existing components concatenate filenames at runtime. Read their
# current selectors/data rather than assuming that the initial image is enough.
artuk = (ROOT / 'artuk.js').read_text()
for name in re.findall(r'[\'"](artuk-[\w-]+\.png)[\'"]', artuk):
    add(ROOT / 'artuk.html', 'assets/' + name)
for route in re.findall(r'data-route=[\'"]([\w-]+)[\'"]', (ROOT / 'artuk.html').read_text()):
    add(ROOT / 'artuk.html', f'assets/artuk-routes/{route}.svg')
weighing = (ROOT / 'weighing.js').read_text()
views = re.search(r'const views=\[(.*?)\n\];', weighing, re.S)
if not views:
    sys.exit('Cannot read weighing image views; update this dependency check with the component.')
for view in re.findall(r'\[\s*[\'"]([^\'"]+)[\'"]', views.group(1)):
    add(ROOT / 'weighing.html', f'assets/weighing/{view}.webp')

for image in image_paths(ROOT):
    alternate = light_image_path(ROOT, image)
    references.add((str(image.relative_to(ROOT)), alternate.resolve()))

errors = [f'{source}: missing {target.relative_to(ROOT) if target.is_relative_to(ROOT) else target}'
          for source, target in sorted(references) if not target.is_file()]
print(json.dumps({'runtime_references_checked': len(references), 'errors': errors}, indent=2))
sys.exit(bool(errors))
