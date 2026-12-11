(function () {
  var vid = document.getElementById('vid');
  var speed = document.querySelectorAll('.speed button');
  speed.forEach(function (b) {
    b.addEventListener('click', function () {
      if (vid) { vid.playbackRate = parseFloat(b.getAttribute('data-rate')); }
      speed.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
    });
  });
  document.querySelectorAll('[data-start]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!vid) { return; }
      vid.currentTime = parseFloat(b.getAttribute('data-start'));
      vid.play();
      vid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
  document.querySelectorAll('[data-print]').forEach(function (b) {
    b.addEventListener('click', function () { window.print(); });
  });
  document.querySelectorAll('details').forEach(function (d) {
    window.addEventListener('beforeprint', function () { d.setAttribute('open', ''); });
  });
  function openHash() {
    var t = location.hash && document.getElementById(location.hash.slice(1));
    if (t && t.tagName === 'DETAILS') { t.open = true; t.scrollIntoView(); }
  }
  openHash();
  window.addEventListener('hashchange', openHash);
})();
