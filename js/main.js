/* ============================================================
   Season 01 Private Access — Navigation & Interaction
   ============================================================ */

(function () {
  'use strict';

  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('.deck, .cover, .closing');
  const backTop = document.querySelector('.back-top');

  /* --- Active nav highlight on scroll --- */
  function updateActiveNav() {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(function (section) {
      const top = section.offsetTop - 80;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        current = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('nav__link--active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('nav__link--active');
      }
    });
  }

  /* --- Back to top visibility --- */
  function updateBackTop() {
    if (!backTop) return;
    if (window.scrollY > 600) {
      backTop.classList.add('back-top--visible');
    } else {
      backTop.classList.remove('back-top--visible');
    }
  }

  /* --- Scroll handler (throttled) --- */
  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateActiveNav();
        updateBackTop();
        ticking = false;
      });
      ticking = true;
    }
  });

  /* --- Back to top click --- */
  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- Nav scroll into view for active item --- */
  function scrollNavToActive() {
    var activeLink = document.querySelector('.nav__link--active');
    if (activeLink && nav) {
      var navRect = nav.getBoundingClientRect();
      var linkRect = activeLink.getBoundingClientRect();
      if (linkRect.left < navRect.left || linkRect.right > navRect.right) {
        activeLink.scrollIntoView({ inline: 'center', behavior: 'smooth' });
      }
    }
  }

  /* --- Smooth scroll for nav links --- */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href').substring(1);
      var target = document.getElementById(targetId);
      if (target) {
        var offset = nav ? nav.offsetHeight : 0;
        var top = target.offsetTop - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* --- Init --- */
  updateActiveNav();
  updateBackTop();

  /* --- Decision card status toggle --- */
  document.querySelectorAll('.decision-card__status').forEach(function (btn) {
    btn.style.cursor = 'pointer';
    btn.addEventListener('click', function () {
      var current = this.textContent.trim();
      if (current === '—') {
        this.textContent = 'Yes';
        this.style.borderColor = '#4a5548';
        this.style.color = '#4a5548';
      } else if (current === 'Yes') {
        this.textContent = 'No';
        this.style.borderColor = '#8a4a4a';
        this.style.color = '#8a4a4a';
      } else if (current === 'No') {
        this.textContent = 'Discuss';
        this.style.borderColor = '#8b7355';
        this.style.color = '#8b7355';
      } else {
        this.textContent = '—';
        this.style.borderColor = '';
        this.style.color = '';
      }
    });
  });

})();
