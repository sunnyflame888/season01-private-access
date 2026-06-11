(function () {
  'use strict';

  var NAV_HEIGHT = 80;
  var BACK_TO_TOP_THRESHOLD = 600;

  var STATUS_CYCLE = ['—', 'Yes', 'No', 'Discuss'];
  var STATUS_COLORS = {
    'Yes': '#4a5548',
    'No': '#8a4a4a',
    'Discuss': '#8b7355',
    '—': ''
  };

  // --- Active nav highlight via IntersectionObserver ---
  function initNavHighlight() {
    var navLinks = document.querySelectorAll('.nav__link');
    if (!navLinks.length) return;

    var sections = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href');
      if (!id || id.charAt(0) !== '#') return;
      var section = document.querySelector(id);
      if (section) sections.push({ el: section, link: link });
    });

    if (!sections.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove('nav__link--active'); });
          var match = sections.find(function (s) { return s.el === entry.target; });
          if (match) {
            match.link.classList.add('nav__link--active');
            scrollNavToLink(match.link);
          }
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(function (s) { observer.observe(s.el); });
  }

  // --- Smooth scroll for nav links ---
  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('.nav__link');
      if (!link) return;

      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;

      e.preventDefault();
      var target = document.querySelector(href);
      if (!target) return;

      var top = target.getBoundingClientRect().top + window.pageYOffset - NAV_HEIGHT;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  }

  // --- Back to top button ---
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    function toggleVisibility() {
      if (window.pageYOffset > BACK_TO_TOP_THRESHOLD) {
        btn.classList.add('back-to-top--visible');
      } else {
        btn.classList.remove('back-to-top--visible');
      }
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Decision card status toggle ---
  function initDecisionCards() {
    document.addEventListener('click', function (e) {
      var status = e.target.closest('.decision-card__status');
      if (!status) return;

      var current = status.textContent.trim();
      var idx = STATUS_CYCLE.indexOf(current);
      var next = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];

      status.textContent = next;

      var color = STATUS_COLORS[next];
      status.style.borderColor = color;
      status.style.color = color;
    });
  }

  // --- Nav auto-scroll to keep active link visible ---
  function scrollNavToLink(link) {
    var nav = link.closest('.nav');
    if (!nav) return;

    var navRect = nav.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();

    var linkLeft = linkRect.left - navRect.left;
    var linkCenter = linkLeft + linkRect.width / 2 - navRect.width / 2;

    nav.scrollTo({ left: nav.scrollLeft + linkCenter, behavior: 'smooth' });
  }

  // --- Init ---
  function init() {
    initNavHighlight();
    initSmoothScroll();
    initBackToTop();
    initDecisionCards();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
