/**
 * Mesanda Sethumika — Signature Portfolio Core Interactions (Refined V2)
 * Lightweight, high-performance, zero-dependency interactive engineering showcase.
 */

document.addEventListener('DOMContentLoaded', () => {
  initSiteEntryAnimation();
  initScrollProgress();
  initSriLankaClock();
  initMetricCounters();
  initRunningBottomBar();
  initLiveGithubStats();
  initWorkSlider();
  initProjectsList();
  initArsenalLinks();
  initHardwareBench();
  initRoverSandbox();
  initContactActions();
  initNavAndBackToTop();
  initCardSpotlight();
  initScrollReveal();
  initPortrait3DTilt();
  init3DDesignShowcase();
  init3DHeroName();
  initResumeModal();
  initCommandPalette();
  initGlobalKeyboardShortcuts();
});

/* ===================================================================
   0. Shared Toast Utility
   =================================================================== */
let toastTimer = null;
function showToast(text) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
window.showToast = showToast;

/* ===================================================================
   0B. Top Scroll Reading Progress Bar
   =================================================================== */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  let ticking = false;
  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });

  updateProgress();
}

/* ===================================================================
   0C. Live Sri Lanka Local Time Clock (Asia/Colombo, UTC+05:30)
   =================================================================== */
function initSriLankaClock() {
  const portraitClock = document.getElementById('live-sl-clock');
  const contactClock = document.getElementById('contact-sl-clock');
  if (!portraitClock && !contactClock) return;

  function renderClock() {
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Colombo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(now);

      const hour24 = parseInt(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Colombo',
        hour: '2-digit',
        hour12: false
      }).format(now), 10);

      const isActiveHours = hour24 >= 8 && hour24 < 23;

      if (portraitClock) {
        portraitClock.textContent = `${timeStr} SL`;
      }
      if (contactClock) {
        contactClock.textContent = `${timeStr} (UTC+05:30) • ${isActiveHours ? 'Active Hours' : 'Async Reply'}`;
      }
    } catch {
      if (portraitClock) portraitClock.textContent = 'UTC+05:30';
    }
  }

  renderClock();
  setInterval(renderClock, 15000);
}

/* ===================================================================
   0D. Animated Metric Count-Up on Scroll
   =================================================================== */
function initMetricCounters() {
  const counters = document.querySelectorAll('.metric-number[data-count]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    if (isNaN(target)) return;

    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = `${val}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => obs.observe(c));
  }
}

/* ===================================================================
   1. Live GitHub Stats & Engineering Pulse Feed
   =================================================================== */
function initLiveGithubStats() {
  const username = 'mesanda456';
  const pulseGrid = document.getElementById('github-pulse-grid');
  const pulseReposStat = document.getElementById('gh-pulse-repos');

  const langColors = {
    Java: '#f89820',
    JavaScript: '#facc15',
    TypeScript: '#38bdf8',
    Dart: '#22d3ee',
    Python: '#4ade80',
    'C++': '#f472b6',
    HTML: '#fb923c',
    CSS: '#a855f7'
  };

  const fallbackRepos = [
    {
      name: 'hospital-frontend-main',
      description: 'React 18 telemetry & clinical triage frontend for MediConnect 5-tier healthcare microservices.',
      language: 'JavaScript',
      stargazers_count: 1,
      html_url: 'https://github.com/mesanda456/hospital-frontend-main',
      pushed_at: '2025-11-18T10:00:00Z'
    },
    {
      name: 'Tea-Leaf-Quality-Gradifier',
      description: 'Computer vision CNN & OpenCV pipeline for commercial Ceylon tea leaf grading.',
      language: 'Python',
      stargazers_count: 1,
      html_url: 'https://github.com/mesanda456/Tea-Leaf-Quality-Gradifier',
      pushed_at: '2025-09-22T10:00:00Z'
    },
    {
      name: 'using-ESP8266-and-relay-module-5W-bulb-patterns',
      description: 'ESP8266 asynchronous C++ web server driving optoisolated 230V AC lighting patterns.',
      language: 'C++',
      stargazers_count: 1,
      html_url: 'https://github.com/mesanda456/using-ESP8266-and-relay-module-5W-bulb-patterns',
      pushed_at: '2025-05-14T10:00:00Z'
    },
    {
      name: 'finance-tracker-frontend-master',
      description: 'Dual-engine personal wealth tracker supporting pluggable SQLite and Oracle Spring Boot backends.',
      language: 'JavaScript',
      stargazers_count: 1,
      html_url: 'https://github.com/mesanda456/finance-tracker-frontend-master',
      pushed_at: '2025-07-11T10:00:00Z'
    },
    {
      name: 'Medicine-Delivery-Robot',
      description: 'Autonomous Arduino ward rover with ultrasonic obstacle avoidance, RTC DS3231 & keypad lock.',
      language: 'C++',
      stargazers_count: 1,
      html_url: 'https://github.com/mesanda456/Medicine-Delivery-Robot',
      pushed_at: '2025-04-28T10:00:00Z'
    },
    {
      name: 'PizzaMania',
      description: 'Native Android Java food ordering application with custom cart state & SQLite storage.',
      language: 'Java',
      stargazers_count: 1,
      html_url: 'https://github.com/mesanda456/PizzaMania',
      pushed_at: '2025-06-05T10:00:00Z'
    }
  ];

  function formatDateShort(iso) {
    if (!iso) return 'Active';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return 'Active';
    const diffDays = Math.floor((Date.now() - d.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) return 'Today';
    if (diffDays === 1) return '1d ago';
    if (diffDays < 30) return `${diffDays}d ago`;
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }

  function renderPulseRepos(repos) {
    if (!pulseGrid) return;
    pulseGrid.innerHTML = repos.slice(0, 6).map(repo => {
      const lang = repo.language || 'Code';
      const dotColor = langColors[lang] || '#38bdf8';
      const desc = repo.description || 'Engineering repository maintained by Mesanda Sethumika.';
      const stars = typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0;
      return `
        <a class="gh-repo-card" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="gh-repo-name">${repo.name} ↗</div>
            <p class="gh-repo-desc">${desc}</p>
          </div>
          <div class="gh-repo-meta">
            <span class="gh-lang-badge">
              <span class="gh-lang-dot" style="background:${dotColor};"></span>
              ${lang}
            </span>
            <span>★ ${stars} &bull; ${formatDateShort(repo.pushed_at)}</span>
          </div>
        </a>
      `;
    }).join('');
  }

  // Render fallback immediately so there is zero layout shift
  renderPulseRepos(fallbackRepos);

  // Sync live GitHub profile metrics
  fetch(`https://api.github.com/users/${username}`)
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      if (data && data.public_repos !== undefined) {
        const repoEl = document.getElementById('stat-repos');
        if (repoEl) {
          repoEl.dataset.count = data.public_repos;
          repoEl.textContent = `${data.public_repos}+`;
        }
        if (pulseReposStat) {
          pulseReposStat.textContent = `${data.public_repos} Public Repos${data.followers ? ` • ${data.followers} Followers` : ''}`;
        }
      }
    })
    .catch(() => {});

  // Sync latest updated public repositories
  fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
    .then(r => (r.ok ? r.json() : null))
    .then(repos => {
      if (Array.isArray(repos) && repos.length > 0) {
        renderPulseRepos(repos);
      }
    })
    .catch(() => {});
}

/* ===================================================================
   2A. Signature thevinuvinan.com Featured Projects Slider & Controls
   =================================================================== */
function initWorkSlider() {
  const sliderList = document.getElementById('work-slider-list');
  const sliderNav = document.getElementById('work-slider-nav');
  const prevBtn = document.getElementById('work-prev');
  const nextBtn = document.getElementById('work-next');
  const counterEl = document.getElementById('work-slide-counter');
  const progressFill = document.getElementById('work-progress-fill');
  if (!sliderList || !sliderNav || typeof PROJECTS_DATA === 'undefined') return;

  const featured = PROJECTS_DATA.filter(p => p.featured);
  if (featured.length === 0) return;

  sliderList.innerHTML = '';
  sliderNav.innerHTML = '';

  featured.forEach((p, index) => {
    const isActive = index === 0;

    const slide = document.createElement('li');
    slide.className = `work__list-el ${isActive ? 'work__list-el--is-active' : ''}`;
    slide.dataset.index = index;

    slide.innerHTML = `
      <div class="work__content">
        <div class="work__content-blurb blurb blurb--framed">
          <span class="blurb__tag">${p.categoryLabel} &bull; ${p.year}</span>
          <h3 class="blurb__heading">${p.headline || p.name}</h3>
          <p class="blurb__copy">
            <b>${p.boldLead || ''}</b> ${p.shortDesc}
          </p>
          <div class="work__actions-row">
            <a class="transform-link" target="_blank" rel="noopener noreferrer" href="${p.githubUrl}">
              ${p.actionText || 'See full project'} ↗
            </a>
            <button type="button" class="btn btn-secondary btn-sm" onclick="openProjectModal('${p.id}')">
              Architecture Spec ↗
            </button>
            <a href="${p.linkedinAddUrl}" target="_blank" rel="noopener noreferrer" class="linkedin-link-btn" title="Add to LinkedIn profile" style="padding: 6px 12px; font-size: 0.78rem;">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
      <div class="work__visual" onclick="openProjectModal('${p.id}')" style="cursor: pointer;" title="Inspect ${p.name} architecture">
        <img src="${p.image}" alt="${p.name} Visual Preview" loading="lazy">
      </div>
    `;
    sliderList.appendChild(slide);

    const dot = document.createElement('li');
    dot.className = `work__navigation-el ${isActive ? 'work__navigation-el--is-active' : ''}`;
    dot.setAttribute('role', 'button');
    dot.setAttribute('tabindex', '0');
    dot.setAttribute('aria-label', `Go to project ${index + 1}: ${p.name}`);
    dot.dataset.index = index;
    dot.addEventListener('click', () => {
      goToSlide(index);
      restartAutoAdvance();
    });
    dot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goToSlide(index);
        restartAutoAdvance();
      }
    });
    sliderNav.appendChild(dot);
  });

  let currentIndex = 0;
  let autoTimer = null;
  let isPaused = false;
  const SLIDE_MS = 5500;

  function resetProgressBar() {
    if (!progressFill) return;
    progressFill.style.transition = 'none';
    progressFill.style.width = '0%';
    void progressFill.offsetWidth;
    if (!isPaused) {
      progressFill.style.transition = `width ${SLIDE_MS}ms linear`;
      progressFill.style.width = '100%';
    }
  }

  function goToSlide(index) {
    const safeIdx = (index + featured.length) % featured.length;
    const slides = sliderList.querySelectorAll('.work__list-el');
    const dots = sliderNav.querySelectorAll('.work__navigation-el');

    slides.forEach((s, i) => s.classList.toggle('work__list-el--is-active', i === safeIdx));
    dots.forEach((d, i) => d.classList.toggle('work__navigation-el--is-active', i === safeIdx));

    currentIndex = safeIdx;
    if (counterEl) {
      const curr = String(safeIdx + 1).padStart(2, '0');
      const total = String(featured.length).padStart(2, '0');
      counterEl.textContent = `${curr} / ${total}`;
    }
    resetProgressBar();
  }

  function startAutoAdvance() {
    stopAutoAdvance();
    isPaused = false;
    resetProgressBar();
    autoTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, SLIDE_MS);
  }

  function stopAutoAdvance() {
    isPaused = true;
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    if (progressFill) {
      const computedWidth = getComputedStyle(progressFill).width;
      progressFill.style.transition = 'none';
      progressFill.style.width = computedWidth;
    }
  }

  function restartAutoAdvance() {
    if (!isPaused) startAutoAdvance();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      restartAutoAdvance();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      restartAutoAdvance();
    });
  }

  // Touch swipe support
  let touchStartX = 0;
  sliderList.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  sliderList.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) {
      goToSlide(delta < 0 ? currentIndex + 1 : currentIndex - 1);
      restartAutoAdvance();
    }
  }, { passive: true });

  sliderList.addEventListener('mouseenter', stopAutoAdvance);
  sliderList.addEventListener('mouseleave', startAutoAdvance);

  goToSlide(0);
  startAutoAdvance();
}

