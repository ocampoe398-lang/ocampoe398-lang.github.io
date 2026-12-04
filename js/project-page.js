(function () {
  const I18N = window.PORTFOLIO_I18N || {};
  const CONFIG = window.PORTFOLIO_CONFIG || {};
  const PROJECTS = window.PORTFOLIO_PROJECTS || [];

  let currentLang = localStorage.getItem('eo-lang') === 'en' ? 'en' : 'es';
  const mainEl = document.getElementById('caso-principal');
  const themeToggle = document.getElementById('themeToggle');
  const langButtons = document.querySelectorAll('.lang-btn');
  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = new Date().getFullYear();

  function getProjectId() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('id');
    if (fromQuery) return fromQuery;
    if (window.location.hash) return window.location.hash.replace('#', '');
    return PROJECTS[0] ? PROJECTS[0].id : '';
  }

  function getByPath(obj, path) {
    return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
  }

  function applyStaticTranslations() {
    const dict = I18N[currentLang] || I18N.es;
    document.documentElement.setAttribute('lang', currentLang);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = getByPath(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });
    langButtons.forEach((btn) => {
      const act = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
  }

  function formatInlineCode(text) {
    return String(text).replace(/`([^`]+)`/g, '<code style="font-family:var(--font-mono);font-size:0.84em;color:var(--cyan);">$1</code>');
  }

  function renderCaseStudy() {
    applyStaticTranslations();
    const dict = I18N[currentLang] || I18N.es;
    const cs = dict.caseStudy;
    const projectId = getProjectId();
    const idx = PROJECTS.findIndex((p) => p.id === projectId);

    if (idx === -1) {
      document.title = `${cs.notFoundTitle} | Emanuel Zacarías Ocampo`;
      mainEl.innerHTML = `
        <section class="section">
          <div class="container" style="max-width:680px;text-align:center;">
            <h1>${cs.notFoundTitle}</h1>
            <p style="margin:14px 0 24px;color:var(--text-secondary);">${cs.notFoundDesc}</p>
            <a href="index.html#proyectos" class="btn btn-primary">← ${cs.backBtn}</a>
          </div>
        </section>
      `;
      return;
    }

    const p = PROJECTS[idx];
    const loc = p[currentLang] || p.es;
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    const prevLoc = prev[currentLang] || prev.es;
    const nextLoc = next[currentLang] || next.es;

    document.title = `${loc.name} — ${dict.meta.projectPageTitle}`;

    const repoBlock = p.repoUrl
      ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%;">${cs.repoAvailable} ↗</a>`
      : `
        <p class="sidebar-note"><strong>${cs.repoPrivateTitle}</strong><br />${cs.repoPrivateDesc}</p>
        <a href="${CONFIG.githubProfile}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="width:100%;">${cs.visitGithubProfile} ↗</a>
      `;

    const demoBlock = p.demoUrl
      ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%;">${cs.demoAvailable} ↗</a>`
      : `<div class="sidebar-note"><strong>${cs.demoLocalTitle}:</strong> ${loc.badge}</div>`;

    mainEl.innerHTML = `
      <section class="case-hero">
        <div class="hero-grid-bg" aria-hidden="true"></div>
        <div class="container" style="position:relative;">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Portfolio</a>
            <span>/</span>
            <a href="index.html#proyectos">${cs.breadcrumbProjects}</a>
            <span>/</span>
            <span>${loc.name}</span>
          </nav>

          <div class="case-hero-top">
            <div>
              <span class="project-cat-badge">${loc.categoryLabel} · ${loc.badge} · ${p.year}</span>
              <h1>${loc.name}</h1>
              <p class="case-hero-lead">${loc.shortDesc}</p>
            </div>
            <a href="index.html#proyectos" class="btn btn-secondary">← ${cs.backBtn}</a>
          </div>
        </div>
      </section>

      <section class="case-body">
        <div class="container">
          <div class="case-layout">
            <div class="case-sections">
              <article class="case-section-card">
                <h2>${cs.sec1}</h2>
                <p>${formatInlineCode(loc.intro)}</p>
              </article>

              <article class="case-section-card">
                <h2>${cs.sec2}</h2>
                <p>${formatInlineCode(loc.problem)}</p>
              </article>

              <article class="case-section-card">
                <h2>${cs.sec3}</h2>
                <p>${formatInlineCode(loc.objective)}</p>
              </article>

              <article class="case-section-card">
                <h2>${cs.sec4}</h2>
                <p>${formatInlineCode(loc.solution)}</p>
              </article>

              <article class="case-section-card">
                <h2>${cs.sec5}</h2>
                <ul>
                  ${loc.features.map((f) => `<li>${formatInlineCode(f)}</li>`).join('')}
                </ul>
              </article>

              <article class="case-section-card">
                <h2>${cs.sec6}</h2>
                <div class="project-stack" style="margin:0;">
                  ${p.stack.map((tech) => `<span>${tech}</span>`).join('')}
                </div>
              </article>

              <article class="case-section-card">
                <h2>${cs.sec7}</h2>
                <ul>
                  ${loc.architecture.map((a) => `<li>${formatInlineCode(a)}</li>`).join('')}
                </ul>
              </article>

              <article class="case-section-card">
                <h2>${cs.sec8}</h2>
                ${window.renderProjectVisual(p, currentLang)}
                ${!p.screenshot ? `<p class="case-disclaimer">${cs.visualDisclaimer}</p>` : ''}
              </article>

              <article class="case-section-card">
                <h2>${cs.sec9}</h2>
                <ul>
                  ${loc.challenges.map((c) => `<li>${formatInlineCode(c)}</li>`).join('')}
                </ul>
              </article>

              <article class="case-section-card">
                <h2>${cs.sec10}</h2>
                <ul>
                  ${loc.learnings.map((l) => `<li>${formatInlineCode(l)}</li>`).join('')}
                </ul>
              </article>
            </div>

            <aside class="case-sidebar">
              <div class="sidebar-card">
                <h3>${cs.linksHeading}</h3>
                <div class="sidebar-stack">
                  ${demoBlock}
                  ${repoBlock}
                  <a href="index.html#proyectos" class="btn btn-ghost btn-sm" style="width:100%;">← ${cs.backBtn}</a>
                </div>
              </div>

              <div class="sidebar-card">
                <h3>${cs.sec6}</h3>
                <div class="project-stack" style="margin:0;">
                  ${p.stack.map((tech) => `<span>${tech}</span>`).join('')}
                </div>
              </div>
            </aside>
          </div>

          <nav class="case-pager" aria-label="Navegación entre proyectos">
            <a href="proyecto.html?id=${prev.id}" class="btn btn-secondary btn-sm">← ${cs.prevProject}: ${prevLoc.shortTab}</a>
            <a href="index.html#proyectos" class="btn btn-ghost btn-sm">${cs.backBtn}</a>
            <a href="proyecto.html?id=${next.id}" class="btn btn-secondary btn-sm">${cs.nextProject}: ${nextLoc.shortTab} →</a>
          </nav>
        </div>
      </section>
    `;
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('eo-theme', next);
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== currentLang) {
        currentLang = nextLang;
        localStorage.setItem('eo-lang', currentLang);
        renderCaseStudy();
      }
    });
  });

  renderCaseStudy();
})();
