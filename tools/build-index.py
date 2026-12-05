"""Builds index.html: the one-page overview of the Pippa Design System v2.
Run from the repo root after changing tokens, components or icons:  python3 tools/build-index.py
Colour and typography come from data/tokens.json; components (group, summary) from data/components.json
plus every folder in components/; glow marks and icons from their folders in assets/."""
import html, json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
tokens = json.loads((root / 'data/tokens.json').read_text())
esc = html.escape

# Component groups in page order. A component folder missing from data/components.json goes in EXTRA.
GROUPS = ['Foundations', 'Actions', 'Forms', 'Navigation', 'Data', 'Conversation', 'Feedback', 'Overlays', 'Widgets', 'Pippa', 'Screens']
EXTRA = {'DotMatrix': ('Foundations', "Pippa's 5\u00d77 round-dot lettering for one readout or a short capital title: three sizes, solid or outline.")}
known = {c['name']: (c['group'], c['summary']) for c in json.loads((root / 'data/components.json').read_text())['components']}
cats = {g: [] for g in GROUPS}
folders = {p.name for p in (root / 'components').iterdir() if (p / 'index.html').exists()}
for d in [n for n in known if n in folders] + sorted(folders - set(known)):
    g, summary = known.get(d) or EXTRA.get(d) or ('Other', '')
    cats.setdefault(g, []).append((d, summary))
cats = [(g, items) for g, items in cats.items() if items]

def tiles(folder, cls, show_img_alt):
    files = sorted((root / folder).glob('*.svg'))
    return f'<ul class="{cls}">' + ''.join(
        f'<li><img src="{folder}/{f.name}" alt="{esc(f.stem) if show_img_alt else ""}"><span>{esc(f.stem)}</span></li>' for f in files) + '</ul>'
FAV = 'assets/app-icons/favicon/'
def _dl(href, label):
    return f'<a class="pp-btn pp-btn--tonal pp-btn--sm" href="{href}" download><span class="pp-btn__label">{label}</span></a>'
def fav_tile(path, label, ground):
    return (f'<li><span class="fav-ground {ground}"><img src="{path}favicon.svg" alt="{label} favicon" width="48" height="48"></span><span>{label}</span>'
            f'<span class="pl-dl">{_dl(path + "favicon.svg", "SVG")}{_dl(path + "favicon.ico", "ICO")}{_dl(path + "favicon-512.png", "PNG 512")}{_dl(path + "apple-touch-icon.png", "Apple")}</span></li>')
fav_html = ('<h3 class="t-title-md sub">Favicons</h3>'
            '<p class="t-body-sm note">The Pipon as the browser-tab icon, line (default) and filled. The SVG follows light and dark; ICO and PNGs (32, 192, 512) are ink on transparent; the Apple touch icon is ink on cream. '
            'Optional thinking tab icon: <code>js/pipon-favicon.js</code>. Details: <code>assets/app-icons/favicon/README.md</code>.</p>'
            '<ul class="favs">' + fav_tile(FAV, 'Line', 'pl-light') + fav_tile(FAV + 'filled/', 'Filled', 'pl-light') + '</ul>')
assets_html = ('<p class="t-body-sm note">Pipon glow marks, the cells-node icon masters and the favicons (masters in assets/). The glow marks and cells-node masters are brand artwork; the icons approved for product UI are on the Icon page.</p>'
               + tiles('assets/glow-marks', 'glows', True) + tiles('assets/icon-library', 'icons', False) + fav_html)

palette = {t['name']: t['value'] for t in tokens['color']['tokens'] if t['name'].startswith('palette-')}
def resolve(v):
    m = re.fullmatch(r'\{(.+)\}', v)
    return palette.get(m.group(1), v) if m else v

def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

# Colour --------------------------------------------------------------
pal_groups, sem_groups = {}, {}
for t in tokens['color']['tokens']:
    n = t['name']
    if n.startswith('palette-'):
        pal_groups.setdefault(n.split('-')[1], []).append(t)
    else:
        sem_groups.setdefault(n.split('-')[1], []).append(t)

def swatch(t, semantic=False):
    n = t['name']
    if semantic:
        v = t['value']
        if isinstance(v, dict):
            val = f'<span>Light {esc(resolve(v["light"]))}</span><span>Dark {esc(resolve(v["dark"]))}</span>'
        else:
            val = f'<span>{esc(resolve(v))}</span>'
    else:
        val = f'<span>{esc(t["value"])}</span>'
    return (f'<li class="sw"><span class="chip" style="background:var(--{n})"></span>'
            f'<span class="sw-meta"><code>{esc(n)}</code>{val}'
            f'<span class="use">{esc(t.get("usage", ""))}</span></span></li>')

colour = ['<h3 class="t-title-sm sub">Palette</h3>']
for g, ts in pal_groups.items():
    colour.append(f'<p class="t-label-sm grp">{esc(g.capitalize())}</p><ul class="pal">'
                  + ''.join(swatch(t) for t in ts) + '</ul>')
colour.append('<h3 class="t-title-sm sub">Semantic colours</h3><p class="t-body-sm note">What components use. Swatches show the light theme; values for both themes are listed.</p>')
for g, ts in sem_groups.items():
    colour.append(f'<p class="t-label-sm grp">{esc(g.capitalize())}</p><ul class="sem">'
                  + ''.join(swatch(t, True) for t in ts) + '</ul>')
colour.append('<h3 class="t-title-sm sub">Gradients</h3><ul class="grad">')
for t in tokens['gradient']['tokens']:
    colour.append(f'<li><span class="gchip" style="background:var(--{t["name"]})"></span>'
                  f'<code>{esc(t["name"])}</code><span class="use">{esc(t.get("usage", ""))}</span></li>')
colour.append('</ul>')

# Typography ----------------------------------------------------------
fam = tokens['type']['families']
typo = ['<ul class="fams">']
for k, v in fam.items():
    typo.append(f'<li><span class="fam-sample" style="font-family:var(--font-{k})">Aa</span>'
                f'<code>--font-{k}</code><span class="use">{esc(v)}</span></li>')
