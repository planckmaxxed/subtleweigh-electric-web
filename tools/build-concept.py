from pathlib import Path
from html import escape
import re
from manufacturing import showcase, panels_busbar_feature
from site_story import site_story
from delivery import content as delivery_content
from branding import prepare_brand_assets
R=Path(__file__).resolve().parents[1]/'dist'
prepare_brand_assets(R/'assets')
from navigation import header
from giridhan import automation_feature, case_content
def footer():
 return '''<footer class="global-footer"><div class="wrap"><div class="footer-grid"><div><a href="index.html" class="global-brand" aria-label="Subtleweigh Electric home"><img src="assets/logo-mark.svg?v=20261206" alt="" width="35" height="40"><span>subtleweigh<small>ELECTRIC</small></span></a><p class="footer-motto">The power of integration.</p><address>Beraberi, Shikherbagan, Sir Ramesh Mitra Road<br>P.S. Airport, P.O. Gopalpur<br>Kolkata 700136, West Bengal, India</address></div><div><h3>Solutions</h3><a href="power.html">Power</a><a href="weighing.html">Weighing</a><a href="automation.html">Automation</a><a href="panels.html">Panel catalogue</a><a href="artuk.html">ABB ArTu K</a></div><div><h3>Explore</h3><a href="industries.html">Industries &amp; Projects</a><a href="engineering.html">Engineering &amp; Delivery</a><a href="resources.html">Resources</a><a href="company.html">Company</a><a href="careers.html">Careers</a></div><div><h3>Contact</h3><a href="contact.html">Discuss a project</a><a href="mailto:info@subtleweighelectric.com">info@subtleweighelectric.com</a><a href="tel:+919831928126">+91 98319 28126</a></div></div><div class="footer-base"><span>© 2026 Subtleweigh Electric (India) Pvt. Ltd.</span><span>Power · Weighing · Process automation</span></div></div></footer>'''
def route(label,items,parent=None):
 return '<nav class="route-nav" aria-label="Page sections"><div class="wrap">'+f'<a class="route-parent" href="{parent or "#main"}">{label}</a>'+''.join(f'<a href="{url}">{name}</a>' for url,name in items)+'</div></nav>'
def page(file,title,description,content,subnav='',active='',*,show_footer=True):
 (R/file).write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} | Subtleweigh Electric</title><meta name="description" content="{escape(description,quote=True)}"><meta name="theme-color" content="#080813"><link rel="icon" href="assets/logo.svg" type="image/svg+xml"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;450;500;550;600;650&display=swap" rel="stylesheet"><link rel="stylesheet" href="home.css"><link rel="stylesheet" href="site.css"><script src="site.js" defer></script></head><body class="site-page"><a class="skip" href="#main">Skip to content</a>{header(active)}{subnav}<main id="main">{content}</main>{footer() if show_footer else ''}</body></html>''')
def intro(kicker,title,copy,crumb='Solutions',visual='',actions=''):
 text=f'<p class="eyebrow">{kicker}</p><h1>{title}</h1><p class="lead">{copy}</p>'+(f'<div class="actions">{actions}</div>' if actions else '')
 return '<section class="page-intro"><div class="wrap"><div class="breadcrumbs"><a href="index.html">Home</a><span>/</span>'+ (f'<a href="solutions.html">{crumb}</a>' if crumb=='Solutions' else f'<span>{crumb}</span>')+'</div>'+ ('<div class="intro-grid"><div>'+text+'</div>'+visual+'</div>' if visual else text)+'</div></section>'
def visual(file,alt,caption='',cls=''):
 return f'<figure class="intro-visual {cls}"><img src="{file}" alt="{alt}" width="1200" height="800" fetchpriority="high">'+(f'<figcaption>{caption}</figcaption>' if caption else '')+'</figure>'
def button(url,label,primary=True):return f'<a class="button {"primary" if primary else "outline"}" href="{url}">{label}</a>'
def textlink(url,label):return f'<a class="text-link" href="{url}">{label}</a>'
def head(kicker,title,copy=''):
 return '<div class="section-head"><div>'+f'<p class="eyebrow">{kicker}</p><h2>{title}</h2></div>'+(f'<p class="section-copy">{copy}</p>' if copy else '')+'</div>'
def section(id,content,surface=False):return f'<section class="content-section{" surface" if surface else ""}" id="{id}"><div class="wrap">{content}</div></section>'
def enquiry(area,title,copy,product=''):
 return '<section class="band-enquiry" id="enquiry"><div class="wrap"><div><p class="eyebrow">LET’S DEFINE THE REQUIREMENT</p><h2>'+title+'</h2><p>'+copy+'</p></div>'+button(f'contact.html?area={area.replace(" ","%20")}&product={product}',f'Discuss {"your project" if area=="Complete project" else area.lower()}')+'</div></section>'
def facts(rows):return '<dl class="facts-table">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in rows)+'</dl>'
def card(title,copy,url='',link='',tag='',img=''):
 return '<article class="editorial-card">'+(f'<img class="card-photo" src="assets/site/{img}.webp" alt="{title}" width="800" height="500" loading="lazy">' if img else '')+(f'<p class="tag">{tag}</p>' if tag else '')+f'<h3>{title}</h3><p>{copy}</p>'+(textlink(url,link) if url else '')+'</article>'
