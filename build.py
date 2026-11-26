"""Build deck-data.js from deck.config.json, Figma layout JSON and sprite PNGs.

Usage:  python3 build.py
Reads:  deck.config.json, src/json/<id>.json, src/sprites/<id>-<n>.png (+ <id>-<n>-k.png, the black twin)
Writes: media/s/<id>-<k>.webp, deck-data.js, favicon.svg (when the config has no favicon)
Config reference: references/config.md in the figma-web-deck skill.
"""
import json, os, re
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC, OUT = os.path.join(ROOT, 'src'), os.path.join(ROOT, 'media', 's')
os.makedirs(OUT, exist_ok=True)
CFG = json.load(open(os.path.join(ROOT, 'deck.config.json')))
SCALE = CFG.get('scale', 1.5)
FONT_MAP = CFG.get('fontMap', {})
TEXT_FIX = [tuple(p) for p in CFG.get('textFix', [])]
OPT = CFG.get('slideOptions', {})
problems, unknown_fonts = [], set()
KNOWN = set(FONT_MAP.values()) | {f['family'] for f in CFG.get('fonts', [])}


def opt(fid, key, default=None):
    return OPT.get(fid, {}).get(key, default)


def fix_text(el):
    for s in el['s']:
        for a, b in TEXT_FIX:
            s['t'] = s['t'].replace(a, b)
        fam = FONT_MAP.get(s['f'], s['f'])
        if fam not in KNOWN:
            unknown_fonts.add(s['f'])
        s['f'] = fam
        if s.get('co', 1) == 1:
            s.pop('co', None)
        for k in ('it', 'tc', 'td'):
            if not s.get(k):
                s.pop(k, None)
    return el


def headline_of(els, fallback):
    """Slide title for the rail, footer and overview: the first big text near the top, else the frame name."""
    for e in els:
        if e['k'] == 't' and e['s'] and e['s'][0]['sz'] >= 48 and -5 < e['y'] < 400:
            t = ' '.join(''.join(g['t'] for g in e['s']).split())
            if len(t) > 3 and not t.replace('%', '').replace('+', '').strip().isdigit():
                t = t.split('. ')[0].split(': ')[0]
                t = t[:1].upper() + t[1:].lower() if t.isupper() else t
                return (t[:44] + '…') if len(t) > 45 else t
    return fallback


def title_of(name):
    return re.sub(r'^\d+(\.\d+)*\s*', '', name).strip() or name


def load(fid):
    p = os.path.join(SRC, 'json', fid.replace(':', '-') + '.json')
    if not os.path.exists(p):
        problems.append(f'missing json for {fid}: convert this frame first')
        return None
    return json.load(open(p))


def matte(white_path, black_path):
    """Recover RGBA from the same sprite rendered on white and on black."""
    import numpy as np
    W = np.asarray(Image.open(white_path).convert('RGB'), dtype=np.float32)
    K = np.asarray(Image.open(black_path).convert('RGB'), dtype=np.float32)
    if W.shape != K.shape:
        raise OSError(f'size mismatch {W.shape} {K.shape}')
    a = np.clip(1.0 - (W - K).mean(axis=2) / 255.0, 0, 1)
    c = np.where(a[..., None] > 1e-3, K / np.maximum(a[..., None], 1e-3), 0)
    return Image.fromarray(np.dstack([np.clip(c, 0, 255), a * 255]).round().astype(np.uint8))


sprite_cache = {}


def sprite(fid, n):
    k = (fid, n)
    if k not in sprite_cache:
        p = os.path.join(SRC, 'sprites', f"{fid.replace(':', '-')}-{n}.png")
        pk = p[:-4] + '-k.png'
        try:
            if os.path.exists(p) and os.path.exists(pk) and not opt(fid, 'noMatte'):
                sprite_cache[k] = matte(p, pk)
            else:
                sprite_cache[k] = Image.open(p).convert('RGBA') if os.path.exists(p) else None
        except OSError as e:
            problems.append(f'{p}: {e}')
            sprite_cache[k] = None
    return sprite_cache[k]


def near(a, b, tol=8):
    return all(abs(a[k] - b[k]) <= tol for k in ('x', 'y', 'w', 'h'))