typo.append('</ul>')
for g in tokens['type']['groups']:
    typo.append(f'<h3 class="t-title-sm sub">{esc(g["name"])}</h3><ul class="types">')
    for s in g['styles']:
        spec = ' · '.join(x for x in [s.get('fontSize'), s.get('lineHeight') and 'line ' + s['lineHeight'],
                                      s.get('fontWeight') and f'weight {s["fontWeight"]}',
                                      s.get('letterSpacing') and 'tracking ' + s['letterSpacing'],
                                      s.get('textTransform')] if x)
        typo.append(f'<li><div class="t-{s["name"]} ts">{esc(s.get("sample", s["name"]))}</div>'
                    f'<div class="ts-meta"><code>.t-{esc(s["name"])}</code><span>{esc(spec)}</span>'
                    f'<span class="use">{esc(s.get("usage", ""))}</span></div></li>')
    typo.append('</ul>')

# Nav and component sections -----------------------------------------
def link(href, name, group, words=''):
    return f'<li><a href="#{href}" data-k="{esc((name + " " + group + " " + words).lower())}">{esc(name)}</a></li>'
nav = ['<div class="navgrp"><p class="t-overline navh">Foundations</p><ul>',
       link('colour', 'Colour', 'Foundations', 'tokens palette semantic gradients colors'),
       link('typography', 'Typography', 'Foundations', 'type fonts text styles hanken doto')]
for n, b in cats[0][1]:
    nav.append(link(slug(n), n, 'Foundations', b))
nav.append('</ul></div>')
for c, items in cats[1:]:
    nav.append(f'<div class="navgrp"><p class="t-overline navh">{esc(c)}</p><ul>'
               + ''.join(link(slug(n), n, c, b) for n, b in items) + '</ul></div>')
nav.append('<div class="navgrp"><p class="t-overline navh">Brand</p><ul>' + link('logos', 'Logos', 'Brand', 'logos pippa labs wordmark cells brain svg png download black white maker') + link('marketing-design', 'Marketing design', 'Brand', 'marketing linkedin banners social applications email website') + link('brand-breakdown', 'Brand breakdown', 'Brand', 'audiences pippa labs pa ba agora pipon logo colours pairs gradients glass founder')
           + link('imagery', 'Imagery', 'Brand', 'imagery images photos lifestyle clean glass backgrounds photography') + link('iconography', 'Iconography', 'Brand', 'v2 brand assets logos glow marks icons icon library pippa icon') + '</ul></div>')
nav.append('<div class="navgrp"><p class="t-overline navh">A2UI</p><ul>' + link('a2ui', 'A2UI for agents', 'A2UI', 'a2ui agent ui catalog generative json gallery') + '</ul></div>')

SEARCH_ICON = '<svg class="pp-icon pp-icon--md" viewBox="0 0 24 24" data-icon="search" data-icon-tier="utility" aria-hidden="true" focusable="false"><path d="M11 17.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM16 16l4 4"></path></svg>'
CLEAR_ICON = '<svg class="pp-icon pp-icon--sm pp-icon--kit" viewBox="0 0 64 64" data-icon="x" data-icon-tier="utility" aria-hidden="true" focusable="false"><path d="M14 14 L50 50 M50 14 L14 50" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
# Pippa Design System SearchField (small), markup as in components/SearchField
search_html = ('<div class="pp-field navsearch"><label class="pp-vh" for="navq">Search the design system</label>'
               f'<div role="search" class="pp-control pp-control--search pp-control--sm">{SEARCH_ICON}'
               '<input type="search" id="navq" placeholder="Search components" autocomplete="off" spellcheck="false" aria-describedby="navqhint" aria-controls="navlist">'
               f'<button type="button" class="pp-control__btn" id="navqclear" aria-label="Clear search" hidden>{CLEAR_ICON}</button></div>'
               '<p class="pp-vh" id="navqhint">Type to filter the list. Enter opens the first match. Escape clears.</p>'
               '<p class="t-body-sm navnone" id="navnone" role="status" aria-live="polite"></p></div>')

# Measured content heights, so anchors land right before every frame has loaded.
HEIGHTS = {k: v for k, v in (x.split(':') for x in 'Icon:7000 Surface:970 DotMatrix:1160 Button:1758 ButtonGroup:448 Chip:796 IconButton:576 Checkbox:564 OptionList:946 RadioGroup:272 SearchField:640 Select:286 Slider:398 Switch:604 TextArea:406 TextField:844 BottomNav:1626 Breadcrumbs:474 Listbox:722 Menu:760 NavigationPatterns:1364 SegmentedControl:594 Sidebar:2054 Tabs:793 TopBar:956 Badge:480 Banner:1055 EmptyState:780 Progress:824 Skeleton:438 Toast:854 Modal:1054 Popover:630 Sheet:1114 Tooltip:368 MediaCard:740 OverviewCard:532 StatCard:784 ApprovalCard:918 Composer:1138 PermissionRequest:687 PlanFlow:498 RadialMenu:456 TrustDial:470 VoiceButton:944 VoiceSheet:836 Screens:3060 Avatar:598 ConversationItem:1670'.split())}

def comp(n, blurb):
    return (f'<section id="{slug(n)}" class="comp"><div class="comp-h"><h3 class="t-title-md">{esc(n)}</h3>'
            f'<a class="t-body-sm open" href="components/{n}/index.html" target="_blank" rel="noopener">Open on its own</a></div>'
            f'<p class="t-body-sm note">{esc(blurb)}</p>'
            f'<iframe data-src="components/{n}/index.html" title="{esc(n)} examples" scrolling="no" style="height:{HEIGHTS.get(n, 600)}px"></iframe></section>')

body = [f'<section id="colour" class="block"><h2 class="t-headline">Colour</h2>{"".join(colour)}</section>',
        f'<section id="typography" class="block"><h2 class="t-headline">Typography</h2>{"".join(typo)}</section>']
for i, (c, items) in enumerate(cats):
    if i:
        body.append(f'<h2 class="t-headline cat-h">{esc(c)}</h2>')
    body.extend(comp(n, b) for n, b in items)
