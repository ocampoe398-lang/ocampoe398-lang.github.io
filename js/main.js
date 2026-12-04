(function () {
  const I18N = window.PORTFOLIO_I18N || {};
  const CONFIG = window.PORTFOLIO_CONFIG || {};
  const PROJECTS = window.PORTFOLIO_PROJECTS || [];
  const SKILLS = window.PORTFOLIO_SKILLS || {};

  let currentLang = localStorage.getItem('eo-lang') === 'en' ? 'en' : 'es';
  let activeFilter = 'all';
  let activeShowcaseId = PROJECTS[0] ? PROJECTS[0].id : '';
  let copyResetTimer;

  const themeToggle = document.getElementById('themeToggle');
  const navBurger = document.getElementById('navBurger');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const langButtons = document.querySelectorAll('.lang-btn');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');
  const toastEl = document.getElementById('toast');

  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = new Date().getFullYear();

  /* ==================== UTILIDAD I18N ==================== */
  function getByPath(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  function applyStaticTranslations() {
    const dict = I18N[currentLang] || I18N.es;
    document.documentElement.setAttribute('lang', currentLang);
    document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = getByPath(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    if (copyEmailBtn) copyEmailBtn.classList.remove('is-copied');

    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  /* ==================== TEMA OSCURO / CLARO ==================== */
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('eo-theme', next);
    });
  }

  /* ==================== MENÚ MÓVIL ==================== */
  if (navBurger && mobileDrawer) {
    navBurger.addEventListener('click', () => {
      const willOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !willOpen;
      navBurger.setAttribute('aria-expanded', String(willOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        navBurger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==================== SCROLL SUAVE PARA ENLACES INTERNOS ==================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (history.replaceState) {
          history.replaceState(null, '', targetId);
        }
      }
    });
  });

  /* ==================== HERO: ROLES Y VISOR INTERACTIVO ==================== */
  function renderHeroRoles() {
    const listEl = document.getElementById('heroRolesList');
    if (!listEl) return;
    const roles = (I18N[currentLang] || I18N.es).hero.roles || [];
    listEl.innerHTML = roles.map((r) => `<span class="role-tag">${r}</span>`).join('');
  }

  function renderHeroShowcase() {
    const tabsEl = document.getElementById('heroShowcaseTabs');
    const stageEl = document.getElementById('heroShowcaseStage');
    if (!tabsEl || !stageEl || !PROJECTS.length) return;

    const dict = I18N[currentLang] || I18N.es;
    tabsEl.innerHTML = PROJECTS.map((p) => {
      const loc = p[currentLang] || p.es;
      const isAct = p.id === activeShowcaseId;
      return `<button type="button" class="showcase-tab ${isAct ? 'active' : ''}" role="tab" aria-selected="${isAct}" data-showcase-id="${p.id}">${loc.shortTab}</button>`;
    }).join('');

    const selected = PROJECTS.find((p) => p.id === activeShowcaseId) || PROJECTS[0];
    const loc = selected[currentLang] || selected.es;

    stageEl.innerHTML = `
      ${window.renderProjectVisual(selected, currentLang)}
      <div class="showcase-meta">
        <h3>${loc.name}</h3>
        <p>${loc.shortDesc}</p>
        <div class="showcase-tags">
          ${selected.stack.slice(0, 5).map((s) => `<span>${s}</span>`).join('')}
        </div>
        <div class="showcase-foot">
          <a href="proyecto.html?id=${selected.id}" class="showcase-link">${dict.hero.showcaseAction} →</a>
          ${
            selected.demoUrl
              ? `<a href="${selected.demoUrl}" target="_blank" rel="noopener noreferrer" class="showcase-link">${dict.hero.showcaseDemo} ↗</a>`
              : `<span class="project-status-badge">${loc.badge}</span>`
          }
        </div>
      </div>
    `;

    tabsEl.querySelectorAll('.showcase-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeShowcaseId = btn.dataset.showcaseId;
        renderHeroShowcase();
      });
    });
  }

  /* ==================== PROYECTOS ==================== */
  function renderProjects() {
    const gridEl = document.getElementById('projectsGrid');
    if (!gridEl) return;

    const dict = I18N[currentLang] || I18N.es;
    const filtered = activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

    gridEl.innerHTML = filtered
      .map((p) => {
        const loc = p[currentLang] || p.es;
        const repoControl = p.repoUrl
          ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${dict.projects.repoBtn} ↗</a>`
          : '';

        const demoControl = p.demoUrl
          ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${dict.projects.demoBtn} ↗</a>`
          : '';

        return `
          <article class="project-card">
            <a href="proyecto.html?id=${p.id}" class="project-visual-link" aria-label="${loc.name}">
              ${window.renderProjectVisual(p, currentLang)}
            </a>
            <div class="project-content">
              <div class="project-top-meta">
                <span class="project-cat-badge">${loc.categoryLabel}</span>
                <span class="project-status-badge">${loc.badge} · ${p.year}</span>
              </div>

              <h3>${loc.name}</h3>
              <p class="project-desc">${loc.shortDesc}</p>

              <div class="project-ps">
                <div class="ps-box">
                  <strong>${dict.projects.problemLabel}</strong>
                  <p>${loc.cardProblem || loc.problem}</p>
                </div>
                <div class="ps-box">
                  <strong>${dict.projects.solutionLabel}</strong>
                  <p>${loc.cardSolution || loc.solution}</p>
                </div>
              </div>

              <ul class="project-features">
                ${loc.features.slice(0, 3).map((f) => `<li>${f}</li>`).join('')}
              </ul>

              <div class="project-stack">
                ${p.stack.map((tech) => `<span>${tech}</span>`).join('')}
              </div>

              <div class="project-actions">
                <a href="proyecto.html?id=${p.id}" class="btn btn-primary btn-sm">${dict.projects.detailsBtn} →</a>
                ${demoControl}
                ${repoControl}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      renderProjects();
    });
  });

  /* ==================== EXPERIENCIA ==================== */
  function renderExperience() {
    const expData = (I18N[currentLang] || I18N.es).experience;
    const ul = document.getElementById('experienceBullets');
    if (ul) {
      ul.innerHTML = (expData.bullets || []).map((item) => `<li>${item}</li>`).join('');
    }
    const diffTagsEl = document.getElementById('experienceDiffTags');
    if (diffTagsEl && expData.diffTags) {
      diffTagsEl.innerHTML = expData.diffTags.map((tag) => `<span>${tag}</span>`).join('');
    }
  }

  /* ==================== HABILIDADES ==================== */
  function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;
    const cats = (I18N[currentLang] || I18N.es).skills.categories;
    const order = ['programming', 'frameworks', 'databases', 'tools', 'business'];

    grid.innerHTML = order
      .map((key) => {
        const items = SKILLS[key] || [];
        return `
          <article class="skill-cat-card">
            <h3>${cats[key]}</h3>
            <div class="skill-chips">
              ${items
                .map((skill) => {
                  const label = typeof skill.name === 'object' ? skill.name[currentLang] || skill.name.es : skill.name;
                  return `<span class="skill-chip"><i class="dot dot-${skill.level}" aria-hidden="true"></i>${label}</span>`;
                })
                .join('')}
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ==================== FORMACIÓN E IDIOMAS ==================== */
  function renderEducationAndLanguages() {
    const eduEl = document.getElementById('educationList');
    const langEl = document.getElementById('languagesList');
    const eduData = (I18N[currentLang] || I18N.es).education;

    if (eduEl) {
      eduEl.innerHTML = eduData.items
        .map(
          (item) => `
          <article class="edu-card">
            <div class="edu-meta">
              <span class="edu-period">${item.period}</span>
              <span class="edu-status ${item.statusType}">${item.status}</span>
            </div>
            <h4>${item.title}</h4>
            <p class="edu-inst">${item.institution}</p>
            <p class="edu-detail">${item.detail}</p>
          </article>
        `
        )
        .join('');
    }

    if (langEl) {
      langEl.innerHTML = eduData.languages
        .map(
          (l) => `
          <article class="lang-card">
            <div class="lang-head">
              <h4>${l.name}</h4>
              <span class="lang-level">${l.level}</span>
            </div>
            <p>${l.detail}</p>
          </article>
        `
        )
        .join('');
    }
  }

  /* ==================== SECCIÓN CV ==================== */
  function renderCvSection() {
    const grid = document.getElementById('cvGrid');
    if (!grid) return;
    const cvTxt = (I18N[currentLang] || I18N.es).cv;
    const cvCfg = CONFIG.cv || {};

    const cards = [
      {
        primary: true,
        tag: 'CV · 01',
        title: cvTxt.mainTitle,
        desc: cvTxt.mainDesc,
        pdf: cvCfg.generalPdf,
        webUrl: `cv.html?perfil=general&lang=${currentLang}`
      },
      {
        primary: false,
        tag: 'CV · 02',
        title: cvTxt.funcTitle,
        desc: cvTxt.funcDesc,
        pdf: cvCfg.funcionalPdf,
        webUrl: `cv.html?perfil=funcional&lang=${currentLang}`
      },
      {
        primary: false,
        tag: 'CV · 03',
        title: cvTxt.devTitle,
        desc: cvTxt.devDesc,
        pdf: cvCfg.devPdf,
        webUrl: `cv.html?perfil=dev&lang=${currentLang}`
      }
    ];

    grid.innerHTML = cards
      .map((c) => {
        const btnClass = c.primary ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
        const actionBtn = c.pdf
          ? `<a href="${c.pdf}" download class="${btnClass}">${cvTxt.btnLabel} →</a>`
          : `<a href="${c.webUrl}" class="${btnClass}">${cvTxt.btnLabel} →</a>`;

        return `
          <article class="cv-card ${c.primary ? 'is-primary' : ''}">
            <div class="cv-card-top">
              <span class="cv-card-tag">${c.tag}</span>
              <h3>${c.title}</h3>
              <p>${c.desc}</p>
            </div>
            <div class="cv-card-footer">
              ${actionBtn}
              <span class="cv-note">${cvTxt.cardNote}</span>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ==================== CAMBIO DE IDIOMA ==================== */
  function renderAll() {
    applyStaticTranslations();
    renderHeroRoles();
    renderHeroShowcase();
    renderProjects();
    renderExperience();
    renderSkills();
    renderEducationAndLanguages();
    renderCvSection();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== currentLang) {
        currentLang = nextLang;
        localStorage.setItem('eo-lang', currentLang);
        renderAll();
      }
    });
  });

  /* ==================== COPIAR EMAIL + CONFIRMACIÓN VISUAL ==================== */
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || CONFIG.email;
      const contactTxt = (I18N[currentLang] || I18N.es).contact;
      try {
        await copyTextToClipboard(email);
        copyEmailBtn.classList.add('is-copied');
        if (copyEmailLabel) copyEmailLabel.textContent = contactTxt.copiedBtn;
        showToast(contactTxt.copiedToast);

        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          copyEmailBtn.classList.remove('is-copied');
          if (copyEmailLabel) {
            copyEmailLabel.textContent = (I18N[currentLang] || I18N.es).contact.copyEmailBtn;
          }
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ==================== SCROLLSPY + REVEAL ==================== */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revObs.observe(el));

    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((sec) => secObs.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  renderAll();
})();
