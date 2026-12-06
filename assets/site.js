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

(function () {
  if (!document.body || document.querySelector('.fab-bar')) return;
  var bar = document.createElement('div');
  bar.className = 'fab-bar';
  bar.setAttribute('aria-label', 'ارتباط سریع');
  bar.innerHTML =
    '<a class="fab-btn fab-wa" href="https://wa.me/989217221785?text=%D8%B3%D9%84%D8%A7%D9%85%D8%8C%20%D8%A8%D8%B1%D8%A7%DB%8C%20%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87%20%D8%B1%D8%A7%DB%8C%DA%AF%D8%A7%D9%86%20%D8%A7%D8%B2%20%D8%B3%D8%A7%DB%8C%D8%AA%20%D9%86%D9%88%DB%8C%D9%86%20%D9%BE%DB%8C%D8%A7%D9%85%20%D9%85%DB%8C%E2%80%8C%D8%AF%D9%87%D9%85." target="_blank" rel="noopener noreferrer" aria-label="گفت‌وگوی سریع در واتساپ">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5Z"/><path d="M9.5 9.2c.4 2.5 2.3 4.4 4.8 4.8"/></svg>' +
      '<span>مشاوره واتساپ</span>' +
    '</a>' +
    '<a class="fab-btn fab-call" href="tel:+989217221785" aria-label="تماس تلفنی سریع با ۰۹۲۱۷۲۲۱۷۸۵">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z"/></svg>' +
    '</a>';
  document.body.appendChild(bar);
})();
