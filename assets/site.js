// Nofy site: demo island and install dialog. No network, no tracking.
(function () {
  var notch = document.getElementById('notch');
  var toggle = document.getElementById('demo-toggle');
  var hint = document.getElementById('stage-hint');
  var stage = document.querySelector('.hero-stage');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.dock [data-tab]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  var openTimer, closeTimer;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setOpen(open) {
    if (!notch) return;
    notch.classList.toggle('collapsed', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Open';
    hint.textContent = open ? 'Pick a page from the row at the bottom.' : 'Hover over the notch, or tap it, to open.';
  }

  function showTab(name) {
    tabs.forEach(function (t) {
      t.setAttribute('aria-selected', String(t.dataset.tab === name));
    });
    panels.forEach(function (p) {
      p.hidden = p.dataset.panel !== name;
    });
  }

  if (notch) {
    // Hover opens after a short delay, like the app; click toggles.
    notch.addEventListener('mouseenter', function () {
      clearTimeout(closeTimer);
      openTimer = setTimeout(function () { setOpen(true); }, 180);
    });
    stage.addEventListener('mouseleave', function () {
      clearTimeout(openTimer);
      closeTimer = setTimeout(function () { setOpen(false); }, 400);
    });
    notch.addEventListener('click', function () {
      if (notch.classList.contains('collapsed')) setOpen(true);
    });
    toggle.addEventListener('click', function () {
      setOpen(notch.classList.contains('collapsed'));
    });
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { showTab(t.dataset.tab); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !notch.classList.contains('collapsed')) setOpen(false);
    });
    // Open once on load so the first impression is the expanded island.
    if (!reduced) setTimeout(function () { setOpen(true); }, 700);
    else setOpen(true);
  }

  var dialog = document.getElementById('install');
  document.querySelectorAll('[data-open-install]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
      else window.location.href = 'https://github.com/NofathZ/nofy/releases';
    });
  });
  document.querySelectorAll('[data-close-install]').forEach(function (b) {
    b.addEventListener('click', function () { dialog.close(); });
  });
  if (dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }
})();
