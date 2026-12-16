import re


def refine(html):
    html, count = re.subn(r'<p class="section-copy">[^<]+</p>', '', html)
    assert count == 4, 'Expected the four WS-400 introductions'
    # Keep the conditions of use next to the actual capacity data.
    html = html.replace(
        'The brochure lists these maximum feed rates. Actual capacity depends on material density, belt loading and configuration.',
        'The WS-400 brochure lists these maximum feed rates. Values depend on material properties, configuration and operating conditions. Material density and belt loading affect actual capacity.'
    )
    return html.replace('head–tail distance', 'distance between the head and tail pulleys').replace(
        'Head–tail centre distance', 'Centre distance between head and tail pulleys'
    )
