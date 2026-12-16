"""Weighing design preview. Reuse the original gallery's official logo geometry."""
from xml.etree import ElementTree
from branding import SOURCE
from html import escape

def logo_masks():
    source = ElementTree.parse(SOURCE)
    layers = [path for path in source.iter('{http://www.w3.org/2000/svg}path') if path.get('fill')]
    curve, legs, peak = (path.get('d') for path in (layers[0], layers[1], layers[-1]))
    # Overlap the two W masks slightly to avoid a hairline at large display sizes.
    return f'''<svg width="0" height="0" aria-hidden="true" style="position:absolute">
 <defs stroke="none">
   <path id="sw-curve" d="{curve}"/>
   <path id="sw-legs" d="{legs}"/>
   <path id="sw-peak" d="{peak}"/>
   <clipPath id="sw-crossbar"><path d="M0 164H110Q112 211 186 228L363 248H576V448H360L215 391H0Z"/></clipPath>
   <clipPath id="sw-outer"><path d="M0 0H215V319H370V0H576V680H0Z"/></clipPath>
   <clipPath id="sw-bridge"><path d="M0 163H123Q133 200 204 221L363 248H576V448H360L215 391H0Z"/></clipPath>
   <clipPath id="sw-lower"><path d="M222 317H367L367 404H222Z"/></clipPath>
   <clipPath id="sw-center"><path d="M212 110H376V319H212Z"/></clipPath>
   <mask id="sw-official-s" maskUnits="userSpaceOnUse" x="96" y="70" width="592" height="680">
     <g transform="translate(104 78)" stroke-width="30" stroke-linejoin="round">
       <use href="#sw-curve" fill="white"/>
       <use href="#sw-legs" stroke="black" clip-path="url(#sw-outer)"/>
       <use href="#sw-curve" clip-path="url(#sw-crossbar)" fill="white"/>
       <path d="M219.5 318L210 384H385L374 318Z" fill="black"/>
       <use href="#sw-peak" clip-path="url(#sw-center)" fill="black"/>
     </g>
   </mask>
   <mask id="sw-official-w" maskUnits="userSpaceOnUse" x="96" y="70" width="592" height="680">
     <g transform="translate(104 78)">
       <use href="#sw-legs" fill="white"/>
       <use href="#sw-curve" stroke="black" stroke-width="30" clip-path="url(#sw-bridge)" fill="black"/>
       <rect x="216" width="154" height="319" fill="black"/>
       <use href="#sw-legs" clip-path="url(#sw-lower)" fill="white"/>
       <use href="#sw-peak" clip-path="url(#sw-center)" fill="white"/>
     </g>
   </mask>
 </defs></svg>'''

def artwork(p, detail=False):
    # Both solid flow brochures use the same drawing. Keep each original separately.
    key = 'sff-sfm' if p.slug in ('sff', 'sfm') else p.slug
    src = 'assets/weighing/ws400-study.png' if key == 'ws400' else f'assets/weighing/studio/{key}.webp'
    loading = 'fetchpriority="high"' if detail else 'loading="lazy"'
    return f'''<figure class="showpiece {p.slug}">
        <img src="{src}" alt="{escape(p.alt)}" {loading}>
        </figure>'''


def selector(products, label):
    tabs, panels = [], []
    for i,p in enumerate(products):
        slug = p.slug
        tabs.append(f'''<button type="button" role="tab" id="pick-{slug}" aria-selected="{str(i==0).lower()}" tabindex="{0 if i==0 else -1}" aria-controls="view-{slug}"><small>{i+1:02}</small>{p.name}</button>''')
        panels.append(f'''<article class="pick" id="view-{slug}" role="tabpanel" aria-labelledby="pick-{slug}" {'hidden' if i else ''}>
          {artwork(p)}
          <div class="pick-info"><p class="wc-code">{p.code}</p><p>{p.summary}</p>
          <div class="wc-links"><a class="wc-link" href="{slug}.html">Explore {p.code}</a>
          <a href="{p.pdf}">Brochure</a></div></div></article>''')
    return f'''<div class="chooser"><div class="pick-tabs" role="tablist" aria-label="{label}" aria-orientation="vertical">{''.join(tabs)}</div>{''.join(panels)}</div>'''

def table(title, labels, rows, note=''):
    cols=''.join(f'<th scope="col">{escape(c)}</th>' for c in labels)
    body=''.join('<tr><th scope="row">'+escape(str(first))+'</th>'+''.join(f'<td>{escape(str(v))}</td>' for v in values)+'</tr>' for first,*values in rows)
    return f'''<div class="sheet" role="region" aria-label="{title}" tabindex="0"><table aria-label="{title}">
    <thead><tr>{cols}</tr></thead><tbody>{body}</tbody></table></div>''' + (f'<p class="sheet-note">{note}</p>' if note else '')

def readings():
    return table('Controller readings',['Display','Measurement','Unit'],[
        ('Set point','Required feed rate','t/h'),('Flow rate','Measured feed rate','t/h'),
        ('Linear weight','Material per metre of belt','kg/m'),('Belt speed','Belt travel per second','m/s')])

