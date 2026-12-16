import re


def refine(html):
    # Remove the trailing arrow while keeping the four service icons.
    return re.sub(r'(<span class="enquiry-card-go">Start a brief)\s*<svg[^>]*>.*?</svg>', r'\1', html, flags=re.S)
