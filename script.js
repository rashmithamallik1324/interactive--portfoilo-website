/* ==================================================
   script.js – Rashmitha's Portfolio Website
   External JavaScript | TDA Task 1
   ================================================== */

/* --------------------------------------------------
   1. Dark / Light Mode Toggle
   - Reads preference from localStorage on load
   - Falls back to OS preference (prefers-color-scheme)
   - Saves choice to localStorage on toggle
   -------------------------------------------------- */

/**
 * Applies the saved (or OS-preferred) theme on first load
 * and wires up the toggle button.
 */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const icon = themeToggle.querySelector('i');

  // Reusable helper – updates the icon to match the current theme
  function updateIcon(isDark) {
    if (isDark) {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    } else {
      icon.classList.remove('fa-sun');
      icon.classList.add('fa-moon');
    }
  }

  // Determine the starting theme
  let savedTheme = localStorage.getItem('theme');
  if (!savedTheme) {
    savedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark-mode');
  }
  updateIcon(document.documentElement.classList.contains('dark-mode'));

  // Toggle on click
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark-mode');
    const isDark = document.documentElement.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateIcon(isDark);
  });
}

/* --------------------------------------------------
   2. Contact Form Validation
   - Real-time inline error messages per field
   - Full validation on submit
   - Shows a success / failure toast notification
   -------------------------------------------------- */

/**
 * Displays an error message below a form field.
 * @param {HTMLElement} input  – the input element
 * @param {string}      msg    – the error text (pass '' to clear)
 */
function setFieldError(input, msg) {
  // Find or create the sibling error span
  let errorEl = input.parentElement.querySelector('.field-error');
  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'field-error';
    input.parentElement.appendChild(errorEl);
  }

  if (msg) {
    errorEl.textContent = msg;
    errorEl.style.display = 'block';
    input.classList.add('input-error');
  } else {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
    input.classList.remove('input-error');
  }
}

/**
 * Validates a single field and returns true if it passes.
 * @param {HTMLInputElement|HTMLTextAreaElement} field
 * @returns {boolean}
 */
function validateField(field) {
  const value = field.value.trim();

  if (field.id === 'name') {
    if (value.length === 0) {
      setFieldError(field, 'Full name is required.');
      return false;
    }
    if (value.length < 2) {
      setFieldError(field, 'Name must be at least 2 characters.');
      return false;
    }
  }

  if (field.id === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.length === 0) {
      setFieldError(field, 'Email address is required.');
      return false;
    }
    if (!emailRegex.test(value)) {
      setFieldError(field, 'Please enter a valid email address.');
      return false;
    }
  }

  if (field.id === 'message') {
    if (value.length === 0) {
      setFieldError(field, 'Message is required.');
      return false;
    }
    if (value.length < 10) {
      setFieldError(field, 'Message must be at least 10 characters.');
      return false;
    }
  }

  setFieldError(field, '');
  return true;
}

/**
 * Shows a toast notification at the top-right of the screen.
 * @param {string}  message
 * @param {'success'|'error'} type
 */
function showToast(message, type = 'success') {
  // Remove any existing toast first
  const existing = document.getElementById('toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toast-notification';
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => toast.classList.add('toast-visible'));

  // Auto-dismiss after 4 s
  setTimeout(() => {
    toast.classList.remove('toast-visible');
    toast.addEventListener('transitionend', () => toast.remove());
  }, 4000);
}

/**
 * Wires up real-time validation and submit handling for the contact form.
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = form.querySelectorAll('input, textarea');

  // Real-time validation on blur (when user leaves a field)
  fields.forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      // Clear error as soon as user starts correcting
      if (field.classList.contains('input-error')) {
        validateField(field);
      }
    });
  });

  // Submit handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    let isValid = true;
    fields.forEach(field => {
      if (!validateField(field)) isValid = false;
    });

    if (!isValid) {
      showToast('Please fix the errors above before sending.', 'error');
      return;
    }

    // Simulate a successful send (replace with fetch() in production)
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(() => {
      showToast('Message sent successfully! I\'ll get back to you soon. 🎉', 'success');
      form.reset();
      fields.forEach(f => setFieldError(f, ''));
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }, 1200);
  });
}

/* --------------------------------------------------
   3. Scroll-triggered Animations (Intersection Observer)
   - Fades in sections, skill cards, and project cards
     as they enter the viewport.
   -------------------------------------------------- */

