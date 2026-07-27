/* ==========================================================================
   ASCENDER ENGINEERING — Main JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollAnimations();
  initStickyNav();
  initContactForm();
  initActiveNavLink();
});

/* --------------------------------------------------------------------------
   Mobile Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');
  const body = document.body;

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.contains('open');
    menu.classList.toggle('open');
    body.style.overflow = isOpen ? '' : 'hidden';

    // Update icon
    const icon = toggle.querySelector('.material-symbols-outlined');
    if (icon) {
      icon.textContent = isOpen ? 'menu' : 'close';
    }
  });

  // Close menu when clicking a link
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      body.style.overflow = '';
      const icon = toggle.querySelector('.material-symbols-outlined');
      if (icon) icon.textContent = 'menu';
    });
  });
}

/* --------------------------------------------------------------------------
   Sticky Nav Shadow on Scroll
   -------------------------------------------------------------------------- */
function initStickyNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 10) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

/* --------------------------------------------------------------------------
   Scroll-Triggered Entrance Animations
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (animatedElements.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  animatedElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Active Nav Link Highlighting
   -------------------------------------------------------------------------- */
function initActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navMap = {
    'index.html': 'Systems',
    '': 'Systems',
    'services.html': 'Services',
    'about.html': 'About',
    'contact.html': 'Contact'
  };

  const activeLabel = navMap[currentPage];
  if (!activeLabel) return;

  // Desktop nav links
  document.querySelectorAll('.nav__link').forEach(link => {
    link.classList.remove('nav__link--active');
    if (link.textContent.trim() === activeLabel) {
      link.classList.add('nav__link--active');
    }
  });

  // Mobile nav links
  document.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.classList.remove('mobile-menu__link--active');
    if (link.textContent.trim() === activeLabel) {
      link.classList.add('mobile-menu__link--active');
    }
  });
}

/* --------------------------------------------------------------------------
   Contact Form Validation
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset errors
    form.querySelectorAll('.form-input').forEach(input => {
      input.classList.remove('error');
    });
    form.querySelectorAll('.form-error').forEach(err => {
      err.style.display = 'none';
    });

    // Validate required fields
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const details = form.querySelector('#details');

    if (name && !name.value.trim()) {
      showError(name, 'Full name is required.');
      isValid = false;
    }

    if (email) {
      if (!email.value.trim()) {
        showError(email, 'Email address is required.');
        isValid = false;
      } else if (!isValidEmail(email.value.trim())) {
        showError(email, 'Please enter a valid email address.');
        isValid = false;
      }
    }

    if (details && !details.value.trim()) {
      showError(details, 'Project specifications are required.');
      isValid = false;
    }

    if (isValid) {
      // Show success state
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px">check_circle</span> Inquiry Submitted';
        submitBtn.style.backgroundColor = '#059669';
        submitBtn.disabled = true;

        setTimeout(() => {
          form.reset();
          submitBtn.innerHTML = originalHTML;
          submitBtn.style.backgroundColor = '';
          submitBtn.disabled = false;
        }, 3000);
      }
    }
  });

  // Real-time validation on blur
  form.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('blur', () => {
      if (input.classList.contains('error') && input.value.trim()) {
        input.classList.remove('error');
        const errorEl = input.parentElement.querySelector('.form-error');
        if (errorEl) errorEl.style.display = 'none';
      }
    });

    input.addEventListener('focus', () => {
      input.classList.remove('error');
      const errorEl = input.parentElement.querySelector('.form-error');
      if (errorEl) errorEl.style.display = 'none';
    });
  });
}

function showError(input, message) {
  input.classList.add('error');
  let errorEl = input.parentElement.querySelector('.form-error');
  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'form-error';
    input.parentElement.appendChild(errorEl);
  }
  errorEl.textContent = message;
  errorEl.style.display = 'block';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
