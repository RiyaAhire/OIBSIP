/* Riya Dada Ahire — Portfolio interactions */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var root = document.documentElement;

  /* Theme */
  var saved = localStorage.getItem("rda-theme");
  if (saved) root.setAttribute("data-theme", saved);
  $("#themeBtn").addEventListener("click", function () {
    var n = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", n);
    localStorage.setItem("rda-theme", n);
    readColor();
  });

  /* Loader */
  var ld = $("#loader"), ldNum = $("#ldNum"), ldFg = $("#ldFg"), pct = 0;
  var t = setInterval(function () {
    pct = Math.min(100, pct + Math.floor(Math.random() * 12) + 5);
    ldNum.textContent = pct;
    ldFg.style.strokeDashoffset = 339.3 * (1 - pct / 100);
    if (pct >= 100) { clearInterval(t); setTimeout(function () { ld.classList.add("off"); }, 350); }
  }, 80);
  setTimeout(function () { ld.classList.add("off"); }, 2800);

  /* Split hero title into letters */
  $$("[data-split]").forEach(function (row, r) {
    var txt = row.textContent, out = "";
    for (var i = 0; i < txt.length; i++) {
      var c = txt[i];
      out += c === " " ? " " : '<span class="ch" style="--k:' + (i + r * 9) + '" aria-hidden="true">' + c + "</span>";
    }
    row.innerHTML = out;
  });

  /* Scrub text word highlight */
  var scrub = $("#scrubText"), words = [];
  if (scrub) {
    scrub.innerHTML = scrub.textContent.split(" ").map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
    words = $$(".w", scrub);
  }

  /* Typing */
  var typed = $("#typed"), phrases = ["software that helps students.", "clean, usable interfaces.", "AI-powered ideas.", "things that solve real problems."];
  var pi = 0, ci = 0, del = false;
  function type() {
    if (reduce) { typed.textContent = phrases[0]; return; }
    var w = phrases[pi];
    if (!del) {
      typed.textContent = w.slice(0, ++ci);
      if (ci === w.length) { del = true; return setTimeout(type, 1600); }
      return setTimeout(type, 65);
    }
    typed.textContent = w.slice(0, --ci);
    if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; return setTimeout(type, 300); }
    setTimeout(type, 30);
  }
  setTimeout(type, 1800);

  /* Reveal */
  var anims = $$("[data-anim]");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    anims.forEach(function (a) { io.observe(a); });
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io2.unobserve(e.target); } });
    }, { threshold: 0.35 });
    $$(".skill,.project").forEach(function (a) { io2.observe(a); });
  } else { anims.forEach(function (a) { a.classList.add("in"); }); $$(".skill").forEach(function (a) { a.classList.add("in"); }); }

  /* Interactive education milestones */
  var milestones = $$("#timeline li[role='button']");
  milestones.forEach(function (item) {
    function toggleMilestone() {
      var active = item.classList.toggle("is-active");
      item.setAttribute("aria-pressed", active ? "true" : "false");
    }
    item.addEventListener("click", toggleMilestone);
    item.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMilestone();
      }
    });
  });

  /* Counters */
  function count(el) {
    var tg = +el.dataset.target || 0, sf = el.dataset.suffix || "";
    if (reduce) { el.textContent = tg + sf; return; }
    var s = performance.now();
    (function f(n) {
      var p = clamp((n - s) / 1500, 0, 1);
      el.textContent = Math.round(tg * (1 - Math.pow(1 - p, 3))) + sf;
      if (p < 1) requestAnimationFrame(f);
    })(s);
  }
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } }); }, { threshold: 0.6 });
    $$(".count").forEach(function (c) { co.observe(c); });
  }

  /* Nav */
  var nav = $("#nav"), bar = $("#scrollBar"), menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
  menuBtn.addEventListener("click", function () {
    var o = navLinks.classList.toggle("open");
    menuBtn.classList.toggle("open", o);
    menuBtn.setAttribute("aria-expanded", o);
  });
  $$("#navLinks a").forEach(function (a) { a.addEventListener("click", function () { navLinks.classList.remove("open"); menuBtn.classList.remove("open"); }); });

  /* Section spy + arrow */
  var secs = $$("main > section[id]");
  var dotLinks = $$("#dots a"), topLinks = $$("#navLinks a[href^='#']");
  var arrow = $("#navArrow"), naFg = $("#naFg"), naLabel = $("#naLabel");
  var current = 0;
  function setCurrent(i) {
    current = i;
    var id = secs[i].id;
    dotLinks.forEach(function (d) { d.classList.toggle("active", d.getAttribute("href") === "#" + (id === "hero" ? "top" : id)); });
    topLinks.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + id); });
    var last = i === secs.length - 1;
    arrow.classList.toggle("up", last);
    naLabel.textContent = last ? "Back to top" : "Next · " + secs[i + 1].dataset.title;
  }
  arrow.addEventListener("click", function () {
    var target = current >= secs.length - 1 ? 0 : current + 1;
    var el = secs[target];
    var y = target === 0 ? 0 : el.getBoundingClientRect().top + scrollY - (el.id === "skills" ? 0 : 60);
    scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href"); if (id.length < 2) return;
      var el = $(id); if (!el) return; e.preventDefault();
      var y = id === "#top" ? 0 : el.getBoundingClientRect().top + scrollY - (id === "#skills" ? 0 : 50);
      scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* Horizontal scroll */
  var hs = $("#skills"), track = $("#hsTrack"), hsBar = $("#hsBar"), hsOn = false, hsDist = 0;
  function hsSize() {
    hsOn = innerWidth > 720;
    if (!hsOn) { hs.style.height = ""; track.style.transform = ""; return; }
    hsDist = Math.max(0, track.scrollWidth - innerWidth + 40);
    hs.style.height = (innerHeight + hsDist + 120) + "px";
  }

  /* Stack, parallax */
  var cards = $$(".stack-card"), plx = $$("[data-speed]"), pb = $$("[data-parallax]");
  var tl = $("#timeline"), mq = $("#mq"), heroCopy = $("#heroCopy"), heroVis = $("#heroVisual");
  var mqX = 0, lastY = scrollY, vel = 0;

  function frame() {
    var y = scrollY, vh = innerHeight;
    var max = root.scrollHeight - vh;
    var prog = max > 0 ? y / max : 0;
    bar.style.width = prog * 100 + "%";
    naFg.style.strokeDashoffset = 226.2 * (1 - prog);
    nav.classList.toggle("scrolled", y > 24);

    /* current section */
    var idx = 0;
    for (var i = 0; i < secs.length; i++) { if (secs[i].getBoundingClientRect().top <= vh * 0.45) idx = i; }
    if (idx !== current || !naLabel.textContent) setCurrent(idx);

    if (reduce) return;

    /* hero parallax */
    if (y < vh * 1.2) {
      heroCopy.style.transform = "translateY(" + y * 0.22 + "px)";
      heroCopy.style.opacity = clamp(1 - y / (vh * 0.85), 0, 1);
      heroVis.style.transform = "translateY(" + y * 0.12 + "px) scale(" + (1 - y / vh * 0.12) + ")";
    }

    /* marquee driven by scroll velocity */
    vel += (clamp(y - lastY, -60, 60) - vel) * 0.1; lastY = y;
    mqX -= 1.0 + Math.abs(vel) * 0.9;
    var half = mq.scrollWidth / 2;
    if (-mqX > half) mqX += half;
    mq.style.transform = "translateX(" + mqX + "px) skewX(" + clamp(-vel * 0.35, -9, 9) + "deg)";

    /* big numbers parallax */
    plx.forEach(function (el) {
      var r = el.parentNode.getBoundingClientRect();
      el.style.transform = "translateY(" + (r.top - vh / 2) * parseFloat(el.dataset.speed) * 2 + "px)";
    });
    pb.forEach(function (el) {
      var r = el.getBoundingClientRect();
      el.style.translate = "0 " + (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax) * -1 + "px";
    });

    /* scrub text */
    if (scrub) {
      var r = scrub.getBoundingClientRect();
      var p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
      var n = Math.round(p * words.length * 1.05);
      for (var k = 0; k < words.length; k++) words[k].classList.toggle("on", k < n);
    }

    /* horizontal */
    if (hsOn) {
      var hr = hs.getBoundingClientRect();
      var hp = clamp(-hr.top / (hs.offsetHeight - vh), 0, 1);
      track.style.transform = "translateX(" + -hp * hsDist + "px)";
      hsBar.style.width = hp * 100 + "%";
    }

    /* timeline progress */
    var tr = tl.getBoundingClientRect();
    tl.style.setProperty("--p", clamp((vh * 0.7 - tr.top) / tr.height, 0, 1));

    /* stacking cards */
    if (innerWidth > 980) {
      cards.forEach(function (c, i) {
        var nx = cards[i + 1];
        if (!nx) { c.style.transform = ""; return; }
        var nt = nx.getBoundingClientRect().top, ct = c.getBoundingClientRect().top;
        var d = clamp(1 - (nt - ct) / 260, 0, 1);
        c.style.transform = "scale(" + (1 - d * 0.07) + ")";
        c.style.filter = "brightness(" + (1 - d * 0.35) + ")";
      });
    }
  }
  var ticking = false;
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; frame(); }); } }
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", function () { hsSize(); resizeCanvas(); req(); });
  (function loop() { frame(); requestAnimationFrame(loop); })();

  /* Glass glow, tilt, magnetic */
  $$(".glass").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var b = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - b.left + "px");
      c.style.setProperty("--my", e.clientY - b.top + "px");
    });
  });
  if (fine && !reduce) {
    $$(".magnetic").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.25 + "px," + (e.clientY - r.top - r.height / 2) * 0.3 + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
    $$(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "perspective(900px) rotateX(" + ((e.clientY - r.top) / r.height - 0.5) * -10 + "deg) rotateY(" + ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

  /* Cursor */
  if (fine) {
    document.body.classList.add("fine");
    var dot = $(".cursor-dot"), ring = $(".cursor-ring"), mx = -99, my = -99, rx = -99, ry = -99;
    addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; dot.style.transform = "translate(" + mx + "px," + my + "px)"; });
    (function f() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = "translate(" + rx + "px," + ry + "px)"; requestAnimationFrame(f); })();
    document.addEventListener("pointerover", function (e) { ring.classList.toggle("big", !!e.target.closest("a,button,.glass")); });
  }

  /* Particle network background (original idea, upgraded) */
  var cv = $("#bg"), cx = cv.getContext("2d"), W, H, P = [], M = { x: -999, y: -999 }, RGB = "77,163,255";
  function readColor() { RGB = getComputedStyle(root).getPropertyValue("--rgb").trim() || RGB; }
  function resizeCanvas() {
    var dp = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dp; cv.height = H * dp; cx.setTransform(dp, 0, 0, dp, 0, 0);
    var N = Math.min(110, Math.floor(W * H / 13000)); P = [];
    for (var i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5, r: Math.random() * 1.6 + 1 });
  }
  addEventListener("pointermove", function (e) { M.x = e.clientX; M.y = e.clientY; });
  function draw() {
    cx.clearRect(0, 0, W, H);
    var sy = scrollY * 0.0004;
    for (var a = 0; a < P.length; a++) {
      var q = P[a];
      q.x += q.vx; q.y += q.vy - sy * 4 * 0;
      if (q.x < 0 || q.x > W) q.vx *= -1;
      if (q.y < 0 || q.y > H) q.vy *= -1;
      var dx = M.x - q.x, dy = M.y - q.y, dm = Math.hypot(dx, dy);
      if (dm < 180) {
        q.x += dx * 0.012; q.y += dy * 0.012;
        cx.strokeStyle = "rgba(" + RGB + "," + (1 - dm / 180) * 0.75 + ")";
        cx.beginPath(); cx.moveTo(q.x, q.y); cx.lineTo(M.x, M.y); cx.stroke();
      }
      cx.fillStyle = "rgba(" + RGB + ",.85)";
      cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.3); cx.fill();
      for (var b = a + 1; b < P.length; b++) {
        var o = P[b], d = Math.hypot(q.x - o.x, q.y - o.y);
        if (d < 130) {
          cx.strokeStyle = "rgba(" + RGB + "," + (1 - d / 130) * 0.38 + ")";
          cx.beginPath(); cx.moveTo(q.x, q.y); cx.lineTo(o.x, o.y); cx.stroke();
        }
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  readColor(); resizeCanvas(); hsSize(); draw();
  addEventListener("load", function () { hsSize(); });
})();
