"""Check that every sprite in src/downloads.json exists and that each white/black pair has the same size.

Usage: python3 tools/check_sprites.py
"""
import json, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bad = 0
for x in json.load(open(os.path.join(ROOT, 'src', 'downloads.json'))):
    p = os.path.join(ROOT, x['file'])
    if not os.path.exists(p):
        print('missing:', x['file'], 'node', x['node']); bad += 1; continue
    if p.endswith('-k.png'):
        w = p[:-6] + '.png'
        if os.path.exists(w) and Image.open(w).size != Image.open(p).size:
            print('size mismatch:', x['file'], Image.open(w).size, Image.open(p).size); bad += 1
print('ok' if not bad else f'{bad} problems')