def convert(d):
    fid = d['id']
    els, seen_text = [], set()
    text_set = {tuple(int(v) for v in k.split(',')): t for k, t in opt(fid, 'textSet', {}).items()}
    photos = {int(k): v for k, v in opt(fid, 'photos', {}).items()}
    rects = opt(fid, 'rects', [])
    for i, e in enumerate(d['els']):
        if 'w' in e and (e['x'] >= 1920 or e['y'] >= 1080 or e['x'] + e['w'] <= 0 or e['y'] + e['h'] <= 0):
            continue  # stray layer outside the frame
        if e['k'] == 't':
            key = (round(e['x']), round(e['y']), ''.join(g['t'] for g in e['s']))
            if key in seen_text:  # duplicate text layer at the same place: keep the top copy
                els = [o for o in els if not (o.get('k') == 't' and (round(o['x']), round(o['y']), ''.join(g['t'] for g in o['s'])) == key)]
            seen_text.add(key)
            tk = (round(e['x']), round(e['y']))
            if tk in text_set:  # new copy in the style of the first segment
                e = dict(e); e['s'] = [dict(e['s'][0], t=text_set[tk])]
            e = fix_text(dict(e))
            if e.get('op', 1) == 1:
                e.pop('op', None)
            if not e.get('ps'):
                e.pop('ps', None)
            els.append(e)
            continue
        if e['k'] == 'r':  # a colour box written in the slide data (deck code is the working document)
            els.append(dict(e))
            continue
        if i in photos:  # a supplied photo instead of the Figma raster
            v = photos[i]  # a file name, or {"src", and optional "x", "y", "w", "h"} to change the box too
            o = {'k': 'i', 'x': e['x'], 'y': e['y'], 'w': e['w'], 'h': e['h'], **(v if isinstance(v, dict) else {'src': v})}
            if e.get('bg'):
                o['bg'] = 1
            els.append(o)
            continue
        if e.get('err') or 'sp' not in e:
            problems.append(f"{fid}: raster '{e.get('name')}' has no image")
            continue
        r = next((r for r in rects if near(r, e)), None)
        if r:  # a flat Figma shape: draw it as a colour box, not as a raster
            els.append({'k': 'r', 'x': r['x'], 'y': r['y'], 'w': r['w'], 'h': r['h'], 'c': r['c'], **({'rad': r['radius']} if r.get('radius') else {})})
            continue
        im = sprite(fid, e['sp'])
        if im is None:
            problems.append(f"{fid}: sprite {e['sp']} missing")
            continue
        crop = im.crop(tuple(round(v * SCALE) for v in (e['sx'], e['sy'], e['sx'] + e['w'], e['sy'] + e['h'])))
        if crop.getbbox() is None:  # fully transparent
            continue
        name = f"{fid.replace(':', '-')}-{i}.webp"
        crop.save(os.path.join(OUT, name), 'WEBP', quality=88, method=5, lossless=e['w'] * e['h'] < 60000)
        o = {'k': 'i', 'x': e['x'], 'y': e['y'], 'w': e['w'], 'h': e['h'], 'src': 'media/s/' + name}
        if e.get('bg'):
            o['bg'] = 1
        els.append(o)
    return els


def figma_slide(fid, sec):
    d = load(fid)
    if not d:
        return None
    els = convert(d)
    keep = opt(fid, 'keep', 'all')
    if keep == 'none':
        els = []
    elif keep == 'text':
        els = [e for e in els if e['k'] == 't' or e.get('bg')]
    els += [dict(e) for e in opt(fid, 'extraText', [])]
    live = opt(fid, 'live')
    if live:  # live web page in an iframe; it needs the deck served over http
        if live.get('box'):
            els = [e for e in els if not (e['k'] == 'i' and not e.get('bg'))]
            box = live['box']
        else:  # over the largest picture on the slide
            pics = [e for e in els if e['k'] == 'i' and not e.get('bg')]
            box = max(pics, key=lambda e: e['w'] * e['h']) if pics else {'x': 0, 'y': 0, 'w': 1920, 'h': 1080}
        els.append({'k': 'f', 'src': live['src'], 'x': box['x'], 'y': box['y'], 'w': box['w'], 'h': box['h']})
    slide = {'id': fid, 'sec': sec, 'title': opt(fid, 'title') or headline_of(els, title_of(d['name'])),
             'bg': opt(fid, 'bg') or d['bg'] or '#000000', 'els': els}
    if opt(fid, 'static'):
        slide['static'] = 1
    if opt(fid, 'custom'):
        slide['custom'] = opt(fid, 'custom')
        if opt(fid, 'data'):
            slide['data'] = opt(fid, 'data')
    return slide


