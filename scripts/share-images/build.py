#!/usr/bin/env python3
"""
Builds the link-preview and app icons in public/ from the brand logo:
  og-image.png          1200x630  shown when the site is shared (SMS, Facebook, Slack...)
  apple-touch-icon.png  180x180   iPhone home screen + iMessage fallback
  icon-192.png / icon-512.png     Android home screen (site.webmanifest)
  favicon-48.png        48x48     browsers/search results that don't use the SVG favicon

Needs Google Chrome (headless) and macOS `sips`. Run from the repo root:
  python3 scripts/share-images/build.py
Re-run after changing the logo, colors, phone or tagline below.
"""
import pathlib, re, subprocess, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
FONT = (ROOT / 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2').as_uri()

ESPRESSO, ORANGE, LIGHT = '#332d29', '#ff6600', '#f8f7f7'
TAGLINE = 'Licensed electrical contractor · Northwest Tucson, AZ'
DETAILS = '(520) 261-0770 &nbsp;·&nbsp; ROC #369332'

svg = (ROOT / 'src/assets/brand/loop_logo_horizontal.svg').read_text()
paths = re.findall(r'<path class="cls-(\d)" d="([^"]+)"/>', svg)
LOOP = ''.join(f'<path d="{d}"/>' for c, d in paths if c == '1')
ELECTRIC = ''.join(f'<path d="{d}"/>' for c, d in paths if c == '2')

def page(w, h, body):
    return f'''<!doctype html><meta charset="utf-8"><style>
@font-face {{ font-family: Archivo; src: url({FONT}) format('woff2'); font-weight: 100 900; }}
html, body {{ margin: 0; width: {w}px; height: {h}px; overflow: hidden; background: {ESPRESSO}; }}
body {{ font-family: Archivo, sans-serif; color: {LIGHT}; }}
</style>{body}'''

OG = page(1200, 630, f'''
<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:44px;padding-bottom:18px">
  <svg viewBox="138 207 676 157" width="820" role="img">
    <g fill="{LIGHT}">{LOOP}</g><g fill="{ORANGE}">{ELECTRIC}</g>
  </svg>
  <div style="text-align:center">
    <div style="font-size:42px;font-weight:800;letter-spacing:-0.01em">{TAGLINE}</div>
    <div style="margin-top:18px;font-size:34px;font-weight:600;color:{ORANGE}">{DETAILS}</div>
  </div>
</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:18px;background:{ORANGE}"></div>''')

# Square icon: orange "loop" on espresso, full bleed (iOS/Android round the corners themselves).
ICON = page(1024, 1024, f'''
<svg viewBox="138 207 314 157" style="position:absolute;left:112px;top:112px;width:800px;height:800px">
  <g fill="{ORANGE}">{LOOP}</g>
</svg>''')

def shoot(html, w, h, out):
    with tempfile.TemporaryDirectory() as d:
        src = pathlib.Path(d) / 'page.html'
        src.write_text(html)
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars',
                        '--force-device-scale-factor=1', f'--window-size={w},{h}',
                        f'--screenshot={out}', src.as_uri()], check=True, capture_output=True)

pub = ROOT / 'public'
shoot(OG, 1200, 630, pub / 'og-image.png')
big = pub / 'icon-512.png'
shoot(ICON, 1024, 1024, big)
for size, name in [(180, 'apple-touch-icon.png'), (192, 'icon-192.png'), (48, 'favicon-48.png'), (512, 'icon-512.png')]:
    subprocess.run(['sips', '-z', str(size), str(size), str(big), '--out', str(pub / name)], check=True, capture_output=True)
print('wrote og-image.png, apple-touch-icon.png, icon-192.png, icon-512.png, favicon-48.png')