/**
 * Adds a CSS class to elements when they scroll into view.
 */
function initScrollAnimations() {
  const targets = document.querySelectorAll(
    '.skill-card, .project-card, .section-title, .contact-container, .hero-text, .hero-image'
  );

  // Start hidden
  targets.forEach(el => el.classList.add('scroll-hidden'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('scroll-hidden');
          entry.target.classList.add('scroll-visible');
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach(el => observer.observe(el));
}

/* --------------------------------------------------
   4. Animated Skill Bars
   - Progress bars animate from 0% to their target width
     when the Skills section scrolls into view.
   -------------------------------------------------- */

/**
 * Animates the skill progress bars when they come into view.
 */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-progress');

  // Save target widths then reset to 0
  bars.forEach(bar => {
    bar.dataset.target = bar.style.width;
    bar.style.width = '0%';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          // Small delay makes the animation feel intentional
          setTimeout(() => {
            bar.style.transition = 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
            bar.style.width = bar.dataset.target;
          }, 200);
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => observer.observe(bar));
}

/* --------------------------------------------------
   5. Back-to-Top Button
   - Appears after the user scrolls down 400 px.
   - Smooth-scrolls back to the top on click.
   -------------------------------------------------- */

/**
 * Creates and controls the back-to-top button.
 */
function initBackToTop() {
  // Create the button dynamically so the HTML stays clean
  const btn = document.createElement('button');
  btn.id = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------
   6. Active Navigation Link Highlighting
   - Watches each section and marks the matching nav
     link as .active while that section is in view.
   -------------------------------------------------- */

/**
 * Highlights the nav link for the currently visible section.
 */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.remove('active'));
          const active = document.querySelector(
            `nav a[href="#${entry.target.id}"]`
          );
          if (active) active.classList.add('active');
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(sec => observer.observe(sec));
}

/* --------------------------------------------------
   7. Hamburger / Mobile Navigation
   - Shows a slide-down mobile menu on small screens.
   - Closes when a link is clicked.
   -------------------------------------------------- */

/**
 * Adds a hamburger button and toggles the mobile nav menu.
 */
function initMobileNav() {
  const header = document.querySelector('header .nav-container');
  const navUl  = document.querySelector('nav ul');
  if (!header || !navUl) return;

  // Create hamburger button
  const hamburger = document.createElement('button');
  hamburger.id = 'hamburger';
  hamburger.setAttribute('aria-label', 'Open navigation menu');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  header.appendChild(hamburger);

  hamburger.addEventListener('click', () => {
    const isOpen = navUl.classList.toggle('mobile-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.innerHTML = isOpen
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  // Close menu when any nav link is clicked
  navUl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navUl.classList.remove('mobile-open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

/* --------------------------------------------------
   8. Typing / Typewriter Effect  (Hero subtitle)
   - Cycles through an array of roles, typing them out
     and deleting them in a loop.
   -------------------------------------------------- */

/**
 * Runs a typewriter animation on the hero subtitle element.
 */
function initTypingEffect() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const roles = [
    'Web Developer',
    'UI/UX Enthusiast',
    'Frontend Craftsperson',
    'Creative Coder',
  ];
  let roleIndex  = 0;
  let charIndex  = 0;
  let isDeleting = false;

  function tick() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      el.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentRole.length) {
        // Pause before deleting
        isDeleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      el.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
      }
    }

    const speed = isDeleting ? 60 : 100;
    setTimeout(tick, speed);
  }

  tick();
}

/* --------------------------------------------------
   9. Sticky Header Shadow on Scroll
   -------------------------------------------------- */

/**
 * Adds a subtle shadow to the header when the page is scrolled.
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });
}

/* --------------------------------------------------
   10. Initialise Everything on DOMContentLoaded
   -------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initContactForm();
  initScrollAnimations();
  initSkillBars();
  initBackToTop();
  initActiveNav();
  initMobileNav();
  initTypingEffect();
  initHeaderScroll();
});
