/* ==========================================
   ADMIN CORE — Portfolio CMS
   admin.js — Full Admin Logic
   ========================================== */

'use strict';

// ============================================================
// DEFAULT DATA (mirrors current portfolio content)
// ============================================================
const DEFAULT_DATA = {
  hero: {
    name: 'Kumar Pavan Manikantha Gubbala',
    badge: '✦ Available for Work',
    taglines: [
      'Full Stack Developer',
      '3D Web Engineer',
      'Creative Technologist',
      'UI/UX Innovator',
      'AI Enthusiast'
    ],
    sub: 'Crafting immersive digital experiences at the intersection of creativity and technology.'
  },
  about: {
    bio1: "I'm Kumar Pavan Manikantha Gubbala, a full-stack developer and creative technologist with a passion for blending technical precision with visual artistry. I specialize in crafting web applications that not only work flawlessly but also leave a lasting impression.",
    bio2: 'From complex backend systems to mesmerizing 3D front-end experiences, I bring ideas to life with clean code and thoughtful design. I believe every pixel matters and every interaction should feel magical.',
    education: 'Computer Science & Engineering',
    location: 'India',
    availability: 'Open to Opportunities',
    passion: '3D Web & AI Interfaces'
  },
  contact: {
    email: 'pavangubbala49@gmail.com',
    linkedin: 'https://www.linkedin.com/in/kumar-pavan-manikantha-gubbala-985578292',
    github: 'https://github.com/Pavangubbala49',
    githubUser: 'pavangubbala49'
  },
  projects: [
    {
      id: 'proj-1',
      title: 'AI-Powered Dashboard',
      desc: 'An intelligent analytics platform with real-time data visualization, ML-powered predictions, and interactive 3D charts built with React, D3.js, and TensorFlow.js.',
      tech: ['React', 'D3.js', 'TensorFlow', 'Node.js'],
      shape: 'sphere',
      color: '#7c3aed',
      badge: '',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'proj-2',
      title: 'Metaverse Social Platform',
      desc: 'A fully immersive 3D social world where users can create avatars, build virtual spaces, and interact in real-time using WebXR, Three.js, and WebSockets.',
      tech: ['Three.js', 'WebXR', 'Socket.io', 'MongoDB'],
      shape: 'torus',
      color: '#06b6d4',
      badge: '⭐ Featured',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'proj-3',
      title: 'Smart Home Ecosystem',
      desc: 'IoT management platform that integrates with 50+ smart devices, providing voice control, automation rules, and energy monitoring with a beautiful mobile app.',
      tech: ['React Native', 'MQTT', 'Python', 'AWS IoT'],
      shape: 'box',
      color: '#10b981',
      badge: '',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'proj-4',
      title: 'Blockchain NFT Marketplace',
      desc: 'A decentralized NFT trading platform with 3D artwork previews, wallet integration, smart contract automation, and real-time bid tracking.',
      tech: ['Solidity', 'Web3.js', 'IPFS', 'Next.js'],
      shape: 'octahedron',
      color: '#f59e0b',
      badge: '',
      liveUrl: '#',
      githubUrl: '#'
    }
  ],
  skills: {
    'Frontend': [
      { name: 'React.js', pct: 90, color: '#61dafb' },
      { name: 'Three.js', pct: 85, color: '#7c3aed' },
      { name: 'TypeScript', pct: 80, color: '#3178c6' },
      { name: 'Next.js', pct: 82, color: '#ffffff' },
      { name: 'CSS3', pct: 88, color: '#ec4899' },
      { name: 'GSAP', pct: 78, color: '#88ce02' }
    ],
    'Backend': [
      { name: 'Node.js', pct: 85, color: '#68a063' },
      { name: 'Python', pct: 82, color: '#ffd43b' },
      { name: 'Express.js', pct: 80, color: '#94a3b8' },
      { name: 'FastAPI', pct: 75, color: '#009688' },
      { name: 'REST APIs', pct: 90, color: '#06b6d4' },
      { name: 'GraphQL', pct: 70, color: '#e10098' }
    ],
    'Database & Cloud': [
      { name: 'MongoDB', pct: 88, color: '#47a248' },
      { name: 'PostgreSQL', pct: 80, color: '#336791' },
      { name: 'Firebase', pct: 82, color: '#ffca28' },
      { name: 'AWS', pct: 72, color: '#ff9900' },
      { name: 'Docker', pct: 75, color: '#2496ed' },
      { name: 'Git', pct: 90, color: '#f05032' }
    ],
    'AI & Tools': [
      { name: 'Machine Learning', pct: 75, color: '#ff6f00' },
      { name: 'TensorFlow', pct: 78, color: '#ff6f00' },
      { name: 'OpenAI API', pct: 82, color: '#10b981' },
      { name: 'Figma', pct: 88, color: '#ec4899' },
      { name: 'Blender', pct: 70, color: '#ea7600' },
      { name: 'WebGL', pct: 83, color: '#7c3aed' }
    ]
  },
  timeline: [
    {
      id: 'tl-1',
      year: '2020',
      icon: '🎓',
      title: 'Higher Secondary Education',
      subtitle: 'Science Stream — MPC',
      desc: 'Completed 12th grade with distinction, laying the foundation in Mathematics, Physics, and Computer fundamentals.',
      tags: ['Mathematics', 'Physics', 'Computers'],
      active: false
    },
    {
      id: 'tl-2',
      year: '2021',
      icon: '💻',
      title: 'B.Tech — Computer Science & Engineering',
      subtitle: 'Started Undergraduate Degree',
      desc: 'Began my journey in Computer Science, diving deep into algorithms, data structures, OOP, and web fundamentals.',
      tags: ['DSA', 'C++', 'Java', 'Web Basics'],
      active: false
    },
    {
      id: 'tl-3',
      year: '2022',
      icon: '🚀',
      title: 'Full Stack Development',
      subtitle: 'Self-Learning & First Projects',
      desc: 'Mastered React, Node.js, MongoDB stack. Built my first full-stack web applications and contributed to open source.',
      tags: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
      active: false
    },
    {
      id: 'tl-4',
      year: '2023',
      icon: '🌐',
      title: '3D Web & AI Integration',
      subtitle: 'Advanced Skills Acquired',
      desc: 'Explored Three.js, WebGL, and AI/ML integration. Developed immersive web experiences combining 3D graphics with machine learning.',
      tags: ['Three.js', 'WebGL', 'TensorFlow', 'Python AI'],
      active: false
    },
    {
      id: 'tl-5',
      year: '2024–Present',
      icon: '⭐',
      title: 'Portfolio Projects & Job Ready',
      subtitle: 'Graduating & Actively Seeking Opportunities',
      desc: 'Completed B.Tech, built 4+ impactful projects, and actively seeking full-stack or frontend developer roles.',
      tags: ['Full Stack', 'Open to Work', 'AI/ML', 'Cloud'],
      active: true
    }
  ]
};

