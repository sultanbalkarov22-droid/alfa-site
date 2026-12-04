from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET
import json
import subprocess

root = Path(__file__).resolve().parents[1]
# Optional explicit path supports checking the deployment before copying files.
import sys
if len(sys.argv)>1:
    root = Path(sys.argv[1]).resolve()

class Check(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.references = []
        self.script = False
        self.jsonld = []
        self.csp = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids, f"Duplicate ID: {a['id']}"
            self.ids.add(a['id'])
        if tag == 'meta' and a.get('http-equiv') == 'Content-Security-Policy':
            self.csp = a.get('content')
        assert tag not in ('form','input','textarea','iframe'), f"Unwanted data-collecting or embedded tag: {tag}"
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.script=True
        if a.get('target') == '_blank':
            assert {'noopener','noreferrer'} <= set(a.get('rel','').split()), a
        for key in ('href','src','poster'):
            if a.get(key):
                self.references.append(a[key])
        for url in a.get('srcset','').split(','):
            if url.strip():
                self.references.append(url.strip().split()[0])
    def handle_endtag(self, tag):
        if tag == 'script':
            self.script=False
    def handle_data(self, data):
        if self.script:
            self.jsonld.append(data)
    def verify(self, file):
        assert self.csp and "form-action 'none'" in self.csp, file
        for ref in self.references:
            u=urlsplit(ref)
            if u.scheme or u.netloc:
                continue
            if u.path and not u.path.startswith('/'):
                assert (file.parent/unquote(u.path)).is_file(), f"Missing: {ref}"
            if not u.path and u.fragment:
                assert u.fragment in self.ids, f"Unknown anchor: {ref}"
        if self.jsonld:
            for data in self.jsonld:
                json.loads(data)

for file in [root/name for name in ('index.html','privacy.html','operator.html','terms.html','cookies.html')]:
    html=file.read_text(encoding='utf-8')
    p=Check()
    p.feed(html)
    p.verify(file)
index=(root/'index.html').read_text(encoding='utf-8')
js=(root/'script.js').read_text(encoding='utf-8')
assert 'https://wa.me/79674257979' in index
assert '?text=' not in index+js
assert 'privacy.html' in index
assert all(x not in index for x in ('071300879903','314072534200036','Балкаров Алим Валерьевич'))
operator=(root/'operator.html').read_text(encoding='utf-8')
assert all(x in operator for x in ('071300879903','314072534200036','Балкаров Алим Валерьевич'))
assert all('./'+x in index for x in ('operator.html','terms.html','privacy.html','cookies.html','cookie.js','cookie.css'))
cookie=(root/'cookie.js').read_text(encoding='utf-8')
assert all(x not in cookie for x in ('document.cookie','fetch(','XMLHttpRequest','sendBeacon'))
assert 'alfa_privacy_notice_v1' in cookie and 'alfa_privacy_notice_v1' in (root/'cookies.html').read_text(encoding='utf-8')
subprocess.run(['node',str(root/'tests/check_cookie.js')],cwd=root,check=True)
assert 'sitemap.xml' in (root/'robots.txt').read_text(encoding='utf-8')
ET.parse(root/'sitemap.xml')
print('HTML, resources, links, privacy, WhatsApp and sitemap: passed')
