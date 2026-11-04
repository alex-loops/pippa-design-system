/* Pippa Design System v2 · Avatar behaviour. A photo that fails to load is hidden, so the initials or the fallback icon
   underneath show instead of a broken image. */
(function () {
  var PippaDS = window.PippaDS;
  PippaDS.register('Avatar', '.pp-avatar__img', function (img) {
    function fail() { img.hidden = true; }
    img.addEventListener('error', fail);
    /* already settled before this ran: decode() rejects for a broken image, resolves for a good one (SVG included) */
    if (img.complete && img.getAttribute('src') && img.decode) img.decode().catch(fail);
  });
})();
