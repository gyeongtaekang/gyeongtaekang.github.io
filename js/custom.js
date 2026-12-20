/* =========================================================
   강경태 개인 사이트 — 움직임 효과
   - 첫 화면: 신경망처럼 이어지는 점·선 그물(마우스에 반응), 오로라 빛
   - 스크롤: 진행 막대, 요소가 차례로 떠오르는 효과, 맨 위로 버튼
   - 카드: 마우스를 따라가는 빛, 프로필 사진 3D 기울기, 아이콘 자석 효과
   움직임 줄이기 설정을 켠 사람에게는 정지된 화면을 보여 줍니다.
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var root = document.documentElement;

  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }
  function $all(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }
  function isDark() {
    return document.body.classList.contains("dark");
  }

  /* ---------- 스크롤 진행 막대 + 메뉴 그림자 + 맨 위로 버튼 ---------- */
  var bar = document.createElement("div");
  bar.id = "scroll-progress";
  document.body.appendChild(bar);

  var toTop = document.createElement("button");
  toTop.id = "to-top";
  toTop.type = "button";
  toTop.setAttribute("aria-label", root.lang && root.lang.indexOf("en") === 0 ? "Back to top" : "맨 위로");
  toTop.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
  document.body.appendChild(toTop);

  var navbar = $("#navbar-main");
  var lastY = window.scrollY || 0;
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    if (navbar) {
      navbar.classList.toggle("is-scrolled", y > 8);
      // 아래로 내릴 때는 숨기고, 위로 올리면 다시 보이기 (메뉴가 열려 있으면 유지)
      var open = navbar.querySelector(".navbar-collapse.show, .dropdown-menu.show");
      var down = y > lastY + 4, up = y < lastY - 4;
      if (!open && down && y > 320) navbar.classList.add("is-hidden");
      else if (up || y < 320 || open) navbar.classList.remove("is-hidden");
      if (down || up) lastY = y;
    }
    toTop.classList.toggle("show", y > 600);
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  /* ---------- 스크롤하면 떠오르는 효과 ---------- */
  var revealTargets = [
    ".section-heading",
    ".home-section .article-style",
    ".row.featurette > .col-sm-4",
    ".card",
    ".media.stream-item",
    "table.kv",
    "table.spec",
    "table.timeline tr",
    "ul.nav-list li",
    ".tagline",
    ".postech-panel",
    ".postech-facts .fact",
    ".postech-visual",
    ".stats-title",
    ".stat",
    ".universal-wrapper > *",
  ];

  if (!reduceMotion && "IntersectionObserver" in window) {
    root.classList.add("has-reveal");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    var seen = new Set();
    revealTargets.forEach(function (sel) {
      $all(sel).forEach(function (el) {
        if (seen.has(el) || el.closest("#about") || el.closest(".ticker") || el.closest(".search-modal") || el.closest(".wg-slider")) return;
        seen.add(el);
        var r = el.getBoundingClientRect();
        // 처음 화면에 보이는 요소는 숨기지 않는다 (깜빡임 방지)
        if (r.top < window.innerHeight * 0.92) return;
        // 같은 줄의 형제끼리 조금씩 늦게
        var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--d", Math.min(sibs % 6, 5) * 70 + "ms");
        el.classList.add("reveal");
        io.observe(el);
      });
    });
  }

  /* ---------- 카드 위 마우스를 따라가는 빛 ---------- */
  if (finePointer) {
    $all(".row.featurette > .col-sm-4, .card, ul.nav-list li").forEach(function (el) {
      el.classList.add("spotlight");
      el.addEventListener("pointermove", function (ev) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", ev.clientX - r.left + "px");
        el.style.setProperty("--my", ev.clientY - r.top + "px");
      });
    });
  }

  /* ---------- 카드 3D 틸트: 마우스 위치에 따라 살짝 기울기 ---------- */
  if (finePointer && !reduceMotion) {
    $all(".card, .media.stream-item").forEach(function (el) {
      var isProject = el.classList.contains("card") && el.querySelector(":scope > .card-image");
      if (!isProject && !el.classList.contains("stream-item")) return;
      var amp = isProject ? 6 : 2.5;
      var raf = 0;
      if (!el.classList.contains("spotlight")) el.classList.add("spotlight");
      el.addEventListener("pointermove", function (ev) {
        var r = el.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5;
        var y = (ev.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          el.style.setProperty("--ry", (x * amp).toFixed(2) + "deg");
          el.style.setProperty("--rx", (-y * amp).toFixed(2) + "deg");
          el.style.setProperty("--mx", ev.clientX - r.left + "px");
          el.style.setProperty("--my", ev.clientY - r.top + "px");
        });
      });
      el.addEventListener("pointerleave", function () {
        cancelAnimationFrame(raf);
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- 이름 글자가 하나씩 떠오르기 ---------- */
  var nameEl = $("#profile .portrait-title h2");
  if (nameEl && !reduceMotion) {
    var text = nameEl.textContent.trim();
    nameEl.setAttribute("aria-label", text);
    nameEl.textContent = "";
    Array.prototype.forEach.call(text, function (ch, i) {
      var s = document.createElement("span");
      s.className = "char";
      s.setAttribute("aria-hidden", "true");
      s.textContent = ch === " " ? "\u00a0" : ch;
      s.style.animationDelay = 300 + i * 90 + "ms";
      nameEl.appendChild(s);
    });
  }

  /* ---------- 프로필 사진 주위 궤도 ---------- */
  var av = $("#profile .avatar");
  if (av) {
    var orbit = document.createElement("div");
    orbit.className = "orbit";
    av.parentNode.insertBefore(orbit, av);
    orbit.appendChild(av);
    orbit.insertAdjacentHTML("beforeend", '<span class="ring ring-1" aria-hidden="true"></span><span class="ring ring-2" aria-hidden="true"></span>');
  }

  /* ---------- 화면 전체를 따라다니는 빛 ---------- */
  if (finePointer && !reduceMotion) {
    var glow = document.createElement("div");
    glow.id = "cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);
    var gx = 0, gy = 0, tx = 0, ty = 0, gOn = false;
    window.addEventListener("pointermove", function (ev) {
      tx = ev.clientX;
      ty = ev.clientY;
      if (!gOn) {
        gOn = true;
        gx = tx;
        gy = ty;
        glow.classList.add("on");
        requestAnimationFrame(followGlow);
      }
    }, { passive: true });
    document.addEventListener("pointerleave", function () {
      glow.classList.remove("on");
    });
    function followGlow() {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      glow.style.transform = "translate(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px)";
      requestAnimationFrame(followGlow);
    }
  }

  /* ---------- 숫자가 올라가는 기록 ---------- */
  var counters = $all(".count[data-to]");
  if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var el = e.target, to = parseFloat(el.getAttribute("data-to")), t0 = performance.now(), dur = 1700;
        (function step(now) {
          var k = Math.min(1, (now - t0) / dur);
          var v = to * (1 - Math.pow(2, -10 * k));
          el.textContent = k >= 1 ? to : Math.floor(v);
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) {
      el.textContent = "0";
      cio.observe(el);
    });
  }

  /* ---------- 프로필 사진 3D 기울기 ---------- */
  var avatar = $("#profile .avatar");
  if (avatar && finePointer && !reduceMotion) {
    var wrap = $("#profile");
    wrap.addEventListener("pointermove", function (ev) {
      var r = avatar.getBoundingClientRect();
      var x = (ev.clientX - (r.left + r.width / 2)) / r.width;
      var y = (ev.clientY - (r.top + r.height / 2)) / r.height;
      avatar.style.transform =
        "perspective(700px) rotateY(" + (x * 14).toFixed(2) + "deg) rotateX(" + (-y * 14).toFixed(2) + "deg) scale(1.03)";
    });
    wrap.addEventListener("pointerleave", function () {
      avatar.style.transform = "";
    });
  }

  /* ---------- 아이콘 자석 효과 ---------- */
  if (finePointer && !reduceMotion) {
    $all("#profile .network-icon a, #to-top").forEach(function (el) {
      el.addEventListener("pointermove", function (ev) {
        var r = el.getBoundingClientRect();
        var x = ev.clientX - (r.left + r.width / 2);
        var y = ev.clientY - (r.top + r.height / 2);
        el.style.translate = (x * 0.3).toFixed(1) + "px " + (y * 0.3).toFixed(1) + "px";
      });
      el.addEventListener("pointerleave", function () {
        el.style.translate = "";
      });
    });
  }

  /* ---------- 오로라 빛 + 신경망 그물 배경 ---------- */
  function addAurora(section) {
    var a = document.createElement("div");
    a.className = "aurora";
    a.setAttribute("aria-hidden", "true");
    a.innerHTML = "<span></span><span></span><span></span>";
    section.insertBefore(a, section.firstChild);
    return a;
  }

  function neuralField(section, opts) {
    var canvas = document.createElement("canvas");
    canvas.className = "neural-field";
    canvas.setAttribute("aria-hidden", "true");
    section.insertBefore(canvas, section.firstChild.nextSibling);
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0,
      H = 0,
      nodes = [],
      pulses = [],
      sparks = [];
    var mouse = { x: -9999, y: -9999, active: false };
    var running = false,
      visible = true,
      raf = 0,
      last = 0;
    var LINK = opts.link || 150;

    function palette() {
      return isDark()
        ? { node: "160, 205, 240", line: "120, 175, 230", pulse: "255, 170, 110", spark: "255, 160, 90" }
        : { node: "31, 78, 121", line: "61, 127, 196", pulse: "255, 107, 61", spark: "255, 120, 60" };
    }

    function resize() {
      var r = section.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(opts.max || 90, (W * H) / (opts.density || 14000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.8 + 1.1,
          ph: Math.random() * Math.PI * 2,
        });
      }
      pulses = [];
      if (!running) draw(0);
    }

    function spawnPulse() {
      if (nodes.length < 2) return;
      var a = nodes[(Math.random() * nodes.length) | 0];
      var best = null,
        bd = Infinity;
      for (var i = 0; i < nodes.length; i++) {
        var b = nodes[i];
        if (b === a) continue;
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK && d < bd && Math.random() > 0.35) {
          bd = d;
          best = b;
        }
      }
      if (best) pulses.push({ a: a, b: best, t: 0, speed: 0.012 + Math.random() * 0.014 });
    }

    function draw(t) {
      var c = palette();
      ctx.clearRect(0, 0, W, H);
      var i, j, a, b, d, alpha;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        if (running) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -20) a.x = W + 20;
          if (a.x > W + 20) a.x = -20;
          if (a.y < -20) a.y = H + 20;
          if (a.y > H + 20) a.y = -20;
          if (mouse.active) {
            var mx = mouse.x - a.x,
              my = mouse.y - a.y,
              md = Math.hypot(mx, my);
            if (md < 180 && md > 1) {
              a.x += (mx / md) * 0.35;
              a.y += (my / md) * 0.35;
            }
          }
        }
      }
      ctx.lineWidth = 1;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            alpha = (1 - d / LINK) * (opts.lineAlpha || 0.32);
            ctx.strokeStyle = "rgba(" + c.line + "," + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (mouse.active) {
          d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (d < 200) {
            ctx.strokeStyle = "rgba(" + c.pulse + "," + ((1 - d / 200) * 0.55).toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        var tw = 0.55 + 0.45 * Math.sin(t / 900 + a.ph);
        ctx.fillStyle = "rgba(" + c.node + "," + (0.35 + 0.4 * tw).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // 아래에서 위로 솟는 불꽃 (열정)
      if (opts.sparks) {
        if (running && sparks.length < opts.sparks && Math.random() < 0.35) {
          sparks.push({ x: Math.random() * W, y: H + 10, vy: 0.5 + Math.random() * 1.1, vx: (Math.random() - 0.5) * 0.4, life: 0, max: 220 + Math.random() * 200, r: Math.random() * 2.2 + 0.8 });
        }
        for (i = sparks.length - 1; i >= 0; i--) {
          var sp = sparks[i];
          if (running) {
            sp.y -= sp.vy;
            sp.x += sp.vx + Math.sin((t + i * 300) / 700) * 0.25;
            sp.life++;
          }
          var k = sp.life / sp.max;
          if (k >= 1 || sp.y < -10) {
            sparks.splice(i, 1);
            continue;
          }
          var al = Math.sin(Math.PI * k) * 0.85;
          var sg = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.r * 4);
          sg.addColorStop(0, "rgba(" + c.spark + "," + al.toFixed(3) + ")");
          sg.addColorStop(1, "rgba(" + c.spark + ",0)");
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // 연결선을 따라 흐르는 신호
      for (i = pulses.length - 1; i >= 0; i--) {
        var p = pulses[i];
        if (running) p.t += p.speed;
        if (p.t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        var px = p.a.x + (p.b.x - p.a.x) * p.t,
          py = p.a.y + (p.b.y - p.a.y) * p.t;
        var g = ctx.createRadialGradient(px, py, 0, px, py, 9);
        g.addColorStop(0, "rgba(" + c.pulse + ",0.9)");
        g.addColorStop(1, "rgba(" + c.pulse + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(t) {
      if (!running) return;
      if (t - last > 260 && pulses.length < (opts.pulses || 10)) {
        spawnPulse();
        last = t;
      }
      draw(t);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    section.addEventListener("pointermove", function (ev) {
      var r = section.getBoundingClientRect();
      mouse.x = ev.clientX - r.left;
      mouse.y = ev.clientY - r.top;
      mouse.active = true;
    });
    section.addEventListener("pointerleave", function () {
      mouse.active = false;
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        visible ? start() : stop();
      }).observe(section);
    }
    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : start();
    });
    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(resize, 150);
    });
    // 다크 모드를 바꾸면 색을 다시 그림
    new MutationObserver(function () {
      if (!running) draw(0);
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

    resize();
    start();
  }

  /* 첫 화면 배경 영상: 넓은 화면에서만, 데이터 절약·움직임 줄이기 설정이면 받지 않음 */
  function heroVideo(section) {
    var conn = navigator.connection || {};
    if (reduceMotion || conn.saveData || window.innerWidth < 768) return;
    var logo = $('link[rel="stylesheet"][href*="css/custom.css"]');
    var base = logo ? logo.getAttribute("href").replace(/css\/custom\.css.*$/, "") : "";
    var v = document.createElement("video");
    v.className = "hero-video";
    v.muted = true;
    v.loop = true;
    v.autoplay = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("aria-hidden", "true");
    v.preload = "auto";
    v.src = base + "media/hero-sunrise.mp4";
    v.addEventListener("canplay", function () {
      v.classList.add("ready");
      section.classList.add("has-video");
    }, { once: true });
    section.insertBefore(v, section.firstChild);
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) {
          var q = v.play();
          if (q && q.catch) q.catch(function () {});
        } else v.pause();
      }).observe(section);
    }
  }

  /* POSTECH 사진: 마우스 방향으로 살짝 움직이는 깊이감 */
  var pv = $(".postech-visual");
  if (pv && finePointer && !reduceMotion) {
    var pvMain = $(".pv-main", pv), pvSub = $(".pv-sub", pv);
    pv.addEventListener("pointermove", function (ev) {
      var r = pv.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      pvMain.style.translate = (x * -14).toFixed(1) + "px " + (y * -10).toFixed(1) + "px";
      pvSub.style.translate = (x * 18).toFixed(1) + "px " + (y * 14).toFixed(1) + "px";
    });
    pv.addEventListener("pointerleave", function () {
      pvMain.style.translate = "";
      pvSub.style.translate = "";
    });
  }

  var hero = $("section.wg-about-biography");
  if (hero) {
    hero.classList.add("hero-dynamic");
    var veil = document.createElement("div");
    veil.className = "hero-veil";
    veil.setAttribute("aria-hidden", "true");
    hero.insertBefore(veil, hero.firstChild);
    heroVideo(hero);
    addAurora(hero);
    neuralField(hero, { density: 13000, max: 95, link: 150, lineAlpha: 0.3, pulses: 14, sparks: 60 });
  }

  // 홈이 아닌 페이지의 첫 구역에도 같은 분위기를 옅게
  var firstSection = $(".page-body > section.home-section:first-of-type, .page-body > .home-section:first-child");
  if (!hero && firstSection && !firstSection.classList.contains("wg-slider")) {
    firstSection.classList.add("page-intro");
    addAurora(firstSection);
    var h = firstSection.getBoundingClientRect().height;
    if (h < 1400) neuralField(firstSection, { density: 26000, max: 45, link: 130, lineAlpha: 0.18, pulses: 5 });
  }
  // 글·목록 페이지: 위쪽에 옅은 빛 띠
  var pageBody = $(".page-body");
  if (!hero && !firstSection && pageBody) {
    var band = document.createElement("div");
    band.className = "article-band";
    band.setAttribute("aria-hidden", "true");
    pageBody.insertBefore(band, pageBody.firstChild);
    addAurora(band);
  }
})();