# Pippa Labs logos: every file of the maker brand's wordmark, with downloads ------------------------------------
L = 'assets/logos/'
def dl(href, label):
    return f'<a class="pp-btn pp-btn--tonal pp-btn--sm" href="{href}" download><span class="pp-btn__label">{label}</span></a>'
LOGO_MARKS = [
    # (file stem, name, intro, tall, size per width)
    ('pippa-wordmark', 'Pippa', 'The Pippa wordmark: the consumer brand’s logo.', False, {'1200': '1200 × 426', '2400': '2400 × 851'}, '966 × 343'),
    ('pippa-labs', 'Pippa Labs', 'The maker brand’s wordmark. In the Brand breakdown, Pippa Labs is the only audience with a lettered logo.', False, {'1200': '1200 × 309', '2400': '2400 × 617'}, '1209 × 311'),
    ('pippa-brain', 'Pippa Cells', 'The Cells lockup: mirrored cells around “pippa”. Eye details are transparent holes.', True, {'1200': '1200 × 1369', '2400': '2400 × 2738'}, '640 × 730'),
]
def logo_tile(stem, name, ink, ground_cls, ground_note, tall):
    return (f'<figure class="pl-tile"><div class="pl-ground {ground_cls}{" pl-tall" if tall else ""}"><img src="{L}{stem}-{ink}.svg" alt="{name} logo, {ink}"></div>'
            f'<figcaption><span class="t-title-sm">{ink.capitalize()}</span><span class="t-body-sm note">{ground_note}</span>'
            f'<span class="pl-dl">{dl(L + f"{stem}-{ink}.svg", "SVG")}{dl(L + f"{stem}-{ink}-1200.png", "PNG 1200")}{dl(L + f"{stem}-{ink}-2400.png", "PNG 2400")}</span></figcaption></figure>')
logo_blocks = ''
logo_rows = ''
for stem, name, intro, tall, sizes, vb in LOGO_MARKS:
    logo_blocks += (f'<h3 class="t-title-md sub">{name}</h3><p class="t-body-sm note">{intro}</p>'
                    '<div class="pl-tiles">' + logo_tile(stem, name, 'black', 'pl-light', 'Light backgrounds: canvas, paper, white.', tall)
                    + logo_tile(stem, name, 'white', 'pl-dark', 'Dark backgrounds only.', tall) + '</div>')
    logo_rows += (f'<tr><td>{name}</td><td><code>{stem}-black.svg</code> · <code>-white.svg</code></td><td>SVG</td><td>Scales to any size (viewBox {vb})</td></tr>'
                  f'<tr><td></td><td><code>{stem}-black-1200.png</code> · <code>{stem}-white-1200.png</code></td><td>PNG, transparent</td><td>{sizes["1200"]} px</td></tr>'
                  f'<tr><td></td><td><code>{stem}-black-2400.png</code> · <code>{stem}-white-2400.png</code></td><td>PNG, transparent</td><td>{sizes["2400"]} px</td></tr>')
labs_html = ('<p class="t-body-md note">The three logos in every format: Pippa, Pippa Labs and Pippa Cells. Each comes black and white, as SVG and as transparent PNG at 1200 and 2400 px wide. '
             'Pick the file by its ink and its format; never recolour or retype it.</p>'
             + logo_blocks +
             '<h3 class="t-title-md sub">Files</h3>'
             '<table class="pl-table t-body-sm"><thead><tr><th>Logo</th><th>Files</th><th>Format</th><th>Size</th></tr></thead><tbody>' + logo_rows + '</tbody></table>'
             '<h3 class="t-title-md sub">Rules</h3>'
             '<ul class="bb-points t-body-sm">'
             '<li><strong>SVG first.</strong> Use the SVG for web, product and anything built in code; it stays sharp at every size. Use the PNGs where a tool needs an image file: slides, documents, email signatures, social. 2400 px is for large or high-density use.</li>'
             '<li><strong>Black on light, white on dark.</strong> Give the mark room and keep competing imagery away from it.</li>'
             '<li><strong>Keep the artwork as it is.</strong> No stretching, rotating, recolouring or effects. Never rebuild a wordmark in Hanken Grotesk.</li>'
             '<li><strong>One logo per view,</strong> unless the piece is about the brand family (see Brand breakdown).</li>'
             '<li><strong>Clear space and minimum size</strong> aren’t specified by the brand source yet. Choose a size where every counter and curve stays crisp.</li>'
             '</ul>'
             '<p class="t-body-sm note">Pipon (the symbol on its own) and the alternate Cells with solid eyes are SVG only, in <code>assets/logos/</code>. '
             'The Pippa Labs PNGs come from the brand suite; the Pippa and Cells PNGs are rendered from the SVG masters. Print masters (AI, PDF, EPS) stay in the brand suite folder.</p>')
body.append(f'<section id="logos" class="block"><h2 class="t-headline">Logos</h2>{labs_html}<p class="t-body-sm note">Full guidance: <code>docs/logos.md</code>.</p></section>')