def icon(kind):
 paths={'power':'<path d="m18 2-13 17h10l-2 12 14-18H17z"/>','weigh':'<path d="M5 6h22v6L20 22v7h-8v-7L5 12zM5 12h22"/>','control':'<rect x="3" y="4" width="26" height="20" rx="1"/><path d="M10 29h12M16 24v5M8 11h5v7H8zM19 10h5M19 15h5M19 20h5"/>','drive':'<rect x="7" y="2" width="18" height="28"/><path d="M11 7h10v6H11zM11 18h10M11 22h10M11 26h10"/>'}
 return '<svg class="node-icon" viewBox="0 0 32 32" aria-hidden="true">'+paths[kind]+'</svg>'
def node(label,title,copy,kind='',accent=False):
 return '<div class="diagram-node'+(' accent' if accent else '')+'">'+(icon(kind) if kind else '')+f'<span class="node-label">{label}</span><h3>{title}</h3><p>{copy}</p></div>'
def home_plant():
 return '<figure class="engineering-diagram home-integration"><div class="diagram-topline"><span>ONE CONNECTED PLANT</span><span>Material-feeding application</span></div><div class="home-integration-nodes">'+node('POWER','Supply the movement','PCC/MCC delivers protected power to the drive and feeder motor.','power')+node('WEIGHING','Measure the flow','Load and speed signals reach SWC-64, which compares actual flow with the setpoint.','weigh',True)+node('AUTOMATION','Coordinate the process','PLC/DCS supplies demand and permissives; HMI/SCADA shows status.','control')+'</div><div class="diagram-feedback">SWC-64 commands the drive; belt speed changes material flow; load and speed measurements return to the controller.</div><figcaption class="diagram-caption"><a class="text-link" href="weighing.html#control-loop">Explore the complete control loop</a></figcaption></figure>'
def loop():
 return '<figure class="engineering-diagram"><div class="diagram-topline"><span>CLOSED-LOOP GRAVIMETRIC FEEDING</span><span>Mass flow = belt load × belt speed</span></div><div class="diagram-row">'+node('MEASUREMENT','Load + speed','kg/m from the load cell; m/s from the tachometer.','weigh')+node('COMPARE','Weighing controller','Calculate actual flow, compare with the feed-rate setpoint.','control',True)+node('COMMAND','Variable speed drive','The controller requests a change in motor speed.','drive')+node('PROCESS','Belt &amp; material flow','Belt movement changes the discharge rate.','weigh')+'</div><div class="diagram-feedback">Actual belt load and speed are measured continuously and return to the controller. PLC/DCS provides the setpoint, permissives and plant supervision.</div><figcaption class="diagram-caption">A belt scale measures flow on an existing conveyor. A weighfeeder also regulates it by controlling belt speed. Mechanical condition and material flow remain part of measurement performance.</figcaption></figure>'
def architecture():
 return '<figure class="engineering-diagram"><div class="diagram-topline"><span>AUTOMATION ARCHITECTURE</span><span>Interfaces defined before integration</span></div><div class="architecture"><div class="architecture-level">'+node('OPERATOR SYSTEM','HMI / SCADA','Process view, alarms, trends and operating commands.','control')+node('LOCAL OPERATION','Control desks &amp; LCS','Operator controls and local indication at the equipment.','control')+'</div><div class="architecture-level"><div class="diagram-node accent architecture-central">'+icon('control')+'<span class="node-label">CONTROL LAYER</span><h3>PLC / DCS</h3><p>Logic, sequences, permissives and plant coordination.</p></div></div><div class="architecture-level">'+node('FIELD INTERFACE','Remote I/O','Signal marshalling and distributed connection to instruments.','control')+node('MEASUREMENT LOOP','SWC-64','Load and speed acquisition; closed-loop material feed control.','weigh')+node('MOTOR INTERFACE','MCC / drives','Motor status, start/stop commands and speed references.','drive')+'</div><div class="architecture-label">Field instruments · load cells · tachometers · actuators · motors</div></div><figcaption class="diagram-caption">Measurement travels towards control; commands and status pass between control and equipment. Hardwired signals, network protocols and local/remote priorities are selected for the application.</figcaption></figure>'
def projects():
 refs=[('Tata Steel · Kalinganagar','Retractable weighfeeders for the 1.5 MTPA coke oven project.','Through L&amp;T Construction','weighing.html','Explore weighing'),('Jindal Steel &amp; Power · Angul','Weighfeeders for coke oven duty.','Listed client reference','ws400.html','Explore belt weighfeeders'),('African Natural Resources &amp; Mines · Nigeria','Reference associated with a 4 × 350 TPD DRI project.','Through Innov Engineering Private Limited','industries.html#dri','Explore DRI applications')]
 return '<div class="three-col">'+''.join(f'<article class="project-card"><p class="project-kind">DOCUMENTED REFERENCE</p><h3>{title}</h3><p>{copy}</p><p class="project-relationship">{relationship}</p>{textlink(url,label)}</article>' for title,copy,relationship,url,label in refs)+'</div>'

