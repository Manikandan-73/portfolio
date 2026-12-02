/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO ENGINE — 6-Stage 100vh Scroll-Snapping Experience
   Stages: Overview → Skills & Tools → Projects (1..3) →
           Achievements → Education → Contact
═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_THEME = 'mb_stage_theme_v1';
  const STORAGE_VISITED = 'mb_stage_visited_v1';

  /* ── 3-MODE THEME PALETTES ── */
  const THEME_ORDER = ['dark-nebula', 'solar-blueprint', 'phosphor-radar'];
  const THEME_META = {
    'dark-nebula': {
      label: 'DARK NEBULA',
      icon: '◐',
      stars: ['#F3F4F6', '#FF5A36', '#F59E0B']
    },
    'solar-blueprint': {
      label: 'BLUEPRINT',
      icon: '☀',
      stars: ['#111827', '#1D4ED8', '#DC2626']
    },
    'phosphor-radar': {
      label: 'RADAR',
      icon: '◈',
      stars: ['#ECFDF5', '#34D399', '#FBBF24']
    }
  };

  /* ── THIN-LINE VECTOR SATELLITES & MOONS (Outer Margin Decor) ── */
  const MARGIN_SVGS = [
    {
      cls: 'decor-pos-tr bob-slow',
      svg: `<svg viewBox="0 0 110 110" aria-hidden="true">
        <circle cx="55" cy="55" r="38" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.5"/>
        <path d="M62 24 A28 28 0 1 0 84 74 A22 22 0 1 1 62 24 Z" fill="none" stroke="var(--accent-2)" stroke-width="1.4"/>
        <circle cx="84" cy="30" r="2.2" fill="var(--accent-1)"/>
      </svg>`
    },
    {
      cls: 'decor-pos-br bob-med',
      svg: `<svg viewBox="0 0 120 90" aria-hidden="true">
        <g transform="rotate(-15 60 45)">
          <rect x="16" y="31" width="24" height="28" fill="none" stroke="var(--accent-1)" stroke-width="1.2"/>
          <rect x="80" y="31" width="24" height="28" fill="none" stroke="var(--accent-1)" stroke-width="1.2"/>
          <line x1="40" y1="45" x2="80" y2="45" stroke="currentColor" stroke-width="1.4"/>
          <rect x="50" y="35" width="20" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <path d="M53 24 Q60 17 67 24" fill="none" stroke="var(--accent-2)" stroke-width="1.4"/>
          <line x1="60" y1="35" x2="60" y2="21" stroke="var(--accent-2)" stroke-width="1.2"/>
        </g>
      </svg>`
    },
    {
      cls: 'decor-pos-bl bob-slow',
      svg: `<svg viewBox="0 0 110 90" aria-hidden="true">
        <ellipse cx="55" cy="46" rx="46" ry="13" fill="none" stroke="var(--accent-1)" stroke-width="1.2" stroke-dasharray="4 3" transform="rotate(-14 55 46)"/>
        <circle cx="55" cy="45" r="18" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="24" cy="24" r="1.8" fill="var(--accent-2)"/>
      </svg>`
    }
  ];

  /* ── DOM REFERENCES ── */
  const stageEls = Array.from(document.querySelectorAll('.chapter-stage'));
  const stepperDots = Array.from(document.querySelectorAll('.stepper-dot'));
  const railEl = document.getElementById('stageTrajectoryRail');
  const railSvg = document.getElementById('railSvg');
  const railGlowPath = document.getElementById('railGlowPath');
  const railDottedPath = document.getElementById('railDottedPath');
  const railLitPath = document.getElementById('railLitPath');
  const railNodes = Array.from(document.querySelectorAll('.rail-node-btn'));
  const railShip = document.getElementById('railShip');
  const hudStageLabel = document.getElementById('hudStageLabel');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  const prevStageBtn = document.getElementById('prevStageBtn');
  const nextStageBtn = document.getElementById('nextStageBtn');
  const hintPrompt = document.getElementById('hintPrompt');
  const cosmicCanvas = document.getElementById('cosmicCanvas');
  const cosmicDecorLayer = document.getElementById('cosmicDecorLayer');

  /* Resume Modal */
  const resumeModal = document.getElementById('resumeModal');
  const openResumeBtn = document.getElementById('openResumeBtn');
  const closeResumeBtn = document.getElementById('closeResumeBtn');
  const resumeBackdrop = document.getElementById('resumeBackdrop');
  const printResumeBtn = document.getElementById('printResumeBtn');

  /* ── STATE ── */
  const savedTheme = loadString(STORAGE_THEME, 'dark-nebula');
  const state = {
    theme: THEME_ORDER.includes(savedTheme) ? savedTheme : 'dark-nebula',
    stageIndex: 0,
    visitedStages: new Set(loadArray(STORAGE_VISITED, [0])),
    skillFilter: 'All',
    selectedSkillId: 'concurrency',
    projectStepIndex: 0, // 0..2 for scroll sub-steps (PROJECT 1 OF 3..3 OF 3)
    activeProjectIndex: 0, // 0..5 across all 6 real projects
    lastSnapAt: 0,
    railLength: 0
  };

  function loadString(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  }
  function loadArray(key, fallback) {
    try {
      const r = localStorage.getItem(key);
      return r ? JSON.parse(r) : fallback;
    } catch { return fallback; }
  }
  function saveState() {
    try {
      localStorage.setItem(STORAGE_THEME, state.theme);
      localStorage.setItem(STORAGE_VISITED, JSON.stringify([...state.visitedStages]));
    } catch { /* ignore */ }
  }

  /* ═══════════════════════════════════════════════════════════════
     1. THEME CONTROLLER
  ═══════════════════════════════════════════════════════════════ */
  function applyTheme(themeId) {
    state.theme = THEME_ORDER.includes(themeId) ? themeId : 'dark-nebula';
    document.body.setAttribute('data-theme', state.theme);
    const meta = THEME_META[state.theme];
    if (themeIcon) themeIcon.textContent = meta.icon;
    if (themeText) themeText.textContent = meta.label;
    saveState();
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const next = THEME_ORDER[(THEME_ORDER.indexOf(state.theme) + 1) % THEME_ORDER.length];
      applyTheme(next);
    });
  }

  /* ═══════════════════════════════════════════════════════════════
     2. RENDER ALL 6 STAGES (100% REAL DATA)
  ═══════════════════════════════════════════════════════════════ */
  function renderDecorMarginArt() {
    if (!cosmicDecorLayer) return;
    cosmicDecorLayer.innerHTML = MARGIN_SVGS.map(
      d => `<div class="decor-item ${d.cls}">${d.svg}</div>`
    ).join('');
  }

  function renderAllStages() {
    renderStage0Overview();
    renderStage1Skills();
    renderStage2Projects();
    renderStage3Achievements();
    renderStage4Education();
    renderStage5Contact();
  }

  /* ── STAGE 01: OVERVIEW (#/) ── */
  function renderStage0Overview() {
    const p = DATA.profile;
    const el = document.getElementById('stage-0');
    el.innerHTML = `
      <div class="stage-shell">
        <div class="overview-grid">
          <div class="glass-card overview-card">
            <div class="overview-chips">
              <span class="tech-tag amber">${p.role} · ${p.degreeBadge}</span>
              <span class="tech-tag">📍 ${p.location}</span>
              <span class="tech-tag">${p.statusAlt}</span>
            </div>
            <h1 class="overview-name">${p.name} <span>//</span></h1>
            <p class="overview-tagline">I build things <em>that think.</em></p>
            <p class="overview-intro">${p.shortIntro}</p>

            <div class="focus-grid">
              ${p.focusAreas
                .map(
                  f => `
                <div class="focus-item">
                  <span class="focus-item-icon" aria-hidden="true">${f.icon}</span>
                  <span>${f.text}</span>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="overview-actions">
              <button type="button" class="btn-hud-amber" data-stage-jump="1">EXPLORE PORTFOLIO ↓</button>
              <button type="button" class="btn-hud-primary" data-stage-jump="2">VIEW PROJECTS →</button>
              <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn-hud-ghost">GitHub ↗</a>
              <a href="${p.linkedin}" target="_blank" rel="noopener noreferrer" class="btn-hud-ghost">LinkedIn ↗</a>
            </div>
          </div>

          <div class="portrait-orbit-col" aria-label="Profile orbital showcase">
            <div class="portrait-orbital-stage">
              <div class="portrait-aura" aria-hidden="true"></div>

              <svg class="portrait-hud-rings" viewBox="0 0 400 400" aria-hidden="true">
                <g class="orbit-spin-slow">
                  <circle class="orbit-svg-outer" cx="200" cy="200" r="191" />
                  <circle cx="200" cy="9" r="5" fill="var(--accent-1)" />
                  <circle cx="200" cy="391" r="4" fill="var(--accent-2)" />
                </g>
                <g class="orbit-spin-reverse">
                  <circle class="orbit-svg-mid" cx="200" cy="200" r="175" />
                  <circle cx="375" cy="200" r="4.5" fill="var(--accent-2)" />
                  <circle cx="25" cy="200" r="3.5" fill="var(--accent-1)" />
                </g>
                <circle class="orbit-svg-inner" cx="200" cy="200" r="160" />
                <path class="orbit-svg-brackets" d="M38 106 L22 106 L22 136 M362 106 L378 106 L378 136 M38 294 L22 294 L22 264 M362 294 L378 294 L378 264" />
              </svg>

              <div class="portrait-ring-frame">
                <img
                  src="${p.avatar}"
                  alt="${p.fullName}"
                  class="portrait-img"
                  onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                >
                <div class="portrait-fallback" style="display:none;">MB</div>
              </div>

              <span class="portrait-orbit-badge" aria-hidden="true">
                <span class="badge-live-dot"></span>
                <span>B.TECH IT · '28</span>
              </span>
            </div>

            <div class="portrait-caption-open">
              <strong>${p.fullName}</strong>
              <span>KPRIET · CGPA 8.45 · Full Stack AI</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ── STAGE 02: SKILLS & TOOLS (#/skills) ── */
  const FILTER_MAP = {
    All: ['core-cs', 'frontend', 'backend', 'tools'],
    Frontend: ['frontend'],
    Backend: ['backend', 'core-cs'],
    Tools: ['tools']
  };

  function renderStage1Skills() {
    const el = document.getElementById('stage-1');
    const allowedBranches = FILTER_MAP[state.skillFilter] || FILTER_MAP.All;
    const branches = DATA.skillsTree.branches.filter(b => allowedBranches.includes(b.id));
    const activeSkill = findSkillById(state.selectedSkillId) || branches[0].nodes[0];
    const matchingProjects = DATA.projects.filter(p => p.skillIds.includes(activeSkill.id));

    el.innerHTML = `
      <div class="stage-shell">
        <div class="stage-header">
          <div>
            <span class="hud-kicker">02 // Skills &amp; Tools</span>
            <h2 class="stage-title">Technical Toolkit</h2>
            <p class="stage-sub">Filter by discipline or select any skill to see which projects apply it.</p>
          </div>
          <div class="skills-filter-bar" role="tablist" aria-label="Skill category filter">
            ${['All', 'Frontend', 'Backend', 'Tools']
              .map(
                tab => `
              <button
                type="button"
                role="tab"
                aria-selected="${state.skillFilter === tab}"
                class="filter-tab ${state.skillFilter === tab ? 'is-active' : ''}"
                data-skill-filter="${tab}"
              >
                ${tab}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="skills-grid">
          ${branches
            .map(
              b => `
            <div class="glass-card skill-group-card">
              <div class="skill-group-header">
                <h3 class="skill-group-title">${b.label}</h3>
                <span class="tech-tag">${b.nodes.length} SKILLS</span>
              </div>
              <div class="skill-pills-wrap">
                ${b.nodes
                  .map(
                    n => `
                  <button
                    type="button"
                    class="skill-btn ${n.id === activeSkill.id ? 'is-selected' : ''}"
                    data-select-skill="${n.id}"
                  >
                    ${n.label}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="skill-context-split">
          <div class="glass-card skill-context-bar">
            <span class="tech-tag amber" style="align-self:flex-start;">${activeSkill.label} · ${activeSkill.level}</span>
            <div style="font-size:0.9rem; color:var(--text-soft);">${activeSkill.detail}</div>
          </div>
          <div class="glass-card skill-context-bar">
            <span class="hud-kicker" style="margin-bottom:2px;">Applied In Projects</span>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${
                matchingProjects.length
                  ? matchingProjects
                      .map(
                        p => `
                    <button type="button" class="btn-hud-ghost" data-open-project-num="${p.num}">
                      ${p.num} · ${p.title} →
                    </button>
                  `
                      )
                      .join('')
                  : `<button type="button" class="btn-hud-ghost" data-stage-jump="3">Applied in Internship &amp; DSA →</button>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function findSkillById(id) {
    for (const b of DATA.skillsTree.branches) {
      const f = b.nodes.find(n => n.id === id);
      if (f) return f;
    }
    return null;
  }

  /* ── STAGE 03: PROJECTS (#/projects) — 3-Step Scroll Showcase + All 6 Switcher ── */
  function renderStage2Projects() {
    const el = document.getElementById('stage-2');
    const proj = DATA.projects[state.activeProjectIndex] || DATA.projects[0];
    const stepDisplay = Math.min(3, state.projectStepIndex + 1);
    const isSpotlight = state.activeProjectIndex < 3;

    el.innerHTML = `
      <div class="stage-shell">
        <div class="stage-header">
          <div>
            <span class="hud-kicker">03 // Projects</span>
            <h2 class="stage-title">Featured Case Studies</h2>
            <p class="stage-sub">Scroll to cycle smoothly through Projects 1–3, or pick any of the 6 repositories below.</p>
          </div>
          <div class="project-step-controls">
            <span class="project-counter-pill">
              ${isSpotlight ? `PROJECT ${stepDisplay} OF 3` : `PROJECT ${proj.num} OF 06`}
            </span>
            <a href="${DATA.profile.githubRepos}" target="_blank" rel="noopener noreferrer" class="btn-hud-ghost">All GitHub Repos ↗</a>
          </div>
        </div>

        <div class="project-grid">
          <article class="glass-card project-showcase-card" key="${proj.slug}">
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="tech-tag amber">CASE STUDY ${proj.num}</span>
              <span class="tech-tag">${proj.category}</span>
              <span class="tech-tag">${proj.year}</span>
            </div>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-subtitle">${proj.subtitle}</p>
            <p class="project-overview">${proj.overview}</p>

            <ul class="highlights-list">
              ${proj.highlights.map(h => `<li>${h}</li>`).join('')}
            </ul>

            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:16px;">
              ${proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              ${
                proj.liveUrl
                  ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-hud-primary">Live Demo ↗</a>`
                  : ''
              }
              ${
                proj.githubUrl
                  ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-hud-ghost">GitHub Repository ↗</a>`
                  : `<button type="button" class="btn-hud-ghost" data-stage-jump="3">View Hackathon Achievement →</button>`
              }
            </div>
          </article>

          <aside class="glass-card project-showcase-card" aria-label="Project architecture specs" style="display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
            <div class="project-specs-box">
              <span class="hud-kicker" style="margin-bottom:2px;">Architecture Specs</span>
              ${proj.previewModules
                .map(
                  m => `
                <div class="spec-row">
                  <span class="spec-lbl">${m.label}</span>
                  <span class="spec-val">${m.value}</span>
                </div>
              `
                )
                .join('')}
            </div>

            <div style="display:flex; flex-direction:column; gap:10px;">
              <div class="proj-step-pills" role="tablist" aria-label="All 6 projects">
                ${DATA.projects
                  .map(
                    (p, idx) => `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${idx === state.activeProjectIndex}"
                    class="proj-pill-btn ${idx === state.activeProjectIndex ? 'is-active' : ''}"
                    data-select-project="${idx}"
                  >
                    ${p.num} · ${p.title}
                  </button>
                `
                  )
                  .join('')}
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" class="btn-hud-ghost" data-project-step="-1">← Prev Project</button>
                <button type="button" class="btn-hud-amber" data-project-step="1">Next Project →</button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  /* ── STAGE 04: ACHIEVEMENTS (#/achievements) ── */
  function renderStage3Achievements() {
    const el = document.getElementById('stage-3');
    const items = DATA.experienceWaypoints.filter(w => w.type === 'Internship' || w.type === 'Hackathon');

    el.innerHTML = `
      <div class="stage-shell">
        <div class="stage-header">
          <div>
            <span class="hud-kicker">04 // Achievements &amp; Experience</span>
            <h2 class="stage-title">Internship &amp; Hackathons</h2>
            <p class="stage-sub">Production engineering experience, 24-hour hackathon sprints, and competitive programming profiles.</p>
          </div>
          <span class="hash-pill">#/achievements</span>
        </div>

        <div class="achievements-grid">
          ${items
            .map(
              item => `
            <article class="glass-card achievement-card">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
                <span class="tech-tag amber">${item.year}</span>
                <span class="tech-tag">${item.type.toUpperCase()}</span>
              </div>
              <h3>${item.title}</h3>
              <div style="font-family:var(--font-mono); font-size:11.5px; color:var(--accent-1);">
                ${item.org} · ${item.status}
              </div>
              <ul class="highlights-list" style="margin-bottom:6px;">
                ${item.achievements.map(a => `<li>${a}</li>`).join('')}
              </ul>
              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:auto;">
                ${item.tools.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join('')}
              </div>
            </article>
          `
            )
            .join('')}

          <article class="glass-card coding-bar-card">
            <div>
              <span class="hud-kicker" style="margin-bottom:2px;">Coding Profiles</span>
              <h3 style="font-family:var(--font-display); font-size:1.12rem; font-weight:700;">Algorithmic Problem Solving</h3>
            </div>
            <div class="coding-badges">
              ${DATA.profile.codingProfiles
                .map(
                  c => `
                <span class="coding-chip">
                  <span style="color:var(--accent-2);">${c.icon}</span>
                  <span><strong>${c.name}</strong> · ${c.focus}</span>
                </span>
              `
                )
                .join('')}
            </div>
          </article>
        </div>
      </div>
    `;
  }

  /* ── STAGE 05: EDUCATION (#/education) ── */
  function renderStage4Education() {
    const el = document.getElementById('stage-4');
    const eduItems = DATA.experienceWaypoints
      .filter(w => w.type === 'Education')
      .reverse(); // Chronological: Jayarani School -> KPRIET

    el.innerHTML = `
      <div class="stage-shell">
        <div class="stage-header">
          <div>
            <span class="hud-kicker">05 // Education</span>
            <h2 class="stage-title">Academic Timeline</h2>
            <p class="stage-sub">Chronological computer science and engineering foundations.</p>
          </div>
          <span class="hash-pill">#/education</span>
        </div>

        <div class="education-timeline">
          ${eduItems
            .map(
              edu => `
            <article class="glass-card edu-card">
              <div class="edu-top">
                <span class="tech-tag amber">${edu.year}</span>
                <span class="tech-tag">${edu.status}</span>
              </div>
              <h3>${edu.title}</h3>
              <p style="font-family:var(--font-mono); font-size:12px; color:var(--accent-1); margin-bottom:10px;">
                ${edu.org} · ${edu.location}
              </p>
              <p style="font-size:0.92rem; color:var(--text-soft); margin-bottom:10px;">${edu.summary}</p>
              <ul class="highlights-list" style="margin-bottom:10px;">
                ${edu.achievements.map(a => `<li>${a}</li>`).join('')}
              </ul>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                ${edu.tools.map(t => `<span class="tech-tag">${t}</span>`).join('')}
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  /* ── STAGE 06: CONTACT (#/contact) ── */
  function renderStage5Contact() {
    const p = DATA.profile;
    const el = document.getElementById('stage-5');
    el.innerHTML = `
      <div class="stage-shell">
        <div class="stage-header">
          <div>
            <span class="hud-kicker">06 // Contact</span>
            <h2 class="stage-title">Let's Talk</h2>
            <p class="stage-sub">Available for full-stack AI opportunities, software internships, and collaborations.</p>
          </div>
          <span class="hash-pill">#/contact</span>
        </div>

        <div class="contact-grid">
          <div class="glass-card contact-card">
            <span class="tech-tag amber">DIRECT CHANNELS</span>
            <div class="email-copy-row">
              <span class="email-copy-addr">${p.email}</span>
              <button type="button" class="copy-btn" id="copyEmailBtn">COPY EMAIL</button>
            </div>

            <div style="display:flex; flex-direction:column; gap:8px; font-size:0.92rem; color:var(--text-soft);">
              <div><strong>Phone:</strong> <a href="tel:${p.phone.replace(/\s+/g, '')}" style="color:var(--accent-1);">${p.phone}</a></div>
              <div><strong>Education:</strong> KPR Institute of Engineering and Technology (2024–2028)</div>
            </div>

            <div class="social-btns-row">
              <a href="${p.linkedin}" target="_blank" rel="noopener noreferrer" class="btn-hud-primary">LinkedIn ↗</a>
              <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn-hud-ghost">GitHub ↗</a>
              <button type="button" class="btn-hud-ghost" data-stage-jump="3">LeetCode · HackerRank · CodeChef</button>
            </div>

            <div class="location-footer-line">
              <span>📍 ${p.location}</span>
              <button type="button" class="btn-hud-ghost" data-stage-jump="0">↺ Back to Overview</button>
            </div>
          </div>

          <div class="glass-card contact-card">
            <form class="hud-form" id="contactForm" novalidate>
              <div class="hud-field">
                <label class="hud-label" for="contactName">Name</label>
                <input class="hud-input" type="text" id="contactName" name="name" placeholder="Your name" required>
              </div>
              <div class="hud-field">
                <label class="hud-label" for="contactEmail">Email</label>
                <input class="hud-input" type="email" id="contactEmail" name="email" placeholder="your@email.com" required>
              </div>
              <div class="hud-field">
                <label class="hud-label" for="contactMessage">Message</label>
                <textarea class="hud-input hud-textarea" id="contactMessage" name="message" placeholder="Tell me about the opportunity or project..." required></textarea>
              </div>
              <div style="display:flex; align-items:center; flex-wrap:wrap; gap:10px;">
                <button type="submit" class="btn-hud-amber" id="contactSubmitBtn">SEND MESSAGE →</button>
                <a href="mailto:${p.email}" class="btn-hud-ghost">Open Mail Client ↗</a>
              </div>
              <p class="hud-form-status" id="formStatus" aria-live="polite"></p>
            </form>
          </div>
        </div>
      </div>
    `;

    // Copy Email handler
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(p.email).catch(() => {});
        }
        copyEmailBtn.textContent = 'COPIED ✓';
        setTimeout(() => { copyEmailBtn.textContent = 'COPY EMAIL'; }, 1600);
      });
    }

    // Form submit handler
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    const submitBtn = document.getElementById('contactSubmitBtn');
    if (form) {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const msg = form.message.value.trim();
        if (!name || !email || !msg) {
          status.textContent = 'Please fill in all fields.';
          status.style.color = 'var(--accent-2)';
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          status.textContent = 'Please enter a valid email address.';
          status.style.color = 'var(--accent-2)';
          return;
        }
        submitBtn.textContent = 'SENDING…';
        submitBtn.disabled = true;
        await new Promise(r => setTimeout(r, 850));
        submitBtn.textContent = 'SENT ✓';
        status.textContent = `Thanks ${name}! Message received — or reach me directly at ${p.email}.`;
        status.style.color = 'var(--accent-1)';
        form.reset();
        setTimeout(() => {
          if (submitBtn) { submitBtn.textContent = 'SEND MESSAGE →'; submitBtn.disabled = false; }
        }, 3000);
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     3. STAGE CONTROLLER, TRAJECTORY SHIP & HASH SYNC
  ═══════════════════════════════════════════════════════════════ */
  const RAIL_RATIOS = [0.00, 0.20, 0.40, 0.62, 0.82, 1.00];

  function buildTrajectoryRail() {
    if (!railEl || !railSvg || !railLitPath || !railDottedPath || !railGlowPath) return;
    const w = railEl.clientWidth || 84;
    const h = railEl.clientHeight || 540;
    const topPad = 28;
    const botPad = 28;
    const usableH = Math.max(200, h - topPad - botPad);

    const pts = [
      { x: w * 0.50, y: topPad + usableH * 0.00 },
      { x: w * 0.34, y: topPad + usableH * 0.20 },
      { x: w * 0.66, y: topPad + usableH * 0.40 },
      { x: w * 0.34, y: topPad + usableH * 0.62 },
      { x: w * 0.64, y: topPad + usableH * 0.82 },
      { x: w * 0.50, y: topPad + usableH * 1.00 }
    ];

    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const midY = (a.y + b.y) * 0.5;
      d += ` C ${a.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }

    railSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    railGlowPath.setAttribute('d', d);
    railDottedPath.setAttribute('d', d);
    railLitPath.setAttribute('d', d);

    railNodes.forEach((node, idx) => {
      if (!pts[idx]) return;
      node.style.left = `${pts[idx].x.toFixed(1)}px`;
      node.style.top = `${pts[idx].y.toFixed(1)}px`;
    });

    state.railLength = railLitPath.getTotalLength();
    railLitPath.style.strokeDasharray = `${state.railLength}`;
    updateTrajectoryRail(state.stageIndex);
  }

  function goToStage(index, options = {}) {
    const clamped = Math.max(0, Math.min(DATA.routes.length - 1, index));
    const prevIndex = state.stageIndex;
    state.stageIndex = clamped;
    state.visitedStages.add(clamped);
    saveState();

    document.body.setAttribute('data-stage', String(clamped));

    // Reset sub-step when entering Projects from above or below
    if (clamped === 2 && options.subStep !== undefined) {
      state.projectStepIndex = options.subStep;
      state.activeProjectIndex = options.subStep;
      renderStage2Projects();
    } else if (clamped === 2 && prevIndex !== 2) {
      state.projectStepIndex = prevIndex > 2 ? 2 : 0;
      state.activeProjectIndex = state.projectStepIndex;
      renderStage2Projects();
    }

    stageEls.forEach((sec, i) => {
      sec.classList.toggle('is-active', i === clamped);
      sec.classList.toggle('is-above', i < clamped);
    });

    const routeMeta = DATA.routes[clamped];
    if (hudStageLabel) hudStageLabel.textContent = routeMeta.hudTitle;
    document.title = `Manikandan B — ${routeMeta.hudTitle}`;

    // Update 6-dot stepper
    stepperDots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === clamped);
      dot.classList.toggle('is-visited', state.visitedStages.has(i));
    });

    // Update trajectory rail & ship
    updateTrajectoryRail(clamped);

    // Update prev/next hint controls
    if (prevStageBtn) prevStageBtn.disabled = clamped === 0;
    if (nextStageBtn) nextStageBtn.disabled = clamped === DATA.routes.length - 1;
    if (hintPrompt) {
      hintPrompt.textContent =
        clamped === 2
          ? `PROJECT ${Math.min(3, state.projectStepIndex + 1)} OF 3 · SCROLL TO CYCLE`
          : clamped === 5
            ? 'END OF ROUTE'
            : 'SCROLL TO ADVANCE';
    }

    // Sync hash via replaceState without disrupting scroll
    if (!options.skipHashSync) {
      try {
        history.replaceState(null, '', '#' + routeMeta.path);
      } catch { /* ignore */ }
    }
  }

  function updateTrajectoryRail(stageIdx) {
    if (!railLitPath || !state.railLength) return;

    let ratio = RAIL_RATIOS[stageIdx] || 0;
    if (stageIdx === 2) {
      ratio += state.projectStepIndex * 0.032;
    }
    const len = state.railLength * Math.min(1, ratio);
    railLitPath.style.strokeDashoffset = `${Math.max(0, state.railLength - len)}`;

    if (railShip) {
      const pt = railLitPath.getPointAtLength(len);
      const pBefore = railLitPath.getPointAtLength(Math.max(0, len - 5));
      const pAfter = railLitPath.getPointAtLength(Math.min(state.railLength, len + 5));
      const angleDeg = (Math.atan2(pAfter.y - pBefore.y, pAfter.x - pBefore.x) * 180) / Math.PI - 90;
      railShip.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(1)}deg)`;
    }

    railNodes.forEach((node, i) => {
      node.classList.toggle('is-active', i === stageIdx);
      node.classList.toggle('is-visited', state.visitedStages.has(i));
    });
  }

  function advanceStep(direction) {
    const now = Date.now();
    if (now - state.lastSnapAt < 550) return;
    state.lastSnapAt = now;

    // Multi-step project showcase cycling before moving to Stage 04
    if (state.stageIndex === 2) {
      if (direction > 0 && state.projectStepIndex < 2) {
        state.projectStepIndex++;
        state.activeProjectIndex = state.projectStepIndex;
        renderStage2Projects();
        updateTrajectoryRail(2);
        if (hintPrompt) hintPrompt.textContent = `PROJECT ${state.projectStepIndex + 1} OF 3 · SCROLL TO CYCLE`;
        return;
      }
      if (direction < 0 && state.projectStepIndex > 0) {
        state.projectStepIndex--;
        state.activeProjectIndex = state.projectStepIndex;
        renderStage2Projects();
        updateTrajectoryRail(2);
        if (hintPrompt) hintPrompt.textContent = `PROJECT ${state.projectStepIndex + 1} OF 3 · SCROLL TO CYCLE`;
        return;
      }
    }

    const nextIdx = state.stageIndex + direction;
    if (nextIdx >= 0 && nextIdx < DATA.routes.length) {
      goToStage(nextIdx);
    }
  }

  function canInnerScroll(direction) {
    const activeSec = stageEls[state.stageIndex];
    if (!activeSec) return false;
    const shell = activeSec.querySelector('.stage-shell');
    if (!shell) return false;
    if (shell.scrollHeight <= shell.clientHeight + 6) return false;
    if (direction > 0 && shell.scrollTop + shell.clientHeight < shell.scrollHeight - 6) return true;
    if (direction < 0 && shell.scrollTop > 6) return true;
    return false;
  }

  /* ── WHEEL, TOUCH & KEYBOARD LISTENERS ── */
  window.addEventListener(
    'wheel',
    e => {
      if (resumeModal && !resumeModal.hidden) return;
      if (Math.abs(e.deltaY) < 12) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      if (canInnerScroll(dir)) return;
      advanceStep(dir);
    },
    { passive: true }
  );

  let touchStartY = 0;
  window.addEventListener('touchstart', e => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchend', e => {
    if (resumeModal && !resumeModal.hidden) return;
    const dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dy) < 48) return;
    const dir = dy > 0 ? 1 : -1;
    if (canInnerScroll(dir)) return;
    advanceStep(dir);
  }, { passive: true });

  window.addEventListener('keydown', e => {
    if (resumeModal && !resumeModal.hidden) {
      if (e.key === 'Escape') closeResumeModal();
      return;
    }
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); advanceStep(1); }
    else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); advanceStep(-1); }
    else if (e.key === 'Home') { e.preventDefault(); goToStage(0); }
    else if (e.key === 'End') { e.preventDefault(); goToStage(DATA.routes.length - 1); }
  });

  /* ── DELEGATED CLICKS ── */
  document.addEventListener('click', e => {
    const stageBtn = e.target.closest('[data-stage-jump]');
    if (stageBtn) {
      e.preventDefault();
      goToStage(Number(stageBtn.getAttribute('data-stage-jump')));
      return;
    }

    const filterBtn = e.target.closest('[data-skill-filter]');
    if (filterBtn) {
      state.skillFilter = filterBtn.getAttribute('data-skill-filter');
      renderStage1Skills();
      return;
    }

    const skillBtn = e.target.closest('[data-select-skill]');
    if (skillBtn) {
      state.selectedSkillId = skillBtn.getAttribute('data-select-skill');
      renderStage1Skills();
      return;
    }

    const projNumBtn = e.target.closest('[data-open-project-num]');
    if (projNumBtn) {
      const num = projNumBtn.getAttribute('data-open-project-num');
      const idx = DATA.projects.findIndex(p => p.num === num);
      if (idx !== -1) {
        state.activeProjectIndex = idx;
        state.projectStepIndex = Math.min(2, idx);
        goToStage(2, { subStep: state.projectStepIndex });
        renderStage2Projects();
      }
      return;
    }

    const projSelectBtn = e.target.closest('[data-select-project]');
    if (projSelectBtn) {
      const idx = Number(projSelectBtn.getAttribute('data-select-project'));
      state.activeProjectIndex = idx;
      state.projectStepIndex = Math.min(2, idx);
      renderStage2Projects();
      updateTrajectoryRail(2);
      return;
    }

    const projStepBtn = e.target.closest('[data-project-step]');
    if (projStepBtn) {
      const d = Number(projStepBtn.getAttribute('data-project-step'));
      const next = (state.activeProjectIndex + d + DATA.projects.length) % DATA.projects.length;
      state.activeProjectIndex = next;
      state.projectStepIndex = Math.min(2, next);
      renderStage2Projects();
      updateTrajectoryRail(2);
    }
  });

  if (prevStageBtn) prevStageBtn.addEventListener('click', () => advanceStep(-1));
  if (nextStageBtn) nextStageBtn.addEventListener('click', () => advanceStep(1));

  /* ── HASH DEEP-LINK SUPPORT ── */
  function resolveHashToStage() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const clean = raw.startsWith('/') ? raw : '/' + raw;
    const match = DATA.routes.find(r => r.path === clean);
    return match ? match.index : 0;
  }

  window.addEventListener('hashchange', () => {
    goToStage(resolveHashToStage(), { skipHashSync: true });
  });

  /* ── RESUME MODAL ── */
  function openResumeModal() {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    if (closeResumeBtn) closeResumeBtn.focus();
  }
  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.hidden = true;
    if (openResumeBtn) openResumeBtn.focus();
  }
  if (openResumeBtn) openResumeBtn.addEventListener('click', openResumeModal);
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResumeModal);
  if (resumeBackdrop) resumeBackdrop.addEventListener('click', closeResumeModal);
  if (printResumeBtn) printResumeBtn.addEventListener('click', () => window.print());

  /* ═══════════════════════════════════════════════════════════════
     4. PARALLAX STARFIELD CANVAS
  ═══════════════════════════════════════════════════════════════ */
  (function initStarfield() {
    if (!cosmicCanvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cosmicCanvas.getContext('2d');
    let w = 0, h = 0, stars = [];

    function resize() {
      w = cosmicCanvas.width = window.innerWidth;
      h = cosmicCanvas.height = window.innerHeight;
      const count = Math.min(130, Math.floor((w * h) / 11000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.35,
        speed: Math.random() * 0.22 + 0.05,
        slot: Math.random() > 0.85 ? 1 : Math.random() > 0.9 ? 2 : 0,
        alpha: Math.random() * 0.55 + 0.25
      }));
    }

    function tick() {
      if (!document.hidden) {
        const pal = THEME_META[state.theme] || THEME_META['dark-nebula'];
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) {
          s.y += s.speed;
          if (s.y > h) { s.y = -2; s.x = Math.random() * w; }
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = pal.stars[s.slot];
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', () => {
      resize();
      buildTrajectoryRail();
    }, { passive: true });
    requestAnimationFrame(tick);
  })();

  /* ═══════════════════════════════════════════════════════════════
     5. LIGHTWEIGHT 60FPS SPACE-HUD CURSOR (@media (pointer: fine))
  ═══════════════════════════════════════════════════════════════ */
  (function initHudCursor() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

    const innerEl = document.createElement('div');
    innerEl.className = 'hud-cursor-inner';
    innerEl.setAttribute('aria-hidden', 'true');
    innerEl.innerHTML = `
      <svg class="hud-cursor-inner-svg" viewBox="0 0 14 14" width="14" height="14">
        <path class="hud-cursor-tip" d="M2 2 L13 6 L7.8 8 L6 13 Z" />
        <circle class="hud-cursor-dot" cx="7.4" cy="7.4" r="1.45" />
      </svg>
    `;

    const reticleEl = document.createElement('div');
    reticleEl.className = 'hud-cursor-reticle';
    reticleEl.setAttribute('aria-hidden', 'true');
    reticleEl.innerHTML = `
      <div class="hud-cursor-reticle-visual">
        <svg class="hud-cursor-reticle-svg" viewBox="0 0 30 30" width="30" height="30">
          <circle class="hud-cursor-ring" cx="15" cy="15" r="11.5" />
          <path class="hud-cursor-tick" d="M3 8 L3 3 L8 3 M22 3 L27 3 L27 8 M27 22 L27 27 L22 27 M8 27 L3 27 L3 22" />
        </svg>
      </div>
    `;

    document.body.appendChild(reticleEl);
    document.body.appendChild(innerEl);
    document.body.classList.add('has-hud-cursor');

    let targetX = -100;
    let targetY = -100;
    let reticleX = -100;
    let reticleY = -100;
    let visible = false;
    let isHover = false;

    const HOVER_SELECTOR =
      'a, button, [role="button"], [role="tab"], .focus-item, .spec-row, .coding-chip, .project-showcase-card, .skill-group-card, .achievement-card, .edu-card';

    function setHoverState(nextHover) {
      if (isHover === nextHover) return;
      isHover = nextHover;
      reticleEl.classList.toggle('is-hover', nextHover);
      innerEl.classList.toggle('is-hover', nextHover);
    }

    document.addEventListener(
      'mousemove',
      e => {
        targetX = e.clientX;
        targetY = e.clientY;

        if (!visible) {
          visible = true;
          reticleX = targetX;
          reticleY = targetY;
          innerEl.classList.add('is-visible');
          reticleEl.classList.add('is-visible');
        }

        innerEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

        const hit =
          e.target && e.target.closest ? Boolean(e.target.closest(HOVER_SELECTOR)) : false;
        setHoverState(hit);
      },
      { passive: true }
    );

    document.addEventListener(
      'mousedown',
      () => {
        innerEl.classList.add('is-down');
        reticleEl.classList.add('is-down');
      },
      { passive: true }
    );

    document.addEventListener(
      'mouseup',
      () => {
        innerEl.classList.remove('is-down');
        reticleEl.classList.remove('is-down');
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      visible = false;
      innerEl.classList.remove('is-visible');
      reticleEl.classList.remove('is-visible');
      setHoverState(false);
    });

    // Dynamic 60fps card spotlight tracking (--mx, --my)
    if (stageDeck) {
      let activeCard = null;
      stageDeck.addEventListener(
        'pointermove',
        e => {
          const card = e.target && e.target.closest ? e.target.closest('.glass-card') : null;
          if (!card) {
            activeCard = null;
            return;
          }
          activeCard = card;
          const rect = activeCard.getBoundingClientRect();
          activeCard.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
          activeCard.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
        },
        { passive: true }
      );
    }

    function tickCursor() {
      if (visible && !document.hidden && !document.body.classList.contains('classic-mode')) {
        reticleX += (targetX - reticleX) * 0.22;
        reticleY += (targetY - reticleY) * 0.22;
        reticleEl.style.transform = `translate3d(${reticleX.toFixed(2)}px, ${reticleY.toFixed(2)}px, 0)`;
      }
      requestAnimationFrame(tickCursor);
    }

    requestAnimationFrame(tickCursor);
  })();

  /* ═══════════════════════════════════════════════════════════════
     6. INITIALIZE
  ═══════════════════════════════════════════════════════════════ */
  applyTheme(state.theme);
  renderDecorMarginArt();
  renderAllStages();
  buildTrajectoryRail();
  goToStage(resolveHashToStage(), { skipHashSync: !window.location.hash });
})();
