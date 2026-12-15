/**
 * SHARU KHAN F K — Portfolio Interactive Scripts
 */
(() => {
  'use strict';

  const STORAGE_THEME_KEY = 'sharu_portfolio_theme';
  const RESUME_PATH = 'assets/Sharu_Khan_F_K_Resume.pdf';
  const CONTACT_EMAIL = 'sharukhan.f.k.2007@gmail.com';

  /* ------------------------------------------------------------------------
     1. Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('appToast');
  const toastBodyEl = document.getElementById('appToastBody');
  const toastInstance = toastEl && window.bootstrap
    ? new bootstrap.Toast(toastEl, { delay: 3800 })
    : null;

  function showToast(message) {
    if (!toastBodyEl || !toastInstance) return;
    toastBodyEl.textContent = message;
    toastInstance.show();
  }

  /* ------------------------------------------------------------------------
     2. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggle');

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme);
    } else {
      applyTheme('dark');
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem(STORAGE_THEME_KEY, next);
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Hero Typing Effect
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    const typedEl = document.getElementById('typedRole');
    if (!typedEl) return;

    const roles = [
      'Java Developer',
      'AI/ML Enthusiast',
      'Salesforce Developer',
      'Software Developer'
    ];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    function tick() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex = Math.max(0, charIndex - 1);
      } else {
        charIndex = Math.min(currentRole.length, charIndex + 1);
      }

      typedEl.textContent = currentRole.slice(0, charIndex);

      let delay = isDeleting ? 48 : 85;

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        delay = 1700;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 360;
      }

      window.setTimeout(tick, delay);
    }

    window.setTimeout(() => {
      isDeleting = true;
      tick();
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     4. Developer Code Card Tabs
     ------------------------------------------------------------------------ */
  function initCodeTabs() {
    const tabs = document.querySelectorAll('.code-tab');
    const panelJava = document.getElementById('codePanelJava');
    const panelJson = document.getElementById('codePanelJson');
    if (!tabs.length || !panelJava || !panelJson) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-code-tab');
        tabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        panelJava.classList.toggle('active', target === 'java');
        panelJson.classList.toggle('active', target === 'json');
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Scroll Spy, Header State, Progress Bar & Back-to-Top
     ------------------------------------------------------------------------ */
  function initScrollFeatures() {
    const header = document.getElementById('siteHeader');
    const progressBar = document.getElementById('scrollProgress');
    const backToTopBtn = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('#mainNavbar .nav-link');
    const sections = document.querySelectorAll('main section[id]');
    const navbarCollapseEl = document.getElementById('mainNavbar');

    // Close mobile menu when clicking a navigation link
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarCollapseEl && navbarCollapseEl.classList.contains('show') && window.bootstrap) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl);
          bsCollapse.hide();
        }
      });
    });

    function onScroll() {
      const scrollY = window.scrollY;

      if (header) {
        header.classList.toggle('scrolled', scrollY > 12);
      }

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollY > 360);
      }

      // Active navigation highlight
      const triggerLine = scrollY + 130;
      let activeId = 'home';

      sections.forEach((sec) => {
        if (triggerLine >= sec.offsetTop) {
          activeId = sec.id;
        }
      });

      if ((window.innerHeight + scrollY) >= document.documentElement.scrollHeight - 8) {
        activeId = 'contact';
      }

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${activeId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Subtle Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealEls.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Certifications Category Filter & Optional Links
     ------------------------------------------------------------------------ */
  function initCertifications() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const columns = document.querySelectorAll('.cert-category-col');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => b.classList.toggle('active', b === btn));

        columns.forEach((col) => {
          const matches = filter === 'all' || col.getAttribute('data-category') === filter;
          col.classList.toggle('d-none', !matches);
          if (matches) {
            col.classList.add('in-view');
          }
        });
      });
    });

    // Automatically activate "Verify" buttons when data-cert-url is populated
    document.querySelectorAll('.cert-item[data-cert-url]').forEach((item) => {
      const url = (item.getAttribute('data-cert-url') || '').trim();
      if (url) {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'cert-verify-link';
        link.innerHTML = 'View <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i>';
        item.appendChild(link);
      }
    });

    // Automatically activate GitHub repo buttons if data-repo-url is populated later
    document.querySelectorAll('.project-card[data-repo-url]').forEach((card) => {
      const repoUrl = (card.getAttribute('data-repo-url') || '').trim();
      const actionsContainer = card.querySelector('.project-actions');
      if (repoUrl && actionsContainer) {
        const repoBtn = document.createElement('a');
        repoBtn.href = repoUrl;
        repoBtn.target = '_blank';
        repoBtn.rel = 'noopener noreferrer';
        repoBtn.className = 'btn btn-outline-accent btn-sm';
        repoBtn.innerHTML = '<i class="bi bi-github me-2" aria-hidden="true"></i>View Repository';
        actionsContainer.appendChild(repoBtn);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Download Resume Handler
     ------------------------------------------------------------------------ */
  function initResumeDownload() {
    const downloadBtn = document.getElementById('downloadResumeBtn');
    if (!downloadBtn) return;

    downloadBtn.addEventListener('click', async (event) => {
      if (window.location.protocol === 'file:') {
        return; // Allow browser default anchor behavior on file://
      }

      event.preventDefault();
      try {
        const response = await fetch(RESUME_PATH, { method: 'HEAD' });
        if (response.ok) {
          const tempLink = document.createElement('a');
          tempLink.href = RESUME_PATH;
          tempLink.download = 'Sharu_Khan_F_K_Resume.pdf';
          document.body.appendChild(tempLink);
          tempLink.click();
          tempLink.remove();
          showToast('Downloading resume...');
        } else {
          showToast('Resume PDF not found yet. Add Sharu_Khan_F_K_Resume.pdf inside the assets/ folder.');
        }
      } catch {
        showToast('Add Sharu_Khan_F_K_Resume.pdf inside the assets/ folder to enable download.');
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Copy Email & Mailto Composer Form
     ------------------------------------------------------------------------ */
  function initContact() {
    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(CONTACT_EMAIL);
          showToast(`Email copied: ${CONTACT_EMAIL}`);
        } catch {
          showToast(`Email: ${CONTACT_EMAIL}`);
        }
      });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('senderName').value.trim();
        const email = document.getElementById('senderEmail').value.trim();
        const subject = document.getElementById('emailSubject').value.trim();
        const message = document.getElementById('emailMessage').value.trim();

        if (!name || !email || !subject || !message) {
          showToast('Please fill in all fields before sending.');
          return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          showToast('Please enter a valid email address.');
          return;
        }

        const body = `Hi Sharu Khan,\n\n${message}\n\nFrom: ${name} (${email})`;
        const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoUrl;
        showToast('Opening your default email client...');
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Footer Year & Initialize
     ------------------------------------------------------------------------ */
  function init() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initTheme();
    initTypingEffect();
    initCodeTabs();
    initScrollFeatures();
    initScrollReveal();
    initCertifications();
    initResumeDownload();
    initContact();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
