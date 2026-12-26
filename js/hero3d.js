/* Cinematic 3D avatar — original humanoid built from Three.js primitives.
   Graceful fallback: if WebGL/Three is unavailable, show the SVG avatar. */
(function () {
  'use strict';
  var canvas = document.getElementById('gl');
  var fallback = document.getElementById('heroFallback');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fail() {
    if (canvas) canvas.remove();
    if (fallback) fallback.hidden = false;
  }
  if (!canvas || !window.THREE) { fail(); return; }

  try {
    var T = window.THREE;
    var renderer = new T.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    var mobile = window.innerWidth < 760;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75));

    var scene = new T.Scene();
    scene.fog = new T.FogExp2(0x050505, 0.028);
    var camera = new T.PerspectiveCamera(46, 1, 0.1, 100);
    camera.position.set(0, 0.2, 11);

    /* materials */
    var armor = new T.MeshStandardMaterial({ color: 0x17171b, metalness: 0.85, roughness: 0.32, flatShading: true });
    var armorSoft = new T.MeshStandardMaterial({ color: 0x232329, metalness: 0.7, roughness: 0.45 });
    var silver = new T.MeshStandardMaterial({ color: 0xd7d7dc, metalness: 0.95, roughness: 0.22 });
    var crimsonGlow = new T.MeshBasicMaterial({ color: 0xff1e37 });
    var crimsonDim = new T.MeshBasicMaterial({ color: 0x750014 });

    var avatar = new T.Group();
    scene.add(avatar);
    function add(geo, mat, x, y, z, parent) {
      var m = new T.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      (parent || avatar).add(m);
      return m;
    }
    var sphere = function (r, w, h) { return new T.SphereGeometry(r, w || 40, h || 28); };

    /* ---- head ---- */
    var head = new T.Group(); head.position.y = 1.55; avatar.add(head);
    var skull = add(sphere(0.86), armor, 0, 0, 0, head); skull.scale.set(0.9, 1.12, 0.96);
    var face = add(sphere(0.74), armorSoft, 0, -0.08, 0.22, head); face.scale.set(0.82, 1.02, 0.78);
    /* jaw plate */
    var jaw = add(new T.CylinderGeometry(0.52, 0.3, 0.55, 8), armor, 0, -0.72, 0.14, head);
    jaw.scale.z = 0.8;
    /* crimson visor band */
    var visor = add(new T.TorusGeometry(0.8, 0.055, 10, 64, 2.35), crimsonGlow, 0, 0.16, 0, head);
    visor.rotation.set(Math.PI / 2, 0, 0.4);
    /* eyes */
    var eyeGeo = sphere(0.075, 16, 12);
    var eyeL = add(eyeGeo, crimsonGlow, -0.27, 0.02, 0.74, head);
    var eyeR = add(eyeGeo, crimsonGlow, 0.27, 0.02, 0.74, head);
    /* ear discs + antenna fin */
    [-0.8, 0.8].forEach(function (x) {
      var ear = add(new T.CylinderGeometry(0.23, 0.23, 0.13, 28), silver, x, -0.02, 0, head);
      ear.rotation.z = Math.PI / 2;
      var dot = add(sphere(0.07, 14, 10), crimsonGlow, x * 1.09, -0.02, 0, head);
      dot.scale.x = 0.5;
    });
    var fin = add(new T.BoxGeometry(0.07, 0.62, 0.5), silver, 0, 1.06, -0.12, head);
    fin.rotation.x = -0.28;
    add(sphere(0.06, 14, 10), crimsonGlow, 0, 1.38, -0.2, head);
    /* neck rings */
    add(new T.CylinderGeometry(0.3, 0.36, 0.42, 20), silver, 0, 0.52, 0);
    var neckRing = add(new T.TorusGeometry(0.44, 0.035, 8, 44), crimsonGlow, 0, 0.38, 0);
    neckRing.rotation.x = Math.PI / 2;

    /* ---- torso ---- */
    var chest = add(new T.CylinderGeometry(1.28, 0.72, 1.75, 8), armor, 0, -0.62, 0);
    chest.scale.z = 0.62; chest.rotation.y = Math.PI / 8;
    var pecL = add(sphere(0.52), armorSoft, -0.48, -0.28, 0.42); pecL.scale.set(1, 0.82, 0.34);
    var pecR = add(sphere(0.52), armorSoft, 0.48, -0.28, 0.42); pecR.scale.set(1, 0.82, 0.34);
    /* glowing core */
    var core = add(new T.OctahedronGeometry(0.2), crimsonGlow, 0, -0.62, 0.72);
    var coreRing = add(new T.TorusGeometry(0.34, 0.028, 8, 44), silver, 0, -0.62, 0.7);
    /* waist + hip skirt */
    add(new T.CylinderGeometry(0.66, 0.8, 0.5, 8), armorSoft, 0, -1.72, 0).scale.z = 0.66;
    var skirt = add(new T.CylinderGeometry(0.92, 1.3, 0.85, 8, 1, true), armor, 0, -2.32, 0);
    skirt.scale.z = 0.66; skirt.rotation.y = Math.PI / 8;
    skirt.material = armor.clone(); skirt.material.side = T.DoubleSide;

    /* ---- arms ---- */
    var arms = [];
    [-1, 1].forEach(function (side) {
      var arm = new T.Group();
      arm.position.set(side * 1.42, -0.05, 0);
      avatar.add(arm); arms.push(arm);
      var pauldron = add(sphere(0.52), silver, 0, 0, 0, arm); pauldron.scale.set(1, 0.9, 1);
      add(new T.TorusGeometry(0.42, 0.045, 8, 36), crimsonDim, 0, -0.3, 0, arm).rotation.x = Math.PI / 2;
      var upper = add(new T.CylinderGeometry(0.27, 0.21, 1.15, 16), armor, side * 0.1, -0.85, 0, arm);
      upper.rotation.z = side * 0.1;
      add(sphere(0.24), silver, side * 0.16, -1.48, 0, arm); /* elbow */
      var fore = add(new T.CylinderGeometry(0.2, 0.26, 1.05, 16), armorSoft, side * 0.2, -2.05, 0.05, arm);
      fore.rotation.z = side * 0.06;
      add(sphere(0.2), armor, side * 0.23, -2.68, 0.08, arm); /* hand */
      arm.rotation.z = side * 0.14;
    });

    /* ---- orbital rings: layered, segmented, node-detailed ---- */
    var ringGroups = [];
    var rings = [2.35, 2.85, 3.35, 3.8].map(function (r, i) {
      var group = new T.Group();
      var mainColor = i % 2 ? 0xd7d7dc : 0xe50925;
      var main = new T.Mesh(
        new T.TorusGeometry(r, i === 1 ? 0.011 : 0.018, 10, 220),
        new T.MeshBasicMaterial({ color: mainColor, transparent: true, opacity: i % 2 ? 0.42 : 0.8 })
      );
      group.add(main);
      /* inner hairline ring, slightly offset — layered detail */
      var hair = new T.Mesh(
        new T.TorusGeometry(r - 0.09, 0.005, 6, 200),
        new T.MeshBasicMaterial({ color: 0xd7d7dc, transparent: true, opacity: 0.28 })
      );
      hair.position.z = 0.035;
      group.add(hair);
      /* segmented arc dashes riding the orbit */
      var segCount = mobile ? 10 : 18;
      for (var sg = 0; sg < segCount; sg++) {
        if (sg % 2) continue;
        var arc = new T.Mesh(
          new T.TorusGeometry(r + 0.07, 0.012, 6, 24, (Math.PI * 2 / segCount) * 0.55),
          new T.MeshBasicMaterial({ color: sg % 4 === 0 ? 0xff1e37 : 0x8f8f98, transparent: true, opacity: 0.75 })
        );
        arc.rotation.z = sg * (Math.PI * 2 / segCount);
        group.add(arc);
      }
      /* glowing nodes + tick marks on the orbit */
      var nodeCount = mobile ? 8 : 14;
      var nodeGeo = sphere(0.045, 12, 10);
      var tickGeo = new T.BoxGeometry(0.016, 0.13, 0.016);
      for (var nd = 0; nd < nodeCount; nd++) {
        var ang = nd * (Math.PI * 2 / nodeCount) + i * 0.35;
        var node = new T.Mesh(nodeGeo, nd % 3 === 0 ? crimsonGlow : silver);
        node.position.set(Math.cos(ang) * r, Math.sin(ang) * r, 0);
        node.scale.setScalar(nd % 3 === 0 ? 1.35 : 0.8);
        group.add(node);
        var tick = new T.Mesh(tickGeo, crimsonDim);
        var tang = ang + Math.PI / nodeCount;
        tick.position.set(Math.cos(tang) * (r + 0.02), Math.sin(tang) * (r + 0.02), 0);
        tick.rotation.z = tang - Math.PI / 2;
        group.add(tick);
      }
      /* soft glow trail arc behind the lead node */
      var trail = new T.Mesh(
        new T.TorusGeometry(r, 0.05, 8, 60, 1.15),
        new T.MeshBasicMaterial({ color: 0xe50925, transparent: true, opacity: 0.16, depthWrite: false })
      );
      group.add(trail);
      group.rotation.x = 1.15 + i * 0.38;
      group.rotation.y = i * 0.55;
      group.userData = { speed: [0.46, -0.3, 0.19, -0.12][i], phase: i * 1.7 };
      avatar.add(group);
      ringGroups.push(group);
      return group;
    });
    var shards = [];
    var shardCount = mobile ? 6 : 14;
    for (var i = 0; i < shardCount; i++) {
      var a = i * 2.39996; /* golden angle spread */
      var shard = add(
        new T.OctahedronGeometry(0.09 + (i % 3) * 0.055),
        i % 3 === 0 ? crimsonDim : (i % 2 ? silver : armorSoft),
        Math.cos(a) * (2.6 + (i % 4) * 0.45),
        Math.sin(a * 1.6) * 2.3,
        Math.sin(a) * 1.6 - 0.6
      );
      shard.userData = { baseY: shard.position.y, phase: i * 0.7 };
      shards.push(shard);
    }

    /* ---- particles ---- */
    var pCount = mobile ? 500 : 1600;
    var pos = new Float32Array(pCount * 3);
    for (var j = 0; j < pCount * 3; j++) pos[j] = (Math.random() - 0.5) * 26;
    var pGeo = new T.BufferGeometry();
    pGeo.setAttribute('position', new T.BufferAttribute(pos, 3));
    var stars = new T.Points(pGeo, new T.PointsMaterial({ color: 0xd7d7dc, size: 0.028, transparent: true, opacity: 0.8 }));
    scene.add(stars);
    var emberCount = mobile ? 60 : 160;
    var ePos = new Float32Array(emberCount * 3);
    for (var k = 0; k < emberCount * 3; k++) ePos[k] = (Math.random() - 0.5) * 16;
    var eGeo = new T.BufferGeometry();
    eGeo.setAttribute('position', new T.BufferAttribute(ePos, 3));
    var embers = new T.Points(eGeo, new T.PointsMaterial({ color: 0xff1e37, size: 0.042, transparent: true, opacity: 0.85 }));
    scene.add(embers);

    /* ---- lights ---- */
    scene.add(new T.AmbientLight(0xffffff, 0.32));
    var key = new T.DirectionalLight(0xffffff, 1.15); key.position.set(5, 6, 7); scene.add(key);
    var rim = new T.DirectionalLight(0xe50925, 2.4); rim.position.set(-7, 2.5, -4); scene.add(rim);
    var fill = new T.PointLight(0xff1e37, 1.6, 26); scene.add(fill);
    var under = new T.PointLight(0xffffff, 0.5, 18); under.position.set(0, -5, 4); scene.add(under);
    if (mobile) { /* robot must read clearly on phones: stronger key + crimson rim */
      key.intensity = 1.45; rim.intensity = 3.2; under.intensity = 0.85;
      armor.color.set(0x202027); armorSoft.color.set(0x2c2c34);
    }

    /* ---- interaction + sizing ---- */
    var mx = 0, my = 0, smx = 0, smy = 0;
    window.addEventListener('pointermove', function (e) {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    }, { passive: true });
    var burst = 0;
    window.addEventListener('pointerdown', function (e) {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      burst = 1; /* tap/click energy pulse through rings + core */
    }, { passive: true });

    var baseY = 0.15, isMobile = false;
    function layout() {
      var w = canvas.clientWidth || window.innerWidth;
      var h = canvas.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      var m = window.innerWidth < 760;
      isMobile = m;
      /* mobile: canvas is a stage band above the name (see universe.css),
         so the robot sits centred in it, big and fully visible */
      baseY = m ? -0.6 : 0.15;
      avatar.position.set(m ? 0 : 3.1, baseY, 0);
      avatar.scale.setScalar(m ? 1.02 : (w < 1150 ? 0.82 : 1));
    }
    window.addEventListener('resize', layout);
    layout();

    var visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
    }

    function render(t) {
      renderer.render(scene, camera);
    }
    if (calm) { render(0); return; }

    var start = performance.now();
    renderer.setAnimationLoop(function (now) {
      if (!visible || document.hidden) return;
      var t = (now - start) / 1000;
      var intro = Math.min(t / 2.2, 1);
      var ease = 1 - Math.pow(1 - intro, 3);
      smx += (mx - smx) * 0.045;
      smy += (my - smy) * 0.045;
      var scrollP = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);

      var mob = isMobile;
      camera.position.set(smx * 1.1, 0.2 - smy * 0.7, 11 + (1 - ease) * (mob ? 3.5 : 7) - scrollP * 2.4);
      camera.lookAt(avatar.position.x * 0.55, 0.1, 0);

      /* mobile: gentle float + sway so the robot feels alive, still phone-light */
      avatar.position.y = baseY + Math.sin(t * (mob ? 1.05 : 0.9)) * (mob ? 0.2 : 0.13);
      burst *= 0.965;
      avatar.rotation.y = smx * 0.55 + Math.sin(t * (mob ? 0.5 : 0.35)) * (mob ? 0.16 : 0.08) + scrollP * (mob ? 0.55 : 1.1) + burst * 0.35;
      avatar.rotation.x = smy * 0.18;
      avatar.rotation.z = mob ? Math.sin(t * 0.7) * 0.045 : 0;
      head.rotation.y += ((smx * 1.15 + (mob ? Math.sin(t * 0.55) * 0.3 : 0)) - head.rotation.y) * 0.06;
      head.rotation.x += ((smy * 0.55 + (mob ? Math.sin(t * 0.8) * 0.06 : 0)) - head.rotation.x) * 0.06;
      arms[0].rotation.x = Math.sin(t * 0.9) * (mob ? 0.12 : 0.07);
      arms[1].rotation.x = Math.sin(t * 0.9 + Math.PI) * (mob ? 0.12 : 0.07);
      if (mob) {
        arms[0].rotation.z = -0.14 + Math.sin(t * 1.05) * 0.07;
        arms[1].rotation.z = 0.14 - Math.sin(t * 1.05) * 0.07;
      }
      core.rotation.y = t * 1.6; core.rotation.x = t * 0.7;
      var pulse = 1 + Math.sin(t * 2.6) * 0.14 + burst * 0.55;
      core.scale.setScalar(pulse);
      coreRing.rotation.z = t * 0.9;
      neckRing.rotation.z = -t * 0.7;
      var blink = Math.sin(t * 0.7) > 0.985; /* occasional blink */
      var eyePulse = mob ? 1 + Math.sin(t * 2.2) * 0.2 : 1; /* glowing eyes breathe on mobile */
      eyeL.scale.set(eyePulse, blink ? 0.15 : eyePulse, eyePulse);
      eyeR.scale.set(eyePulse, blink ? 0.15 : eyePulse, eyePulse);
      ringGroups.forEach(function (g, gi) {
        g.rotation.z = t * (g.userData.speed + (gi === 0 ? burst * 1.6 : burst * 0.4)) + g.userData.phase;
        var breathe = 1 + Math.sin(t * 0.7 + gi * 1.3) * 0.012 + burst * 0.03;
        g.scale.setScalar(breathe);
      });
      shards.forEach(function (s, idx) {
        s.rotation.x = t * 0.45 + idx;
        s.rotation.y = t * 0.6 + idx * 1.3;
        s.position.y = s.userData.baseY + Math.sin(t * 0.8 + s.userData.phase) * 0.18;
      });
      stars.rotation.y = t * 0.016 + smx * 0.12;
      embers.rotation.y = -t * 0.03;
      embers.position.y = Math.sin(t * 0.4) * 0.3;
      fill.position.set(smx * 12, -smy * 8 + 1, 5);
      fill.intensity = (mob ? 2.1 : 1.6) + burst * 2.2 + scrollP * 0.8;
      render(t);
    });
  } catch (err) {
    fail();
  }
})();
