/* Pippa Design System v2 · Composer behaviour (as the React Composer in reference/react/bundle.js).
   The textarea grows with its text up to the CSS max-height (8 lines), then scrolls. Send is enabled only when there is text.
   Enter sends, Shift + Enter adds a line. Suggestion chips fill the box and focus it; they never send.
   Events: pp:change { value } on every edit, pp:submit { value } on send. A send button marked is-loading stays as the app set it. */
(function () {
  var PippaDS = window.PippaDS;
  PippaDS.register('Composer', '.pp-composer', function (el) {
    var ta = el.querySelector('textarea');
    if (!ta) return;
    var send = el.querySelector('[data-composer-send]') || el.querySelector('.pp-composer__bar .pp-btn--primary');

    /* empty: the resting one-line height, so a long placeholder on a narrow screen never grows the box */
    function fit() { ta.style.height = 'auto'; if (ta.value) ta.style.height = ta.scrollHeight + 'px'; }
    function sync() { if (send && !send.classList.contains('is-loading')) send.disabled = !ta.value.trim(); }
    function changed() { fit(); sync(); PippaDS.emit(el, 'pp:change', { value: ta.value }); }
    function submit() {
      var v = ta.value.trim();
      if (!v || (send && send.classList.contains('is-loading'))) return;
      PippaDS.emit(el, 'pp:submit', { value: v });
      ta.value = '';
      changed();
    }

    ta.addEventListener('input', changed);
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); }
    });
    if (send) send.addEventListener('click', submit);
    [].forEach.call(el.querySelectorAll('.pp-chip--suggestion'), function (chip) {
      chip.addEventListener('click', function () {
        ta.value = chip.getAttribute('data-prompt') || chip.textContent.trim();
        changed();
        ta.focus();
      });
    });
    fit(); sync();
  });
})();
