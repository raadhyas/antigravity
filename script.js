/* ==========================================================================
   Raadhyas / Swathi Portfolio Interactive Script
   Pure Vanilla JavaScript (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initMobileNavigation();
  initSmoothScrollingAndSpy();
  initTypingAnimation();
  initScrollRevealAndSkills();
  initProjectModal();
  initInteractiveButtons();
  initContactFormValidation();
  initBackToTop();
});

/* --------------------------------------------------------------------------
   1. Dynamic Copyright Year
   -------------------------------------------------------------------------- */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu a');

  if (!navToggle || !navMenu) return;

  const setMenuOpen = (isOpen) => {
    navMenu.classList.toggle('open', isOpen);
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  };

  navToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isCurrentlyOpen = navMenu.classList.contains('open');
    setMenuOpen(!isCurrentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('click', (event) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Smooth Scrolling, Sticky Header & Active Section Tracking
   -------------------------------------------------------------------------- */
function initSmoothScrollingAndSpy() {
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const scrollToTarget = (selector) => {
    const target = document.querySelector(selector);
    if (!target) return;

    const headerOffset = header ? header.offsetHeight : 76;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset + 4;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth'
    });
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        scrollToTarget(href);
      }
    });
  });

  const updateScrollState = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }

    const scrollPosition = window.scrollY + (header ? header.offsetHeight : 76) + 120;
    let activeId = 'home';

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('active', matches);
    });
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
}

/* --------------------------------------------------------------------------
   4. Typing Animation for Developer Titles
   -------------------------------------------------------------------------- */
function initTypingAnimation() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const titles = [
    'HTML5 Specialist',
    'Frontend Developer',
    'Responsive Web Designer',
    'UI Architect'
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    typingElement.textContent = titles[0];
    return;
  }

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const currentTitle = titles[titleIndex];

    if (!isDeleting) {
      charIndex += 1;
      typingElement.textContent = currentTitle.slice(0, charIndex);

      if (charIndex === currentTitle.length) {
        isDeleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 75);
    } else {
      charIndex -= 1;
      typingElement.textContent = currentTitle.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 42);
    }
  };

  setTimeout(tick, 450);
}

/* --------------------------------------------------------------------------
   5. Scroll Reveal & Animated Skill Progress Bars
   -------------------------------------------------------------------------- */
