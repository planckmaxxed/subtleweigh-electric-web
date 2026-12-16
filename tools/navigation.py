"""Shared, progressively enhanced navigation for the original static site."""
from html import escape as esc
import json

def group(label, href, description, links, image, alt):
    return dict(label=label, href=href, description=description, links=links, image=image, alt=alt)

CATEGORIES = [
    ('Power', 'power.html', [
        group('Panels', 'panels.html', 'Distribution, motor control, drives and reactive compensation.', [
            ('PCC', 'panels.html#pcc', 'Main distribution and outgoing feeders.'),
            ('MCC', 'panels.html#mcc', 'Motor starters, protection and control.'),
            ('APFC', 'panels.html#apfc', 'Power-factor correction for the load.'),
            ('VFD', 'panels.html#vfd', 'Variable-speed drives and integration.')], 'assets/pcc-hero.webp', 'Subtleweigh electrical panel lineup'),
        group('Systems & engineering', 'power.html', 'Specify the assembly around the electrical duty.', [
            ('ABB ArTu K', 'artuk.html', 'Layouts, ratings and ABB authorisation.'),
            ('Busbar engineering', 'panels.html#busbars', 'The current-carrying spine of the panel.'),
            ('Energy metering', 'power.html#metering', 'Electrical measurement and plant interfaces.'),
            ('Specifications', 'power.html#specifications', 'Define the duty and supporting evidence.')], 'assets/artuk-exterior.jpg', 'ABB ArTu K switchboard lineup')]),
    ('Weighing', 'weighing.html', [
        group('Feeding systems', 'weighing.html#equipment', 'Control bulk material feed rates.', [
            ('WS-400 belt weigh feeder', 'ws400.html', 'Continuous gravimetric belt feeding.'),
            ('LIW loss-in-weight feeder', 'liw.html', 'Screw dosing by weight change.'),
            ('SFF solid flow feeder', 'sff.html', 'Control powder and granule flow.'),
            ('RVF rotary vane feeder', 'rvf.html', 'Volumetric discharge into conveying lines.')], 'assets/weighing/products/ws400.webp', 'WS-400 belt weigh feeder'),
        group('Weighing & measurement', 'weighing.html#measurement', 'Measure flow and inventory.', [
            ('BW multi-idler belt weigher', 'bw.html', 'Belt scales for existing conveyors.'),
            ('SFM solid flow meter', 'sfm.html', 'Gravity chute flow measurement.'),
            ('BLMS bin level measuring system', 'blms.html', 'Silo, tank and hopper weighing.')], 'assets/weighing/products/bw.webp', 'Belt weigher'),
        group('Control electronics', 'weighing.html#swc64', 'Our electronics, integrated with the wider process.', [
            ('SWC-64-ETH smart weighing controller', 'swc64.html', 'Measurement and feed-rate control.'),
            ('Weighing brochures', 'weighing.html#downloads', 'Product PDF downloads.'),
            ('DAS-32 signal acquisition', 'weighing.html#acquisition', 'Panel and field interfaces.'),
            ('Weighing panels', 'weighing.html#panels', 'Controllers, drives and plant communication.')], 'assets/weighing/controller.webp', 'Subtleweigh weighing controller')]),
    ('Automation', 'automation.html', [
        group('Process control', 'automation.html', 'Field instruments to the operator view.', [
            ('DCS', 'automation.html#overview', 'Distributed control systems.'),
            ('DCS panels', 'automation.html#dcs-panels', 'Cabinet bays and I/O modules.'),
            ('PLC & I/O', 'automation.html#hardware', 'Controllers and field connections.'),
            ('Remote I/O', 'automation.html#remote-io', 'Interfaces close to the process.'),
            ('SCADA & operation', 'automation.html#scada', 'Operator visibility and supervision.'),
            ('Control desks', 'automation.html#configurations', 'Local control and operator stations.')], 'assets/automation/scada-control-room-clean.webp', 'Industrial operator control room'),
        group('Manufacturing operations', 'automation.html#mom', 'Connect the operating record across the plant.', [
            ('ABB MOM for Metals', 'automation.html#mom', 'Production, consumption, conditions and quality.'),
            ('Programming & commissioning', 'automation.html#scope', 'Engineering that carries through to operation.')], 'assets/giridhan/production.png', 'Giridhan production screen from the ABB forum presentation')]),
    ('Industries', 'industries.html', [
        group('Applications', 'industries.html', 'Start with the process requirement.', [
            ('DRI & sponge iron', 'industries.html#dri', 'Material feeding and coordinated control.'),
            ('Pelletising & beneficiation', 'industries.html#pellet', 'Feed preparation and material transfer.'),
            ('Casting & rolling', 'industries.html#rolling', 'Motor duties and process coordination.'),
            ('Power generation', 'industries.html#power-generation', 'Distribution and plant auxiliaries.'),
            ('Cement', 'industries.html#cement', 'Material handling and plant systems.')], 'assets/site/dri.webp', 'Industrial DRI plant'),
        group('Projects', 'industries.html#references', 'See the work in its operating context.', [
            ('Selected references', 'industries.html#references', 'Documented projects across industrial sectors.'),
            ('Our clients', 'index.html#projects', 'Power, steel, cement and industrial projects.')], 'assets/giridhan/process-conditions.png', 'Giridhan process trends')]),
    ('Company', 'company.html', [
        group('About Subtleweigh', 'company.html', 'Engineering, manufacturing and responsibility on the plant floor.', [
            ('Our company', 'company.html#overview', 'Kolkata-based industrial engineering.'),
            ('Our relationship with ABB', 'company.html#abb', 'Automation platforms and hands-on integration.'),
            ('Quality & authorisation', 'company.html#quality', 'Read the scope and supporting evidence.'),
            ('Careers', 'careers.html', 'Work at the meeting point of disciplines.')], 'assets/site/assembly-access.webp', 'Subtleweigh electrical assembly works'),
        group('How we deliver', 'engineering.html', 'A connected journey from requirements to commissioning.', [
            ('Define the requirement', 'engineering.html#requirements', 'Process, equipment and scope.'),
            ('Engineer & build', 'engineering.html#design', 'Design coordination and manufacture.'),
            ('Test & commission', 'engineering.html#testing', 'Verification and handover.'),
            ('Resources', 'resources.html', 'Product documents and certificates.')], 'assets/site/assembly-access.webp', 'Panel assembly at the Kolkata works')]),
]