# Marketing design: assets made for marketing, and the rules for using the brand outside the product ------------
APPS = 'assets/applications/'
banners = sorted((root / APPS).glob('linkedin-banner-*.png'))
mk_html = ('<p class="t-body-md note">What to use when Pippa appears outside the product: social, the website, presentations and email. '
           'It brings together guidance already in the Design System; nothing here is new brand direction.</p>'
           '<h3 class="t-title-md sub">LinkedIn page banners</h3>'
           '<p class="t-body-sm note">1600 × 400. Applications, not masters: never crop a logo out of them. Sizes weren\u2019t checked against current platform guidance.</p>'
           '<ul class="mk-banners">' + ''.join(
               f'<li><img src="{APPS}{b.name}" alt="LinkedIn banner {i + 1}" loading="lazy"><span class="mk-meta"><code>{b.name}</code>{dl(APPS + b.name, "Download")}</span></li>'
               for i, b in enumerate(banners)) + '</ul>'
           '<h3 class="t-title-md sub">Slack emoji (team)</h3>'
           '<p class="t-body-sm note">The thinking study as animated Slack emoji: each plays reading, understanding and writing, then loops. 128 \u00d7 128 GIF under Slack\u2019s 128 KB limit. Internal use only.</p>'
           '<ul class="emo-row">' + ''.join(
               f'<li><img src="assets/slack-emoji/pippa-{k}.gif" alt="{t} emoji" width="64" height="64" loading="lazy"><span>{t}</span><code>:pippa-{k}:</code>{dl("assets/slack-emoji/pippa-" + k + ".gif", "GIF")}</li>'
               for k, t in [('pipon', 'Pipon trace'), ('dots', 'Dot matrix'), ('shimmer', 'Prism shimmer'), ('sphere', 'Glass sphere'), ('apps', 'Agent App tiles'), ('ring', 'Life Ring')]) + '</ul>'
           '<h3 class="t-title-md sub">Which brand, which look</h3>'
           '<ul class="bb-points t-body-sm">'
           '<li><strong>Pippa Labs:</strong> the Pippa Labs wordmark; plain, neutral pages with gradients adding colour.</li>'
           '<li><strong>Pippa PA and Pippa BA:</strong> Pipon on its own; colour \u201cpairs\u201d still to be defined; glass elements.</li>'
           '<li><strong>Agora:</strong> the Agora Cells lockup (no master yet); colours as Pippa Labs.</li></ul>'
           '<h3 class="t-title-md sub">Rules</h3>'
           '<ul class="bb-points t-body-sm">'
           '<li><strong>One useful point per piece.</strong> Lead with agency, clarity or a practical outcome. Short headlines.</li>'
           '<li><strong>Logos:</strong> supplied masters only, black on light and white on dark; never retyped, stretched or with effects.</li>'
           '<li><strong>Colour:</strong> 70% neutral, 20% organic, 10% spectral. Spectral washes are imagery, never more than a tenth of the piece.</li>'
           '<li><strong>Imagery:</strong> people with agency in believable settings; sage glass, warm stone, cream and olive; one focal point with room for copy.</li>'
           '<li><strong>Type and copy:</strong> Hanken Grotesk, sentence case, no letter-spaced headlines. Campaign lines may be \u201cconfident, a little rebellious\u201d; never in product UI.</li></ul>'
           '<p class="t-body-sm note">Not supplied yet: PNG and print masters for the Pippa wordmark, Cells and Pipon; the Agora master; slide, social and email templates. '
           'Full guidance: <code>docs/marketing-design.md</code>.</p>')
body.append(f'<section id="marketing-design" class="block"><h2 class="t-headline">Marketing design</h2>{mk_html}</section>')

IM = 'assets/imagery/'
IM_DARK = {'02', '08', '11'}
def im_title(name):
    return name.split('-', 1)[1].rsplit('.', 1)[0].replace('-', ' ').capitalize()
def im_grid(folder, label):
    files = sorted((root / 'assets' / 'imagery' / folder).glob('*.png'))
    items = []
    for f in files:
        num = f.name[:2]
        cap = im_title(f.name) if folder == 'lifestyle' else f'{num} · ' + ('dark' if num in IM_DARK else 'light')
        items.append(f'<li><img src="{IM}web/{folder}/{f.stem}.jpg" alt="{label} {num}: {esc(cap)}" loading="lazy" width="960" height="540">'
                     f'<span class="mk-meta"><span>{esc(cap)}</span>{dl(IM + folder + "/" + f.name, "PNG")}</span></li>')
    return '<ul class="im-grid">' + ''.join(items) + '</ul>'
im_html = ('<p class="t-body-md note">The Pippa image library (13 November 2026): 28 lifestyle scenes and 16 clean glass backgrounds, 1920 × 1080. '
           'Previews here are 960 px JPEGs; download the PNG master for anything printed, full-screen or edited.</p>'
           '<h3 class="t-title-md sub">Lifestyle</h3>'
           '<p class="t-body-sm note">People with agency in calm, sunlit settings, with Pippa\u2019s glass objects in hand or close by. Each file is named for the idea it carries: pick the one that matches the message.</p>'
           + im_grid('lifestyle', 'Lifestyle') +
           '<h3 class="t-title-md sub">Clean glass backgrounds</h3>'
           '<p class="t-body-sm note">Glass forms on quiet sage, cream or dark grounds, with room for copy or UI. Light: black text and logos. Dark (02, 08, 11): white.</p>'
           + im_grid('clean-glass', 'Clean glass background') +
           '<h3 class="t-title-md sub">Rules</h3>'
           '<ul class="bb-points t-body-sm">'
           '<li><strong>One image per view,</strong> with room for copy. No collages.</li>'
           '<li><strong>Text over imagery:</strong> keep a relative luminance of at least 0.35 behind text and glass, or put the text on a solid or glass surface.</li>'
           '<li><strong>Keep them as supplied:</strong> crop to fit; never recolour, add effects or composite logos into them.</li></ul>'
           '<p class="t-body-sm note">Full guidance: <code>docs/imagery.md</code>. Art direction: <code>docs/brand-and-foundations.md</code> (Imagery and art direction).</p>')
body.append(f'<section id="imagery" class="block"><h2 class="t-headline">Imagery</h2>{im_html}</section>')

# Brand breakdown: the founder's one-page grid (docs/brand-breakdown.md, assets/brand-breakdown/) -------------
BB = 'assets/brand-breakdown/'
PIPON = '<img class="bb-pipon" src="assets/logos/on-pippa-symbol-black.svg" alt="Pipon">'
AUD = ['Pippa Labs', 'Pippa PA', 'Pippa BA', 'Agora']
def bb_row(label, cells):
    return f'<div class="bb-label t-label-md" role="rowheader">{label}</div>' + ''.join(cells)
def cell(inner, cls=''):
    return f'<div class="bb-cell {cls}" role="cell">{inner}</div>'