# Main solution destination.
content=intro('POWER · WEIGHING · AUTOMATION','One engineering chain.<br><em>Three connected strengths.</em>','Power distribution, precision weighing and process automation—from engineering to commissioning.',actions=button('contact.html','Discuss your project'))
content+=section('overview',head('SOLUTIONS','Start with your process.')+'<div class="three-col">'+card('Power','Receive, protect and distribute power. Coordinate incoming supply, motor circuits, drives and compensation.','power.html','Explore power','DISTRIBUTE')+card('Weighing','Measure material movement and control feed rate with mechanical equipment, proprietary electronics and drive integration.','weighing.html','Explore weighing','MEASURE')+card('Automation','Connect instrumentation, PLC/DCS, operator systems and equipment into a process that works together.','automation.html','Explore automation','CONTROL')+'</div>')
content+=section('integration',(R.parent/'tools/templates/solutions-loop.html').read_text(),True)
content+=enquiry('Complete project','Define the system together.','Start with a process description, the equipment involved and the interfaces you need to connect.')
page('solutions.html','Integrated industrial solutions','Explore Power, Weighing and Automation solutions engineered as one connected industrial system.',content)

# Power overview retains the catalogue as its product destination.
content=(Path(__file__).parent/'templates'/'power-overview.html').read_text()
page('power.html','Power distribution & motor control','PCC, MCC, APFC, VFD, distribution boards, MV switchgear, ABB ArTu K systems and energy monitoring.',content,route('Power',[]))

# Weighing landing and controller content.
from weighing import content as weighing_content, enhance as enhance_weighing, build_details, PRODUCTS
page('weighing.html','Industrial weighing & feed control','Explore feeders, belt weighers, flow meters, bin weighing systems, controllers and integrated panels for bulk solids.',weighing_content(),route('Weighing',[('#equipment','Equipment'),('#swc64','Controller'),('#acquisition','Signal acquisition'),('#panels','Control panels'),('#selection','Your application')]))
enhance_weighing(R/'weighing.html')
build_details(page)

