"""Describe the published site at its production URLs, including in local builds."""
from html import escape
from html.parser import HTMLParser
import json
from xml.etree import ElementTree as ET

HOME = 'https://subtleweighelectric.com/'
BRAND = 'Subtleweigh Electric'


def company_graph():
    organization = {
        '@type': 'Organization', '@id': HOME + '#organization',
        'name': BRAND, 'legalName': 'Subtleweigh Electric (India) Pvt. Ltd.',
        'url': HOME, 'logo': HOME + 'assets/logo.svg',
        'email': 'info@subtleweighelectric.com',
        'address': {
            '@type': 'PostalAddress',
            'streetAddress': 'Beraberi, Shikherbagan, Sir Ramesh Mitra Road, P.S. Airport, P.O. Gopalpur',
            'addressLocality': 'Kolkata', 'addressRegion': 'West Bengal',
            'postalCode': '700136', 'addressCountry': 'IN',
        },
        'sameAs': ['https://www.linkedin.com/company/subtleweigh-electric-india-pvt-ltd-manufacturing/'],
    }
    website = {
        '@type': 'WebSite', '@id': HOME + '#website',
        'name': BRAND, 'url': HOME, 'publisher': {'@id': organization['@id']},
    }
    return {'@context': 'https://schema.org', '@graph': [organization, website]}


class Head(HTMLParser):
    title = ''
    description = ''
    in_title = False

    def handle_starttag(self, tag, attrs):
        if tag == 'title':
            self.in_title = True
        if tag == 'meta' and dict(attrs).get('name') == 'description':
            self.description = dict(attrs)['content']

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def publish(root):
    sitemap = ET.Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
    for page in sorted(root.glob('*.html')):
        home = page.name == 'index.html'
        url = HOME if home else HOME + page.stem
        ET.SubElement(ET.SubElement(sitemap, 'url'), 'loc').text = url
        html = page.read_text()
        head = Head()
        head.feed(html.split('</head>', 1)[0])
        if not head.title or not head.description:
            raise ValueError(f'Missing title or description in {page.name}')
        tags = [f'<link rel="canonical" href="{url}">']
        properties = {
            'site_name': BRAND, 'type': 'website', 'url': url,
            'title': head.title, 'description': head.description,
            'image': HOME + 'assets/home/hero-all.webp',
            'image:alt': 'Subtleweigh Electric weighing equipment, control systems and electrical panels',
        }
        for key, value in properties.items():
            tags.append(f'<meta property="og:{key}" content="{escape(value)}">')
        if home:
            data = json.dumps(company_graph(), ensure_ascii=False, separators=(',', ':'))
            tags.append(f'<script type="application/ld+json">{data}</script>')
        page.write_text(html.replace('</head>', '\n'.join(tags) + '\n</head>', 1))

    ET.indent(sitemap)
    ET.ElementTree(sitemap).write(root / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
    (root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {HOME}sitemap.xml\n')
