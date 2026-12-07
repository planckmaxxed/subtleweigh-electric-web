"""Manufacturing and busbar imagery from company profile pages 13–18."""
from html import escape
import json

ASSETS = {
 'assembly-hall': ('prem-electrical-shop-floor-1.jpg', 13, 'Assembly hall. Multiple panel lineups under construction simultaneously.'),
 'assembly-full-floor': ('prem-electrical-shop-floor-0.jpg', 13, 'Full-floor view of the electrical assembly bays.'),
 'assembly-lineups': ('prem-electrical-shop-floor-5.jpg', 13, 'Completed lineups staged for testing before dispatch.'),
 'assembly-access': ('prem-electrical-shop-floor-3.jpg', 13, 'Working aisles. Access maintained on both faces throughout build.'),
 'cnc-floor': ('prem-cnc-3.jpg', 15, 'CNC machine floor for sheet-metal cutting, punching and forming.'),
 'cnc-turret-punch': ('prem-cnc-2.jpg', 14, 'Amada AE2510-NT CNC turret punch press.'),
 'cnc-punch': ('prem-cnc-0.jpg', 14, 'Amada ARIES 255 CNC punching machine.'),
 'cnc-press-brake': ('prem-cnc-1.jpg', 14, 'Amada HRB-1003 CNC press brake for bending.'),
 'enclosure-fabrication': ('prem-fab-0.jpg', 15, 'Enclosure structures assembled and welded before electrical fit-out.'),
 'material-store': ('prem-cnc-5.jpg', 15, 'Material and output store for sheet stock and fabricated parts.'),
 'busbar-preparation': ('prem-bus-bar-0.jpg', 14, 'Busbar preparation. Copper flats cut, punched and bent on dedicated machines.'),
 'busbar-bay': ('prem-bus-bar-1.jpg', 14, 'Busbar bay. Prepared bars staged for assembly against the panel drawing.'),
 'busbar-terminations': ('bus-ai-0.jpg', 18, 'Bolted terminations with colour-coded busbars.'),
 'busbar-risers': ('bus-ai-1.jpg', 18, 'Vertical busbar risers and formed connections through the lineup.'),
 'busbar-phase-drops': ('bus-ai-3.jpg', 18, 'Sleeved phase drops at the connection block.'),
 'surface-pretreatment': ('prem-paint-shop-9-tank.jpg', 16, 'Nine-tank pretreatment line with sequential dip tanks and overhead handling.'),
 'powder-booth': ('prem-spary-paint-booth.jpg', 16, 'Powder spray booth with extraction and recovery.'),
 'coating-line': ('prem-paint-shop.jpg', 16, 'Coating line with an overhead conveyor for panel parts.'),
 'coating-lab': ('prem-paint-test.jpg', 16, 'Paint-test laboratory for coating checks.'),
}

SHOWCASE = [
 {'id':'assembly','label':'Electrical assembly','asset':'assembly-access','assets':['assembly-access','assembly-lineups','busbar-bay'],'area':'~12,000','areaLabel':'sq ft · electrical assembly','title':'Complete lineups. Parallel assembly.','copy':'A dedicated electrical shop floor brings complete panel lineups together, with several projects progressing side by side. Working access is maintained throughout the build.'},
 {'id':'fabrication','label':'CNC & fabrication','asset':'cnc-floor','assets':['cnc-floor','cnc-turret-punch','cnc-punch','cnc-press-brake','enclosure-fabrication','material-store'],'area':'~10,000','areaLabel':'sq ft · CNC & fabrication','title':'From sheet metal to enclosure.','copy':'Cutting, punching and bending are supported by a dedicated machine floor, enclosure fabrication and material storage. Amada CNC equipment prepares parts for the next stage of manufacture.'},
 {'id':'surface','label':'Surface treatment','asset':'surface-pretreatment','assets':['surface-pretreatment','powder-booth','coating-line','coating-lab'],'area':'~6,000','areaLabel':'sq ft · paint shop','title':'Prepare the steel. Build the finish.','copy':'Nine-tank pretreatment prepares the metal before powder application. The powder spray booth, coating line and paint-test laboratory support a consistent, checked finish.'},
]

def photo(asset, caption=None, cls='', eager=False):
 source, page, original_caption = ASSETS[asset]
 width,height = (1086,1448) if asset=='busbar-bay' else (1448,1086)
 return f'<figure class="manufacturing-photo {cls}"><img src="assets/site/{asset}.webp" alt="{escape(original_caption,quote=True)}" width="{width}" height="{height}" '+('fetchpriority="high"' if eager else 'loading="lazy"')+f'><figcaption>{escape(caption or original_caption)}</figcaption></figure>'

def slide_data(asset):
 return {'src':'assets/site/'+asset+'.webp','alt':ASSETS[asset][2],'caption':ASSETS[asset][2]}