// ============================================================
// STORAGE HELPERS
// ============================================================
const KEYS = {
  auth: 'admin_authenticated',
  password: 'admin_password',
  data: 'portfolio_data',
  messages: 'portfolio_messages'
};

function getPassword() {
  return localStorage.getItem(KEYS.password) || 'pavan2024';
}

function setPassword(pw) {
  localStorage.setItem(KEYS.password, pw);
}

function getData() {
  try {
    const raw = localStorage.getItem(KEYS.data);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData(data) {
  localStorage.setItem(KEYS.data, JSON.stringify(data));
  // Notify portfolio page if open
  try { window.dispatchEvent(new Event('portfolioDataUpdated')); } catch (e) {}
}

function getMessages() {
  try {
    const raw = localStorage.getItem(KEYS.messages);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}

function saveMessages(msgs) {
  localStorage.setItem(KEYS.messages, JSON.stringify(msgs));
}

function isAuthenticated() {
  return sessionStorage.getItem(KEYS.auth) === 'true';
}

function setAuthenticated(val) {
  sessionStorage.setItem(KEYS.auth, val ? 'true' : 'false');
}

function uid() {
  return 'id-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
}

// ============================================================
// TOAST SYSTEM
// ============================================================
function toast(msg, type = 'info') {
  const icons = { success: '✅', error: '❌', info: '💡' };
  const container = document.getElementById('admin-toast-container');
  const el = document.createElement('div');
  el.className = `admin-toast ${type}`;
  el.innerHTML = `<span>${icons[type] || icons.info}</span><span>${msg}</span>`;
  container.appendChild(el);
  const dismiss = () => {
    el.classList.add('admin-toast-out');
    setTimeout(() => el.remove(), 350);
  };
  setTimeout(dismiss, 3500);
}

// ============================================================
// CONFIRM DIALOG
// ============================================================
function confirm(title, msg) {
  return new Promise(resolve => {
    const overlay = document.getElementById('confirm-overlay');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-msg').textContent = msg;
    overlay.classList.remove('hidden');

    const ok = document.getElementById('confirm-ok');
    const cancel = document.getElementById('confirm-cancel');

    const cleanup = (result) => {
      overlay.classList.add('hidden');
      ok.removeEventListener('click', onOk);
      cancel.removeEventListener('click', onCancel);
      resolve(result);
    };
    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);
    ok.addEventListener('click', onOk);
    cancel.addEventListener('click', onCancel);
  });
}

// ============================================================
// LOGIN
// ============================================================
function initLogin() {
  if (isAuthenticated()) {
    showAdminShell();
    return;
  }

  const form = document.getElementById('login-form');
  const errorEl = document.getElementById('login-error');
  const btn = document.getElementById('login-btn');
  const togglePw = document.getElementById('toggle-pw');
  const pwInput = document.getElementById('login-password');

  togglePw.addEventListener('click', () => {
    pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const pw = pwInput.value.trim();
    if (pw === getPassword()) {
      setAuthenticated(true);
      errorEl.textContent = '';
      btn.textContent = 'Signing in...';
      setTimeout(showAdminShell, 600);
    } else {
      errorEl.textContent = 'Incorrect password. Please try again.';
      pwInput.value = '';
      pwInput.focus();
      // Shake animation
      const card = document.querySelector('.login-card');
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = 'cardShake 0.4s ease';
    }
  });
}

function showAdminShell() {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('admin-shell').classList.remove('hidden');
  initAdminShell();
}

// ============================================================
// ADMIN SHELL INIT
// ============================================================
function initAdminShell() {
  initSidebar();
  initTopbar();
  initPanelNav();
  refreshAll();
  initDashboard();
  initHeroPanel();
  initProjectsPanel();
  initSkillsPanel();
  initTimelinePanel();
  initMessagesPanel();
  initSettingsPanel();
}

// ============================================================
// SIDEBAR
// ============================================================
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const main = document.getElementById('admin-main');
  const collapseBtn = document.getElementById('sidebar-collapse');
  const hamburger = document.getElementById('hamburger-admin');

  collapseBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    main.classList.toggle('shifted');
  });

  hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
  });
}

