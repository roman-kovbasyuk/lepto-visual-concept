"""Write the slide order from frames.figma.js into deck.config.json.

Usage: python3 tools/init_config.py <file with the frames.figma.js result> <figma file key>
Keeps the opening and thank-you entries. Replaces the Figma frame entries with the order from Figma.
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = json.load(open(sys.argv[1]))
if isinstance(raw, dict) and 'result' in raw and 'sections' not in raw:
    raw = raw['result']
if isinstance(raw, str):
    raw = json.loads(raw)
p = os.path.join(ROOT, 'deck.config.json')
cfg = json.load(open(p))
first = [s for s in cfg['sections'] if s['name'] == 'Intro']
last = [s for s in cfg['sections'] if s['name'] == 'Thank you']
body = [{'name': s['name'], 'slides': [f['id'] for f in s['frames']]} for s in raw['sections']]
cfg['sections'] = first + body + last
cfg['figma'] = {'fileKey': sys.argv[2] if len(sys.argv) > 2 else cfg.get('figma', {}).get('fileKey', ''), 'page': raw['page']['id']}
json.dump(cfg, open(p, 'w'), indent=2, ensure_ascii=False)
n = sum(len(s['slides']) for s in body)
print(f"{n} frames in {len(body)} sections from page '{raw['page']['name']}'")
for s in raw['sections']:
    print(f"  {s['name']}: {len(s['frames'])}")
if raw.get('skipped'):
    print(f"{len(raw['skipped'])} frames are not 1920x1080 and are not in the deck:")
    for f in raw['skipped']:
        print(f"  {f['id']} {f['name']} ({f['w']}x{f['h']})")
ids = [i for s in body for i in s['slides']]
print('IDS', json.dumps(ids))
