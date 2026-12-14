"""Generate dist/light.css: a light-theme mirror of every colour rule in dist/*.css.

Each rule that sets a colour is re-emitted under html.light with its colours
mapped (lightness inverted, hue kept, saturated accents left alone).
"""
import colorsys
import re
from shutil import copyfile
from pathlib import Path

DIST = Path(__file__).resolve().parent.parent / 'dist'
VERSION = '20261214-themes-5'
SKIP = {'light.css', 'fonts.css', 'theme.css', 'careers.css'}
IMAGE_EXTENSIONS = {'.webp', '.png', '.jpg', '.jpeg', '.svg', '.gif', '.avif', '.ico'}
IMAGE_URL = re.compile(r'''url\(\s*(['"]?)(assets/[\w./-]+\.(?:webp|png|jpe?g|svg|gif|avif|ico)(?:\?[^'")\s]*)?)\1\s*\)''', re.I)


def image_paths(dist):
    assets = dist / 'assets'
    for path in sorted(assets.rglob('*')):
        relative = path.relative_to(assets)
        if relative.parts[0] != 'light' and path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS:
            yield path


def light_image_path(dist, path):
    return dist / 'assets' / 'light' / path.relative_to(dist / 'assets')


def prepare_image_pairs(dist):
    for source in image_paths(dist):
        alternate = light_image_path(dist, source)
        alternate.parent.mkdir(parents=True, exist_ok=True)
        # An approved light-mode version can replace a copy without modifying the original.
        approved = dist.parent / 'tools' / 'light-artwork' / source.relative_to(dist / 'assets')
        artwork = approved if approved.is_file() else source
        if not alternate.exists() or artwork.read_bytes() != alternate.read_bytes():
            copyfile(artwork, alternate)


def split_selectors(selectors):
    start, depth, quote = 0, 0, None
    escaped = False
    for index, ch in enumerate(selectors):
        if escaped:
            escaped = False
        elif ch == chr(92):
            escaped = True
        elif quote:
            if ch == quote:
                quote = None
        elif ch in ("'", '"'):
            quote = ch
        elif ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        elif ch == ',' and depth == 0:
            yield selectors[start:index]
            start = index + 1
    yield selectors[start:]

TINT = (0.965, 0.957, 0.988)   # page base for the lightest surfaces

NAMED = {'white': '#ffffff', 'black': '#000000'}
COLOR_RE = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b')
PROP_RE = re.compile(r'(?:^|-)(color|background|border|outline|fill|stroke|shadow|filter)|^--|^(caret|accent|column-rule|text-decoration)')


def parse(c):
    c = NAMED.get(c, c)
    if c.startswith('#'):
        h = c[1:]
        if len(h) in (3, 4):
            h = ''.join(x * 2 for x in h)
        r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1
        return r, g, b, a
    n = re.findall(r'[\d.]+%?', c)
    if len(n) < 3:
        return None
    v = [float(x[:-1]) / 100 * 255 if x.endswith('%') else float(x) for x in n[:3]]
    a = n[3] if len(n) > 3 else '1'
    a = float(a[:-1]) / 100 if a.endswith('%') else float(a)
    return v[0] / 255, v[1] / 255, v[2] / 255, a


def fmt(r, g, b, a):
    s = '#%02x%02x%02x' % tuple(round(max(0, min(1, x)) * 255) for x in (r, g, b))
    return s if a >= 0.995 else s + '%02x' % round(a * 255)


def mapc(c, shadow=False):
    p = parse(c)
    if not p:
        return c
    r, g, b, a = p
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    if shadow:
        if l < 0.3:        # dark drop shadows: keep dark, soften
            return fmt(0.12, 0.09, 0.22, a * 0.35)
        if s > 0.35:       # coloured glows: keep, slightly lighter
            return fmt(r, g, b, a * 0.6)
        return fmt(0.12, 0.09, 0.22, a * 0.25)
    if s > 0.45 and 0.38 <= l <= 0.68:   # brand accents (violet buttons etc.)
        return c
    nl = 1 - l
    if s > 0.3 and nl < 0.45:            # tinted text: keep it a rich violet
        nl = max(0.22, nl * 0.9)
    nr, ng, nb = colorsys.hls_to_rgb(h, nl, s if nl < 0.9 else s * 0.6)
    if nl > 0.9:                         # page surfaces: lean to the base tint
        t = (nl - 0.9) / 0.1
        nr, ng, nb = (x * (1 - t) + y * t for x, y in zip((nr, ng, nb), TINT))
    return fmt(nr, ng, nb, a)