def gallery(assets, label, id, cls=''):
 slides=[slide_data(asset) for asset in assets]
 first=slides[0]
 dots=''.join(f'<button class="photo-dot" type="button" data-photo-index="{i}" aria-label="Show photo {i+1}: {escape(slide["caption"],quote=True)}"'+(' aria-current="true"' if i==0 else '')+'><span></span></button>' for i,slide in enumerate(slides))
 return f'''<figure class="manufacturing-photo photo-gallery {cls}" data-photo-gallery="{id}" role="group" aria-roledescription="carousel" aria-label="{escape(label,quote=True)}">
<div class="photo-gallery-frame"><img id="{id}-image" class="photo-gallery-image is-visible" src="{first["src"]}" alt="{escape(first["alt"],quote=True)}" width="1448" height="1086" loading="lazy"><img class="photo-gallery-image" src="{first["src"]}" alt="" aria-hidden="true" width="1448" height="1086" loading="lazy"></div>
<script type="application/json" class="photo-gallery-data">{json.dumps(slides,ensure_ascii=False)}</script>
<figcaption class="photo-gallery-overlay"><div class="photo-gallery-caption" id="{id}-caption" aria-live="off" aria-atomic="true"><span>{escape(first["caption"])}</span></div><div class="photo-gallery-controls"{" hidden" if len(slides)<2 else ""}><div class="photo-dots" role="group" aria-label="Choose a photograph">{dots}</div><div class="photo-gallery-actions"><span class="photo-count" aria-live="off">1 / {len(slides)}</span><button class="photo-playback" type="button" aria-label="Pause photo rotation"><span class="playback-symbol" aria-hidden="true">Ⅱ</span><span class="playback-label">Pause</span></button></div></div><p class="photo-gallery-error" role="status" hidden></p></figcaption>
</figure>'''


def showcase_description(item, current=False):
 def field(name):
  return f' id="manufacturing-{name}"' if current else ''
 attributes='' if current else ' aria-hidden="true"'
 cls='manufacturing-description-content'+('' if current else ' manufacturing-description-sizer')
 return f'<div class="{cls}"{attributes}><p class="manufacturing-area"><span{field("area")}>{escape(item["area"])}</span><span{field("area-label")}>{escape(item["areaLabel"])}</span></p><h3{field("capability")}>{escape(item["title"])}</h3><p{field("copy")}>{escape(item["copy"])}</p></div>'

def showcase():
 data=[]
 for item in SHOWCASE:
  item=dict(item)
  item['slides']=[slide_data(asset) for asset in item['assets']]
  data.append(item)
 first=data[0]
 tabs=''.join(f'<button type="button" role="tab" id="manufacturing-tab-{d["id"]}" aria-controls="manufacturing-panel" aria-selected="{str(i==0).lower()}" tabindex="{0 if i==0 else -1}" data-manufacturing-tab="{d["id"]}">{escape(d["label"])}</button>' for i,d in enumerate(data))
 description='<div class="manufacturing-description" aria-live="polite" aria-atomic="true">'+showcase_description(first,True)+''.join(showcase_description(item) for item in data)+'</div>'
 return f'''<section class="content-section manufacturing-showcase" id="engineering" aria-labelledby="manufacturing-title"><div class="wrap"><div class="section-head"><div><p class="eyebrow">OUR KOLKATA WORKS</p><h2 id="manufacturing-title">Inside our manufacturing facility.</h2></div><p class="section-copy">Precision fabrication, dedicated surface treatment and complete panel assembly at our Kolkata works.</p></div><div data-manufacturing-showcase><div class="manufacturing-tabs" role="tablist" aria-label="Explore our manufacturing areas">{tabs}</div><div id="manufacturing-panel" class="manufacturing-panel" role="tabpanel" aria-labelledby="manufacturing-tab-assembly" tabindex="0">{gallery(first['assets'],'Electrical assembly photographs','manufacturing','manufacturing-main-photo')}{description}</div><script type="application/json" class="manufacturing-data">{json.dumps(data,ensure_ascii=False)}</script></div><div class="manufacturing-followup"><a class="text-link" href="engineering.html#build">Explore engineering &amp; delivery</a><span>Approximate areas · Kolkata facility</span></div></div></section>'''

def areas():
 return '''<figure class="facility-areas" aria-labelledby="facility-areas-title"><figcaption id="facility-areas-title">Three dedicated manufacturing areas</figcaption><div class="facility-area-grid"><div><span>Electrical assembly</span><strong>~12,000 <small>sq ft</small></strong><p>Complete lineups, device installation and wiring</p></div><div><span>CNC &amp; fabrication</span><strong>~10,000 <small>sq ft</small></strong><p>Sheet processing and enclosure fabrication</p></div><div><span>Surface treatment</span><strong>~6,000 <small>sq ft</small></strong><p>Pretreatment, powder coating and coating checks</p></div></div><p class="facility-area-note">Approximate dedicated floor areas. This graphic shows capabilities, not the physical layout of the works.</p></figure>'''

