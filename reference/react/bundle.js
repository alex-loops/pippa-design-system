/* @ds-bundle: {"format":4,"namespace":"PippaDS","components":[{"name":"Icon"},{"name":"Surface"},{"name":"Button"},{"name":"IconButton"},{"name":"ButtonGroup"},{"name":"Chip"},{"name":"TextField"},{"name":"SearchField"},{"name":"TextArea"},{"name":"Select"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"Switch"},{"name":"OptionList"},{"name":"Slider"},{"name":"Tabs"},{"name":"SegmentedControl"},{"name":"TopBar"},{"name":"BottomNav"},{"name":"Sidebar"},{"name":"Menu"},{"name":"Listbox"},{"name":"Breadcrumbs"},{"name":"Badge"},{"name":"Banner"},{"name":"Toast"},{"name":"Progress"},{"name":"Skeleton"},{"name":"EmptyState"},{"name":"Tooltip"},{"name":"Popover"},{"name":"Modal"},{"name":"Sheet"},{"name":"OverviewCard"},{"name":"StatCard"},{"name":"MediaCard"},{"name":"VoiceButton"},{"name":"VoiceSheet"},{"name":"Composer"},{"name":"RadialMenu"},{"name":"PlanFlow"},{"name":"ApprovalCard"},{"name":"PiponThinking"},{"name":"TrustDial"},{"name":"PermissionRequest"}]} */
(function () {
  "use strict";
  var React = window.React, h = React.createElement;
  var useState = React.useState, useRef = React.useRef, useEffect = React.useEffect, useId = React.useId;

  function cx() { var o = []; for (var i = 0; i < arguments.length; i++) { if (arguments[i]) o.push(arguments[i]); } return o.join(" "); }
  function omit(p, keys) { var r = {}; for (var k in p) { if (keys.indexOf(k) < 0) r[k] = p[k]; } return r; }
  /* controlled-or-uncontrolled value */
  function useValue(value, defaultValue, onChange) {
    var s = useState(defaultValue), inner = s[0], setInner = s[1];
    var controlled = value !== undefined;
    return [controlled ? value : inner, function (v, e) { if (!controlled) setInner(v); if (onChange) onChange(v, e); }];
  }
  function stateClass(st) { return st ? "is-" + st : null; }

  /* ---------- Icon (placeholder set, Lucide-style strokes; to be replaced by Pippa's diamond-dot set) ---------- */
  var P = {
    "arrow-right": "M5 12h14M13 6l6 6-6 6", "arrow-left": "M19 12H5M11 6l-6 6 6 6", "plus": "M12 5v14M5 12h14", "minus": "M5 12h14",
    "check": "M5 12.5 10 17 19 7.5", "x": "M6 6l12 12M18 6 6 18", "chevron-down": "m6 9 6 6 6-6", "chevron-right": "m9 6 6 6-6 6", "chevron-left": "m15 6-6 6 6 6",
    "search": "M11 17.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM16 16l4 4", "send": "M12 19V5M6 11l6-6 6 6",
    "mic": "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21",
    "mic-off": "M15 9.3V6a3 3 0 0 0-5.7-1.3M9 9v2a3 3 0 0 0 4.7 2.5M18.5 11a6.5 6.5 0 0 1-1 3.4M5.5 11a6.5 6.5 0 0 0 10.4 5.2M12 17.5V21M4 4l16 16",
    "alert": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V13M12 16.5v.01", "info": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5.5M12 7.5v.01",
    "calendar": "M8 3v4M16 3v4M4 10h16M8 5h8a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Z",
    "compass": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.5 8.5l-2 5-5 2 2-5 5-2Z", "pen": "M5 19l1-4L15.5 5.5a2 2 0 0 1 3 3L9 18l-4 1Z",
    "users": "M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1M10 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM20 19v-1a4 4 0 0 0-3-3.9M15 3.6a3.5 3.5 0 0 1 0 6.8",
    "sparkle": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z", "settings": "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 2.5v3M12 18.5v3M4.2 6l2.6 1.5M17.2 16.5l2.6 1.5M4.2 18l2.6-1.5M17.2 7.5 19.8 6",
    "file": "M14 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8l-5-5ZM14 3v5h5",
    "image": "M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3ZM4 16l4.5-4.5L15 18M14 13l2-2 4 4M15.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
    "trash": "M5 7h14M10 11v6M14 11v6M6 7l1 11a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-11M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2",
    "lock": "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z", "bell": "M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16ZM10 21h4", "home": "M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8Z",
    "waveform": "M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2", "heart": "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z", "leaf": "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7"
  };
  var FILLED = {
    "pause": h(React.Fragment, null, h("rect", { className: "pp-fill", x: 6.5, y: 5, width: 4, height: 14, rx: 2 }), h("rect", { className: "pp-fill", x: 13.5, y: 5, width: 4, height: 14, rx: 2 })),
    "more": h(React.Fragment, null, h("circle", { className: "pp-fill", cx: 5.5, cy: 12, r: 1.75 }), h("circle", { className: "pp-fill", cx: 12, cy: 12, r: 1.75 }), h("circle", { className: "pp-fill", cx: 18.5, cy: 12, r: 1.75 })),
    "stop": h("rect", { className: "pp-fill", x: 6, y: 6, width: 12, height: 12, rx: 3.5 }),
    "play": h("path", { className: "pp-fill", d: "M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.8l-10-6.5A1 1 0 0 0 8 5.5Z" })
  };
  /* Two tiers.
     UTILITY: shared interface glyphs (arrows, close, search, check, settings…). A stable temporary set; not expected to change with branding.
     BRAND: Pippa product concepts (voice, discover, plan…). Each currently points at a utility glyph; the final brand set replaces only these via registerIcons(). */
  /* v2 icon library: the Pippa UI kit's cells-node glyphs (64 grid, 4px strokes ending in 5px nodes). Exact geometry from UX+UI+SVG-kit/03-Icons; ink is currentColor. */
  var KIT = {"add": "<path d=\"M16 32 H32 L46 20 M32 32 L46 44 M32 32 L32 10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"32\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"32\" r=\"5\" fill=\"currentColor\"/><circle cx=\"46\" cy=\"20\" r=\"5\" fill=\"currentColor\"/><circle cx=\"46\" cy=\"44\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"10\" r=\"5\" fill=\"currentColor\"/>", "arrow": "<path d=\"M10 32 H53 M38 17 L53 32 L38 47\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "attach": "<path d=\"M43 15 L24 34 Q18 41 24 47 Q30 53 37 46 L51 32 M36 10 L18 28 Q6 40 18 52 Q29 62 42 49 L55 35 M37 22 L25 35 Q22 39 26 41 Q30 44 34 40 L44 30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"36\" cy=\"10\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"43\" cy=\"15\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"51\" cy=\"32\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"55\" cy=\"35\" r=\"3.5\" fill=\"currentColor\"/>", "brand": "<path d=\"M25 12 Q16 16 12 25 M12 39 Q16 48 25 52 M39 52 Q48 48 52 39 M52 25 Q48 16 39 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"32\" r=\"5\" fill=\"currentColor\"/><path d=\"M32 16 L23 32 L32 48 L41 32 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "calendar": "<path d=\"M16 17 H48 V49 Q48 54 43 54 H21 Q16 54 16 49 Z M24 11 V22 M40 11 V22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"26\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"48\" cy=\"26\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"34\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"34\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"46\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"46\" r=\"3.5\" fill=\"currentColor\"/>", "captions": "<path d=\"M50 17 Q40 7 29 17 L17 27 Q9 35 17 44 Q26 54 37 45 L49 34 M16 17 Q9 23 16 30 L26 39 Q34 45 42 37 M25 20 L38 27 L48 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"17\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"29\" cy=\"17\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"27\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"44\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"37\" cy=\"45\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"49\" cy=\"34\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"16\" cy=\"17\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"26\" cy=\"39\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"42\" cy=\"37\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"48\" cy=\"20\" r=\"4.5\" fill=\"currentColor\"/>", "chat": "<path d=\"M16 17 Q28 6 43 17 Q55 26 47 40 Q43 46 29 46 L19 53 L20 44 Q8 36 14 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"17\" r=\"4\" fill=\"currentColor\"/><circle cx=\"43\" cy=\"17\" r=\"4\" fill=\"currentColor\"/><circle cx=\"49\" cy=\"29\" r=\"4\" fill=\"currentColor\"/><circle cx=\"47\" cy=\"40\" r=\"4\" fill=\"currentColor\"/><circle cx=\"19\" cy=\"53\" r=\"4\" fill=\"currentColor\"/><circle cx=\"14\" cy=\"24\" r=\"4\" fill=\"currentColor\"/>", "check": "<path d=\"M20 17 Q10 27 16 43 Q22 55 35 45 L51 25 M27 27 L23 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"17\" r=\"4\" fill=\"currentColor\"/><circle cx=\"51\" cy=\"25\" r=\"4\" fill=\"currentColor\"/><circle cx=\"27\" cy=\"27\" r=\"4\" fill=\"currentColor\"/>", "close": "<path d=\"M14 14 L50 50 M50 14 L14 50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "explore": "<path d=\"M25 12 Q16 16 12 25 M12 39 Q16 48 25 52 M39 52 Q48 48 52 39 M52 25 Q48 16 39 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"32\" r=\"5\" fill=\"currentColor\"/>", "headphones": "<path d=\"M15 34 V26 Q15 9 32 9 Q49 9 49 26 V34 M15 32 Q9 31 10 43 Q10 52 17 49 L20 46 V35 Z M49 32 Q55 31 54 43 Q54 52 47 49 L44 46 V35 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"18\" cy=\"15\" r=\"3\" fill=\"currentColor\"/><circle cx=\"46\" cy=\"15\" r=\"3\" fill=\"currentColor\"/><circle cx=\"15\" cy=\"50\" r=\"3\" fill=\"currentColor\"/><circle cx=\"49\" cy=\"50\" r=\"3\" fill=\"currentColor\"/>", "leaf": "<path d=\"M15 43 Q11 15 48 14 Q51 48 24 49 Z M13 54 L48 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"19\" cy=\"28\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"18\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"43\" cy=\"30\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"33\" cy=\"44\" r=\"3.5\" fill=\"currentColor\"/>", "mic-off": "<path d=\"M18 20 Q7 30 18 43 M46 20 Q57 30 46 43 M22 45 Q32 52 42 45 M32 48 V58\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"18\" cy=\"20\" r=\"5\" fill=\"currentColor\"/><circle cx=\"18\" cy=\"43\" r=\"5\" fill=\"currentColor\"/><circle cx=\"46\" cy=\"20\" r=\"5\" fill=\"currentColor\"/><circle cx=\"46\" cy=\"43\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"58\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"8\" r=\"5\" fill=\"currentColor\"/><path d=\"M25 27 Q32 19 39 27 L37 35 H27 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "mic": "<path d=\"M28 13 Q28 7 32 7 Q37 7 37 13 L37 23 Q42 26 37 32 Q32 36 27 31 Q23 27 28 23 Z M13 34 Q15 49 32 49 Q49 49 51 34 M32 49 L32 58\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"7\" r=\"5\" fill=\"currentColor\"/><circle cx=\"13\" cy=\"34\" r=\"5\" fill=\"currentColor\"/><circle cx=\"51\" cy=\"34\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"58\" r=\"5\" fill=\"currentColor\"/><path d=\"M25 39 Q32 45 39 39\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "more": "<path d=\"M16 32 L32 16 L48 32 L32 48 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"32\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"16\" r=\"5\" fill=\"currentColor\"/><circle cx=\"48\" cy=\"32\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"48\" r=\"5\" fill=\"currentColor\"/>", "muted": "<path d=\"M28 13 Q28 7 32 7 Q37 7 37 13 L37 23 Q42 26 37 32 Q32 36 27 31 Q23 27 28 23 Z M13 34 Q15 49 32 49 Q49 49 51 34 M32 49 L32 58\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"7\" r=\"5\" fill=\"currentColor\"/><circle cx=\"13\" cy=\"34\" r=\"5\" fill=\"currentColor\"/><circle cx=\"51\" cy=\"34\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"58\" r=\"5\" fill=\"currentColor\"/><path d=\"M25 39 Q32 45 39 39\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M13 13 L52 51\" fill=\"none\" style=\"stroke:var(--pp-icon-knockout,var(--color-bg-canvas))\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M13 13 L52 51\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"13\" cy=\"13\" r=\"3\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"51\" r=\"3\" fill=\"currentColor\"/>", "pause": "<path d=\"M23 16 V48 M42 16 V48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"23\" cy=\"16\" r=\"6\" fill=\"currentColor\"/><circle cx=\"23\" cy=\"32\" r=\"6\" fill=\"currentColor\"/><circle cx=\"23\" cy=\"48\" r=\"6\" fill=\"currentColor\"/><circle cx=\"42\" cy=\"16\" r=\"6\" fill=\"currentColor\"/><circle cx=\"42\" cy=\"32\" r=\"6\" fill=\"currentColor\"/><circle cx=\"42\" cy=\"48\" r=\"6\" fill=\"currentColor\"/>", "play": "<path d=\"M27 10 L50 32 L27 54 M12 25 L19 18 M12 39 L19 46\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"27\" cy=\"10\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"21\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"50\" cy=\"32\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"43\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"27\" cy=\"54\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"25\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"39\" r=\"4.5\" fill=\"currentColor\"/><path d=\"M20 25 L32 32 L20 39 Z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "plus": "<path d=\"M12 32 H52 M32 12 V52\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "record": "<path d=\"M25 12 Q16 16 12 25 M12 39 Q16 48 25 52 M39 52 Q48 48 52 39 M52 25 Q48 16 39 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"32\" r=\"8\" fill=\"currentColor\"/>", "reflect": "<path d=\"M25 12 Q16 16 12 25 M12 39 Q16 48 25 52 M39 52 Q48 48 52 39 M52 25 Q48 16 39 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"32\" r=\"5\" fill=\"currentColor\"/>", "replay": "<path d=\"M27 10 L50 32 L27 54 M12 25 L19 18 M12 39 L19 46\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"27\" cy=\"10\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"21\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"50\" cy=\"32\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"43\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"27\" cy=\"54\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"25\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"39\" r=\"4.5\" fill=\"currentColor\"/><path d=\"M10 32 H34 M27 25 L34 32 L27 39\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "saved": "<path d=\"M16 32 H25 L34 44 L50 27 M32 12 V20 M32 44 V54\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"32\" r=\"5\" fill=\"currentColor\"/><circle cx=\"50\" cy=\"27\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"12\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"54\" r=\"5\" fill=\"currentColor\"/><path d=\"M29 29 L34 34 L43 22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "send": "<path d=\"M13 33 L45 21 L35 50 M45 21 L33 12 M24 29 L35 39\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"13\" cy=\"33\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"45\" cy=\"21\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"35\" cy=\"50\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"33\" cy=\"12\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"24\" cy=\"29\" r=\"4.5\" fill=\"currentColor\"/><circle cx=\"35\" cy=\"39\" r=\"4.5\" fill=\"currentColor\"/>", "settings": "<path d=\"M25 12 Q16 16 12 25 M12 39 Q16 48 25 52 M39 52 Q48 48 52 39 M52 25 Q48 16 39 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><path d=\"M32 24 Q42 25 40 34 Q37 43 29 39 Q21 35 25 28 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "spark": "<path d=\"M16 32 L32 16 L48 32 L32 48 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"32\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"16\" r=\"5\" fill=\"currentColor\"/><circle cx=\"48\" cy=\"32\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"48\" r=\"5\" fill=\"currentColor\"/>", "speaker": "<path d=\"M19 22 Q7 32 19 43 M45 22 Q57 32 45 43 M26 22 L32 16 L39 23 M26 41 L32 48 L39 41\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"19\" cy=\"22\" r=\"5\" fill=\"currentColor\"/><circle cx=\"19\" cy=\"43\" r=\"5\" fill=\"currentColor\"/><circle cx=\"45\" cy=\"22\" r=\"5\" fill=\"currentColor\"/><circle cx=\"45\" cy=\"43\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"8\" r=\"5\" fill=\"currentColor\"/><circle cx=\"32\" cy=\"56\" r=\"5\" fill=\"currentColor\"/><path d=\"M28 29 Q35 24 37 31 Q38 38 31 38 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "stop": "<path d=\"M25 12 Q16 16 12 25 M12 39 Q16 48 25 52 M39 52 Q48 48 52 39 M52 25 Q48 16 39 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"25\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"52\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"39\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"52\" cy=\"25\" r=\"4.2\" fill=\"currentColor\"/><circle cx=\"39\" cy=\"12\" r=\"4.2\" fill=\"currentColor\"/><rect x=\"27\" y=\"27\" width=\"10\" height=\"10\" rx=\"3\" fill=\"currentColor\"/>", "volume": "<path d=\"M24 19 L37 10 V54 L24 45 L14 37 V27 Z M46 21 Q57 32 46 44\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"24\" cy=\"19\" r=\"4\" fill=\"currentColor\"/><circle cx=\"37\" cy=\"10\" r=\"4\" fill=\"currentColor\"/><circle cx=\"37\" cy=\"54\" r=\"4\" fill=\"currentColor\"/><circle cx=\"24\" cy=\"45\" r=\"4\" fill=\"currentColor\"/><circle cx=\"14\" cy=\"37\" r=\"4\" fill=\"currentColor\"/><circle cx=\"14\" cy=\"27\" r=\"4\" fill=\"currentColor\"/><circle cx=\"46\" cy=\"21\" r=\"4\" fill=\"currentColor\"/><circle cx=\"46\" cy=\"44\" r=\"4\" fill=\"currentColor\"/><circle cx=\"51\" cy=\"32\" r=\"4\" fill=\"currentColor\"/>", "waveform": "<rect x=\"8\" y=\"24.5\" width=\"6\" height=\"15\" rx=\"3\" fill=\"currentColor\"/><rect x=\"18\" y=\"13.0\" width=\"6\" height=\"38\" rx=\"3\" fill=\"currentColor\"/><rect x=\"28\" y=\"3.0\" width=\"6\" height=\"58\" rx=\"3\" fill=\"currentColor\"/><rect x=\"38\" y=\"13.0\" width=\"6\" height=\"38\" rx=\"3\" fill=\"currentColor\"/><rect x=\"48\" y=\"24.5\" width=\"6\" height=\"15\" rx=\"3\" fill=\"currentColor\"/>"};
  /* Utility names that now draw the kit glyph. Names not listed keep the v1 stroke glyph (no kit equivalent yet). */
  var KITMAP = { "arrow-right": "arrow", plus: "plus", check: "check", x: "close", send: "send", mic: "mic", "mic-off": "mic-off", calendar: "calendar", compass: "explore", settings: "settings", waveform: "waveform", leaf: "leaf", pause: "pause", more: "more", stop: "stop", play: "play", sparkle: "spark" };
  Object.keys(KIT).forEach(function (k) { if (!KITMAP[k] && !P[k] && !FILLED[k]) KITMAP[k] = k; });
  var BRAND = { voice: "mic", discover: "compass", plan: "calendar", create: "pen", connect: "users", reflect: "reflect", explore: "compass", overview: "home", request: "bell", notes: "file", pipon: "brand" };
  var OVERRIDES = {};
  function resolveIcon(name) {
    if (OVERRIDES[name]) return { o: OVERRIDES[name] };
    var util = BRAND[name] || name;
    return { n: util };
  }
  function Icon(props) {
    var name = props.name, size = props.size || "md", label = props.label, r = resolveIcon(name), inner, kit = null, vb = "0 0 24 24";
    if (r.o) { vb = r.o.viewBox || vb; inner = typeof r.o.render === "function" ? r.o.render(h) : h("path", { d: r.o.path }); }
    else if (KITMAP[r.n]) { vb = "0 0 64 64"; kit = KIT[KITMAP[r.n]]; }
    else inner = FILLED[r.n] || h("path", { d: P[r.n] || P["x"] });
    return h("svg", { className: cx("pp-icon", "pp-icon--" + size, kit && "pp-icon--kit", props.className), viewBox: vb, dangerouslySetInnerHTML: kit ? { __html: kit } : undefined, "data-icon": name, "data-icon-tier": BRAND[name] || (r.o && !P[name] && !FILLED[name]) ? "brand" : "utility", "aria-hidden": label ? undefined : true, role: label ? "img" : undefined, "aria-label": label, focusable: "false" }, kit ? undefined : inner);
  }
  Icon.utility = Object.keys(P).concat(Object.keys(FILLED)).concat(Object.keys(KITMAP).filter(function (k) { return !P[k] && !FILLED[k]; }));
  Icon.kit = Object.keys(KITMAP);
  Icon.brand = Object.keys(BRAND);
  Icon.names = Icon.utility.concat(Icon.brand);
  Icon.brandSource = function (name) { return OVERRIDES[name] ? "custom" : BRAND[name]; };
  /* Swap brand icons at app start: registerIcons({ voice: { path: "M…" } }) or { render: function (h) { return h("circle", {…}); }, viewBox: "0 0 24 24" }.
     Utility names can also be overridden, but only do so deliberately: they are shared across every component. */
  function registerIcons(map) { Object.keys(map || {}).forEach(function (k) { if (map[k]) OVERRIDES[k] = map[k]; else delete OVERRIDES[k]; }); }
  function resetIcons() { OVERRIDES = {}; }
  function ic(x, size) { return x ? (typeof x === "string" ? h(Icon, { name: x, size: size }) : x) : null; }

  /* ---------- Surface ---------- */
  var Surface = React.forwardRef(function Surface(props, ref) {
    var t = props.treatment || "solid", el = props.as || "div";
    var elev = props.elevation != null ? props.elevation : (t === "solid" ? 0 : null);
    return h(el, Object.assign(omit(props, ["treatment", "as", "padding", "radius", "elevation", "className", "theme"]), {
      className: cx("pp-surface", "pp-surface--" + t, "pp-surface--pad-" + (props.padding || "md"), props.radius && props.radius !== "lg" ? "pp-surface--radius-" + props.radius : null, elev != null ? "pp-surface--elev-" + elev : null, props.className),
      "data-theme": props.theme, ref: ref
    }), props.children);
  });

  /* ---------- Button ---------- */
  var Button = React.forwardRef(function Button(props, ref) {
    var v = props.variant || "primary", s = props.size || "md";
    var rest = omit(props, ["variant", "size", "iconStart", "iconEnd", "loading", "fullWidth", "state", "className", "children"]);
    return h("button", Object.assign({ type: "button", ref: ref }, rest, {
      className: cx("pp-btn", "pp-btn--" + v, "pp-btn--" + s, props.fullWidth && "pp-btn--block", props.loading && "is-loading", stateClass(props.state), props.className),
      disabled: props.disabled || props.state === "disabled", "aria-busy": props.loading || undefined
    }), ic(props.iconStart, s === "sm" ? "sm" : "md"), props.children != null ? h("span", { className: "pp-btn__label" }, props.children) : null, ic(props.iconEnd, s === "sm" ? "sm" : "md"), props.loading ? h("span", { className: "pp-spinner", "aria-hidden": true }) : null);
  });
  var IconButton = React.forwardRef(function IconButton(props, ref) {
    var v = props.variant || "tonal", s = props.size || "md";
    var rest = omit(props, ["variant", "size", "icon", "label", "loading", "state", "className", "pressed"]);
    return h("button", Object.assign({ type: "button", ref: ref }, rest, {
      className: cx("pp-btn", "pp-btn--icon", "pp-btn--" + v, "pp-btn--" + s, props.loading && "is-loading", stateClass(props.state), props.className),
      "aria-label": props.label, "aria-pressed": props.pressed, disabled: props.disabled || props.state === "disabled", "aria-busy": props.loading || undefined
    }), h(Icon, { name: props.icon, size: s === "lg" ? "lg" : s === "sm" ? "sm" : "md" }), props.loading ? h("span", { className: "pp-spinner", "aria-hidden": true }) : null);
  });
  function ButtonGroup(props) {
    return h("div", { role: "group", "aria-label": props.label, className: cx("pp-btn-group", props.orientation === "vertical" && "pp-btn-group--vertical", props.align && props.align !== "start" && "pp-btn-group--" + props.align, props.stackOnMobile !== false && "pp-btn-group--stack-mobile", props.className) }, props.children);
  }

  /* ---------- Chip ---------- */
  function Chip(props) {
    var kind = props.kind || "filter";
    var sv = useValue(props.selected, !!props.defaultSelected, props.onSelectedChange);
    var isFilter = kind === "filter";
    return h("button", {
      type: "button", disabled: props.disabled,
      className: cx("pp-chip", "pp-chip--" + kind, props.size === "md" && "pp-chip--md", stateClass(props.state), props.className),
      "aria-pressed": isFilter ? !!sv[0] : undefined,
      onClick: function (e) { if (isFilter) sv[1](!sv[0], e); if (props.onClick) props.onClick(e); }
    }, isFilter ? h(Icon, { name: "check", size: "sm", className: "pp-chip__check" }) : null, ic(props.icon, "sm"), h("span", null, props.children),
      props.onRemove ? h("span", { className: "pp-chip__remove", role: "button", tabIndex: 0, "aria-label": "Remove " + (typeof props.children === "string" ? props.children : ""), onClick: function (e) { e.stopPropagation(); props.onRemove(e); }, onKeyDown: function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); props.onRemove(e); } } }, h(Icon, { name: "x", size: "sm" })) : null);
  }

  /* ---------- Field shell ---------- */
  function Field(p, id, control, count) {
    var helpId = id + "-help";
    var hasHelp = p.error || p.helperText;
    return h("div", { className: cx("pp-field", p.className) },
      p.label ? h("label", { className: cx("pp-field__label", p.hideLabel && "pp-vh"), htmlFor: id }, p.label, p.required ? h("span", { className: "pp-field__req" }, "Required") : null, p.optional ? h("span", { className: "pp-field__req" }, "Optional") : null) : null,
      control,
      (hasHelp || count) ? h("div", { className: "pp-field__meta" },
        hasHelp ? h("span", { id: helpId, className: cx("pp-field__help", p.error && "pp-field__help--error") }, p.error ? h(Icon, { name: "alert", size: "sm" }) : null, h("span", null, p.error || p.helperText)) : null, count) : null);
  }
  function ctrlProps(p, id) {
    return { id: id, "aria-invalid": p.error ? true : undefined, "aria-describedby": (p.error || p.helperText) ? id + "-help" : undefined, required: p.required, disabled: p.disabled, readOnly: p.readOnly };
  }
  function ctrlClass(p, extra) {
    return cx("pp-control", extra, p.size && p.size !== "md" && "pp-control--" + p.size, p.error && "is-invalid", p.disabled && "is-disabled", p.readOnly && "is-readonly", stateClass(p.state));
  }
  var FIELD_KEYS = ["label", "hideLabel", "helperText", "error", "size", "iconStart", "iconEnd", "state", "className", "optional", "onValueChange", "value", "defaultValue", "maxLength", "showCount", "rows", "options", "placeholder", "onClear"];

  function TextField(props) {
    var auto = useId(), id = props.id || auto;
    var v = useValue(props.value, props.defaultValue || "", props.onValueChange);
    var input = h("input", Object.assign({ type: "text" }, omit(props, FIELD_KEYS), ctrlProps(props, id), { value: v[0], placeholder: props.placeholder, maxLength: props.maxLength, onChange: function (e) { v[1](e.target.value, e); } }));
    var count = props.showCount && props.maxLength ? h("span", { className: "pp-field__count", "aria-live": "polite" }, (v[0] || "").length + "/" + props.maxLength) : null;
    return Field(props, id, h("div", { className: ctrlClass(props) }, ic(props.iconStart, "md"), input, ic(props.iconEnd, "md")), count);
  }
  function SearchField(props) {
    var auto = useId(), id = props.id || auto;
    var v = useValue(props.value, props.defaultValue || "", props.onValueChange);
    var ref = useRef(null);
    var input = h("input", Object.assign({ type: "search", ref: ref }, omit(props, FIELD_KEYS), ctrlProps(props, id), { value: v[0], placeholder: props.placeholder || "Search", "aria-label": props.label ? undefined : (props.placeholder || "Search"), onChange: function (e) { v[1](e.target.value, e); }, onKeyDown: function (e) { if (e.key === "Escape" && v[0]) { v[1]("", e); } } }));
    var clear = v[0] ? h("button", { type: "button", className: "pp-control__btn", "aria-label": "Clear search", onClick: function (e) { v[1]("", e); if (props.onClear) props.onClear(); if (ref.current) ref.current.focus(); } }, h(Icon, { name: "x", size: "sm" })) : null;
    return Field(Object.assign({}, props, { hideLabel: props.hideLabel !== false }), id, h("div", { role: "search", className: ctrlClass(props, "pp-control--search") }, h(Icon, { name: "search", size: "md" }), input, clear));
  }
  function TextArea(props) {
    var auto = useId(), id = props.id || auto;
    var v = useValue(props.value, props.defaultValue || "", props.onValueChange);
    var ref = useRef(null);
    useEffect(function () { if (props.autoResize !== false && ref.current) { ref.current.style.height = "auto"; ref.current.style.height = ref.current.scrollHeight + "px"; } }, [v[0]]);
    var ta = h("textarea", Object.assign({ ref: ref }, omit(props, FIELD_KEYS.concat(["autoResize"])), ctrlProps(props, id), { rows: props.rows || 3, value: v[0], placeholder: props.placeholder, maxLength: props.maxLength, onChange: function (e) { v[1](e.target.value, e); } }));
    var count = props.maxLength && props.showCount !== false ? h("span", { className: "pp-field__count" }, (v[0] || "").length + "/" + props.maxLength) : null;
    return Field(props, id, h("div", { className: ctrlClass(props, "pp-control--area") }, ta), count);
  }
  function Select(props) {
    var auto = useId(), id = props.id || auto;
    var v = useValue(props.value, props.defaultValue != null ? props.defaultValue : "", props.onValueChange);
    var opts = (props.options || []).map(function (o) { o = typeof o === "string" ? { value: o, label: o } : o; return h("option", { key: o.value, value: o.value, disabled: o.disabled }, o.label); });
    if (props.placeholder) opts.unshift(h("option", { key: "__ph", value: "", disabled: true }, props.placeholder));
    var sel = h("select", Object.assign({}, omit(props, FIELD_KEYS), ctrlProps(props, id), { value: v[0], className: v[0] === "" ? "is-placeholder" : undefined, onChange: function (e) { v[1](e.target.value, e); } }), opts);
    return Field(props, id, h("div", { className: ctrlClass(props, "pp-control--select") }, ic(props.iconStart, "md"), sel, h(Icon, { name: "chevron-down", size: "md", className: "pp-select__chev" })));
  }

  /* ---------- Checkbox / Radio ---------- */
  function Checkbox(props) {
    var ref = useRef(null), auto = useId(), id = props.id || auto;
    var v = useValue(props.checked, !!props.defaultChecked, props.onCheckedChange);
    useEffect(function () { if (ref.current) ref.current.indeterminate = !!props.indeterminate; }, [props.indeterminate]);
    return h("label", { className: cx("pp-check", props.disabled && "is-disabled", props.error && "is-invalid", props.className), htmlFor: id },
      h("input", { ref: ref, id: id, type: "checkbox", className: cx("pp-check__box", stateClass(props.state)), checked: !!v[0], disabled: props.disabled, name: props.name, value: props.value, "aria-invalid": props.error || undefined, "aria-describedby": props.description ? id + "-d" : undefined, onChange: function (e) { v[1](e.target.checked, e); } }),
      h("span", { className: "pp-check__text" }, h("span", null, props.label), props.description ? h("span", { id: id + "-d", className: "pp-check__desc" }, props.description) : null));
  }
  function RadioGroup(props) {
    var auto = useId(), name = props.name || auto;
    var v = useValue(props.value, props.defaultValue, props.onValueChange);
    return h("fieldset", { className: cx("pp-radiogroup", props.orientation === "horizontal" && "pp-radiogroup--horizontal", props.className), disabled: props.disabled },
      props.label ? h("legend", { className: props.hideLabel ? "pp-vh" : undefined }, props.label) : null,
      h("div", { className: "pp-radiogroup__items" }, (props.options || []).map(function (o) {
        var oid = name + "-" + o.value, dis = props.disabled || o.disabled;
        return h("label", { key: o.value, className: cx("pp-check", dis && "is-disabled"), htmlFor: oid },
          h("input", { id: oid, type: "radio", name: name, value: o.value, className: "pp-check__box pp-check__box--radio", checked: v[0] === o.value, disabled: dis, onChange: function (e) { v[1](o.value, e); } }),
          h("span", { className: "pp-check__text" }, h("span", null, o.label), o.description ? h("span", { className: "pp-check__desc" }, o.description) : null));
      })));
  }

  /* ---------- Switch ---------- */
  function Switch(props) {
    var auto = useId(), id = props.id || auto;
    var v = useValue(props.checked, !!props.defaultChecked, props.onCheckedChange);
    var on = !!v[0];
    var sw = h("button", {
      type: "button", role: "switch", id: id, "aria-checked": on, disabled: props.disabled,
      "aria-labelledby": props.label ? id + "-l" : undefined, "aria-label": props.label ? undefined : props.ariaLabel, "aria-describedby": props.description ? id + "-d" : undefined,
      className: cx("pp-switch", props.size === "sm" && "pp-switch--sm", stateClass(props.state)),
      onClick: function (e) { v[1](!on, e); }
    }, props.showState !== false ? h("span", { className: "pp-switch__state", "aria-hidden": true }, on ? "On" : "Off") : null,
      h("span", { className: "pp-switch__track", "aria-hidden": true }, h("span", { className: "pp-switch__knob" }, h(Icon, { name: "spark", size: "sm" }))));
    if (!props.label) return sw;
    return h("div", { className: cx("pp-switch-row", props.className) },
      h("div", { className: "pp-switch-row__text" }, h("span", { id: id + "-l", className: "pp-switch-row__label" }, props.label), props.description ? h("span", { id: id + "-d", className: "pp-switch-row__desc" }, props.description) : null), sw);
  }

  /* ---------- OptionList ---------- */
  function OptionList(props) {
    var multiple = props.type === "multiple";
    var v = useValue(props.value, props.defaultValue != null ? props.defaultValue : (multiple ? [] : null), props.onValueChange);
    var refs = useRef([]);
    var opts = props.options || [];
    var isOn = function (val) { return multiple ? (v[0] || []).indexOf(val) >= 0 : v[0] === val; };
    var focusIdx = Math.max(0, opts.findIndex(function (o) { return isOn(o.value); }));
    function pick(o, e) {
      if (o.disabled) return;
      if (multiple) { var a = (v[0] || []).slice(), i = a.indexOf(o.value); if (i >= 0) a.splice(i, 1); else a.push(o.value); v[1](a, e); } else v[1](o.value, e);
    }
    function key(e, i) {
      if (multiple) return;
      var d = (e.key === "ArrowDown" || e.key === "ArrowRight") ? 1 : (e.key === "ArrowUp" || e.key === "ArrowLeft") ? -1 : 0;
      if (!d) return; e.preventDefault();
      var n = i; do { n = (n + d + opts.length) % opts.length; } while (opts[n].disabled && n !== i);
      pick(opts[n], e); if (refs.current[n]) refs.current[n].focus();
    }
    var lid = useId();
    return h("div", { className: cx("pp-options", props.surface === "glass" && "pp-options--glass", props.className), role: multiple ? "group" : "radiogroup", "aria-labelledby": props.label ? lid : undefined, "aria-label": props.label ? undefined : props.ariaLabel },
      props.label ? h("div", { id: lid, className: cx("pp-options__label", props.hideLabel && "pp-vh") }, props.label) : null,
      opts.map(function (o, i) {
        return h("button", {
          key: o.value, ref: function (el) { refs.current[i] = el; }, type: "button", role: multiple ? "checkbox" : "radio", "aria-checked": isOn(o.value), "aria-disabled": o.disabled || undefined,
          tabIndex: multiple ? 0 : (i === focusIdx ? 0 : -1), className: cx("pp-option", multiple && "pp-option--multiple", stateClass(o.state)),
          onClick: function (e) { pick(o, e); }, onKeyDown: function (e) { key(e, i); }
        }, h("span", { className: "pp-option__ind", "aria-hidden": true }),
          h("span", { className: "pp-option__body" }, h("span", null, o.label), o.description ? h("span", { className: "pp-option__desc" }, o.description) : null),
          o.trailing ? h("span", { className: "pp-option__trail" }, o.trailing) : null);
      }));
  }

  /* ---------- Slider ---------- */
  function Slider(props) {
    var auto = useId(), id = props.id || auto;
    var min = props.min != null ? props.min : 0, max = props.max != null ? props.max : 100;
    var v = useValue(props.value, props.defaultValue != null ? props.defaultValue : min, props.onValueChange);
    var pct = ((v[0] - min) / (max - min)) * 100;
    var fmt = props.formatValue || function (x) { return String(x); };
    return h("div", { className: cx("pp-slider", props.className) },
      (props.label || props.showValue) ? h("div", { className: "pp-slider__head" }, props.label ? h("label", { htmlFor: id, className: cx("pp-field__label", props.hideLabel && "pp-vh") }, props.label) : h("span"), props.showValue !== false ? h("span", { className: "pp-slider__value", "aria-hidden": true }, fmt(v[0])) : null) : null,
      h("div", { className: "pp-slider__row" }, ic(props.iconStart, "md"),
        h("input", { id: id, type: "range", min: min, max: max, step: props.step || 1, value: v[0], disabled: props.disabled, "aria-valuetext": fmt(v[0]), "aria-label": props.label ? undefined : props.ariaLabel, style: { "--p": pct + "%" }, onChange: function (e) { v[1](Number(e.target.value), e); } }),
        ic(props.iconEnd, "md")));
  }

  /* =================== Stage 3b · Navigation =================== */
  var useLayoutEffect = React.useLayoutEffect, useCallback = React.useCallback;
  function count(n) { return n != null ? h("span", { className: "pp-count", "aria-label": n + " items" }, n) : null; }
  function rove(e, i, list, onMove, vertical) {
    var k = e.key, n = null, len = list.length;
    var next = vertical ? "ArrowDown" : "ArrowRight", prev = vertical ? "ArrowUp" : "ArrowLeft";
    function step(from, d) { var j = from; for (var c = 0; c < len; c++) { j = (j + d + len) % len; if (!list[j].disabled) return j; } return from; }
    if (k === next) n = step(i, 1); else if (k === prev) n = step(i, -1); else if (k === "Home") n = step(-1, 1); else if (k === "End") n = step(len, -1);
    if (n != null) { e.preventDefault(); onMove(n); }
  }

  /* ---------- Tabs ---------- */
  function Tabs(props) {
    var items = props.items || [], base = useId();
    var v = useValue(props.value, props.defaultValue != null ? props.defaultValue : (items[0] && items[0].value), props.onValueChange);
    var refs = useRef([]), listRef = useRef(null), fit = useState(true);
    useLayoutEffect(function () { var l = listRef.current; if (!l) return; var f = function () { fit[1](l.scrollWidth <= l.clientWidth + 1); }; f(); var ro = new ResizeObserver(f); ro.observe(l); return function () { ro.disconnect(); }; }, []);
    var cur = items.find(function (t) { return t.value === v[0]; });
    function go(i, e) { v[1](items[i].value, e); var el = refs.current[i]; if (el) { el.focus(); el.scrollIntoView({ block: "nearest", inline: "nearest" }); } }
    var hasPanels = items.some(function (t) { return t.content != null; });
    return h("div", { className: cx("pp-tabs", "pp-tabs--" + (props.variant || "underline"), props.size === "sm" && "pp-tabs--sm", props.fullWidth && "pp-tabs--full", props.className) },
      h("div", { ref: listRef, role: "tablist", "aria-label": props.ariaLabel, className: cx("pp-tablist", fit[0] && "is-fit") }, items.map(function (t, i) {
        var on = t.value === v[0];
        return h("button", { key: t.value, ref: function (el) { refs.current[i] = el; }, type: "button", role: "tab", id: base + "-t-" + t.value, "aria-selected": on, "aria-controls": hasPanels ? base + "-p-" + t.value : undefined, tabIndex: on ? 0 : -1, disabled: t.disabled, className: cx("pp-tab", stateClass(t.state)),
          onClick: function (e) { v[1](t.value, e); }, onKeyDown: function (e) { rove(e, i, items, function (n) { go(n, e); }); } }, ic(t.icon, "md"), h("span", null, t.label), count(t.count));
      })),
      hasPanels && cur ? h("div", { role: "tabpanel", id: base + "-p-" + cur.value, "aria-labelledby": base + "-t-" + cur.value, tabIndex: 0, className: "pp-tabpanel" }, cur.content) : null);
  }

  /* ---------- SegmentedControl ---------- */
  function SegmentedControl(props) {
    var opts = props.options || [];
    var v = useValue(props.value, props.defaultValue != null ? props.defaultValue : (opts[0] && opts[0].value), props.onValueChange);
    var refs = useRef([]), thumb = useRef(null), wrap = useRef(null);
    var asTabs = props.mode === "view";
    var idx = Math.max(0, opts.findIndex(function (o) { return o.value === v[0]; }));
    function place() { var b = refs.current[idx], t = thumb.current; if (b && t) { t.style.width = b.offsetWidth + "px"; t.style.transform = "translateX(" + b.offsetLeft + "px)"; } }
    useLayoutEffect(function () { place(); var ro = new ResizeObserver(place); if (wrap.current) ro.observe(wrap.current); return function () { ro.disconnect(); }; });
    return h("div", { ref: wrap, role: asTabs ? "tablist" : "radiogroup", "aria-label": props.ariaLabel, className: cx("pp-seg", props.size && props.size !== "md" && "pp-seg--" + props.size, props.fullWidth && "pp-seg--full", props.className) },
      h("span", { ref: thumb, className: "pp-seg__thumb", "aria-hidden": true }),
      opts.map(function (o, i) {
        var on = i === idx, a = {};
        a[asTabs ? "aria-selected" : "aria-checked"] = on;
        return h("button", Object.assign(a, { key: o.value, ref: function (el) { refs.current[i] = el; }, type: "button", role: asTabs ? "tab" : "radio", tabIndex: on ? 0 : -1, disabled: o.disabled, className: "pp-seg__opt", "aria-label": o.label && !o.showLabel && o.iconOnly ? o.label : undefined,
          onClick: function (e) { v[1](o.value, e); }, onKeyDown: function (e) { rove(e, i, opts, function (n) { v[1](opts[n].value, e); if (refs.current[n]) refs.current[n].focus(); }); } }), ic(o.icon, "sm"), o.iconOnly ? null : h("span", null, o.label));
      }));
  }

  /* ---------- TopBar ---------- */
  function TopBar(props) {
    var variant = props.variant || "mobile", t = props.treatment || "solid";
    var actions = (props.actions || []).map(function (a, i) { return h(IconButton, { key: i, variant: "ghost", icon: a.icon, label: a.label, onClick: a.onClick }); });
    var nv = useValue(props.current, props.defaultCurrent != null ? props.defaultCurrent : (props.nav && props.nav[0] && props.nav[0].value), props.onNavigate);
    var cls = cx("pp-topbar", "pp-topbar--" + variant, "pp-topbar--" + t, props.floating && "pp-topbar--floating", props.sticky && "pp-topbar--sticky", props.titleAlign === "start" && "pp-topbar--start", props.className);
    if (variant === "desktop") {
      return h("header", { className: cls, "data-theme": props.theme }, h("div", { className: "pp-topbar__row" },
        props.brand !== false ? h("a", { className: "pp-topbar__brand pp-focus", href: props.brandHref || "#", "aria-label": (props.brand || "pippa") + " home", onClick: function (e) { if (!props.brandHref) e.preventDefault(); } }, props.brand || "pippa") : null,
        props.nav ? h("nav", { className: "pp-topbar__nav", "aria-label": "Main" }, props.nav.map(function (n) {
          return h("a", { key: n.value, href: n.href || "#", className: "pp-navlink", "aria-current": nv[0] === n.value ? "page" : undefined, onClick: function (e) { if (!n.href) e.preventDefault(); nv[1](n.value, e); } }, ic(n.icon, "sm"), n.label);
        })) : null,
        h("div", { className: "pp-topbar__actions" },
          props.search ? h("div", { className: "pp-topbar__search" }, h(SearchField, { size: "sm", placeholder: typeof props.search === "string" ? props.search : "Search anything" })) : null,
          props.search ? h("span", { className: "pp-topbar__menu" }, h(IconButton, { variant: "ghost", icon: "search", label: "Search" })) : null,
          actions,
          props.nav ? h("span", { className: "pp-topbar__menu" }, h(IconButton, { variant: "ghost", icon: "more", label: "Open menu", onClick: props.onMenu })) : null,
          props.avatar ? h("button", { type: "button", className: "pp-avatar pp-focus", "aria-label": "Account" }, props.avatar) : null)));
    }
    var lead = props.onBack || props.back ? h(IconButton, { variant: "ghost", icon: "arrow-left", label: props.backLabel || "Back", onClick: props.onBack }) : (props.leading || h("span", { style: { width: "44px" } }));
    return h("header", { className: cls, "data-theme": props.theme },
      h("div", { className: "pp-topbar__row" }, h("div", { className: "pp-topbar__lead" }, lead),
        h("div", { className: "pp-topbar__title", "aria-hidden": variant === "large" ? true : undefined }, props.title, props.subtitle && variant !== "large" ? h("small", null, props.subtitle) : null),
        h("div", { className: "pp-topbar__actions", style: { minWidth: "44px", justifyContent: "flex-end" } }, actions)),
      variant === "large" ? h("h1", { className: "pp-topbar__large", style: { margin: 0 } }, props.title, props.subtitle ? h("small", null, props.subtitle) : null) : null);
  }

  /* ---------- BottomNav ---------- */
  function BottomNav(props) {
    var items = props.items || [];
    var v = useValue(props.value, props.defaultValue != null ? props.defaultValue : (items[0] && items[0].value), props.onValueChange);
    var mid = Math.floor(items.length / 2);
    var kids = [];
    items.forEach(function (it, i) {
      if (props.centerAction && i === mid) kids.push(h("span", { key: "__c", className: "pp-bottomnav__center" }, h(IconButton, { variant: "accent", size: props.centerAction.size || "md", icon: props.centerAction.icon || "voice", label: props.centerAction.label || "Speak", onClick: props.centerAction.onClick })));
      var on = it.value === v[0];
      kids.push(h("button", { key: it.value, type: "button", className: "pp-bnitem", "aria-current": on ? "page" : undefined, onClick: function (e) { v[1](it.value, e); } },
        h("span", { className: "pp-bnitem__ind" }, h(Icon, { name: it.icon, size: "lg" })), h("span", { className: "pp-bnitem__label" }, it.label),
        it.badge ? h("span", { className: "pp-bnitem__dot", "aria-label": it.badge + " new" }, it.badge) : null));
    });
    return h("nav", { "aria-label": props.ariaLabel || "Main", "data-theme": props.theme, className: cx("pp-bottomnav", "pp-bottomnav--" + (props.treatment || "solid"), props.floating !== false ? "pp-bottomnav--floating" : "pp-bottomnav--docked", props.labels === "current" && "pp-bottomnav--compact", props.centerAction && "pp-bottomnav--center", props.className) },
      h("div", { className: "pp-bottomnav__bar" }, kids));
  }

  /* ---------- Sidebar ---------- */
  function Sidebar(props) {
    var all = []; (props.sections || []).forEach(function (s) { all = all.concat(s.items); });
    var v = useValue(props.value, props.defaultValue != null ? props.defaultValue : (all[0] && all[0].value), props.onValueChange);
    var c = useValue(props.collapsed, !!props.defaultCollapsed, props.onCollapsedChange);
    return h("nav", { "aria-label": props.ariaLabel || "Main", className: cx("pp-sidebar", c[0] && "pp-sidebar--collapsed", props.floating && "pp-sidebar--floating", props.treatment === "glass" && "pp-sidebar--glass", props.className), "data-theme": props.theme },
      h("div", { className: "pp-sidebar__head" }, h("span", { className: "pp-sidebar__brand" }, props.brand || "pippa"),
        props.collapsible !== false ? h(IconButton, { variant: "ghost", size: "sm", icon: c[0] ? "chevron-right" : "chevron-left", label: c[0] ? "Expand sidebar" : "Collapse sidebar", "aria-expanded": !c[0], onClick: function (e) { c[1](!c[0], e); } }) : null),
      (props.sections || []).map(function (s, si) {
        return h("div", { key: si, className: "pp-sidebar__sec", role: "group", "aria-label": s.title }, s.title ? h("div", { className: "pp-sidebar__sectitle", "aria-hidden": true }, s.title) : null,
          s.items.map(function (it) {
            var on = it.value === v[0];
            return h("a", { key: it.value, href: it.href || "#", className: "pp-sideitem", "aria-current": on ? "page" : undefined, "aria-disabled": it.disabled || undefined, title: c[0] ? it.label : undefined, "aria-label": c[0] ? it.label + (it.count != null ? ", " + it.count : "") : undefined,
              onClick: function (e) { if (!it.href) e.preventDefault(); if (!it.disabled) v[1](it.value, e); } }, h(Icon, { name: it.icon, size: "md" }), h("span", { className: "pp-sideitem__label" }, it.label), count(it.count));
          }));
      }),
      props.footer ? h("div", { className: "pp-sidebar__foot" }, props.footer) : null);
  }

  /* ---------- popover helpers ---------- */
  function useDismiss(open, setOpen, refs) {
    useEffect(function () {
      if (!open) return;
      function down(e) { if (!refs.some(function (r) { return r.current && r.current.contains(e.target); })) setOpen(false, true); }
      document.addEventListener("pointerdown", down);
      return function () { document.removeEventListener("pointerdown", down); };
    }, [open]);
  }
  function typeahead(buf, items, from, key) {
    if (key.length !== 1 || !/\S/.test(key)) return -1;
    buf.current.s += key.toLowerCase(); clearTimeout(buf.current.t); buf.current.t = setTimeout(function () { buf.current.s = ""; }, 500);
    for (var c = 1; c <= items.length; c++) { var j = (from + c) % items.length; var it = items[j]; if (it && !it.disabled && String(it.label).toLowerCase().indexOf(buf.current.s) === 0) return j; }
    return -1;
  }

  /* ---------- Menu ---------- */
  function Menu(props) {
    var o = useState(!!props.defaultOpen), open = o[0];
    var act = useState(-1), kbd = useState(false), checks = useState(function () { var m = {}; (props.items || []).forEach(function (it, i) { if (it.type === "checkbox" || it.type === "radio") m[i] = !!it.checked; }); return m; });
    var btn = useRef(null), wrapR = useRef(null), pop = useRef(null), buf = useRef({ s: "" }), id = useId();
    var items = props.items || [];
    var nav = []; items.forEach(function (it, i) { if (!it.type || it.type === "item" || it.type === "checkbox" || it.type === "radio") nav.push({ i: i, label: it.label, disabled: it.disabled }); });
    function setOpen(v, outside) { o[1](v); if (!v) { act[1](-1); if (!outside && btn.current) btn.current.focus(); } }
    useDismiss(open, setOpen, [wrapR]);
    var mounted = useRef(false);
    useEffect(function () { if (open && pop.current && mounted.current) pop.current.focus(); mounted.current = true; }, [open]);
    function first(d) { var k = d > 0 ? 0 : nav.length - 1; while (nav[k] && nav[k].disabled) k += d; return k; }
    function choose(n, e) {
      var it = items[n.i]; if (!it || it.disabled) return;
      if (it.type === "checkbox") { var m = Object.assign({}, checks[0]); m[n.i] = !m[n.i]; checks[1](m); if (it.onCheckedChange) it.onCheckedChange(m[n.i]); return; }
      if (it.type === "radio") { var r = Object.assign({}, checks[0]); items.forEach(function (x, j) { if (x.type === "radio" && x.group === it.group) r[j] = j === n.i; }); checks[1](r); if (it.onSelect) it.onSelect(); return; }
      if (it.onSelect) it.onSelect(e); setOpen(false);
    }
    function onKey(e) {
      var a = act[0]; kbd[1](true);
      if (e.key === "Escape" || e.key === "Tab") { if (e.key === "Escape") e.preventDefault(); setOpen(false, e.key === "Tab"); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Home" || e.key === "End") { e.preventDefault(); rove(e, a < 0 ? (e.key === "ArrowUp" ? 0 : -1 + nav.length) : a, nav, function (n) { act[1](n); }, true); return; }
      if ((e.key === "Enter" || e.key === " ") && a >= 0) { e.preventDefault(); choose(nav[a], e); return; }
      var t = typeahead(buf, nav, a, e.key); if (t >= 0) act[1](t);
    }
    var trig = props.trigger || {};
    var triggerEl = props.iconOnly
      ? h(IconButton, { ref: btn, variant: trig.variant || "ghost", icon: trig.icon || "more", label: props.label, "aria-haspopup": "menu", "aria-expanded": open, "aria-controls": open ? id : undefined, onClick: function () { setOpen(!open); act[1](first(1)); kbd[1](false); }, onKeyDown: function (e) { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); act[1](first(e.key === "ArrowDown" ? 1 : -1)); kbd[1](true); } } })
      : h(Button, { ref: btn, variant: trig.variant || "tonal", size: trig.size, iconStart: trig.icon, iconEnd: "chevron-down", "aria-haspopup": "menu", "aria-expanded": open, "aria-controls": open ? id : undefined, onClick: function () { setOpen(!open); act[1](first(1)); kbd[1](false); }, onKeyDown: function (e) { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); act[1](first(e.key === "ArrowDown" ? 1 : -1)); kbd[1](true); } } }, props.label);
    var ni = -1;
    return h("span", { className: "pp-menuwrap", ref: wrapR }, triggerEl,
      open ? h("div", { ref: pop, id: id, role: "menu", tabIndex: -1, "aria-label": props.label, "aria-activedescendant": act[0] >= 0 ? id + "-" + nav[act[0]].i : undefined, onKeyDown: onKey,
        className: cx("pp-popover", props.align === "end" && "pp-popover--end", props.treatment === "glass" && "pp-popover--glass") },
        items.map(function (it, i) {
          if (it.type === "separator") return h("div", { key: i, role: "separator", className: "pp-menusep" });
          if (it.type === "group") return h("div", { key: i, className: "pp-menugroup", role: "presentation" }, it.label);
          ni++; var my = ni, isC = it.type === "checkbox" || it.type === "radio";
          return h("div", { key: i, id: id + "-" + i, role: it.type === "checkbox" ? "menuitemcheckbox" : it.type === "radio" ? "menuitemradio" : "menuitem", "aria-checked": isC ? !!checks[0][i] : undefined, "aria-disabled": it.disabled || undefined,
            className: cx("pp-mitem", it.danger && "pp-mitem--danger", act[0] === my && "is-active", kbd[0] && "is-kbd"),
            onMouseEnter: function () { act[1](my); kbd[1](false); }, onClick: function (e) { choose(nav[my], e); } },
            isC ? h("span", { className: "pp-mitem__check" }, h(Icon, { name: "check", size: "md" })) : ic(it.icon, "md"),
            h("span", { className: "pp-mitem__label" }, it.label, it.description ? h("span", { className: "pp-mitem__desc" }, it.description) : null),
            it.shortcut ? h("span", { className: "pp-mitem__kbd", "aria-hidden": true }, it.shortcut) : null);
        })) : null);
  }

  /* ---------- Listbox (custom select) ---------- */
  function Listbox(props) {
    var opts = (props.options || []).map(function (x) { return typeof x === "string" ? { value: x, label: x } : x; });
    var multiple = !!props.multiple, auto = useId(), id = props.id || auto;
    var v = useValue(props.value, props.defaultValue != null ? props.defaultValue : (multiple ? [] : ""), props.onValueChange);
    var o = useState(!!props.defaultOpen), open = o[0], act = useState(-1), kbd = useState(false), lbMounted = useRef(false);
    var wrap = useRef(null), btn = useRef(null), list = useRef(null), buf = useRef({ s: "" });
    var isSel = function (val) { return multiple ? (v[0] || []).indexOf(val) >= 0 : v[0] === val; };
    function setOpen(val, outside) { o[1](val); if (!val && !outside && btn.current) btn.current.focus(); }
    useDismiss(open, setOpen, [wrap]);
    useEffect(function () { var first = !lbMounted.current; lbMounted.current = true; if (open && list.current) { if (!first) list.current.focus(); var el = list.current.querySelector(".is-active"); if (el) el.scrollIntoView({ block: "nearest" }); } }, [open, act[0]]);
    function openAt() { var i = opts.findIndex(function (x) { return isSel(x.value); }); act[1](i >= 0 ? i : opts.findIndex(function (x) { return !x.disabled; })); setOpen(true); }
    function pick(i, e) { var x = opts[i]; if (!x || x.disabled) return; if (multiple) { var a = (v[0] || []).slice(), k = a.indexOf(x.value); if (k >= 0) a.splice(k, 1); else a.push(x.value); v[1](a, e); } else { v[1](x.value, e); setOpen(false); } }
    function onKey(e) {
      kbd[1](true);
      if (e.key === "Escape") { e.preventDefault(); setOpen(false); return; }
      if (e.key === "Tab") { setOpen(false, true); return; }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(act[0], e); return; }
      if (["ArrowDown", "ArrowUp", "Home", "End"].indexOf(e.key) >= 0) { e.preventDefault(); rove(e, act[0], opts, function (n) { act[1](n); }, true); return; }
      var t = typeahead(buf, opts, act[0], e.key); if (t >= 0) act[1](t);
    }
    var label = multiple ? opts.filter(function (x) { return isSel(x.value); }).map(function (x) { return x.label; }).join(", ") : (opts.find(function (x) { return x.value === v[0]; }) || {}).label;
    var control = h("button", { ref: btn, id: id, type: "button", className: cx(ctrlClass(props, "pp-control--select pp-listbox-btn"), "pp-focus"), disabled: props.disabled,
        "aria-haspopup": "listbox", "aria-expanded": open, "aria-controls": open ? id + "-lb" : undefined, "aria-labelledby": props.label ? id + "-lab " + id : undefined, "aria-invalid": props.error ? true : undefined, "aria-describedby": (props.error || props.helperText) ? id + "-help" : undefined,
        onClick: function () { if (open) setOpen(false); else { kbd[1](false); openAt(); } }, onKeyDown: function (e) { if (["ArrowDown", "ArrowUp", "Enter", " "].indexOf(e.key) >= 0) { e.preventDefault(); kbd[1](true); openAt(); } } },
      ic(props.iconStart, "md"), h("span", { className: cx("pp-listbox-btn__value", !label && "is-placeholder") }, label || props.placeholder || "Choose"), h(Icon, { name: "chevron-down", size: "md", className: "pp-select__chev" }));
    var popup = open ? h("div", { ref: list, id: id + "-lb", role: "listbox", tabIndex: -1, "aria-multiselectable": multiple || undefined, "aria-labelledby": props.label ? id + "-lab" : undefined, "aria-activedescendant": act[0] >= 0 ? id + "-o" + act[0] : undefined, onKeyDown: onKey,
      className: cx("pp-popover pp-popover--block", props.treatment === "glass" && "pp-popover--glass") },
      opts.map(function (x, i) {
        return h("div", { key: x.value, id: id + "-o" + i, role: "option", "aria-selected": isSel(x.value), "aria-disabled": x.disabled || undefined, className: cx("pp-mitem", act[0] === i && "is-active", kbd[0] && "is-kbd"),
          onMouseEnter: function () { act[1](i); kbd[1](false); }, onClick: function (e) { pick(i, e); } },
          ic(x.icon, "md"), h("span", { className: "pp-mitem__label" }, x.label, x.description ? h("span", { className: "pp-mitem__desc" }, x.description) : null), h("span", { className: "pp-mitem__check" }, h(Icon, { name: "check", size: "md" })));
      })) : null;
    return h("div", { className: cx("pp-field", props.className), ref: wrap },
      props.label ? h("span", { id: id + "-lab", className: cx("pp-field__label", props.hideLabel && "pp-vh") }, props.label) : null,
      h("div", { className: "pp-menuwrap pp-menuwrap--block" }, control, popup),
      (props.error || props.helperText) ? h("span", { id: id + "-help", className: cx("pp-field__help", props.error && "pp-field__help--error") }, props.error ? h(Icon, { name: "alert", size: "sm" }) : null, h("span", null, props.error || props.helperText)) : null);
  }

  /* ---------- Breadcrumbs ---------- */
  function Breadcrumbs(props) {
    var items = props.items || [], max = props.maxItems || 4;
    var ex = useState(false);
    var shown = items.map(function (it, i) { return { it: it, i: i }; });
    var collapsed = !ex[0] && items.length > max;
    if (collapsed) shown = [shown[0], { ellipsis: true }].concat(shown.slice(items.length - (max - 2)));
    function link(it) { return h("a", { className: "pp-bc__link", href: it.href || "#", onClick: function (e) { if (!it.href) e.preventDefault(); if (it.onClick) it.onClick(e); } }, ic(it.icon, "sm"), it.label); }
    var parent = items.length > 1 ? items[items.length - 2] : null;
    return h("nav", { "aria-label": props.ariaLabel || "Breadcrumb", className: cx("pp-bc", props.className) },
      h("ol", null, shown.map(function (s, k) {
        var last = k === shown.length - 1;
        return h("li", { key: s.ellipsis ? "e" : s.i },
          s.ellipsis ? h("button", { type: "button", className: "pp-bc__link", "aria-label": "Show " + (items.length - max + 1) + " hidden levels", onClick: function () { ex[1](true); } }, h(Icon, { name: "more", size: "sm" }))
            : last ? h("span", { className: "pp-bc__current", "aria-current": "page" }, s.it.label) : link(s.it),
          last ? null : h(Icon, { name: "chevron-right", size: "sm", className: "pp-bc__sep" }));
      })),
      parent ? h("a", { className: "pp-bc__link pp-bc__back", href: parent.href || "#", onClick: function (e) { if (!parent.href) e.preventDefault(); if (parent.onClick) parent.onClick(e); } }, h(Icon, { name: "arrow-left", size: "sm" }), parent.label) : null);
  }

  /* =================== Stage 3c · Feedback & overlays =================== */
  var TONE_ICON = { info: "info", success: "check", warning: "alert", error: "alert", neutral: "info" };

  /* ---------- Badge ---------- */
  function Badge(props) {
    var tone = props.tone || "neutral";
    if (props.variant === "count" || props.variant === "pip") {
      var b = h("span", { className: cx("pp-badge", "pp-badge--" + props.variant, props.className), "aria-label": props.ariaLabel || (props.variant === "count" ? props.children + " new" : "New") }, props.variant === "count" ? (props.max && props.children > props.max ? props.max + "+" : props.children) : null);
      return props.anchor ? h("span", { className: "pp-badge-anchor" }, props.anchor, b) : b;
    }
    return h("span", { className: cx("pp-badge", "pp-badge--" + (props.variant === "outline" ? "outline" : tone), props.size === "sm" && "pp-badge--sm", props.className) },
      props.dot ? h("span", { className: "pp-badge__dot", "aria-hidden": true }) : ic(props.icon, "sm"), props.children);
  }

  /* ---------- Banner ---------- */
  function Banner(props) {
    var tone = props.tone || "info", open = useState(true);
    if (!open[0]) return null;
    return h("div", { role: tone === "error" || tone === "warning" ? "alert" : "status", className: cx("pp-banner", "pp-banner--" + tone, props.layout === "page" && "pp-banner--page", props.className) },
      h(Icon, { name: props.icon || TONE_ICON[tone], size: "md", className: "pp-banner__icon" }),
      h("div", { className: "pp-banner__body" }, props.title ? h("div", { className: "pp-banner__title" }, props.title) : null, props.children ? h("div", { className: "pp-banner__text" }, props.children) : null,
        props.actions ? h("div", { className: "pp-banner__actions" }, props.actions) : null),
      props.dismissible ? h(IconButton, { variant: "ghost", size: "sm", icon: "x", label: "Dismiss", className: "pp-banner__close", onClick: function () { open[1](false); if (props.onDismiss) props.onDismiss(); } }) : null);
  }

  /* ---------- Toast ---------- */
  function Toast(props) {
    var tone = props.tone || "success";
    return h("div", { className: cx("pp-toast", "pp-toast--" + tone, props.description && "pp-toast--multi", props.className), role: tone === "error" ? "alert" : undefined, "data-theme": props.theme, onMouseEnter: props.onMouseEnter, onMouseLeave: props.onMouseLeave, onFocus: props.onFocus, onBlur: props.onBlur },
      h("span", { className: "pp-toast__ic", "aria-hidden": true }, h(Icon, { name: props.icon || (tone === "success" ? "check" : TONE_ICON[tone]), size: "sm" })),
      h("div", { className: "pp-toast__body" }, props.title || props.children, props.description ? h("span", { className: "pp-toast__desc" }, props.description) : null),
      props.action ? h("button", { type: "button", className: "pp-toast__action", onClick: props.action.onClick }, props.action.label) : null,
      props.onClose ? h("button", { type: "button", className: "pp-toast__close", "aria-label": "Dismiss notification", onClick: props.onClose }, h(Icon, { name: "x", size: "sm" })) : null);
  }
  var ToastCtx = React.createContext(null);
  function ToastItem(p) {
    var t = p.t, timer = useRef(null), left = useRef(t.duration), start = useRef(0);
    function run() { if (!left.current) return; start.current = Date.now(); timer.current = setTimeout(function () { p.remove(t.id); }, left.current); }
    function pause() { clearTimeout(timer.current); if (left.current) left.current = Math.max(1000, left.current - (Date.now() - start.current)); }
    useEffect(function () { run(); return function () { clearTimeout(timer.current); }; }, []);
    return h(Toast, Object.assign({}, t, { onClose: function () { p.remove(t.id); }, onMouseEnter: pause, onMouseLeave: run, onFocus: pause, onBlur: run,
      action: t.action ? { label: t.action.label, onClick: function () { t.action.onClick && t.action.onClick(); p.remove(t.id); } } : null }));
  }
  function ToastProvider(props) {
    var s = useState([]), seq = useRef(0);
    var remove = useCallback(function (id) { s[1](function (l) { return l.filter(function (x) { return x.id !== id; }); }); }, []);
    var api = React.useMemo(function () { return { show: function (t) { var id = ++seq.current; var tt = Object.assign({ duration: t && t.action ? 8000 : 5000 }, typeof t === "string" ? { title: t } : t, { id: id }); s[1](function (l) { return l.concat([tt]).slice(-(props.max || 3)); }); return id; }, dismiss: remove }; }, []);
    return h(ToastCtx.Provider, { value: api }, props.children,
      h("div", { className: cx("pp-toaster", props.inline && "pp-toaster--inline"), "aria-live": "polite", "aria-relevant": "additions" }, s[0].map(function (t) { return h(ToastItem, { key: t.id, t: t, remove: remove }); })));
  }
  function useToast() { return React.useContext(ToastCtx) || { show: function () {}, dismiss: function () {} }; }

  /* ---------- Progress ---------- */
  function Progress(props) {
    var indet = props.value == null, max = props.max || 100, pct = indet ? 0 : Math.min(100, Math.max(0, props.value / max * 100));
    var fmt = props.formatValue || function (v) { return Math.round(v / max * 100) + "%"; };
    var auto = useId(), id = props.id || auto;
    return h("div", { className: cx("pp-progress", props.size && props.size !== "md" && "pp-progress--" + props.size, indet && "pp-progress--indeterminate", props.className) },
      (props.label || (!indet && props.showValue !== false)) ? h("div", { className: "pp-progress__head" }, h("span", { id: id + "-l", className: cx("pp-progress__label", props.hideLabel && "pp-vh") }, props.label), !indet && props.showValue !== false ? h("span", { className: "pp-progress__value", "aria-hidden": true }, fmt(props.value)) : null) : null,
      h("div", { className: "pp-progress__track", role: "progressbar", "aria-labelledby": props.label ? id + "-l" : undefined, "aria-label": props.label ? undefined : props.ariaLabel, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": indet ? undefined : props.value, "aria-valuetext": indet ? undefined : fmt(props.value), "aria-busy": indet || undefined },
        h("span", { className: "pp-progress__fill", style: indet ? null : { width: pct + "%" } })),
      props.helperText ? h("span", { className: "pp-progress__help" }, props.helperText) : null);
  }
  function ProgressRing(props) {
    var sz = { sm: 40, md: 72, lg: 112 }[props.size || "md"], sw = { sm: 4, md: 6, lg: 8 }[props.size || "md"];
    var r = (sz - sw) / 2, c = 2 * Math.PI * r, indet = props.value == null, max = props.max || 100;
    var pct = indet ? 0.28 : Math.min(1, Math.max(0, props.value / max));
    return h("div", { className: cx("pp-ring", indet && "pp-ring--indeterminate", props.className), style: { width: sz, height: sz }, role: "progressbar", "aria-label": props.ariaLabel || props.caption, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": indet ? undefined : props.value, "aria-busy": indet || undefined },
      h("svg", { width: sz, height: sz, viewBox: "0 0 " + sz + " " + sz, "aria-hidden": true },
        h("circle", { className: "pp-ring__track", cx: sz / 2, cy: sz / 2, r: r, strokeWidth: sw }),
        h("circle", { className: "pp-ring__fill", cx: sz / 2, cy: sz / 2, r: r, strokeWidth: sw, strokeDasharray: c, strokeDashoffset: c * (1 - pct) })),
      props.size !== "sm" && !indet && props.showValue !== false ? h("div", { className: "pp-ring__center", "aria-hidden": true },
        h("span", { className: "pp-ring__num", style: { fontSize: props.size === "lg" ? "36px" : "22px" } }, props.display != null ? props.display : props.value), props.caption && props.size === "lg" ? h("span", { className: "pp-ring__cap" }, props.caption) : null) : null);
  }

  /* ---------- Skeleton ---------- */
  function Skeleton(props) {
    var shape = props.shape || "text";
    if (shape === "text" && props.lines > 1) {
      var a = []; for (var i = 0; i < props.lines; i++) a.push(h("span", { key: i, className: "pp-skel pp-skel--text", style: { width: i === props.lines - 1 ? "60%" : "100%" } }));
      return h("span", { className: "pp-skel-stack", role: "presentation" }, a);
    }
    return h("span", { className: cx("pp-skel", "pp-skel--" + shape, props.className), "aria-hidden": true, style: { width: props.width, height: props.height } });
  }
  function SkeletonGroup(props) { return h("div", { role: "status", "aria-live": "polite", "aria-busy": true, className: props.className, style: props.style }, h("span", { className: "pp-vh" }, props.label || "Loading"), props.children); }

  /* ---------- EmptyState ---------- */
  function EmptyState(props) {
    return h("div", { className: cx("pp-empty", props.size === "compact" && "pp-empty--compact", props.className) },
      h("div", { className: "pp-empty__art", "aria-hidden": true }, h(Icon, { name: props.icon || "sparkle" })),
      h(props.headingLevel || "h3", { className: "pp-empty__title" }, props.title),
      props.description ? h("p", { className: "pp-empty__text" }, props.description) : null,
      props.actions ? h("div", { className: "pp-empty__actions" }, props.actions) : null);
  }

  /* ---------- Tooltip ---------- */
  function Tooltip(props) {
    var o = useState(!!props.defaultOpen), t = useRef(null), id = useId();
    function show() { clearTimeout(t.current); t.current = setTimeout(function () { o[1](true); }, props.delay != null ? props.delay : 400); }
    function hide() { clearTimeout(t.current); o[1](false); }
    var child = React.Children.only(props.children);
    var trigger = React.cloneElement(child, { "aria-describedby": o[0] ? id : undefined });
    return h("span", { className: "pp-tipwrap", onMouseEnter: show, onMouseLeave: hide, onFocus: function () { clearTimeout(t.current); o[1](true); }, onBlur: hide, onKeyDown: function (e) { if (e.key === "Escape") hide(); } },
      trigger, o[0] ? h("span", { role: "tooltip", id: id, className: cx("pp-tooltip", props.placement === "bottom" && "pp-tooltip--bottom") }, props.content, props.shortcut ? h("span", { className: "pp-tooltip__kbd" }, props.shortcut) : null) : null);
  }

  /* ---------- focus utilities ---------- */
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function trapTab(e, root) {
    if (e.key !== "Tab" || !root) return;
    var f = [].slice.call(root.querySelectorAll(FOCUSABLE)).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) { e.preventDefault(); return; }
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function useDialog(open, onClose, ref, inline) {
    var prev = useRef(null);
    useEffect(function () {
      if (!open) return;
      prev.current = document.activeElement;
      var el = ref.current; if (el && !inline) { var auto = el.querySelector("[data-autofocus]") || el.querySelector(FOCUSABLE); (auto || el).focus({ preventScroll: true }); }
      var ov = document.body.style.overflow; if (!inline) document.body.style.overflow = "hidden";
      return function () { if (!inline) { document.body.style.overflow = ov; if (prev.current && prev.current.focus) prev.current.focus({ preventScroll: true }); } };
    }, [open]);
    return function (e) { if (e.key === "Escape") { e.stopPropagation(); onClose && onClose(); } else trapTab(e, ref.current); };
  }
  function portal(node, inline) { return inline || !window.ReactDOM || !ReactDOM.createPortal ? node : ReactDOM.createPortal(node, document.body); }

  /* ---------- Popover ---------- */
  function Popover(props) {
    var o = useValue(props.open, !!props.defaultOpen, props.onOpenChange), open = o[0];
    var wrap = useRef(null), pane = useRef(null), id = useId(), trig = useRef(null), mounted = useRef(false);
    function set(v, outside) { o[1](v); if (!v && !outside && trig.current) trig.current.focus(); }
    useDismiss(open, function (v, outside) { set(v, outside); }, [wrap]);
    useEffect(function () { if (open && mounted.current && pane.current) { var f = pane.current.querySelector(FOCUSABLE); (f || pane.current).focus(); } mounted.current = true; }, [open]);
    var child = React.Children.only(props.trigger);
    var trigger = React.cloneElement(child, { ref: trig, "aria-expanded": open, "aria-haspopup": "dialog", "aria-controls": open ? id : undefined, onClick: function (e) { set(!open); if (child.props.onClick) child.props.onClick(e); } });
    return h("span", { className: "pp-menuwrap", ref: wrap }, trigger,
      open ? h("div", { ref: pane, id: id, role: "dialog", "aria-labelledby": props.title ? id + "-t" : undefined, "aria-label": props.title ? undefined : props.ariaLabel, tabIndex: -1,
        onKeyDown: function (e) { if (e.key === "Escape") { e.preventDefault(); set(false); } },
        className: cx("pp-popover", "pp-popover--panel", props.placement === "top" && "pp-popover--top", props.align === "end" && "pp-popover--end", props.align === "center" && "pp-popover--center", props.treatment === "glass" && "pp-popover--glass") },
        props.title ? h("div", { className: "pp-popover__head" }, h("div", { id: id + "-t", className: "pp-popover__title" }, props.title), h(IconButton, { variant: "ghost", size: "sm", icon: "x", label: "Close", onClick: function () { set(false); } })) : null,
        h("div", { className: "pp-popover__body" }, props.children),
        props.footer ? h("div", { className: "pp-popover__foot" }, props.footer) : null) : null);
  }

  /* ---------- Modal ---------- */
  function Modal(props) {
    var ref = useRef(null), id = useId();
    var onKey = useDialog(props.open, props.onClose, ref, props.inline);
    if (!props.open) return null;
    var danger = props.tone === "danger";
    var node = h("div", { className: cx("pp-scrim", props.inline && "pp-scrim--inline"), onMouseDown: function (e) { if (e.target === e.currentTarget && props.dismissible !== false && !danger) props.onClose && props.onClose(); } },
      h("div", { ref: ref, role: danger ? "alertdialog" : "dialog", "aria-modal": true, "aria-labelledby": id + "-t", "aria-describedby": props.description ? id + "-d" : undefined, tabIndex: -1, onKeyDown: onKey,
        className: cx("pp-modal", "pp-modal--" + (props.size || "md"), danger && "pp-modal--danger", props.treatment === "glass" && "pp-modal--glass") },
        h("div", { className: "pp-modal__head" }, props.icon ? h("span", { className: "pp-modal__icon", "aria-hidden": true }, h(Icon, { name: props.icon, size: "lg" })) : null,
          h("div", { className: "pp-modal__titles" }, h("h2", { id: id + "-t", className: "pp-modal__title" }, props.title), props.description ? h("p", { id: id + "-d", className: "pp-modal__desc" }, props.description) : null),
          props.hideClose ? null : h(IconButton, { variant: "ghost", icon: "x", label: "Close", className: "pp-modal__close", onClick: props.onClose })),
        props.children ? h("div", { className: "pp-modal__body" }, props.children) : null,
        props.footer ? h("div", { className: "pp-modal__foot" }, props.footer) : h("div", { style: { height: "24px" } })));
    return portal(node, props.inline);
  }

  /* ---------- Sheet ---------- */
  function Sheet(props) {
    var ref = useRef(null), id = useId(), side = props.side || "bottom";
    var onKey = useDialog(props.open, props.onClose, ref, props.inline);
    if (!props.open) return null;
    var node = h("div", { className: cx("pp-scrim", "pp-sheet-scrim", "pp-sheet-scrim--" + side, props.inline && "pp-scrim--inline"), onMouseDown: function (e) { if (e.target === e.currentTarget) props.onClose && props.onClose(); } },
      h("div", { ref: ref, role: "dialog", "aria-modal": true, "aria-labelledby": id + "-t", tabIndex: -1, onKeyDown: onKey, "data-theme": props.theme,
        className: cx("pp-sheet", "pp-sheet--" + side, props.treatment === "glass" && "pp-sheet--glass") },
        side === "bottom" ? h("span", { className: "pp-sheet__grab", "aria-hidden": true }) : null,
        h("div", { className: "pp-modal__head" }, h("div", { className: "pp-modal__titles" }, h("h2", { id: id + "-t", className: "pp-modal__title" }, props.title), props.description ? h("p", { className: "pp-modal__desc" }, props.description) : null),
          h(IconButton, { variant: "ghost", icon: "x", label: "Close", className: "pp-modal__close", onClick: props.onClose })),
        h("div", { className: "pp-modal__body" }, props.children),
        props.footer ? h("div", { className: "pp-modal__foot" }, props.footer) : null));
    return portal(node, props.inline);
  }

  /* =================== Stage 3d · Widgets & Pippa =================== */
  function surfaceProps(p, extra) { return { treatment: p.treatment || "solid", padding: p.padding || "md", radius: p.radius || "xl", theme: p.theme, className: cx("pp-widget", extra, p.className), elevation: p.elevation }; }

  /* ---------- OverviewCard ---------- */
  function OverviewCard(props) {
    return h(Surface, Object.assign(surfaceProps(props, cx("pp-overview", props.size === "lg" && "pp-overview--lg")), { role: "group", "aria-label": (props.label || "Your overview") + ": " + (props.status || "") + ", " + props.value }),
      h("div", { className: "pp-widget__row", "aria-hidden": true }, h("div", null, h("div", { className: "pp-widget__label" }, props.label || "Your overview"), props.status ? h("div", { className: "pp-widget__sub" }, props.status) : null),
        h("span", { className: cx("pp-dot", props.size === "lg" && "pp-dot--lg", props.readout === "outline" && "pp-dot--outline") }, props.value)),
      props.action ? h(Button, { size: "md", fullWidth: true, iconEnd: "arrow-right", onClick: props.action.onClick }, props.action.label) : null);
  }

  /* ---------- StatCard ---------- */
  function StatCard(props) {
    var inner = [h("div", { key: "h", className: "pp-stat__head" }, props.icon ? h("span", { className: "pp-stat__icon", "aria-hidden": true }, h(Icon, { name: props.icon })) : null, h("span", { className: "pp-stat__title" }, props.title)),
      h("dl", { key: "m", className: "pp-stat__metrics", style: { margin: 0 } }, (props.metrics || []).map(function (m, i) { return h("div", { key: i, className: "pp-stat__m" }, h("dt", null, h("small", null, m.label)), h("dd", { style: { margin: 0 }, className: "pp-stat__v" }, m.value, m.unit ? h("span", null, m.unit) : null)); }))];
    var sp = surfaceProps(props, "pp-stat");
    if (props.onClick) return h(Surface, Object.assign(sp, { as: "button", type: "button", className: cx(sp.className, "pp-card-btn"), onClick: props.onClick }), inner);
    return h(Surface, sp, inner);
  }

  /* ---------- MediaCard ---------- */
  function MediaCard(props) {
    var art = h("div", { className: cx("pp-media__art", !props.image && "pp-media__art--soft"), style: props.image ? { backgroundImage: "url(" + props.image + ")" } : null, role: props.imageAlt ? "img" : undefined, "aria-label": props.imageAlt }, props.badge ? h(Badge, { tone: "neutral", size: "sm" }, props.badge) : null);
    return h(Surface, surfaceProps(props, "pp-media"), art,
      h("div", { className: "pp-media__foot" }, h("div", { className: "pp-media__text" }, h("div", { className: "pp-media__title" }, props.title), props.subtitle ? h("div", { className: "pp-widget__sub" }, props.subtitle) : null),
        props.action ? h(IconButton, { variant: props.action.variant || "tonal", icon: props.action.icon || "play", label: props.action.label, onClick: props.action.onClick }) : null));
  }

  /* ---------- VoiceButton ---------- */
  var VOICE = { ready: { icon: "voice", label: "Speak", aria: "Start listening" }, listening: { icon: "pause", label: "Listening", aria: "Pause listening" }, paused: { icon: "voice", label: "Paused", aria: "Resume listening" }, saved: { icon: "check", label: "Saved", aria: "Voice note saved. Record another" } };
  function VoiceButton(props) {
    var v = useValue(props.state, props.defaultState || "ready", props.onStateChange), st = v[0], m = VOICE[st] || VOICE.ready;
    function next(e) { var n = st === "listening" ? "paused" : "listening"; v[1](n, e); }
    return h("span", { className: "pp-voice", "data-state": st },
      h("button", { type: "button", className: cx("pp-voicebtn", props.size && props.size !== "lg" && "pp-voicebtn--" + props.size, props.className), "data-state": st, "aria-label": props.ariaLabel || m.aria, "aria-pressed": st === "listening", disabled: props.disabled, onClick: props.onClick || next },
        h(Icon, { name: m.icon, size: props.size === "sm" ? "sm" : props.size === "md" ? "md" : "lg" })),
      props.showLabel ? h("span", { className: "pp-voice__label", "aria-hidden": true }, props.labels && props.labels[st] || m.label) : null);
  }

  /* ---------- Waveform ---------- */
  function Waveform(props) {
    var n = props.bars || 48, bars = [];
    for (var i = 0; i < n; i++) bars.push(h("i", { key: i, style: { "--h": (28 + Math.round(Math.abs(Math.sin(i * 1.7 + 0.3)) * 66)) + "%", animationDelay: ((i % 9) * 0.08) + "s", height: (12 + Math.round(Math.abs(Math.sin(i * 1.3)) * 30)) + "%" } }));
    return h("div", { className: cx("pp-wave", props.size && props.size !== "md" && "pp-wave--" + props.size, props.live && "pp-wave--live", props.className), "aria-hidden": true }, bars);
  }

  /* ---------- VoiceSheet (the one place expressive glass is used) ---------- */
  function VoiceSheet(props) {
    var ref = useRef(null), id = useId(), inline = props.inline || props.layout === "card";
    var v = useValue(props.state, props.defaultState || "listening", props.onStateChange), st = v[0];
    var secs = useState(props.seconds || 0);
    useEffect(function () { if (st !== "listening" || props.seconds != null) return; var t = setInterval(function () { secs[1](function (x) { return x + 1; }); }, 1000); return function () { clearInterval(t); }; }, [st]);
    var onKey = useDialog(props.open !== false && !inline, props.onClose, ref, inline);
    if (props.open === false) return null;
    var s = props.seconds != null ? props.seconds : secs[0];
    var time = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    var title = st === "listening" ? "Listening\u2026" : st === "paused" ? "Paused" : st === "saved" ? "Saved" : "Ready when you are";
    var sheet = h(Surface, { treatment: "glass-expressive", padding: "none", radius: "xl", theme: props.theme,
        className: cx("pp-voicesheet", props.layout === "card" && "pp-voicesheet--card"), role: "dialog", "aria-modal": inline ? undefined : true, "aria-labelledby": id + "-t", tabIndex: -1, ref: ref, onKeyDown: inline ? undefined : onKey },
      h("div", { className: "pp-voicesheet__head" }, h("h2", { id: id + "-t", className: "pp-voicesheet__title" }, title), h("span", { className: "pp-voicesheet__time", "aria-label": "Recording time " + time }, time)),
      h(Waveform, { live: st === "listening" }),
      h("div", { className: "pp-voicesheet__transcript", "aria-live": "polite" }, props.transcript || h("em", null, st === "listening" ? "Speak naturally. Pip will write it down." : "Nothing recorded yet.")),
      props.reply ? h("div", { className: "pp-voicesheet__reply" }, h(Icon, { name: "pipon", size: "md" }), h("span", null, props.reply)) : null,
      h("div", { className: "pp-voicesheet__controls" },
        h(IconButton, { variant: "tonal", icon: "x", label: "Discard recording", onClick: props.onDiscard || props.onClose }),
        h(VoiceButton, { size: "xl", state: st === "saved" ? "saved" : st, onStateChange: function (n, e) { v[1](n, e); } }),
        h(Button, { iconEnd: "send", disabled: st === "listening" && !props.transcript, onClick: function (e) { v[1]("saved", e); if (props.onSend) props.onSend(e); } }, props.sendLabel || "Send note")));
    if (inline) return sheet;
    return portal(h("div", { className: "pp-scrim pp-sheet-scrim", onMouseDown: function (e) { if (e.target === e.currentTarget && props.onClose) props.onClose(); } }, sheet), false);
  }

  /* ---------- Composer ---------- */
  function Composer(props) {
    var v = useValue(props.value, props.defaultValue || "", props.onValueChange), ref = useRef(null), id = useId();
    useEffect(function () { var t = ref.current; if (t) { t.style.height = "auto"; t.style.height = Math.min(200, t.scrollHeight) + "px"; } }, [v[0]]);
    function submit(e) { if (!v[0].trim()) return; if (props.onSubmit) props.onSubmit(v[0].trim(), e); v[1]("", e); }
    return h("div", { className: cx("pp-composer", props.className) },
      h("div", { className: "pp-composer__box" },
        h("label", { htmlFor: id, className: "pp-vh" }, props.label || "Message Pip"),
        h("textarea", { id: id, ref: ref, rows: 1, value: v[0], placeholder: props.placeholder || "What\u2019s on your mind?", "aria-describedby": id + "-hint", onChange: function (e) { v[1](e.target.value, e); }, onKeyDown: function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(e); } } }),
        h("div", { className: "pp-composer__bar" },
          h("span", { id: id + "-hint", className: "pp-composer__hint" }, props.hint != null ? props.hint : "Enter to send, Shift + Enter for a new line"),
          props.onVoice !== false ? h(IconButton, { variant: "tonal", size: "sm", icon: "voice", label: "Speak instead", onClick: props.onVoice }) : null,
          h(IconButton, { variant: "primary", size: "sm", icon: "send", label: "Send", disabled: !v[0].trim(), onClick: submit }))),
      props.suggestions ? h("div", { className: "pp-chips", role: "group", "aria-label": "Suggestions", style: { display: "flex", flexWrap: "wrap", gap: "8px" } }, props.suggestions.map(function (s) {
        return h(Chip, { key: s.label, kind: "suggestion", icon: s.icon, onClick: function (e) { if (s.onSelect) s.onSelect(e); else { v[1](s.prompt || s.label, e); if (ref.current) ref.current.focus(); } } }, s.label);
      })) : null);
  }

  /* ---------- RadialMenu ---------- */
  function RadialMenu(props) {
    var items = props.items || [], o = useValue(props.open, props.defaultOpen !== false, props.onOpenChange), open = o[0];
    var cur = useValue(props.value, props.defaultValue, props.onValueChange), refs = useRef([]), id = useId();
    var R = props.size === "sm" ? 92 : 116;
    function focusAt(i) { var el = refs.current[(i + items.length) % items.length]; if (el) el.focus(); }
    return h("div", { className: cx("pp-radial", props.size === "sm" && "pp-radial--sm", props.treatment === "glass" && "pp-radial--glass", !open && "pp-radial--closed", props.className) },
      h("div", { className: "pp-radial__center" }, h(IconButton, { variant: "primary", size: "lg", icon: props.centerIcon || "pipon", label: open ? "Close menu" : (props.label || "Open Pippa menu"), "aria-expanded": open, "aria-controls": id, onClick: function (e) { o[1](!open, e); } })),
      h("div", { id: id, role: "menu", "aria-label": props.label || "Pippa menu", "aria-hidden": !open || undefined }, items.map(function (it, i) {
        var a = -Math.PI / 2 + i * 2 * Math.PI / items.length, x = Math.round(Math.cos(a) * R), y = Math.round(Math.sin(a) * R);
        return h("button", { key: it.value, ref: function (el) { refs.current[i] = el; }, type: "button", role: "menuitem", tabIndex: open ? 0 : -1, "aria-current": cur[0] === it.value ? "true" : undefined,
          className: "pp-petal", style: { transform: "translate(" + x + "px," + y + "px)", transitionDelay: (i * 20) + "ms" },
          onClick: function (e) { cur[1](it.value, e); if (it.onSelect) it.onSelect(e); },
          onKeyDown: function (e) { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); focusAt(i + 1); } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); focusAt(i - 1); } else if (e.key === "Escape") { o[1](false, e); } } },
          h(Icon, { name: it.icon, size: "md" }), h("span", null, it.label));
      })));
  }

  /* ---------- PlanFlow ---------- */
  function PlanFlow(props) {
    var s = useValue(props.stops, props.defaultStops || [], props.onStopsChange), stops = s[0], seq = useRef(100);
    return h("section", { className: cx("pp-plan", props.className), "aria-labelledby": props.title ? "pf-" + (props.id || "t") : undefined },
      props.title ? h("div", { className: "pp-plan__head" }, h("h3", { id: "pf-" + (props.id || "t"), className: "pp-plan__title" }, props.title), props.onEditTitle !== false ? h(IconButton, { variant: "ghost", size: "sm", icon: "pen", label: "Rename plan", onClick: props.onEditTitle }) : null) : null,
      h("ol", null, stops.map(function (st, i) {
        return h("li", { key: st.id || i, className: cx("pp-stop", st.status && "pp-stop--" + st.status) },
          h("span", { className: "pp-stop__node", "aria-hidden": true }, h(Icon, { name: st.status === "done" ? "check" : (st.icon || "plan"), size: "md" })),
          h("div", { className: "pp-stop__card" }, h("span", { className: "pp-stop__time" }, st.time),
            h("span", { className: "pp-stop__name" }, st.title, st.note ? h("span", { className: "pp-stop__note" }, st.note) : null, st.status === "next" ? h("span", { className: "pp-vh" }, " (next)") : st.status === "done" ? h("span", { className: "pp-vh" }, " (done)") : null),
            props.editable !== false ? h(Menu, { label: "Options for " + st.title, iconOnly: true, align: "end", items: [{ label: "Edit stop", icon: "pen", onSelect: function () { if (props.onEditStop) props.onEditStop(st); } }, { label: "Move earlier", icon: "arrow-left", disabled: i === 0, onSelect: function () { var a = stops.slice(); a.splice(i - 1, 0, a.splice(i, 1)[0]); s[1](a); } }, { label: "Move later", icon: "arrow-right", disabled: i === stops.length - 1, onSelect: function () { var a = stops.slice(); a.splice(i + 1, 0, a.splice(i, 1)[0]); s[1](a); } }, { type: "separator" }, { label: "Remove stop", icon: "trash", danger: true, onSelect: function () { s[1](stops.filter(function (x, j) { return j !== i; })); } }] }) : null));
      })),
      props.editable !== false ? h("button", { type: "button", className: "pp-plan__add", onClick: function (e) { if (props.onAddStop) props.onAddStop(e); else s[1](stops.concat([{ id: "n" + (++seq.current), time: "--:--", title: "New stop", note: "Tell Pip what you\u2019d like here", icon: "plus" }])); } }, h(Icon, { name: "plus" }), props.addLabel || "Add a stop") : null);
  }

  /* ---------- ApprovalCard ---------- */
  function ApprovalCard(props) {
    var st = useValue(props.status, props.defaultStatus || "pending", props.onStatusChange), s = st[0];
    return h(Surface, surfaceProps(props, "pp-approve"),
      h("span", { className: "pp-approve__icon", "aria-hidden": true }, h(Icon, { name: s === "approved" ? "check" : (props.icon || "plan") })),
      h("h3", { className: "pp-approve__title" }, s === "approved" ? (props.approvedTitle || "Saved") : props.title),
      props.details ? h("ul", { className: "pp-approve__list" }, props.details.map(function (d, i) { return h("li", { key: i }, h(Icon, { name: d.icon, size: "sm" }), d.label); })) : null,
      s === "pending" ? h("div", { className: "pp-approve__actions" }, h(Button, { fullWidth: true, onClick: function (e) { st[1]("approved", e); if (props.onApprove) props.onApprove(e); } }, props.approveLabel || "Approve"), props.onEdit !== false ? h(Button, { fullWidth: true, variant: "outline", onClick: props.onEdit }, props.editLabel || "Edit") : null)
        : h(Button, { variant: "ghost", onClick: function (e) { st[1]("pending", e); if (props.onUndo) props.onUndo(e); } }, "Undo"),
      h("div", { className: "pp-approve__status", role: "status" }, s === "pending" ? h("i", { "aria-hidden": true }) : h(Icon, { name: "check", size: "sm" }), s === "pending" ? (props.pendingText || "Waiting for your approval") : (props.approvedText || "Done. You can undo this.")));
  }

  /* ---------- PiponThinking (the thinking indicator in Pippa's chat bubble) ---------- */
  var PIPON_A = "M122.31123,67.93764C63.59677,90.71673,42.36337,163.09633,85.9956,210.745c45.37667,46.84534,90.11434,14.44591,116.0335,34.97952c12.67348,11.90863,10.40016,30.93875,10.72585,46.84296c-0.02753,8.67126,0.88892,17.91104-2.21271,26.22424c-3.62396,10.62354-16.31282,14.90414-26.63702,12.15973c-7.64322-1.88788-14.74818-9.33191-17.02274-17.22107c-1.51633-4.99844-1.37239-10.81302-2.06502-16.14981c-0.59219-13.44031-12.62834-11.09296-22.11896-11.77396c-40.6604-1.61273-79.99915-22.22079-103.46796-55.55463C-26.488,140.02095,41.87937,22.05704,147.96271,13.53838";
  var PIPON_B = "M70.65509,114.19234c29.31187-56.9673,104.91556-70.11284,147.17517-19.5923c15.25728,18.58832,22.26196,43.54348,18.90611,67.28794c-0.56535,15.43758-6.19836,32.11797-0.51028,47.175c9.79976,20.51083,36.29198,18.23833,55.46663,21.19281c11.48654,0.97418,24.96429,4.86412,35.29974-2.19141c8.91312-6.50134,11.03943-20.44505,5.5983-29.75742c-4.32281-7.50308-12.33871-13.46039-21.11401-14.23915c-19.62671-0.69347-28.73724-7.51044-26.2963-28.10054c2.49078-40.34889-14.02423-80.99265-44.21573-107.8239C157.89015-27.5412,34.73326,29.3033,14.89413,134.08011";
  var THINKING_LABELS = { reading: "Reading your message\u2026", understanding: "Understanding\u2026", writing: "Writing\u2026" };
  function PiponThinking(props) {
    var state = props.state || "reading", filled = props.variant === "filled", id = "pipon" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
    var svg = filled
      ? h("svg", { viewBox: "-20 -20 389 385" },
          h("defs", null,
            h("mask", { id: id + "a", maskUnits: "userSpaceOnUse", x: "-80", y: "-80", width: "509", height: "505" }, h("path", { className: "pp-thinking__trace-a", pathLength: 100, d: PIPON_A })),
            h("mask", { id: id + "b", maskUnits: "userSpaceOnUse", x: "-80", y: "-80", width: "509", height: "505" }, h("path", { className: "pp-thinking__trace-b", pathLength: 100, d: PIPON_B }))),
          h("path", { className: "pp-thinking__fill", mask: "url(#" + id + "a)", d: PIPON_A }),
          h("path", { className: "pp-thinking__fill", mask: "url(#" + id + "b)", d: PIPON_B }))
      : h("svg", { viewBox: "-20 -20 389 385" }, h("path", { pathLength: 100, d: PIPON_A }), h("path", { pathLength: 100, d: PIPON_B }));
    return h("div", { className: cx("pp-thinking", filled && "pp-thinking--filled", props.className), "data-state": state, role: "status", "aria-live": "polite" },
      h("span", { className: "pp-thinking__mark", "aria-hidden": "true" }, svg),
      h("span", { className: "pp-thinking__label", "aria-hidden": "true" },
        Object.keys(THINKING_LABELS).map(function (k) { return h("span", { key: k, "data-l": k }, THINKING_LABELS[k]); })),
      h("span", { className: "pp-thinking__sr" }, THINKING_LABELS[state]));
  }

  /* ---------- TrustDial ---------- */
  function TrustDial(props) {
    var stops = props.stops || [], v = useValue(props.value, props.defaultValue != null ? props.defaultValue : 0, props.onValueChange), idx = v[0];
    var W = 320, cx0 = 160, cy0 = 170, R = 130, svgRef = useRef(null);
    function pt(t, r) { var a = Math.PI + t * Math.PI; return [cx0 + Math.cos(a) * r, cy0 + Math.sin(a) * r]; }
    var tFor = function (i) { return stops.length > 1 ? i / (stops.length - 1) : 0; };
    var ticks = []; for (var k = 0; k <= 40; k++) { var t = k / 40, major = stops.some(function (_, i) { return Math.abs(tFor(i) - t) < 0.001; }); var p1 = pt(t, R + 14), p2 = pt(t, R + (major ? 26 : 20)); ticks.push(h("line", { key: k, x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], className: cx("pp-dial__tick", major && "pp-dial__tick--major", t <= tFor(idx) + 0.001 && "pp-dial__tick--on") })); }
    var arcLen = Math.PI * R, knob = pt(tFor(idx), R);
    function setFromPointer(e) { var r = svgRef.current.getBoundingClientRect(), sx = W / r.width; var x = (e.clientX - r.left) * sx - cx0, y = (e.clientY - r.top) * sx - cy0; var a = Math.atan2(y, x); if (a > 0) a = x < 0 ? Math.PI : 0; var tt = (a + Math.PI) / Math.PI; tt = Math.max(0, Math.min(1, tt)); var best = 0; stops.forEach(function (_, i) { if (Math.abs(tFor(i) - tt) < Math.abs(tFor(best) - tt)) best = i; }); v[1](best, e); }
    var cur = stops[idx] || {};
    return h("div", { className: cx("pp-dial", props.className) },
      h("svg", { ref: svgRef, className: "pp-dial__svg", viewBox: "0 -14 " + W + " 214", role: "slider", tabIndex: props.disabled ? -1 : 0, "aria-label": props.label || "How much Pip can do on its own", "aria-valuemin": 0, "aria-valuemax": stops.length - 1, "aria-valuenow": idx, "aria-valuetext": cur.label,
        onPointerDown: function (e) { if (props.disabled) return; e.currentTarget.setPointerCapture(e.pointerId); setFromPointer(e); }, onPointerMove: function (e) { if (e.buttons && !props.disabled) setFromPointer(e); },
        onKeyDown: function (e) { var n = null; if (e.key === "ArrowRight" || e.key === "ArrowUp") n = Math.min(stops.length - 1, idx + 1); else if (e.key === "ArrowLeft" || e.key === "ArrowDown") n = Math.max(0, idx - 1); else if (e.key === "Home") n = 0; else if (e.key === "End") n = stops.length - 1; if (n != null) { e.preventDefault(); v[1](n, e); } } },
        ticks,
        h("path", { className: "pp-dial__arc", d: "M " + (cx0 - R) + " " + cy0 + " A " + R + " " + R + " 0 0 1 " + (cx0 + R) + " " + cy0 }),
        h("path", { className: "pp-dial__fill", d: "M " + (cx0 - R) + " " + cy0 + " A " + R + " " + R + " 0 0 1 " + (cx0 + R) + " " + cy0, strokeDasharray: arcLen, strokeDashoffset: arcLen * (1 - tFor(idx)) }),
        stops.map(function (s2, i) { var p = pt(tFor(i), R - 26); return h("text", { key: i, x: p[0], y: p[1] + 4, textAnchor: i === 0 ? "start" : i === stops.length - 1 ? "end" : "middle", className: cx("pp-dial__stoplabel", i === idx && "pp-dial__stoplabel--on") }, s2.short || s2.label); }),
        h("circle", { className: "pp-dial__knob", cx: knob[0], cy: knob[1], r: 12 }),
        h("foreignObject", { x: cx0 - 30, y: cy0 - 64, width: 60, height: 60 }, h("div", { style: { width: "60px", height: "60px", display: "grid", placeItems: "center", color: "var(--color-text-primary)" } }, h(Icon, { name: props.centerIcon || "pipon", size: "lg" })))),
      h("div", { className: "pp-dial__value", "aria-hidden": true }, cur.label),
      h("p", { className: "pp-dial__desc", style: { margin: 0 } }, cur.description));
  }

  /* ---------- PermissionRequest ---------- */
  function PermissionRequest(props) {
    var scope = useState(props.scopes ? props.scopes[0].value : null), id = useId();
    return h(Surface, Object.assign(surfaceProps(props, "pp-perm"), { padding: props.padding || "lg", role: "region", "aria-labelledby": id }),
      h("div", { className: "pp-perm__head" }, h("span", { className: "pp-perm__icon", "aria-hidden": true }, h(Icon, { name: props.icon || "lock" })),
        h("div", null, h("h3", { id: id, className: "pp-perm__title" }, props.title), props.subtitle ? h("p", { className: "pp-perm__sub" }, props.subtitle) : null)),
      props.points ? h("ul", { className: "pp-perm__list" }, props.points.map(function (pt2, i) { return h("li", { key: i }, h(Icon, { name: pt2.icon || "check", size: "md" }), h("div", null, h("b", null, pt2.title), pt2.text ? h("span", null, pt2.text) : null)); })) : null,
      props.scopes ? h(OptionList, { ariaLabel: "How long Pip can use this", options: props.scopes, value: scope[0], onValueChange: function (x) { scope[1](x); } }) : null,
      h(ButtonGroup, { align: "end", label: "Permission choice" }, h(Button, { variant: "ghost", onClick: props.onDeny }, props.denyLabel || "Not now"), h(Button, { onClick: function (e) { if (props.onAllow) props.onAllow(scope[0], e); } }, props.allowLabel || "Allow")),
      props.footnote ? h("p", { className: "pp-perm__foot", style: { margin: 0 } }, props.footnote) : null);
  }

  var api = { Icon: Icon, Surface: Surface, Button: Button, IconButton: IconButton, ButtonGroup: ButtonGroup, Chip: Chip, TextField: TextField, SearchField: SearchField, TextArea: TextArea, Select: Select, Checkbox: Checkbox, RadioGroup: RadioGroup, Switch: Switch, OptionList: OptionList, Slider: Slider, Tabs: Tabs, SegmentedControl: SegmentedControl, TopBar: TopBar, BottomNav: BottomNav, Sidebar: Sidebar, Menu: Menu, Listbox: Listbox, Breadcrumbs: Breadcrumbs, registerIcons: registerIcons, resetIcons: resetIcons, Badge: Badge, Banner: Banner, Toast: Toast, ToastProvider: ToastProvider, useToast: useToast, Progress: Progress, ProgressRing: ProgressRing, Skeleton: Skeleton, SkeletonGroup: SkeletonGroup, EmptyState: EmptyState, Tooltip: Tooltip, Popover: Popover, Modal: Modal, Sheet: Sheet, OverviewCard: OverviewCard, StatCard: StatCard, MediaCard: MediaCard, VoiceButton: VoiceButton, Waveform: Waveform, VoiceSheet: VoiceSheet, Composer: Composer, RadialMenu: RadialMenu, PlanFlow: PlanFlow, ApprovalCard: ApprovalCard, TrustDial: TrustDial, PermissionRequest: PermissionRequest, PiponThinking: PiponThinking };
  window.PippaDS = Object.assign(window.PippaDS || {}, api);
})();