/* =========================================================
   사진 슬라이드: 양옆 사진이 살짝 보이는 자동 넘김
   ========================================================= */
(function () {
  // data-peek 표시가 있는 슬라이드에만 적용 (홈 슬라이드는 예전 방식 유지)
  var sec = document.querySelector(".wg-slider[data-peek]");
  if (!sec) return;
  var inner = sec.querySelector(".carousel-inner");
  var real = Array.prototype.slice.call(inner.querySelectorAll(":scope > .carousel-item"));
  var n = real.length;
  if (n < 2) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var interval = parseInt(sec.getAttribute("data-interval"), 10) || 4000;
  var dots = Array.prototype.slice.call(sec.querySelectorAll(".carousel-indicators li"));

  sec.classList.add("is-peek");
  sec.style.setProperty("--peek-int", interval + "ms");
  sec.removeAttribute("data-ride");

  // 앞뒤로 2장씩 복제해 끝없이 이어지게
  var CL = 2;
  function cloneOf(el) {
    var c = el.cloneNode(true);
    c.classList.add("is-clone");
    c.classList.remove("active");
    c.setAttribute("aria-hidden", "true");
    c.querySelectorAll("a").forEach(function (a) { a.setAttribute("tabindex", "-1"); });
    return c;
  }
  for (var i = 0; i < CL; i++) {
    inner.insertBefore(cloneOf(real[n - 1 - i]), inner.firstChild);
    inner.appendChild(cloneOf(real[i]));
  }
  var all = Array.prototype.slice.call(inner.querySelectorAll(":scope > .carousel-item"));
  var pos = CL; // all 배열 기준 현재 위치
  var timer = 0;

  function layout(animate) {
    var w = all[0].offsetWidth; // 확대·축소 전 실제 폭
    var gap = parseFloat(getComputedStyle(inner).columnGap) || 0;
    var off = (sec.clientWidth - w) / 2 - pos * (w + gap);
    inner.style.transition = animate ? "" : "none";
    inner.style.transform = "translate3d(" + off + "px,0,0)";
    if (!animate) { void inner.offsetWidth; inner.style.transition = ""; }
    var realIdx = ((pos - CL) % n + n) % n;
    all.forEach(function (el, k) {
      el.classList.toggle("is-current", k === pos);
      el.classList.toggle("active", k === pos);
    });
    dots.forEach(function (d, k) { d.classList.toggle("active", k === realIdx); });
  }

  function go(to) {
    pos = to;
    layout(!reduce);
    if (reduce) fix();
  }
  function fix() {
    if (pos >= CL + n) { pos -= n; layout(false); }
    else if (pos < CL) { pos += n; layout(false); }
  }
  inner.addEventListener("transitionend", function (e) { if (e.target === inner) fix(); });

  // 진행 막대는 타이머와 같이 다시 시작
  function bar(on) {
    all.forEach(function (el) { el.classList.remove("is-timing"); });
    if (on) { void inner.offsetWidth; all[pos].classList.add("is-timing"); }
  }
  function start() {
    stop();
    if (reduce) return;
    bar(true);
    timer = setInterval(function () { go(pos + 1); bar(true); }, interval);
  }
  function stop() { clearInterval(timer); bar(false); }

  // 부트스트랩 동작 대신 직접 처리
  function bind(el, fn) {
    el.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); fn(); start(); }, true);
  }
  var prev = sec.querySelector(".carousel-control-prev");
  var next = sec.querySelector(".carousel-control-next");
  if (prev) bind(prev, function () { go(pos - 1); });
  if (next) bind(next, function () { go(pos + 1); });
  dots.forEach(function (d, k) { bind(d, function () { go(CL + k); }); });
  // 옆에 보이는 사진을 누르면 그쪽으로 이동
  all.forEach(function (el, k) {
    el.addEventListener("click", function (e) {
      if (k !== pos) { e.preventDefault(); e.stopPropagation(); go(k); start(); }
    }, true);
  });

  // 손가락으로 밀어 넘기기
  var sx = 0, sy = 0, moving = false;
  inner.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; moving = true; stop(); }, { passive: true });
  inner.addEventListener("touchend", function (e) {
    if (!moving) return; moving = false;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(pos + (dx < 0 ? 1 : -1));
    start();
  });

  sec.addEventListener("mouseenter", stop);
  sec.addEventListener("mouseleave", start);
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  window.addEventListener("resize", function () { layout(false); });

  layout(false);
  start();
})();