// ============================================================
// TOPBAR CLOCK
// ============================================================
function initTopbar() {
  const el = document.getElementById('topbar-time');
  function tick() {
    const now = new Date();
    const ist = new Date(now.getTime() + (5.5 * 60 * 60 * 1000));
    const h = ist.getUTCHours();
    const m = String(ist.getUTCMinutes()).padStart(2, '0');
    const s = String(ist.getUTCSeconds()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    el.textContent = `${String(h12).padStart(2,'0')}:${m}:${s} ${ampm} IST`;
  }
  tick();
  setInterval(tick, 1000);
}

// ============================================================
// PANEL NAV
// ============================================================
function initPanelNav() {
  const panelTitles = {
    dashboard: 'Dashboard',
    hero: 'Hero & About',
    projects: 'Projects',
    skills: 'Skills',
    timeline: 'Timeline',
    messages: 'Messages',
    settings: 'Settings'
  };

  function switchPanel(name, action) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll(`.nav-btn[data-panel="${name}"]`).forEach(b => b.classList.add('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById(`panel-${name}`);
    if (panel) panel.classList.add('active');
    document.getElementById('topbar-title').textContent = panelTitles[name] || name;
    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('mobile-open');
    // Trigger action
    if (action === 'new') {
      setTimeout(() => {
        const btn = document.getElementById(`btn-add-${name.replace('s','')}`);
        if (btn) btn.click();
      }, 100);
    }
  }

  document.querySelectorAll('[data-panel]').forEach(el => {
    el.addEventListener('click', () => {
      switchPanel(el.dataset.panel, el.dataset.action);
    });
  });
}

// ============================================================
// REFRESH ALL (badges + stats)
// ============================================================
function refreshAll() {
  const data = getData();
  const msgs = getMessages();
  const unread = msgs.filter(m => !m.read).length;

  // Stats
  const totalSkills = Object.values(data.skills || {}).reduce((a, arr) => a + arr.length, 0);
  setEl('stat-projects', (data.projects || []).length);
  setEl('stat-skills', totalSkills);
  setEl('stat-timeline', (data.timeline || []).length);
  setEl('stat-messages', msgs.length);

  // Badges
  setEl('badge-projects', (data.projects || []).length);
  setEl('badge-messages', unread > 0 ? unread : 0);
  const msgBadge = document.getElementById('badge-messages');
  if (msgBadge) {
    msgBadge.style.display = unread > 0 ? 'inline-block' : 'none';
  }
}

function setEl(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

// ============================================================
// DASHBOARD
// ============================================================
function initDashboard() {
  renderDashMessages();

  // QA export
  document.getElementById('qa-export')?.addEventListener('click', exportData);
}

function renderDashMessages() {
  const msgs = getMessages().slice(-3).reverse();
  const container = document.getElementById('dash-messages-list');
  if (!container) return;

  if (msgs.length === 0) {
    container.innerHTML = '<div class="dash-empty">No messages yet</div>';
    return;
  }
  container.innerHTML = msgs.map(m => `
    <div class="dash-msg-item" data-panel="messages">
      <div class="dash-msg-name">${esc(m.name)}</div>
      <div class="dash-msg-subject">${esc(m.subject || 'No subject')}</div>
      <div class="dash-msg-time">${formatTime(m.time)}</div>
    </div>
  `).join('');
  container.querySelectorAll('.dash-msg-item').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelector('[data-panel="messages"]').click();
    });
  });
}

