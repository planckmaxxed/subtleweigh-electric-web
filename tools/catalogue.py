"""Shared search destinations and verified file metadata for the static site."""
import json
import re
from html import unescape
from pathlib import Path
from applications import GUIDES

BROCHURES = dict(ws400=9,liw=9,sff=5,rvf=5,bw=10,sfm=5,blms=5,swc64=5)
TOPICS = {
 'ws400': {2:'Applications',3:'Variants and operation',4:'Component drawing',5:'Technical data',6:'General arrangement drawings',7:'Dimensions',8:'Model codes',9:'Hopper types'},
 'bw': {2:'Applications',3:'Variants and operation',4:'Component drawing',5:'Technical data',6:'General arrangement drawings',7:'1M1 and 1M2',8:'2M1 and 2M2',9:'BWP',10:'Model codes'},
 'liw': {2:'Applications',3:'Construction',4:'Variants and operation',5:'Technical data',6:'LIW160C16 and LIW200C20',7:'LIW250C25 and LIW315C35',8:'Model codes',9:'General arrangement drawings'},
 'swc64': {2:'Overview and key features',3:'Product data',4:'Digital and analog I/O',5:'Contact'},
 'sff': {2:'Applications',3:'Construction',4:'Variants and dimensions',5:'Technical data'},
 'sfm': {2:'Applications',3:'Construction',4:'Variants and dimensions',5:'Technical data'},
 'blms': {2:'Applications',3:'Construction and variants',4:'Mounting drawings',5:'Model types'},
 'rvf': {2:'Applications',3:'Construction',4:'Variants',5:'Dimensional drawings'},
 'slides': {2:'Where WS-400 fits',3:'How the weighfeeder works',4:'Engineering highlights',5:'Variants and model selection',6:'Technical envelope',7:'Why WS-400',8:'Process flow indication'},
 'lt': {4:'PCC power control centre',5:'MCC motor control centre',6:'VFD variable frequency drive',7:'APFC automatic power factor correction',8:'DGSP generator synchronisation and load sharing',9:'LDB lighting distribution boards',10:'Bus duct and flexible busbars'},
 'profile':dict(enumerate(['Company overview','Clients','Capabilities','ABB ArTu K','PCC and MCC','APFC','Drive panels and integrated weighing','PLC and DCS','Turnkey delivery','Manufacturing','Electrical assembly','Amada machinery','Fabrication','Surface treatment','Quality and testing','Busbars','Automation','Sponge iron and DRI','Casting, rolling and wire rod','Power generation and water','Contact'],3))
}
EXTRA = [
 ('Products','panels.html','Electrical panels','LT and LV switchboards, distribution, motor control and drives'),
 ('Technical','artuk.html#verification','ABB ArTu K design verification','IEC 61439 assembly verification and testing'),
 ('Technical','artuk.html#separation','ArTu K forms of separation','Internal segregation and partitions'),
 ('Technical','artuk.html#layouts','ArTu K switchboard layouts','Lineups and cubicle arrangements'),
 ('Technical','artuk.html#footprint','ArTu K footprint','Access and corner arrangements'),
 ('Technical','artuk.html#busbars','ArTu K busbars','Copper and aluminium conductors'),
 ('Technical','artuk.html#enclosure','ArTu K enclosure','Doors and surface finishes'),
 ('Technical','weighing.html#acquisition-compare','DAS-32 signal interfaces','Panel or fieldbus installation and comparison'),
 ('Technical','ws400.html#selection','WS-400 selection','Material properties, feed rate and hopper selection'),
 ('Technical','ws400.html#inside','Inside the WS-400','Components, load cell, weighing idler and tachometer'),
 ('Technical','ws400.html#configurations','WS-400 model codes','Belt width, frame and hopper type'),
 ('Applications','ws400.html#applications','WS-400 applications','Continuous bulk material weighing and dosing'),
 ('Projects','weighing.html#references','Weighing references','Steel plants and installed weighfeeders'),
 ('Company','company.html#identity','Our identity','Subtleweigh logo, brand and the power of integration'),
 ('Technical','index.html#engineering','Tour the factory','CNC machines, fabrication, paint and assembly'),
 ('Contact','contact.html','Contact and enquiries','Quotation, RFQ, pricing, phone, email, location and project briefs'),
 ('Company','index.html','Subtleweigh Electric','Home'),
 ('Company','engineering.html','Engineering and delivery','Design, manufacturing and commissioning'),
 ('Technical','engineering.html#build','Manufacturing facilities','Amada CNC fabrication, punching, bending, laser cutting, paint, nine tank pretreatment and assembly'),
 ('Technical','engineering.html#commissioning','Site commissioning and support','Handover, after sales service and integration'),
 ('Technical','resources.html#evidence','Design verification and test reports','CPRI, NSIC, ERTL, IP55, IP65 junction box, tender evidence'),
 ('Technical','artuk.html#specifications','ABB ArTu K system ratings','Enclosure protection and electrical specifications'),
 ('Technical','company.html#capability','In-house engineering','HMI development, power monitoring and electronics'),
 ('Technical','automation.html#architecture','Control architecture','Integration and communication networks'),
 ('Products','solutions.html','Integrated solutions','Power, weighing and automation'),
 ('Applications','industries.html#water','Water and environment','Pump control and water treatment'),
 ('Documents','resources.html#power','Panel documentation','LT panel catalogue and ABB authorisation'),
 ('Documents','resources.html#weighing','Weighing documentation','Technical brochures, drawings and model codes'),
 ('Documents','resources.html#company','Company and quality documents','Company profile and ISO certification'),
 ('Contact','contact.html?product=Technical%20documentation','Request technical documentation','Product manuals, datasheets, drawings and tender documents'),
]
ALIASES = {'pcc':'power control centre LT panel','mcc':'motor control centre starters feeders protection','vfd':'variable frequency drive inverter motor speed dosing','apfc':'automatic power factor correction capacitor banks reactive thyristor switching'}
def plain(html):
    return ' '.join(unescape(re.sub('<[^>]*>', ' ',html)).split())

