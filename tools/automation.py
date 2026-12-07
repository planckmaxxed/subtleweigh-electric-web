"""Automation catalogue: product scenes with the shared panel reading controller."""

SUBNAV = '''<nav class="route-nav" aria-label="Automation sections"><div class="wrap"><a class="route-parent" href="#overview">Automation</a><a data-panel-link="overview" href="#overview">DCS</a><a data-panel-link="hardware" href="#hardware">PLC &amp; I/O</a><a data-panel-link="remote-io" href="#remote-io">Remote I/O</a><a data-panel-link="scada" href="#scada">SCADA</a><a data-panel-link="configurations" href="#configurations">Control desks</a><a href="#architecture">Integration</a></div></nav>'''

PRODUCTS = [
 dict(id='overview', name='DCS', eyebrow='PROCESS AUTOMATION / DCS ASSEMBLIES', title='The process.<br>Under control.', image='dcs-full-navy-studio', size=(1448,1086), kind='studio',
      alt='Complete three-bay DCS cabinet with glazed doors, controllers, I/O and marshalling',
      description='Controllers, communications and field interfaces in one coordinated assembly. Connected to your process, from the first measurement to the operator’s screen.',
      tags=['Control hardware','Field interfaces','System integration'], detail_title='An assembly built<br>around your process.',
      rows=[('Control','Controllers and power supplies'),('Communication','Network equipment and system interfaces'),('Field connections','I/O, marshalling and cable terminations'),('Availability','Redundancy where the process requires it')],
      note='Hardware, redundancy and cabinet layout follow the project specification. Cabinet visualisation based on supplied photographs.',
      caption='DCS assembly · representative configuration'),
 dict(id='hardware', name='PLC & I/O', eyebrow='PLC & FIELD I/O', title='Every signal.<br>A defined role.', image='plc-io-bank-front', size=(1870,841), kind='detail',
      alt='PLC I/O modules, network equipment and organised blue and yellow field wiring',
      description='Bring equipment signals into the control system. I/O selection and application logic follow your equipment list, operating sequences and interlocks.',
      tags=['Digital & analogue signals','Logic & interlocks'], detail_title='From the I/O list<br>to the control logic.',
      rows=[('Inputs','Equipment feedback and process measurements'),('Outputs','Commands to equipment and actuators'),('Application logic','Sequences, permissives and interlocks'),('Interfaces','Drives, weighing and plant control systems')],
      note='Signal types, module quantities and communication interfaces are selected for the application.', caption='PLC I/O & field wiring'),
 dict(id='remote-io', name='REMOTE I/O', eyebrow='REMOTE I/O & MARSHALLING', title='Field signals.<br>Brought together.', image='remote-io-full-navy-studio', size=(1448,1086), kind='studio',
      alt='Full-height two-bay remote I/O cabinet with glass doors, I/O modules and marshalling terminals',
      description='An organised interface between field instruments and the control system. Remote I/O and marshalling bring signal connections together in a dedicated cabinet.',
      tags=['Field terminations','I/O modules','System link'], detail_title='A place for<br>each connection.',
      rows=[('Field side','Instrument and equipment cable terminations'),('Acquisition','I/O modules matched to the signal schedule'),('System side','Communication to the PLC or DCS'),('Arrangement','Access, segregation and spare capacity to specification')],
      note='Cabinet visualisation based on supplied photographs. Final equipment and arrangement follow the approved I/O list.', caption='Remote I/O panel · representative configuration'),
 dict(id='scada', name='SCADA', eyebrow='SCADA & OPERATOR SYSTEMS', title='The plant.<br>In view.', image='scada-control-room-clean', size=(1870,841), kind='room',
      alt='Control room with operator workstations and process displays',
      description='Process values, equipment status and controls come together at the operator’s desk. Screens organised around the way the plant is run.',
      tags=['Process views','Alarms & trends','Reporting'], detail_title='See the process.<br>Act with context.',
      rows=[('Process displays','Flowsheets, measurements and equipment status'),('Operation','Commands and setpoints with defined permissions'),('Alarms & trends','Events and process behaviour over time'),('Reporting','Production information to the agreed scope')],
      note='Screens, alarm handling and reports are developed around the operating requirements.', caption='SCADA control room · operator workstations'),
 dict(id='configurations', name='CONTROL DESKS', eyebrow='LOCAL OPERATION', title='Control where<br>the work happens.', image='control-desk-navy-studio', size=(1774,887), kind='studio desk',
      alt='Full multi-section industrial control desk with pushbuttons, selectors and indication',
      description='Operator desks bring plant controls and indication within reach. An interface arranged around the equipment and the operator’s working sequence.',
      tags=['Operator consoles','Local control','Plant indication'], detail_title='A clear interface.<br>Defined priorities.',
      rows=[('Operator desks','Grouped controls for coordinated operation'),('Local control stations','Pushbuttons, selectors and indication at the equipment'),('Command selection','Local and remote control priorities'),('Integration','Connections to the agreed control system')],
      note='Control positions, indications and command priorities follow the operating philosophy.', caption='Control desk')
]