open_tag = '<span class="pp-badge pp-badge--warning pp-badge--sm">Open</span>'
neutral = ''.join(f'<i style="background:var(--{t})"></i>' for t in ('color-bg-canvas', 'color-surface-raised', 'palette-neutral-200', 'color-text-primary'))
labs_colour = f'<span class="t-body-sm">Plain with design elements</span><span class="bb-chips">{neutral}<i class="bb-grad"></i></span>'
pairs = f'<span class="t-body-sm">Pairs</span>{open_tag}<span class="t-body-sm bb-note">Not defined yet</span>'
bb_grid = ('<div class="bb" role="table" aria-label="Brand breakdown: audiences and brand elements">'
    + '<div class="bb-label" role="columnheader"></div>' + ''.join(f'<div class="bb-head t-title-sm" role="columnheader">{a}</div>' for a in AUD)
    + bb_row('Pipon', [cell(PIPON) for _ in AUD])
    + bb_row('Typography', [cell('<span class="bb-type">Hanken Grotesk</span>') for _ in AUD])
    + bb_row('Colours', [cell(labs_colour), cell(pairs), cell(pairs), cell('<span class="t-body-sm">Same as Pippa Labs</span>')])
    + bb_row('Logo', [cell('<img class="bb-wordmark" src="assets/logos/pippa-labs-black.svg" alt="Pippa Labs wordmark">'), cell(PIPON), cell(PIPON),
                      cell(f'<img class="bb-agora" src="{BB}agora-logo-reference.png" alt="Agora logo (reference image)"><span class="t-body-sm bb-note">Reference only, no master yet</span>')])
    + bb_row('Design elements', [cell(f'<img class="bb-img" src="{BB}design-element-gradient.png" alt="Gradient: soft mint, cream, peach and lilac wash"><span class="t-body-sm">Gradients</span>', 'bb-span2'),
                                 cell(f'<img class="bb-img" src="{BB}design-element-glass.png" alt="Glass element: a glass ribbon beside the line Your memory. Yours to take."><span class="t-body-sm">Glass elements</span>'),
                                 cell('<span class="t-body-sm bb-note">Not shown</span>')])
    + '</div>')
bb_html = ('<p class="t-body-md note">How one brand is applied across four audiences, from the founder&rsquo;s one-page breakdown (9 November 2026). '
           'Pipon and Hanken Grotesk stay the same everywhere; the logo, colours and design elements change per audience. '
           'Use the Design System tokens and components as they are for all four.</p>'
           + bb_grid
           + '<ul class="bb-points t-body-sm">'
           '<li><strong>Logo:</strong> Pippa Labs uses its wordmark (<code>pippa-labs-*.svg</code>). Pippa PA and Pippa BA use Pipon on its own (<code>on-pippa-symbol-*.svg</code>). The Agora lockup has no vector master yet.</li>'
           '<li><strong>Colours:</strong> Pippa Labs and Agora are plain, neutral-led, with the design elements adding colour. Pippa PA and Pippa BA use &ldquo;pairs&rdquo;, which still need defining.</li>'
           '<li><strong>Design elements:</strong> gradients are the prismatic tokens (<code>gradient-prism</code>, <code>gradient-bloom-*</code>, <code>.pp-prismatic</code>). Glass is the glass materials (<code>pp-surface--glass</code>, <code>gradient-glass</code>). On the page, gradients sit under Pippa Labs and Pippa PA and glass under Pippa BA; which audience uses which is still to be confirmed.</li>'
           '</ul>'
           '<p class="t-body-sm note">Full guidance and the open questions for the founder: <code>docs/brand-breakdown.md</code>. '
           f'<a href="{BB}pippa-brand-breakdown.pdf" target="_blank" rel="noopener">Open the original PDF</a>.</p>')
body.append(f'<section id="brand-breakdown" class="block"><h2 class="t-headline">Brand breakdown</h2>{bb_html}</section>')
body.append(f'<section id="iconography" class="block"><h2 class="t-headline">Iconography</h2>{assets_html}</section>')

A2 = 'a2ui/'
A2_BASIC = [('Text', 'Pippa type: body, caption (secondary, never italic); ### card title 22/28, ## key figure 28/34'),
            ('Button', 'Button: default tonal, primary, borderless text'), ('Card', 'flat Pippa card'),
            ('TextField, DateTimeInput', 'TextField / TextArea; errors after the field is used'),
            ('CheckBox, ChoicePicker', 'Checkbox; RadioGroup or Checkbox group; Chip'), ('Slider, Tabs, Modal', 'Slider, Tabs, Modal'),
            ('Row, Column, List, Divider', 'Pippa spacing and hairline'), ('Icon, Image, Video, AudioPlayer', 'Pippa icons, Avatar, Pippa media frames')]