def links_html(links):
    return '<ul class="sw-menu-links">'+''.join(f'<li><a href="{esc(url)}"><span>{esc(label)}</span><small>{esc(desc)}</small></a></li>' for label,url,desc in links)+'</ul>'

def header(active='', *, include_theme=True):
    theme_control = '''<button type="button" class="site-theme-switch" aria-label="Light mode" aria-pressed="false" hidden>
<svg class="site-theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2m0 15v2M2.5 12h2m15 0h2M5.3 5.3l1.4 1.4m10.6 10.6 1.4 1.4m0-13.4-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>
<svg class="site-theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M20.7 15.4A9.2 9.2 0 0 1 8.6 3.3a9.3 9.3 0 1 0 12.1 12.1Z"/></svg>
<span class="site-theme-action" aria-hidden="true"></span>
</button>''' if include_theme else ''
    categories=[]; panels=[]; mobile=[]; index=[]
    for i,(label,url,groups) in enumerate(CATEGORIES):
        categories.append(f'<button type="button" class="sw-category" data-nav-open="category-{i}" aria-expanded="false" aria-controls="sw-category-{i}">{esc(label)}<span class="sw-chevron" aria-hidden="true"></span></button>')
        tabs=[]; panes=[]; mobile_groups=[]
        for j,g in enumerate(groups):
            key=f'{i}-{j}'
            tabs.append(f'<button type="button" role="tab" id="sw-tab-{key}" aria-controls="sw-pane-{key}" aria-selected="{str(j==0).lower()}" tabindex="{0 if j==0 else -1}">{esc(g["label"])}</button>')
            panes.append(f'<div role="tabpanel" id="sw-pane-{key}" aria-labelledby="sw-tab-{key}" class="sw-pane"{ " hidden" if j else ""}><div><a class="sw-pane-title" href="{esc(g["href"])}">{esc(g["label"])}</a><p>{esc(g["description"])}</p>{links_html(g["links"])}</div><figure><img src="{g["image"]}" alt="{esc(g["alt"])}" width="640" height="400" loading="lazy"></figure></div>')
            mobile_groups.append(f'<div class="sw-mobile-group"><p>{esc(g["label"])}</p>{links_html(g["links"])}</div>')
            index.extend(dict(title=t,href=u,context=label+' · '+g['label'],description=d) for t,u,d in g['links'])
        panels.append(f'<section id="sw-category-{i}" class="sw-mega sw-view" data-nav-view="category-{i}" aria-label="{esc(label)} menu" hidden><div class="sw-sidebar"><p>{esc(label)}</p><div role="tablist" aria-label="{esc(label)}" aria-orientation="vertical">'+''.join(tabs)+f'</div><a class="sw-overview" href="{url}">{esc(label)} overview</a></div>'+''.join(panes)+'</section>')
        mobile.append(f'<details class="sw-mobile-category"><summary>{esc(label)}</summary><a class="sw-overview" href="{url}">{esc(label)} overview</a>'+''.join(mobile_groups)+'</details>')
        index.append(dict(title=label+' overview',href=url,context='Page',description=''))
    # Discoverable by a deliberate search, without a site-wide promotional link.
    index.append(dict(title='Giridhan case study', href='giridhan.html', context='Automation', description='ABB MOM for Metals'))
    index.append(dict(title='Playground', href='fun.html', context='Interactive 3D plant tour',
                      description='Explore a sponge iron plant, the panel room, control room and Ore Catcher game.'))
    return '''<div class="sw-header-space"></div><header class="sw-header" data-site-navigation>
<div class="sw-bar"><a href="index.html" class="global-brand" aria-label="Subtleweigh Electric home"><img src="assets/logo-mark.svg" width="35" height="40" alt=""><span>subtleweigh<small>ELECTRIC</small></span></a>
<nav class="sw-categories" aria-label="Main navigation">'''+''.join(categories)+'''</nav>
<div class="sw-tools"><button type="button" class="sw-tool" data-nav-open="search" aria-label="Search" aria-expanded="false" aria-controls="sw-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg></button><button type="button" class="sw-tool" data-nav-open="documents" aria-label="Documents" aria-expanded="false" aria-controls="sw-documents"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/></svg></button>'''+theme_control+'''<a class="button sw-contact" href="contact.html">Discuss a project</a><button type="button" class="sw-tool sw-menu-toggle" data-nav-open="mobile" aria-label="Open menu" aria-expanded="false" aria-controls="sw-mobile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button></div></div>
<div class="sw-panel" id="sw-panel" role="region" aria-label="Site navigation" hidden><div class="sw-panel-top"><span id="sw-panel-label">Explore Subtleweigh</span><button type="button" class="sw-close" data-nav-close aria-label="Close navigation">Close <span aria-hidden="true">×</span></button></div>'''+''.join(panels)+'''
<section class="sw-view lib-view" id="sw-search" data-nav-view="search" hidden>
<div class="lib-head"><label for="sw-search-input">Search Subtleweigh</label><small>Ctrl / ⌘ K</small></div>
<input id="sw-search-input" class="lib-input" type="search" placeholder="Try WS-400, pumps or ISO 9001" autocomplete="off">
<div class="lib-filters" id="search-filters"></div><p id="search-status" role="status"></p><div id="search-results"></div></section>
<section class="sw-view lib-view" id="sw-documents" data-nav-view="documents" hidden>
<div class="lib-head"><label for="doc-input">Documents</label><a href="resources.html">All resources</a></div>
<div class="lib-fields"><input id="doc-input" class="lib-input" type="search" placeholder="Search files" autocomplete="off">
<select id="doc-format" aria-label="File format"><option value="">Format</option><option>PDF</option><option>PPTX</option><option>Image</option></select></div>
<div class="lib-filters" id="doc-filters"></div>
<div class="pack"><span id="doc-status" role="status"></span><button type="button" id="clear-pack" hidden>Clear</button><button type="button" id="export-pack" disabled>Download pack</button></div>
<div id="doc-results"></div>
<nav class="lib-more" aria-label="Online resources"><a href="panels.html">Panel catalogue</a><a href="artuk.html#specifications">ArTu K ratings</a><a href="resources.html#evidence">Test evidence</a><a href="contact.html?product=Technical%20documentation">Request documentation</a></nav></section>
<nav class="sw-view sw-mobile" id="sw-mobile" data-nav-view="mobile" aria-label="Mobile navigation" hidden>'''+''.join(mobile)+'''<a class="button primary" href="contact.html">Discuss a project</a></nav></div></header><button type="button" class="sw-backdrop" data-nav-backdrop aria-label="Close navigation" tabindex="-1" hidden></button><script type="application/json" id="sw-search-index">'''+json.dumps(index).replace('<','\\u003c')+'''</script><noscript><nav class="sw-nojs" aria-label="Site pages">'''+''.join(f'<a href="{u}">{esc(l)}</a>' for l,u,_ in CATEGORIES)+'''<a href="fun.html">Playground</a><a href="resources.html">Resources</a><a href="contact.html">Contact</a></nav></noscript>'''
