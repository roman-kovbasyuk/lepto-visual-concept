"""Save the result of convert.figma.js into src/json and list the sprites to download.

Usage: python3 tools/save_slides.py <file with the use_figma result>
The file holds the JSON array that use_figma returned (a wrapper object with a "result" key also works).
Writes src/json/<id>.json and adds the sprites to src/downloads.json:
  [{"node": "<sprite id>", "file": "src/sprites/<slide>-<n>.png"}, {"node": "<black id>", "file": "...-k.png"}]
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
raw = json.load(open(sys.argv[1]))
if isinstance(raw, dict):
    raw = raw.get('result', raw)
if isinstance(raw, str):
    raw = json.loads(raw)
os.makedirs(os.path.join(ROOT, 'src', 'json'), exist_ok=True)
os.makedirs(os.path.join(ROOT, 'src', 'sprites'), exist_ok=True)
dl_path = os.path.join(ROOT, 'src', 'downloads.json')
downloads = json.load(open(dl_path)) if os.path.exists(dl_path) else []
for d in raw:
    sid = d['id'].replace(':', '-')
    todo = []
    for n, s in enumerate(d['sprites']):
        todo.append({'node': s['id'], 'file': f'src/sprites/{sid}-{n}.png', 'w': s['w'], 'h': s['h']})
        todo.append({'node': s.pop('black'), 'file': f'src/sprites/{sid}-{n}-k.png', 'w': s['w'], 'h': s['h']})
    downloads = [x for x in downloads if not x['file'].startswith(f'src/sprites/{sid}-')] + todo
    json.dump(d, open(os.path.join(ROOT, 'src', 'json', sid + '.json'), 'w'), ensure_ascii=False)
    print(f"{d['id']}: {len(d['els'])} elements, {len(d['sprites'])} sprites" + (f", errors: {d['errors']}" if d.get('errors') else ''))
json.dump(downloads, open(dl_path, 'w'), indent=1)
missing = [x for x in downloads if not os.path.exists(os.path.join(ROOT, x['file']))]
print(f'{len(missing)} sprite files to download (see src/downloads.json)')
