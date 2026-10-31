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
GROUPS = ['Foundations', 'Actions', 'Forms', 'Navigation', 'Feedback', 'Overlays', 'Widgets', 'Pippa', 'Screens']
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
assets_html = ('<p class="t-body-sm note">Pipon glow marks and the cells-node icon library (SVG masters in assets/).</p>'
               + tiles('assets/glow-marks', 'glows', True) + tiles('assets/icon-library', 'icons', False))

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
nav = ['<p class="t-overline navh">Foundations</p><ul>',
       '<li><a href="#colour">Colour</a></li>', '<li><a href="#typography">Typography</a></li>']
for n, _ in cats[0][1]:
    nav.append(f'<li><a href="#{slug(n)}">{esc(n)}</a></li>')
nav.append('</ul>')
for c, items in cats[1:]:
    nav.append(f'<p class="t-overline navh">{esc(c)}</p><ul>'
               + ''.join(f'<li><a href="#{slug(n)}">{esc(n)}</a></li>' for n, _ in items) + '</ul>')
nav.append('<p class="t-overline navh">Brand</p><ul><li><a href="#brand-assets">v2 brand assets</a></li></ul>')

# Measured content heights, so anchors land right before every frame has loaded.
HEIGHTS = {k: v for k, v in (x.split(':') for x in 'Icon:1294 Surface:970 DotMatrix:1160 Button:1758 ButtonGroup:448 Chip:554 IconButton:576 Checkbox:564 OptionList:946 RadioGroup:272 SearchField:488 Select:286 Slider:398 Switch:604 TextArea:406 TextField:844 BottomNav:1626 Breadcrumbs:474 Listbox:722 Menu:760 NavigationPatterns:1364 SegmentedControl:594 Sidebar:1276 Tabs:793 TopBar:956 Badge:480 Banner:1055 EmptyState:780 Progress:824 Skeleton:438 Toast:854 Modal:1054 Popover:630 Sheet:1114 Tooltip:368 MediaCard:740 OverviewCard:532 StatCard:784 ApprovalCard:918 Composer:342 PermissionRequest:687 PlanFlow:498 RadialMenu:456 TrustDial:470 VoiceButton:944 VoiceSheet:836 Screens:3060'.split())}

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
body.append(f'<section id="brand-assets" class="block"><h2 class="t-headline">v2 brand assets</h2>{assets_html}</section>')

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
.glows,.icons{{list-style:none;margin:0 0 var(--space-6);padding:0;display:grid;gap:var(--space-3)}}
.glows{{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}
.icons{{grid-template-columns:repeat(auto-fill,minmax(88px,1fr))}}
.glows li,.icons li{{display:grid;gap:var(--space-2);justify-items:center;padding:var(--space-3);border-radius:var(--radius-lg);background:var(--color-surface-default);border:var(--stroke-hairline) solid var(--color-border-subtle);font-size:12px;line-height:16px;color:var(--color-text-secondary);text-align:center}}
.glows img{{width:100%;height:auto;border-radius:var(--radius-md)}}
.icons img{{width:40px;height:40px}}
@media (max-width:860px){{
  .layout{{grid-template-columns:1fr}}
  nav{{position:static;height:auto;max-height:none;border-right:0;border-bottom:var(--stroke-hairline) solid var(--color-border-subtle);padding:var(--space-4)}}
  nav ul{{display:flex;flex-wrap:wrap;gap:2px}}
  main{{padding:var(--space-6) var(--space-4) var(--space-16)}}
  .types li{{grid-template-columns:1fr;gap:var(--space-2)}}
}}
</style>
</head>
<body class="pp-root">
<div class="layout">
<nav aria-label="Design system sections">
<a class="logo" href="#top"><img src="assets/logos/pippa-wordmark-black.svg" alt="pippa"></a>
{"".join(nav)}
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