// ============================================================
// HERO PANEL
// ============================================================
function initHeroPanel() {
  loadHeroForm();
  document.getElementById('save-hero')?.addEventListener('click', saveHero);
}

function loadHeroForm() {
  const data = getData();
  setVal('hero-name', data.hero?.name || '');
  setVal('hero-badge', data.hero?.badge || '');
  setVal('hero-taglines', (data.hero?.taglines || []).join('\n'));
  setVal('hero-sub', data.hero?.sub || '');
  setVal('about-bio1', data.about?.bio1 || '');
  setVal('about-bio2', data.about?.bio2 || '');
  setVal('about-education', data.about?.education || '');
  setVal('about-location', data.about?.location || '');
  setVal('about-availability', data.about?.availability || '');
  setVal('about-passion', data.about?.passion || '');
  setVal('contact-email', data.contact?.email || '');
  setVal('contact-linkedin', data.contact?.linkedin || '');
  setVal('contact-github', data.contact?.github || '');
  setVal('contact-github-user', data.contact?.githubUser || '');
}

function saveHero() {
  const data = getData();
  data.hero = {
    name: getVal('hero-name'),
    badge: getVal('hero-badge'),
    taglines: getVal('hero-taglines').split('\n').map(s => s.trim()).filter(Boolean),
    sub: getVal('hero-sub')
  };
  data.about = {
    bio1: getVal('about-bio1'),
    bio2: getVal('about-bio2'),
    education: getVal('about-education'),
    location: getVal('about-location'),
    availability: getVal('about-availability'),
    passion: getVal('about-passion')
  };
  data.contact = {
    email: getVal('contact-email'),
    linkedin: getVal('contact-linkedin'),
    github: getVal('contact-github'),
    githubUser: getVal('contact-github-user')
  };
  saveData(data);
  toast('Hero & About saved successfully!', 'success');
}

// ============================================================
// PROJECTS PANEL
// ============================================================
let editingProjectId = null;

function initProjectsPanel() {
  renderProjectsList();
  document.getElementById('btn-add-project')?.addEventListener('click', openAddProject);
  document.getElementById('close-project-modal')?.addEventListener('click', closeProjectModal);
  document.getElementById('cancel-project-modal')?.addEventListener('click', closeProjectModal);
  document.getElementById('save-project-modal')?.addEventListener('click', saveProject);

  // Color sync
  document.getElementById('proj-color')?.addEventListener('input', e => {
    setVal('proj-color-text', e.target.value);
  });
  document.getElementById('proj-color-text')?.addEventListener('input', e => {
    const v = e.target.value;
    if (/^#[0-9a-fA-F]{6}$/.test(v)) {
      document.getElementById('proj-color').value = v;
    }
  });
}

function renderProjectsList() {
  const data = getData();
  const container = document.getElementById('projects-list');
  if (!container) return;

  if (!data.projects || data.projects.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🚀</div><div class="empty-state-text">No projects yet. Add your first one!</div></div>`;
    return;
  }

  container.innerHTML = data.projects.map((p, i) => `
    <div class="item-card" data-id="${p.id}">
      <div class="item-num">${String(i+1).padStart(2,'0')}</div>
      <div class="item-color-dot" style="background:${p.color}"></div>
      <div class="item-info">
        <div class="item-title">${esc(p.title)}${p.badge ? ` <span style="font-size:0.7rem;opacity:0.7">${esc(p.badge)}</span>` : ''}</div>
        <div class="item-meta">${esc(p.shape)} · ${esc(p.color)}</div>
        <div class="item-tags">${(p.tech || []).map(t => `<span class="item-tag">${esc(t)}</span>`).join('')}</div>
      </div>
      <div class="item-actions">
        <button class="icon-btn edit-project" data-id="${p.id}" title="Edit">✏️</button>
        <button class="icon-btn delete delete-project" data-id="${p.id}" title="Delete">🗑</button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.edit-project').forEach(btn => {
    btn.addEventListener('click', () => openEditProject(btn.dataset.id));
  });
  container.querySelectorAll('.delete-project').forEach(btn => {
    btn.addEventListener('click', () => deleteProject(btn.dataset.id));
  });
}