/* =========================================================
   상단 메뉴: 마우스를 따라 미끄러지는 강조 알약 + 현재 페이지 표시
   ========================================================= */
(function () {
  var nav = document.querySelector("#navbar-main .main-menu-item > ul.navbar-nav");
  if (!nav) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll(":scope > li > .nav-link"));

  // 현재 페이지 메뉴 찾기 (하위 메뉴 주소 포함)
  var here = location.pathname.replace(/index\.html$/, "");
  var current = null;
  nav.querySelectorAll("a[href]").forEach(function (a) {
    var h = a.getAttribute("href");
    if (!h || h === "#") return;
    var path = new URL(h, location.href).pathname.replace(/index\.html$/, "");
    if (path === here) {
      var top = a.closest(".nav-item");
      if (top && top.parentElement === nav) current = top.querySelector(":scope > .nav-link");
      a.classList.add("is-current");
    }
  });
  if (current) current.classList.add("is-current");

  var pill = document.createElement("span");
  pill.className = "nav-pill";
  pill.setAttribute("aria-hidden", "true");
  nav.appendChild(pill);

  function moveTo(el, instant) {
    if (!el || window.innerWidth < 992) { pill.style.opacity = "0"; return; }
    var r = el.getBoundingClientRect(), pr = nav.getBoundingClientRect();
    if (instant) pill.style.transition = "none";
    pill.style.width = r.width + "px";
    pill.style.transform = "translateX(" + (r.left - pr.left) + "px)";
    pill.style.opacity = "1";
    if (instant) { void pill.offsetWidth; pill.style.transition = ""; }
  }
  function rest() { if (current) moveTo(current); else pill.style.opacity = "0"; }

  links.forEach(function (l) {
    l.addEventListener("mouseenter", function () { moveTo(l); });
    l.addEventListener("focus", function () { moveTo(l); });
  });
  nav.addEventListener("mouseleave", rest);
  window.addEventListener("resize", function () { if (current) moveTo(current, true); else rest(); });
  // 글꼴이 늦게 로드되면 폭이 달라지므로 다시 맞춤
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (current) moveTo(current, true); });
  if (current) moveTo(current, true);
})();
