/**
 * NhanWeb Studio — Shared UI interactions
 * Mobile drawer, sticky header, reveal animations, dynamic config binding,
 * FAQ accordion, floating Zalo button & toast helper.
 */
(function () {
  const cfg = window.STUDIO_CONFIG || {};

  // Helper toast
  window.showToast = function (msg) {
    let el = document.getElementById("nwToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "nwToast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__nwToastTimer);
    window.__nwToastTimer = setTimeout(() => el.classList.remove("show"), 3000);
  };

  // Bind STUDIO_CONFIG contact fields dynamically
  function applyConfig() {
    if (!cfg.zaloUrl) return;
    document.querySelectorAll("[data-config-zalo]").forEach((a) => {
      a.setAttribute("href", cfg.zaloUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
    document.querySelectorAll("[data-config-phone]").forEach((el) => {
      el.textContent = cfg.phoneDisplay || cfg.phoneRaw;
      if (el.tagName === "A") {
        el.setAttribute("href", "tel:" + (cfg.phoneRaw || "").replace(/\s+/g, ""));
      }
    });
    document.querySelectorAll("[data-config-phone-link]").forEach((el) => {
      el.setAttribute("href", "tel:" + (cfg.phoneRaw || "").replace(/\s+/g, ""));
    });
    document.querySelectorAll("[data-config-email]").forEach((el) => {
      el.textContent = cfg.email;
      if (el.tagName === "A") {
        el.setAttribute("href", "mailto:" + cfg.email);
      }
    });
    document.querySelectorAll("[data-config-email-link]").forEach((el) => {
      el.setAttribute("href", "mailto:" + cfg.email);
    });
    document.querySelectorAll("[data-config-location]").forEach((el) => {
      el.textContent = cfg.location;
    });
    document.querySelectorAll("[data-config-hours]").forEach((el) => {
      el.textContent = cfg.workingHours;
    });
    document.querySelectorAll("[data-config-owner]").forEach((el) => {
      el.textContent = cfg.ownerName;
    });
    document.querySelectorAll("[data-config-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  // Highlight active nav link based on filename
  function markActiveNav() {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".nav-links a, .mobile-drawer a.nav-m-link").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (href === file || (file === "" && href === "index.html")) {
        a.classList.add("active");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  // Sticky header shadow
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mobile menu drawer
  function initMobileMenu() {
    const btn = document.querySelector(".nav-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    if (!btn || !drawer) return;

    const close = () => {
      btn.classList.remove("open");
      drawer.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    btn.addEventListener("click", () => {
      const willOpen = !drawer.classList.contains("open");
      btn.classList.toggle("open", willOpen);
      drawer.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
      document.body.style.overflow = willOpen ? "hidden" : "";
    });

    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 780) close();
    });
  }

  // Scroll reveal
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    items.forEach((el) => obs.observe(el));
  }

  // FAQ accordion
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const q = item.querySelector(".faq-q");
      const a = item.querySelector(".faq-a");
      if (!q || !a) return;
      q.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item.open").forEach((other) => {
          if (other !== item) {
            other.classList.remove("open");
            other.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
            const oa = other.querySelector(".faq-a");
            if (oa) oa.style.maxHeight = null;
          }
        });
        item.classList.toggle("open", !isOpen);
        q.setAttribute("aria-expanded", String(!isOpen));
        a.style.maxHeight = !isOpen ? a.scrollHeight + "px" : null;
      });
    });
  }

  // Inject floating Zalo button if not present
  function initFloatingZalo() {
    if (document.querySelector(".zalo-float")) return;
    const a = document.createElement("a");
    a.className = "zalo-float";
    a.href = cfg.zaloUrl || "https://zalo.me/0799661531";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Chat tư vấn nhanh qua Zalo");
    a.innerHTML = `<span class="zalo-float-icon">Zalo</span><span class="zalo-label">Tư vấn Zalo</span>`;
    document.body.appendChild(a);
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    markActiveNav();
    initHeader();
    initMobileMenu();
    initReveal();
    initFaq();
    initFloatingZalo();
  });
})();
