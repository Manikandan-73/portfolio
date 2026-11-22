/* ═══════════════════════════════════════════
   PORTFOLIO SCRIPT — Manikandan Baskar
═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── 1. CUSTOM CURSOR (desktop only) ── */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');

  if (cursor && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    // Ring lags smoothly behind cursor
    function animateRing() {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Expand on interactive elements
    const magnetTargets = document.querySelectorAll('a, button, .magnetic, input, textarea, .project-row');
    magnetTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('expanded');
        cursorRing.classList.add('expanded');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('expanded');
        cursorRing.classList.remove('expanded');
      });
    });

    // Hide when cursor leaves window
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      cursorRing.style.opacity = '1';
    });
  }

  /* ── 2. NAV — scroll shadow + active link + mobile toggle ── */
  const header    = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const allLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');

  // Scroll active link tracking
  function updateActiveLink() {
    let current = 'home';
    const scrollPos = window.scrollY + 160;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top) {
        current = sec.getAttribute('id');
      }
    });

    allLinks.forEach(a => {
      const href = a.getAttribute('href');
      a.classList.toggle('active', href === '#' + current);
    });
  }

  window.addEventListener('scroll', () => {
    updateActiveLink();
  }, { passive: true });

  // Mobile navigation toggle
  if (navToggle && navLinks) {
    function closeMenu() {
      navToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('is-open');
    }

    navToggle.addEventListener('click', e => {
      e.stopPropagation();
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('is-open', !expanded);
    });

    // Close on any link click
    allLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on outside click
    document.addEventListener('click', e => {
      if (!header.contains(e.target)) {
        closeMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });

    // Reset menu on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navLinks.classList.contains('is-open')) {
        closeMenu();
      }
    }, { passive: true });
  }

  /* ── 3. SCROLL REVEAL — Intersection Observer ── */
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-word, .reveal-fade, .reveal-line'
  );

  const heroRevealEls = document.querySelectorAll(
    '.hero .reveal-line, .hero .reveal-word, .hero .reveal-fade, .hero .hero-cta'
  );

  // Stagger reveal on grid children
  function addStaggerToSiblings(container, selector) {
    const children = container.querySelectorAll(selector);
    children.forEach((el, i) => {
      el.style.transitionDelay = (i * 0.08) + 's';
    });
  }

  document.querySelectorAll('.about-grid, .experience-grid, .skills-grid, .projects-list, .contact-grid').forEach(grid => {
    addStaggerToSiblings(grid, '.reveal-up');
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.classList.contains('italic-accent')) {
          entry.target.classList.add('line-drawn');
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  revealEls.forEach(el => {
    if (el.closest('.hero')) return; // Hero handled on load
    observer.observe(el);
  });

  const italicAccent = document.querySelector('.italic-accent');
  if (italicAccent) observer.observe(italicAccent);

  /* ── 4. HERO ENTRANCE (fires after curtain lifts) ── */
  function triggerHeroEntrance() {
    heroRevealEls.forEach(el => el.classList.add('is-visible'));
    const eyebrow = document.querySelector('.hero-eyebrow');
    if (eyebrow) eyebrow.classList.add('is-visible');
    const sub = document.querySelector('.hero-sub');
    const cta = document.querySelector('.hero-cta');
    if (sub) sub.classList.add('is-visible');
    if (cta) cta.classList.add('is-visible');
    if (italicAccent) italicAccent.classList.add('line-drawn');
  }

  setTimeout(triggerHeroEntrance, 800);

  /* ── 5. SMOOTH SCROLL with dynamic header offset ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header ? header.getBoundingClientRect().height : 64;
      const offset = headerHeight + 20;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth'
      });
    });
  });

  /* ── 6. CONTACT FORM ── */
  const form       = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();

      const name    = form.name.value.trim();
      const email   = form.email.value.trim();
      const message = form.message.value.trim();
      const submit  = form.querySelector('.form-submit');

      // Validation
      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in all fields.';
        formStatus.style.color = '#C4633A';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.style.color = '#C4633A';
        return;
      }

      submit.textContent = 'Sending…';
      submit.disabled = true;

      await new Promise(r => setTimeout(r, 1000));

      submit.textContent = 'Sent ✓';
      formStatus.textContent = 'Thank you! Your message has been received.';
      formStatus.style.color = 'rgba(247,243,236,0.7)';
      form.reset();

      setTimeout(() => {
        submit.textContent = 'Send message';
        submit.disabled = false;
        formStatus.textContent = '';
      }, 4500);
    });
  }

  /* ── 7. ABOUT PHOTO — graceful loading & fallback ── */
  const aboutPhoto = document.querySelector('.about-photo');
  if (aboutPhoto) {
    if (aboutPhoto.complete && aboutPhoto.naturalWidth !== 0) {
      aboutPhoto.style.opacity = '1';
    } else {
      aboutPhoto.style.opacity = '0';
      aboutPhoto.style.transition = 'opacity 0.5s ease';
      aboutPhoto.addEventListener('load', () => {
        aboutPhoto.style.opacity = '1';
      });
      aboutPhoto.addEventListener('error', () => {
        // Fallback to placeholder box with initials
        aboutPhoto.style.display = 'none';
        const ph = aboutPhoto.parentElement;
        if (ph) {
          ph.style.background = 'var(--surface)';
          ph.style.minHeight = '320px';
          ph.style.borderRadius = 'var(--radius-md)';
          ph.style.display = 'flex';
          ph.style.flexDirection = 'column';
          ph.style.alignItems = 'center';
          ph.style.justifyContent = 'center';
          ph.style.gap = '8px';
          ph.innerHTML = '<span style="font-size: 2.5rem; font-family: var(--font-display); font-weight: 700; color: var(--terracotta);">MB</span><span style="font-size: 0.85rem; color: var(--muted);">Manikandan Baskar</span>';
        }
      });
    }
  }

})();
