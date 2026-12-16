def refine(html):
    for original, revised in (
        ("1 February–31 December 2026", "1 February 2026 to 31 December 2026"),
        ("27 April 2026–26 April 2029", "27 April 2026 to 26 April 2029"),
        ("Its project-count figure remains unconfirmed; the website does not repeat that figure.",
         "The number of projects in the profile remains unconfirmed, so the website omits that figure."),
    ):
        html = html.replace(original, revised)
    return html
