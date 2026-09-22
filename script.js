/* ═══════════════════════════════════════════════════════════════════
   PORTFOLIO JAVASCRIPT ENGINE — ALL CLICKS & CONTROLS ACTIVE
   ═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── 1. THEME TOGGLE ─────────────────────────────────────────── */
  const THEME_KEY = 'sp_portfolio_theme';
  const themeToggle = document.getElementById('themeToggle');

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  /* ── ULTRA-FAST MOBILE-READY PRELOADER ───────────────────────── */
  let preloaderDismissed = false;

  function dismissPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;

    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    // Display animation briefly before triggering fade-out
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => {
        preloader.style.display = 'none';
        preloader.remove();
      }, 500);
    }, 700);
  }

  // Fire immediately when DOM is ready without waiting for heavy external assets
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', dismissPreloader);
  } else {
    dismissPreloader();
  }

  // Fallback safety timeout capped at 1.5 seconds
  setTimeout(dismissPreloader, 1500);

  /* ── A. TYPEWRITER EFFECT ───────────────────────────────────── */
  const typewriterElement = document.getElementById('typewriterText');
  if (typewriterElement) {
    const roles = [
      'Creative Web Developer',
      'UI & Graphic Designer',
      'Full-Stack Enthusiast',
      'Problem Solver'
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function typeLoop() {
      const currentRole = roles[roleIdx];

      if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
      } else {
        typewriterElement.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
      }

      let typingSpeed = isDeleting ? 45 : 85;

      if (!isDeleting && charIdx === currentRole.length) {
        typingSpeed = 1800; // Pause at end of text
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingSpeed = 400; // Pause before typing next role
      }

      setTimeout(typeLoop, typingSpeed);
    }

    typeLoop();
  }

  /* ── B. INTERSECTION OBSERVER (SCROLL REVEAL) ──────────────── */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Trigger animation once
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: Display elements directly if unsupported
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  /* ── C. SCROLL TO TOP CONTROLLER ────────────────────────────── */
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('show-scroll');
      } else {
        scrollTopBtn.classList.remove('show-scroll');
      }
    }, { passive: true });

    scrollTopBtn.onclick = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);

    if (themeToggle) {
      const icon = themeToggle.querySelector('i');
      if (icon) {
        icon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
      }
    }
  }

  applyTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.onclick = function () {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    };
  }

  /* ── 2. MOBILE NAVIGATION TOGGLE ────────────────────────────── */
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navLinksList = document.getElementById('navLinks');

  if (mobileToggle && navLinksList) {
    mobileToggle.onclick = function (e) {
      e.stopPropagation();
      const isOpen = navLinksList.classList.toggle('active-mobile');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
      }
    };

    navLinksList.querySelectorAll('a').forEach((link) => {
      link.onclick = function () {
        navLinksList.classList.remove('active-mobile');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'bi bi-list';
      };
    });

    document.onclick = function (e) {
      if (!navLinksList.contains(e.target) && !mobileToggle.contains(e.target)) {
        navLinksList.classList.remove('active-mobile');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'bi bi-list';
      }
    };
  }

  /* ── 3. SMOOTH SCROLL FOR ALL ANCHOR LINKS ───────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.onclick = function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
  });

  /* ── 4. SCROLL WATCHER FOR ACTIVE NAV LINKS ─────────────────── */
  const navItems = document.querySelectorAll('.nav-links .nav-item');
  const sections = document.querySelectorAll('section[id]');

  function onScrollSpy() {
    const scrollPos = window.scrollY + 160;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', onScrollSpy, { passive: true });
  onScrollSpy();

  /* ── 5. CONTACT FORM (VALIDATION, XSS SHIELD & STATUS ALERT) ── */
  const contactForm = document.getElementById('contactForm');
  const statusBox = document.getElementById('formStatusBox');

  // Helper: Live status alert display
  function setFormStatus(message, type = 'info') {
    if (!statusBox) return;

    if (!message) {
      statusBox.style.display = 'none';
      statusBox.innerHTML = '';
      return;
    }

    const colorScheme = {
      info: { bg: 'rgba(245, 197, 122, 0.12)', border: 'rgba(245, 197, 122, 0.4)', text: '#f5c57a', icon: 'bi-hourglass-split' },
      success: { bg: 'rgba(34, 197, 94, 0.15)', border: 'rgba(34, 197, 94, 0.35)', text: '#4ade80', icon: 'bi-check-circle-fill' },
      error: { bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.35)', text: '#f87171', icon: 'bi-exclamation-triangle-fill' }
    };

    const cfg = colorScheme[type] || colorScheme.info;

    statusBox.style.cssText = `
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      border-radius: 10px;
      font-size: 0.86rem;
      font-weight: 500;
      background: ${cfg.bg};
      border: 1px solid ${cfg.border};
      color: ${cfg.text};
      transition: all 0.3s ease;
    `;

    statusBox.innerHTML = `<i class="bi ${cfg.icon}"></i> <span>${message}</span>`;
  }

  // Helper: Strip HTML tags and event handler injections
  function cleanInput(val) {
    if (!val) return '';
    return val
      .replace(/<[^>]*>?/gm, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+=/gi, '')
      .trim();
  }

  if (contactForm) {
    contactForm.onsubmit = async function (e) {
      e.preventDefault();

      const btn = this.querySelector('button[type="submit"]');
      const originalBtnText = btn.innerHTML;

      const nameInput = this.querySelector('input[name="name"]');
      const emailInput = this.querySelector('input[name="email"]');
      const messageInput = this.querySelector('textarea[name="message"]');

      // 1. Trim and sanitize all incoming field data
      const cleanedName = cleanInput(nameInput ? nameInput.value : '');
      const cleanedEmail = cleanInput(emailInput ? emailInput.value : '');
      const cleanedMessage = cleanInput(messageInput ? messageInput.value : '');

      // Reflect trimmed values back onto input fields
      if (nameInput) nameInput.value = cleanedName;
      if (emailInput) emailInput.value = cleanedEmail;
      if (messageInput) messageInput.value = cleanedMessage;

      // 2. Validate Name format (Alphabetic characters, spaces, and hyphens only)
      const nameRegex = /^[a-zA-Z\s.'-]{2,50}$/;
      if (!nameRegex.test(cleanedName)) {
        setFormStatus('Please enter a valid name (letters and spaces only, 2-50 chars).', 'error');
        if (nameInput) nameInput.focus();
        return;
      }

      // 3. Validate Message length
      if (cleanedMessage.length < 10) {
        setFormStatus('Please enter a message containing at least 10 characters.', 'error');
        if (messageInput) messageInput.focus();
        return;
      }

      // 4. Update UI to Verifying state
      setFormStatus('Verifying email deliverability with mail server...', 'info');
      btn.innerHTML = `<span>Verifying...</span> <i class="bi bi-arrow-repeat"></i>`;
      btn.style.pointerEvents = 'none';

      // 5. Query Mailboxlayer API for MX and SMTP validation
      const MAILBOXLAYER_API_KEY = '0897acc8f621fee2703ef9ec3a843788';

      try {
        const verifyRes = await fetch(
          `https://apilayer.net/api/check?access_key=${MAILBOXLAYER_API_KEY}&email=${encodeURIComponent(cleanedEmail)}&smtp=1&format=1`
        );

        if (verifyRes.ok) {
          const resData = await verifyRes.json();
          const hasMx = resData.mx_found === true;
          const isSmtpValid = resData.smtp_check === true;

          if (!hasMx || !isSmtpValid) {
            setFormStatus('This email address does not exist or cannot receive mail.', 'error');
            btn.innerHTML = originalBtnText;
            btn.style.pointerEvents = '';
            if (emailInput) emailInput.focus();
            return;
          }
        }
      } catch (err) {
        console.warn('Mailboxlayer verification bypass:', err);
      }

      // 6. Transmit payload to Formspree
      setFormStatus('Email verified. Transmitting your message...', 'info');
      btn.innerHTML = `<span>Sending...</span> <i class="bi bi-arrow-repeat"></i>`;

      const formData = new FormData(this);

      try {
        const res = await fetch(this.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });

        if (res.ok) {
          setFormStatus('Thank you! Your message has been transmitted successfully.', 'success');
          btn.innerHTML = `<span>Message Sent!</span> <i class="bi bi-check2"></i>`;
          this.reset();
        } else {
          throw new Error('Formspree transmission failed');
        }
      } catch (err) {
        setFormStatus('Failed to send message. Please contact directly via email.', 'error');
        btn.innerHTML = `<span>Failed</span> <i class="bi bi-exclamation-circle"></i>`;
      } finally {
        setTimeout(() => {
          btn.innerHTML = originalBtnText;
          btn.style.pointerEvents = '';
        }, 4000);
      }
    };
  }

  /* ── 6. DYNAMIC YEAR ────────────────────────────────────────── */
  const yearSpan = document.getElementById('footerYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
})();