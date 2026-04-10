/* ============================================
   Мастерская Елены Тучковой — script.js
   ============================================ */

(function () {
  'use strict';

  /* ------------------------------------------
     Contact links from CONTACTS object
  ------------------------------------------ */
  function applyContactLinks() {
    if (typeof CONTACTS === 'undefined') return;
    document.querySelectorAll('[data-contact]').forEach(function (el) {
      var key = el.getAttribute('data-contact');
      if (CONTACTS[key]) {
        el.setAttribute('href', CONTACTS[key]);
        if (key !== 'phone') {
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        }
      }
    });
  }

  /* ------------------------------------------
     Header shadow on scroll
  ------------------------------------------ */
  function initHeaderScroll() {
    var header = document.getElementById('header');
    if (!header) return;

    var ticking = false;
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          header.classList.toggle('scrolled', window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------
     Burger menu (mobile)
  ------------------------------------------ */
  function initBurger() {
    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');
    if (!burger || !nav) return;

    burger.addEventListener('click', function () {
      burger.classList.toggle('active');
      nav.classList.toggle('open');
    });

    nav.querySelectorAll('.header__link').forEach(function (link) {
      link.addEventListener('click', function () {
        burger.classList.remove('active');
        nav.classList.remove('open');
      });
    });
  }

  /* ------------------------------------------
     Reveal on scroll (IntersectionObserver)
     with staggered delays for grid children
  ------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    items.forEach(function (el) { observer.observe(el); });
  }

  function applyStaggerDelays() {
    var grids = document.querySelectorAll('.gallery__grid, .collections__grid');
    grids.forEach(function (grid) {
      var children = grid.querySelectorAll('.reveal');
      children.forEach(function (child, i) {
        child.classList.add('reveal-delay-' + (i + 1));
      });
    });
  }

  /* ------------------------------------------
     Active nav link highlighting on scroll
  ------------------------------------------ */
  function initActiveNav() {
    var links = document.querySelectorAll('.header__link');
    var sections = [];

    links.forEach(function (link) {
      var id = link.getAttribute('href');
      if (id && id.startsWith('#')) {
        var sec = document.querySelector(id);
        if (sec) sections.push({ el: sec, link: link });
      }
    });

    if (!sections.length) return;

    var ticking = false;
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var scrollY = window.scrollY;
          var headerH = document.getElementById('header')
            ? document.getElementById('header').offsetHeight
            : 0;
          var current = null;

          sections.forEach(function (s) {
            if (s.el.offsetTop - headerH - 120 <= scrollY) {
              current = s;
            }
          });

          links.forEach(function (l) { l.classList.remove('active'); });
          if (current) current.link.classList.add('active');
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------
     Smooth scroll for anchor links
  ------------------------------------------ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var id = this.getAttribute('href');
        if (id === '#') return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();

        var headerH = document.getElementById('header')
          ? document.getElementById('header').offsetHeight
          : 0;

        window.scrollTo({
          top: target.offsetTop - headerH,
          behavior: 'smooth'
        });
      });
    });
  }

  /* ------------------------------------------
     Init
  ------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    applyContactLinks();
    initHeaderScroll();
    initBurger();
    applyStaggerDelays();
    initReveal();
    initActiveNav();
    initSmoothScroll();
  });
})();