def mapval(prop, val):
    if ('border' in prop or 'outline' in prop) and 'radius' not in prop:
        def soft(m):
            r = mapc(m.group())
            p = parse(r)
            if p and p[3] < 0.3 and max(p[:3]) - min(p[:3]) < 0.15:
                return fmt(p[0], p[1], p[2], p[3] * 0.55)
            return r
        return COLOR_RE.sub(soft, val)
    if prop == 'text-shadow':
        return 'none' + (' !important' if 'important' in val else '')
    shadow = 'shadow' in prop or 'drop-shadow' in val
    if prop == 'filter' or prop.endswith('filter'):
        val = re.sub(r'invert\(\s*1\s*\)', 'invert(0)', val)
        val = re.sub(r'brightness\(\s*0\s*\)', 'brightness(1)', val)
        return COLOR_RE.sub(lambda m: mapc(m.group(), True), val)
    if prop.startswith('background'):
        def keep_paper(m):
            p = parse(m.group())
            if p and min(p[:3]) > 0.85 and p[3] > 0.9:
                return '#ffffff'
            return mapc(m.group(), shadow)
        return COLOR_RE.sub(keep_paper, val)
    return COLOR_RE.sub(lambda m: mapc(m.group(), shadow), val)


KEEP_DARK = ['body.home-page #solutions .solution-stage']
_KD = ','.join(KEEP_DARK + [k + ' *' for k in KEEP_DARK])
ROOT_VARS = []


def exclude(s):
    m = re.search(r'::?(before|after|placeholder|marker|selection|-webkit-[\w-]+)$', s)
    if m and m.group(0).startswith('::') or (m and m.group(1) in ('before', 'after')):
        return s[:m.start()] + f':not(:where({_KD}))' + s[m.start():]
    return s + f':not(:where({_KD}))'


def scope(sel):
    out = []
    for s in split_selectors(sel):
        s = s.strip()
        if not s:
            continue
        if s.startswith(':root'):
            out.append('html.light' + s[5:])
        elif re.match(r'html(?![\w-])', s) and ' ' not in s.strip():
            out.append('html.light' + s[4:])
        elif re.match(r'html(?![\w-])', s):
            out.append(exclude('html.light' + s[4:]))
        elif re.match(r'body(?![\w-])[^ ]*$', s):
            out.append('html.light ' + s)
        else:
            out.append(exclude('html.light ' + s))
    return ','.join(out)


def is_accent(c):
    p = parse(c)
    if not p:
        return False
    h, l, s = colorsys.rgb_to_hls(*p[:3])
    return s > 0.45 and 0.38 <= l <= 0.68 and p[3] > 0.6


BG_HEADS = set()


def decls(body, head=''):
    res = []
    bg = ' '.join(re.findall(r'background(?:-color)?\s*:([^;]*)', body))
    cs_ = COLOR_RE.findall(bg)
    on_accent = bool(cs_) and all(is_accent(c) for c in cs_)
    _pp = [parse(c) for c in cs_]
    on_paper = bool(_pp) and all(p and min(p[:3]) > 0.85 and p[3] > 0.9 for p in _pp)
    for d in re.split(r';(?![^(]*\))', body):
        if ':' not in d:
            continue
        prop, val = d.split(':', 1)
        prop = prop.strip()
        if prop == 'mix-blend-mode':
            v = val.strip()
            m = {'screen': 'multiply', 'lighten': 'darken', 'plus-lighter': 'multiply', 'color-dodge': 'multiply'}
            k = v.replace('!important', '').strip()
            if k in m:
                res.append(f"{prop}:{m[k]}{'!important' if 'important' in v else ''}")
            continue
        if IMAGE_URL.search(val) and (prop.startswith('--') or prop in ('mask', '-webkit-mask', 'mask-image', '-webkit-mask-image', 'content') or (prop.startswith('background') and not COLOR_RE.search(IMAGE_URL.sub('', val)))):
            res.append(f'{prop}:{val.strip()}')
            continue
        if prop.startswith('--') and 'url(' in val and 'data:' not in val:
            res.append(f'{prop}:{val.strip()}')
            continue
        if prop.startswith('background') and head in BG_HEADS and not COLOR_RE.search(val):
            res.append(f'{prop}:{val.strip()}')
            continue
        if not PROP_RE.search(prop) and not COLOR_RE.search(val):
            continue
        if prop.startswith('--') and not COLOR_RE.search(val):
            continue
        if not COLOR_RE.search(val) and 'invert' not in val and 'brightness(0)' not in val:
            continue
        if prop in ('src', 'content', 'mask', '-webkit-mask', 'mask-image', '-webkit-mask-image'):
            continue
        if 'data:image/svg' in val and re.search(r'%23[0-9a-fA-F]{3,6}', val):
            def _du(m):
                return '%23' + mapc('#' + m.group(1))[1:7]
            res.append(f"{prop}:{re.sub(r'%23([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])', _du, val.strip())}")
            continue
        if 'url(' in val and not COLOR_RE.search(re.sub(r'url\([^)]*\)', '', val)):
            continue
        if on_accent and prop == 'color':
            continue
        if on_paper and prop == 'color':
            res.append(f'{prop}:{val.strip()}')
            continue
        mv = mapval(prop, val.strip())
        if prop == 'background' and 'gradient' not in mv and 'url(' not in mv and 'var(' not in mv:
            cm = COLOR_RE.search(mv)
            if cm:
                imp = '!important' if '!important' in mv else ''
                mv = cm.group() + imp
                prop = 'background-color'
        res.append(f'{prop}:{mv}')
    return ';'.join(res)


ACCENT_SELS = []
_ctx = []