# WS-400 detailed product page.
content=intro('WS-400 · BELT WEIGHFEEDER','Continuous feed.<br><em>Measured control.</em>','A configurable gravimetric feeding platform for demanding bulk-material applications in DRI, pelletising, beneficiation, power and cement.',visual=visual('assets/weighing/ws400-study.png','WS-400 belt weigh feeder with open inlet hopper','Representative equipment · final arrangement is application-specific','product'),actions=button('contact.html?area=Weighing&product=WS-400','Discuss WS-400')+textlink('#specifications','View specifications')+textlink('assets/downloads/weighing/ws400.pdf','Download brochure'))
content+=section('overview',head('WHAT IT DOES','Weigh the moving material.<br>Regulate its discharge.','The controller combines belt load and speed to calculate mass flow, then trims belt speed to follow the feed-rate setpoint.')+loop())
components=[('Feed hopper','Introduces material to the belt; inlet geometry follows material behaviour.'),('Conveyor belt','Carries material through the measuring section.'),('Weighing idler &amp; load cell','Transmit belt load to the measurement system.'),('Geared motor','Drives the belt under the controller’s speed command.'),('Tachometer','Measures belt speed; optional second tacho/ZSS shown in the source.'),('Cleaning mechanisms','Internal plough and belt scraper manage carry-back; steering assembly guides tracking.')]
content+=section('inside',head('INSIDE WS-400','The parts behind precise feeding.','Hopper, measuring section, drive and cleaning mechanisms work as a complete assembly. Open the labelled drawing for a closer inspection.')+'<div class="ws-inside"><figure class="diagram-plate"><a href="assets/site/ws400-components.webp" target="_blank" rel="noopener" aria-label="Open the full-size WS-400 component drawing"><img src="assets/site/ws400-components.webp" alt="Original labelled weighfeeder drawing showing hopper, belt, carrying and weighing idlers, load cell assembly, geared motor, tachometers, plough and belt scrapers" width="809" height="782" loading="lazy"></a><figcaption>Supplied WS-400 product information · original component illustration · open full size</figcaption></figure><dl class="component-key">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in components)+'</dl></div>',True)
content+=section('selection',head('CHOOSING A WEIGHFEEDER','Four inputs shape the configuration.')+'<ol class="selection-grid"><li><h3>Material behaviour</h3><p>Free-flowing, sticky or pulverised. Include bulk density, moisture and particle size.</p></li><li><h3>Feed-rate window</h3><p>Required minimum, normal and maximum flow, with the process accuracy requirement.</p></li><li><h3>Belt &amp; layout</h3><p>Review width, head–tail distance, headroom, access and incoming material conditions.</p></li><li><h3>Hopper &amp; interfaces</h3><p>Select inlet geometry, cleaning, belt guidance and electrical/control options.</p></li></ol><div class="selection-guide"><div><label for="material-behaviour">What is the material behaviour?</label><select id="material-behaviour"><option value="unknown">Not yet characterised</option><option value="free">Free-flowing granular material</option><option value="sticky">Moist or sticky granular material</option><option value="powder">Pulverised / powder material</option></select><p class="note">Application guide only. Engineering reviews the final selection; this does not calculate a model or guaranteed capacity.</p></div><div class="selection-result" aria-live="polite" aria-atomic="true"><h3 id="selection-title">Begin with the material and the process.</h3><p id="selection-copy">Share a material description or test data, bulk density, particle-size range, temperature and the required feed-rate window. Engineering can then review hopper, belt width and installation constraints together.</p><a id="selection-enquiry" href="contact.html?area=Weighing&product=WS-400">Carry these requirements into an enquiry</a></div></div>')
content+=section('configurations',head('AVAILABLE CONFIGURATIONS','Read the model. Define the duty.','The supplied model system combines belt width, frame/pulley type, head–tail distance and hopper geometry.')+'<div class="model-code"><span>BWF<small>Belt weighfeeder family</small></span><span>800<small>Belt width · mm</small></span><span>19D<small>Frame / pulley type</small></span><span>25<small>2.5 m centre distance</small></span><span>T2<small>Hopper model</small></span></div><div class="two-col">'+facts([('T1 / T2','Free-flowing granular material; T3 is a special-application option'),('V1 / V2','Sticky or granular feed; V3 is a special-application option'),('S1 / S2','Special applications for pulverised materials'),('Frame / pulley types','19D / 27D / 32D; larger arrangements require review')])+'<div><h3>Options for each installation</h3><p class="note">Belt guidance, scraper arrangements, tensioning, hopper geometry, communications and field instrumentation are configured for the duty. Options are not all standard on every unit.</p>'+textlink('assets/site/ws400-models.webp','Open original model &amp; codification sheet')+'</div></div>',True)
content+=section('specifications',head('REPRESENTATIVE TECHNICAL ENVELOPE','A starting point for engineering.','From the supplied WS-400 product information. Values depend on material properties, configuration and operating conditions.')+'<div class="two-col">'+facts([('Stated accuracy range','±0.25–0.5%'),('Maximum belt speed','0.4 m/s'),('Material temperature range','−10 to 80 °C standard, up to 180 °C on special variants'),('Belt widths','500–1800 mm'),('Head–tail centre distance','1.5–10 m, with longer distances on request')])+'<div class="spec-scroll"><table class="data-table"><caption class="eyebrow">MAXIMUM FEED RATES BY BELT WIDTH</caption><thead><tr><th scope="col">Width · mm</th><th scope="col">m³/h</th><th scope="col">t/h</th></tr></thead><tbody>'+''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a,b,c in [(500,18,27),(650,40,60),(800,94,140),(1000,140,210),(1200,217,325),(1400,284,425),(1600,367,550),(1800,434,650)])+'</tbody></table><p class="note">The brochure lists these maximum feed rates. Actual capacity depends on material density, belt loading and configuration.</p></div></div>')
content+=section('applications',head('WHERE IT FITS','Continuous bulk-material processes.')+'<div class="three-col">'+card('DRI &amp; pelletising','Review ore, coal and additive feeding duties, inlet conditions and coordination with upstream and downstream plant sequences.','industries.html#dri','DRI applications')+card('Beneficiation, power &amp; cement','Review the flow characteristics and process requirements for the particular material and handling system.','industries.html','Explore applications')+card('Control integration','SWC-64 and signal acquisition connect measured flow with the drive and the plant PLC/DCS.','weighing.html#swc64','SWC-64 &amp; signal acquisition')+'</div>',True)
content+=section('downloads',head('SUPPORTING INFORMATION','Review the source details.')+'<div class="related-links">'+textlink('assets/downloads/weighing/ws400.pdf','WS-400 brochure')+textlink('assets/downloads/ws400-product-information.pptx','WS-400 product presentation')+textlink('assets/site/ws400-components.webp','Original component illustration')+textlink('industries.html#references','Documented weighfeeder references')+'</div><p class="note">Final dimensional drawings and a duty-specific offer follow application review.</p>')
content+=enquiry('Weighing','Define your WS-400 application.','Share the material, required feed-rate range, installation constraints and control interfaces.','WS-400')
page('ws400.html','WS-400 belt weighfeeder','Explore the WS-400 component assembly, control loop, model selection and representative technical envelope.',content,route('Back to weighing',[('#overview','Overview'),('#inside','Inside WS-400'),('#specifications','Specifications'),('#applications','Applications'),('#downloads','Downloads')],'weighing.html'))