def process():
 stages=[('design','Approved drawings'),('cnc','CNC & fabrication'),('surface-treatment','Surface treatment'),('electrical-assembly','Electrical assembly'),('testing','Routine checks'),('testing','Dispatch preparation')]
 return '<figure class="manufacturing-flow" id="process"><figcaption>From the approved drawing to dispatch</figcaption><ol>'+''.join(f'<li><a href="#{id}">{escape(label)}</a></li>' for id,label in stages)+'</ol><p>Busbar preparation supports electrical assembly. '+ '<a href="#busbar">Explore the busbar shop</a></p></figure>'



def busbar_principles():
 return '<div class="busbar-principles"><article><span>CONTINUOUS DUTY</span><h3>Carry the load.</h3><p>Cross-section and arrangement are selected for the operating current and permitted temperature rise.</p></article><article><span>FAULT DUTY</span><h3>Restrain the forces.</h3><p>Support spacing and bracing are coordinated with the declared short-circuit duty.</p></article><article><span>CONNECTION INTEGRITY</span><h3>Control the joint.</h3><p>Prepared mating faces, alignment and controlled tightening keep the connection part of the design.</p></article></div>'

def busbar_feature():
 return '<section class="content-section busbar-feature" id="busbars" aria-labelledby="busbar-feature-title"><div class="wrap"><div class="busbar-feature-grid"><div class="busbar-feature-copy"><p class="eyebrow">BUSBAR ENGINEERING</p><h2 id="busbar-feature-title">The spine of<br><span>the panel.</span></h2><h3>Precision in every bend.<br>Integrity at every joint.</h3><p>A busbar does more than carry current. Its cross-section, formed geometry, supports and bolted joints shape how the power path handles continuous load and fault forces.</p><p>We cut, punch, bend and sleeve busbars in our own shop—keeping preparation, fit and joint control within the same engineering process.</p><a class="text-link" href="panels.html#busbars">Explore panel engineering</a></div>'+gallery(['busbar-terminations','busbar-risers','busbar-phase-drops'],'Busbar system photographs','busbar','busbar-feature-photo')+'</div>'+busbar_principles()+'</div></section>'


def panels_busbar_feature():
 return busbar_feature().replace('href="panels.html#busbars">Explore panel engineering', 'href="engineering.html#build">Explore engineering &amp; delivery')

