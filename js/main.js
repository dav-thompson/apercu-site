/* ═══════════════════════════════════════════════════════════
   APERCU.AI — Main JavaScript
   Navigation, animations, and interactivity
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // ─────────────────────────────────────────────────────────
  // Mobile Navigation Toggle
  // ─────────────────────────────────────────────────────────
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('is-open');
      nav.classList.toggle('is-open');
      document.body.style.overflow = nav.classList.contains('is-open') ? 'hidden' : '';
    });
    
    // Close nav when clicking on a link
    nav.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('is-open');
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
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
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  // ─────────────────────────────────────────────────────────
  // Header Background on Scroll
  // ─────────────────────────────────────────────────────────
  const header = document.querySelector('.header');
  
  if (header) {
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
      } else {
        header.style.boxShadow = 'none';
      }
      
      lastScroll = currentScroll;
    }, { passive: true });
  }
  
  // ─────────────────────────────────────────────────────────
  // Newsletter Form (Redirect to Substack)
  // ─────────────────────────────────────────────────────────
  const newsletterForms = document.querySelectorAll('.newsletter__form');
  
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Open Substack subscription page
      window.open('https://apercuai.substack.com/subscribe', '_blank');
    });
  });
  
  // ─────────────────────────────────────────────────────────
  // Current Year for Copyright
  // ─────────────────────────────────────────────────────────
  const yearElements = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  
  yearElements.forEach(el => {
    el.textContent = currentYear;
  });
});

// ─────────────────────────────────────────────────────────
// Twitter/X Embed Helper
// ─────────────────────────────────────────────────────────
// To embed a tweet, add this HTML where you want the tweet:
// <blockquote class="twitter-tweet">
//   <a href="https://twitter.com/roundsquarre/status/TWEET_ID"></a>
// </blockquote>
// Then include Twitter's widget script at the bottom of the page:
// <script async src="https://platform.twitter.com/widgets.js"></script>
