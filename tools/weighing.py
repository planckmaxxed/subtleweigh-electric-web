"""Weighing catalogue, product pages and links to the supplied brochures."""
from dataclasses import dataclass
from hashlib import sha256
from pathlib import Path
from string import Template
from weighing_study import selector, readings, comparison, logo_masks, model_tables, artwork
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1] / 'dist'


@dataclass(frozen=True)
class Product:
    slug: str
    code: str
    name: str
    summary: str
    alt: str
    operation: str = ''
    selection: str = ''
    specs: tuple = ()

    @property
    def pdf(self):
        return f'assets/downloads/weighing/{self.slug}.pdf'

    @property
    def size(self):
        n = (ROOT / self.pdf).stat().st_size
        return f'{n / 1e6:.1f} MB' if n >= 1e6 else f'{n / 1000:.0f} KB'

    def image(self, eager=False):
        loading = 'fetchpriority="high"' if eager else 'loading="lazy"'
        return f'<img src="assets/weighing/products/{self.slug}.webp" alt="{self.alt}" {loading}>'

    def links(self):
        return f'''<div class="wc-links">
          <a class="wc-link" href="{self.slug}.html" aria-label="View product — {self.name}">View product</a>
          <a href="{self.pdf}" aria-label="Download brochure — {self.name}, PDF, {self.size}">Download brochure</a>
        </div>'''

    def card(self):
        anchor = {'liw': 'equipment-dosing', 'ws400': 'control-loop'}.get(self.slug, self.slug)
        return f'''<article class="wc-item" id="{anchor}">
          <a class="wc-art wc-{self.slug}" href="{self.slug}.html" aria-label="{self.name}">{self.image()}</a>
          <p class="wc-code">{self.code}</p><h3><a href="{self.slug}.html">{self.name}</a></h3>
          <p>{self.summary}</p>{self.links()}
        </article>'''


FEEDERS = (
    Product('ws400', 'WS-400', 'Belt Weigh Feeder',
            'Feeds bulk solids at a set rate. The controller uses belt load and speed to adjust the drive.',
            'WS-400 with an open feed hopper, conveyor belt and discharge hood'),
    Product('liw', 'LIW', 'Loss-in-Weight Feeder',
            'Doses material from a weighed hopper. The controller tracks how quickly the weight falls and adjusts the screw speed.',
            'LIW200C20 hopper with top inlet valve and horizontal screw feeder',
            'Load cells weigh the hopper as the screw discharges material. The controller compares the weight lost per unit of time with the target feed rate. During refill, the screw runs at the last control setting until weighing resumes.',
            'Start with the target dosing rate, bulk density and flow behaviour. These determine the screw diameter and pitch, hopper volume and refill interval.',
            (('Models', 'LIW160C16, LIW200C20, LIW250C25, LIW315C35'),
             ('Screw diameters', '160, 200, 250 or 315 mm'),
             ('Feed to discharge', '1.6, 2, 2.5 or 3.5 m between centres'),
             ('Material temperature', '−20 to 100 °C'))),
    Product('sff', 'SFF', 'Solid Flow Feeder',
            'Controls the flow of powders and granules through a chute. A dosing device adjusts the incoming material to meet the target rate.',
            'Solid flow feeder with an inclined inlet and enclosed measuring section',
            'Gravity carries material through a curved measuring chute. The force on the chute indicates mass flow. The controller uses this measurement to regulate an upstream dosing device.',
            'Specify the material, bulk density, flow range and available drop from the bin. For measurement alone, see the <a href="sfm.html">Solid Flow Meter</a>.',
            (('Models', 'SFF 1.5, 2.5, 5, 6.5, 10 and 12'),
             ('Chute widths', '150, 250, 500, 650, 1,000 or 1,200 mm'),
             ('Material temperature', '−20 to 80 °C'),
             ('Typical duties', 'Fly ash, cement, coal and mineral feeding'))),
    Product('rvf', 'RVF', 'Rotary Vane Feeder',
            'Discharges powders from bins and cyclones into pneumatic conveying lines. The rotor meters material by volume.',
            'Rotary vane feeder housing with a square inlet and drive assembly',
            'Pockets between the rotor vanes fill at the inlet and empty at the outlet. The volume of each pocket and the rotor speed determine the volumetric feed rate.',
            'Share the opening dimensions, required volume per hour and material properties. Include the pressure or vacuum conditions of the conveying line.',
            (('Models', 'RVF 1 through RVF 9'),
             ('Inlet openings', '200 × 200 to 650 × 650 mm'),
             ('Rated volume by model', '7 to 230 m³/h'),
             ('Typical materials', 'Fly ash, gypsum and lime'))),
)

