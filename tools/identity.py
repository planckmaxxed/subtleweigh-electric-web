"""Apply page-specific edits before the light build and share the final UI."""
from importlib import import_module
from hashlib import sha256
from pathlib import Path
import re
import applications
import catalogue

MARKS = dict(index=25, power=12, panels=5, artuk=10, automation=14, engineering=1,
             weighing=10, ws400=5, liw=1, sff=5, rvf=5, bw=1, sfm=14, blms=14,
             swc64=14, solutions=10, industries=12, giridhan=14, company=25,
             resources=1, contact=25, careers=5, fun=12)

def refine_pages(root):
    for page in root.glob('*.html'):
        html = page.read_text()
        if Path(__file__).with_name('refinements').joinpath(page.stem+'.py').is_file():
            html = import_module('refinements.'+page.stem).refine(html)
        arrows = '↗' if page.stem == 'panels' else '↗↓'
        html = re.sub(r' *<span(?: aria-hidden="true")?>['+arrows+']</span>', '', html)
        html = re.sub(r' *['+arrows+'](?=</(?:a|span|button)\s*>)', '', html)
        page.write_text(applications.refine(page.stem, html))

def finish(root):
    def version(file):
        return file+'?v='+sha256((root/file).read_bytes()).hexdigest()[:12]
    catalogue.build(root)
    navigation = ''.join(f'<script defer src="{version(asset)}"></script>'
                         for asset in ('library-data.js','library.js','navigation.js'))
    weighing = (root/'weighing.html').read_text()
    start = weighing.rindex('<svg', 0, weighing.index('id="sw-curve"'))
    masks = weighing[start:weighing.index('</svg>',start)+6]
    for page in root.glob('*.html'):
        name = page.stem
        html = page.read_text().replace('<html ', f'<html data-page="{name}" data-logo-default="{MARKS[name]}" ', 1)
        if name != 'weighing':
            html = html.replace('</body>',masks+'</body>')
        if name == 'careers':
            html = html.replace('</title>','</title><script src="theme.js"></script>',1)
            html = html.replace('</head>','<link rel="stylesheet" href="theme.css"></head>')
            html = html.replace('<a class="button sw-contact"', '<button type="button" class="site-theme-switch" hidden></button><a class="button sw-contact"')
        html = re.sub('src="theme.js[^"]*"', 'src="'+version('theme.js')+'"',html)
        for script in ('site.js','home-sections.js','page-sections.js','panels-screens.js','panels.js','engineering/design.js','company/about.css','company/about.js'):
            html = re.sub(r'(?<=[./"])'+re.escape(script)+r'(?:\?v=[\w-]+)?(?=")',version(script),html)
        assets = ['weighing/monograms.css','identity/site.css']
        if (root/f'identity/{name}.css').is_file():
            assets.append(f'identity/{name}.css')
        assets.append('identity/library.css')
        html = re.sub(r'<script src="navigation[.]js[^"]*"(?: defer)?></script>', navigation, html)
        links = ''.join(f'<link rel="stylesheet" href="{version(file)}">' for file in assets)
        links += f'<script type="module" src="{version("weighing/monograms.js")}"></script>'
        if name == 'solutions':
            links += f'<script type="module" src="{version("solutions-loop.js")}"></script>'
        page.write_text(html.replace('</head>',links+'</head>'))
