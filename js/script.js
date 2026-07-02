/* ============================================================
   Sunshine Kids Academy — Interactions
   Vanilla JS, no dependencies. Each init* function is independent
   and only touches the DOM it owns.
============================================================= */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky header shrink-on-scroll ---------- */
  function initStickyNav() {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    let ticking = false;
    function update() {
      header.classList.toggle("scrolled", window.scrollY > 20);
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  /* ---------- Mobile hamburger menu ---------- */
  function initMobileMenu() {
    const toggleBtn = document.getElementById("hamburgerBtn");
    const nav = document.getElementById("mainNav");
    if (!toggleBtn || !nav) return;

    function closeMenu() {
      nav.classList.remove("nav-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    function openMenu() {
      nav.classList.add("nav-open");
      toggleBtn.setAttribute("aria-expanded", "true");
    }

    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.contains("nav-open");
      isOpen ? closeMenu() : openMenu();
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest(".nav-link")) closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("nav-open")) return;
      if (nav.contains(event.target) || toggleBtn.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("nav-open")) {
        closeMenu();
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) closeMenu();
    });
  }

  /* ---------- Smooth scroll accounting for sticky header offset ---------- */
  function initSmoothScroll() {
    const header = document.getElementById("siteHeader");
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);
        if (!target) return;

        event.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight + 1;

        window.scrollTo({
          top,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });

        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });
  }

  /* ---------- Highlight active nav link based on section in view ---------- */
  function initActiveNavHighlight() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length) return;

    const linkMap = new Map();
    navLinks.forEach((link) => {
      const id = link.getAttribute("href").replace("#", "");
      linkMap.set(id, link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = linkMap.get(entry.target.id);
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Scroll-reveal on entry ---------- */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- Animated achievement counters ---------- */
  function initCounters() {
    const counters = document.querySelectorAll(".counter-number");
    if (!counters.length) return;

    function animateCounter(el) {
      const target = parseInt(el.getAttribute("data-target"), 10) || 0;
      const suffix = el.getAttribute("data-suffix") || "";

      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }

      const duration = 1600;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      }
      window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  /* ---------- Testimonial slider ---------- */
  function initTestimonialSlider() {
    const track = document.getElementById("testimonialTrack");
    const prevBtn = document.getElementById("testimonialPrev");
    const nextBtn = document.getElementById("testimonialNext");
    const dotsWrap = document.getElementById("testimonialDots");
    if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

    const slides = Array.from(track.children);
    let currentIndex = 0;
    let autoplayId = null;

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
      dot.setAttribute("aria-current", i === 0 ? "true" : "false");
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.children);

    function render() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, i) => dot.setAttribute("aria-current", i === currentIndex ? "true" : "false"));
    }

    function goTo(index) {
      currentIndex = (index + slides.length) % slides.length;
      render();
    }

    function next() {
      goTo(currentIndex + 1);
    }

    function prev() {
      goTo(currentIndex - 1);
    }

    function startAutoplay() {
      if (prefersReducedMotion) return;
      stopAutoplay();
      autoplayId = window.setInterval(next, 6000);
    }

    function stopAutoplay() {
      if (autoplayId) window.clearInterval(autoplayId);
    }

    nextBtn.addEventListener("click", () => {
      next();
      startAutoplay();
    });
    prevBtn.addEventListener("click", () => {
      prev();
      startAutoplay();
    });

    const slider = track.closest(".testimonial-slider");
    if (slider) {
      slider.addEventListener("mouseenter", stopAutoplay);
      slider.addEventListener("mouseleave", startAutoplay);
      slider.addEventListener("focusin", stopAutoplay);
      slider.addEventListener("focusout", startAutoplay);
    }

    render();
    startAutoplay();
  }

  /* ---------- FAQ accordion ---------- */
  function initFAQAccordion() {
    const accordion = document.getElementById("faqAccordion");
    if (!accordion) return;

    const triggers = accordion.querySelectorAll(".accordion-trigger");

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const panel = document.getElementById(trigger.getAttribute("aria-controls"));
        const isOpen = trigger.getAttribute("aria-expanded") === "true";

        triggers.forEach((t) => {
          t.setAttribute("aria-expanded", "false");
          const p = document.getElementById(t.getAttribute("aria-controls"));
          if (p) p.hidden = true;
        });

        if (!isOpen) {
          trigger.setAttribute("aria-expanded", "true");
          if (panel) panel.hidden = false;
        }
      });
    });
  }

  /* ---------- Contact form validation ---------- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const status = document.getElementById("formStatus");
    const fields = {
      parentName: { el: document.getElementById("parentName"), message: "Please enter your full name." },
      parentEmail: {
        el: document.getElementById("parentEmail"),
        message: "Please enter a valid email address.",
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      },
      parentPhone: {
        el: document.getElementById("parentPhone"),
        message: "Please enter a valid phone number.",
        pattern: /^[0-9+\-\s()]{7,15}$/,
      },
    };

    function setError(key, message) {
      const { el } = fields[key];
      const errorEl = document.getElementById(`${key}-error`);
      const row = el.closest(".form-row");
      if (errorEl) errorEl.textContent = message || "";
      if (row) row.classList.toggle("has-error", Boolean(message));
    }

    function validateField(key) {
      const { el, message, pattern } = fields[key];
      const value = el.value.trim();

      if (!value) {
        setError(key, message);
        return false;
      }
      if (pattern && !pattern.test(value)) {
        setError(key, message);
        return false;
      }
      setError(key, "");
      return true;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].el.addEventListener("blur", () => validateField(key));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const results = Object.keys(fields).map(validateField);
      const isValid = results.every(Boolean);

      if (!isValid) {
        status.textContent = "Please correct the highlighted fields and try again.";
        status.className = "form-status error";
        return;
      }

      // No backend is wired up yet — this is where a real submission
      // (fetch to an API, Formspree endpoint, etc.) would go.
      status.textContent = "Thank you! Your message has been sent — we'll be in touch within one business day.";
      status.className = "form-status success";
      form.reset();
    });
  }

  /* ---------- Newsletter form (footer) ---------- */
  function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = document.getElementById("newsletterEmail");
      if (!input.value.trim()) return;
      input.value = "";
      input.placeholder = "Thanks for subscribing!";
    });
  }

  /* ---------- Scroll-to-top button ---------- */
  function initScrollToTop() {
    const btn = document.getElementById("scrollTopBtn");
    if (!btn) return;

    function update() {
      const shouldShow = window.scrollY > 500;
      if (shouldShow) {
        btn.hidden = false;
        requestAnimationFrame(() => btn.classList.add("visible"));
      } else {
        btn.classList.remove("visible");
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
    update();
  }

  /* ---------- Footer year ---------- */
  function initFooterYear() {
    const el = document.getElementById("currentYear");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initStickyNav();
    initMobileMenu();
    initSmoothScroll();
    initActiveNavHighlight();
    initScrollReveal();
    initCounters();
    initTestimonialSlider();
    initFAQAccordion();
    initContactForm();
    initNewsletterForm();
    initScrollToTop();
    initFooterYear();
  });
})();