/* ===================================================================
   2B. Projects Showcase Directory, Live Search & Rich Modal
   =================================================================== */
let setProjectsFilterAndSearch = null;
let currentModalProjectId = null;

function initProjectsList() {
  const grid = document.getElementById('projects-grid');
  const chips = document.querySelectorAll('.filter-chip');
  const searchInput = document.getElementById('project-search-input');
  const clearBtn = document.getElementById('project-search-clear');
  const countLabel = document.getElementById('projects-count-label');
  if (!grid || typeof PROJECTS_DATA === 'undefined') return;

  let activeCategory = 'all';
  let activeQuery = '';

  function render() {
    grid.innerHTML = '';
    const q = activeQuery.trim().toLowerCase();

    const filtered = PROJECTS_DATA.filter(p => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.title,
        p.categoryLabel,
        p.badge,
        p.shortDesc,
        p.fullDesc,
        ...(p.skills || [])
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${PROJECTS_DATA.length} builds`;
    }

    if (clearBtn) {
      clearBtn.style.display = activeQuery.length > 0 ? 'flex' : 'none';
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="projects-empty-state">
          <div style="font-size: 1.6rem; margin-bottom: 8px;">🔍</div>
          <h4 style="color: #fff; font-size: 1.05rem; margin-bottom: 6px;">No matching engineering builds</h4>
          <p style="color: var(--text-tertiary); font-size: 0.88rem; margin-bottom: 16px;">
            No projects matched "${activeQuery}" in this category.
          </p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-project-filters">Reset Filters</button>
        </div>
      `;
      document.getElementById('btn-reset-project-filters')?.addEventListener('click', () => {
        applyFilter('all', '');
      });
      return;
    }

    filtered.forEach((p, index) => {
      const card = document.createElement('article');
      const animClass = index % 2 === 0 ? 'work-slide-left' : 'work-slide-right';
      card.className = `project-card card-enter ${animClass}`;
      card.id = `project-${p.id}`;
      card.style.animationDelay = `${Math.min(index * 0.08, 0.4)}s`;
      card.style.transitionDelay = `${Math.min(index * 0.07, 0.35)}s`;

      const extraCount = p.additionalRepos ? p.additionalRepos.length : 0;

      card.innerHTML = `
        <div>
          ${p.image ? `
          <div class="card-thumb-wrap" onclick="openProjectModal('${p.id}')" style="margin: -24px -24px 18px -24px; height: 160px; overflow: hidden; border-radius: 12px 12px 0 0; position: relative; cursor: pointer;">
            <img src="${p.image}" alt="${p.name}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.88; transition: transform 0.4s ease, opacity 0.3s ease;">
            <div style="position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(13, 17, 28, 0.95) 100%);"></div>
            ${extraCount > 0 ? `<span style="position:absolute;top:12px;right:12px;font-family:var(--font-mono);font-size:0.68rem;padding:3px 9px;border-radius:999px;background:rgba(10,14,26,0.85);border:1px solid rgba(56,189,248,0.4);color:#38bdf8;backdrop-filter:blur(8px);">+${extraCount} Service Repos</span>` : ''}
          </div>
          ` : ''}
          <div class="card-top">
            <span class="card-tag">${p.categoryLabel}</span>
            <span class="card-year">${p.year}</span>
          </div>

          <h3 class="card-title">${p.name}</h3>
          <div class="card-tagline">${p.title}</div>
          <p class="card-desc">${p.shortDesc}</p>
        </div>

        <div>
          <div class="card-skills">
            ${p.skills.slice(0, 4).map(s => `<span class="skill-tag">${s}</span>`).join('')}
            ${p.skills.length > 4 ? `<span class="skill-tag">+${p.skills.length - 4}</span>` : ''}
          </div>

          <div class="card-actions">
            <div class="action-links">
              <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="card-link">
                Source ↗
              </a>
              <button type="button" class="card-link" style="background:none;border:none;cursor:pointer;" onclick="openProjectModal('${p.id}')">
                Architecture ↗
              </button>
              ${p.id === 'lingua-flip' ? `<a href="#app-design" class="card-link highlight-3d-btn" title="View 3D Animated Mobile Showcase">3D Showcase ✦</a>` : ''}
              ${p.id === 'mediconnect' ? `<a href="#web-design" class="card-link highlight-3d-btn" title="View 3D Animated Web Showcase">3D Showcase ✦</a>` : ''}
              ${p.id === 'medicine-robot' ? `<a href="#rover-sandbox" class="card-link highlight-3d-btn" title="Play Interactive Autonomous Ward Rover Simulator">Play Live Sim ✦</a>` : ''}
            </div>

            <a href="${p.linkedinAddUrl}" target="_blank" rel="noopener noreferrer" class="linkedin-link-btn" title="Add project to your LinkedIn profile">
              Add to LinkedIn ↗
            </a>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    const newCards = grid.querySelectorAll('.work-slide-left, .work-slide-right');
    if ('IntersectionObserver' in window) {
      const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            cardObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      newCards.forEach(c => cardObserver.observe(c));
    } else {
      newCards.forEach(c => c.classList.add('active'));
    }
  }

  function applyFilter(category, query) {
    activeCategory = category;
    if (typeof query === 'string') {
      activeQuery = query;
      if (searchInput) searchInput.value = query;
    }
    chips.forEach(c => c.classList.toggle('active', c.dataset.filter === activeCategory));
    render();
  }

  setProjectsFilterAndSearch = applyFilter;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      applyFilter(chip.dataset.filter);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      activeQuery = e.target.value;
      render();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      activeQuery = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      render();
    });
  }

  render();
}

/* Interactive Tech Arsenal Pills -> Filter & Jump to Matching Projects */
function initArsenalLinks() {
  const pills = document.querySelectorAll('.arsenal-skill-pill[data-skill-query]');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const query = pill.dataset.skillQuery || '';
      if (typeof setProjectsFilterAndSearch === 'function') {
        setProjectsFilterAndSearch('all', query);
      }
      const directory = document.querySelector('.projects-explorer-header') || document.getElementById('work');
      if (directory) {
        directory.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      showToast(`Filtered projects matching "${query}"`);
    });
  });
}

window.openProjectModal = function(id) {
  const modal = document.getElementById('project-modal');
  if (!modal || typeof PROJECTS_DATA === 'undefined') return;

  const projectIdx = PROJECTS_DATA.findIndex(p => p.id === id);
  if (projectIdx === -1) return;
  const project = PROJECTS_DATA[projectIdx];
  currentModalProjectId = project.id;

  const heroWrap = document.getElementById('modal-hero-wrap');
  const heroImg = document.getElementById('modal-hero-img');
  if (heroWrap && heroImg) {
    if (project.image) {
      heroImg.src = project.image;
      heroImg.alt = `${project.name} 3D Preview`;
      heroWrap.style.display = 'block';
    } else {
      heroWrap.style.display = 'none';
    }
  }

  const catEl = document.getElementById('modal-category');
  const statusEl = document.getElementById('modal-status');
  if (catEl) catEl.textContent = project.categoryLabel;
  if (statusEl) statusEl.textContent = `${project.status} • ${project.year}`;

  document.getElementById('modal-title').textContent = project.name;
  document.getElementById('modal-subtitle').textContent = `${project.title} (${project.year})`;
  document.getElementById('modal-desc').textContent = project.fullDesc;

  const highlightsEl = document.getElementById('modal-highlights');
  highlightsEl.innerHTML = project.highlights
    .map(h => `<li style="margin-bottom: 8px; color: var(--text-secondary); font-size: 0.92rem; line-height: 1.6;">${h}</li>`)
    .join('');

  document.getElementById('modal-arch').textContent = project.architecture;

  // Render additional microservice / backend repositories if present
  const extraWrap = document.getElementById('modal-extra-repos-wrap');
  const extraContainer = document.getElementById('modal-extra-repos');
  if (extraWrap && extraContainer) {
    if (Array.isArray(project.additionalRepos) && project.additionalRepos.length > 0) {
      extraContainer.innerHTML = project.additionalRepos
        .map(r => `<a href="${r.url}" target="_blank" rel="noopener noreferrer" class="modal-extra-repo-link"><span>⬡</span> ${r.name} ↗</a>`)
        .join('');
      extraWrap.style.display = 'block';
    } else {
      extraContainer.innerHTML = '';
      extraWrap.style.display = 'none';
    }
  }

  const tagsEl = document.getElementById('modal-tags');
  tagsEl.innerHTML = project.skills
    .map(s => `<span class="skill-tag">${s}</span>`)
    .join('');

  document.getElementById('modal-github').href = project.githubUrl;
  document.getElementById('modal-linkedin').href = project.linkedinAddUrl;

  // Wire copy architecture button
  const copyArchBtn = document.getElementById('modal-copy-arch');
  if (copyArchBtn) {
    copyArchBtn.onclick = () => {
      navigator.clipboard?.writeText(project.architecture).then(() => {
        showToast(`✓ Copied ${project.name} architecture diagram`);
      }).catch(() => {
        showToast('Unable to access clipboard');
      });
    };
  }

  // Wire Prev / Next project modal navigation
  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');
  if (prevBtn) {
    const prevProject = PROJECTS_DATA[(projectIdx - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
    prevBtn.onclick = () => window.openProjectModal(prevProject.id);
    prevBtn.title = `Previous: ${prevProject.name}`;
  }
  if (nextBtn) {
    const nextProject = PROJECTS_DATA[(projectIdx + 1) % PROJECTS_DATA.length];
    nextBtn.onclick = () => window.openProjectModal(nextProject.id);
    nextBtn.title = `Next: ${nextProject.name}`;
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  const box = modal.querySelector('.modal-box');
  if (box) box.scrollTop = 0;
};

window.closeProjectModal = function() {
  const modal = document.getElementById('project-modal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    currentModalProjectId = null;
  }
};

/* ===================================================================
   3. Upgraded ESP8266 Hardware Test Bench & Interactive Serial Shell
   =================================================================== */
function initHardwareBench() {
  const lamps = [
    { el: document.getElementById('lamp-1'), gpio: 12, name: 'Octagon', watts: 5 },
    { el: document.getElementById('lamp-2'), gpio: 13, name: 'Center', watts: 5 },
    { el: document.getElementById('lamp-3'), gpio: 14, name: 'Tassels', watts: 5 }
  ];
  const term = document.getElementById('bench-log');
  const loadEl = document.getElementById('bench-load');
  const currentEl = document.getElementById('bench-current');
  const heapEl = document.getElementById('bench-heap');
  const uptimeEl = document.getElementById('bench-uptime');
  const rssiEl = document.getElementById('bench-rssi');
  const speedInput = document.getElementById('pattern-speed');
  const speedLabel = document.getElementById('pattern-speed-label');
  const patternChips = document.querySelectorAll('.pattern-chip');
  const cliForm = document.getElementById('bench-cli-form');
  const cliInput = document.getElementById('bench-cmd-input');
  const clearBtn = document.getElementById('btn-bench-clear');

  if (!lamps[0].el || !term) return;

  let activePattern = 'manual';
  let patternTimer = null;
  let patternStep = 0;
  let intervalMs = speedInput ? parseInt(speedInput.value, 10) : 450;
  let bootTimestamp = Date.now();
  let freeHeapBytes = 42120;

  function log(msg, cls = '') {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    const line = document.createElement('div');
    if (cls) line.className = cls;
    line.textContent = `[${time}] ${msg}`;
    term.appendChild(line);
    // Keep console bounded to 80 lines for snappy performance
    while (term.children.length > 80) {
      term.removeChild(term.firstChild);
    }
    term.scrollTop = term.scrollHeight;
  }

  function updateTelemetry() {
    const activeCount = lamps.filter(l => l.el.classList.contains('on')).length;
    const totalWatts = activeCount * 5;
    const currentMa = Math.round((totalWatts / 230) * 1000);
    if (loadEl) loadEl.textContent = `${totalWatts.toFixed(1)} W`;
    if (currentEl) currentEl.textContent = `${currentMa} mA`;
    if (heapEl) heapEl.textContent = `${(freeHeapBytes / 1024).toFixed(1)} KB`;
  }

  function setLampState(lampObj, isOn, silent = false) {
    lampObj.el.classList.toggle('on', isOn);
    lampObj.el.setAttribute('aria-pressed', String(isOn));
    if (!silent) {
      log(`GPIO ${lampObj.gpio} -> ${isOn ? 'HIGH (ON)' : 'LOW (OFF)'} | Relay '${lampObj.name}' switched.`, isOn ? 'log-ok' : '');
    }
    updateTelemetry();
  }

  function toggleLamp(lampObj) {
    if (activePattern !== 'manual') {
      setPattern('manual', true);
    }
    setLampState(lampObj, !lampObj.el.classList.contains('on'));
  }

  function stopPatternLoop() {
    if (patternTimer) {
      clearInterval(patternTimer);
      patternTimer = null;
    }
  }

  function tickPattern() {
    if (activePattern === 'chase') {
      const idx = patternStep % 3;
      lamps.forEach((l, i) => setLampState(l, i === idx, true));
    } else if (activePattern === 'wave') {
      const states = [
        [true, false, false],
        [true, true, false],
        [true, true, true],
        [false, true, true],
        [false, false, true],
        [false, false, false]
      ];
      const frame = states[patternStep % states.length];
      lamps.forEach((l, i) => setLampState(l, frame[i], true));
    } else if (activePattern === 'strobe') {
      const on = patternStep % 2 === 0;
      lamps.forEach(l => setLampState(l, on, true));
    } else if (activePattern === 'alternate') {
      const even = patternStep % 2 === 0;
      setLampState(lamps[0], even, true);
      setLampState(lamps[1], !even, true);
      setLampState(lamps[2], even, true);
    }
    patternStep++;
  }

  function setPattern(mode, silent = false) {
    const valid = ['manual', 'chase', 'wave', 'strobe', 'alternate'];
    if (!valid.includes(mode)) return false;

    activePattern = mode;
    patternStep = 0;
    stopPatternLoop();

    patternChips.forEach(c => c.classList.toggle('active', c.dataset.pattern === mode));

    if (mode === 'manual') {
      if (!silent) log('Pattern sequencer paused -> Manual GPIO control active.', 'log-warn');
    } else {
      freeHeapBytes = 41480;
      tickPattern();
      patternTimer = setInterval(tickPattern, intervalMs);
      if (!silent) log(`StateMachine: Started '${mode.toUpperCase()}' sequence @ ${intervalMs}ms interval.`, 'log-accent');
    }
    updateTelemetry();
    return true;
  }

  // Click lamps directly or via GPIO buttons
  lamps.forEach(l => {
    l.el.addEventListener('click', () => toggleLamp(l));
  });
  document.getElementById('btn-gpio-12')?.addEventListener('click', () => toggleLamp(lamps[0]));
  document.getElementById('btn-gpio-13')?.addEventListener('click', () => toggleLamp(lamps[1]));
  document.getElementById('btn-gpio-14')?.addEventListener('click', () => toggleLamp(lamps[2]));

  document.getElementById('btn-all-toggle')?.addEventListener('click', () => {
    if (activePattern !== 'manual') setPattern('manual', true);
    const allOn = lamps.every(l => l.el.classList.contains('on'));
    lamps.forEach(l => setLampState(l, !allOn, true));
    log(allOn ? 'All 3 relays switched to LOW (OFF).' : 'All 3 relays switched to HIGH (ON) — 15.0W active load.', allOn ? '' : 'log-ok');
  });

  patternChips.forEach(chip => {
    chip.addEventListener('click', () => setPattern(chip.dataset.pattern));
  });

  if (speedInput) {
    speedInput.addEventListener('input', () => {
      intervalMs = parseInt(speedInput.value, 10);
      if (speedLabel) speedLabel.textContent = `${intervalMs} ms`;
      if (activePattern !== 'manual') {
        stopPatternLoop();
        patternTimer = setInterval(tickPattern, intervalMs);
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      term.innerHTML = '';
      log('Serial console buffer cleared.', 'log-accent');
    });
  }

  // Live uptime & subtle RSSI/heap telemetry loop
  setInterval(() => {
    const sec = Math.floor((Date.now() - bootTimestamp) / 1000);
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    if (uptimeEl) uptimeEl.textContent = `${h}:${m}:${s}`;
    if (rssiEl && sec % 4 === 0) {
      const rssi = -41 - Math.floor(Math.random() * 5);
      rssiEl.textContent = `WiFi ${rssi} dBm`;
    }
  }, 1000);

  // Interactive Serial CLI Processor
  function runSerialCommand(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    log(`> ${cmd}`, 'log-cmd');
    const parts = cmd.toLowerCase().split(/\s+/);
    const base = parts[0];

    if (base === 'help') {
      log('Commands: status | gpio <12|13|14> <on|off> | all <on|off> | pattern <manual|chase|wave|strobe|alternate> | heap | wifi | clear | reboot', 'log-accent');
    } else if (base === 'status') {
      const states = lamps.map(l => `GPIO${l.gpio}=${l.el.classList.contains('on') ? 'HIGH' : 'LOW'}`).join(' | ');
      log(`MODE=${activePattern.toUpperCase()} (${intervalMs}ms) | ${states}`, 'log-ok');
    } else if (base === 'heap') {
      freeHeapBytes = 41200 + Math.floor(Math.random() * 1100);
      updateTelemetry();
      log(`ESP.getFreeHeap() = ${freeHeapBytes} bytes | Flash: 4MB | CPU: 80MHz`, 'log-accent');
    } else if (base === 'wifi') {
      log('SSID: Home_Mesh | IP: 192.168.1.142 | Gateway: 192.168.1.1 | mDNS: vesak-ctrl.local', 'log-ok');
    } else if (base === 'clear') {
      term.innerHTML = '';
    } else if (base === 'reboot') {
      setPattern('manual', true);
      lamps.forEach(l => setLampState(l, false, true));
      bootTimestamp = Date.now();
      freeHeapBytes = 42120;
      updateTelemetry();
      log('ets Jan  8 2013, rst cause:2, boot mode:(3,6) — Soft reboot complete.', 'log-warn');
      log('[Server] Async HTTP Server listening on :80', 'log-ok');
    } else if (base === 'all' && (parts[1] === 'on' || parts[1] === 'off')) {
      setPattern('manual', true);
      const on = parts[1] === 'on';
      lamps.forEach(l => setLampState(l, on, true));
      log(`All relays set to ${on ? 'HIGH (ON)' : 'LOW (OFF)'}.`, on ? 'log-ok' : '');
    } else if (base === 'gpio') {
      const pin = parseInt(parts[1], 10);
      const target = lamps.find(l => l.gpio === pin);
      if (!target) {
        log(`Error: Unknown GPIO '${parts[1] || ''}'. Valid pins: 12, 13, 14.`, 'log-warn');
      } else if (parts[2] === 'on' || parts[2] === '1') {
        setPattern('manual', true);
        setLampState(target, true);
      } else if (parts[2] === 'off' || parts[2] === '0') {
        setPattern('manual', true);
        setLampState(target, false);
      } else {
        toggleLamp(target);
      }
    } else if (base === 'pattern') {
      const mode = parts[1] === 'stop' ? 'manual' : parts[1];
      if (!setPattern(mode)) {
        log('Usage: pattern <manual|chase|wave|strobe|alternate|stop>', 'log-warn');
      }
    } else {
      log(`Unknown command '${cmd}'. Type 'help' to see available firmware commands.`, 'log-warn');
    }
  }

  if (cliForm && cliInput) {
    cliForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runSerialCommand(cliInput.value);
      cliInput.value = '';
    });
  }

  document.querySelectorAll('.cli-hint-chip[data-cmd]').forEach(chip => {
    chip.addEventListener('click', () => {
      runSerialCommand(chip.dataset.cmd);
    });
  });

  updateTelemetry();

  // Expose lightweight API for Command Palette
  window.hardwareBenchAPI = {
    setPattern,
    runSerialCommand
  };
}

/* ===================================================================
   4. Contact Actions & Toast Feedback
   =================================================================== */
function initContactActions() {
  const copyBtn = document.getElementById('copy-email-btn');
  const whatsappBtn = document.getElementById('btn-send-whatsapp');
  const form = document.getElementById('contact-form');

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText('mesandasethumika@gmail.com').then(() => {
        showToast('✓ Email (mesandasethumika@gmail.com) copied to clipboard');
      });
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const name = document.getElementById('contact-name')?.value || 'A visitor';
      const msg = document.getElementById('contact-msg')?.value || 'Hi Mesanda, I saw your portfolio and would like to connect.';
      const url = `https://wa.me/94704606591?text=${encodeURIComponent(`Hi Mesanda, my name is ${name}.\n\n${msg}`)}`;
      window.open(url, '_blank');
    });
  }

  if (form) {
    const submitBtn = document.getElementById('btn-submit-contact') || form.querySelector('button[type="submit"]');
    const statusBox = document.getElementById('contact-form-status');

    function setStatus(type, message) {
      if (!statusBox) return;
      statusBox.className = `form-status-alert form-status-${type}`;
      statusBox.innerHTML = message;
      statusBox.style.display = 'block';
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value.trim();
      const email = document.getElementById('contact-email')?.value.trim();
      const msg = document.getElementById('contact-msg')?.value.trim();

      if (!name || !email || !msg) {
        setStatus('error', 'Please fill out all fields before submitting.');
        return;
      }

      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right: 6px; vertical-align: -2px;">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
        </svg>
        Sending Direct Message...
      `;
      setStatus('loading', 'Transmitting directly to Mesanda\'s inbox...');

      try {
        const response = await fetch('https://formsubmit.co/ajax/mesandasethumika@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            message: msg,
            _subject: `New Portfolio Message from ${name} (${email})`,
            _captcha: 'false',
            _template: 'table'
          })
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok && (data.success === 'true' || data.success === true)) {
          setStatus('success', `
            <strong>✓ Message sent directly to Mesanda!</strong>
            <p style="margin: 4px 0 0 0; font-size: 0.85rem; opacity: 0.95;">
              Thank you, ${name}. Your message has landed in my inbox and I will reply to <strong>${email}</strong> shortly.
            </p>
          `);
          form.reset();
          submitBtn.innerHTML = '✓ Message Delivered';
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }, 4500);
        } else if (data.message && data.message.includes('Activation')) {
          setStatus('success', `
            <strong>✓ Transmission initiated!</strong>
            <p style="margin: 4px 0 0 0; font-size: 0.85rem; opacity: 0.95;">
              Your message was received! (FormSubmit sent a 1-click activation link to mesandasethumika@gmail.com for first-time verification).
            </p>
          `);
          form.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        } else {
          throw new Error(data.message || 'Delivery service returned an error.');
        }
      } catch (err) {
        const mailtoFallback = `mailto:mesandasethumika@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${msg}`)}`;
        setStatus('error', `
          <strong>Notice:</strong> Could not auto-deliver (${err.message || 'Network'}).<br>
          <div style="margin-top: 8px;">
            <a href="${mailtoFallback}" class="btn btn-secondary btn-sm" style="display: inline-block; margin-right: 8px;">Open Email Client ↗</a>
            <a href="https://wa.me/94704606591?text=${encodeURIComponent(`Hi Mesanda, my name is ${name} (${email}):\n\n${msg}`)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" style="display: inline-block;">Send on WhatsApp ↗</a>
          </div>
        `);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  }
}

/* ===================================================================
   5. Active Scroll Navigation & Back to Top
   =================================================================== */
function initNavAndBackToTop() {
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const backToTop = document.getElementById('back-to-top');

  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const mobileClose = document.getElementById('mobile-nav-close');
  const mobileBackdrop = document.getElementById('mobile-nav-backdrop');

  function openMobileNav() {
    if (!mobileDrawer || !navToggle) return;
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    if (!mobileDrawer || !navToggle) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  window.closeMobileNavDrawer = closeMobileNav;

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileClose) mobileClose.addEventListener('click', closeMobileNav);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileNav);

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1140 && mobileDrawer && mobileDrawer.classList.contains('open')) {
      closeMobileNav();
    }
  });

  let scrollTick = false;
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      const scrollPos = window.scrollY;

      if (backToTop) {
        backToTop.classList.toggle('visible', scrollPos > 400);
      }

      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 150;
        if (scrollPos >= top) {
          current = section.getAttribute('id');
        }
      });

      desktopNavLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });

      mobileNavLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
      scrollTick = false;
    });
  }, { passive: true });

  function handleLinkClick(link, isMobile = false) {
    link.addEventListener('click', () => {
      if (isMobile) closeMobileNav();
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          const beam = targetSection.querySelector('.section-beam-sweep');
          if (beam) {
            beam.classList.remove('active');
            void beam.offsetWidth;
            beam.classList.add('active');
          }
        }
      }
    });
  }

  desktopNavLinks.forEach(link => handleLinkClick(link, false));
  mobileNavLinks.forEach(link => handleLinkClick(link, true));

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ===================================================================
   6. Optimized Mouse Card Spotlight (RAF-Throttled, No Layout Thrash)
   =================================================================== */
