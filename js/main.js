(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Project cards ---------- */

  function renderStackBadges(stack) {
    return stack.map((tech) => `<li class="badge">${tech}</li>`).join('');
  }

  function renderFeatures(features) {
    return features.map((feature) => `<li>${feature}</li>`).join('');
  }

  /**
   * Renders a project's circular logo mark. Falls back to a generated
   * gradient swatch when no real brand logo image is supplied.
   */
  function renderLogoMark(project, className) {
    if (project.logoImage) {
      return `<div class="${className} project-logo-crop" style="border-radius:${project.colors.logoRadius}; background-image:url('${project.logoImage}');" role="img" aria-label="Logo de ${project.name}"></div>`;
    }
    return `<div class="${className}" style="border-radius:${project.colors.logoRadius}; background:${project.colors.logo};" aria-hidden="true"></div>`;
  }

  /**
   * Most projects show a static illustration. A project can opt into a
   * cinematic video cover (looping muted video + branded wordmark) via
   * `project.cover` without changing the markup other cards rely on.
   */
  function renderCoverBadges(project) {
    return `
      <div class="project-type-badge">
        <span class="project-type-icon">${TYPE_ICONS[project.typeKey]}</span>
        ${project.typeLabel}
      </div>
      <div class="project-status status-${project.status}">
        <span class="status-dot"></span>${project.statusLabel}
      </div>`;
  }

  function renderProjectMedia(project) {
    if (project.cover && project.cover.type === 'video') {
      return `
      <div class="project-media project-cover" data-cover>
        <div class="project-cover-zoom-wrap" data-cover-parallax>
          <video class="project-cover-video project-cover-zoom" src="${project.cover.video}" muted loop playsinline preload="metadata" aria-hidden="true"></video>
        </div>
        <div class="project-cover-gradient"></div>
        ${renderCoverBadges(project)}
        <div class="project-cover-glass">
          ${project.logoImage
            ? `<img class="project-cover-logo" src="${project.logoImage}" alt="${project.name}">`
            : `<h3 class="project-cover-title">${project.name}</h3>`}
          <p class="project-cover-tagline">${project.cover.tagline}</p>
        </div>
      </div>`;
    }

    if (project.cover && project.cover.type === 'illustrated') {
      return `
      <div class="project-media project-cover" data-cover>
        <div class="project-cover-zoom-wrap" data-cover-parallax>
          <div class="project-cover-illustration project-cover-zoom" style="background:${project.colors.bg};">
            <div class="project-media-pattern" style="background-image:${project.colors.pattern};"></div>
            <svg class="project-illustration" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              ${project.illustration}
            </svg>
          </div>
        </div>
        <div class="project-cover-gradient"></div>
        ${renderCoverBadges(project)}
        <div class="project-cover-glass">
          ${project.logoImage
            ? `<img class="project-cover-logo" src="${project.logoImage}" alt="${project.name}">`
            : `<h3 class="project-cover-title">${project.name}</h3>`}
          <p class="project-cover-tagline">${project.cover.tagline}</p>
        </div>
      </div>`;
    }

    return `
      <div class="project-media" style="background:${project.colors.bg};">
        <div class="project-media-pattern" style="background-image:${project.colors.pattern};"></div>
        <svg class="project-illustration" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          ${project.illustration}
        </svg>
        <div class="project-media-shade"></div>
        <div class="project-type-badge">
          <span class="project-type-icon">${TYPE_ICONS[project.typeKey]}</span>
          ${project.typeLabel}
        </div>
        <div class="project-status status-${project.status}">
          <span class="status-dot"></span>${project.statusLabel}
        </div>
        <div class="project-media-name" style="color:${project.colors.text};">${project.name}</div>
        ${renderLogoMark(project, 'project-logo')}
      </div>`;
  }

  function renderProjectCard(project, index) {
    const codeButton = project.codeUrl
      ? `<a href="${project.codeUrl}" target="_blank" rel="noopener" class="btn btn-ghost">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18c-4.5 1.5-4.5-2.5-6-3m12 5v-3.4c0-.9.3-1.5.7-1.8-2.4-.3-5-1.2-5-5.3 0-1.2.4-2.1 1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.6.1 2.9.6.8 1 1.7 1 2.9 0 4.1-2.6 5-5 5.3.4.4.8 1 .8 2.1v3.1"/></svg>
          Ver código
        </a>`
      : '';

    return `
    <article class="project-card reveal-up" style="transition-delay:${Math.min(index * 90, 270)}ms" data-project data-tilt>
      ${renderProjectMedia(project)}

      <div class="project-body">
        <div class="project-meta-row">
          ${renderLogoMark(project, 'project-logo-sm')}
          <div>
            <div class="project-category">${project.category}</div>
            <h3 class="project-name">${project.name}</h3>
          </div>
        </div>

        <p class="project-description">${project.description}</p>

        <div class="project-problem">
          <span class="project-problem-label">Problema que resuelve</span>
          <p>${project.problem}</p>
        </div>

        <ul class="project-features">${renderFeatures(project.features)}</ul>

        <ul class="badge-list" aria-label="Tecnologías utilizadas">${renderStackBadges(project.stack)}</ul>

        <div class="project-info-row">
          <div><span class="project-info-label">Rol</span><span>${project.role}</span></div>
          <div><span class="project-info-label">Período</span><span>${project.period}</span></div>
        </div>

        <div class="project-actions">
          <a href="${project.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary">
            Ver proyecto en vivo
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
          </a>
          ${codeButton}
        </div>
      </div>
    </article>`;
  }

  function renderProjects() {
    const container = document.getElementById('projectsGrid');
    if (!container) return;
    container.innerHTML = PROJECTS.map(renderProjectCard).join('');
  }

  function renderTimeline() {
    const container = document.getElementById('timelineList');
    if (!container) return;
    container.innerHTML = PROJECTS.map((project, index) => `
      <li class="timeline-item reveal-up" style="transition-delay:${index * 80}ms">
        <div class="timeline-marker" style="background:${project.colors.accent};"></div>
        <div class="timeline-content">
          <span class="timeline-period">${project.period}</span>
          <h4>${project.name}</h4>
          <p>${project.category}</p>
        </div>
      </li>`).join('');
  }

  function renderStack() {
    const container = document.getElementById('stackList');
    if (!container) return;
    container.innerHTML = STACK_LIST.map((tech) => `<span class="stack-item">${tech}</span>`).join('');
  }

  /* ---------- Stats counter ---------- */

  function animateCounter(el, target, suffix) {
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderStats() {
    const container = document.getElementById('statsGrid');
    if (!container) return;
    container.innerHTML = SITE_STATS.map((stat, i) => `
      <div class="stat-tile reveal-up" style="transition-delay:${i * 80}ms">
        <div class="stat-value" data-value="${stat.value}" data-suffix="${stat.suffix}">0${stat.suffix}</div>
        <div class="stat-label">${stat.label}</div>
      </div>`).join('');

    const tiles = container.querySelectorAll('.stat-value');
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          animateCounter(el, Number(el.dataset.value), el.dataset.suffix);
          statsObserver.unobserve(el);
        }
      });
    }, { threshold: 0.4 });
    tiles.forEach((el) => statsObserver.observe(el));
  }

  /* ---------- Scroll reveal ---------- */

  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal-up');
    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Hero entrance ---------- */

  function initHeroEntrance() {
    const heroKicker = document.getElementById('heroKicker');
    const heroPara = document.querySelector('.hero-para');
    const heroWords = document.querySelectorAll('.word');
    requestAnimationFrame(() => {
      if (heroKicker) heroKicker.classList.add('in');
      heroWords.forEach((el) => el.classList.add('in'));
      if (heroPara) heroPara.classList.add('in');
    });
  }

  /* ---------- Hero parallax ---------- */

  function initParallax() {
    if (prefersReducedMotion) return;
    const heroKickerWrap = document.getElementById('heroKickerWrap');
    if (!heroKickerWrap) return;
    window.addEventListener('scroll', () => {
      heroKickerWrap.style.transform = `translateY(${window.scrollY * 0.08}px)`;
    }, { passive: true });
  }

  /* ---------- Project covers (video or illustrated) ---------- */

  function initCoverEffects() {
    document.querySelectorAll('[data-cover]').forEach((cover) => {
      const video = cover.querySelector('.project-cover-video');
      const parallaxEl = cover.querySelector('[data-cover-parallax]');

      if (video) {
        video.addEventListener('loadeddata', () => video.classList.add('is-ready'), { once: true });

        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!prefersReducedMotion) video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        }, { threshold: 0.25 });
        io.observe(cover);
      }

      if (prefersReducedMotion || !parallaxEl) return;
      cover.addEventListener('mousemove', (e) => {
        const rect = cover.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        parallaxEl.style.transform = `translate(${relX * -14}px, ${relY * -14}px)`;
      });
      cover.addEventListener('mouseleave', () => {
        parallaxEl.style.transform = '';
      });
    });
  }

  /* ---------- Custom cursor + card spotlight ---------- */

  function initCardInteractions() {
    const cursor = document.getElementById('cursor');

    document.addEventListener('DOMContentLoaded', attach);
    attach();

    function attach() {
      document.querySelectorAll('[data-project]').forEach((card) => {
        card.addEventListener('mouseenter', () => {
          if (cursor) {
            cursor.style.opacity = '1';
            cursor.style.width = '54px';
            cursor.style.height = '54px';
          }
        });
        card.addEventListener('mouseleave', () => {
          if (cursor) {
            cursor.style.opacity = '0';
            cursor.style.width = '14px';
            cursor.style.height = '14px';
          }
          card.style.removeProperty('--spotlight-x');
          card.style.removeProperty('--spotlight-y');
        });
        card.addEventListener('mousemove', (e) => {
          if (cursor) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
          }
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
          card.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
        });
      });
    }
  }

  /* ---------- Active nav link on scroll ---------- */

  function initActiveNav() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    if (!sections.length || !navLinks.length) return;

    const byId = new Map();
    navLinks.forEach((link) => byId.set(link.getAttribute('href').slice(1), link));

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const link = byId.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach((section) => io.observe(section));
  }

  /* ---------- Mobile nav ---------- */

  function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Init ---------- */

  renderProjects();
  renderTimeline();
  renderStack();
  renderStats();
  initScrollReveal();
  initHeroEntrance();
  initParallax();
  initCardInteractions();
  initCoverEffects();
  initActiveNav();
  initMobileNav();
})();
