// Animated Pipon favicon: while Pippa is thinking, the tab icon runs the chat's Understanding motion
// (the symbol draws itself, holds, then lets go), whatever stage the chat bubble is in.
// PiponFavicon.start() while a reply is on its way, PiponFavicon.stop() when it lands.
// PiponFavicon.variant = 'line' (default, thicker than in the chat so it reads at 16px) or 'filled'.
//
// Browsers don't animate SVG favicons, so this swaps PNG frames into its own <link rel="icon">.
// Tab bars don't repaint icons smoothly if they get a new one every screen frame (some get dropped and it
// stutters), so it plays a fixed loop of 40 pre-drawn frames, evenly spaced, at about 16 a second.
// While it runs, the page's static icon links are taken out (browsers prefer an SVG icon over a changing
// PNG, so the tab would otherwise stay still); stop() puts them back.
// In a background tab the browser allows about one update a second.
(function () {
  var A = 'M122.31123,67.93764C63.59677,90.71673,42.36337,163.09633,85.9956,210.745c45.37667,46.84534,90.11434,14.44591,116.0335,34.97952c12.67348,11.90863,10.40016,30.93875,10.72585,46.84296c-0.02753,8.67126,0.88892,17.91104-2.21271,26.22424c-3.62396,10.62354-16.31282,14.90414-26.63702,12.15973c-7.64322-1.88788-14.74818-9.33191-17.02274-17.22107c-1.51633-4.99844-1.37239-10.81302-2.06502-16.14981c-0.59219-13.44031-12.62834-11.09296-22.11896-11.77396c-40.6604-1.61273-79.99915-22.22079-103.46796-55.55463C-26.488,140.02095,41.87937,22.05704,147.96271,13.53838';
  var B = 'M70.65509,114.19234c29.31187-56.9673,104.91556-70.11284,147.17517-19.5923c15.25728,18.58832,22.26196,43.54348,18.90611,67.28794c-0.56535,15.43758-6.19836,32.11797-0.51028,47.175c9.79976,20.51083,36.29198,18.23833,55.46663,21.19281c11.48654,0.97418,24.96429,4.86412,35.29974-2.19141c8.91312-6.50134,11.03943-20.44505,5.5983-29.75742c-4.32281-7.50308-12.33871-13.46039-21.11401-14.23915c-19.62671-0.69347-28.73724-7.51044-26.2963-28.10054c2.49078-40.34889-14.02423-80.99265-44.21573-107.8239C157.89015-27.5412,34.73326,29.3033,14.89413,134.08011';
  var VIEW = [-12, -12, 373, 369], SIZE = 32; // the tab's own pixel size on retina (16pt), so the browser doesn't scale it
  var LINE = 24;      // line width in symbol units, a little thicker than the chat bubble (20) so it reads at 16px
  var CYCLE = 2400;   // ms, as in the chat
  var FRAMES = 40;    // 60ms each
  var shapes = [A, B].map(function (d) { return new Path2D(d); });
  var lengths = [A, B].map(function (d) {
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    return p.getTotalLength();
  });
  var cache = {}, link, statics = [], timer, n = 0;

  // the chat's Understanding, exactly (pipon-thinking.css): cubic-bezier(.6,0,.3,1) on each keyframe segment,
  // draw 0-45%, hold to 55%, let go to 100%, the second curve 0.25s behind the first
  function bezier(x1, y1, x2, y2) {
    function at(a, b, t) { return 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t; }
    return function (x) {
      var lo = 0, hi = 1, t = x;
      for (var i = 0; i < 24; i++) { t = (lo + hi) / 2; if (at(x1, x2, t) < x) lo = t; else hi = t; }
      return at(y1, y2, t);
    };
  }
  var ease = bezier(.6, 0, .3, 1);
  function windowAt(q) { return q < .45 ? [0, ease(q / .45)] : q < .55 ? [0, 1] : [ease((q - .55) / .45), 1]; }
  var LAG = 250 / CYCLE;

  function render(q, filled, ink) {
    var c = document.createElement('canvas'), layer = document.createElement('canvas');
    c.width = c.height = layer.width = layer.height = SIZE;
    var ctx = c.getContext('2d'), l = layer.getContext('2d'), s = SIZE / VIEW[2];
    shapes.forEach(function (shape, i) {
      var L = lengths[i], w = windowAt((q - (i ? LAG : 0) + 1) % 1);
      if (w[1] - w[0] < .004) return; // nothing of this curve shows (and no stray round cap)
      l.clearRect(0, 0, SIZE, SIZE);
      l.save();
      l.scale(s, s); l.translate(-VIEW[0], -VIEW[1]);
      l.lineCap = 'round'; l.lineJoin = 'round'; l.strokeStyle = ink;
      l.setLineDash([(w[1] - w[0]) * L, 2 * L]); l.lineDashOffset = -w[0] * L;
      if (filled) { // the moving line, drawn thick, decides where the fill shows
        l.lineWidth = 120; l.stroke(shape);
        l.globalCompositeOperation = 'source-in'; l.fillStyle = ink; l.fill(shape);
      } else {
        l.lineWidth = LINE; l.stroke(shape);
      }
      l.restore();
      ctx.drawImage(layer, 0, 0);
    });
    return c;
  }
  // the loop for the current variant and theme, drawn once and kept
  function frames() {
    var dark = matchMedia('(prefers-color-scheme: dark)').matches, filled = PiponFavicon.variant === 'filled';
    var key = (filled ? 'filled' : 'line') + (dark ? '-dark' : '');
    if (!cache[key]) {
      cache[key] = [];
      for (var i = 0; i < FRAMES; i++) {
        var c = render(i / FRAMES, filled, dark ? '#F4F2EC' : '#2F2E23');
        cache[key].push({ canvas: c, url: c.toDataURL('image/png') });
      }
    }
    return cache[key];
  }
  function tick() {
    n = (n + 1) % FRAMES;
    if (link) link.href = frames()[n].url;
  }

  window.PiponFavicon = {
    variant: 'line',
    start: function () {
      if (link || matchMedia('(prefers-reduced-motion: reduce)').matches) return; // already running, or keep the static icon
      statics = [].slice.call(document.querySelectorAll('link[rel~="icon"]'));
      statics.forEach(function (l) { l.remove(); });
      link = document.createElement('link'); link.rel = 'icon'; link.type = 'image/png';
      document.head.appendChild(link);
      n = -1; tick();
      timer = setInterval(tick, CYCLE / FRAMES);
    },
    stop: function () {
      clearInterval(timer); timer = null;
      if (!link) return;
      link.remove(); link = null;
      statics.forEach(function (l) { document.head.appendChild(l); }); statics = [];
    },
    // draws the frame the tab is showing into another 32 x 32 canvas, e.g. for a preview
    draw: function (c) { c.clearRect(0, 0, SIZE, SIZE); if (link) c.drawImage(frames()[n].canvas, 0, 0); }
  };
})();
