"""Automation catalogue: product scenes with the shared panel reading controller."""

from pathlib import Path

SUBNAV = '''<nav class="route-nav" aria-label="Automation sections"><div class="wrap"><a class="route-parent" href="#overview">Automation</a><a data-panel-link="overview" href="#overview">DCS</a><a href="#dcs-panels">DCS panels</a><a data-panel-link="hardware" href="#hardware">PLC &amp; I/O</a><a data-panel-link="remote-io" href="#remote-io">Remote I/O</a><a data-panel-link="scada" href="#scada">SCADA</a><a data-panel-link="configurations" href="#configurations">Control desks</a><a href="#architecture">Integration</a></div></nav>'''

PRODUCTS = [
 dict(id='overview', name='DCS', eyebrow='PROCESS AUTOMATION / DCS', title='The process.<br>Under control.', image='dcs-full-navy-studio', size=(1448,1086), kind='studio',
      alt='Illustrative three-bay DCS panel with controllers, I/O modules and terminal rows behind glazed doors',
      description='From the first field measurement to the operator’s screen, the distributed control system (DCS) coordinates your plant’s equipment.',
      tags=['Control hardware','Field interfaces','System integration'], detail_title='An assembly built<br>around your process.',
      rows=[('Control','Controllers and power supplies'),('Communication','Network equipment and system interfaces'),('Field connections','I/O, marshalling and cable terminations'),('Availability','Redundancy where the process requires it')],
      note='Hardware, redundancy and cabinet layout follow the project specification. Illustrative cabinet arrangement.',
      caption='DCS assembly · representative configuration'),
 dict(id='hardware', name='PLC & I/O', eyebrow='PLC & FIELD I/O', title='Every signal.<br>A defined role.', image='plc-io-bank-front', size=(1870,841), kind='detail',
      alt='PLC I/O modules, network equipment and organised blue and yellow field wiring',
      description='The PLC reads measurements and equipment status, checks the operating sequence and sends commands back to the field.',
      tags=['Digital & analogue signals','Logic & interlocks'], detail_title='From the I/O list<br>to the control logic.',
      rows=[('Inputs','Equipment feedback and process measurements'),('Outputs','Commands to equipment and actuators'),('Application logic','Sequences, permissives and interlocks'),('Interfaces','Drives, weighing and plant control systems')],
      note='Signal types, module quantities and communication interfaces are selected for the application.', caption='PLC I/O & field wiring'),
 dict(id='remote-io', name='REMOTE I/O', eyebrow='REMOTE I/O & MARSHALLING', title='Field signals.<br>Brought together.', image='remote-io-full-navy-studio', size=(1448,1086), kind='studio',
      alt='Two-bay remote I/O cabinet with glazed doors, I/O modules and marshalling',
      description='A remote I/O cabinet collects signals close to the equipment. A network link carries them to the PLC or DCS.',
      tags=['Field terminations','I/O modules','System link'], detail_title='A place for<br>each connection.',
      rows=[('Field side','Instrument and equipment cable terminations'),('Acquisition','I/O modules matched to the signal schedule'),('System side','Communication to the PLC or DCS'),('Arrangement','Access, segregation and spare capacity to specification')],
      note='Illustrative cabinet arrangement. Final equipment and arrangement follow the approved I/O list.', caption='Remote I/O panel · representative configuration'),
 dict(id='scada', name='SCADA', eyebrow='SCADA & OPERATOR SYSTEMS', title='The plant.<br>In view.', image='scada-control-room-clean', size=(1870,841), kind='room',
      alt='Control room with operator workstations and process displays',
      description='Operators can follow a process trend, see when an alarm occurred and check the equipment involved.',
      tags=['Process views','Alarms & trends','Reporting'], detail_title='See the process.<br>Act with context.',
      rows=[('Process displays','Flowsheets, measurements and equipment status'),('Operation','Commands and setpoints with defined permissions'),('Alarms & trends','Events and process behaviour over time'),('Reporting','Production information to the agreed scope')],
      note='Screens, alarm handling and reports are developed around the operating requirements.', caption='SCADA control room · operator workstations'),
 dict(id='configurations', name='CONTROL DESKS', eyebrow='LOCAL OPERATION', title='Control where<br>the work happens.', image='control-desk-navy-studio', size=(1774,887), kind='studio',
      alt='Full multi-section industrial control desk with pushbuttons, selectors and indication',
      description='We group controls and indicators by operating sequence, so the operator can see what is running and where control is assigned.',
      tags=['Operator consoles','Local control','Plant indication'], detail_title='A clear interface.<br>Defined priorities.',
      rows=[('Operator desks','Grouped controls for coordinated operation'),('Local control stations','Pushbuttons, selectors and indication at the equipment'),('Command selection','Local and remote control priorities'),('Integration','Connections to the agreed control system')],
      note='Control positions, indications and command priorities follow the operating philosophy.', caption='Control desk')
]

