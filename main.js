// ============================================
// FUNNY EXCURSIONS — Complete JavaScript
// Mobile menu, scroll animations, preloader, back-to-top, 
// WhatsApp, testimonials slider, multi-step form, modal focus trap
// ============================================

(function() {
  'use strict';

// ═══════════════════════════════════════════
  // 2. MOBILE MENU
  // ═══════════════════════════════════════════
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
      });
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // ═══════════════════════════════════════════
  // 3. ACTIVE NAV HIGHLIGHTING
  // ═══════════════════════════════════════════
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-links-new a').forEach(function(link) {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ═══════════════════════════════════════════
  // 4. SCROLL ANIMATIONS (Intersection Observer)
  // ═══════════════════════════════════════════
  function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    if (!('IntersectionObserver' in window)) {
      // Fallback for older browsers
      revealElements.forEach(function(el) {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function(el) {
      observer.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
  } else {
    initScrollAnimations();
  }

  // ═══════════════════════════════════════════
  // 5. BACK TO TOP BUTTON
  // ═══════════════════════════════════════════
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', function() {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });

    btn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  initBackToTop();

  // ═══════════════════════════════════════════
  // 6. WHATSAPP CHAT BUTTON
  // ═══════════════════════════════════════════
  function initWhatsApp() {
    const btn = document.getElementById('whatsappFloat');
    if (!btn) return;

    // Pre-fill message with current page
    const pageTitle = document.title;
    const pageUrl = window.location.href;
    const message = 'Hi Funny Excursions! I found your website and I have a question about: ' + pageTitle;
    btn.href = 'https://wa.me/212632902094?text=' + encodeURIComponent(message);
  }
  initWhatsApp();

  // ═══════════════════════════════════════════
  // 7. TESTIMONIALS SLIDER
  // ═══════════════════════════════════════════
  function initTestimonialSlider() {
    const slider = document.querySelector('.test-slider');
    if (!slider) return;

    const track = slider.querySelector('.test-slider-track');
    const slides = slider.querySelectorAll('.test-slide');
    const dots = slider.querySelectorAll('.test-slider-dot');
    const prevBtn = slider.querySelector('.test-slider-arrow.prev');
    const nextBtn = slider.querySelector('.test-slider-arrow.next');

    if (!track || slides.length === 0) return;

    let currentSlide = 0;
    const totalSlides = slides.length;

    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;

      currentSlide = index;
      track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

      dots.forEach(function(dot, i) {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    if (dots.length > 0) {
      dots.forEach(function(dot, i) {
        dot.addEventListener('click', function() {
          goToSlide(i);
        });
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function() {
        goToSlide(currentSlide - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        goToSlide(currentSlide + 1);
      });
    }

    // Auto-play
    let autoplay = setInterval(function() {
      goToSlide(currentSlide + 1);
    }, 6000);

    // Pause on hover
    slider.addEventListener('mouseenter', function() {
      clearInterval(autoplay);
    });

    slider.addEventListener('mouseleave', function() {
      autoplay = setInterval(function() {
        goToSlide(currentSlide + 1);
      }, 6000);
    });
  }
  initTestimonialSlider();

  // ═══════════════════════════════════════════
  // 8. MULTI-STEP FORM
  // ═══════════════════════════════════════════
  function initMultiStepForm() {
    const form = document.getElementById('multiStepForm');
    if (!form) return;

    const steps = form.querySelectorAll('.step-form-step');
    const dots = form.querySelectorAll('.step-dot');
    const lines = form.querySelectorAll('.step-line');
    const prevBtn = form.querySelector('.step-btn-prev');
    const nextBtn = form.querySelector('.step-btn-next');
    const submitBtn = form.querySelector('.step-btn-submit');

    if (steps.length === 0) return;

    let currentStep = 0;
    const totalSteps = steps.length;

    function showStep(index) {
      steps.forEach(function(step, i) {
        step.classList.toggle('active', i === index);
      });

      dots.forEach(function(dot, i) {
        dot.classList.remove('active', 'completed');
        if (i < index) {
          dot.classList.add('completed');
          dot.innerHTML = '✓';
        } else if (i === index) {
          dot.classList.add('active');
          dot.innerHTML = (i + 1);
        } else {
          dot.innerHTML = (i + 1);
        }
      });

      lines.forEach(function(line, i) {
        line.classList.toggle('completed', i < index);
      });

      // Show/hide buttons
      if (prevBtn) {
        prevBtn.style.display = index === 0 ? 'none' : 'inline-flex';
      }
      if (nextBtn) {
        nextBtn.style.display = index === totalSteps - 1 ? 'none' : 'inline-flex';
      }
      if (submitBtn) {
        submitBtn.style.display = index === totalSteps - 1 ? 'inline-flex' : 'none';
      }
    }

    function validateStep(index) {
      const step = steps[index];
      const requiredFields = step.querySelectorAll('[required]');
      let valid = true;

      requiredFields.forEach(function(field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#ef4444';
          field.addEventListener('input', function() {
            this.style.borderColor = '';
          }, { once: true });
        }
      });

      return valid;
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        if (validateStep(currentStep)) {
          currentStep++;
          showStep(currentStep);
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function() {
        currentStep--;
        showStep(currentStep);
      });
    }

    // Initialize
    showStep(0);
  }
  initMultiStepForm();

  // ═══════════════════════════════════════════
  // 9. KEYBOARD ACCESSIBILITY for clickable cards
  // ═══════════════════════════════════════════
  document.querySelectorAll('.dest-card[role="button"], .act-card[role="button"], .tour-card[role="button"], .tour-row[role="button"]').forEach(function(card) {
    card.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  // ═══════════════════════════════════════════
  // 10. MODAL FOCUS TRAP
  // ═══════════════════════════════════════════
  const destModal = document.getElementById('destModal');
  let lastFocusedElement = null;

  if (destModal) {
    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          if (destModal.classList.contains('active')) {
            lastFocusedElement = document.activeElement;
            trapFocus(destModal);
          } else if (lastFocusedElement) {
            lastFocusedElement.focus();
          }
        }
      });
    });
    observer.observe(destModal, { attributes: true });
  }

  function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'a[href], button, textarea, input[type="text"], input[type="email"], input[type="tel"], input[type="number"], input[type="date"], select, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    if (firstFocusable) firstFocusable.focus();

    element.addEventListener('keydown', function(e) {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    });
  }

  // ═══════════════════════════════════════════
  // 11. COOKIE CONSENT BANNER
  // ═══════════════════════════════════════════
  function initCookieBanner() {
    if (localStorage.getItem('cookiesAccepted')) return;

    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.innerHTML = `
      <p>We use cookies to improve your experience. By continuing, you agree to our use of cookies. <a href="privacy.html">Learn more</a>.</p>
      <button class="btn btn-purple" id="acceptCookies">Accept</button>
    `;
    document.body.appendChild(banner);

    setTimeout(function() {
      banner.classList.add('show');
    }, 500);

    document.getElementById('acceptCookies').addEventListener('click', function() {
      localStorage.setItem('cookiesAccepted', 'true');
      banner.classList.remove('show');
      setTimeout(function() { banner.remove(); }, 300);
    });
  }
  initCookieBanner();

  // ═══════════════════════════════════════════
  // 12. SMOOTH SCROLL for anchor links
  // ═══════════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ═══════════════════════════════════════════
  // 13. HERO PARALLAX EFFECT (subtle)
  // ═══════════════════════════════════════════
  function initHeroParallax() {
    const hero = document.querySelector('.hero-new');
    const traveller = document.querySelector('.hero-traveller');
    if (!hero || !traveller) return;

    window.addEventListener('scroll', function() {
      const scrolled = window.scrollY;
      if (scrolled < 600) {
        traveller.style.transform = 'translateY(' + (scrolled * 0.1) + 'px)';
      }
    });
  }
  initHeroParallax();


  // ═══════════════════════════════════════════
  // NEWSLETTER SIGNUP
  // ═══════════════════════════════════════════
  function initNewsletter() {
    const forms = document.querySelectorAll('.newsletter-form');
    forms.forEach(function(form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const email = input.value.trim();
        const btn = form.querySelector('button[type="submit"]');
        const box = form.closest('.newsletter-box');
        const success = box.querySelector('.newsletter-success');

        if (!email || !email.includes('@')) {
          input.style.borderColor = '#ef4444';
          input.addEventListener('input', function() {
            this.style.borderColor = '';
          }, { once: true });
          return;
        }

        // Show loading state
        const originalText = btn.textContent;
        btn.textContent = 'Subscribing...';
        btn.disabled = true;

        // Simulate submission (replace with real API later)
        setTimeout(function() {
          // Store in localStorage so we remember they subscribed
          try {
            var subs = JSON.parse(localStorage.getItem('fe_newsletter') || '[]');
            subs.push({ email: email, date: new Date().toISOString() });
            localStorage.setItem('fe_newsletter', JSON.stringify(subs));
          } catch(err) {}

          form.style.display = 'none';
          if (success) success.style.display = 'block';
        }, 1200);
      });
    });
  }
  initNewsletter();

  })();
