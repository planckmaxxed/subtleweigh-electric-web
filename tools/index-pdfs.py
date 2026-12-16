"""Refresh checked-in search terms with Poppler when a document changes."""
import json,re,subprocess
from pathlib import Path
from catalogue import BROCHURES
root=Path(__file__).resolve().parents[1]/'dist/assets'
files={k:'downloads/weighing/'+k+'.pdf' for k in BROCHURES}
files.update(profile='downloads/company-profile.pdf',lt='downloads/lt-panel-catalogue.pdf',
             slides='downloads/ws400-preview.pdf',abb='artuk-certificate-2026.pdf',iso='downloads/iso-9001-2026-2029.pdf')
data={}
for key,path in files.items():
    pages=subprocess.check_output(['pdftotext','-layout',root/path,'-']).decode().split('\f')[:-1]
    data[key]=[' '.join(dict.fromkeys(re.findall(r'[a-z0-9]{2,}',page.lower()))) for page in pages]
Path(__file__).with_name('library-terms.json').write_text(json.dumps(data,indent=1))