A2_PIPPA = ['QuickReplies', 'InlineNote', 'AssistantActivity', 'TimeSlotPicker', 'ConfirmationCard', 'DraftCard', 'ApprovalCard', 'PlanPasses']
a2_html = ('<p class="t-body-md note">How agents build Pippa UI. <a class="pp-link" href="https://a2ui.org" target="_blank" rel="noopener">A2UI</a> (protocol v1.0) lets an agent send interface as JSON; '
           'the app renders it with the <strong>Pippa catalog</strong>: A2UI’s 18 basic components rebuilt as Pippa components, plus 8 Pippa components, with the Pippa writing rules for agents. '
           '<span class="pp-badge pp-badge--warning pp-badge--sm">Work in progress</span></p>'
           '<div class="pl-dl a2-links">'
           f'<a class="pp-btn pp-btn--primary pp-btn--md" href="{A2}gallery/index.html" target="_blank" rel="noopener"><span class="pp-btn__label">Open the gallery</span></a>'
           f'<a class="pp-btn pp-btn--tonal pp-btn--md" href="{A2}catalogs/pippa/v1/catalog.json" target="_blank" rel="noopener"><span class="pp-btn__label">Catalog for agents (JSON)</span></a>'
           f'<a class="pp-btn pp-btn--text pp-btn--md" href="{A2}README.md" target="_blank" rel="noopener"><span class="pp-btn__label">How it works</span></a></div>'
           '<p class="t-body-sm note">The gallery has 8 Pippa samples (trip plan, find a time, booked, approve and draft…), Pippa editions of A2UI’s 43 official examples, and the 43 originals as they come from A2UI, all rendered with the Pippa catalog. Light and dark; the actions an agent would receive show under each sample.</p>'
           '<h3 class="t-title-md sub">Basic components, rebuilt as Pippa</h3>'
           '<table class="pl-table t-body-sm"><thead><tr><th>A2UI</th><th>Pippa</th></tr></thead><tbody>'
           + ''.join(f'<tr><td><code>{a}</code></td><td>{b}</td></tr>' for a, b in A2_BASIC) + '</tbody></table>'
           '<h3 class="t-title-md sub">Pippa components agents can use</h3>'
           '<p class="t-body-sm note">' + ' · '.join(f'<a class="pp-link" href="components/{n}/index.html">{n}</a>' for n in A2_PIPPA) + '. Same markup as the component pages; specs in each README.</p>'
           '<h3 class="t-title-md sub">Still to do</h3>'
           '<ul class="bb-points t-body-sm">'
           '<li>Polish some components and editions (next round).</li>'
           '<li>Missing pieces the examples ran into: progress bar, step tracker, stat tile with trend, track list row, status badge, rating stars, an image on ConfirmationCard; icons for weather, cart, card, star and phone.</li>'
           '<li>Engineering: adopt in <code>pippa_pa_frontend</code>; then split <code>a2ui/</code> into its own package (<code>Pippa-Labs/pippa-a2ui</code>).</li></ul>'
           '<p class="t-body-sm note">Source: <code>a2ui/</code> (theme, catalog, samples, gallery). Run it: <code>cd a2ui && npm install && npm run dev</code>.</p>')
body.append(f'<section id="a2ui" class="block"><h2 class="t-headline">A2UI for agents</h2>{a2_html}</section>')