function initScrollRevealAndSkills() {
  const revealItems = document.querySelectorAll('.reveal');
  const skillRows = document.querySelectorAll('.skill-row');

  const animateSkillRow = (row) => {
    if (row.dataset.animated === 'true') return;
    row.dataset.animated = 'true';

    const target = Number(row.dataset.skill) || 0;
    const progressFill = row.querySelector('.progress-fill');
    const percentLabel = row.querySelector('.skill-percent');

    if (progressFill) {
      requestAnimationFrame(() => {
        progressFill.style.width = `${target}%`;
      });
    }

    if (percentLabel) {
      const duration = 900;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const value = Math.round(eased * target);
        percentLabel.textContent = `${value}%`;
        if (elapsed < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    }
  };

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('visible'));
    skillRows.forEach(animateSkillRow);
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        if (entry.target.classList.contains('skill-row')) {
          animateSkillRow(entry.target);
        }

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -24px 0px' }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

/* --------------------------------------------------------------------------
   6. Interactive Project Details Modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalGithubLink = document.getElementById('modal-github-link');
  const closeTriggers = [
    document.getElementById('modal-close'),
    document.getElementById('modal-close-btn')
  ].filter(Boolean);

  if (!modal) return;

  const projectDetails = {
    flowershop: {
      category: 'Featured Storefront',
      title: 'Flower Shop Website',
      description:
        'A responsive floral boutique storefront built with semantic HTML5, modern CSS3, and interactive JavaScript for browsing bouquets, seasonal collections, and placing custom orders.',
      highlights: [
        'Semantic HTML5 structure with accessible product and collection cards',
        'Category filtering for occasions, seasonal blooms, and custom arrangements',
        'Responsive storefront layout tested across mobile, tablet, and desktop'
      ],
      github: 'https://github.com/raadhyas/flower-shop-website'
    },
    portfolio: {
      category: 'Personal Brand',
      title: 'Portfolio Website',
      description:
        'A dark-themed developer portfolio built from scratch with pure HTML5, CSS3, and JavaScript to showcase projects, skills, and services.',
      highlights: [
        'Architectural responsive layout across mobile, tablet, and desktop',
        'Scroll reveal animations and animated skill progress bars',
        'Typing animation, project details modal, and client-side form validation'
      ],
      github: 'https://github.com/raadhyas/portfolio-website'
    },
    ecommerce: {
      category: 'Full Storefront',
      title: 'E-Commerce Website',
      description:
        'A responsive online shopping storefront designed for fast product discovery, category filtering, and shopping cart management.',
      highlights: [
        'Dynamic product catalog with search and category filtering',
        'Cart drawer with live subtotal, tax, and quantity updates',
        'Persistent cart state saved to browser localStorage'
      ],
      github: 'https://github.com/raadhyas/ecommerce-storefront'
    },
    calculator: {
      category: 'Web Utility',
      title: 'Calculator Application',
      description:
        'An accessible calculator web app built with CSS Grid and modular JavaScript for accurate arithmetic operations.',
      highlights: [
        'Full keyboard support (digits, operators, Enter, Backspace, Escape)',
        'Chained operation handling and floating-point precision rounding',
        'Recent calculation history panel with quick recall'
      ],
      github: 'https://github.com/raadhyas/calculator-app'
    },
    weather: {
      category: 'API Dashboard',
      title: 'Weather Application',
      description:
        'A clean forecast dashboard that fetches live meteorological data and presents current conditions alongside a 5-day outlook.',
      highlights: [
        'Async Fetch API integration with loading states and clear error direction',
        'Celsius / Fahrenheit unit toggle and recent city quick-select chips',
        'Humidity, wind speed, visibility, and dynamic sky condition indicators'
      ],
      github: 'https://github.com/raadhyas/weather-application'
    }
  };

  let lastFocusedTrigger = null;

  const openModal = (projectKey, triggerEl) => {
    const data = projectDetails[projectKey];
    if (!data) return;

    lastFocusedTrigger = triggerEl;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalGithubLink.href = data.github;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-close')?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  };

  document.querySelectorAll('.project-preview-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.project, btn);
    });
  });

  closeTriggers.forEach((btn) => btn.addEventListener('click', closeModal));

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   7. Interactive Buttons (Download CV, Hire me, Services CTA, Copy email)
   -------------------------------------------------------------------------- */
function initInteractiveButtons() {
  const downloadCvBtn = document.getElementById('download-cv-btn');
  const hireMeBtn = document.getElementById('hire-me-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const serviceButtons = document.querySelectorAll('.service-cta');

  const nameInput = document.getElementById('name');
  const subjectInput = document.getElementById('subject');

  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', () => {
      const cvContent = [
        'SWATHI — HTML DEVELOPER | RAADHYAS',
        '==================================================',
        'Brand: Raadhyas',
        'Email: swathi@raadhyas.dev',
        'GitHub: https://github.com/raadhyas',
        'LinkedIn: https://linkedin.com/in/swathi-raadhyas',
        '',
        'SUMMARY',
        'HTML Developer with 5+ years of experience, 200+ projects built,',
        'and 5 professional web development certifications. Focused on semantic HTML5,',
        'CSS3 architecture, responsive layouts, and accessible interfaces.',
        '',
        'EDUCATION & CERTIFICATIONS',
        '- B.Tech in Information Technology (IT)',
        '- 5 Web Development Certifications',
        '',
        'TECHNICAL SKILLS',
        '- Core Web: HTML (95%), CSS (92%), JavaScript (90%), React (85%)',
        '- Programming: Python (80%), Java (78%)',
        '',
        'FEATURED PROJECTS',
        '- Flower Shop Website (HTML5, CSS3, JavaScript, Responsive UI)',
        '- Portfolio Website (HTML5, CSS3, JavaScript)',
        '- E-Commerce Website (HTML5, CSS Grid, JavaScript)',
        '- Calculator Application (HTML5, CSS Grid, JavaScript)',
        '- Weather Application (JavaScript, REST API, CSS3)'
      ].join('\n');

      const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Swathi_Raadhyas_CV.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast('CV downloaded (Swathi_Raadhyas_CV.txt)');
    });
  }

  if (hireMeBtn) {
    hireMeBtn.addEventListener('click', () => {
      if (subjectInput && !subjectInput.value.trim()) {
        subjectInput.value = 'HTML Developer Opportunity';
      }
      setTimeout(() => nameInput?.focus({ preventScroll: true }), 500);
    });
  }

  serviceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceTopic = btn.dataset.service || 'Service Inquiry';
      const contactSection = document.getElementById('contact');
      const header = document.getElementById('header');

      if (contactSection) {
        const offset = header ? header.offsetHeight : 76;
        window.scrollTo({
          top: contactSection.getBoundingClientRect().top + window.scrollY - offset + 4,
          behavior: 'smooth'
        });
      }

      if (subjectInput) {
        subjectInput.value = serviceTopic;
        subjectInput.dispatchEvent(new Event('input'));
      }

      showToast(`Subject set to ${serviceTopic}`);
      setTimeout(() => nameInput?.focus({ preventScroll: true }), 500);
    });
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'swathi@raadhyas.dev';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied';
        showToast('Email copied to clipboard');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy email';
        }, 2000);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }
}

