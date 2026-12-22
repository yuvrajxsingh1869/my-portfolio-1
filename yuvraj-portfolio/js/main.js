/* ==========================================================
   Yuvraj Singh Dodiya — Portfolio (vanilla JS, shared by all pages)
   ========================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Contact form setup ----------
     Paste your Formspree (or similar) endpoint here, e.g.
     "https://formspree.io/f/xxxxxxxx". Leave empty to use demo mode. */
  var FORM_ENDPOINT = "";

  /* ---------- Mobile navigation ---------- */
  var burger = document.querySelector(".burger");
  var links = document.querySelector(".nav-links");
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- Placeholder links (href="#") do nothing ---------- */
  document.querySelectorAll('a[href="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });

  /* ---------- Page transitions ---------- */
  document.body.classList.add("page-enter");
  document.querySelectorAll("a[href]").forEach(function (a) {
    var href = a.getAttribute("href");
    var internal = href && /\.html$/.test(href) && !a.target && !/^https?:/.test(href);
    if (!internal) return;
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || reduceMotion) return;
      if (a.getAttribute("aria-current") === "page") { e.preventDefault(); return; }
      e.preventDefault();
      document.body.classList.add("leaving");
      setTimeout(function () { window.location.href = href; }, 350);
    });
  });
  window.addEventListener("pageshow", function () { document.body.classList.remove("leaving"); });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el, i) { el.style.transitionDelay = (i % 6) * 70 + "ms"; io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Typing animation ---------- */
  var typingEl = document.getElementById("typing-text");
  if (typingEl) {
    var roles = ["B.Tech CSE Student", "Aspiring Software Developer", "Web Development Enthusiast", "AI Explorer"];
    var r = 0, c = 0, deleting = false;
    if (reduceMotion) {
      typingEl.textContent = roles[0];
    } else {
      (function tick() {
        var word = roles[r];
        typingEl.textContent = word.slice(0, c);
        var delay = deleting ? 38 : 85;
        if (!deleting && c === word.length) { deleting = true; delay = 1500; }
        else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
        c += deleting ? -1 : 1;
        setTimeout(tick, delay);
      })();
    }
  }

  /* ---------- 3D tilt cards ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      var max = parseFloat(el.getAttribute("data-tilt")) || 8;
      el.addEventListener("mousemove", function (e) {
        var b = el.getBoundingClientRect();
        var px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
        el.style.transform = "perspective(900px) rotateX(" + ((0.5 - py) * max).toFixed(2) + "deg) rotateY(" + ((px - 0.5) * max * 1.4).toFixed(2) + "deg) translateZ(0)";
        el.style.setProperty("--gx", px * 100 + "%");
        el.style.setProperty("--gy", py * 100 + "%");
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- Custom cursor ---------- */
  if (finePointer && !reduceMotion) {
    var dot = document.createElement("div"), ring = document.createElement("div");
    dot.className = "cursor-dot"; ring.className = "cursor-ring";
    document.body.appendChild(dot); document.body.appendChild(ring);
    document.body.classList.add("has-cursor");
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + mx + "px," + my + "px)";
    });
    (function follow() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(follow);
    })();
    document.addEventListener("mouseover", function (e) {
      ring.classList.toggle("hover", !!e.target.closest("a,button,input,textarea,[data-tilt]"));
    });
  }

  /* ---------- Animated 3D particle background ---------- */
  var canvas = document.getElementById("bg-canvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W, H, dpr, pts = [], mouseX = 0, mouseY = 0, tx = 0, ty = 0, running = true;
    var DEPTH = 800;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.width = innerWidth * dpr; H = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px"; canvas.style.height = innerHeight + "px";
      var count = Math.min(110, Math.floor(innerWidth * innerHeight / 14000));
      pts = [];
      for (var i = 0; i < count; i++) {
        pts.push({ x: (Math.random() - 0.5) * W * 1.6, y: (Math.random() - 0.5) * H * 1.6, z: Math.random() * DEPTH,
                   vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25 });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      tx += (mouseX - tx) * 0.05; ty += (mouseY - ty) * 0.05;
      var proj = [];
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduceMotion) { p.x += p.vx; p.y += p.vy; p.z -= 0.6; if (p.z < 1) p.z = DEPTH; }
        var s = 420 / (420 + p.z);
        var x = W / 2 + (p.x - tx * 60 * dpr) * s, y = H / 2 + (p.y - ty * 60 * dpr) * s;
        proj.push({ x: x, y: y, s: s });
      }
      for (var a = 0; a < proj.length; a++) {
        var pa = proj[a];
        ctx.beginPath(); ctx.arc(pa.x, pa.y, 2.2 * pa.s * dpr, 0, 6.283);
        ctx.fillStyle = "rgba(196,181,253," + (0.25 + pa.s * 0.6) + ")"; ctx.fill();
        for (var b = a + 1; b < proj.length; b++) {
          var dx = pa.x - proj[b].x, dy = pa.y - proj[b].y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140 * dpr) {
            ctx.strokeStyle = "rgba(139,92,246," + (0.22 * (1 - d / (140 * dpr))) + ")";
            ctx.lineWidth = dpr * 0.8; ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(proj[b].x, proj[b].y); ctx.stroke();
          }
        }
      }
      if (running && !reduceMotion) requestAnimationFrame(draw);
    }
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", function (e) { mouseX = e.clientX / innerWidth - 0.5; mouseY = e.clientY / innerHeight - 0.5; });
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden; if (running && !reduceMotion) requestAnimationFrame(draw);
    });
    resize(); draw();
  }

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Enter your name (at least 2 characters)."; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address."; },
      subject: function (v) { return v.trim().length >= 3 ? "" : "Enter a subject (at least 3 characters)."; },
      message: function (v) { return v.trim().length >= 10 ? "" : "Write a message of at least 10 characters."; }
    };
    function check(input) {
      var msg = rules[input.name](input.value);
      input.parentElement.classList.toggle("invalid", !!msg);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      input.parentElement.querySelector(".error").textContent = msg;
      return !msg;
    }
    form.querySelectorAll("input,textarea").forEach(function (el) {
      el.addEventListener("blur", function () { check(el); });
      el.addEventListener("input", function () { if (el.parentElement.classList.contains("invalid")) check(el); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("input,textarea").forEach(function (el) { if (!check(el)) ok = false; });
      if (!ok) { status.className = "form-status bad show"; status.textContent = "Fix the highlighted fields and send again."; return; }
      if (!FORM_ENDPOINT) {
        status.className = "form-status ok show";
        status.textContent = "Demo mode: your message was validated but not sent. Add a form endpoint in js/main.js to receive messages.";
        form.reset(); return;
      }
      status.className = "form-status ok show"; status.textContent = "Sending…";
      fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (res) {
          if (!res.ok) throw new Error("bad response");
          status.textContent = "Message sent. Thank you!"; form.reset();
        })
        .catch(function () {
          status.className = "form-status bad show";
          status.textContent = "Could not send the message. Check your connection and try again.";
        });
    });
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