def engineering_content(intro, section, head, facts, card, textlink, enquiry, button):
 content=intro('ENGINEERING &amp; MANUFACTURING','From drawing<br><em>to delivery.</em>','Precision fabrication, dedicated surface treatment and complete panel assembly at our Kolkata works. Supported by electrical design, in-house electronics development and commissioning.',crumb='Engineering')
 content+=section('manufacturing',head('INSIDE THE FACILITY','Room to build complete systems.','Our electrical assembly hall supports multiple panel lineups in parallel, with working access around the assemblies throughout the build.')+photo('assembly-hall',eager=True,cls='facility-overview-photo')+areas()+process())
 machinery=facts([('Laser cutting','Amada LC-1212 A3NT'),('CNC punching','Amada AE2510-NT &amp; ARIES 255'),('CNC bending','Amada HRB-1003 &amp; RG 80')])
 content+=section('cnc',head('CNC &amp; ENCLOSURE FABRICATION','From raw sheet<br>to a finished enclosure.','Cutting, punching and forming prepare the sheet-metal parts. Enclosure structures are then fabricated before electrical fit-out begins.')+'<div class="manufacturing-feature">'+photo('cnc-floor')+'<div class="manufacturing-copy"><h3>A dedicated machine floor.</h3><p>Amada laser-cutting, CNC punching and press-brake equipment supports sheet-metal processing. Machine selection follows the part geometry and manufacturing requirement.</p>'+machinery+'</div></div><details class="machinery-details"><summary>See the CNC machines</summary><div class="manufacturing-gallery three">'+photo('cnc-turret-punch')+photo('cnc-punch')+photo('cnc-press-brake')+'</div></details><div class="manufacturing-gallery two">'+photo('enclosure-fabrication')+photo('material-store')+'</div>',True)
 content+=section('busbar',head('BUSBAR ENGINEERING','The spine of the panel.','Precision in every bend. Integrity at every joint. We cut, punch, bend and sleeve copper busbars in our own shop, with preparation and staging guided by the assembly drawings.')+busbar_principles()+'<div class="manufacturing-gallery busbar-gallery">'+photo('busbar-preparation')+photo('busbar-bay')+'</div><div class="manufacturing-detail-row"><p>Bar preparation, mating faces, alignment and joint torque are considered together with the busbar arrangement.</p>'+textlink('panels.html#pcc-operation','PCC construction &amp; operation')+'</div>')
 content+=section('surface-treatment',head('SURFACE TREATMENT &amp; FINISHING','Preparation before protection.','A dedicated paint shop brings surface preparation and powder coating into the manufacturing process. Each activity has its own equipment and checks.')+'<ol class="surface-sequence"><li><strong>Prepare the surface</strong><span>Cleaning, degreasing, derusting, phosphating and passivation</span></li><li><strong>Apply the powder</strong><span>Powder application supported by the spray booth and coating line</span></li><li><strong>Check the coating</strong><span>Coating thickness, adhesion and finish</span></li></ol><div class="manufacturing-gallery four">'+photo('surface-pretreatment')+photo('powder-booth')+photo('coating-line')+photo('coating-lab')+'</div>',True)
 content+=section('electrical-assembly',head('ELECTRICAL ASSEMBLY','Built as a complete lineup.','Device mounting, busbar installation and control wiring bring the enclosure into an operating assembly. Drawings guide the work, with access maintained as the lineup takes shape.')+'<div class="manufacturing-gallery two">'+photo('assembly-lineups')+photo('assembly-access')+'</div><div class="manufacturing-detail-row"><p>Complete assemblies are staged for routine inspection and testing before dispatch. Clear wiring identification and access support checking, installation and maintenance.</p>'+textlink('automation.html#configurations','Control-system panel integration')+'</div>')
 content+=section('testing',head('TESTING &amp; INSPECTION','Check the complete assembly.','Routine checks follow the approved drawings, applicable requirements and the agreed inspection and test plan.')+'<div class="two-col">'+facts([('Power &amp; control wiring','Continuity and polarity checks against the schematic'),('Insulation &amp; dielectric','Insulation resistance and high-voltage testing'),('Control &amp; protection','Functional checks of relays, switches, indication and interlocks'),('Mechanical inspection','Alignment, fastener torque, dimensions and visual checks'),('Dispatch readiness','Inspection records and customer review as agreed')])+'<div class="manufacturing-copy"><h3>A clear inspection basis.</h3><p>In-house facilities include insulation-resistance and AC high-voltage testing, primary injection equipment, and electrical and mechanical measuring instruments.</p><p>The project test plan defines the routine checks and records. Design-verification evidence is reviewed for the selected assembly and duty.</p>'+textlink('resources.html#evidence','Testing evidence &amp; certification')+'<p class="testing-record-note">Available records include design-specific LV/MV test reports and project inspection documentation.</p></div></div>',True)
 content+=section('design',head('ELECTRICAL &amp; CONTROL ENGINEERING','Resolve the interfaces<br>before manufacture.')+'<div class="two-col"><div class="manufacturing-copy"><p>Process requirements, electrical duty and the operating philosophy become the basis for the layout, circuits and equipment interfaces.</p><p>Approved drawings and the agreed scope guide fabrication, panel assembly, wiring and inspection.</p></div>'+facts([('Electrical design','Single-line diagrams, load and motor schedules, control schematics'),('Mechanical design','Enclosure layout, access, cable entry and busbar arrangements'),('Control engineering','I/O, sequences, local/remote operation and PLC/DCS interfaces'),('Manufacturing basis','Approved drawings, bill of materials and inspection requirements')])+'</div>')
 content+=section('development',head('IN-HOUSE RESEARCH &amp; DEVELOPMENT','Connect measurement<br>with control.')+'<div class="product-feature"><div><p>Our in-house team develops weighing controllers and digital signal-acquisition electronics, alongside voltage, current and energy monitoring devices.</p><p>Hardware, firmware and software development connects field measurement with process communication and the wider control system.</p>'+textlink('weighing.html#swc64','Explore SWC-64 &amp; signal acquisition')+'</div><figure class="product-plate"><img src="assets/site/swc-64.webp" alt="SWC-64 weighing controller" width="1000" height="670" loading="lazy"></figure></div>',True)
 content+=section('support',head('COMMISSIONING &amp; SUPPORT','Complete the integration<br>at the plant.')+'<div class="three-col">'+card('PLC/DCS &amp; SCADA','Application programming, operator-system development and equipment interfaces.','automation.html#scope','Automation scope')+card('Site commissioning','System integration, functional checks and commissioning assistance within the agreed project scope.','contact.html?area=Automation','Discuss site requirements')+card('After delivery','Maintenance and troubleshooting support starts with the supplied equipment details and the issue observed.','contact.html?area=Complete%20project&product=Service%20or%20support','Request support')+'</div>')
 content+=enquiry('Complete project','Bring the engineering together.','Share the technical basis, schedule, site requirements and scope boundaries.')
 return content