def story(p, index):
    pid=p['id']; heading='h1' if index==1 else 'h2'
    tags=''.join(f'<span>{t}</span>' for t in p['tags'])
    rows=''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in p['rows'])
    loading='fetchpriority="high"' if index==1 else 'loading="lazy"'
    return f'''<section class="panel-story auto-{p['kind'].replace(' ', ' auto-')}" data-panel="{pid}" id="{pid}" aria-labelledby="{pid}-title">
 <div class="panel-scene"><div class="auto-art"><img class="panel-image" src="assets/automation/{p['image']}.webp" width="{p['size'][0]}" height="{p['size'][1]}" alt="{p['alt']}" {loading}></div>
  <div class="scene-caption"><span class="scene-product">0{index} / 05 · {p['name']}</span><div class="scene-steps"><a data-step="intro" href="#{pid}" aria-current="step">Overview</a><span></span><a data-step="details" href="#{pid}-details">Inside the scope</a></div><div class="scene-progress"><i></i></div><small>{p['caption']}</small></div>
 </div>
 <div class="panel-content wrap">
  <div class="panel-intro" data-reading-step="intro"><p class="eyebrow">{p['eyebrow']}</p><{heading} id="{pid}-title">{p['title']}</{heading}><p class="panel-description">{p['description']}</p><div class="panel-highlights">{tags}</div><div class="actions"><a class="panel-enquire" href="#{pid}-details">Explore the scope <span aria-hidden="true">↓</span></a><a class="panel-enquire secondary" href="contact.html?area=Automation">Discuss your project ↗</a></div></div>
  <div class="panel-technical" id="{pid}-details" data-reading-step="details"><p class="eyebrow">{p['name']} / INSIDE THE SCOPE</p><h2>{p['detail_title']}</h2><dl class="auto-facts">{rows}</dl><p class="panel-spec-note">{p['note']}</p></div>
 </div>
</section>'''

def content():
    return '\n'.join(story(p,i) for i,p in enumerate(PRODUCTS,1)) + '''
<section class="panel-shared auto-system" id="architecture" aria-labelledby="chain-title"><div class="wrap">
 <div class="auto-system-heading"><div><p class="eyebrow">THE CONTROL CHAIN</p><h2 id="chain-title">One connected system.</h2></div><p>Measurements reach the controller. Logic coordinates the equipment. Operators see the result and issue commands.</p></div>
 <ol class="auto-chain"><li><span>01 / MEASURE</span><h3>Field instruments</h3><p>Level, pressure, flow,<br>load, speed and position.</p></li><li><span>02 / CONNECT</span><h3>I/O &amp; marshalling</h3><p>Field terminations.<br>Local or remote acquisition.</p></li><li><span>03 / CONTROL</span><h3>PLC / DCS</h3><p>Sequences, interlocks,<br>permissives and setpoints.</p></li><li><span>04 / OPERATE</span><h3>HMI / SCADA</h3><p>Process views, alarms,<br>trends and reporting.</p></li></ol>
 <div class="auto-return"><span aria-hidden="true">↶</span><p><strong>Commands return to the process.</strong> Controller → I/O or drive interface → drives and actuators → field feedback.</p></div>
 <p class="auto-footnote">Functional architecture. Signal types, communication links and operating priorities are defined for each application.</p>
</div></section>
<section class="panel-shared auto-delivery" id="scope"><div class="wrap"><div class="auto-system-heading"><div><p class="eyebrow">PROGRAMMING, INTEGRATION &amp; COMMISSIONING</p><h2>From control logic<br>to plant operation.</h2></div><p>Coordinate the software with motor control, drives and weighing. Verify the agreed sequences and interfaces, then support commissioning and handover.</p></div>
<div class="auto-delivery-links"><a href="panels.html"><span>POWER</span>MCC &amp; drive interfaces ↗</a><a href="weighing.html"><span>WEIGHING</span>Measurement &amp; feed control ↗</a><a href="engineering.html"><span>ENGINEERING &amp; DELIVERY</span>Design through commissioning ↗</a></div><div class="actions"><a class="button primary" href="contact.html?area=Automation">Discuss your process ↗</a><p>Bring a process overview, I/O list and existing system details.</p></div></div></section>'''

def enhance(html):
    return html.replace('<body class="site-page">', '<body class="site-page automation-page">').replace('</head>', '<link rel="stylesheet" href="automation.css?v=20261206-panel-stories"><script src="automation.js?v=20261206-panel-stories" type="module"></script></head>')
