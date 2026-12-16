def refine(html):
    for original, revised in (
        ("1 February–31 December 2026", "1 February 2026 to 31 December 2026"),
        ("27 April 2026–26 April 2029", "27 April 2026 to 26 April 2029"),
    ):
        html = html.replace(original, revised)
    return html