page = f'''<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pippa Design System v2</title>
<link rel="stylesheet" href="css/pippa.css">
<style>
/* One-page overview: layout only. Components render from their own pages in auto-height frames. */
body{{margin:0;background:var(--color-bg-canvas);font-family:var(--font-text);color:var(--color-text-primary)}}
.layout{{display:grid;grid-template-columns:240px minmax(0,1fr);min-height:100vh}}
nav{{position:sticky;top:0;height:100vh;overflow-y:auto;padding:var(--space-6) var(--space-4) var(--space-10);border-right:var(--stroke-hairline) solid var(--color-border-subtle);background:var(--color-surface-default)}}
nav .logo{{display:block;margin:0 var(--space-2) var(--space-6)}}
nav .logo img{{height:28px;width:auto;display:block}}
nav ul{{list-style:none;margin:0 0 var(--space-4);padding:0}}
.navsearch{{margin:0 0 var(--space-4)}}
.navsearch kbd{{font:inherit}}
.navnone{{margin:var(--space-2) var(--space-2) 0;color:var(--color-text-tertiary)}}
.navnone:empty{{display:none}}
.navgrp[hidden],nav li[hidden]{{display:none}}
.navh{{margin:var(--space-4) var(--space-2) var(--space-1);color:var(--color-text-tertiary)}}
nav a{{display:block;padding:5px var(--space-2);border-radius:var(--radius-sm);color:var(--color-text-secondary);text-decoration:none;font-size:14px;line-height:20px}}
nav a:hover{{background:var(--color-surface-sunken);color:var(--color-text-primary)}}
nav a[aria-current]{{background:var(--color-selection-bg);color:var(--color-selection-fg);font-weight:500}}
nav a:focus-visible,.open:focus-visible{{outline:var(--stroke-focus) solid var(--color-focus-ring);outline-offset:1px}}
main{{padding:var(--space-10) var(--space-10) var(--space-24);max-width:1160px;min-width:0}}
main>header{{margin-bottom:var(--space-10)}}
main>header p{{margin:var(--space-2) 0 0;color:var(--color-text-secondary)}}
h2{{margin:0 0 var(--space-6)}}
section,.cat-h{{scroll-margin-top:var(--space-6)}}
.block{{margin-bottom:var(--space-16)}}
.cat-h{{margin-top:var(--space-16);padding-top:var(--space-6);border-top:var(--stroke-hairline) solid var(--color-border-subtle)}}
.sub{{margin:var(--space-8) 0 var(--space-2)}}
.grp{{margin:var(--space-5) 0 var(--space-2);color:var(--color-text-secondary)}}
.note{{margin:0 0 var(--space-4);color:var(--color-text-secondary)}}
code{{font-family:var(--font-mono);font-size:12px;line-height:16px;color:var(--color-text-primary)}}
.use{{font-size:12px;line-height:16px;color:var(--color-text-tertiary)}}
.pal,.sem,.grad,.fams,.types{{list-style:none;margin:0;padding:0;display:grid;gap:var(--space-3)}}
.pal{{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}
.sem{{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}}
.sw{{display:grid;grid-template-rows:auto 1fr;border-radius:var(--radius-lg);overflow:hidden;background:var(--color-surface-default);border:var(--stroke-hairline) solid var(--color-border-subtle)}}
.sw .chip{{height:64px;border-bottom:var(--stroke-hairline) solid var(--color-border-subtle)}}
.sw-meta{{display:grid;gap:2px;align-content:start;padding:var(--space-2) var(--space-3) var(--space-3);font-size:12px;line-height:16px;color:var(--color-text-secondary)}}
.sw-meta code{{overflow-wrap:anywhere}}
.grad{{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}}
.grad li,.fams li{{display:grid;gap:var(--space-1);align-content:start}}
.gchip{{height:88px;border-radius:var(--radius-lg);border:var(--stroke-hairline) solid var(--color-border-subtle);margin-bottom:var(--space-1)}}
.fams{{grid-template-columns:repeat(auto-fill,minmax(200px,1fr));margin-bottom:var(--space-4)}}
.fams li{{padding:var(--space-4);border-radius:var(--radius-lg);background:var(--color-surface-default);border:var(--stroke-hairline) solid var(--color-border-subtle)}}
.fam-sample{{font-size:40px;line-height:48px}}
.types li{{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:var(--space-6);align-items:center;padding:var(--space-4) 0;border-bottom:var(--stroke-hairline) solid var(--color-border-subtle)}}
.ts{{overflow-wrap:anywhere}}
.ts-meta{{display:grid;gap:2px;font-size:12px;line-height:16px;color:var(--color-text-secondary)}}
.comp{{margin-bottom:var(--space-12)}}
.comp-h{{display:flex;align-items:baseline;justify-content:space-between;gap:var(--space-4);margin-bottom:var(--space-1)}}
.comp-h h3{{margin:0}}
.open{{color:var(--color-text-secondary);white-space:nowrap}}
.comp iframe{{display:block;width:100%;height:240px;border:var(--stroke-hairline) solid var(--color-border-subtle);border-radius:var(--radius-xl);background:var(--color-bg-canvas)}}
.pl-tiles{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-4);margin-bottom:var(--space-6)}}
.pl-tile{{margin:0;border:var(--stroke-hairline) solid var(--color-border-subtle);border-radius:var(--radius-xl);overflow:hidden;background:var(--color-surface-default)}}
.pl-ground{{display:grid;place-items:center;height:220px;padding:var(--space-8)}}
.pl-ground img{{width:min(320px,80%);height:auto}}
.pl-tall img{{width:auto;height:170px}}
.a2-links{{margin:var(--space-4) 0 var(--space-3)}}
.favs,.emo-row{{list-style:none;margin:0 0 var(--space-6);padding:0;display:grid;gap:var(--space-3);grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}
.favs{{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}}
.favs li,.emo-row li{{display:grid;gap:var(--space-2);justify-items:center;padding:var(--space-3);border-radius:var(--radius-lg);background:var(--color-surface-default);border:var(--stroke-hairline) solid var(--color-border-subtle);font-size:12px;line-height:16px;color:var(--color-text-secondary);text-align:center}}
.fav-ground{{display:grid;place-items:center;width:72px;height:72px;border-radius:var(--radius-md)}}
.favs .pl-dl,.emo-row .pl-dl{{justify-content:center}}
.emo-row img{{width:64px;height:64px;border-radius:50%;background:#fff}}
.pl-light{{background:var(--color-bg-canvas)}}
.pl-dark{{background:var(--palette-neutral-800)}}
.pl-tile figcaption{{display:grid;gap:var(--space-1);padding:var(--space-4) var(--space-5) var(--space-5)}}
.pl-tile figcaption .note{{margin:0}}
.pl-dl{{display:flex;flex-wrap:wrap;gap:var(--space-2);margin-top:var(--space-2)}}
.pl-table{{width:100%;border-collapse:collapse;margin-bottom:var(--space-5)}}
.pl-table th,.pl-table td{{text-align:left;vertical-align:top;padding:var(--space-2) var(--space-3);border-bottom:var(--stroke-hairline) solid var(--color-border-subtle)}}
.pl-table th{{font-weight:500;color:var(--color-text-secondary)}}
.pl-table td:last-child{{color:var(--color-text-secondary)}}
.mk-banners{{list-style:none;margin:0 0 var(--space-6);padding:0;display:grid;gap:var(--space-4)}}
.mk-banners li{{display:grid;gap:var(--space-2);padding:var(--space-3);border-radius:var(--radius-lg);background:var(--color-surface-default);border:var(--stroke-hairline) solid var(--color-border-subtle)}}
.mk-banners img{{width:100%;height:auto;aspect-ratio:4/1;object-fit:cover;border-radius:var(--radius-md)}}

.im-grid{{list-style:none;margin:0 0 var(--space-6);padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:var(--space-4)}}
.im-grid li{{display:grid;gap:var(--space-2);padding:var(--space-3);border-radius:var(--radius-lg);background:var(--color-surface-default);border:var(--stroke-hairline) solid var(--color-border-subtle)}}
.im-grid img{{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:var(--radius-md);display:block}}
.mk-meta{{display:flex;align-items:center;justify-content:space-between;gap:var(--space-3);font-size:12px;color:var(--color-text-secondary)}}
.bb{{display:grid;grid-template-columns:150px repeat(4,minmax(0,1fr));border:var(--stroke-hairline) solid var(--color-border-subtle);border-radius:var(--radius-xl);overflow:hidden;background:var(--color-surface-default);margin-bottom:var(--space-5)}}
.bb>div{{padding:var(--space-4);border-bottom:var(--stroke-hairline) solid var(--color-border-subtle)}}
.bb>div:nth-last-child(-n+4){{border-bottom:0}}
.bb-head{{background:var(--color-surface-raised);align-self:stretch}}
.bb-label{{color:var(--color-text-secondary);align-self:stretch;display:flex;align-items:center}}
.bb-cell{{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:var(--space-2);min-width:0}}
.bb-span2{{grid-column:span 2}}
.bb-pipon{{width:40px;height:40px}}
.bb-wordmark{{height:30px;width:auto}}
.bb-agora{{width:72px;height:auto;border-radius:var(--radius-sm)}}
.bb-type{{font-family:var(--font-text);font-size:20px;line-height:26px}}
.bb-chips{{display:flex;gap:4px}}
.bb-chips i{{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--color-border-subtle)}}
.bb-chips .bb-grad{{width:44px;border-radius:var(--radius-full);background:var(--gradient-prism)}}
.bb-img{{width:100%;max-height:150px;object-fit:cover;border-radius:var(--radius-md)}}
.bb-note{{color:var(--color-text-tertiary)}}
.bb-points{{margin:0 0 var(--space-4);padding-left:var(--space-5);display:grid;gap:var(--space-2);color:var(--color-text-secondary);max-width:820px}}
.bb-points strong{{color:var(--color-text-primary);font-weight:500}}
.glows,.icons{{list-style:none;margin:0 0 var(--space-6);padding:0;display:grid;gap:var(--space-3)}}
.glows{{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}
.icons{{grid-template-columns:repeat(auto-fill,minmax(88px,1fr))}}
.glows li,.icons li{{display:grid;gap:var(--space-2);justify-items:center;padding:var(--space-3);border-radius:var(--radius-lg);background:var(--color-surface-default);border:var(--stroke-hairline) solid var(--color-border-subtle);font-size:12px;line-height:16px;color:var(--color-text-secondary);text-align:center}}
.glows img{{width:100%;height:auto;border-radius:var(--radius-md)}}
.icons img{{width:40px;height:40px}}
@media (max-width:860px){{
  .pl-tiles{{grid-template-columns:1fr}}
  .pl-table{{display:block;overflow-x:auto}}
  .bb{{grid-template-columns:110px repeat(4,minmax(140px,1fr));overflow-x:auto}}
  .layout{{grid-template-columns:1fr}}
  nav{{position:static;height:auto;max-height:none;border-right:0;border-bottom:var(--stroke-hairline) solid var(--color-border-subtle);padding:var(--space-4)}}
  nav ul{{display:flex;flex-wrap:wrap;gap:2px}}
  .navsearch{{max-width:420px}}
  main{{padding:var(--space-6) var(--space-4) var(--space-16)}}
  .types li{{grid-template-columns:1fr;gap:var(--space-2)}}
}}
</style>
</head>
<body class="pp-root">
<div class="layout">
<nav aria-label="Design system sections">
<a class="logo" href="#top"><img src="assets/logos/pippa-wordmark-black.svg" alt="pippa"></a>
{search_html}
<div id="navlist">{"".join(nav)}</div>
</nav>
<main id="top">
<header><h1 class="t-display-lg" style="margin:0">Pippa Design System v2</h1><p class="t-body-lg">Less noise. Better choices. More agency.</p></header>
{"".join(body)}
</main>
</div>
<script>
/* Size each component frame to its content, keep the nav in step with scrolling, and re-find the anchor once frames settle. */
(function () {{
  var frames = [].slice.call(document.querySelectorAll('.comp iframe'));
  var pending = frames.length;
  function fit(f) {{
    try {{
      var d = f.contentDocument; if (!d || !d.body) return;
      f.style.height = Math.ceil(d.body.getBoundingClientRect().height) + 'px';
    }} catch (e) {{}}
  }}
  frames.forEach(function (f) {{
    f.addEventListener('load', function () {{
      try {{ var back = f.contentDocument.querySelector('.demo-back'); if (back) back.style.display = 'none'; }} catch (e) {{}}
      fit(f); spy();
      try {{ new ResizeObserver(function () {{ fit(f); }}).observe(f.contentDocument.body); }} catch (e) {{}}
      next();
      if (--pending === 0 && location.hash) {{
        var t = document.querySelector(location.hash); if (t) t.scrollIntoView();
      }}
    }});
  }});
  /* Load a few frames at a time: all 47 at once runs the browser out of connections and some lose their CSS.
     The frame in the URL hash goes first. */
  var queue = frames.slice(), hashed = location.hash && document.querySelector(location.hash + ' iframe');
  if (hashed) queue.unshift(queue.splice(queue.indexOf(hashed), 1)[0]);
  function next() {{ var f = queue.shift(); if (f) f.src = f.dataset.src; }}
  for (var i = 0; i < 4; i++) next();
  var links = [].slice.call(document.querySelectorAll('nav a[href^="#"]:not(.logo)'));
  var targets = links.map(function (a) {{ return document.querySelector(a.getAttribute('href')); }});
  function spy() {{
    var cur = 0;
    targets.forEach(function (t, i) {{ if (t && t.getBoundingClientRect().top <= 120) cur = i; }});
    links.forEach(function (a, i) {{
      if (i === cur) {{
        if (!a.hasAttribute('aria-current')) {{
          a.setAttribute('aria-current', 'true');
          var nav = a.closest('nav'), r = a.getBoundingClientRect(), nr = nav.getBoundingClientRect();
          if (r.top < nr.top || r.bottom > nr.bottom) nav.scrollTop += r.top - nr.top - nr.height / 2;
        }}
      }} else a.removeAttribute('aria-current');
    }});
  }}
  /* Search: filter the nav by name, group and summary; Enter jumps to the first match, Escape clears, "/" focuses it. */
  var q = document.getElementById('navq'), clear = document.getElementById('navqclear'), none = document.getElementById('navnone');
  var groups = [].slice.call(document.querySelectorAll('.navgrp'));
  function filter() {{
    var v = q.value.trim().toLowerCase(), shown = 0;
    links.forEach(function (a) {{ var hit = !v || a.dataset.k.indexOf(v) !== -1; a.parentNode.hidden = !hit; if (hit) shown++; }});
    groups.forEach(function (g) {{ g.hidden = !g.querySelector('li:not([hidden])'); }});
    clear.hidden = !q.value;
    none.textContent = v ? (shown ? shown + (shown === 1 ? ' match' : ' matches') : 'Nothing matches \u201c' + q.value.trim() + '\u201d. Try a component name, like Button.') : '';
  }}
  q.addEventListener('input', filter);
  q.addEventListener('keydown', function (e) {{
    if (e.key === 'Enter') {{ var first = links.filter(function (a) {{ return !a.parentNode.hidden; }})[0]; if (first) {{ e.preventDefault(); location.hash = first.getAttribute('href'); first.focus(); }} }}
    if (e.key === 'Escape' && q.value) {{ e.preventDefault(); q.value = ''; filter(); }}
  }});
  clear.addEventListener('click', function () {{ q.value = ''; filter(); q.focus(); }});
  document.addEventListener('keydown', function (e) {{
    if (e.key === '/' && document.activeElement !== q && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {{ e.preventDefault(); q.focus(); }}
  }});
  window.addEventListener('scroll', spy, {{ passive: true }});
  window.addEventListener('hashchange', spy);
  spy();
}})();
</script>
</body>
</html>
'''
(root / 'index.html').write_text(page)
print('components:', sum(len(i) for _, i in cats), 'palette:', sum(map(len, pal_groups.values())),
      'semantic:', sum(map(len, sem_groups.values())), 'type styles:', sum(len(g['styles']) for g in tokens['type']['groups']))
