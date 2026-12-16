"""Profile material. Keep typical duties separate from documented references."""

PRODUCTS = {
 'WS-400':'ws400.html','SWC-64':'swc64.html','Belt weigher':'bw.html',
 'Level measurement':'blms.html','Loss-in-weight feeder':'liw.html',
 'SCADA':'automation.html#scada','DCS':'automation.html#overview',
 'PLC':'automation.html#hardware','Remote I/O':'automation.html#remote-io',
 'Metering':'power.html#metering','Busbars':'panels.html#busbars',
 **{key:'panels.html#'+key.lower() for key in ('APFC','VFD','MCC','PCC')},
}

GUIDES = {
'dri':('DRI and sponge iron','A steady mix of ore and coal keeps the kiln running consistently. The feed system must also respond when a downstream conveyor stops.',[
 ('Raw material handling','Measure each stream and adjust the belt speed to hold the recipe. Conveyor interlocks stop upstream feed if transfer is interrupted.','WS-400|SWC-64|PLC'),
 ('Kiln and cooler','Coordinate kiln and cooler drives with fan speed and temperature readings.','VFD|DCS'),
 ('Product handling','Sequence screens, magnetic separators and conveyors from the motor control centre.','MCC|PLC'),
 ('Plant utilities','Distribute power, correct power factor and track trips and production from the control room.','PCC|APFC|SCADA')]),
'pellet':('Pelletising and beneficiation','Ore moves through grinding, transfer and blending before pellet formation. Operators need to see how much material arrives and keep additives in proportion.',[
 ('Grinding and transfer','Track ore throughput on the conveyor and match feed to mill demand.','Belt weigher|WS-400'),
 ('Blending','Control the addition of fine powders by measuring the change in hopper weight.','Loss-in-weight feeder|SWC-64'),
 ('Pellet formation','Coordinate disc and conveyor speeds and alert operators to transfer interruptions.','VFD|SCADA')]),
'rolling':('Casting, rolling and wire rod','A speed mismatch between mill stands can buckle the bar or distort its section. The drives need to stay in step as the load changes.',[
 ('Continuous casting','Size withdrawal and straightening drives for the duty and plan enclosure protection around radiant heat and scale.','VFD|MCC'),
 ('Rolling stands','Coordinate drive speeds as the bar enters each stand. Check the distribution and busbars against cyclic loads.','VFD|PCC|Busbars'),
 ('Wire rod','Synchronise the laying head with the cooling conveyor as rod speed changes.','PLC|VFD'),
 ('Power quality','Consider thyristor switching for rapid swings in reactive demand. Review harmonics before selecting compensation.','APFC|Metering')]),
'power-generation':('Power generation','A single auxiliary trip can stop a captive plant. Essential pumps and fans need a defined supply changeover sequence and clear feedback to the control room.',[
 ('Station auxiliaries','Group feed pumps, fans, cooling water and lubrication systems by motor duty and protection needs.','MCC|VFD'),
 ('Essential supplies','Define how the automatic transfer switch (ATS) changes sources and how operators confirm the active supply.','PCC|PLC'),
 ('Energy monitoring','Bring feeder measurements and trip information into the plant control system.','Metering|SCADA')]),
'cement':('Cement','Changes in limestone or additive flow affect the raw mix. Measuring each stream gives operators a way to correct the proportions before grinding.',[
 ('Raw mix','Set each weighfeeder to its share of the recipe and compare actual rates with the target.','WS-400|SWC-64'),
 ('Kiln auxiliaries','Control fan speeds and sequence the conveyors that move material between stages.','VFD|MCC'),
 ('Storage and dispatch','Track silo levels and outgoing tonnage alongside conveyor status.','Level measurement|Belt weigher|SCADA')]),
'water':('Water and environment','A cooling circuit needs steady flow when a pump stops. Duty and standby pumps can alternate automatically, with dry-run protection and remote status for unmanned stations.',[
 ('Pump house','Rotate lead and standby pumps to share running hours. Use level and flow signals to protect against dry running.','MCC|PLC|VFD'),
 ('Water treatment','Coordinate dosing with measured flow and tank levels. Raise an alarm when the process moves outside its operating limits.','DCS|PLC'),
 ('Remote stations','Bring pump status, trips and flow readings back to the control room so operators can identify where a callout is needed.','Remote I/O|SCADA')])
}

def trigger(key,label):
    return f'<button class="guide-link" type="button" data-guide="{key}">{label}</button>'

def dialog(key,label,title,body):
    return f'''<dialog class="lib-dialog guide" id="guide-{key}" aria-labelledby="heading-{key}">
    <div class="lib-bar"><span>{label}</span><button type="button" data-dismiss>Close ×</button></div>
    <div class="guide-body"><h2 id="heading-{key}">{title}</h2>{body}</div></dialog>'''

def application(key):
    title,_,rows=GUIDES[key]
    body=''
    for area,duty,links in rows:
        products=''.join(f'<a href="{PRODUCTS[p]}">{p}</a>' for p in links.split('|'))
        body+=f'<article><h3>{area}</h3><div><p>{duty}</p><div class="guide-products">{products}</div></div></article>'
    return dialog(key,'Typical applications',title,body)