function openAddProject() {
  editingProjectId = null;
  document.getElementById('project-modal-title').textContent = 'Add Project';
  document.getElementById('proj-title').value = '';
  document.getElementById('proj-desc').value = '';
  document.getElementById('proj-tech').value = '';
  document.getElementById('proj-shape').value = 'sphere';
  document.getElementById('proj-color').value = '#7c3aed';
  document.getElementById('proj-color-text').value = '#7c3aed';
  document.getElementById('proj-badge').value = '';
  document.getElementById('proj-live').value = '';
  document.getElementById('proj-github').value = '';
  document.getElementById('project-modal').classList.remove('hidden');
}

function openEditProject(id) {
  const data = getData();
  const p = data.projects.find(x => x.id === id);
  if (!p) return;
  editingProjectId = id;
  document.getElementById('project-modal-title').textContent = 'Edit Project';
  setVal('proj-title', p.title);
  setVal('proj-desc', p.desc);
  setVal('proj-tech', (p.tech || []).join(', '));
  document.getElementById('proj-shape').value = p.shape;
  document.getElementById('proj-color').value = p.color;
  setVal('proj-color-text', p.color);
  setVal('proj-badge', p.badge || '');
  setVal('proj-live', p.liveUrl || '');
  setVal('proj-github', p.githubUrl || '');
  document.getElementById('project-modal').classList.remove('hidden');
}

function closeProjectModal() {
  document.getElementById('project-modal').classList.add('hidden');
}

function saveProject() {
  const title = getVal('proj-title');
  if (!title) { toast('Project title is required', 'error'); return; }

  const proj = {
    id: editingProjectId || uid(),
    title,
    desc: getVal('proj-desc'),
    tech: getVal('proj-tech').split(',').map(s => s.trim()).filter(Boolean),
    shape: document.getElementById('proj-shape').value,
    color: getVal('proj-color-text') || document.getElementById('proj-color').value,
    badge: getVal('proj-badge'),
    liveUrl: getVal('proj-live') || '#',
    githubUrl: getVal('proj-github') || '#'
  };

  const data = getData();
  if (editingProjectId) {
    const idx = data.projects.findIndex(x => x.id === editingProjectId);
    if (idx >= 0) data.projects[idx] = proj;
  } else {
    data.projects.push(proj);
  }
  saveData(data);
  closeProjectModal();
  renderProjectsList();
  refreshAll();
  toast(editingProjectId ? 'Project updated!' : 'Project added!', 'success');
}

async function deleteProject(id) {
  const ok = await confirm('Delete Project?', 'This will permanently remove the project from your portfolio.');
  if (!ok) return;
  const data = getData();
  data.projects = data.projects.filter(p => p.id !== id);
  saveData(data);
  renderProjectsList();
  refreshAll();
  toast('Project deleted.', 'info');
}

// ============================================================
// SKILLS PANEL
// ============================================================
let editingSkillKey = null; // { category, index }

function initSkillsPanel() {
  renderSkillsCategories();
  document.getElementById('btn-add-skill')?.addEventListener('click', openAddSkill);
  document.getElementById('close-skill-modal')?.addEventListener('click', closeSkillModal);
  document.getElementById('cancel-skill-modal')?.addEventListener('click', closeSkillModal);
  document.getElementById('save-skill-modal')?.addEventListener('click', saveSkill);

  // Range display
  const range = document.getElementById('skill-pct');
  const display = document.getElementById('skill-pct-display');
  range?.addEventListener('input', () => { display.textContent = range.value + '%'; });

  // Color sync
  document.getElementById('skill-color')?.addEventListener('input', e => {
    setVal('skill-color-text', e.target.value);
  });
  document.getElementById('skill-color-text')?.addEventListener('input', e => {
    const v = e.target.value;
    if (/^#[0-9a-fA-F]{6}$/.test(v)) {
      document.getElementById('skill-color').value = v;
    }
  });
}