MEASUREMENT = (
    Product('bw', 'BW', 'Multi-Idler Belt Weigher',
            'Measures material on an existing conveyor. Belt load and speed give the flow rate and total mass conveyed.',
            'Belt weigher frame, load cell and speed pickup',
            'Weighing idlers transfer the belt load to the load cells. A speed pickup tracks belt travel. The controller combines both signals to calculate the rate and adds up the mass that passes the scale.',
            'Provide the belt width, speed, inclination, idler spacing and throughput. For a complete feeder that controls the rate, see the <a href="ws400.html">WS-400</a>.',
            (('Models', '1M1, 1M2, 2M1, 2M2 and BWP'),
             ('Load cells', 'One, two or four, depending on the model'),
             ('Maximum belt speed', 'Up to 5 m/s on BWP'),
             ('Maximum throughput', 'Up to 20,000 t/h on 2M2 and BWP'))),
    Product('sfm', 'SFM', 'Solid Flow Meter',
            'Measures the flow of powders and granules in a gravity chute. It records throughput without adjusting the feed rate.',
            'Solid flow meter with inclined duct and enclosed measuring chute',
            'As the material changes direction in the chute, it applies a force to the measuring assembly. A load cell senses this force so the controller can display the flow rate and total material passed.',
            'Use the meter to track consumption or inventory. Share the material, expected flow range and chute layout. If the process needs automatic rate control, see the <a href="sff.html">Solid Flow Feeder</a>.',
            (('Models', 'SFM 1.5, 2.5, 5, 6.5, 10 and 12'),
             ('Chute widths', '150, 250, 500, 650, 1,000 or 1,200 mm'),
             ('Material temperature', '−20 to 80 °C'),
             ('Typical duties', 'Consumption monitoring, totalising and batching'))),
    Product('blms', 'BLMS', 'Bin Level Measuring System',
            'Weighs the contents of bins, silos, tanks and hoppers. Operators can track stock and measure each discharge.',
            'Bin supported on weighing mounts',
            'Load cells under the vessel supports sense the weight of the vessel and its contents. Subtracting the empty vessel weight gives the material in storage. The difference between readings before and after discharge gives the quantity transferred.',
            'Provide the empty and full vessel weights, mounting arrangement and available headroom. Include the expected material temperature and how the plant will use the weight reading.',
            (('Models', 'BLMS 1–10, 20–30, 10–50, 60, 100–200 and 400'),
             ('Gross vessel weight', '1 to 1,280 t across standard configurations'),
             ('Mounting options', 'Three or four support points'),
             ('Material temperature', '−20 to 60 °C'))),
)

CONTROLLER = Product('swc64', 'SWC-64-ETH', 'Smart Weighing Controller',
    'Set the feed rate, monitor actual flow and review trends on a 7-inch touchscreen. The controller supports static and dynamic weighing, reporting and plant communication.',
    'SWC-64-ETH touchscreen showing set point, flow rate, linear weight and belt speed',
    'Operators can compare measured flow with the set point and check belt speed and material load per metre on the same screen. Trend displays and time-stamped fault and event records help trace changes in operation.',
    'Specify the number of load cells, speed pickups and other inputs, the distance to the panel and the plant network. Select the acquisition layout and communication options for the installation.',
    (('Touchscreen', '7-inch capacitive colour display, 800 × 480 pixels'),
     ('Supply', '18–24 V DC'),
     ('Plant communication', 'Modbus RTU and TCP/IP, with Profibus and Profinet options'),
     ('Operator functions', 'Trend display, report generation and event history')))

PRODUCTS = FEEDERS + MEASUREMENT + (CONTROLLER,)


def content():
    template = Template((Path(__file__).parent/'templates/weighing-content.html').read_text())
    clips = (Path(__file__).parent/'templates/weighing-clips.html').read_text()
    return clips + logo_masks() + template.substitute(readings=readings(), comparison=comparison(),
        feeders=selector(FEEDERS, 'Feeders'),
        measurement=selector(MEASUREMENT, 'Measurement'),
        controller=CONTROLLER.image(), description=CONTROLLER.summary, links=CONTROLLER.links(),
        brochures=''.join(f'<a href="{p.pdf}"><span>{p.name}</span><small>PDF · {p.size}</small></a>' for p in PRODUCTS))


