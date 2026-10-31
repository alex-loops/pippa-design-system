/* Pippa Design System v2 · core helpers shared by every component script.
   Plain browser JavaScript: no build step, no modules, works when pages are opened straight from disk.
   Each component file registers PippaDS.<Component>.init(root) and is initialised automatically on DOMContentLoaded.
   Call PippaDS.initAll(container) after inserting new markup. */
(function () {
  var PippaDS = window.PippaDS = window.PippaDS || {};
  var inits = PippaDS._inits = PippaDS._inits || [];

  /* Register a component initialiser. fn(el) runs once per element matching selector. */
  PippaDS.register = function (name, selector, fn) {
    var api = PippaDS[name] = PippaDS[name] || {};
    api.selector = selector;
    api.init = function (root) {
      root = root || document;
      var els = [];
      if (root.matches && root.matches(selector)) els.push(root);
      els = els.concat([].slice.call(root.querySelectorAll(selector)));
      els.forEach(function (el) {
        var key = 'ppInit' + name;
        if (el.dataset[key]) return;
        el.dataset[key] = '1';
        fn(el);
      });
    };
    inits.push(api.init);
    if (document.readyState !== 'loading') api.init(document);
    return api;
  };
  PippaDS.initAll = function (root) { inits.forEach(function (i) { i(root || document); }); };
  document.addEventListener('DOMContentLoaded', function () { PippaDS.initAll(document); });

  /* indeterminate is a DOM property with no HTML attribute: mark the input data-indeterminate. */
  PippaDS.register('Indeterminate', 'input[type="checkbox"][data-indeterminate]', function (el) { el.indeterminate = true; });

  var n = 0;
  PippaDS.uid = function (p) { n += 1; return (p || 'pp') + '-' + n; };

  /* Dispatch a bubbling custom event, e.g. 'pp:change' with detail {value}. */
  PippaDS.emit = function (el, type, detail) {
    el.dispatchEvent(new CustomEvent(type, { bubbles: true, detail: detail || {} }));
  };

  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  PippaDS.focusables = function (el) {
    return [].slice.call(el.querySelectorAll(FOCUSABLE)).filter(function (x) { return x.offsetParent !== null || x === document.activeElement; });
  };

  /* Keep Tab inside el; returns a release function. */
  PippaDS.trapFocus = function (el) {
    function onKey(e) {
      if (e.key !== 'Tab') return;
      var f = PippaDS.focusables(el); if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    el.addEventListener('keydown', onKey);
    return function () { el.removeEventListener('keydown', onKey); };
  };

  /* Close when a pointer goes down outside any of the given elements; returns a release function. */
  PippaDS.onOutside = function (els, cb) {
    function h(e) { for (var i = 0; i < els.length; i++) if (els[i] && els[i].contains(e.target)) return; cb(e); }
    document.addEventListener('mousedown', h, true);
    document.addEventListener('touchstart', h, true);
    return function () { document.removeEventListener('mousedown', h, true); document.removeEventListener('touchstart', h, true); };
  };

  /* Arrow-key movement over a list of items: returns the next enabled index. */
  PippaDS.nextIndex = function (items, i, dir) {
    var len = items.length, k = i;
    for (var step = 0; step < len; step++) {
      k = (k + dir + len) % len;
      var it = items[k];
      if (!it.disabled && it.getAttribute('aria-disabled') !== 'true') return k;
    }
    return i;
  };

  PippaDS.reducedMotion = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
})();