function renderSkillsCategories() {
  const data = getData();
  const container = document.getElementById('skills-categories');
  if (!container) return;

  const skills = data.skills || {};
  const cats = Object.keys(skills);

  if (cats.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">⚡</div><div class="empty-state-text">No skills yet.</div></div>`;
    return;
  }

  container.innerHTML = cats.map(cat => `
    <div class="skill-cat-card">
      <div class="skill-cat-header">
        <div class="skill-cat-name">${esc(cat)}</div>
        <div class="skill-cat-count">${skills[cat].length} skills</div>
      </div>
      ${skills[cat].map((s, i) => `
        <div class="skill-item">
          <div class="skill-dot" style="background:${s.color}"></div>
          <div class="skill-item-name">${esc(s.name)}</div>
          <div class="skill-mini-bar">
            <div class="skill-mini-fill" style="width:${s.pct}%;background:${s.color}"></div>
          </div>
          <div class="skill-item-pct">${s.pct}%</div>
          <div class="skill-item-actions">
            <button class="icon-btn edit-skill" data-cat="${esc(cat)}" data-idx="${i}" title="Edit">✏️</button>
            <button class="icon-btn delete delete-skill" data-cat="${esc(cat)}" data-idx="${i}" title="Delete">🗑</button>
          </div>
        </div>
      `).join('')}
    </div>
  `).join('');

  container.querySelectorAll('.edit-skill').forEach(btn => {
    btn.addEventListener('click', () => openEditSkill(btn.dataset.cat, parseInt(btn.dataset.idx)));
  });
  container.querySelectorAll('.delete-skill').forEach(btn => {
    btn.addEventListener('click', () => deleteSkill(btn.dataset.cat, parseInt(btn.dataset.idx)));
  });
}

function openAddSkill() {
  editingSkillKey = null;
  document.getElementById('skill-modal-title').textContent = 'Add Skill';
  setVal('skill-name', '');
  document.getElementById('skill-category').value = 'Frontend';
  document.getElementById('skill-pct').value = 80;
  document.getElementById('skill-pct-display').textContent = '80%';
  document.getElementById('skill-color').value = '#7c3aed';
  setVal('skill-color-text', '#7c3aed');
  document.getElementById('skill-modal').classList.remove('hidden');
}

function openEditSkill(cat, idx) {
  const data = getData();
  const s = data.skills?.[cat]?.[idx];
  if (!s) return;
  editingSkillKey = { cat, idx };
  document.getElementById('skill-modal-title').textContent = 'Edit Skill';
  setVal('skill-name', s.name);
  document.getElementById('skill-category').value = cat;
  document.getElementById('skill-pct').value = s.pct;
  document.getElementById('skill-pct-display').textContent = s.pct + '%';
  document.getElementById('skill-color').value = s.color;
  setVal('skill-color-text', s.color);
  document.getElementById('skill-modal').classList.remove('hidden');
}

function closeSkillModal() {
  document.getElementById('skill-modal').classList.add('hidden');
}

function saveSkill() {
  const name = getVal('skill-name');
  if (!name) { toast('Skill name is required', 'error'); return; }
  const cat = document.getElementById('skill-category').value;
  const pct = parseInt(document.getElementById('skill-pct').value);
  const color = getVal('skill-color-text') || document.getElementById('skill-color').value;

  const skill = { name, pct, color };
  const data = getData();
  if (!data.skills) data.skills = {};
  if (!data.skills[cat]) data.skills[cat] = [];

  if (editingSkillKey) {
    // If category changed, remove from old and add to new
    if (editingSkillKey.cat !== cat) {
      data.skills[editingSkillKey.cat].splice(editingSkillKey.idx, 1);
      data.skills[cat].push(skill);
    } else {
      data.skills[cat][editingSkillKey.idx] = skill;
    }
  } else {
    data.skills[cat].push(skill);
  }

  saveData(data);
  closeSkillModal();
  renderSkillsCategories();
  refreshAll();
  toast(editingSkillKey ? 'Skill updated!' : 'Skill added!', 'success');
}

async function deleteSkill(cat, idx) {
  const ok = await confirm('Delete Skill?', 'This will remove the skill from your portfolio.');
  if (!ok) return;
  const data = getData();
  data.skills[cat].splice(idx, 1);
  if (data.skills[cat].length === 0) delete data.skills[cat];
  saveData(data);
  renderSkillsCategories();
  refreshAll();
  toast('Skill deleted.', 'info');
}

// ============================================================
// TIMELINE PANEL
// ============================================================
let editingTimelineId = null;

function initTimelinePanel() {
  renderTimelineList();
  document.getElementById('btn-add-timeline')?.addEventListener('click', openAddTimeline);
  document.getElementById('close-timeline-modal')?.addEventListener('click', closeTimelineModal);
  document.getElementById('cancel-timeline-modal')?.addEventListener('click', closeTimelineModal);
  document.getElementById('save-timeline-modal')?.addEventListener('click', saveTimeline);
}