# Automation: page-specific module keeps this treatment isolated.
from automation import content as automation_content, SUBNAV as automation_subnav, enhance as enhance_automation
page('automation.html','PLC, DCS & process automation','PLC/DCS cabinets, field interfaces, SCADA and local operation.',automation_content(),automation_subnav)
automation_page=R/'automation.html'
automation_page.write_text(enhance_automation(automation_page.read_text()))
# Industries and references.
content=intro('INDUSTRIES &amp; PROJECTS','Start with the<br><em>process requirement.</em>','Material handling, motor duty and operating sequences change from one plant to another. Explore the connected systems behind the applications.',crumb='Industries &amp; Projects')
import applications
industry_data=[
 ('dri', 'DRI &amp; sponge iron', 'dri', 'Belt weighfeeders · SWC-64 · drives · PLC/DCS', 'ws400.html', 'Explore WS-400', 'Rungta Mines units; SMW Ispat, 2 × 500 TPD DRI; African Natural Resources &amp; Mines, Nigeria, through Innov Engineering.', 'The list identifies plant application contexts. Detailed supplied scope is not stated for every entry.'),
 ('pellet', 'Pelletising &amp; beneficiation', 'pelletising-beneficiation', 'Weighing · MCC/VFD · process automation', 'weighing.html', 'Explore weighing systems', 'Tech AIC DR Pellets: iron ore grinding and pellet plant; Brahmani River Pellets: beneficiation plant.', 'These are listed project contexts; individual equipment quantities and outcomes are not stated.'),
 ('rolling', 'Casting, rolling &amp; wire rod', 'rolling', 'MCC · VFD · instrumentation · operator systems', 'automation.html', 'Explore automation', 'Shyam Steel Manufacturing: TMT bar rolling mill and DRI; Shyam SEL &amp; Power: rolling mill, wire drawing and associated process facilities.', 'The reference list describes plant areas. No quantified productivity or savings claim is inferred.'),
 ('power-generation', 'Power generation', 'power-plant', 'PCC · MCC · MV switchgear · PLC/DCS', 'power.html', 'Explore power systems', 'NHPC, Teesta V Power Station: hydro power station; captive-power contexts are also listed for multiple steel projects.', 'Teesta V is a documented reference; detailed supplied scope is available for discussion.'),
 ('cement', 'Cement', 'cement', 'Weighing · distribution · drives · control systems', 'contact.html?area=Complete%20project&product=Cement%20application', 'Discuss a cement application', 'Meghalaya Cement: cement and power-plant contexts; Ghorahi Cement Industries, Dang, Nepal: cement plant.', 'The supplied list supports the relationship and application context, not a complete-plant supply claim.'),
 ('water', 'Water &amp; environment', 'profile/water', 'Pump control · treatment · remote monitoring', 'contact.html?area=Automation&amp;product=Water%20treatment', 'Discuss a pumping station', '', ''),
]
application_cards=[]
for key,title,img,systems,url,label,ref,note in industry_data:
 copy=applications.GUIDES[key][1]
 guide=applications.trigger(key,'View plant areas')
 reference=f'<p class="reference-line"><strong>Documented references</strong><br>{ref}<br>{note}</p>' if ref else ''
 image_file=f'{img}.png' if key in ('pellet','cement') else f'{img}.webp'
 alt='Pelletising discs in a beneficiation plant with two engineers on the walkway' if key=='pellet' else 'Cement plant preheater tower, ducting and silo' if key=='cement' else f'{title} application image from the company profile'
 if key=='water':
  image_file='profile/water.jpg'
  alt='Cooling water pumps in a treatment plant pump house'
 application_cards.append(f'<section class="content-section ind-card-screen" id="{key}" data-industry="{key}"><div class="wrap"><article class="industry-card"><img src="assets/site/{image_file}" alt="{alt}" width="1200" height="700" loading="lazy"><div><p class="eyebrow">{systems}</p><h2>{title}</h2><p style="margin-top:20px">{copy}</p>{guide}{textlink(url,label)}{reference}</div></article></div></section>')
application_cards=''.join(application_cards)
content+=application_cards
content+=section('references',head('SELECTED DOCUMENTED REFERENCES','Specific relationships.<br>Clear scope.')+projects())
content+=enquiry('Complete project','Start with your plant’s process.','Tell us the material, operating duty and the systems you need to coordinate.')
page('industries.html','Industries & documented projects','Process requirements and documented references across DRI, pelletising, steel, power, cement and water.',content,route('Industries &amp; Projects',[('#applications','Applications'),('#references','Project references')]),'industries.html')

# Engineering & Delivery: a customer project journey with original diagrams.
content=delivery_content()
page('engineering.html','Engineering & Delivery','Electrical, weighing and automation engineering coordinated from requirements through design, integration, testing and commissioning.',content,route('Engineering &amp; Delivery',[('#requirements','Requirements'),('#design','Engineering & design'),('#build','Build & integrate'),('#testing','Test & verify'),('#commissioning','Commission & support')]),'engineering.html')
delivery_page=R/'engineering.html'
delivery_page.write_text(delivery_page.read_text().replace('<body class="site-page">','<body class="site-page delivery-page">').replace('<script src="site.js"','<link rel="stylesheet" href="delivery.css?v=20261205-refinement"><script src="site.js"'))

