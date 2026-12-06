(function () {
  var button = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (button && nav) {
    button.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var canvas = document.getElementById('field');
  var hero = document.getElementById('top');
  if (!canvas || !canvas.getContext || !hero) return;

  var context = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0, height = 0, cell = 48;
  var mouseX = 0, mouseY = 0, lastMove = -9999, visible = true, hasPointer = false;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    var rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduceMotion) draw(0);
  }

  function square(x, y, radius, angle) {
    context.moveTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
    for (var corner = 1; corner < 4; corner++) {
      var next = angle + corner * Math.PI / 2;
      context.lineTo(x + Math.cos(next) * radius, y + Math.sin(next) * radius);
    }
    context.closePath();
  }

  function draw(time) {
    context.clearRect(0, 0, width, height);
    var pointerX, pointerY;
    if (!hasPointer || time - lastMove > 3500) {
      pointerX = width * (.5 + .38 * Math.sin(time / 2600));
      pointerY = height * (.5 + .32 * Math.sin(time / 3300 + 1));
    } else {
      pointerX = mouseX;
      pointerY = mouseY;
    }

    var columns = Math.ceil(width / cell) + 1;
    var rows = Math.ceil(height / cell) + 1;
    context.lineWidth = 1.3;
    for (var column = 0; column < columns; column++) {
      for (var row = 0; row < rows; row++) {
        var x = column * cell, y = row * cell;
        var dx = x - pointerX, dy = y - pointerY;
        var influence = Math.exp(-(dx * dx + dy * dy) / (2 * 150 * 150));
        var radius = cell * .2 + cell * .2 * influence;
        var rotation = (reduceMotion ? 0 : time / 7000) + influence * Math.PI / 4;
        context.strokeStyle = influence > .3
          ? 'rgba(255,176,32,' + (.3 + influence * .7).toFixed(2) + ')'
          : 'rgba(255,255,255,' + (.12 + influence * .5).toFixed(2) + ')';
        context.beginPath();
        square(x, y, radius, rotation + Math.PI / 4);
        square(x, y, radius, rotation);
        context.stroke();
      }
    }
  }

  hero.addEventListener('pointermove', function (event) {
    var rect = hero.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
    hasPointer = true;
    lastMove = performance.now();
  });

  function frame(time) {
    if (visible) draw(time);
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }).observe(hero);
  }
  if (reduceMotion) draw(0);
  else requestAnimationFrame(frame);
})();

(function () {
  var bar = document.getElementById('blogFilters');
  var grid = document.getElementById('blogGrid');
  var countEl = document.getElementById('blogCount');
  if (!bar || !grid) return;

  var buttons = Array.prototype.slice.call(bar.querySelectorAll('.filter-btn'));
  var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-cat]'));

  function toFa(num) {
    return String(num).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[Number(d)]; });
  }

  function applyFilter(cat) {
    var visible = 0;
    cards.forEach(function (card) {
      var show = cat === 'all' || card.getAttribute('data-cat') === cat;
      card.hidden = !show;
      if (show) visible++;
    });
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === cat ? 'true' : 'false');
    });
    if (countEl) countEl.textContent = toFa(visible) + ' مقاله';
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'));
    });
  });

  applyFilter('all');
})();