function renderTimelineList() {
  const data = getData();
  const container = document.getElementById('timeline-list');
  if (!container) return;

  if (!data.timeline || data.timeline.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">📅</div><div class="empty-state-text">No timeline events yet.</div></div>`;
    return;
  }

  container.innerHTML = data.timeline.map((t, i) => `
    <div class="item-card" data-id="${t.id}">
      <div class="item-icon">${t.icon || '📌'}</div>
      <div class="item-info">
        <div class="item-title">${esc(t.title)}${t.active ? ' <span style="color:#f59e0b;font-size:0.7rem">● Current</span>' : ''}</div>
        <div class="item-meta">${esc(t.year)} · ${esc(t.subtitle)}</div>
        <div class="item-tags">${(t.tags || []).map(tag => `<span class="item-tag">${esc(tag)}</span>`).join('')}</div>
      </div>
      <div class="item-actions">
        <button class="icon-btn edit-tl" data-id="${t.id}" title="Edit">✏️</button>
        <button class="icon-btn delete delete-tl" data-id="${t.id}" title="Delete">🗑</button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.edit-tl').forEach(btn => {
    btn.addEventListener('click', () => openEditTimeline(btn.dataset.id));
  });
  container.querySelectorAll('.delete-tl').forEach(btn => {
    btn.addEventListener('click', () => deleteTimeline(btn.dataset.id));
  });
}

function openAddTimeline() {
  editingTimelineId = null;
  document.getElementById('timeline-modal-title').textContent = 'Add Timeline Event';
  setVal('tl-year', '');
  setVal('tl-icon', '');
  setVal('tl-title', '');
  setVal('tl-subtitle', '');
  setVal('tl-desc', '');
  setVal('tl-tags', '');
  document.getElementById('tl-active').checked = false;
  document.getElementById('timeline-modal').classList.remove('hidden');
}

function openEditTimeline(id) {
  const data = getData();
  const t = data.timeline.find(x => x.id === id);
  if (!t) return;
  editingTimelineId = id;
  document.getElementById('timeline-modal-title').textContent = 'Edit Timeline Event';
  setVal('tl-year', t.year);
  setVal('tl-icon', t.icon || '');
  setVal('tl-title', t.title);
  setVal('tl-subtitle', t.subtitle);
  setVal('tl-desc', t.desc);
  setVal('tl-tags', (t.tags || []).join(', '));
  document.getElementById('tl-active').checked = !!t.active;
  document.getElementById('timeline-modal').classList.remove('hidden');
}

function closeTimelineModal() {
  document.getElementById('timeline-modal').classList.add('hidden');
}

function saveTimeline() {
  const title = getVal('tl-title');
  if (!title) { toast('Title is required', 'error'); return; }

  const item = {
    id: editingTimelineId || uid(),
    year: getVal('tl-year'),
    icon: getVal('tl-icon') || '📌',
    title,
    subtitle: getVal('tl-subtitle'),
    desc: getVal('tl-desc'),
    tags: getVal('tl-tags').split(',').map(s => s.trim()).filter(Boolean),
    active: document.getElementById('tl-active').checked
  };

  const data = getData();
  if (editingTimelineId) {
    const idx = data.timeline.findIndex(x => x.id === editingTimelineId);
    if (idx >= 0) data.timeline[idx] = item;
  } else {
    data.timeline.push(item);
  }
  saveData(data);
  closeTimelineModal();
  renderTimelineList();
  refreshAll();
  toast(editingTimelineId ? 'Event updated!' : 'Event added!', 'success');
}

async function deleteTimeline(id) {
  const ok = await confirm('Delete Event?', 'This will remove the timeline event from your portfolio.');
  if (!ok) return;
  const data = getData();
  data.timeline = data.timeline.filter(t => t.id !== id);
  saveData(data);
  renderTimelineList();
  refreshAll();
  toast('Timeline event deleted.', 'info');
}

// ============================================================
// MESSAGES PANEL
// ============================================================
function initMessagesPanel() {
  renderMessages();
  document.getElementById('btn-clear-messages')?.addEventListener('click', async () => {
    const ok = await confirm('Clear All Messages?', 'All messages will be permanently deleted.');
    if (!ok) return;
    saveMessages([]);
    renderMessages();
    renderDashMessages();
    refreshAll();
    toast('All messages cleared.', 'info');
  });
}

function renderMessages() {
  const msgs = getMessages().slice().reverse();
  const container = document.getElementById('messages-list');
  if (!container) return;

  if (msgs.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">✉️</div><div class="empty-state-text">No messages yet. They will appear here when people contact you.</div></div>`;
    return;
  }

  container.innerHTML = msgs.map(m => `
    <div class="msg-card ${m.read ? '' : 'unread'}" data-id="${m.id}">
      <div class="msg-card-header">
        <div>
          <div class="msg-from">${esc(m.name)}</div>
          <div class="msg-email">${esc(m.email)}</div>
        </div>
        <div class="msg-time">${formatTime(m.time)}</div>
      </div>
      <div class="msg-subject">${esc(m.subject || 'No Subject')}</div>
      <div class="msg-body">${esc(m.message)}</div>
      <div class="msg-actions">
        <a href="mailto:${esc(m.email)}?subject=Re: ${esc(m.subject)}" class="btn-sm">↩ Reply</a>
        <button class="btn-danger-sm delete-msg" data-id="${m.id}">🗑 Delete</button>
        ${!m.read ? `<button class="btn-sm mark-read" data-id="${m.id}">✓ Mark Read</button>` : ''}
      </div>
    </div>
  `).join('');

  // Mark all as read when panel is visited
  const data = getMessages();
  data.forEach(m => m.read = true);
  saveMessages(data);
  refreshAll();

  container.querySelectorAll('.delete-msg').forEach(btn => {
    btn.addEventListener('click', async () => {
      const ok = await confirm('Delete Message?', 'This message will be permanently removed.');
      if (!ok) return;
      const msgs = getMessages().filter(m => m.id !== btn.dataset.id);
      saveMessages(msgs);
      renderMessages();
      renderDashMessages();
      refreshAll();
      toast('Message deleted.', 'info');
    });
  });

  container.querySelectorAll('.mark-read').forEach(btn => {
    btn.addEventListener('click', () => {
      const msgs = getMessages();
      const m = msgs.find(x => x.id === btn.dataset.id);
      if (m) m.read = true;
      saveMessages(msgs);
      renderMessages();
      refreshAll();
    });
  });
}