# Resources.
def resource(title,meta,copy,url,label):return f'<article class="resource-row"><div><h3>{title}</h3><p class="resource-meta">{meta}</p></div><p>{copy}</p><a class="resource-action" href="{url}"'+(' target="_blank" rel="noopener"' if url.endswith(('.pdf','.pptx','.webp')) else '')+f'>{label}</a></article>'
content=intro('RESOURCES','Details to support<br><em>the next decision.</em>','Product information, company capabilities and certificates, grouped by engineering subject. Source dates and scope stay visible.',crumb='Resources')
content+=section('weighing',head('WEIGHING','Feeding, measurement and control.')+''.join(resource(p.name,p.code+' · PDF · '+p.size,p.summary,p.pdf,'Download brochure') for p in PRODUCTS)+resource('WS-400 product information','PPTX · 8 slides · source undated','Application, original assembly, variants and representative operating envelope. Final selection requires application review.','assets/downloads/ws400-product-information.pptx','Open product information')+resource('WS-400 original component drawing','Image · supplied product source','Hopper, belt, weighing idler, load cell, motor, tachometers and cleaning assemblies.','assets/site/ws400-components.webp','Open labelled drawing')+resource('Model types &amp; codification','Image · supplied product source','Read the belt-width, frame/pulley, centre-distance and hopper model code.','assets/site/ws400-models.webp','Open model sheet')+resource('SWC-64 &amp; signal acquisition','Web overview · reviewed 5 December 2026','Controller role and process communication. Detailed I/O and configuration are confirmed with engineering.','weighing.html#swc64','Read controller overview'))
content+=section('power',head('POWER','Panel systems &amp; ABB ArTu K.')+resource('LT electrical panel catalogue','PDF · 11 pages · 2026','PCC, MCC, VFD and APFC panels, generator synchronisation, lighting distribution and flexible busbars.','assets/downloads/lt-panel-catalogue.pdf','Download LT catalogue')+resource('PCC / MCC / APFC / VFD catalogue','Web catalogue · reviewed 5 December 2026','Direct access to overview, specifications and operating information for each panel family.','panels.html','Explore catalogue')+resource('ABB ArTu K specifications','Web overview · system ratings','Compare electrical ratings and enclosure protection for the selected construction.','artuk.html#specifications','View specifications')+resource('ABB ArTu K authorisation','PDF · effective 1 February–31 December 2026','Authorisation to manufacture, promote, integrate and sell ArTu K LV switchboards using ABB components.','assets/artuk-certificate-2026.pdf','Open authorisation'),True)
content+=section('company',head('COMPANY &amp; QUALITY','Capabilities with a defined scope.')+resource('Company overview','Web overview · 5 December 2026','History, facility, team, three engineering disciplines and contact information.','company.html','Read company overview')+resource('Company profile','PDF · 23 pages · undated','Plant applications, manufacturing facilities, engineering capabilities and testing.','assets/downloads/company-profile.pdf','Download profile')+resource('ISO 9001:2015 certificate','PDF · DNV · 27 April 2026–26 April 2029','Scope: design, manufacture, installation and commissioning of LV/MV metal-clad panel boards, control panels and static/dynamic weighing systems.','assets/downloads/iso-9001-2026-2029.pdf','Open ISO certificate'))
content+=section('evidence',head('SUPPORTING TEST EVIDENCE','Review the relevant design.')+'<div class="two-col"><div class="copy"><h3>Historical reports inform a specific review.</h3><p>Available records include CPRI LV short-circuit, temperature-rise and IP55 reports; MV test records; and an NSIC 2000 A temperature-rise report.</p><p>These reports have design-specific scopes and historical test standards. Engineering should identify the evidence applicable to the proposed assembly.</p></div><div class="resource-warning">The ERTL IP65 report covers a junction box only. Send the required enclosure rating, fault level and assembly configuration so we can identify the applicable reports.</div></div><div class="related-links">'+textlink('engineering.html#testing','Routine testing capability')+textlink('contact.html?area=Power&product=Design-specific%20test%20evidence','Request relevant test evidence')+'</div>',True)
content+=enquiry('Complete project','Need a project-specific detail?','Ask for dimensional drawings, controller I/O, interface details or the evidence relevant to your specification.')
page('resources.html','Product resources & certificates','Source-dated product documents, company profile, ISO certification and ABB ArTu K authorisation.',content,route('Resources',[('#weighing','Weighing'),('#power','Power'),('#company','Company & quality'),('#evidence','Test evidence')]),'resources.html')

# Company.
content=(R.parent/'tools/templates/company.html').read_text()
page('company.html','About us','Subtleweigh Electric in Kolkata. Meet the people behind our power, weighing and automation systems and explore our work with ABB.',content,route('Company',[]),'company.html')

