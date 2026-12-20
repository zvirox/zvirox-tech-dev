/* ==========================================================================
   ZVIROX v2 — Dual-Mode Canvas2D Halftone Wave Hero
   Dark Mode ("Crimson"):       #160709 bg · #E8263C / blush / #F2D7B6 wave + 4-pt sparkles
   Light Mode ("Halftone Cyan"): #FFFFFF bg · #EEF6FF / #00A3D9 / #0B3D91 / #FF5CAE wave
   Respects IntersectionObserver, document.hidden, DPR <= 2, prefers-reduced-motion
   ========================================================================== */
(function () {
  const canvas = document.querySelector("[data-halftone-hero]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let visible = true;
  let startTime = performance.now();

  const sparkles = [
    { x: 0.14, y: 0.19, s: 1.0, p: 0.2, c: 0 },
    { x: 0.23, y: 0.28, s: 0.75, p: 1.1, c: 1 },
    { x: 0.84, y: 0.22, s: 1.15, p: 2.0, c: 0 },
    { x: 0.76, y: 0.14, s: 0.65, p: 3.1, c: 1 },
    { x: 0.11, y: 0.77, s: 0.9, p: 4.0, c: 1 },
    { x: 0.89, y: 0.74, s: 1.0, p: 0.8, c: 0 },
    { x: 0.68, y: 0.84, s: 0.7, p: 2.6, c: 1 },
    { x: 0.31, y: 0.82, s: 0.85, p: 5.0, c: 0 }
  ];

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduced) draw(0);
  }

  function drawSparkle(cx, cy, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    const d = r * 1.15;
    const dot = Math.max(1.2, r * 0.22);
    ctx.beginPath();
    ctx.arc(cx - d, cy, dot, 0, Math.PI * 2);
    ctx.arc(cx + d, cy, dot, 0, Math.PI * 2);
    ctx.arc(cx, cy - d, dot, 0, Math.PI * 2);
    ctx.arc(cx, cy + d, dot, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function draw(t) {
    const dark = isDark();
    ctx.clearRect(0, 0, width, height);

    const step = width < 640 ? 15 : 18;
    const cols = Math.ceil(width / step) + 1;
    const rows = Math.ceil(height / step) + 1;
    const phase = t * 0.00055;

    for (let r = 0; r < rows; r++) {
      const y = r * step;
      const ny = y / height;
      for (let c = 0; c < cols; c++) {
        const x = c * step;
        const nx = x / width;

        // Twin halftone ribbon curve echoing both uploaded palette sheets
        const wave1 =
          0.34 +
          0.26 * Math.sin(nx * 4.2 + phase) +
          0.08 * Math.cos(nx * 8.1 - phase * 1.4);
        const wave2 =
          0.66 +
          0.22 * Math.cos(nx * 3.8 - phase * 0.9) +
          0.07 * Math.sin(nx * 7.2 + phase * 1.2);

        const d1 = Math.abs(ny - wave1);
        const d2 = Math.abs(ny - wave2);
        const dist = Math.min(d1, d2);
        const band = dark ? 0.21 : 0.29;
        if (dist > band) continue;

        const norm = 1 - dist / band; // 0 at edge, 1 at center of ribbon
        const radius = (step * 0.44) * Math.pow(norm, 0.85);
        if (radius < 0.7) continue;

        if (dark) {
          // Crimson palette ribbon: #E8263C core -> blush -> #F2D7B6 champagne outer dots
          if (norm > 0.62) {
            ctx.fillStyle = "#E8263C";
            ctx.globalAlpha = 0.78 * norm;
          } else if (norm > 0.34) {
            ctx.fillStyle = "#F48B96";
            ctx.globalAlpha = 0.56 * norm;
          } else {
            ctx.fillStyle = "#F2D7B6";
            ctx.globalAlpha = 0.65 * norm;
          }
        } else {
          // Halftone Cyan palette sweep: #0B3D91 / #00A3D9 / #FF5CAE crests on #FFFFFF
          const crest = (Math.sin(nx * 5.2 - phase * 1.1) + 1) * 0.5;
          if (d2 < d1 && crest > 0.72 && norm > 0.45) {
            ctx.fillStyle = "#FF5CAE";
            ctx.globalAlpha = 0.32 * norm;
          } else if (norm > 0.65) {
            ctx.fillStyle = "#0B3D91";
            ctx.globalAlpha = 0.28 * norm;
          } else {
            ctx.fillStyle = "#00A3D9";
            ctx.globalAlpha = 0.38 * norm;
          }
        }

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    if (dark) {
      for (const sp of sparkles) {
        const pulse = 0.42 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.002 + sp.p));
        const color = sp.c === 0 ? "#F2D7B6" : "#E8263C";
        drawSparkle(sp.x * width, sp.y * height, 7.5 * sp.s, color, pulse);
      }
    }
  }

  function tick(now) {
    if (!visible || document.hidden) {
      rafId = null;
      return;
    }
    draw(now - startTime);
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (reduced || rafId !== null || !visible || document.hidden) return;
    rafId = requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("zvirox:themechange", function () {
    draw(performance.now() - startTime);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && visible && !reduced) {
      start();
    }
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !reduced) start();
        else if (!visible && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(canvas);
  }

  if (reduced) draw(0);
  else start();
})();
