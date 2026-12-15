/* =========================================================
   Savio Shery Portfolio — Interactive Vanilla JavaScript
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;

  /* 1. Dynamic Year */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* 2. Theme Toggle (Dark / Light Mode) */
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    htmlEl.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  /* 3. Typing Animation */
  const typingEl = document.getElementById('typing-text');
  const roles = ['IT Student', 'Web Developer', 'Software Developer'];
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function runTypingLoop() {
    if (!typingEl) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(runTypingLoop, 380);
        return;
      }
      setTimeout(runTypingLoop, 50);
    } else {
      charIndex += 1;
      typingEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(runTypingLoop, 1600);
        return;
      }
      setTimeout(runTypingLoop, 85);
    }
  }

  setTimeout(runTypingLoop, 1400);

  /* 4. Mobile Hamburger Menu */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMobileMenu(open) {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  /* 5. Scroll Spy & Back-to-Top Button */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Active section highlight
    let currentSectionId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollY >= top) {
        currentSectionId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });

    // Back-to-top visibility
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 6. Scroll Reveal Animations */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  /* 7. Filter Helpers (Skills & Projects) */
  function setupFilter(btnSelector, cardSelector, btnDataAttr, cardDataAttr) {
    const buttons = document.querySelectorAll(btnSelector);
    const cards = document.querySelectorAll(cardSelector);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filterValue = btn.dataset[btnDataAttr];
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        cards.forEach((card) => {
          const category = card.dataset[cardDataAttr];
          const match = filterValue === 'all' || category === filterValue;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.add('visible');
          }
        });
      });
    });
  }

  setupFilter('[data-skill-filter]', '.skill-card', 'skillFilter', 'skillCategory');
  setupFilter('[data-project-filter]', '.project-card', 'projectFilter', 'projectCategory');

  /* 8. Project Quick-View Modal */
  const projectData = [
    {
      title: 'DevPulse Analytics',
      img: 'assets/project-1.svg',
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      desc: 'A futuristic developer productivity dashboard tracking coding streaks, commit velocity, and language distribution with interactive charts.',
      highlights: [
        'Custom responsive SVG sparklines and progress meters without third-party charting libraries.',
        'Glassmorphic dark-first layout with smooth tab transitions and metric filtering.',
        'Lightweight static build optimized for instant GitHub Pages deployment.'
      ],
      github: 'https://github.com/savioshery/devpulse-analytics',
      demo: 'https://savioshery.github.io/devpulse-analytics'
    },
    {
      title: 'CloudTask Flow',
      img: 'assets/project-2.svg',
      tags: ['JavaScript', 'CSS Grid', 'LocalStorage'],
      desc: 'Drag-and-drop sprint and task board built with Vanilla JS, featuring priority filters, persistent storage, and dark glassmorphic UI.',
      highlights: [
        'Native HTML5 Drag-and-Drop API across Backlog, In Progress, and Completed columns.',
        'Automatic LocalStorage persistence so tasks remain intact across browser reloads.',
        'Keyboard-accessible task creation and priority tagging.'
      ],
      github: 'https://github.com/savioshery/cloudtask-flow',
      demo: 'https://savioshery.github.io/cloudtask-flow'
    },
    {
      title: 'AlgoViz Studio',
      img: 'assets/project-3.svg',
      tags: ['JavaScript', 'Algorithms', 'Python'],
      desc: 'Interactive visualizer for sorting and pathfinding algorithms (QuickSort, MergeSort, BFS, Dijkstra) with step-by-step speed controls.',
      highlights: [
        'Real-time animated comparisons and swaps for core DSA algorithms.',
        'Adjustable array size and execution speed slider for learning.',
        'Paired with clean Python reference implementations in the repository.'
      ],
      github: 'https://github.com/savioshery/algoviz-studio',
      demo: 'https://savioshery.github.io/algoviz-studio'
    },
    {
      title: 'QueryCraft Explorer',
      img: 'assets/project-4.svg',
      tags: ['SQL', 'Java', 'HTML/CSS'],
      desc: 'Visual relational schema explorer and SQL query builder designed to help students practice joins, indexing, and normalization.',
      highlights: [
        'Interactive entity-relationship cards showing primary and foreign key links.',
        'Pre-loaded SQL query templates for INNER JOIN, GROUP BY, and subqueries.',
        'Clean modular architecture ready for backend or JDBC integration.'
      ],
      github: 'https://github.com/savioshery/querycraft-explorer',
      demo: 'https://savioshery.github.io/querycraft-explorer'
    }
  ];

  const modalBackdrop = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTags = document.getElementById('modal-tags');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalGithub = document.getElementById('modal-github');
  const modalDemo = document.getElementById('modal-demo');

  function openProjectModal(index) {
    const item = projectData[index];
    if (!item || !modalBackdrop) return;

    modalImg.src = item.img;
    modalImg.alt = `${item.title} preview`;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc;
    modalGithub.href = item.github;
    modalDemo.href = item.demo;

    modalTags.innerHTML = item.tags.map((tag) => `<span>${tag}</span>`).join('');
    modalHighlights.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join('');

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-preview-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(Number(btn.dataset.projectId));
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      setMobileMenu(false);
    }
  });

  /* 9. Copy Buttons (Profile JSON & Email) */
  function attachCopyAction(buttonId, textToCopy) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    const originalLabel = btn.textContent;

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(textToCopy);
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = originalLabel;
        }, 1600);
      } catch {
        btn.textContent = 'Unavailable';
        setTimeout(() => {
          btn.textContent = originalLabel;
        }, 1600);
      }
    });
  }

  const profileCodeEl = document.getElementById('profile-code');
  if (profileCodeEl) {
    attachCopyAction('copy-profile-btn', profileCodeEl.textContent.trim());
  }
  attachCopyAction('copy-email-btn', 'savio.shery@example.com');

  /* 10. Contact Form Validation */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  const fields = {
    name: {
      el: document.getElementById('name'),
      err: document.getElementById('name-error'),
      validate: (val) => (val.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).')
    },
    email: {
      el: document.getElementById('email'),
      err: document.getElementById('email-error'),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Please enter a valid email address.'
    },
    subject: {
      el: document.getElementById('subject'),
      err: document.getElementById('subject-error'),
      validate: (val) => (val.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).')
    },
    message: {
      el: document.getElementById('message'),
      err: document.getElementById('message-error'),
      validate: (val) => (val.trim().length >= 10 ? '' : 'Message must be at least 10 characters.')
    }
  };

  function validateField(fieldKey) {
    const field = fields[fieldKey];
    if (!field || !field.el) return true;
    const message = field.validate(field.el.value);
    field.err.textContent = message;
    field.el.classList.toggle('invalid', Boolean(message));
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.el) return;
    field.el.addEventListener('input', () => {
      if (field.el.classList.contains('invalid')) {
        validateField(key);
      }
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }

      const allValid = Object.keys(fields).map(validateField).every(Boolean);
      if (!allValid) {
        if (formStatus) {
          formStatus.textContent = 'Please fix the highlighted fields before sending.';
          formStatus.classList.add('error');
        }
        return;
      }

      if (formStatus) {
        formStatus.textContent = 'Message validated and ready! (Static demo — connect Formspree or EmailJS for live delivery.)';
        formStatus.classList.add('success');
      }
      contactForm.reset();
    });
  }

  /* 11. Subtle Cursor Spotlight */
  const spotlight = document.getElementById('cursor-spotlight');
  if (spotlight && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      spotlight.style.opacity = '1';
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mouseleave', () => {
      spotlight.style.opacity = '0';
    });
  }
});

