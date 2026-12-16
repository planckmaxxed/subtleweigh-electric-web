"""Build the How we deliver page with a single material-feed example."""

from html import escape
from pathlib import Path

STAGES = [
    ('requirements', 'Requirements', 'Agree the scope', 'We identify the loads, measurements and operating conditions.'),
    ('design', 'Engineering', 'Map the connections', 'We coordinate layouts, schematics, I/O lists and control sequences for review.'),
    ('build', 'Build', 'Bring the parts together', 'Our teams build the panels and develop the control software in parallel.'),
    ('testing', 'Testing', 'Verify the response', 'We check that signals, commands and indications agree across the system.'),
    ('commissioning', 'Commissioning', 'Run at site', 'We verify operation on site and hand over the records.'),
]


def hero():
    choices = ''.join(
        f'<button type="button" data-stage="{key}" data-description="{description}" '
        f'aria-pressed="{str(i == 5).lower()}"><small>0{i}</small>'
        f'<strong>{label}</strong><b>{short}</b><span>{subtitle}</span></button>'
        for i, ((key, label, subtitle, description), short) in enumerate(
            zip(STAGES, ("Scope", "Design", "Build", "Test", "Site")), 1
        )
    )
    return f'''<section class="journey" id="delivery">
    <div class="journey-inner">
      <div class="plant-row">
        <div class="plant-intro">
          <p class="j-label">How we deliver</p>
          <h1>From your process <br>to a <em>working system.</em></h1>
          <p class="j-lead">Follow a material-feed system from the first plant requirement to commissioning.</p>
          <a class="j-primary" href="#requirements">Explore the process <span aria-hidden="true">↓</span></a>
        </div>
        <figure class="plant-figure"><div class="plant-model"></div>
          <figcaption aria-live="polite"><strong>05 / Commissioning</strong> <span>{STAGES[-1][3]}</span></figcaption>
        </figure>
      </div>
      <div class="journey-steps" role="group" aria-label="Preview a delivery stage">{choices}</div>
    </div></section>'''


def heading(number, title, lead):
    return f'''<div class="j-heading"><div><p class="j-label">0{number} &nbsp; / &nbsp; {STAGES[number-1][1]}</p>
    <h2>{title}</h2></div><p class="j-lead">{lead}</p></div>'''


def controls(items, label):
    buttons = ''.join(
        f'<button type="button" aria-pressed="{str(i==1).lower()}"><small>0{i}</small>'
        f'<span>{escape(title)}</span></button>' for i, title in enumerate(items, 1)
    )
    return f'<div class="j-controls" role="group" aria-label="{label}">{buttons}</div>'


def choices(items):
    return ''.join(
        f'<div class="j-choice"><button type="button" aria-expanded="{str(i==1).lower()}" '
        f'aria-controls="{key}"><span>{escape(title)}</span><i aria-hidden="true"></i></button>'
        f'<div id="{key}"><p>{copy}</p></div></div>'
        for i, (key, title, copy) in enumerate(items, 1)
    )


def requirements():
    questions = [
        ('power-duty', 'What needs to run?', 'We check the supply, motor loads, starting duties and existing distribution equipment against the demands of the feeder.'),
        ('measurement-duty', 'What needs to be measured?', 'We define instrument ranges, accuracy and installation conditions for weighing, belt speed, process signals and energy metering.'),
        ('control-duty', 'How should it operate?', 'We agree on the feed-rate target, operating sequence, interlocks and what the operator needs to see on screen.'),
    ]
    return f'''<section class="journey" id="requirements"><div class="journey-inner">
    {heading(1, 'Define the requirement.', 'We start with the material, the plant and the people who run it. Three questions define the project scope.')}
    <div class="j-split">
      <div class="j-choices">{choices(questions)}</div>
      <figure class="plant-figure"><div class="plant-model"></div><figcaption aria-live="polite"></figcaption></figure>
    </div>
    <div class="j-foot"><span>Agreed project scope</span><div><a href="weighing.html#swc64">Weighing &amp; controllers ↗</a><a href="power.html#metering">Energy metering ↗</a></div></div>
    </div></section>'''


def build():
    branches = [
        ('Panel assembly', 'We fabricate the enclosures, fit the busbars and devices, then wire each circuit to the released drawings.'),
        ('PLC / DCS programming', 'We translate the approved sequence into controller logic, including equipment commands, permissives and interlocks.'),
        ('SCADA development', 'We build the operator screens, alarms, trends and reports around the signals in the approved I/O list.'),
    ]
    cards = ''.join(f'''<article><div class="j-art" aria-hidden="true"></div>
        <h3><small>0{i}</small>{title}</h3><p>{copy}</p></article>''' for i, (title, copy) in enumerate(branches, 1))
    return f'''<section class="journey" id="build"><div class="journey-inner">
    {heading(3, 'Build and integrate.', 'Once the design is approved, our panel builders and software engineers work in parallel. Their work comes together in one system test.')}
    <div class="j-branches">{cards}</div>
    <div class="j-foot"><a href="index.html#engineering">Explore our manufacturing facility ↗</a><a href="#testing">See the integrated test ↓</a></div>
    </div></section>'''


def testing():
    return f'''<section class="journey" id="testing"><div class="journey-inner">
    {heading(4, 'Test the complete system.', 'After electrical inspection, we test signals and commands across the equipment, controller and operator screen.')}
    <div class="j-test-menu">{controls(['Start motor', 'Simulate fault', 'Verify measurement'], 'Select a simulated factory test')}<span>Illustrative simulation</span></div>
    <div class="j-test"><noscript>We check the signal mapping, commands, interlocks, alarms and operator indications.</noscript></div>
    <div class="j-outcome"><div aria-live="polite"><h3></h3><p></p></div><button type="button" class="j-replay">Replay test ↻</button></div>
    <div class="j-foot"><span>Test records</span><span>Inspection results, functional checks and outstanding items</span></div>
    </div></section>'''


def commissioning():
    steps = [
        ('site-integration', 'Site integration', 'We check site readiness and connect the supplied equipment to the existing power, instrumentation and control systems.'),
        ('site-checks', 'Commissioning', 'We verify the installed signals and equipment response, then check the operating sequence with the plant team.'),
        ('handover', 'Handover', 'We review operation with the customer and hand over final drawings, operating information and system records.'),
        ('support', 'Ongoing support', 'We agree on a support contact and provide technical assistance for the delivered equipment and software.'),
    ]
    return f'''<section class="journey" id="commissioning"><div class="journey-inner">
    {heading(5, 'Commission and hand over.', 'We verify operation with your team and hand over the records and support contacts agreed in the project scope.')}
    <div class="j-split"><div class="j-choices">{choices(steps)}</div>
    <figure class="plant-figure"><div class="plant-model"></div><figcaption aria-live="polite"></figcaption></figure></div>
    <div class="j-enquiry"><div><h3>Tell us what your plant needs to do.</h3>
    <p>Share your process requirements, load schedule or existing system details.</p></div>
    <a class="j-primary" href="contact.html?area=Complete%20project">Discuss your project ↗</a></div>
    </div></section>'''


def content():
    design = (Path(__file__).parent / 'templates' / 'engineering-design.html').read_text()
    return hero() + requirements() + design + build() + testing() + commissioning()