def controller_details():
    return '''<section class="wc-band" id="inputs"><div class="wc-wrap">
    <p class="wc-kicker">DAS-32 signal acquisition</p><h2>Panel or field installation</h2>
    <div class="wc-compare"><article><h3>Panel Series · DAS-32 ETH P</h3>
    <p>Up to two load cells and two tachometers. Each sensor cable runs to the panel. The DAS-32 communicates with the controller over Ethernet using HSDC.</p></article>
    <article><h3>Fieldbus Series · DAS-32 ETH F</h3>
    <p>Up to four load cells and two tachometers. Short sensor cables run to a local enclosure. Optical fibre connects it to the panel. Shielded copper Ethernet is an option for runs under 100 m.</p></article></div>
    <a class="wc-link" href="weighing.html#acquisition">Compare signal routes</a></div></section>'''


def detail(p):
    group = 'Feeding systems' if p in FEEDERS else 'Weighing &amp; measurement'
    if p == CONTROLLER:
        group = 'Weighing electronics'
    image = (f'<figure class="wc-art wc-swc64">{p.image(True)}</figure>'
             if p == CONTROLLER else artwork(p, detail=True))
    heading = p.name.replace('Loss-in-Weight', 'Loss‑in‑Weight')
    rows = ''.join(f'<div><dt>{label}</dt><dd>{value}</dd></div>' for label, value in p.specs)
    return f'''<section class="wc-detail" id="overview"><div class="wc-wrap wc-split">
    <div><p class="wc-kicker">{group} &nbsp; / &nbsp; {p.code}</p>
    <h1>{heading}</h1><p>{p.summary}</p>
    <div class="wc-links"><a class="wc-primary" href="contact.html?area=Weighing&amp;product={quote(p.code+' '+p.name)}">Discuss {p.code}</a>
    <a href="{p.pdf}">Download brochure · {p.size}</a></div></div>
    {image}</div></section>
    <section id="specifications" class="wc-band"><div class="wc-wrap wc-split">
    <div><p class="wc-kicker">{p.code}</p><h2>How it works</h2><p>{p.operation}</p>
    <h3>Choosing a configuration</h3><p>{p.selection}</p></div>
    <dl class="wc-specs">{rows}</dl></div></section>
    {model_tables(p)}
    {controller_details() if p == CONTROLLER else ''}
    <section class="wc-wrap wc-return"><a class="wc-link" href="weighing.html#equipment">Explore all weighing products</a>
    <a href="weighing.html#downloads">All brochures</a></section>'''


def build_details(page):
    for p in PRODUCTS[1:]:
        inputs = '<a href="#inputs">Signal acquisition</a>' if p == CONTROLLER else ''
        nav = f'''<nav class="route-nav company-route" aria-label="Weighing"><div class="wrap">
        <div class="about-tabs"><a class="about-tab" href="weighing.html#equipment">All products</a>
        <a class="about-tab" href="{p.slug}.html" aria-current="page">{p.code}</a></div>
        <span class="about-sections"><a href="#overview">Overview</a><a href="#specifications">Specifications</a><a href="#models">Technical tables</a>{inputs}</span></div></nav>'''
        page(p.slug+'.html', p.name+' · '+p.code, p.summary, detail(p), nav)
        enhance(ROOT/(p.slug+'.html'))


def enhance(page):
    text = page.read_text().replace('<body class="site-page">','<body class="site-page weighing-page">')
    preview = """<script>
 const previewTheme = new URLSearchParams(location.search).get('preview');
 if (previewTheme === 'light' || previewTheme === 'dark') {
   document.documentElement.classList.toggle('light', previewTheme === 'light');
   window.addEventListener('site-theme-change', () => {
     const url = new URL(location.href);
     url.searchParams.delete('preview');
     history.replaceState(history.state, '', url);
   }, { once: true });
 }
 </script>"""
    def version(path):
        return path+'?v='+sha256((ROOT/path).read_bytes()).hexdigest()[:12]
    assets = f'<link rel="stylesheet" href="{version("weighing/catalogue.css")}">'
    if page.name == 'weighing.html':
        assets += f'<script defer src="{version("weighing.js")}"></script>'
        assets += f'<link rel="stylesheet" href="page-sections.css"><script type="module" src="page-sections.js"></script>'
        assets += f'<link rel="stylesheet" href="{version("weighing/monograms.css")}"><script type="module" src="{version("weighing/monograms.js")}"></script>'
    else:
        assets += f'<script type="module" src="{version("weighing/tables.js")}"></script>'
    assets += f'<link rel="stylesheet" href="{version("weighing/study.css")}">'
    page.write_text(text.replace('</head>',preview+assets+'</head>'))