# Enquiry is entirely browser-local until user explicitly opens email.
content=intro('PROJECT ENQUIRY','Discuss your<br><em>project.</em>','Share your requirements with our engineering team. Review a local brief, then download it or open an email draft.',crumb='Project enquiry')
content+=section('prepare','<div class="enquiry-layout"><aside class="enquiry-aside"><h2>Start with what<br>you know.</h2><p style="margin-top:22px">A process description, a drawing or a material specification helps establish the right scope.</p><a href="mailto:info@subtleweighelectric.com">info@subtleweighelectric.com</a><a href="tel:+919831928126">+91 98319 28126</a><p class="note">Your entries stay in this page until you download the brief or open your email application. Refreshing clears the form.</p><h3>Drawings &amp; documents</h3><p>List the files you intend to share below. After opening your email draft, attach them there. This preview does not upload or store documents.</p><address>Kolkata, West Bengal, India<br>Engineering · Manufacturing · Commissioning</address></aside><div><form class="enquiry-form" id="project-enquiry"><div class="form-grid"><div class="field full"><label for="area">Enquiry area</label><select id="area" name="area"><option>Power</option><option>Weighing</option><option>Automation</option><option selected>Complete project</option></select><small id="enquiry-hint"></small></div><div class="field"><label for="name">Your name *</label><input id="name" name="name" autocomplete="name" required maxlength="150"></div><div class="field"><label for="organisation">Organisation *</label><input id="organisation" name="organisation" autocomplete="organization" required maxlength="200"></div><div class="field"><label for="email">Email *</label><input id="email" name="email" type="email" autocomplete="email" required maxlength="200"></div><div class="field"><label for="phone">Phone</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="50"></div><div class="field full"><label for="location">Project location</label><input id="location" name="location" maxlength="200"></div><div class="field full"><label for="requirements">Process, equipment &amp; requirements *</label><textarea id="requirements" name="requirements" required maxlength="6000" placeholder="Describe the duty, existing systems, scope and target schedule."></textarea></div><div class="field full"><label for="documents">Documents to attach to your email</label><input id="documents" name="documents" maxlength="1000" placeholder="For example: single-line diagram, motor list, I/O list"><small>File names or descriptions only. Attach the files yourself in your email application.</small></div></div><div class="actions"><button class="button primary" type="submit">Review enquiry brief</button></div><p class="note">Required fields are marked *. Reviewing creates a local draft; it does not send an enquiry.</p></form><section class="brief-review" id="brief-review" hidden tabindex="-1" aria-labelledby="brief-title"><h3 id="brief-title">Your brief is ready to review.</h3><p class="note">Nothing has been sent. Download it, or open an email draft and attach your documents before sending.</p><pre id="brief-text"></pre><div class="actions"><a class="button primary" id="open-email" href="mailto:info@subtleweighelectric.com">Open email draft</a><button class="button outline" id="download-brief" type="button">Download brief</button><button class="button outline" id="edit-brief" type="button">Edit details</button></div><p id="brief-status" class="form-status" role="status"></p><p class="note">If your browser has no email application configured, download the brief and email it to info@subtleweighelectric.com.</p></section></div></div>')
content=content.replace('<h2>Start with what<br>you know.</h2>', '<h2>What to include.</h2>')
content=content.replace('<form class="enquiry-form" id="project-enquiry"><div class="form-grid">', '<form class="enquiry-form" id="project-enquiry"><div class="enquiry-form-heading"><p class="eyebrow">PROJECT BRIEF</p><h2>Project details</h2></div><div class="form-grid">')
page('contact.html','Discuss your project','Prepare a Power, Weighing, Automation or complete-project enquiry. Review locally, download or open an email draft.',content)

# Home uses the same destinations, project references and photography as the site.
templates=R.parent/'tools/templates'
mcc_outline=(templates/'mcc-outline.html').read_text().strip()
home=(templates/'index.html').read_text()
for slot,content in {
 'MCC OUTLINE':mcc_outline, 'HEADER':header(), 'CLIENTS':(templates/'home-clients.html').read_text(),
 'WORKS':showcase(), 'PLANT':site_story(), 'FOOTER':footer()
}.items():
 home=home.replace('<!-- '+slot+' -->',content)
(R/'index.html').write_text(home)

# ArTu K uses the standard site shell and the Power section bar.
page('artuk.html','ABB ArTu K low-voltage switchboards',
     'Explore ABB ArTu K switchboard layouts, busbars and ratings. View the ABB India system integrator certificate issued to Subtleweigh.',
     (R.parent / 'tools/templates/artuk.html').read_text())