def manufacture():
    return dialog('build','Manufacturing','From sheet metal to a wired lineup','''
    <p>Around 90 people work in fabrication, assembly, wiring and testing. The facility includes 10,000 sq ft for CNC work, 6,000 sq ft for finishing and 12,000 sq ft for electrical assembly.</p>
    <img loading="lazy" src="assets/site/profile/cnc.jpg" alt="Amada machines on the fabrication floor">
    <table><caption>Amada equipment and capacity per eight-hour shift</caption>
    <thead><tr><th>Operation</th><th>Model</th><th>Year</th><th>Tonnes</th></tr></thead><tbody>
    <tr><td>Laser cutting</td><td>LC-1212 A3NT</td><td>2006</td><td>4</td></tr>
    <tr><td>Punching</td><td>ARIES 255</td><td>2006</td><td>3</td></tr>
    <tr><td>Punching</td><td>AE2510-NT</td><td>2021</td><td>5</td></tr>
    <tr><td>Bending</td><td>RG 80</td><td>2006</td><td>3</td></tr>
    <tr><td>Bending</td><td>HRB-1003</td><td>2021</td><td>5</td></tr></tbody></table>
    <article><h3>Surface treatment</h3><p>The nine-tank line cleans, degreases, removes rust, phosphates and passivates the steel before powder coating. The team checks film thickness and adhesion.</p></article>
    <img loading="lazy" src="assets/site/profile/pretreatment.jpg" alt="Surface preparation tanks">
    <article><h3>Parallel assembly</h3><p>Teams assemble several lineups at once. They prepare busbars to the drawings, label the wiring and check each termination before testing.</p></article>
    <a href="engineering.html#testing">See how we test the assembly</a>''')

def testing():
    return dialog('testing','Quality checks','Before dispatch','''
    <article><h3>Wiring and insulation</h3><p>Check continuity and polarity against the schematic. Record insulation resistance and the applicable dielectric test results.</p></article>
    <article><h3>Functional checks</h3><p>Run the control sequence, exercise interlocks and confirm indications. For withdrawable feeders, check mechanical travel and interlocking in each position.</p></article>
    <article><h3>Paint quality</h3><p>Check coating thickness and adhesion on the finished surfaces.</p></article>
    <img loading="lazy" src="assets/site/profile/lab.jpg" alt="Coating test equipment in the paint laboratory">
    <article><h3>Design verification</h3><p>Short-circuit, temperature-rise and enclosure protection evidence depends on the assembly design. The IP65 report covers a junction box only.</p></article>
    <a href="resources.html#evidence">Review available test evidence</a>''')

def refine(name,s):
    dialogs=''
    profile='<a download href="assets/downloads/company-profile.pdf">Company profile</a>'
    catalogue='<a download href="assets/downloads/lt-panel-catalogue.pdf">LT catalogue</a>'
    footer='<a href="resources.html">Resources</a>'
    if footer in s.split('</main>')[-1]:
        before,_,after=s.rpartition(footer)
        s=before+profile+footer+after
    if name=='index':
        s=s.replace('href="industries.html#cement">Cement</a>','href="industries.html#cement">Cement</a>\n<a href="industries.html#water">Water</a>')
        s=s.replace('Explore industries &amp; projects</a>', 'Explore industries &amp; projects</a>'+profile.replace('<a ','<a class="text-link" '))
    if name=='company':
        s=s.replace('Meet the company</a>', 'Meet the company</a>'+profile.replace('<a ','<a class="co-link" '))
        s=s.replace('We design the electronics and firmware behind our SWC-64 weighing controller and signal acquisition systems.', 'We develop SWC-64 weighing controllers, signal acquisition systems, HMIs and power monitors.')
        s=s.replace('What we do in-house.</h2>', 'What we do in-house.</h2>'+trigger('build','Manufacturing facilities'))
        dialogs+=manufacture()
    if name=='contact':
        s=s.replace('</address></aside>', '</address>'+profile+'</aside>')
    if name=='industries':
        dialogs+=''.join(application(key) for key in GUIDES)
    if name=='engineering':
        s=s.replace('Explore our manufacturing facility</a>', 'Explore our manufacturing facility</a>'+trigger('build','Machines and capacity')).replace('<span>Test records</span>',trigger('testing','Routine checks'))
        dialogs+=manufacture()+testing()
    if name=='power':
        s=s.replace('Panel catalogue</a>','Explore panels</a>'+catalogue.replace('<a ','<a class="pw-link" '),1)
    if name=='panels':
        s=s.replace('<a href="resources.html#power">Downloads</a>',catalogue+'<a href="resources.html#power">Downloads</a>')
        s=s.replace('Contactor switching for general applications; thyristor switching for rapidly changing loads.', 'Contactors suit gradual changes. Thyristors switch faster for rolling mills, welding, cranes and presses.')
        s=s.replace('Factory-wired and pre-programmed drive panels, with communication options selected for your plant’s control system.', 'On dosing lines, the SWC-64 measures material flow and sends a speed setpoint to the drive.')
        s=s.replace('Standardised feeder modules, starter arrangements and protection are selected for your motors and operating philosophy.', 'Motor duty determines starter and protection settings. Feeder modules allow access for maintenance.')
        s=s.replace('Prepared mating faces, alignment and controlled tightening keep the connection part of the design.', 'Prepare and align joint faces, check tightening torque, mark fasteners and fit insulating sleeves where specified.')
    if name=='automation':
        s=s.replace('We group controllers, power supplies and network switches by function. Labelled terminals help technicians trace each field signal to its I/O channel.', 'Controllers can be redundant where uptime demands it. Labelled terminals let technicians trace field signals to each I/O channel.')
        s=s.replace('Signal types, module quantities and communication interfaces are selected for the application.', 'Numbered ferrules let technicians trace each wire back to the PLC schematic.')
        s=s.replace('Screens, alarm handling and reports are developed around the operating requirements.', 'Operators can trace alarms against process trends and review production reports by shift.')
    return s.replace('</body>',dialogs+'</body>')
