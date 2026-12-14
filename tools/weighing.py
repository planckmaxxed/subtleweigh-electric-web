"""Weighing page content, maintained separately from the shared site shell."""
from pathlib import Path

def content():
 return (Path(__file__).parent/'templates/weighing-content.html').read_text()

def enhance(page):
 text=page.read_text().replace('<body class="site-page">','<body class="site-page weighing-page">')
 if 'weighing.css' not in text:
  text=text.replace('</head>','<link rel="stylesheet" href="weighing.css?v=20261214-no-card-numbers"><script src="weighing.js?v=20261206" defer></script></head>')
 page.write_text(text)
