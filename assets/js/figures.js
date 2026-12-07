// Click a figure to see it larger. Without JS (or <dialog>) the link just opens the image.
(function () {
  if (typeof HTMLDialogElement !== 'function') return;
  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.innerHTML = '<img alt=""><div class="lb-bar"><span></span><button type="button">Close</button></div>';
  document.body.appendChild(box);
  var img = box.querySelector('img');
  box.querySelector('button').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (ev) { if (ev.target === box) box.close(); });

  document.querySelectorAll('a.zoom').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      var src = a.querySelector('img');
      var cap = a.closest('figure').querySelector('figcaption');
      img.src = a.href;
      img.alt = src.alt;
      box.querySelector('span').textContent = cap ? cap.textContent.trim() : '';
      box.showModal();
    });
  });
})();