SCOPE_LINKS = {
    'overview': 'Explore DCS panels',
    'hardware': 'Trace a signal',
    'remote-io': 'Compare I/O layouts',
    'scada': 'Explore a process trend',
    'configurations': 'Explore desk functions',
}

def story(p, index):
    pid = p['id']
    target = 'dcs-panels' if pid == 'overview' else f'{pid}-details'
    heading = 'h1' if index == 1 else 'h2'
    rows = ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in p['rows'])
    loading = 'fetchpriority="high"' if index == 1 else 'loading="lazy"'
    image = f'''<figure class="au-photo au-{p['kind']}">
        <div class="au-object"><img src="assets/automation/{p['image']}.webp" width="{p['size'][0]}" height="{p['size'][1]}" alt="{p['alt']}" {loading}></div>
        </figure>'''
    tags = ''.join(f'<li>{tag}</li>' for tag in p['tags'])
    return f'''<section class="au-product" id="{pid}" aria-labelledby="{pid}-title">
      <span class="au-anchor" id="{pid}-details"></span>
      <div class="au-inner au-layout">
        <div class="au-copy">
          <p class="au-label">{p['eyebrow']}</p>
          <{heading} id="{pid}-title">{p['title'].replace('<br>', '<br> ')}</{heading}>
          <p class="au-body">{p['description']}</p>
          <ul class="au-tags">{tags}</ul>
          <div class="au-actions"><a class="au-primary" href="#{target}">{SCOPE_LINKS[pid]}</a><a class="au-link" href="contact.html?area=Automation">Discuss your project ↗</a></div>
        </div>
        {image}
      </div>
      <div class="au-inner au-details">
        <div class="au-copy">
          <a href="#{pid}" class="au-back">← {p['name']} overview</a>
          <h2 tabindex="-1">{p['detail_title'].replace('<br>', '<br> ')}</h2>
          <dl>{rows}</dl><p class="au-note">{p['note']}</p>
        </div>
        {image if pid=='configurations' else f'<div class="au-board" data-diagram="{pid}"></div>'}
      </div>
    </section>'''

def content():
    templates = Path(__file__).parent/'templates'
    chain = (templates/'automation-chain.html').read_text()
    scenes = [story(p,i) for i,p in enumerate(PRODUCTS,1)]
    scenes.insert(1, (templates/'dcs-panels.html').read_text())
    return '\n'.join(scenes) + chain + '''
<section class="panel-shared auto-delivery" id="scope"><div class="au-inner au-close">
 <div><p class="au-label">Programming, integration &amp; commissioning</p>
 <h2>From control logic<br> to plant operation.</h2>
 <p class="au-body">We test sequences and interfaces with your motors, drives and weighing systems. On site, we verify the response with your operators and hand over the project records.</p>
 <div class="au-actions"><a class="au-primary" href="contact.html?area=Automation">Discuss your process ↗</a></div>
 <p class="au-note">A process overview or I/O list is a useful starting point.</p></div>
 <div class="au-related"><p class="au-label">Related systems</p>
 <a href="panels.html"><span>Power</span>MCC &amp; drive interfaces</a>
 <a href="weighing.html"><span>Weighing</span>Measurement &amp; feed control</a>
 <a href="engineering.html#testing"><span>How we deliver</span>Testing &amp; commissioning</a></div>
</div></section>'''

def enhance(html):
    return html.replace('<body class="site-page">', '<body class="site-page automation-page">')
