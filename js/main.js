/* Aniruddh Saxena portfolio — interactions */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;

  $('#year').textContent = new Date().getFullYear();
  var progress = document.createElement('div');
  progress.id = 'progressBar'; progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);
  var scrollTicking = false;
  function onScrollFrame() {
    scrollTicking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    document.documentElement.style.setProperty('--scrollp', max > 0 ? String(Math.min(window.scrollY / max, 1)) : '0');
    var navEl = document.getElementById('siteNav');
    if (navEl) navEl.classList.toggle('scrolled', window.scrollY > 40);
  }
  function requestScrollFrame() {
    if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScrollFrame); }
  }
  window.addEventListener('scroll', requestScrollFrame, { passive: true });
  window.addEventListener('resize', requestScrollFrame, { passive: true });
  onScrollFrame();

  /* ---------- loader ---------- */
  var loader = $('#loader');
  function hideLoader() { if (loader) loader.classList.add('done'); }
  window.addEventListener('load', function () { setTimeout(hideLoader, calm ? 0 : 450); });
  setTimeout(hideLoader, 2600); /* never trap the visitor */

  /* ---------- nav ---------- */
  var nav = $('#siteNav'), menuBtn = $('#menuBtn'), navLinks = $('#navLinks');

  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var f = navLinks.querySelector('a'); if (f) setTimeout(function () { f.focus(); }, 80); }
  }
  menuBtn.addEventListener('click', function () { setMenu(!navLinks.classList.contains('open')); });
  navLinks.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });

  /* active section */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) $$('#navLinks a').forEach(function (a) {
        a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id);
      });
    });
  }, { rootMargin: '-42% 0px -52% 0px' });
  $$('main section[id]').forEach(function (s) { io.observe(s); });

  /* ---------- role rotator ---------- */
  var roles = ['Founder — The Artful Developers', 'Aspiring Full-Stack Developer', 'Software & Web Developer', 'Python Automation Engineer', 'Cybersecurity & AI Enthusiast'];
  var roleEl = $('#roleRotator'), ri = 0;
  if (!calm && roleEl) setInterval(function () {
    ri = (ri + 1) % roles.length;
    roleEl.classList.add('swap');
    setTimeout(function () { roleEl.textContent = roles[ri]; roleEl.classList.remove('swap'); }, 270);
  }, 2600);

  /* ---------- hero terminal typing ---------- */
  var termEl = $('#termType');
  if (termEl && !calm) {
    var cmds = ['whoami', './build --web --python --ai', 'nmap --learn cybersecurity', 'git push origin main', 'status: shipping real products'];
    var ci = 0, ch = cmds[0].length, deleting = false;
    (function typeTick() {
      var word = cmds[ci];
      if (!deleting) {
        ch++;
        if (ch >= word.length) { ch = word.length; deleting = true; termEl.textContent = word; setTimeout(typeTick, 1900); return; }
      } else {
        ch--;
        if (ch <= 0) { ch = 0; deleting = false; ci = (ci + 1) % cmds.length; }
      }
      termEl.textContent = cmds[ci].slice(0, ch);
      setTimeout(typeTick, deleting ? 34 : 68);
    })();
  }

  /* ---------- projects ---------- */
  var grid = $('#projectGrid'), dialog = $('#caseDialog'), caseBody = $('#caseBody');
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  (window.PROJECTS || []).forEach(function (p, i) {
    var card = document.createElement('article');
    card.className = 'project' + (p.featured ? ' featured' : '');
    card.setAttribute('data-reveal', '');
    var live = p.url
      ? '<a class="btn btn-red btn-small magnetic" href="' + p.url + '" target="_blank" rel="noopener noreferrer">' + esc(p.urlLabel || 'Visit live site ↗') + '</a>'
      : '<span class="unavailable">' + (p.statusClass === 'off' ? 'Live link unavailable' : 'No public link') + '</span>';
    card.innerHTML =
      '<button class="art" type="button" aria-label="Open ' + esc(p.name) + ' case study">' +
        '<img class="clip-preview" src="' + ((window.PROJECT_PREVIEWS||{})[p.id]||'') + '" alt="' + esc(p.name) + ' website preview" loading="lazy" onerror="this.remove()">' + window.PROJECT_ART[p.id] +
        '<span class="art-num">0' + (i + 1) + '</span><span class="art-tag">Illustrative artwork</span></button>' +
      '<div class="project-body">' +
        '<div class="project-top"><span>' + esc(p.kind) + '</span>' +
        '<span class="status ' + p.statusClass + '"><i></i>' + esc(p.status) + '</span></div>' +
        '<h3>' + esc(p.name) + '</h3><p>' + esc(p.summary) + '</p>' +
        '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<div class="project-actions"><button class="btn btn-line btn-small case-btn" type="button">Case study</button>' + live + '</div>' +
      '</div>';
    function open() {
      caseBody.innerHTML =
        '<p class="kicker">' + esc(p.kind) + ' — ' + esc(p.status) + '</p>' +
        '<h3 id="caseTitle">' + esc(p.name) + '</h3>' +
        '<div class="case-art">' + window.PROJECT_ART[p.id] + '</div>' +
        '<p style="font-size:.82rem;color:#a9a9b2">Original illustrative artwork — not a screenshot.</p>' +
        '<h4>Overview</h4><p>' + esc(p.summary) + '</p>' +
        '<h4>Purpose</h4><p>' + esc(p.purpose) + '</p>' +
        '<h4>My contribution</h4><p>' + esc(p.role) + '</p>' +
        '<h4>Features &amp; scope</h4><ul>' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<h4>Technologies</h4><p>' + p.tags.map(esc).join(' · ') + '</p>' +
        (p.note ? '<h4>Accuracy note</h4><p>' + esc(p.note) + '</p>' : '') +
        (p.urlNote ? '<h4>Link status</h4><p>' + esc(p.urlNote) + '</p>' : '') +
        '<div class="project-actions">' + live + '</div>';
      if (typeof dialog.showModal === 'function') dialog.showModal();
      $('#caseClose').focus();
    }
    card.querySelector('.art').addEventListener('click', open);
    card.querySelector('.case-btn').addEventListener('click', open);
    grid.appendChild(card);
  });
  $('#caseClose').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  function rafThrottle(fn) {
    var queued = false, lastArgs = null;
    return function () {
      lastArgs = arguments;
      if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; fn.apply(null, lastArgs); }); }
    };
  }

  /* pointer glow on art */
  if (fine && !calm) $$('.art').forEach(function (art) {
    art.addEventListener('pointermove', rafThrottle(function (e) {
      var r = art.getBoundingClientRect();
      art.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      art.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    }));
  });

  /* ---------- skills constellation ---------- */
  var SKILLS = [
    { group: 'Frontend', items: [
      ['HTML5', 18, 22, 'Semantic, accessible markup — the structure behind the websites in this portfolio, from the school portal to project landing pages.'],
      ['CSS3', 34, 12, 'Responsive layouts, custom properties and hand-built animation — including the visual layer of this page.'],
      ['Responsive UI/UX', 12, 42, 'Interfaces designed intentionally for phone, tablet and desktop — never a squeezed-down desktop layout.']] },
    { group: 'Automation', items: [
      ['Python', 52, 30, 'My main scripting language: desktop automation and the voice assistant project are built with it.'],
      ['Scripting & Automation', 66, 16, 'Turning repetitive OS-level and workflow tasks into scripts that run themselves.'],
      ['Speech-to-Text', 72, 38, 'Speech recognition integrated into the desktop voice assistant project — voice in, action out.']] },
    { group: 'Security', items: [
      ['Burp Suite', 30, 68, 'Used in hands-on web vulnerability testing labs during my Craw Centre training.'],
      ['Network Protocols', 48, 58, 'How data moves across networks — part of my ongoing security training.'],
      ['Linux', 62, 72, 'Used for security tooling and scripting practice in training and personal projects.']] },
    { group: 'Cloud & Data', items: [
      ['Microsoft Azure', 84, 60, 'Cloud fundamentals I am learning — how services are hosted and managed beyond a local machine.'],
      ['MS SQL Server', 82, 84, 'Relational database practice: table design and SQL querying.']] },
    { group: 'Tools', items: [
      ['Git & GitHub', 22, 86, 'Version control for my projects and this portfolio.'],
      ['Visual Studio Code', 44, 88, 'My everyday code editor for web and Python work.']] }
  ];
  var nodesWrap = $('#constNodes'), svg = $('#constSvg');
  var centers = { Frontend: [22, 26], Automation: [63, 27], Security: [47, 66], 'Cloud & Data': [83, 72], Tools: [33, 87] };
  var lines = '';
  SKILLS.forEach(function (g) {
    var c = centers[g.group];
    g.items.forEach(function (it) {
      lines += '<line x1="' + c[0] * 6.4 + '" y1="' + c[1] * 5.2 + '" x2="' + it[1] * 6.4 + '" y2="' + it[2] * 5.2 + '" stroke="#750014" stroke-width="1.4"/>';
    });
    lines += '<circle cx="' + c[0] * 6.4 + '" cy="' + c[1] * 5.2 + '" r="5" fill="#e50925"/>' +
      '<text x="' + c[0] * 6.4 + '" y="' + (c[1] * 5.2 + 24) + '" text-anchor="middle" fill="#f6f6f7" font-family="Syne,sans-serif" font-weight="700" font-size="14">' + g.group + '</text>';
  });
  svg.innerHTML = lines;

  var nodeIndex = 0;
  SKILLS.forEach(function (g) {
    g.items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'node';
      b.style.left = it[1] + '%'; b.style.top = it[2] + '%';
      b.style.setProperty('--d', (nodeIndex++ * 0.07) + 's');
      b.innerHTML = '<i></i><span>' + it[0] + '</span>';
      b.setAttribute('aria-label', it[0] + ' — ' + g.group);
      function select() {
        if (b.classList.contains('active')) return;
        $$('.node').forEach(function (n) { n.classList.remove('active'); });
        b.classList.add('active');
        var panel = $('.skill-panel');
        panel.classList.add('swap');
        setTimeout(function () {
          $('#skillGroup').textContent = g.group;
          $('#skillName').textContent = it[0];
          $('#skillDesc').textContent = it[3];
          panel.classList.remove('swap');
        }, calm ? 0 : 160);
      }
      b.addEventListener('click', select);
      b.addEventListener('mouseenter', select);
      b.addEventListener('focus', select);
      nodesWrap.appendChild(b);
    });
  });
  $('#skillGroups').innerHTML = SKILLS.map(function (g) {
    return '<div><span>' + g.group + '</span><span>' + g.items.map(function (i) { return i[0]; }).join(' · ') + '</span></div>';
  }).join('');

  /* ---------- contact form (sends to Muse Mail; honest feedback) ---------- */
  var form = $('#contactForm'), status = $('#formStatus'), sendBtn = $('#sendBtn');
  function validateField(input, errId, test, msg) {
    var ok = test(input.value.trim());
    input.closest('.field').classList.toggle('invalid', !ok);
    $(errId).textContent = ok ? '' : msg;
    return ok;
  }
  function validate() {
    var a = validateField($('#fName'), '#eName', function (v) { return v.length >= 2; }, 'Please enter your name.');
    var b = validateField($('#fEmail'), '#eEmail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, 'Please enter a valid email address.');
    var c = validateField($('#fMsg'), '#eMsg', function (v) { return v.length >= 10; }, 'Please write at least 10 characters.');
    return a && b && c;
  }
  ['fName', 'fEmail', 'fMsg'].forEach(function (id) {
    $('#' + id).addEventListener('blur', validate);
    $('#' + id).addEventListener('input', function () { this.closest('.field').classList.remove('invalid'); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = ''; status.textContent = '';
    if (!validate()) { status.className = 'bad'; status.textContent = 'Please fix the highlighted fields and try again.'; return; }
    sendBtn.disabled = true; sendBtn.textContent = 'Sending…';
    var name = $('#fName').value.trim(), email = $('#fEmail').value.trim(), message = $('#fMsg').value.trim();
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 15000) : null;
    fetch('https://formsubmit.co/ajax/83467f6810b53fa9602d692661861845', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: name,
        email: email,
        message: message,
        _replyto: email,
        _subject: 'New portfolio message for Aniruddh Saxena',
        _template: 'table',
        _captcha: 'false',
        _honey: form.querySelector('[name="_honey"]').value
      }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('bad status');
      return r.json().catch(function () { return {}; });
    }).then(function (data) {
      if (data && data.success === 'false') throw new Error('not accepted');
      status.className = 'ok';
      status.textContent = 'Thank you — your message has been sent. I’ll reply to your email when I can.';
      form.reset();
    }).catch(function () {
      status.className = 'bad';
      status.innerHTML = 'Message could not be sent from here. Please email me directly at ' +
        '<a href="mailto:aniruddhcoder27@gmail.com" style="color:#fff;font-weight:700">aniruddhcoder27@gmail.com</a>.';
    }).finally(function () {
      if (timer) clearTimeout(timer);
      sendBtn.disabled = false; sendBtn.textContent = 'Send message';
    });
  });

  /* ---------- cursor + magnetic ---------- */
  if (fine && !calm) {
    var cursor = $('#cursor'), cx = -100, cy = -100, tx = -100, ty = -100;
    document.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; });
    (function loop() {
      cx += (tx - cx) * 0.16; cy += (ty - cy) * 0.16;
      cursor.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(loop);
    })();
    $$('a, button, .node').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('grow'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('grow'); });
    });
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', rafThrottle(function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + ((e.clientX - r.left) / r.width - 0.5) * 10 + 'px,' +
          ((e.clientY - r.top) / r.height - 0.5) * 7 + 'px)';
      }));
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- GSAP motion ---------- */
  if (!calm && window.gsap) {
    var gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    $$('[data-split]').forEach(function (line) {
      var text = line.textContent; line.textContent = '';
      text.split('').forEach(function (ch) {
        var s = document.createElement('span'); s.textContent = ch; s.setAttribute('aria-hidden', 'true');
        s.style.setProperty('--i', String(line.childNodes.length));
        line.appendChild(s);
      });
    });
    gsap.from('h1 .line span', { yPercent: 115, rotateX: -70, opacity: 0, stagger: 0.05, duration: 1.35, delay: 0.55, ease: 'expo.out' });
    gsap.from('.reveal-hero', { y: 36, opacity: 0, stagger: 0.14, duration: 1.15, delay: 1.1, ease: 'expo.out', clearProps: 'transform,opacity' });
    gsap.from('.nav', { y: -70, opacity: 0, duration: 1.1, delay: 0.85, ease: 'expo.out', clearProps: 'transform,opacity' });

    if (window.ScrollTrigger) {
      gsap.to('#gl', {
        yPercent: 22, opacity: 0.15, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.9 }
      });
      gsap.to('.hero-inner', {
        yPercent: -9, opacity: 0.25, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.9 }
      });
      $$('.project .art svg').forEach(function (svg) {
        gsap.fromTo(svg, { y: 16 }, { y: -16, ease: 'none',
          scrollTrigger: { trigger: svg, start: 'top bottom', end: 'bottom top', scrub: 1.1 } });
      });
      gsap.fromTo('.timeline', { '--tl': 0 }, { '--tl': 1, ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 82%', end: 'bottom 55%', scrub: 0.9 } });
      gsap.fromTo('.rp-sheet', { rotate: -7, y: 40 }, { rotate: -3, y: 0, ease: 'none',
        scrollTrigger: { trigger: '.resume-preview', start: 'top bottom', end: 'center center', scrub: 1.1 } });
    }
  }

  /* ---------- scroll reveals: varied effects, IO-driven ----------
     Progressive enhancement: hidden states exist only under
     html.js-anim, added here; a failsafe reveals everything. */
  (function () {
    var variants = ['rise', 'wipe', 'left', 'zoom', 'right', 'tilt'];
    var els = $$('[data-reveal]');
    els.forEach(function (el, i) {
      if (!el.getAttribute('data-reveal')) el.setAttribute('data-reveal', variants[i % variants.length]);
      el.style.setProperty('--d', String((i % 3) * 0.11) + 's');
    });
    /* headings + special containers get .in too */
    var extras = $$('h2, .stat-strip, .constellation, .roadmap');
    function revealAll() { els.concat(extras).forEach(function (el) { el.classList.add('in'); }); }
    if (calm || !('IntersectionObserver' in window)) { revealAll(); }
    else {
      document.documentElement.classList.add('js-anim');
      var rio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); }
        });
      }, { threshold: 0.02, rootMargin: '0px 0px 14% 0px' } /* reveal early: tall mobile roadmap must not sit blank */);
      els.concat(extras).forEach(function (el) { rio.observe(el); });
      setTimeout(revealAll, 6000); /* never leave content hidden */
    }
  })();

  /* ---------- animated counters ---------- */
  (function () {
    var nums = $$('[data-count]');
    function run(el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (calm) { el.textContent = String(target); return; }
      var t0 = null;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / 1800, 1);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { cio.observe(el); });
  })();

  /* ---------- project card tilt (desktop pointer) ---------- */
  if (fine && !calm) $$('.project').forEach(function (card) {
    card.addEventListener('pointermove', rafThrottle(function (e) {
      var r = card.getBoundingClientRect();
      var rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
      var ry = ((e.clientX - r.left) / r.width - 0.5) * 7;
      card.style.transform = 'perspective(1100px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-4px)';
    }));
    card.addEventListener('pointerleave', function () { card.style.transform = ''; });
  });
})();

