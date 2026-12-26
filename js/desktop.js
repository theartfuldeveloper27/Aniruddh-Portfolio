/* Desktop cinematic layer — laptop/PC only.
   Phone keeps the lighter (~60%) animation set: this file exits
   immediately unless the viewport is wide, the pointer is fine
   (mouse/trackpad) and reduced-motion is off. */
(function () {
  'use strict';
  var mq = window.matchMedia('(min-width:1024px) and (pointer:fine)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!mq.matches || calm) return;
  document.documentElement.classList.add('dx');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  /* ---------- ambient glow that follows mouse + scroll ---------- */
  var ambient = document.createElement('div');
  ambient.className = 'dx-ambient'; ambient.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ambient);

  /* ---------- cursor trail (pool of fading dots) ---------- */
  var trail = [];
  for (var i = 0; i < 14; i++) {
    var d = document.createElement('div');
    d.className = 'dx-trail'; d.setAttribute('aria-hidden', 'true');
    d.style.opacity = String(0.5 * (1 - i / 14));
    var sz = 7 - i * 0.4;
    d.style.width = d.style.height = sz + 'px';
    d.style.margin = (-sz / 2) + 'px 0 0 ' + (-sz / 2) + 'px';
    document.body.appendChild(d);
    trail.push({ el: d, x: -100, y: -100 });
  }

  /* ---------- hero mouse-parallax layers (depth) ---------- */
  var heroLayers = [
    { el: $('#gl'), depth: 14 },
    { el: $('.hero-glow'), depth: 30 },
    { el: $('h1'), depth: -10 },
    { el: $('.founder-badge'), depth: -18 },
    { el: $('.hero-role'), depth: -14 },
    { el: $('.hero-tag'), depth: -8 },
    { el: $('.hero-meta'), depth: -20 },
    { el: $('.hero-side'), depth: 22 }
  ].filter(function (l) { return l.el; });
  heroLayers.forEach(function (l) { l.el.classList.add('dx-layer'); });

  /* ---------- state ---------- */
  var mx = innerWidth / 2, my = innerHeight / 2;      /* mouse target */
  var px = 0, py = 0;                                  /* eased -1..1 */
  var lastY = window.scrollY, vel = 0, skew = 0;
  var marquee = $('.marquee-track');
  var sections = $$('main .section');

  document.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });

  /* click burst: ring + sparks */
  document.addEventListener('pointerdown', function (e) {
    var ring = document.createElement('div');
    ring.className = 'dx-burst'; ring.setAttribute('aria-hidden', 'true');
    ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px';
    document.body.appendChild(ring);
    for (var k = 0; k < 8; k++) {
      var s = document.createElement('i');
      var ang = (k / 8) * Math.PI * 2;
      s.style.setProperty('--bx', Math.cos(ang) * 46 + 'px');
      s.style.setProperty('--by', Math.sin(ang) * 46 + 'px');
      ring.appendChild(s);
    }
    setTimeout(function () { ring.remove(); }, 650);
  }, { passive: true });

  /* ---------- one rAF loop drives everything ---------- */
  (function loop() {
    px = lerp(px, (mx / innerWidth - 0.5) * 2, 0.055);
    py = lerp(py, (my / innerHeight - 0.5) * 2, 0.055);

    /* trail follows with increasing lag */
    var tx = mx, ty = my;
    trail.forEach(function (t) {
      t.x = lerp(t.x, tx, 0.34); t.y = lerp(t.y, ty, 0.34);
      t.el.style.transform = 'translate(' + t.x + 'px,' + t.y + 'px)';
      tx = t.x; ty = t.y;
    });

    /* ambient glow: mouse x + scroll progress shift it */
    var max = document.documentElement.scrollHeight - innerHeight;
    var sp = max > 0 ? window.scrollY / max : 0;
    ambient.style.transform = 'translate(' + (px * 16) + 'vw,' + (sp * 46 + py * 6) + 'vh)';
    ambient.style.opacity = String(0.55 + sp * 0.3);

    /* hero parallax only while hero is on screen */
    if (window.scrollY < innerHeight * 1.1) {
      heroLayers.forEach(function (l) {
        l.el.style.translate = (px * l.depth) + 'px ' + (py * l.depth * 0.6) + 'px';
      });
    }

    /* scroll velocity -> marquee speed + subtle section skew */
    var y = window.scrollY;
    vel = lerp(vel, clamp(y - lastY, -60, 60), 0.12);
    lastY = y;
    if (marquee) marquee.style.animationDuration = clamp(19 - Math.abs(vel) * 0.32, 4.5, 19) + 's';
    skew = lerp(skew, clamp(vel * 0.022, -1.1, 1.1), 0.08);
    if (Math.abs(skew) > 0.01) sections.forEach(function (s) { s.style.transform = 'skewY(' + skew + 'deg)'; });
    else if (sections[0] && sections[0].style.transform) sections.forEach(function (s) { s.style.transform = ''; });

    requestAnimationFrame(loop);
  })();

  /* ---------- hero letters repel from cursor ---------- */
  var letters = $$('h1 .line span');
  var hero = $('.hero');
  if (hero && letters.length) {
    var repelQueued = false;
    hero.addEventListener('pointermove', function (e) {
      if (repelQueued) return; repelQueued = true;
      requestAnimationFrame(function () {
        repelQueued = false;
        letters.forEach(function (s) {
          var r = s.getBoundingClientRect();
          var dx = (r.left + r.width / 2) - e.clientX;
          var dy = (r.top + r.height / 2) - e.clientY;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            var f = (1 - dist / 150) * 16;
            s.style.translate = (dx / (dist || 1) * f) + 'px ' + (dy / (dist || 1) * f) + 'px';
          } else s.style.translate = '';
        });
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', function () {
      letters.forEach(function (s) { s.style.translate = ''; });
    });
  }

  /* ---------- stronger magnetic buttons ---------- */
  $$('.magnetic').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'translate(' + dx * 22 + 'px,' + dy * 15 + 'px) scale(1.045)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  });

  /* ---------- spotlight + stronger 3D tilt on cards ---------- */
  $$('.project, .svc, .id-card, .term-card, .skill-panel').forEach(function (card) {
    card.classList.add('dx-spot');
    var queued = false, ev = null;
    card.addEventListener('pointermove', function (e) {
      ev = e;
      if (queued) return; queued = true;
      requestAnimationFrame(function () {
        queued = false;
        var r = card.getBoundingClientRect();
        var rx = (ev.clientX - r.left) / r.width;
        var ry = (ev.clientY - r.top) / r.height;
        card.style.setProperty('--mx', rx * 100 + '%');
        card.style.setProperty('--my', ry * 100 + '%');
        var tilt = card.classList.contains('project') ? 9 : 5;
        card.style.transform = 'perspective(1200px) rotateX(' + ((ry - 0.5) * -tilt) +
          'deg) rotateY(' + ((rx - 0.5) * (tilt + 3)) + 'deg) translateY(-6px)';
      });
    });
    card.addEventListener('pointerleave', function () { card.style.transform = ''; });
  });

  /* ---------- heading clip/blur cinematic reveal ---------- */
  var heads = $$('main h2, .studio-title');
  heads.forEach(function (h) { h.classList.add('dx-head'); });
  if ('IntersectionObserver' in window) {
    var hio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('dx-in'); hio.unobserve(en.target); }
      });
    }, { threshold: 0.35 });
    heads.forEach(function (h) { hio.observe(h); });
    setTimeout(function () { heads.forEach(function (h) { h.classList.add('dx-in'); }); }, 7000);
  } else heads.forEach(function (h) { h.classList.add('dx-in'); });

  /* ---------- terminal card: lines type in when seen ---------- */
  var term = $('.term-card');
  if (term && 'IntersectionObserver' in window) {
    term.classList.add('dx-term');
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { term.classList.add('dx-in'); tio.disconnect(); }
      });
    }, { threshold: 0.4 });
    tio.observe(term);
  }

  /* ---------- parallax glows on scroll (GSAP if present) ---------- */
  if (window.gsap && window.ScrollTrigger) {
    [['.studio-glow', 120], ['.hero-glow', 60]].forEach(function (pair) {
      var el = $(pair[0]); if (!el) return;
      window.gsap.to(el, { y: pair[1], ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
    });
    /* kickers drift sideways as their section scrolls */
    $$('.kicker').forEach(function (k) {
      window.gsap.fromTo(k, { x: -26 }, { x: 26, ease: 'none',
        scrollTrigger: { trigger: k, start: 'top bottom', end: 'bottom top', scrub: 1.4 } });
    });
    /* project art scales cinematically through the viewport */
    $$('.project .art svg').forEach(function (svg) {
      window.gsap.fromTo(svg, { scale: 1.06 }, { scale: 0.97, ease: 'none',
        scrollTrigger: { trigger: svg, start: 'top bottom', end: 'bottom top', scrub: 1.1 } });
    });
  }
})();
