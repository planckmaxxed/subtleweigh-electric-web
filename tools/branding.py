"""Prepare website framing from the unmodified official SW symbol."""
from pathlib import Path
import re

SOURCE=Path(__file__).resolve().parent/'brand/logo.svg'

def prepare_brand_assets(destination):
 source=SOURCE.read_bytes()
 (destination/'logo.svg').write_bytes(source)
 # All painted elements remain unchanged. These viewBoxes remove excess canvas;
 # the artwork lies within x=104..680, y=79..742 after its existing translation.
 def framed(filename,viewbox,width,height):
  svg=source.decode()
  svg=re.sub(r'viewBox="[^"]+"',f'viewBox="{viewbox}"',svg,count=1)
  svg=re.sub(r'width="1080"',f'width="{width}"',svg,count=1)
  svg=re.sub(r'height="1080"',f'height="{height}"',svg,count=1)
  (destination/filename).write_text(svg)
 framed('logo-mark.svg','96 70 592 680',592,680)
 framed('favicon.svg','48 70 688 688',688,688)