def walk(css):
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0:
            break
        head = css[i:j].strip()
        head = re.sub(r'/\*.*?\*/', '', head, flags=re.S).strip()
        depth, k = 1, j + 1
        while k < n and depth:
            depth += {'{': 1, '}': -1}.get(css[k], 0)
            k += 1
        inner = css[j + 1:k - 1]
        if head.startswith('@media') or head.startswith('@supports'):
            _ctx.append('media')
            sub = walk(inner)
            _ctx.pop()
            if sub:
                out.append(head + '{' + sub + '}')
        elif head.startswith('@'):
            pass  # keyframes, font-face
        elif '{' in inner:
            pass
        else:
            if not head.startswith('@') and re.fullmatch(r'\s*(:root|html|body)[\w.:-]*\s*', head) and 'media' not in ''.join(_ctx):
                ROOT_VARS.extend(x.strip() for x in inner.split(';') if x.strip().startswith('--'))
            d = decls(inner, head)
            if re.search(r'(^|;)background', d):
                BG_HEADS.add(head)
            bg = ' '.join(re.findall(r'background(?:-color)?\s*:([^;]*)', inner))
            if COLOR_RE.findall(bg) and all(is_accent(c) for c in COLOR_RE.findall(bg)):
                out.append(scope(head) + '{color:#fff!important}')
            if d and re.search(r'background-clip\s*:\s*text', inner) and re.search(r'(^|;)background\s*:', d):
                d += ';-webkit-background-clip:text;background-clip:text'
            if d:
                out.append(scope(head) + '{' + d + '}')
        i = k
    return ''.join(out)


def build():
    ROOT_VARS.clear()
    BG_HEADS.clear()
    prepare_image_pairs(DIST)
    out = DIST / 'light'
    out.mkdir(exist_ok=True)
    for f in out.glob('*.css'):
        f.unlink()
    made = set()
    order = ['home.css', 'site.css', 'navigation.css']
    for f in sorted(DIST.glob('*.css'), key=lambda f: (f.name not in order, order.index(f.name) if f.name in order else 0, f.name)):
        if f.name in SKIP:
            continue
        css = re.sub(r'/\*.*?\*/', '', f.read_text(encoding='utf8'), flags=re.S)
        body = walk(css)
        if body:
            body = re.sub(r'url\(\s*([\'"]?)(?![\s\'"]|data:|https?:|/|#|\.\./)', r'url(\1../', body)
            body = re.sub(r'''url\(\s*(['"]?)\.\./assets/([^)'"]+)\1\s*\)''',
                          r'url(\1../assets/light/\2\1)', body)
            (out / f.name).write_text(body, encoding='utf8')
            made.add(f.name)
    extra = DIST.parent / 'tools' / 'light-overrides.css'
    tail = extra.read_text(encoding='utf8') if extra.exists() else ''
    attrs = set()
    for page in DIST.glob('*.html'):
        attrs.update(re.findall(r'\b(fill|stroke|stop-color)="(#[0-9a-fA-F]{3,8})"', page.read_text(encoding='utf8')))
    svg_rules = []
    for a, c in sorted(attrs):
        m = mapc(c)
        if m.lower() != c.lower():
            svg_rules.append(exclude(f'html.light [{a}="{c}" i]') + f'{{{a}:{m}}}')
    tail += '\n' + ''.join(svg_rules)
    seen = {}
    for v in ROOT_VARS:
        seen.setdefault(v.split(':', 1)[0].strip(), v)
    restore = ';'.join(seen.values())
    kd = ','.join('html.light ' + k for k in KEEP_DARK)
    tail += f'\n{kd}{{{restore};color:#f5f3fb;background-color:#080813;color-scheme:dark}}'
    (DIST / 'light.css').write_text(tail, encoding='utf8')
    link = re.compile(r'<link(?=[^>]*rel="stylesheet")[^>]*href="([\w.-]+\.css)(\?[^"]*)?"[^>]*>')
    for page in DIST.glob('*.html'):
        if page.name == 'careers.html':
            continue
        html = page.read_text(encoding='utf8')
        html = re.sub(r'<script src="theme\.js[^"]*"></script>|<link rel="stylesheet" href="theme\.css[^"]*">', '', html)
        html = html.replace('</title>', f'</title><script src="theme.js?v={VERSION}"></script>', 1)
        html = re.sub(r'<link rel="stylesheet" href="light/[^"]*">', '', html)
        html = re.sub(r'<link rel="stylesheet" href="light\.css[^"]*">', '', html)
        def add(m):
            name, q = m.group(1), m.group(2) or ''
            return m.group(0) + (f'<link rel="stylesheet" href="light/{name}?v={VERSION}">' if name in made else '')
        html = link.sub(add, html)
        html = html.replace('</head>', f'<link rel="stylesheet" href="light.css?v={VERSION}"><link rel="stylesheet" href="theme.css?v={VERSION}"></head>', 1)
        html = re.sub(r'<link rel="preload" href="assets/[^"]+" as="image">', '', html)
        page.write_text(html, encoding='utf8')


if __name__ == '__main__':
    build()