def build(root):
    pages={p.stem:p.read_text() for p in root.glob('*.html')}
    pattern=r'<script type="application/json" id="sw-search-index">(.*?)</script>'
    base=json.loads(re.search(pattern,pages['index'])[1])
    entries={}
    def add(group,href,title,desc='',terms=''):
        entries[href]=dict(group=group,href=href,title=title,desc=desc,terms=terms)
    for item in base:
        link=item['href']
        page=link.split('.')[0]
        group={'industries':'Applications','index':'Projects','company':'Company','careers':'Company','resources':'Documents','fun':'Company','engineering':'Technical','giridhan':'Projects'}.get(page,'Products')
        if link=='industries.html#references':group='Projects'
        if link=='power.html#specifications':continue
        add(group,link,item['title'],item['description'] or item['context'])
    for row in EXTRA:add(*row)
    for key in BROCHURES:
        anchor='specifications' if key=='ws400' else 'models'
        part=pages[key].split('id="'+anchor+'"',1)[1].split('</section>',1)[0]
        product=entries[key+'.html']['title']
        code=product.split()[0]
        add('Technical',key+'.html#'+anchor,code+' specifications',product+' · Technical data',plain(part)[:1500])
    for key,(title,desc,rows) in GUIDES.items():
        add('Applications','industries.html#'+key,title,desc,' '.join(' '.join(row) for row in rows))
    for key,words in ALIASES.items():
        url='panels.html#'+key
        entries[url]['terms']=words
        add('Technical',url+'-details',key.upper()+' specifications','Ratings and available configurations',words)
        add('Technical',url+'-operation',key.upper()+' operation','Design and operating principles',words)
    def extend(url,words):entries[url]['terms']+=' '+words
    extend('industries.html#water','pumping station wastewater dry run pumps pump control')
    extend('industries.html#rolling','steel mill casting')
    extend('industries.html#dri','direct reduced iron')
    extend('engineering.html#testing','continuity polarity insulation dielectric interlock functional tests FAT factory acceptance test')
    extend('careers.html','hiring work jobs openings apply vacancies recruitment')
    extend('index.html#projects','customers 5000 projects delivered '+' '.join(re.findall(r'class="client-artwork">.*?</div><span>(.*?)</span>',pages['index'])[:12]))
    extend('industries.html#references',plain(pages['industries'].split('id="references"')[-1].split('</section>')[0]))
    for card in re.findall(r'<section class="content-section ind-card-screen".*?</section>',pages['industries'],re.S):
        extend('industries.html#'+re.search('data-industry="([^"]+)',card)[1],plain(card))
    extend('company.html#overview','history team people management leadership Kolkata')
    extend('automation.html#hardware','programmable logic controller inputs outputs wiring schematic')
    extend('automation.html#overview','distributed control system redundancy')
    extend('automation.html#scada','alarms reports trends supervisory control data acquisition HMI')
    extend('panels.html#busbars','bus duct copper aluminium bus bar joints torque insulation')
    extend('contact.html','address Kolkata info@subtleweighelectric.com support sales quote')
    docs=[]
    def document(key,title,area,file,related,count,terms='',dates=None,preview=None):
        url='assets/'+file
        fmt='Image' if file.endswith('.webp') else file.split('.')[-1].upper()
        docs.append(dict(id=key,title=title,area=area,url=url,related=related,format=fmt,size=(root/url).stat().st_size,pages=count,terms=terms,dates=dates,preview=preview or url,topics=TOPICS.get(key,{})))
    document('profile','Company profile','Company','downloads/company-profile.pdf','company.html',23,'corporate brochure capabilities applications manufacturing automation')
    document('lt','LT electrical panel catalogue','Power','downloads/lt-panel-catalogue.pdf','panels.html',11,'low voltage switchboard LV catalogue PCC MCC VFD APFC DGSP LDB bus duct')
    document('abb','ABB ArTu K authorisation','Certificates','artuk-certificate-2026.pdf','artuk.html',1,'power certificate authorised system integrator',['2026-02-01','2026-12-31'])
    document('iso','ISO 9001:2015 certificate','Certificates','downloads/iso-9001-2026-2029.pdf','company.html#quality',1,'quality DNV management certification',['2026-04-27','2029-04-26'])
    for key,n in BROCHURES.items():
        url=key+'.html'
        document(key,entries[url]['title'],'Weighing','downloads/weighing/'+key+'.pdf',url,n,'brochure '+entries[url]['desc'])
    document('slides','WS-400 product presentation','Weighing','downloads/ws400-product-information.pptx','ws400.html',8,'slides powerpoint weighfeeder',preview='assets/downloads/ws400-preview.pdf')
    for key,title in [('components','component drawing'),('models','model codes')]:
        document(key,'WS-400 '+title,'Weighing','site/ws400-'+key+'.webp','ws400.html',0,'diagram codification belt feeder')
    terms=json.loads(Path(__file__).with_name('library-terms.json').read_text())
    for doc in docs:
        doc['text']=terms.get(doc['id'],[])
        assert len(doc['text'])==doc['pages'],doc['id']
    data=dict(entries=list(entries.values()),docs=docs)
    (root/'library-data.js').write_text('window.siteLibrary='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
    for key,s in pages.items():
        (root/(key+'.html')).write_text(re.sub(pattern,'',s))