# Upgrade company navigation on the retained catalogue.
def build_panels():
 filename='panels.html'
 p=R/filename;s=(templates/filename).read_text().replace('<!-- MCC OUTLINE -->',mcc_outline)
 # Replacing only the shell leaves the original equipment views and source drawings intact.
 s=re.sub(r'<header class="header">.*?</header>',lambda _: header(),s,flags=re.S)
 s=re.sub(r'<script[^>]*src="app.js"[^>]*></script>','',s)
 if 'href="site.css"' not in s:s=s.replace('</head>','<link rel="stylesheet" href="site.css"><script src="site.js" defer></script></head>')
 s=re.sub(r'<footer>.*?</footer>',footer(),s,flags=re.S)
 s=re.sub(r'href="mailto:info@subtleweighelectric.com\?subject=([^"]+)"',lambda m:'href="contact.html?area=Power&product='+m.group(1)+'"',s)
 if 'id="busbars"' not in s:s=s.replace('<section aria-label="Coordinated panel engineering"',panels_busbar_feature()+'<section aria-label="Coordinated panel engineering"',1)
 s=s.replace('panels.js?v=20261205-faster-scroll','panels.js?v=20261206-busbars')
 nav=route('Power systems',[('#pcc','PCC'),('#mcc','MCC'),('#apfc','APFC'),('#vfd','VFD'),('#busbars','Busbar engineering'),('artuk.html','ArTu K'),('#catalogue-access','Direct access')],'power.html').replace('class="route-nav"','class="route-nav panel-route-nav"')
 nav=nav.replace('href="#pcc"','data-panel-link="pcc" href="#pcc"').replace('href="#mcc"','data-panel-link="mcc" href="#mcc"').replace('href="#apfc"','data-panel-link="apfc" href="#apfc"').replace('href="#vfd"','data-panel-link="vfd" href="#vfd"')
 if 'panel-route-nav' not in s:s=s.replace('</header>','</header>'+nav,1)
 access='<section class="catalogue-access" id="catalogue-access"><div class="wrap"><p>PCC · MCC · APFC · VFD — choose a panel or go directly to its information.</p><details><summary>Open the catalogue index</summary><div class="catalogue-index">'+''.join(f'<div><h3>{k.upper()}</h3><a href="#{k}">Overview</a><a href="#{k}-details">Specifications</a><a href="#{k}-operation">Design &amp; operation</a><a href="contact.html?area=Power&product={k.upper()}">Enquiry</a></div>' for k in ['pcc','mcc','apfc','vfd'])+'</div><p>Panel ratings are configuration-dependent. Applicable verification evidence is confirmed for the approved design.</p><a class="text-link" href="resources.html#power">Product resources &amp; evidence</a></details></div></section>'
 if 'id="catalogue-access"' not in s:s=s.replace('<div id="top"></div>','<div id="top"></div>'+access)
 s=s.replace('Explore specifications <span aria-hidden="true">↓</span>','Explore specifications').replace('Discuss your project ↗','Discuss your project').replace('Explore the ABB ArTu K system ↗','Explore the ABB ArTu K system')
 s=s.replace('Final ratings and construction are selected to match your approved project requirements.','Available configurations; final ratings and construction are confirmed against the approved specification and applicable design evidence.')
 s=s.replace('<span>65 kA</span>','<span>Up to 65 kA · configuration-specific</span>')
 s=s.replace('<dt>Short-circuit rating</dt><dd>65 kA</dd>','<dt>Short-circuit rating</dt><dd>Up to 65 kA<br><small>For the selected verified design</small></dd>')
 p.write_text(s)
build_panels()
# ABB MOM case study and connections into the existing content.
page('giridhan.html', 'Giridhan case study | ABB MOM for Metals', 'How Subtleweigh integrated ABB MOM for Metals at Giridhan to connect production, consumption, process conditions and laboratory records.', case_content())
automation_page=R/'automation.html'
s=automation_page.read_text()
s=s.replace('<section class="panel-shared auto-delivery" id="scope">',automation_feature()+'<section class="panel-shared auto-delivery" id="scope">',1)
s=s.replace('<a href="#architecture">Integration</a>', '<a href="#architecture">Integration</a><a href="#mom">MOM</a>', 1)
automation_page.write_text(s)
# The campus owns scrolling and fullscreen within the space below the site header.
page('fun.html', 'Playground | Interactive plant tour',
     'Explore a working sponge iron plant in 3D, inspect the electrical panels and play Ore Catcher at the operator desk.',
     (R.parent / 'tools/templates/fun.html').read_text(), show_footer=False)

# Keep every page independent of external font requests. Retain the original
# artwork files while serving the pixel-identical, smaller WebP copies.
navigation_css = 'href="navigation.css?v=20261214-tool-labels"'
for document in R.glob('*.html'):
 if document.name=='careers.html':continue
 s=document.read_text()
 s,navigation_links=re.subn(r'href="navigation\.css(?:\?[^"]*)?"',navigation_css,s)
 if not navigation_links:
  s=s.replace('</head>',f'<link rel="stylesheet" {navigation_css}><script src="navigation.js?v=20261206" defer></script></head>')
 if document.name=='giridhan.html':
  s=s.replace('</head>','<link rel="stylesheet" href="giridhan.css?v=20261206"><script src="giridhan.js?v=20261206" defer></script></head>')
 s=re.sub(r'href="site\.css(?:\?[^"]*)?"','href="site.css?v=20261206-clients"',s)
 s=s.replace('href="assets/logo.svg"','href="assets/favicon.svg?v=20261206"')
 s=re.sub(r'<link\b[^>]*(?:fonts\.googleapis\.com|fonts\.gstatic\.com)[^>]*>', '', s)
 if 'href="fonts.css"' not in s:
  s=s.replace('</head>','<link rel="preload" href="assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="fonts.css"></head>')
 for artwork in ['pcc-hero','mcc-hero','apfc-hero','vfd-hero']:
  s=s.replace('assets/'+artwork+'.png','assets/'+artwork+'.webp')
 document.write_text(s)
# Agreed navigation and presentation updates (direct menu links, page bars, company hero, client strip, downloads).
import site_updates
site_updates.apply(R, navigation_css)
import identity
identity.refine_pages(R)
from light_theme import build as build_light_theme
build_light_theme()
identity.finish(R)
print(f'Built {len(list(R.glob("*.html")))} pages.')
