/* ==========================================================================
   ZVIROX v2 — Core Interaction, Theme Sync, Lenis, GSAP & Ruler Odometer
   All dependencies vendored locally (strict CSP: script-src 'self').
   ========================================================================== */
(function () {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Toast helper (aria-live polite) */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById("zv-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2200);
  }

  /* 2. Synchronized Theme Toggle (@property + html.theme-anim) */
  const themeBtn = document.getElementById("theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI(theme) {
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode (Halftone Cyan)" : "Switch to dark mode (Crimson)"
      );
      themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#160709" : "#FFFFFF");
    }
  }

  syncThemeUI(root.getAttribute("data-theme") || "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.classList.add("theme-anim");
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("zvirox-theme", next);
      } catch (_) {}
      syncThemeUI(next);
      document.dispatchEvent(new CustomEvent("zvirox:themechange", { detail: next }));
      setTimeout(function () {
        root.classList.remove("theme-anim");
      }, 420);
    });
  }

  // Follow OS change only if user hasn't manually overridden
  try {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", function (e) {
      if (!localStorage.getItem("zvirox-theme")) {
        const next = e.matches ? "dark" : "light";
        root.setAttribute("data-theme", next);
        syncThemeUI(next);
        document.dispatchEvent(new CustomEvent("zvirox:themechange", { detail: next }));
      }
    });
  } catch (_) {}

  /* 3. Accessible Dropdown Menus (Navbar + Split CTA) */
  function closeAllMenus(except) {
    document.querySelectorAll("[data-menu-trigger]").forEach(function (btn) {
      if (btn === except) return;
      btn.setAttribute("aria-expanded", "false");
      const menu = document.getElementById(btn.getAttribute("aria-controls"));
      if (menu) menu.classList.remove("is-open");
    });
  }

  document.querySelectorAll("[data-menu-trigger]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = btn.getAttribute("aria-expanded") === "true";
      closeAllMenus(open ? null : btn);
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      const menu = document.getElementById(btn.getAttribute("aria-controls"));
      if (menu) menu.classList.toggle("is-open", !open);
    });
  });

  document.addEventListener("click", function () {
    closeAllMenus(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllMenus(null);
      const drawer = document.getElementById("mobile-drawer");
      const mobBtn = document.getElementById("mobile-nav-toggle");
      if (drawer && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        if (mobBtn) mobBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  /* 4. Mobile Drawer */
  const mobBtn = document.getElementById("mobile-nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (mobBtn && drawer) {
    mobBtn.addEventListener("click", function () {
      const open = drawer.classList.toggle("is-open");
      mobBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* 5. Copy-to-Clipboard Buttons */
  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.getAttribute("data-copy");
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(btn.getAttribute("data-copy-msg") || "Copied to clipboard");
        },
        function () {
          showToast("Copy failed — select manually");
        }
      );
    } else {
      showToast("Copy unavailable in this browser");
    }
  });

  /* 6. Filter Tabs (Downloads Portal & Guides) */
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    const groupId = group.getAttribute("data-filter-group");
    const tabs = group.querySelectorAll('[role="tab"]');
    const targets = document.querySelectorAll('[data-filter-target="' + groupId + '"]');

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const val = tab.getAttribute("data-filter-value");
        tabs.forEach(function (t) {
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        targets.forEach(function (item) {
          const cats = (item.getAttribute("data-category") || "").split(/\s+/);
          const show = val === "all" || cats.indexOf(val) !== -1;
          item.classList.toggle("hidden-by-filter", !show);
        });
      });
    });
  });

  /* 7. Navbar Scroll Progress Bar + >=1536px Odometer Ruler */
  const progressBar = document.getElementById("zv-scroll-progress");
  const rulerThumb = document.getElementById("ruler-thumb");
  const odoCols = document.querySelectorAll("[data-odo-col]");

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const pct = Math.max(0, Math.min(100, Math.round((scrollTop / maxScroll) * 100)));
    if (progressBar) progressBar.style.width = pct + "%";
    if (rulerThumb) rulerThumb.style.top = pct + "%";
    if (odoCols.length === 3) {
      const s = String(pct).padStart(3, "0");
      odoCols.forEach(function (col, i) {
        const d = parseInt(s[i], 10);
        col.style.transform = "translateY(" + -d * 12 + "px)";
      });
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  // Enable ruler attribute on >=1536px viewports when ruler exists
  const rulerEl = document.getElementById("scroll-ruler");
  if (rulerEl) {
    const rmq = window.matchMedia("(min-width: 1536px)");
    function syncRuler() {
      root.setAttribute("data-ruler", rmq.matches ? "on" : "off");
    }
    syncRuler();
    rmq.addEventListener("change", syncRuler);
  }

  // Highlight active section in right-gutter rail
  const sections = document.querySelectorAll("section[id], div[id][data-rail]");
  const railLinks = document.querySelectorAll("#ruler-rail-links a");
  if ("IntersectionObserver" in window && sections.length && railLinks.length) {
    const sio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          railLinks.forEach(function (a) {
            a.classList.toggle("is-current", a.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    sections.forEach(function (s) { sio.observe(s); });
  }

  /* 8. Lenis Smooth Scroll + GSAP ScrollTrigger Choreography */
  if (!reduced) {
    if (typeof window.Lenis === "function") {
      try {
        const lenis = new window.Lenis({
          smoothWheel: true,
          lerp: 0.1,
          syncTouch: false,
          autoResize: true
        });
        let lenisRafId = null;
        function raf(time) {
          if (document.hidden) {
            lenisRafId = null;
            return;
          }
          lenis.raf(time);
          lenisRafId = requestAnimationFrame(raf);
        }
        lenisRafId = requestAnimationFrame(raf);
        document.addEventListener("visibilitychange", function () {
          if (document.hidden && lenisRafId !== null) {
            cancelAnimationFrame(lenisRafId);
            lenisRafId = null;
            lenis.stop();
          } else if (!document.hidden && lenisRafId === null) {
            lenis.start();
            lenisRafId = requestAnimationFrame(raf);
          }
        });
      } catch (_) {}
    }

    if (window.gsap && window.ScrollTrigger) {
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);

        // Section header rule + eyebrow + crosshair ticks
        document.querySelectorAll("[data-choreo]").forEach(function (head) {
          const rule = head.querySelector(".choreo-rule");
          const ticks = head.querySelectorAll(".cross-tick");
          const label = head.querySelector(".section-head-title");
          const tl = window.gsap.timeline({
            scrollTrigger: { trigger: head, start: "top 92%", once: true }
          });
          if (rule) {
            tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.65, ease: "power2.out" }, 0);
          }
          if (label) {
            tl.fromTo(
              label,
              { autoAlpha: 0, y: 12 },
              { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" },
              0.1
            );
          }
          if (ticks.length) {
            tl.fromTo(
              ticks,
              { scale: 0, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.35, stagger: 0.06, ease: "power3.out" },
              0.2
            );
          }
        });

        // Directional left-to-right card wave reveal
        document.querySelectorAll("[data-reveal-group]").forEach(function (group) {
          const items = Array.from(group.children);
          if (!items.length) return;
          const gr = group.getBoundingClientRect();
          const gw = Math.max(1, gr.width);
          window.gsap.fromTo(
            items,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.68,
              ease: "power3.out",
              stagger: function (i, el) {
                const r = el.getBoundingClientRect();
                return Math.max(0, Math.min(0.22, ((r.left - gr.left) / gw) * 0.18));
              },
              scrollTrigger: { trigger: group, start: "top 88%", once: true }
            }
          );
        });
      } catch (_) {}
    }
  }
})();
