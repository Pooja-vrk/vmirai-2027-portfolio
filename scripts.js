/* ═══════════════════════════════════════════════════════════
   V-MIRAI 2027 — SCRIPTS
   Navigation · Scroll Reveal · Image Fallbacks · Smooth Scroll
   No external dependencies.
═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────
     UTILITY — Run after DOM is ready
  ───────────────────────────────────────────────────── */
  function ready(fn) {
    if (document.readyState !== 'loading') { fn(); }
    else { document.addEventListener('DOMContentLoaded', fn); }
  }

  ready(function () {
    initNavbar();
    initMobileMenu();
    initActiveLinks();
    initScrollReveal();
    initHeroImage();
    initImageFallbacks();
    initPosterModal();
    initSmoothScroll();
  });


  /* ─────────────────────────────────────────────────────
     1. NAVBAR — scroll-triggered background
  ───────────────────────────────────────────────────── */
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;

    function update() {
      if (window.scrollY > 48) {
        navbar.classList.add('nav-scrolled');
      } else {
        navbar.classList.remove('nav-scrolled');
      }
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }


  /* ─────────────────────────────────────────────────────
     2. MOBILE MENU — toggle open / close
  ───────────────────────────────────────────────────── */
  function initMobileMenu() {
    var toggle  = document.getElementById('navToggle');
    var menu    = document.getElementById('navMenu');
    var navbar  = document.getElementById('navbar');
    if (!toggle || !menu) return;

    function openMenu() {
      menu.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      menu.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', function () {
      if (menu.classList.contains('nav-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    /* Close on link click */
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    /* Close on outside click */
    document.addEventListener('click', function (e) {
      if (navbar && !navbar.contains(e.target)) {
        closeMenu();
      }
    });

    /* Close on Escape */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
  }


  /* ─────────────────────────────────────────────────────
     3. ACTIVE NAV LINKS — highlight current section
  ───────────────────────────────────────────────────── */
  function initActiveLinks() {
    var sections  = Array.from(document.querySelectorAll('section[id]'));
    var navLinks  = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (!sections.length || !navLinks.length) return;

    var NAV_H = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '68'
    );

    function update() {
      var scrollMid = window.scrollY + window.innerHeight * 0.38;
      var current   = sections[0].id;

      sections.forEach(function (sec) {
        if (sec.offsetTop - NAV_H <= scrollMid) {
          current = sec.id;
        }
      });

      navLinks.forEach(function (a) {
        var matches = a.getAttribute('href') === '#' + current;
        a.classList.toggle('nav-active', matches);
      });
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }


  /* ─────────────────────────────────────────────────────
     4. SCROLL REVEAL — IntersectionObserver-based
  ───────────────────────────────────────────────────── */
  function initScrollReveal() {
    var targets = document.querySelectorAll('.reveal-up');
    if (!targets.length) return;

    /* If browser doesn't support IO, show everything immediately */
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach(function (el) { observer.observe(el); });
  }


  /* ─────────────────────────────────────────────────────
     5. HERO IMAGE — pan animation + fallback
  ───────────────────────────────────────────────────── */
  function initHeroImage() {
    var hero = document.getElementById('hero');
    var img  = document.getElementById('heroCampusImg');
    if (!hero || !img) return;

    function onLoad() {
      hero.classList.add('hero-ready');
    }

    function onError() {
      /* No campus photo provided yet — gradient fallback */
      img.style.display = 'none';
      hero.classList.add('hero-ready');
    }

    if (img.complete) {
      if (img.naturalWidth > 0) { onLoad(); } else { onError(); }
    } else {
      img.addEventListener('load',  onLoad);
      img.addEventListener('error', onError);
    }
  }


  /* ─────────────────────────────────────────────────────
     6. IMAGE FALLBACKS — leadership & team portraits
  ───────────────────────────────────────────────────── */
  function initImageFallbacks() {
    function bindFallback(imgSelector, placeholderSelector, markLoaded) {
      document.querySelectorAll(imgSelector).forEach(function (img) {
        function getPlaceholder() {
          return img.parentElement
            ? img.parentElement.querySelector(placeholderSelector)
            : null;
        }

        function onError() {
          img.style.display = 'none';
          var placeholder = getPlaceholder();
          if (placeholder) placeholder.style.display = 'flex';
        }

        function onLoad() {
          if (markLoaded) img.setAttribute('data-loaded', '1');
          var placeholder = getPlaceholder();
          if (placeholder) placeholder.style.display = 'none';
        }

        img.addEventListener('error', onError);
        img.addEventListener('load', onLoad);

        if (img.complete) {
          if (img.naturalWidth > 0) { onLoad(); }
          else { onError(); }
        }
      });
    }

    bindFallback('.lc-photo', '.lc-photo-placeholder', true);
    bindFallback('.tc-photo', '.tc-placeholder', false);
  }


  /* ─────────────────────────────────────────────────────
     7. POSTER MODAL — enlarge home page poster
  ───────────────────────────────────────────────────── */
  function initPosterModal() {
    var openBtn = document.getElementById('heroPosterBtn');
    var modal   = document.getElementById('posterModal');
    if (!openBtn || !modal || typeof modal.showModal !== 'function') return;

    openBtn.addEventListener('click', function () {
      modal.showModal();
    });
  }


  /* ─────────────────────────────────────────────────────
     8. SMOOTH SCROLL — offset for fixed navbar
  ───────────────────────────────────────────────────── */
  function initSmoothScroll() {
    var NAV_OFFSET = 72; /* px — slightly more than nav height */

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id     = this.getAttribute('href').slice(1);
        if (!id) return;
        var target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();

        var top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

})();
