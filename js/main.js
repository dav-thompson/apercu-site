/* ═══════════════════════════════════════════════════════════
   APERCU — Main JavaScript
   Navigation, scroll animations, small interactions
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // ─────────────────────────────────────────────────────────
  // Mobile Navigation Toggle
  // ─────────────────────────────────────────────────────────
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  const setNav = (open) => {
    navToggle.classList.toggle('is-open', open);
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      setNav(!nav.classList.contains('is-open'));
    });

    // Close the drawer after following a link (including in-page anchors)
    nav.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => setNav(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) setNav(false);
    });
  }

  // ─────────────────────────────────────────────────────────
  // Scroll Animations (Intersection Observer)
  // ─────────────────────────────────────────────────────────
  const animatedElements = document.querySelectorAll('.fade-in, .stagger-children');

  if (animatedElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything
    animatedElements.forEach(el => el.classList.add('is-visible'));
  }

  // ─────────────────────────────────────────────────────────
  // Back to Top
  // ─────────────────────────────────────────────────────────
  const backToTop = document.querySelector('.back-to-top');

  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─────────────────────────────────────────────────────────
  // Header shadow on scroll
  // ─────────────────────────────────────────────────────────
  const header = document.querySelector('.header');

  if (header) {
    const onScroll = () => {
      header.style.boxShadow = window.pageYOffset > 24
        ? '0 1px 3px rgba(28, 25, 23, 0.06)'
        : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ─────────────────────────────────────────────────────────
  // Current Year for Copyright
  // ─────────────────────────────────────────────────────────
  const currentYear = new Date().getFullYear();
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = currentYear;
  });
});
