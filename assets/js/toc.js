// Mark the rail link for the section being read: the last heading scrolled past.
// Without JS the rail is still a plain contents list.
(function () {
  var links = [].slice.call(document.querySelectorAll('.toc--rail a'));
  var targets = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
  var ticking = false;
  function update() {
    ticking = false;
    var current = -1;
    targets.forEach(function (el, i) { if (el && el.getBoundingClientRect().top < window.innerHeight * 0.3) current = i; });
    links.forEach(function (a, i) { if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
