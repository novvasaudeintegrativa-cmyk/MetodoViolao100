/* Método Violão 100 — interações: revelar ao rolar + carrossel horizontal */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Revelar ao rolar ---------- */
  var SELECTORS = [
    '.bar', '.hero .eyebrow', '.hero h1', '.hero p', '.hero .btns', '.vsl', '.pills3 .card',
    'section h2', 'section .sub',
    '.grid4 .card', '.t', '.prof img', '.prof p', '.prof li',
    '.box', '.guar', 'details', '.center .btn', '.levels img'
  ].join(',');

  var els = Array.prototype.slice.call(document.querySelectorAll(SELECTORS));

  // atraso escalonado entre irmãos consecutivos (máx. 5 passos)
  var seen = new Map();
  els.forEach(function (el) {
    var p = el.parentElement;
    var i = seen.get(p) || 0;
    seen.set(p, i + 1);
    el.style.setProperty('--d', Math.min(i, 5) * 90 + 'ms');
    el.classList.add('reveal');
  });

  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 2. Carrossel horizontal ---------- */
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('[data-track]');
    var prev = root.querySelector('.prev');
    var next = root.querySelector('.next');
    if (!track) return;

    function step() { return Math.max(track.clientWidth * 0.8, 240); }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    }

    root.querySelectorAll('.car-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: reduce ? 'auto' : 'smooth' });
      });
    });

    // arrastar com o mouse
    var down = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add('drag'); }
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false; track.classList.remove('drag');
    });
    track.addEventListener('dragstart', function (e) { e.preventDefault(); });

    // roda do mouse vertical vira rolagem horizontal só enquanto o ponteiro está sobre o carrossel
    // e ainda há espaço para rolar; nas pontas a página volta a rolar normalmente
    track.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var atStart = track.scrollLeft <= 0 && e.deltaY < 0;
      var atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    }, { passive: false });

    // setas do teclado com o foco no carrossel
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { track.scrollBy({ left: step() / 2, behavior: 'smooth' }); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { track.scrollBy({ left: -step() / 2, behavior: 'smooth' }); e.preventDefault(); }
    });

    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();

/* ---------- 3. VSL: começa sem som; um toque ativa o áudio ---------- */
(function () {
  var f = document.getElementById('vsl'), b = document.getElementById('unmute');
  if (!f || !b) return;
  b.addEventListener('click', function () {
    var send = function (func, args) {
      f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*');
    };
    send('unMute'); send('setVolume', [100]); send('seekTo', [0, true]); send('playVideo');
    window.__vslUnmuted = true;
    b.hidden = true;
  });
})();

/* ---------- 4. Carrossel: rolagem horizontal automática e contínua ---------- */
(function () {
  var track = document.querySelector('[data-track]');
  if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SPEED = 0.6;            // px por quadro (~36px/s)
  var paused = true, pos = 0, last = 0, resume;

  function pause(ms) {
    paused = true; clearTimeout(resume);
    resume = setTimeout(function () { pos = track.scrollLeft; paused = false; }, ms);
  }
  ['pointerdown', 'wheel', 'touchstart', 'keydown', 'focusin'].forEach(function (ev) {
    track.addEventListener(ev, function () { pause(4000); }, { passive: true });
  });
  track.addEventListener('mouseenter', function () { paused = true; clearTimeout(resume); });
  track.addEventListener('mouseleave', function () { pause(800); });
  document.querySelectorAll('.car-btn').forEach(function (b) {
    b.addEventListener('click', function () { pause(5000); });
  });

  // só roda quando o carrossel está visível
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { pos = track.scrollLeft; paused = false; } else { paused = true; }
    }, { threshold: 0.25 }).observe(track);
  } else { paused = false; }

  function tick() {
    if (!paused && !track.classList.contains('drag')) {
      var max = track.scrollWidth - track.clientWidth;
      pos += SPEED;
      if (pos >= max - 1) {
        // chegou ao fim: volta suavemente ao início
        paused = true;
        track.scrollTo({ left: 0, behavior: 'smooth' });
        setTimeout(function () { pos = 0; paused = false; }, 1600);
      } else { track.scrollLeft = pos; }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* ---------- 5. Black Friday: contagem regressiva ---------- */
(function () {
  var bf = document.getElementById('bf');
  if (!bf || typeof BF_END === 'undefined') return;
  var end = new Date(BF_END).getTime();
  var q = function (u) { return bf.querySelector('[data-u="' + u + '"]'); };
  var p = function (n) { return String(n).padStart(2, '0'); };
  function tick() {
    var ms = end - Date.now();
    if (isNaN(end) || ms <= 0) { bf.classList.add('ended'); return false; }
    var s = Math.floor(ms / 1000);
    q('d').textContent = p(Math.floor(s / 86400));
    q('h').textContent = p(Math.floor(s % 86400 / 3600));
    q('m').textContent = p(Math.floor(s % 3600 / 60));
    q('s').textContent = p(s % 60);
    return true;
  }
  if (tick()) { var t = setInterval(function () { if (!tick()) clearInterval(t); }, 1000); }
})();

/* ---------- 6. VSL: só mostra o botão de som se o player carregou ---------- */
(function () {
  var f = document.getElementById('vsl'), b = document.getElementById('unmute');
  if (!f || !b) return;
  function listen() { try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*'); } catch (e) {} }
  window.addEventListener('message', function (e) {
    if (e.source !== f.contentWindow) return;
    var d = e.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (_) { return; } }
    if (window.__vslUnmuted) { b.hidden = true; return; }
    // se o som foi ligado pelo controle do próprio player, esconde o botão de vez
    if (d && d.info && d.info.muted === false) { window.__vslUnmuted = true; b.hidden = true; return; }
    if (d && (d.event === 'onReady' || d.event === 'initialDelivery' || d.event === 'infoDelivery')) b.hidden = false;
    if (d && d.event === 'onError') b.hidden = true;
  });
  f.addEventListener('load', function () { listen(); setTimeout(listen, 800); setTimeout(listen, 2000); });
})();