/* ---------- treasure unlock: resume download/view animation ----------
   Red robotic hacker overlay first (~2.1s, tap/Esc skips), then the real
   download / new-tab PDF. No JS = buttons behave normally. */
(function () {
  var links = document.querySelectorAll('.resume-ctas a[href$=".pdf"]');
  if (!links.length) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var busy = false;
  function build() {
    var o = document.createElement('div');
    o.id = 'treasure'; o.setAttribute('role', 'status');
    o.setAttribute('aria-label', 'You have unlocked the treasure. Opening resume.');
    var sparks = '';
    for (var i = 0; i < 16; i++) {
      var a = (i / 16) * Math.PI * 2, d = 90 + (i % 4) * 34;
      sparks += '<i class="t-spark" style="--dx:' + Math.round(Math.cos(a) * d) +
        'px;--dy:' + Math.round(Math.sin(a) * d) + 'px;animation-delay:' + (i % 5) * 0.05 + 's"></i>';
    }
    o.innerHTML = '<div class="t-panel">' + sparks +
      '<svg class="t-lock" viewBox="0 0 120 120" aria-hidden="true">' +
      '<path class="shackle" d="M38 54V40a22 22 0 0 1 44 0v14" fill="none" stroke="#F8F2F3" stroke-width="9" stroke-linecap="round"/>' +
      '<rect x="26" y="52" width="68" height="54" rx="14" fill="rgba(220,20,60,.30)" stroke="#ff2e55" stroke-width="3"/>' +
      '<rect x="26" y="52" width="68" height="16" rx="8" fill="rgba(255,255,255,.20)"/>' +
      '<circle class="core" cx="60" cy="76" r="9" fill="#ff2e55"/>' +
      '<rect x="56.5" y="80" width="7" height="15" rx="3.5" fill="#ff2e55"/>' +
      '<circle cx="36" cy="62" r="3" fill="#F8F2F3"/><circle cx="84" cy="62" r="3" fill="#F8F2F3"/></svg>' +
      '<div class="t-term" aria-hidden="true"></div>' +
      '<p class="t-title">YOU HAVE UNLOCKED<br><span class="red">THE TREASURE</span></p>' +
      '<p class="t-skip">Tap anywhere to skip</p></div>';
    return o;
  }
  links.forEach(function (link) {
    link.addEventListener('click', function (ev) {
      if (busy || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault(); busy = true;
      var isView = link.target === '_blank';
      var href = link.href;
      var tab = null;
      if (isView) { /* open synchronously so popup blockers allow it */
        tab = window.open('', '_blank');
        if (tab) { try { tab.document.write('<title>Decrypting treasure…</title>' +
          '<body style="background:#100609;color:#ff8fa3;font-family:monospace;display:grid;place-items:center;height:100vh;margin:0">' +
          '<p>&gt; DECRYPTING TREASURE…</p></body>'); tab.document.close(); } catch (e) {} }
      }
      var done = false, timers = [];
      function finish() {
        if (done) return; done = true;
        timers.forEach(clearTimeout);
        document.removeEventListener('keydown', onKey, true);
        var o = document.getElementById('treasure');
        if (o) { o.classList.remove('on'); setTimeout(function () { o.remove(); }, 380); }
        if (isView) {
          if (tab && !tab.closed) tab.location.replace(href);
          else window.open(href, '_blank', 'noopener');
        } else {
          var a = document.createElement('a');
          a.href = href; a.download = link.getAttribute('download') || 'Aniruddh-Saxena-Resume.pdf';
          document.body.appendChild(a); a.click(); a.remove();
        }
        setTimeout(function () { busy = false; }, 450);
      }
      function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter') finish(); }
      if (calm) { setTimeout(finish, 250); return; }
      var o = build();
      document.body.appendChild(o);
      requestAnimationFrame(function () { o.classList.add('on'); });
      o.addEventListener('click', finish);
      document.addEventListener('keydown', onKey, true);
      var term = o.querySelector('.t-term');
      var lines = ['> ACCESSING VAULT: ANIRUDDH-SAXENA-RESUME.PDF',
                   '> DECRYPTING TREASURE...',
                   '> ACCESS GRANTED ✓'];
      var li = 0, ci = 0, text = '';
      (function type() {
        if (done) return;
        if (li >= lines.length) return;
        text += lines[li][ci++];
        term.textContent = text + '▌';
        if (ci >= lines[li].length) { text += '\n'; li++; ci = 0;
          timers.push(setTimeout(type, 190)); }
        else timers.push(setTimeout(type, 17));
      })();
      timers.push(setTimeout(function () { o.classList.add('open'); }, 1250));
      timers.push(setTimeout(finish, 2250));
    });
  });
})();