def image_slide(it, sec):
    src, fit = it['image'], it.get('fit', 'cover')
    iid = 'img-' + os.path.basename(src).rsplit('.', 1)[0]
    s = {'id': it.get('id', iid), 'sec': sec, 'title': it.get('title', iid), 'bg': it.get('bg', '#ffffff')}
    if fit == 'cover':
        s['els'] = [{'k': 'i', 'x': 0, 'y': 0, 'w': 1920, 'h': 1080, 'src': src, 'bg': 1}]
    else:  # contain, with padding
        pad = it.get('pad', 80)
        try:
            iw, ih = Image.open(os.path.join(ROOT, src)).size
        except OSError:
            problems.append(f'image not found: {src}')
            return None
        k = min((1920 - 2 * pad) / iw, (1080 - 2 * pad) / ih)
        w, h = round(iw * k), round(ih * k)
        s['els'] = [{'k': 'i', 'x': (1920 - w) // 2, 'y': (1080 - h) // 2, 'w': w, 'h': h, 'src': src}]
    if it.get('static', True):
        s['static'] = 1
    return s


deck = []
for section in CFG['sections']:
    sec = section['name']
    for it in section['slides']:
        if isinstance(it, str):
            s = figma_slide(it, sec)
        elif 'image' in it:
            s = image_slide(it, sec)
        elif 'video' in it:
            v = it['video']
            s = {'id': it.get('id', 'video-' + os.path.basename(v)), 'sec': sec, 'title': it.get('title', 'Video'), 'bg': '#000000',
                 'els': [{'k': 'v', 'x': 0, 'y': 0, 'w': 1920, 'h': 1080, 'src': v, 'poster': it.get('poster', '')}]}
        elif 'custom' in it:  # drawn by the page: opening, thanks, or a project script (DECK_CUSTOM)
            s = {'id': it.get('id', it['custom']), 'sec': sec, 'title': it.get('title') or (it.get('data') or {}).get('title') or it['custom'],
                 'bg': it.get('bg', CFG.get('theme', {}).get('ground', '#000000')), 'els': [], 'custom': it['custom']}
            if it.get('data'):
                s['data'] = it['data']
        else:
            problems.append(f'unknown slide entry in {sec}: {it}')
            s = None
        if s:
            deck.append(s)

META = {k: CFG[k] for k in ('title', 'theme', 'fonts', 'headingFont', 'textFont', 'commentsLabel', 'scripts') if k in CFG}
with open(os.path.join(ROOT, 'deck-data.js'), 'w') as f:
    f.write('window.DECK_META=' + json.dumps(META, ensure_ascii=False) + ';\n')
    f.write('window.DECK=' + json.dumps(deck, ensure_ascii=False, separators=(',', ':')) + ';\n')

if not CFG.get('favicon'):  # simple favicon in the theme colours
    t = CFG.get('theme', {})
    open(os.path.join(ROOT, 'favicon.svg'), 'w').write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="{t.get("ground", "#163C2D")}"/>'
        f'<rect x="16" y="18" width="32" height="8" rx="2" fill="{t.get("accent", "#C7F56B")}"/>'
        f'<rect x="16" y="32" width="22" height="6" rx="2" fill="{t.get("ink", "#F3F2E8")}"/>'
        f'<rect x="16" y="42" width="16" height="6" rx="2" fill="{t.get("ink", "#F3F2E8")}" opacity=".6"/></svg>')

print(f'{len(deck)} slides, {sum(len(s["els"]) for s in deck)} elements')
if unknown_fonts:
    print('unknown fonts (add them to fontMap or fonts):', sorted(unknown_fonts))
for p in problems:
    print('problem:', p)
