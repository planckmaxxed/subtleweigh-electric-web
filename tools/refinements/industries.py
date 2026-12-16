def refine(html):
    for original, revised in (
        ("feed-rate stability", "feed rate stability"),
        ("control-system interfaces", "control system interfaces"),
        ("captive-power contexts are also listed for multiple steel projects", "several steel projects also list captive power generation"),
        ("Define material-feed duty", "Define the material feed duty"),
        ("cement and power-plant contexts", "cement and power plants"),
        ("not a complete-plant supply claim", "without implying that Subtleweigh supplied the entire plant"),
    ):
        html = html.replace(original, revised)
    return html