/* --------------------------------------------------------------------------
   8. Contact Form Validation
   -------------------------------------------------------------------------- */
function initContactFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById('name'),
      errorEl: document.getElementById('name-error'),
      validate: (value) => {
        if (!value) return 'Enter your full name.';
        if (value.length < 2) return 'Enter at least 2 characters for your name.';
        return '';
      }
    },
    email: {
      input: document.getElementById('email'),
      errorEl: document.getElementById('email-error'),
      validate: (value) => {
        if (!value) return 'Enter your email address.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(value)) return 'Enter a valid email address (for example, name@domain.com).';
        return '';
      }
    },
    subject: {
      input: document.getElementById('subject'),
      errorEl: document.getElementById('subject-error'),
      validate: (value) => {
        if (!value) return 'Enter a subject for your message.';
        if (value.length < 3) return 'Enter at least 3 characters for the subject.';
        return '';
      }
    },
    message: {
      input: document.getElementById('message'),
      errorEl: document.getElementById('message-error'),
      validate: (value) => {
        if (!value) return 'Write a short message before sending.';
        if (value.length < 10) return 'Write at least 10 characters in your message.';
        return '';
      }
    }
  };

  const formStatus = document.getElementById('form-status');

  const validateField = (key) => {
    const field = fields[key];
    if (!field || !field.input) return true;

    const value = field.input.value.trim();
    const errorMsg = field.validate(value);
    const group = field.input.closest('.form-group');

    if (field.errorEl) {
      field.errorEl.textContent = errorMsg;
    }

    if (group) {
      group.classList.toggle('invalid', Boolean(errorMsg));
      group.classList.toggle('valid', !errorMsg && value.length > 0);
    }

    field.input.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
    return !errorMsg;
  };

  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;
    if (!input) return;

    input.addEventListener('blur', () => validateField(key));
    input.addEventListener('input', () => {
      if (input.closest('.form-group')?.classList.contains('invalid')) {
        validateField(key);
      }
      if (formStatus && formStatus.classList.contains('error')) {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map((key) => validateField(key));
    const isFormValid = results.every(Boolean);

    if (!isFormValid) {
      if (formStatus) {
        formStatus.textContent = 'Check the highlighted fields and try sending again.';
        formStatus.className = 'form-status error';
      }
      const firstInvalid = form.querySelector('.form-group.invalid input, .form-group.invalid textarea');
      firstInvalid?.focus();
      return;
    }

    const senderName = fields.name.input.value.trim();
    form.reset();

    Object.values(fields).forEach(({ input, errorEl }) => {
      const group = input?.closest('.form-group');
      group?.classList.remove('valid', 'invalid');
      input?.setAttribute('aria-invalid', 'false');
      if (errorEl) errorEl.textContent = '';
    });

    if (formStatus) {
      formStatus.textContent = `Message sent for ${senderName}. Swathi will reply at swathi@raadhyas.dev.`;
      formStatus.className = 'form-status success';
    }

    showToast('Message sent');
  });
}

/* --------------------------------------------------------------------------
   9. Back to Top Functionality
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --------------------------------------------------------------------------
   10. Toast Notification Helper
   -------------------------------------------------------------------------- */
let toastTimeoutId;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
