"""Find the fonts that the converted slides use, copy them into fonts/ and write them into deck.config.json.

Usage: python3 tools/setup_fonts.py
Looks in the user and system font folders. If a family is not there, it tries Google Fonts and saves the files.
It also sets headingFont (family of the biggest text) and textFont (the most used family for body text).
"""
import glob, json, os, re, shutil, sys, urllib.parse, urllib.request
from collections import Counter
from PIL import ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.join(ROOT, 'fonts'); os.makedirs(FONTS, exist_ok=True)
cfgp = os.path.join(ROOT, 'deck.config.json'); cfg = json.load(open(cfgp))

# families and sizes in the converted slides
use, big, body = set(), Counter(), Counter()
for f in glob.glob(os.path.join(ROOT, 'src', 'json', '*.json')):
    for e in json.load(open(f))['els']:
        if e['k'] != 't':
            continue
        for g in e['s']:
            fam = cfg.get('fontMap', {}).get(g['f'], g['f'])
            use.add(fam)
            n = len(g['t'])
            (big if g['sz'] >= 56 else body)[fam] += n
if not use:
    sys.exit('No converted slides in src/json yet.')

STYLE_W = [('extralight', 200), ('ultralight', 200), ('semibold', 600), ('demibold', 600), ('extrabold', 800), ('ultrabold', 800),
           ('hairline', 100), ('thin', 100), ('light', 300), ('regular', 400), ('book', 400), ('normal', 400), ('medium', 500),
           ('bold', 700), ('heavy', 900), ('black', 900)]
def weight_of(style):
    s = style.lower().replace(' ', '').replace('-', '')
    for k, w in STYLE_W:
        if k in s:
            return w
    return 400

dirs = [os.path.expanduser('~/Library/Fonts'), '/Library/Fonts', '/System/Library/Fonts/Supplemental',
        os.path.expanduser('~/.local/share/fonts'), '/usr/share/fonts', os.path.expanduser('~/.fonts')]
files = []
for d in dirs:
    for ext in ('ttf', 'otf', 'woff2', 'woff', 'TTF', 'OTF'):
        files += glob.glob(os.path.join(d, '**', '*.' + ext), recursive=True)
index = []  # (family, style, path, variable)
for p in files:
    try:
        ft = ImageFont.truetype(p, 12)
        fam, sty = ft.getname()
        try:
            ft.get_variation_names(); var = True
        except Exception:
            var = False
        index.append((fam or '', sty or '', p, var))
    except Exception:
        pass

def norm(t):
    return re.sub(r'[^a-z0-9]', '', t.lower())

found, missing = [], []
known = {f['family'] for f in cfg.get('fonts', [])}
for fam in sorted(use):
    if fam in known:
        continue
    hits = []
    for f, sty, p, var in index:
        nf = norm(f)
        if nf == norm(fam):
            hits.append((sty, p, var))
        elif nf.startswith(norm(fam)):  # legacy family names such as "Brand Sans Bold"
            rest = f[len(fam):].strip()
            if rest and all(any(k in w.lower() for k, _ in STYLE_W) or w.lower() in ('italic', 'oblique') for w in rest.split()):
                hits.append((rest + ' ' + sty, p, var))
    if hits:
        for sty, p, var in hits:
            dst = os.path.join(FONTS, os.path.basename(p))
            if not os.path.exists(dst):
                shutil.copy(p, dst)
            it = 'italic' if re.search('italic|oblique', sty, re.I) else 'normal'
            found.append({'family': fam, 'src': 'fonts/' + os.path.basename(p), 'weight': '100 900' if var else str(weight_of(sty)), 'style': it})
        print(f'local: {fam} ({len(hits)} files)')
        continue
    # Google Fonts: find the weight range that the family has, then save the woff2 files
    css = None
    UA = {'User-Agent': 'Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/120 Safari/537.36'}
    q = urllib.parse.quote(fam)
    tries = [f'ital,wght@0,{lo}..{hi};1,{lo}..{hi}' for lo in (100, 200, 300) for hi in (900, 800, 700)]
    tries += [f'wght@{lo}..{hi}' for lo in (100, 200, 300) for hi in (900, 800, 700)] + ['']
    for t in tries:
        try:
            url = f'https://fonts.googleapis.com/css2?family={q}' + (':' + t if t else '') + '&display=block'
            css = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20).read().decode()
            break
        except Exception:
            continue
    if css:
        blocks = re.findall(r'/\* latin \*/\s*@font-face\s*{([^}]*)}', css) or re.findall(r'@font-face\s*{([^}]*)}', css)
        n, files = 0, {}  # one file can serve many weights (variable font): merge them into a range
        for b in blocks:
            try:
                url = re.search(r'url\((https://[^)]+)\)', b).group(1)
                st = re.search(r'font-style:\s*(\w+)', b).group(1)
                ws = [int(w) for w in re.search(r'font-weight:\s*([\d ]+);', b).group(1).split()]
                files.setdefault((url, st), []).extend(ws)
            except Exception:
                pass
        for (url, st), ws in files.items():
            wt = f'{min(ws)} {max(ws)}' if min(ws) != max(ws) else str(ws[0])
            name = f"{norm(fam)}-{st}-{wt.replace(' ', '-')}.woff2"
            try:
                urllib.request.urlretrieve(url, os.path.join(FONTS, name))
                found.append({'family': fam, 'src': 'fonts/' + name, 'weight': wt, 'style': st}); n += 1
            except Exception:
                pass
        if n:
            print(f'google: {fam} ({n} files)'); continue
    missing.append(fam)

seen = set(); fonts = []
for f in cfg.get('fonts', []) + found:
    k = (f['family'], f['src'])
    if k not in seen:
        seen.add(k); fonts.append(f)
cfg['fonts'] = fonts
if big:
    cfg['headingFont'] = big.most_common(1)[0][0]
if body:
    cfg['textFont'] = body.most_common(1)[0][0]
json.dump(cfg, open(cfgp, 'w'), indent=2, ensure_ascii=False)
print('headingFont:', cfg.get('headingFont'), '| textFont:', cfg.get('textFont'))
if missing:
    print('not found (the deck uses a system font in their place):', ', '.join(missing))