function initCardSpotlight() {
  const selector = '.project-card, .spec-card, .portrait-frame, .bench-card, .timeline-card, .contact-card, .circuit-box, .arsenal-card';
  let mouseX = 0;
  let mouseY = 0;
  let rafPending = false;

  function applySpotlight() {
    const vh = window.innerHeight;
    document.querySelectorAll(selector).forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > vh + 40) return;
      card.style.setProperty('--mouse-x', `${(mouseX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--mouse-y', `${(mouseY - rect.top).toFixed(1)}px`);
    });
    rafPending = false;
  }

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(applySpotlight);
    }
  }, { passive: true });
}

/* ===================================================================
   7. Distinct Cinematic Section Transitions (Intersection Observer)
   =================================================================== */
function initScrollReveal() {
  const selector = [
    '.reveal',
    '.reveal-scale',
    '.section-beam-sweep',
    '.spec-deck-1',
    '.spec-deck-2',
    '.spec-deck-3',
    '.work-slide-left',
    '.work-slide-right',
    '.circuit-box',
    '.hardware-aperture',
    '.timeline-card-step',
    '.cert-card-flip',
    '.contact-converge-left',
    '.contact-converge-right',
    '.showcase-visual-right',
    '.showcase-visual-left'
  ].join(', ');

  const elements = document.querySelectorAll(selector);

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ===================================================================
   8. Subtle 3D Tilt on Portrait Card
   =================================================================== */
function initPortrait3DTilt() {
  const frame = document.querySelector('.portrait-frame');
  if (!frame) return;

  frame.addEventListener('mousemove', (e) => {
    const rect = frame.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const tiltX = (y / rect.height) * -8;
    const tiltY = (x / rect.width) * 8;

    frame.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
  });

  frame.addEventListener('mouseleave', () => {
    frame.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
  });
}

/* ===================================================================
   9. Startup Preloader & Lifting Curtain Reveal (thevinuvinan style)
   =================================================================== */
function initSiteEntryAnimation() {
  const splash = document.getElementById('splashscreen');
  const loaderBar = document.getElementById('loaderBar');
  const loaderPercent = document.getElementById('loaderPercent');
  const sheen = document.getElementById('hero-3d-sheen');
  const skipBtn = document.getElementById('entry-skip-btn');
  const replayBtn = document.getElementById('btn-replay-intro');
  const mobileReplayBtn = document.getElementById('mobile-btn-replay-intro');

  if (!splash || !loaderBar || !loaderPercent) return;

  let currentTimer = null;
  let isComplete = false;
  let percent = 0;

  function updateLoader(p) {
    loaderPercent.textContent = (p < 10 ? '0' : '') + p;
    loaderBar.style.width = p + '%';
  }

  function runSequence() {
    isComplete = false;
    percent = 0;
    splash.style.display = 'flex';
    splash.style.pointerEvents = 'all';
    splash.classList.remove('splashscreen--ready', 'splashscreen--merged', 'splashscreen--is-hidden');
    document.body.classList.remove('site-entered');
    if (sheen) sheen.classList.remove('hero__3d-sheen--flash');
    updateLoader(0);

    const startTime = Date.now();
    const minDuration = 1200;

    if (currentTimer) clearInterval(currentTimer);

    currentTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const targetProgress = Math.min(100, Math.floor((elapsed / minDuration) * 100));

      if (targetProgress > percent) {
        percent = targetProgress;
        updateLoader(percent);
      }

      if (percent >= 100) {
        clearInterval(currentTimer);
        triggerCurtainReveal();
      }
    }, 20);
  }

  function triggerCurtainReveal() {
    if (isComplete) return;
    isComplete = true;
    if (currentTimer) clearInterval(currentTimer);

    percent = 100;
    updateLoader(100);
    splash.classList.add('splashscreen--ready');

    setTimeout(() => {
      splash.classList.add('splashscreen--merged', 'splashscreen--is-hidden');
      document.body.classList.add('site-entered');

      if (sheen) {
        sheen.classList.remove('hero__3d-sheen--flash');
        void sheen.offsetWidth;
        sheen.classList.add('hero__3d-sheen--flash');
      }

      setTimeout(() => {
        splash.style.display = 'none';
        splash.style.pointerEvents = 'none';
      }, 950);
    }, 200);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerCurtainReveal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') && !isComplete && splash.style.display !== 'none') {
      triggerCurtainReveal();
    }
  });

  function handleReplay(e) {
    if (e) e.preventDefault();
    if (typeof window.closeMobileNavDrawer === 'function') window.closeMobileNavDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => runSequence(), 120);
  }

  window.replaySiteIntro = handleReplay;

  if (replayBtn) replayBtn.addEventListener('click', handleReplay);
  if (mobileReplayBtn) mobileReplayBtn.addEventListener('click', handleReplay);

  runSequence();
}

/* ===================================================================
   10. Running Bottom Bar Experience Ticker Toggle + Restore Pill
   =================================================================== */
function initRunningBottomBar() {
  const bar = document.getElementById('running-bottom-bar');
  const toggleBtn = document.getElementById('running-toggle-btn');
  const restorePill = document.getElementById('running-restore-pill');
  if (!bar || !toggleBtn) return;

  function setMinimized(minimized) {
    bar.classList.toggle('minimized', minimized);
    if (restorePill) restorePill.classList.toggle('visible', minimized);
    toggleBtn.setAttribute('title', minimized ? 'Expand Banner' : 'Minimize Banner');
    toggleBtn.setAttribute('aria-label', minimized ? 'Expand Banner' : 'Minimize Banner');
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMinimized(!bar.classList.contains('minimized'));
  });

  if (restorePill) {
    restorePill.addEventListener('click', () => setMinimized(false));
  }
}

/* ===================================================================
   11. Interactive 3D Design Showcase Controller
   =================================================================== */
function init3DDesignShowcase() {
  const stages = [
    {
      stageEl: document.getElementById('app-stage'),
      cardEl: document.getElementById('app-3d-card'),
      glowEl: document.querySelector('#app-stage .stage-ambient-glow'),
      chips: document.querySelectorAll('#app-stage .hud-3d-chip'),
      baseRotation: { x: 6, y: -8 }
    },
    {
      stageEl: document.getElementById('web-stage'),
      cardEl: document.getElementById('web-3d-card'),
      glowEl: document.querySelector('#web-stage .stage-ambient-glow'),
      chips: document.querySelectorAll('#web-stage .hud-3d-chip'),
      baseRotation: { x: 6, y: 8 }
    }
  ];

  stages.forEach(({ stageEl, cardEl, glowEl, chips, baseRotation }) => {
    if (!stageEl || !cardEl) return;

    let targetRotX = baseRotation.x;
    let targetRotY = baseRotation.y;
    let currentRotX = baseRotation.x;
    let currentRotY = baseRotation.y;
    let isHovering = false;
    let animFrame = null;

    function renderTilt() {
      currentRotX += (targetRotX - currentRotX) * 0.12;
      currentRotY += (targetRotY - currentRotY) * 0.12;

      if (!cardEl.classList.contains('auto-orbit')) {
        cardEl.style.transform = `perspective(1100px) rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) translateY(${isHovering ? '-12px' : '0px'}) scale3d(1.02, 1.02, 1.02)`;
      }

      if (isHovering || Math.abs(targetRotX - currentRotX) > 0.05 || Math.abs(targetRotY - currentRotY) > 0.05) {
        animFrame = requestAnimationFrame(renderTilt);
      } else {
        animFrame = null;
      }
    }

    function onPointerMove(clientX, clientY) {
      if (cardEl.classList.contains('auto-orbit')) return;

      const rect = stageEl.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const normX = Math.max(-1, Math.min(1, ((x / rect.width) - 0.5) * 2));
      const normY = Math.max(-1, Math.min(1, ((y / rect.height) - 0.5) * 2));

      targetRotX = baseRotation.x + (-normY * 16);
      targetRotY = baseRotation.y + (normX * 18);

      if (glowEl) {
        glowEl.style.transform = `translate(calc(-50% + ${(normX * 50).toFixed(1)}px), calc(-50% + ${(normY * 50).toFixed(1)}px))`;
      }

      chips.forEach((chip, i) => {
        const factor = (i + 1) * 7;
        const depth = 55 + (i * 12);
        chip.style.transform = `translateZ(${depth}px) translate3d(${(normX * factor).toFixed(1)}px, ${(normY * factor).toFixed(1)}px, 0)`;
      });

      if (!animFrame) {
        animFrame = requestAnimationFrame(renderTilt);
      }
    }

    stageEl.addEventListener('mousemove', (e) => {
      isHovering = true;
      cardEl.style.animationPlayState = 'paused';
      onPointerMove(e.clientX, e.clientY);
    });

    stageEl.addEventListener('mouseleave', () => {
      isHovering = false;
      cardEl.style.animationPlayState = 'running';
      targetRotX = baseRotation.x;
      targetRotY = baseRotation.y;

      if (glowEl) glowEl.style.transform = 'translate(-50%, -50%)';

      chips.forEach((chip, i) => {
        const depth = 55 + (i * 12);
        chip.style.transform = `translateZ(${depth}px) translate3d(0, 0, 0)`;
      });

      if (!animFrame) {
        animFrame = requestAnimationFrame(renderTilt);
      }
    });

    stageEl.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    stageEl.addEventListener('touchend', () => {
      targetRotX = baseRotation.x;
      targetRotY = baseRotation.y;
      if (!animFrame) animFrame = requestAnimationFrame(renderTilt);
    });
  });

  document.querySelectorAll('.btn-orbit-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const targetCard = document.getElementById(targetId);
      if (!targetCard) return;

      const isOrbiting = targetCard.classList.toggle('auto-orbit');
      btn.classList.toggle('orbit-active', isOrbiting);

      const textSpan = btn.querySelector('.orbit-text');
      if (textSpan) {
        textSpan.textContent = isOrbiting ? 'Auto Orbit: ON ✦' : 'Auto Orbit: OFF';
      }

      if (isOrbiting) {
        targetCard.style.animationPlayState = 'running';
      } else {
        targetCard.style.transform = '';
      }
    });
  });
}

/* ===================================================================
   12. Signature 3D Hero Name Controller (Fixed #about Scroll Target)
   =================================================================== */
function init3DHeroName() {
  const introSection = document.querySelector('.introduction');
  const introName = document.getElementById('intro-name-3d');
  const arrow = document.querySelector('.introduction__arrow');
  if (!introSection || !introName) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let isMoving = false;
  let animId = null;

  function update3D() {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;

    introName.style.transform = `perspective(1000px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg) translateZ(35px) scale(1.02)`;

    const normX = currentY / 22;
    const normY = -currentX / 18;
    const sx = (-normX * 8).toFixed(1);
    const sy = (1 + (-normY * 6)).toFixed(1);

    introName.style.textShadow = `
      ${sx * 0.1}px ${+sy + 1}px 0 #ffe6e2,
      ${sx * 0.2}px ${+sy + 2}px 0 #ffcec7,
      ${sx * 0.3}px ${+sy + 3}px 0 #ffb5ab,
      ${sx * 0.4}px ${+sy + 4}px 0 #ff998c,
      ${sx * 0.5}px ${+sy + 5}px 0 #ff8070,
      ${sx * 0.6}px ${+sy + 6}px 0 #ff6652,
      ${sx * 0.7}px ${+sy + 7}px 0 #ea5340,
      ${sx * 0.8}px ${+sy + 8}px 0 #d5412e,
      ${sx * 0.9}px ${+sy + 9}px 0 #bf321f,
      ${sx}px ${+sy + 10}px 0 #a92412,
      0 12px 3px rgba(0, 0, 0, 0.22),
      0 24px 40px rgba(255, 102, 82, 0.55),
      0 38px 70px rgba(0, 0, 0, 0.65)
    `;

    if (isMoving || Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
      animId = requestAnimationFrame(update3D);
    } else {
      animId = null;
    }
  }

  function handlePointer(clientX, clientY) {
    const rect = introSection.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const normX = Math.max(-1, Math.min(1, ((x / rect.width) - 0.5) * 2));
    const normY = Math.max(-1, Math.min(1, ((y / rect.height) - 0.5) * 2));

    targetX = -normY * 18;
    targetY = normX * 22;

    if (!animId) animId = requestAnimationFrame(update3D);
  }

  introSection.addEventListener('mousemove', (e) => {
    isMoving = true;
    handlePointer(e.clientX, e.clientY);
  });

  introSection.addEventListener('mouseleave', () => {
    isMoving = false;
    targetX = 0;
    targetY = 0;
    if (!animId) animId = requestAnimationFrame(update3D);
  });

  introSection.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  introSection.addEventListener('touchend', () => {
    targetX = 0;
    targetY = 0;
    if (!animId) animId = requestAnimationFrame(update3D);
  });

  // Fixed: smoothly scroll to #about (previously pointed to nonexistent #overview)
  if (arrow) {
    arrow.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('about');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* ===================================================================
   13. Interactive Resume Preview Modal
   =================================================================== */
function initResumeModal() {
  const modal = document.getElementById('resume-modal');
  const closeBtn = document.getElementById('resume-modal-close');
  const iframe = document.getElementById('resume-iframe');
  const triggers = [
    document.getElementById('btn-open-resume'),
    document.getElementById('mobile-btn-open-resume'),
    ...document.querySelectorAll('.js-open-resume')
  ].filter(Boolean);

  if (!modal) return;

  function openResumeModal() {
    if (typeof window.closeMobileNavDrawer === 'function') window.closeMobileNavDrawer();
    if (iframe && !iframe.getAttribute('src')) {
      iframe.setAttribute('src', 'assets/Mesanda_Sethumika_Resume.pdf#view=FitH');
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeResumeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  window.openResumeModal = openResumeModal;
  window.closeResumeModal = closeResumeModal;

  triggers.forEach(btn => btn.addEventListener('click', openResumeModal));
  if (closeBtn) closeBtn.addEventListener('click', closeResumeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeResumeModal();
  });
}

/* ===================================================================
   14. Developer Command Palette (Ctrl+K / ⌘K)
   =================================================================== */
function initCommandPalette() {
  const overlay = document.getElementById('cmd-palette-modal');
  const input = document.getElementById('cmd-input');
  const resultsEl = document.getElementById('cmd-results');
  const openBtn = document.getElementById('btn-cmd-palette');
  const mobileOpenBtn = document.getElementById('mobile-btn-cmd-palette');
  if (!overlay || !input || !resultsEl) return;

  const commands = [
    // Quick Actions
    {
      group: 'Quick Actions',
      icon: '📄',
      title: 'Preview Official Resume (PDF)',
      sub: 'Open Mesanda Sethumika CV in interactive viewer',
      tag: 'CV',
      keywords: 'cv resume pdf download hire',
      run: () => window.openResumeModal && window.openResumeModal()
    },
    {
      group: 'Quick Actions',
      icon: '📋',
      title: 'Copy Contact Email',
      sub: 'mesandasethumika@gmail.com',
      tag: 'Copy',
      keywords: 'email mail contact copy',
      run: () => {
        navigator.clipboard?.writeText('mesandasethumika@gmail.com').then(() => {
          showToast('✓ Email (mesandasethumika@gmail.com) copied to clipboard');
        });
      }
    },
    {
      group: 'Quick Actions',
      icon: '🤖',
      title: 'Play: Autonomous Ward Rover Sandbox',
      sub: 'Drive or test ultrasonic obstacle avoidance live on canvas',
      tag: 'Playable',
      keywords: 'rover robot game play autonomous ultrasonic arduino sandbox fun',
      run: () => {
        document.getElementById('rover-sandbox')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('🤖 Autonomous Ward Rover Sandbox ready!');
      }
    },
    {
      group: 'Quick Actions',
      icon: '⚡',
      title: 'Run ESP8266 Vesak Chase Pattern',
      sub: 'Jump to Hardware Lab & activate relay chase sequencer',
      tag: 'IoT Lab',
      keywords: 'esp8266 hardware iot relay chase pattern bench',
      run: () => {
        document.getElementById('hardware')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => window.hardwareBenchAPI?.setPattern('chase'), 350);
        showToast('⚡ ESP8266 Vesak Chase pattern activated');
      }
    },
    {
      group: 'Quick Actions',
      icon: '↺',
      title: 'Replay Cinematic Entry Preloader',
      sub: 'Restart the 3D curtain reveal animation',
      tag: 'FX',
      keywords: 'intro replay splash animation preloader',
      run: () => window.replaySiteIntro && window.replaySiteIntro()
    },
    {
      group: 'Quick Actions',
      icon: '🐙',
      title: 'Open GitHub Profile (@mesanda456)',
      sub: '38+ public engineering repositories',
      tag: 'External',
      keywords: 'github code repos source',
      run: () => window.open('https://github.com/mesanda456', '_blank', 'noopener,noreferrer')
    },
    {
      group: 'Quick Actions',
      icon: '💼',
      title: 'Open LinkedIn Profile',
      sub: 'linkedin.com/in/mesanda-sethumika',
      tag: 'External',
      keywords: 'linkedin network profile career',
      run: () => window.open('https://www.linkedin.com/in/mesanda-sethumika/', '_blank', 'noopener,noreferrer')
    },
    // Sections
    ...[
      { id: 'about', icon: '👤', title: 'About & Core Metrics', sub: 'Disciplines, DFAR internship & NIBM CS degree' },
      { id: 'app-design', icon: '📱', title: '3D App Showcase — lingua-flip', sub: 'Flutter, Riverpod & SuperMemo SM-2' },
      { id: 'web-design', icon: '🏥', title: '3D Web Showcase — MediConnect', sub: '5 Spring Boot Microservices & Gemini AI' },
      { id: 'hardware', icon: '🔌', title: 'ESP8266 Interactive Hardware Lab', sub: 'Live relay switcher, sequencer & serial CLI' },
      { id: 'brands', icon: '🛠️', title: 'Technical Arsenal & Stack Matrix', sub: 'Interactive technology breakdown' },
      { id: 'work', icon: '🚀', title: 'Latest Projects & GitHub Pulse', sub: 'Featured slider, 8 codebases & live repos' },
      { id: 'credentials', icon: '🎓', title: 'Experience, Credentials & References', sub: 'DFAR, NIBM, certifications & referees' },
      { id: 'contact', icon: '✉️', title: 'Contact & Direct Message', sub: 'Email form, WhatsApp & Colombo local time' }
    ].map(sec => ({
      group: 'Navigate Sections',
      icon: sec.icon,
      title: sec.title,
      sub: sec.sub,
      tag: 'Section',
      keywords: `${sec.id} ${sec.title} ${sec.sub}`,
      run: () => document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' })
    })),
    // All 8 Engineering Projects
    ...(typeof PROJECTS_DATA !== 'undefined' ? PROJECTS_DATA.map(p => ({
      group: 'Engineering Case Studies',
      icon: '📐',
      title: p.name,
      sub: `${p.title} • ${p.skills.slice(0, 3).join(', ')}`,
      tag: p.categoryLabel,
      keywords: `${p.name} ${p.title} ${p.categoryLabel} ${(p.skills || []).join(' ')}`,
      run: () => window.openProjectModal && window.openProjectModal(p.id)
    })) : [])
  ];

  let filtered = [...commands];
  let selectedIdx = 0;

  function renderResults() {
    const q = input.value.trim().toLowerCase();
    filtered = q
      ? commands.filter(c => `${c.title} ${c.sub} ${c.keywords} ${c.tag}`.toLowerCase().includes(q))
      : [...commands];

    if (selectedIdx >= filtered.length) selectedIdx = 0;

    if (filtered.length === 0) {
      resultsEl.innerHTML = `<div class="cmd-empty">No commands or projects matching "${input.value}"</div>`;
      return;
    }

    let html = '';
    let lastGroup = '';
    filtered.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        html += `<div class="cmd-group-label">${item.group}</div>`;
        lastGroup = item.group;
      }
      html += `
        <button type="button" class="cmd-item ${idx === selectedIdx ? 'selected' : ''}" data-idx="${idx}" role="option" aria-selected="${idx === selectedIdx}">
          <div class="cmd-item-left">
            <span class="cmd-item-icon">${item.icon}</span>
            <div style="min-width: 0;">
              <div class="cmd-item-title">${item.title}</div>
              <div class="cmd-item-sub">${item.sub}</div>
            </div>
          </div>
          <span class="cmd-item-tag">${item.tag}</span>
        </button>
      `;
    });

    resultsEl.innerHTML = html;

    resultsEl.querySelectorAll('.cmd-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        executeItem(idx);
      });
      btn.addEventListener('mouseenter', () => {
        selectedIdx = parseInt(btn.dataset.idx, 10);
        resultsEl.querySelectorAll('.cmd-item').forEach((el, i) => {
          el.classList.toggle('selected', i === selectedIdx);
        });
      });
    });
  }

  function executeItem(idx) {
    const item = filtered[idx];
    if (!item) return;
    closePalette();
    setTimeout(() => item.run(), 40);
  }

  function openPalette() {
    if (typeof window.closeMobileNavDrawer === 'function') window.closeMobileNavDrawer();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    input.value = '';
    selectedIdx = 0;
    renderResults();
    setTimeout(() => input.focus(), 40);
  }

  function closePalette() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  window.openCommandPalette = openPalette;
  window.closeCommandPalette = closePalette;

  openBtn?.addEventListener('click', openPalette);
  mobileOpenBtn?.addEventListener('click', openPalette);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePalette();
  });

  input.addEventListener('input', () => {
    selectedIdx = 0;
    renderResults();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) {
        selectedIdx = (selectedIdx + 1) % filtered.length;
        renderResults();
        resultsEl.querySelector('.cmd-item.selected')?.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) {
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        renderResults();
        resultsEl.querySelector('.cmd-item.selected')?.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(selectedIdx);
    }
  });
}

/* ===================================================================
   15. Global Keyboard Shortcuts (Ctrl+K, Escape, Modal Arrows)
   =================================================================== */
function initGlobalKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName?.toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable;

    // Ctrl+K or Cmd+K toggles Command Palette
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const cmdOverlay = document.getElementById('cmd-palette-modal');
      if (cmdOverlay?.classList.contains('open')) {
        window.closeCommandPalette?.();
      } else {
        window.openCommandPalette?.();
      }
      return;
    }

    // Pressing '/' when not in an input opens Command Palette
    if (e.key === '/' && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const anyModalOpen = document.querySelector('.modal-overlay.open, .cmd-overlay.open');
      if (!anyModalOpen) {
        e.preventDefault();
        window.openCommandPalette?.();
        return;
      }
    }

    // Escape closes whichever overlay is currently open
    if (e.key === 'Escape') {
      if (document.getElementById('cmd-palette-modal')?.classList.contains('open')) {
        window.closeCommandPalette?.();
        return;
      }
      if (document.getElementById('resume-modal')?.classList.contains('open')) {
        window.closeResumeModal?.();
        return;
      }
      if (document.getElementById('project-modal')?.classList.contains('open')) {
        window.closeProjectModal?.();
        return;
      }
      if (document.getElementById('mobile-nav-drawer')?.classList.contains('open')) {
        window.closeMobileNavDrawer?.();
        return;
      }
    }

    // Left / Right arrows navigate between projects when Project Modal is open
    if (currentModalProjectId && document.getElementById('project-modal')?.classList.contains('open')) {
      if (e.key === 'ArrowRight') {
        document.getElementById('modal-next-btn')?.click();
      } else if (e.key === 'ArrowLeft') {
        document.getElementById('modal-prev-btn')?.click();
      }
    }
  });
}

/* ===================================================================
   16. Playable Autonomous Hospital Rover Sandbox (Ultrasonic Raycasting)
   =================================================================== */
function initRoverSandbox() {
  const canvas = document.getElementById('rover-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const scoreEl = document.getElementById('rover-score');
  const targetEl = document.getElementById('rover-target');
  const sonarEl = document.getElementById('rover-sonar');
  const headingEl = document.getElementById('rover-heading');
  const obsCountEl = document.getElementById('rover-obstacles-count');
  const statusEl = document.getElementById('rover-status');
  const modeAutoBtn = document.getElementById('rover-mode-auto');
  const modeManualBtn = document.getElementById('rover-mode-manual');
  const randomBtn = document.getElementById('rover-btn-random');
  const clearBtn = document.getElementById('rover-btn-clear');
  const soundBtn = document.getElementById('rover-btn-sound');
  const dpad = document.getElementById('rover-dpad');
  const hintEl = document.getElementById('rover-canvas-hint');

  // Logical simulation coordinates (scaled cleanly to canvas DPI)
  const W = 960;
  const H = 360;
  const ROVER_RADIUS = 16;
  const SONAR_RANGE = 155;
  const SONAR_ANGLES = [-0.82, -0.4, 0, 0.4, 0.82];

  const wards = [
    { id: 'PHARMACY', label: 'PHARMACY', x: 92, y: 78, color: '#38bdf8' },
    { id: 'ICU-02', label: 'ICU-02', x: 868, y: 78, color: '#ff6652' },
    { id: 'WARD-101', label: 'WARD 101', x: 92, y: 282, color: '#a855f7' },
    { id: 'WARD-204', label: 'WARD 204', x: 868, y: 282, color: '#10b981' }
  ];

  let mode = 'auto'; // 'auto' | 'manual'
  let soundEnabled = false;
  let audioCtx = null;
  let deliveries = 0;
  let targetWardIdx = 1; // Start delivering to ICU-02
  let isVisible = true;
  let frameCount = 0;

  const rover = {
    x: 155,
    y: 180,
    angle: 0,
    speed: 0,
    trail: [],
    stuckTicks: 0,
    evadeDir: 1,
    dispensePause: 0
  };

  let obstacles = [];
  let particles = [];
  let floatingTexts = [];
  const keys = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false };

  // Subtle Web Audio synthesizer (zero external assets)
  function playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.05) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore audio errors
    }
  }

  function playDeliveryChime() {
    playTone(587.33, 0.12, 'triangle', 0.06);
    setTimeout(() => playTone(880, 0.18, 'triangle', 0.06), 95);
    setTimeout(() => playTone(1174.66, 0.24, 'sine', 0.05), 190);
  }

  function isSafeForObstacle(x, y, r) {
    if (x < 155 || x > W - 155 || y < 48 || y > H - 48) return false;
    if (Math.hypot(x - rover.x, y - rover.y) < r + ROVER_RADIUS + 34) return false;
    for (const w of wards) {
      if (Math.hypot(x - w.x, y - w.y) < r + 62) return false;
    }
    return true;
  }

  function seedObstacles(count = 6) {
    obstacles = [];
    let attempts = 0;
    while (obstacles.length < count && attempts < 140) {
      attempts++;
      const r = 18 + Math.floor(Math.random() * 14);
      const x = 185 + Math.random() * (W - 370);
      const y = 58 + Math.random() * (H - 116);
      const overlaps = obstacles.some(o => Math.hypot(x - o.x, y - o.y) < o.r + r + 42);
      if (!overlaps && isSafeForObstacle(x, y, r)) {
        obstacles.push({ x, y, r, pulse: Math.random() * Math.PI * 2 });
      }
    }
    if (obsCountEl) obsCountEl.textContent = String(obstacles.length);
  }

  function castRay(originX, originY, angle) {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    let minDist = SONAR_RANGE;
    let hitType = 'none';

    // Wall intersections
    const margin = 10;
    if (dx > 0.001) {
      const t = (W - margin - originX) / dx;
      if (t > 0 && t < minDist) { minDist = t; hitType = 'wall'; }
    } else if (dx < -0.001) {
      const t = (margin - originX) / dx;
      if (t > 0 && t < minDist) { minDist = t; hitType = 'wall'; }
    }
    if (dy > 0.001) {
      const t = (H - margin - originY) / dy;
      if (t > 0 && t < minDist) { minDist = t; hitType = 'wall'; }
    } else if (dy < -0.001) {
      const t = (margin - originY) / dy;
      if (t > 0 && t < minDist) { minDist = t; hitType = 'wall'; }
    }

    // Circle obstacle intersections
    for (const o of obstacles) {
      const fx = originX - o.x;
      const fy = originY - o.y;
      const b = 2 * (fx * dx + fy * dy);
      const c = fx * fx + fy * fy - (o.r + 3) * (o.r + 3);
      const disc = b * b - 4 * c;
      if (disc >= 0) {
        const sqrtD = Math.sqrt(disc);
        const t = (-b - sqrtD) / 2;
        if (t > 0 && t < minDist) {
          minDist = t;
          hitType = 'obstacle';
        }
      }
    }

    return {
      dist: minDist,
      hitX: originX + dx * minDist,
      hitY: originY + dy * minDist,
      hitType
    };
  }

  function normalizeAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function spawnDeliveryBurst(x, y, color, wardLabel) {
    for (let i = 0; i < 24; i++) {
      const ang = (Math.PI * 2 * i) / 24 + Math.random() * 0.25;
      const spd = 1.4 + Math.random() * 3.4;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        color: i % 3 === 0 ? '#ffffff' : color
      });
    }
    floatingTexts.push({
      x, y: y - 16,
      text: `✓ PIN OK • DOSE DELIVERED (${wardLabel})`,
      life: 1.4,
      color: '#34d399'
    });
  }

  function selectNextWard(forcedIdx = null) {
    if (forcedIdx !== null && forcedIdx >= 0 && forcedIdx < wards.length) {
      targetWardIdx = forcedIdx;
    } else {
      const choices = wards.map((_, i) => i).filter(i => i !== targetWardIdx);
      targetWardIdx = choices[Math.floor(Math.random() * choices.length)];
    }
    if (targetEl) targetEl.textContent = wards[targetWardIdx].label;
  }

  function resolveCollisions() {
    const pad = ROVER_RADIUS + 10;
    rover.x = Math.max(pad, Math.min(W - pad, rover.x));
    rover.y = Math.max(pad, Math.min(H - pad, rover.y));

    for (const o of obstacles) {
      const dx = rover.x - o.x;
      const dy = rover.y - o.y;
      const dist = Math.hypot(dx, dy);
      const minD = ROVER_RADIUS + o.r + 2;
      if (dist < minD && dist > 0.001) {
        const push = minD - dist;
        rover.x += (dx / dist) * push;
        rover.y += (dy / dist) * push;
      }
    }
  }

  function update() {
    frameCount++;

    // Update particles & floating texts
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.95;
      p.vy *= 0.95;
      p.life -= 0.025;
    });
    particles = particles.filter(p => p.life > 0);

    floatingTexts.forEach(ft => {
      ft.y -= 0.45;
      ft.life -= 0.015;
    });
    floatingTexts = floatingTexts.filter(ft => ft.life > 0);

    // Cast 5 ultrasonic beams
    const rays = SONAR_ANGLES.map(offset => castRay(rover.x, rover.y, rover.angle + offset));
    const frontDist = rays[2].dist;

    if (rover.dispensePause > 0) {
      rover.dispensePause--;
      if (statusEl) statusEl.textContent = 'DISPENSING';
      return rays;
    }

    const target = wards[targetWardIdx];
    const distToTarget = Math.hypot(target.x - rover.x, target.y - rover.y);

    if (mode === 'auto') {
      const desiredAngle = Math.atan2(target.y - rover.y, target.x - rover.x);
      let angleDiff = normalizeAngle(desiredAngle - rover.angle);

      // Repulsive steering from ultrasonic sensors
      const leftClear = (rays[0].dist + rays[1].dist) * 0.5;
      const rightClear = (rays[3].dist + rays[4].dist) * 0.5;
      let statusLabel = 'NAVIGATING';

      if (frontDist < 85 || rays[1].dist < 62 || rays[3].dist < 62) {
        statusLabel = 'AVOIDING';
        const steerSign = leftClear > rightClear ? -1 : 1;
        const urgency = Math.max(0.12, (95 - Math.min(frontDist, rays[1].dist, rays[3].dist)) / 240);
        rover.angle = normalizeAngle(rover.angle + steerSign * urgency);
        rover.speed = frontDist < 42 ? 0.55 : 1.75;
      } else {
        const turnRate = Math.max(-0.085, Math.min(0.085, angleDiff * 0.16));
        rover.angle = normalizeAngle(rover.angle + turnRate);
        rover.speed = 2.45;
      }

      // Corner / pocket stuck recovery
      if (frontDist < 34) {
        rover.stuckTicks++;
        if (rover.stuckTicks > 18) {
          rover.angle = normalizeAngle(rover.angle + rover.evadeDir * 0.18);
          rover.speed = -0.7;
          if (rover.stuckTicks > 34) {
            rover.stuckTicks = 0;
            rover.evadeDir *= -1;
          }
        }
      } else {
        rover.stuckTicks = Math.max(0, rover.stuckTicks - 1);
      }

      rover.x += Math.cos(rover.angle) * rover.speed;
      rover.y += Math.sin(rover.angle) * rover.speed;
      if (statusEl) statusEl.textContent = statusLabel;
    } else {
      // Manual WASD / Arrow Drive
      const turnSpeed = 0.068;
      if (keys.ArrowLeft) rover.angle = normalizeAngle(rover.angle - turnSpeed);
      if (keys.ArrowRight) rover.angle = normalizeAngle(rover.angle + turnSpeed);

      if (keys.ArrowUp) {
        rover.speed = Math.min(3.1, rover.speed + 0.18);
      } else if (keys.ArrowDown) {
        rover.speed = Math.max(-1.8, rover.speed - 0.18);
      } else {
        rover.speed *= 0.88;
        if (Math.abs(rover.speed) < 0.05) rover.speed = 0;
      }

      rover.x += Math.cos(rover.angle) * rover.speed;
      rover.y += Math.sin(rover.angle) * rover.speed;

      if (statusEl) {
        statusEl.textContent = frontDist < 48 ? 'BRAKE ALERT!' : (Math.abs(rover.speed) > 0.2 ? 'MANUAL DRIVE' : 'IDLE');
      }
    }

    resolveCollisions();

    // Record glowing trail
    if (frameCount % 3 === 0 && Math.abs(rover.speed) > 0.2) {
      rover.trail.push({ x: rover.x, y: rover.y });
      if (rover.trail.length > 36) rover.trail.shift();
    }

    // Check target delivery arrival
    if (distToTarget < 34) {
      deliveries++;
      if (scoreEl) scoreEl.textContent = String(deliveries);
      spawnDeliveryBurst(target.x, target.y, target.color, target.label);
      playDeliveryChime();
      rover.dispensePause = 36;
      selectNextWard();
    }

    // Update HUD telemetry every 4 frames
    if (frameCount % 4 === 0) {
      if (sonarEl) sonarEl.textContent = `${Math.round(frontDist * 1.35)} cm`;
      if (headingEl) {
        const deg = (Math.round((rover.angle * 180) / Math.PI) + 360) % 360;
        headingEl.textContent = `${String(deg).padStart(3, '0')}°`;
      }
    }

    return rays;
  }

  function draw(rays) {
    ctx.clearRect(0, 0, W, H);

    // 1. Cyber Hospital Floor Grid
    ctx.fillStyle = '#050811';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.065)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Corridor dashed guide line
    ctx.save();
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.beginPath();
    ctx.moveTo(150, H / 2);
    ctx.lineTo(W - 150, H / 2);
    ctx.stroke();
    ctx.restore();

    // 2. Ward Rooms
    wards.forEach((w, idx) => {
      const isTarget = idx === targetWardIdx;
      const pulse = 0.5 + 0.5 * Math.sin(frameCount * 0.09);

      ctx.save();
      if (isTarget) {
        ctx.beginPath();
        ctx.arc(w.x, w.y, 44 + pulse * 10, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 102, 82, ${0.42 - pulse * 0.25})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.fillStyle = isTarget ? 'rgba(255, 102, 82, 0.14)' : 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = isTarget ? '#ff6652' : 'rgba(148, 163, 184, 0.26)';
      ctx.lineWidth = isTarget ? 2 : 1.2;

      const rw = 128;
      const rh = 72;
      ctx.beginPath();
      ctx.roundRect(w.x - rw / 2, w.y - rh / 2, rw, rh, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isTarget ? '#ffffff' : '#94a3b8';
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(w.label, w.x, w.y - 3);

      ctx.fillStyle = isTarget ? '#ff8b7b' : '#64748b';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillText(isTarget ? '● TARGET DOSE' : 'STANDBY', w.x, w.y + 15);
      ctx.restore();
    });

    // 3. Dynamic Obstacles
    obstacles.forEach(o => {
      const glow = 0.5 + 0.5 * Math.sin(frameCount * 0.06 + o.pulse);
      ctx.save();
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
      ctx.fill();
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.55 + glow * 0.35})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner hazard cross
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
      ctx.lineWidth = 1.5;
      const s = o.r * 0.38;
      ctx.beginPath();
      ctx.moveTo(o.x - s, o.y - s);
      ctx.lineTo(o.x + s, o.y + s);
      ctx.moveTo(o.x + s, o.y - s);
      ctx.lineTo(o.x - s, o.y + s);
      ctx.stroke();
      ctx.restore();
    });

    // 4. Rover Glowing Path Trail
    if (rover.trail.length > 1) {
      for (let i = 1; i < rover.trail.length; i++) {
        const alpha = (i / rover.trail.length) * 0.45;
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(rover.trail[i - 1].x, rover.trail[i - 1].y);
        ctx.lineTo(rover.trail[i].x, rover.trail[i].y);
        ctx.stroke();
      }
    }

    // 5. Ultrasonic Sonar Beams
    rays.forEach((ray, i) => {
      const danger = ray.dist < 56;
      const warn = ray.dist < 100;
      const color = danger ? 'rgba(255, 102, 82, 0.8)' : (warn ? 'rgba(251, 191, 36, 0.65)' : 'rgba(56, 189, 248, 0.34)');
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = i === 2 ? 2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(rover.x, rover.y);
      ctx.lineTo(ray.hitX, ray.hitY);
      ctx.stroke();

      if (ray.hitType !== 'none') {
        ctx.beginPath();
        ctx.arc(ray.hitX, ray.hitY, danger ? 4 : 3, 0, Math.PI * 2);
        ctx.fillStyle = danger ? '#ff6652' : '#fbbf24';
        ctx.fill();
      }
      ctx.restore();
    });

    // 6. Autonomous Rover Body
    ctx.save();
    ctx.translate(rover.x, rover.y);
    ctx.rotate(rover.angle);

    // Ambient shadow glow
    ctx.shadowColor = 'rgba(56, 189, 248, 0.65)';
    ctx.shadowBlur = 16;

    // Wheels
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-13, -16, 10, 4);
    ctx.fillRect(3, -16, 10, 4);
    ctx.fillRect(-13, 12, 10, 4);
    ctx.fillRect(3, 12, 10, 4);

    // Metallic Chassis
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-16, -12, 32, 24, 6);
    ctx.fill();
    ctx.stroke();

    // Medicine Compartment LED Cross
    ctx.shadowBlur = 0;
    ctx.fillStyle = rover.dispensePause > 0 ? '#34d399' : '#ff6652';
    ctx.fillRect(-5, -2, 10, 4);
    ctx.fillRect(-2, -5, 4, 10);

    // Front Ultrasonic Sensor Headlight Bar
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(13, -6, 3, 12);
    ctx.restore();

    // 7. Delivery Particles & Floating Status Labels
    particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    floatingTexts.forEach(ft => {
      ctx.save();
      ctx.globalAlpha = Math.min(1, Math.max(0, ft.life));
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.max(130, Math.min(W - 130, ft.x)), Math.max(24, ft.y));
      ctx.restore();
    });
  }

  function loop() {
    if (isVisible) {
      const rays = update();
      draw(rays);
    }
    requestAnimationFrame(loop);
  }

  // Click canvas: redirect to Ward if clicked inside a room, otherwise toggle obstacle
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;

    // Check if user clicked a Ward room
    const clickedWardIdx = wards.findIndex(w => Math.abs(x - w.x) < 68 && Math.abs(y - w.y) < 40);
    if (clickedWardIdx !== -1) {
      selectNextWard(clickedWardIdx);
      playTone(660, 0.08, 'sine', 0.04);
      showToast(`🤖 Rover redirected to ${wards[clickedWardIdx].label}`);
      return;
    }

    // Check if clicking existing obstacle -> remove it
    const existingIdx = obstacles.findIndex(o => Math.hypot(x - o.x, y - o.y) <= o.r + 8);
    if (existingIdx !== -1) {
      obstacles.splice(existingIdx, 1);
      playTone(320, 0.06, 'sine', 0.03);
    } else if (Math.hypot(x - rover.x, y - rover.y) > ROVER_RADIUS + 26) {
      obstacles.push({ x, y, r: 22, pulse: Math.random() * Math.PI * 2 });
      playTone(460, 0.06, 'triangle', 0.03);
    }
    if (obsCountEl) obsCountEl.textContent = String(obstacles.length);
  });

  function setMode(nextMode) {
    mode = nextMode;
    modeAutoBtn?.classList.toggle('active', mode === 'auto');
    modeManualBtn?.classList.toggle('active', mode === 'manual');
    dpad?.classList.toggle('visible', mode === 'manual');
    if (hintEl) {
      hintEl.textContent = mode === 'manual'
        ? 'Drive with WASD / Arrow Keys or D-Pad • Click floor to place obstacles'
        : 'Click floor to place/remove obstacle • Click any Ward room to redirect rover';
    }
  }

  modeAutoBtn?.addEventListener('click', () => setMode('auto'));
  modeManualBtn?.addEventListener('click', () => {
    setMode('manual');
    showToast('🎮 Manual Drive active — use WASD or Arrow Keys!');
  });

  randomBtn?.addEventListener('click', () => {
    seedObstacles(6 + Math.floor(Math.random() * 3));
    playTone(520, 0.07, 'triangle', 0.04);
  });

  clearBtn?.addEventListener('click', () => {
    obstacles = [];
    if (obsCountEl) obsCountEl.textContent = '0';
    playTone(300, 0.07, 'sine', 0.03);
  });

  soundBtn?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundBtn.textContent = soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
    if (soundEnabled) playTone(740, 0.09, 'sine', 0.05);
  });

  // Keyboard controls for Manual Drive
  const keyMap = { w: 'ArrowUp', s: 'ArrowDown', a: 'ArrowLeft', d: 'ArrowRight' };
  document.addEventListener('keydown', (e) => {
    if (mode !== 'manual') return;
    const tag = document.activeElement?.tagName?.toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    const mapped = keyMap[e.key.toLowerCase()] || e.key;
    if (mapped in keys) {
      e.preventDefault();
      keys[mapped] = true;
    }
  });
  document.addEventListener('keyup', (e) => {
    const mapped = keyMap[e.key.toLowerCase()] || e.key;
    if (mapped in keys) keys[mapped] = false;
  });

  // On-screen D-Pad touch/mouse support
  document.querySelectorAll('.dpad-btn[data-key]').forEach(btn => {
    const k = btn.dataset.key;
    const press = (e) => { e.preventDefault(); keys[k] = true; btn.classList.add('pressed'); };
    const release = () => { keys[k] = false; btn.classList.remove('pressed'); };
    btn.addEventListener('mousedown', press);
    btn.addEventListener('mouseup', release);
    btn.addEventListener('mouseleave', release);
    btn.addEventListener('touchstart', press, { passive: false });
    btn.addEventListener('touchend', release);
  });

  // Pause physics automatically when scrolled off-screen to save battery/CPU
  if ('IntersectionObserver' in window) {
    const visObs = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.05 });
    visObs.observe(canvas);
  }

  seedObstacles(6);
  selectNextWard(1);
  requestAnimationFrame(loop);
}