// ============================================================
// SETTINGS PANEL
// ============================================================
function initSettingsPanel() {
  // Change password
  document.getElementById('change-pw-btn')?.addEventListener('click', changePassword);

  // Export
  document.getElementById('export-data-btn')?.addEventListener('click', exportData);

  // Import
  document.getElementById('import-data-input')?.addEventListener('change', importData);

  // Reset
  document.getElementById('reset-data-btn')?.addEventListener('click', async () => {
    const ok = await confirm('Reset to Defaults?', 'All your portfolio customizations will be lost. This cannot be undone.');
    if (!ok) return;
    localStorage.removeItem(KEYS.data);
    localStorage.removeItem(KEYS.messages);
    refreshAll();
    loadHeroForm();
    renderProjectsList();
    renderSkillsCategories();
    renderTimelineList();
    renderMessages();
    renderDashMessages();
    toast('Data reset to defaults!', 'info');
  });

  // Logout
  document.getElementById('logout-btn')?.addEventListener('click', () => {
    setAuthenticated(false);
    location.reload();
  });
}

function changePassword() {
  const current = document.getElementById('current-pw').value;
  const newPw = document.getElementById('new-pw').value;
  const confirm2 = document.getElementById('confirm-pw').value;
  const msg = document.getElementById('pw-msg');

  if (current !== getPassword()) {
    showSettingsMsg(msg, 'Current password is incorrect.', 'error');
    return;
  }
  if (newPw.length < 6) {
    showSettingsMsg(msg, 'New password must be at least 6 characters.', 'error');
    return;
  }
  if (newPw !== confirm2) {
    showSettingsMsg(msg, 'Passwords do not match.', 'error');
    return;
  }
  setPassword(newPw);
  document.getElementById('current-pw').value = '';
  document.getElementById('new-pw').value = '';
  document.getElementById('confirm-pw').value = '';
  showSettingsMsg(msg, 'Password updated successfully!', 'success');
  toast('Password changed!', 'success');
}

function showSettingsMsg(el, text, type) {
  el.textContent = text;
  el.className = `settings-msg ${type}`;
}

function exportData() {
  const data = {
    portfolioData: getData(),
    messages: getMessages(),
    exportedAt: new Date().toISOString(),
    version: '1.0.0'
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `portfolio-backup-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  toast('Data exported!', 'success');
}

function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      const ok = await confirm('Import Data?', 'This will replace your current portfolio data. Existing content will be overwritten.');
      if (!ok) return;
      if (imported.portfolioData) saveData(imported.portfolioData);
      if (imported.messages) saveMessages(imported.messages);
      refreshAll();
      loadHeroForm();
      renderProjectsList();
      renderSkillsCategories();
      renderTimelineList();
      renderMessages();
      renderDashMessages();
      toast('Data imported successfully!', 'success');
    } catch (err) {
      toast('Invalid JSON file.', 'error');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// ============================================================
// UTILITIES
// ============================================================
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val || '';
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function formatTime(ts) {
  if (!ts) return '';
  try {
    const d = new Date(ts);
    return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  } catch (e) { return ts; }
}

// ============================================================
// ENTRY POINT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initLogin();
  // Add card shake animation to CSS dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes cardShake {
      0%,100%{transform:translateX(0)}
      20%{transform:translateX(-8px)}
      40%{transform:translateX(8px)}
      60%{transform:translateX(-5px)}
      80%{transform:translateX(5px)}
    }
  `;
  document.head.appendChild(style);
});
