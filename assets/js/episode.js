// Episode pages: transcript times become buttons that play the episode from that point.
// Without JavaScript the times stay as plain text.
(function () {
  var audio = document.querySelector('.listen audio');
  if (!audio) return;
  document.querySelectorAll('.turn .ts[data-t]').forEach(function (span) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ts';
    btn.dataset.t = span.dataset.t;
    btn.textContent = span.textContent;
    btn.setAttribute('aria-label', 'Play from ' + span.textContent);
    span.replaceWith(btn);
  });
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('button.ts');
    if (!btn) return;
    audio.currentTime = Number(btn.dataset.t);
    audio.play();
    audio.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  });
})();