def comparison():
    return table('Panel and fieldbus comparison', ['Capability','Panel Series','Fieldbus Series'],[
        ('Acquisition module','DAS-32 ETH P','DAS-32 ETH F'),
        ('Location','Electrical panel','Near the feeder'),
        ('Load-cell inputs','Up to 2','Up to 4'),
        ('Tachometer inputs','Up to 2','Up to 2'),
        ('AI / AO / DI / DO status','Not listed','Available'),
        ('Static and dynamic weighing','Supported','Supported'),
        ('Web server and reports','Supported','Supported'),
        ('Modbus RTU and TCP/IP','Supported','Supported'),
        ('Profibus and Profinet','Optional','Optional')])


def model_tables(p):
    if p.slug == 'liw':
        title = 'Screw dimensions and feed rates'
        data = table(title, ['Screw Ø (mm)', 'Pitch (mm)', 'Feed to discharge (m)', 'Inlet NB (mm)', 'Max. feed (t/h)'], [
            (160,65,1.6,200,3.5), (200,80,2,300,7), (250,100,2.5,350,13), (315,160,3.5,350,27)],
            'The maximum feed rates assume a bulk density of 1.5 t/m³.')
    elif p.slug == 'bw':
        title = 'Belt speed and capacity by model'
        data = table(title, ['Model','Belt speed (m/s)','Rated accuracy','Max. flow (t/h)','Max. weight (kg)'], [
            ('1M1','Up to 1.5','±0.5%','10,000',130), ('1M2','Over 1.5 to 3','±1%','15,000',260),
            ('2M1','Up to 1.5','±0.5%','10,000',210), ('2M2','Over 1.5 to 3.5','±1%','20,000',420),
            ('BWP','Over 3.5 to 5','±1%','20,000',500)],
            'All models require an incline below 20°. Accuracy depends on calibration, belt alignment and stable operating conditions. For 2M1, 2M2 and BWP, the rating applies at 50–100% of rated flow.')
    elif p.slug == 'rvf':
        title = 'Rotor sizes and capacity'
        data = table(title, ['Model','Inlet (mm)','Rotor Ø (mm)','Rotor length (mm)','Capacity (m³/h)'],
            [(f'RVF {i}',f'{v} × {v}',d,l,q) for i,(v,d,l,q) in enumerate([
            (200,200,276,7),(250,270,326,17),(300,300,396,25),(350,370,445,45),(400,410,496,65),
            (500,440,596,90),(550,480,645,120),(600,554,695,180),(650,600,776,230)],1)],
            'Maximum rotor speed is 21.4 rpm for all nine sizes.')
    elif p.slug == 'blms':
        title = 'Load cells and mounting dimensions'
        data = table(title, ['Cell rating (t)','Compression cell','Headroom (mm)','Mounting plate (mm)','Max. gross vessel load (t)'], [
            ('1–10','Low profile',120,'150 × 200',32),('20–30','Low profile',140,'190 × 240',96),
            ('10–50','Column',205,'180 × 250',160),('60','Column',205,'180 × 250',192),
            ('100–200','Column',345,'200 × 335',640),('400','Column',450,'300 × 350','1,280')])
    elif p.slug in ('sff','sfm'):
        title = 'Flow ranges and dimensions'
        data = table(title, ['Size','Flow (m³/h)','A (mm)','B (mm)','D (mm)'], [
            ('1.5','20–75',150,300,134),('2.5','50–125',250,400,234),('05','100–300',500,650,484),
            ('6.5','200–600',650,800,634),('10','400–900',1000,1150,984),('12','600–1,200',1200,1320,1184)],
            'A, B and D refer to the dimensioned drawing in the brochure.')
    elif p.slug == 'swc64':
        title = 'Controller specifications'
        data = table(title,['Component','Specification'], [
            ('Display','7-inch capacitive TFT, 800 × 480 pixels, 500 nits'),
            ('Processor','ARM Cortex-A72, 1.8 GHz'),('System','Linux RT, 4 GB RAM, up to 64 GB storage'),
            ('Serial interfaces','RS-232, RS-485 and RS-422'),('USB','2 × USB 3.0 and 2 × USB 2.0'),
            ('Supply','18–24 V DC, 0.38 A'),('Operating temperature','0–50 °C')])
        data += table('Signal connections',['Signal','Channels','Range'],[
            ('Digital input',8,'24 V DC'),('Digital output',8,'24 V DC'),
            ('Analogue input',4,'4–20 mA'),('Analogue output',4,'4–20 mA or 0–10 V DC')])
    else:
        raise ValueError(p.slug)
    return f'''<section class="wc-band model-tables" id="models"><div class="wc-wrap">
    <p class="wc-kicker">{p.code}</p><h2>{title}</h2>{data}
    <a class="wc-link" href="{p.pdf}">View {p.code} brochure</a></div></section>'''
