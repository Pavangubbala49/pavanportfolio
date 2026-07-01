/* ==========================================
   MAIN.JS — 3D Portfolio by Kumar Pavan Manikantha Gubbala
   Three.js Interactive Experience — UPGRADED v2
   Admin Core Integration enabled.
   ========================================== */

// ========== ADMIN CORE DATA BRIDGE ==========
function getAdminData() {
  try {
    const raw = localStorage.getItem('portfolio_data');
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function applyAdminData() {
  const d = getAdminData();
  if (!d) return;

  // Hero name
  if (d.hero?.name) {
    const lines = d.hero.name.split(' ');
    const glitchEls = document.querySelectorAll('.glitch-text');
    if (glitchEls.length >= 3) {
      glitchEls[0].textContent = lines[0] || '';
      glitchEls[0].dataset.text = lines[0] || '';
      glitchEls[1].textContent = lines[1] || '';
      glitchEls[1].dataset.text = lines[1] || '';
      glitchEls[2].textContent = lines.slice(2).join(' ') || '';
      glitchEls[2].dataset.text = lines.slice(2).join(' ') || '';
    }
  }

  // Hero badge
  if (d.hero?.badge) {
    const badge = document.querySelector('.hero-badge');
    if (badge) badge.textContent = d.hero.badge;
  }

  // Hero sub
  if (d.hero?.sub) {
    const sub = document.querySelector('.hero-sub');
    if (sub) sub.textContent = d.hero.sub;
  }

  // About bio
  const aboutTexts = document.querySelectorAll('.about-text');
  if (d.about?.bio1 && aboutTexts[0]) aboutTexts[0].innerHTML = d.about.bio1;
  if (d.about?.bio2 && aboutTexts[1]) aboutTexts[1].innerHTML = d.about.bio2;

  // About highlights
  if (d.about) {
    const items = document.querySelectorAll('.highlight-item');
    const map = [['education', 'Education'], ['location', 'Location'], ['availability', 'Availability'], ['passion', 'Passion']];
    map.forEach(([key], i) => {
      if (items[i] && d.about[key]) {
        const p = items[i].querySelector('p');
        if (p) p.textContent = d.about[key];
      }
    });
  }

  // Contact info
  if (d.contact) {
    const emailLink = document.getElementById('email-link');
    if (emailLink && d.contact.email) {
      emailLink.href = 'mailto:' + d.contact.email;
      const span = emailLink.querySelector('span:last-child');
      if (span) span.textContent = d.contact.email;
    }
    const heroEmailBtn = document.getElementById('hero-email-btn');
    if (heroEmailBtn && d.contact.email) {
      heroEmailBtn.href = 'mailto:' + d.contact.email;
    }

    const linkedinLink = document.getElementById('linkedin-link');
    if (linkedinLink && d.contact.linkedin) linkedinLink.href = d.contact.linkedin;
    const heroLinkedinBtn = document.getElementById('hero-linkedin-btn');
    if (heroLinkedinBtn && d.contact.linkedin) heroLinkedinBtn.href = d.contact.linkedin;

    const githubLink = document.getElementById('github-link');
    if (githubLink && d.contact.github) {
      githubLink.href = d.contact.github;
      const span = githubLink.querySelector('span:last-child');
      if (span && d.contact.githubUser) span.textContent = d.contact.githubUser;
    }
    const heroGithubBtn = document.getElementById('hero-github-btn');
    if (heroGithubBtn && d.contact.github) heroGithubBtn.href = d.contact.github;
  }
}

'use strict';

// ========== LOADER ==========
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    initAll();
  }, 2200);
});

function initAll() {
  applyAdminData();   // Load admin CMS overrides first
  initNavbar();
  initTypingEffect();
  initCounters();
  initBgParticles();
  initHero3D();
  initProjectCanvases();
  initSkillsCanvas();
  initScrollAnimations();
  initSkillBars();
  initProjectSpotlight();
  initContactForm();
  initLiveClock();
  initGlitchEffect();
  initTimelineAnimations();
  initAdminFAB();
}

// ========== ADMIN CORE FAB ==========
function initAdminFAB() {
  const fab = document.getElementById('admin-fab');
  if (!fab) return;

  // Keyboard shortcut: Ctrl+Shift+A → open admin panel
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
      e.preventDefault();
      showToast('Opening Admin Core...', 'info', 2000);
      setTimeout(() => { window.location.href = 'admin.html'; }, 600);
    }
  });

  // Animate FAB in after 1.5s so it doesn't clash with loader
  fab.style.opacity = '0';
  fab.style.transform = 'translateY(20px)';
  fab.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  setTimeout(() => {
    fab.style.opacity = '1';
    fab.style.transform = 'translateY(0)';
    setTimeout(() => {
      fab.style.opacity = '';
      fab.style.transform = '';
      fab.style.transition = '';
    }, 500);
  }, 1500);
}

// ========== TOAST SYSTEM ==========
function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✅', error: '❌', info: '💬' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" aria-label="Close">×</button>
  `;

  container.appendChild(toast);

  const close = toast.querySelector('.toast-close');
  const dismiss = () => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 350);
  };
  close.addEventListener('click', dismiss);
  setTimeout(dismiss, duration);
}

// ========== LIVE CLOCK (IST) ==========
function initLiveClock() {
  const el = document.getElementById('clock-time');
  if (!el) return;
  function tick() {
    const now = new Date();
    // IST = UTC + 5:30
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

// ========== GLITCH EFFECT ON HERO NAME ==========
function initGlitchEffect() {
  const lines = document.querySelectorAll('.glitch-text');
  if (!lines.length) return;

  function triggerGlitch() {
    const target = lines[Math.floor(Math.random() * lines.length)];
    target.classList.add('glitch-active');
    setTimeout(() => target.classList.remove('glitch-active'), 450);
    // Schedule next glitch in 2-5 seconds
    setTimeout(triggerGlitch, 2000 + Math.random() * 3000);
  }
  // Start after initial animations settle
  setTimeout(triggerGlitch, 3000);
}


// ========== NAVBAR ==========
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobLinks = document.querySelectorAll('.mob-link');
  const sections = document.querySelectorAll('.section');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNav();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });
  mobLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });

  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }
}

// ========== TYPING EFFECT ==========
function initTypingEffect() {
  // Use admin-configured taglines if available
  const adminData = getAdminData();
  const phrases = (adminData?.hero?.taglines?.length > 0)
    ? adminData.hero.taglines
    : [
        'Full Stack Developer',
        '3D Web Engineer',
        'Creative Technologist',
        'UI/UX Innovator',
        'AI Enthusiast'
      ];
  const el = document.getElementById('typed-text');
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 80);
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
      setTimeout(type, 45);
    }
  }
  type();
}

// ========== COUNTER ANIMATION ==========
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const inc = target / 60;
        const timer = setInterval(() => {
          current += inc;
          if (current >= target) { el.textContent = target; clearInterval(timer); }
          else el.textContent = Math.floor(current);
        }, 25);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// ========== ANIMATED SKILL BARS ==========
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-bar-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const pct = fill.dataset.pct || '80';
        fill.style.setProperty('--target-w', pct + '%');
        // Small delay before animating to ensure paint
        requestAnimationFrame(() => {
          setTimeout(() => fill.classList.add('animated'), 80);
        });
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(f => observer.observe(f));
}

// ========== PROJECT CARD SPOTLIGHT EFFECT ==========
function initProjectSpotlight() {
  document.querySelectorAll('.spotlight-card').forEach(card => {
    const overlay = card.querySelector('.spotlight-overlay');
    if (!overlay) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      overlay.style.setProperty('--mouse-x', x + '%');
      overlay.style.setProperty('--mouse-y', y + '%');
    });
  });
}

// ========== TIMELINE ANIMATIONS ==========
function initTimelineAnimations() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(40px)';
    item.style.transition = `opacity 0.7s ease ${i * 0.15}s, transform 0.7s ease ${i * 0.15}s`;
    observer.observe(item);
  });
}

// ========== BACKGROUND PARTICLE GALAXY ==========
function initBgParticles() {
  const canvas = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.z = 400;

  // Galaxy particles
  const particleCount = 4000;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorA = new THREE.Color('#7c3aed');
  const colorB = new THREE.Color('#06b6d4');
  const colorC = new THREE.Color('#ec4899');

  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 600 + 50;
    const spread = (Math.random() - 0.5) * 100;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = spread + (Math.random() - 0.5) * 200;
    positions[i * 3 + 2] = Math.sin(angle) * radius - 200;

    const t = Math.random();
    const color = t < 0.33 ? colorA : t < 0.66 ? colorB : colorC;
    const mix = color.clone().lerp(new THREE.Color('#ffffff'), Math.random() * 0.5);
    colors[i * 3] = mix.r;
    colors[i * 3 + 1] = mix.g;
    colors[i * 3 + 2] = mix.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 1.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // Mouse parallax
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Floating geometric accents
  const shapes = [];
  const shapeGeos = [
    new THREE.OctahedronGeometry(12, 0),
    new THREE.TetrahedronGeometry(10, 0),
    new THREE.IcosahedronGeometry(8, 0)
  ];
  const shapeColors = ['#7c3aed', '#06b6d4', '#ec4899', '#f59e0b'];
  for (let i = 0; i < 8; i++) {
    const geo = shapeGeos[i % shapeGeos.length];
    const mat = new THREE.MeshBasicMaterial({
      color: shapeColors[i % shapeColors.length],
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 800,
      (Math.random() - 0.5) * 600,
      (Math.random() - 0.5) * 300 - 200
    );
    mesh.userData = {
      rx: (Math.random() - 0.5) * 0.006,
      ry: (Math.random() - 0.5) * 0.006,
      tz: Math.random() * 0.3 + 0.1
    };
    scene.add(mesh);
    shapes.push(mesh);
  }

  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });

  function animateBg() {
    requestAnimationFrame(animateBg);
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.0002;
    camera.position.x += (mouseX * 30 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY * 20 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);
    shapes.forEach(m => {
      m.rotation.x += m.userData.rx;
      m.rotation.y += m.userData.ry;
    });
    renderer.render(scene, camera);
  }
  animateBg();
}

// ========== HERO 3D FLOATING SCENE ==========
function initHero3D() {
  const container = document.getElementById('hero-3d');
  if (!container) return;

  const w = container.clientWidth || 540;
  const h = container.clientHeight || 540;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.inset = '0';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.style.position = 'relative';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
  camera.position.set(0, 0, 6.5);

  // Lights
  scene.add(new THREE.AmbientLight(0x111122, 1));
  const pointLight1 = new THREE.PointLight(0x7c3aed, 3, 15);
  pointLight1.position.set(2, 2, 3);
  scene.add(pointLight1);
  const pointLight2 = new THREE.PointLight(0x06b6d4, 2, 15);
  pointLight2.position.set(-2, -1, 2);
  scene.add(pointLight2);

  // Central main sphere
  const sphereGeo = new THREE.SphereGeometry(1.1, 64, 64);
  const sphereMat = new THREE.MeshPhongMaterial({
    color: 0x0a0f1e,
    emissive: 0x1a0536,
    shininess: 100,
    specular: 0x7c3aed
  });
  const mainSphere = new THREE.Mesh(sphereGeo, sphereMat);
  scene.add(mainSphere);

  // Wireframe overlay
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x7c3aed, wireframe: true, transparent: true, opacity: 0.15 });
  const wireSphere = new THREE.Mesh(new THREE.SphereGeometry(1.12, 16, 16), wireMat);
  scene.add(wireSphere);

  // Ring 1
  const ring1Geo = new THREE.TorusGeometry(1.7, 0.02, 8, 100);
  const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.6 });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.x = Math.PI / 2;
  scene.add(ring1);

  // Ring 2
  const ring2Geo = new THREE.TorusGeometry(2.1, 0.015, 8, 100);
  const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.4 });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.x = Math.PI / 3;
  ring2.rotation.z = Math.PI / 6;
  scene.add(ring2);

  // Orbiting satellites
  const satellites = [];
  const satColors = [0x7c3aed, 0x06b6d4, 0xec4899, 0xf59e0b, 0x22c55e];
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const r = 1.7 + (i % 2) * 0.4;
    const satGeo = new THREE.SphereGeometry(0.08 + Math.random() * 0.06, 16, 16);
    const satMat = new THREE.MeshPhongMaterial({ color: satColors[i], emissive: satColors[i], emissiveIntensity: 0.5 });
    const sat = new THREE.Mesh(satGeo, satMat);
    sat.position.set(Math.cos(angle) * r, Math.sin(angle * 0.3) * 0.5, Math.sin(angle) * r);
    sat.userData = { angle, r, speed: 0.008 + Math.random() * 0.005, yOffset: Math.random() * 0.3 };
    scene.add(sat);
    satellites.push(sat);

    // Glow halo
    const haloGeo = new THREE.SphereGeometry(0.15 + Math.random() * 0.05, 8, 8);
    const haloMat = new THREE.MeshBasicMaterial({ color: satColors[i], transparent: true, opacity: 0.15 });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    sat.add(halo);
  }

  // Particle cloud around sphere
  const pCount = 300;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 2.5 + Math.random() * 0.8;
    pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pPos[i * 3 + 2] = r * Math.cos(phi);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0x7c3aed, size: 0.04, transparent: true, opacity: 0.6 });
  const pCloud = new THREE.Points(pGeo, pMat);
  scene.add(pCloud);

  // Mouse interaction
  let targetRotX = 0, targetRotY = 0;
  let currentRotX = 0, currentRotY = 0;
  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    targetRotY = ((e.clientX - rect.left) / rect.width - 0.5) * 1.5;
    targetRotX = ((e.clientY - rect.top) / rect.height - 0.5) * -1.5;
  });
  container.addEventListener('mouseleave', () => {
    targetRotX = 0;
    targetRotY = 0;
  });

  function animateHero() {
    requestAnimationFrame(animateHero);
    const t = Date.now() * 0.001;

    currentRotX += (targetRotX - currentRotX) * 0.05;
    currentRotY += (targetRotY - currentRotY) * 0.05;

    mainSphere.rotation.y = t * 0.15 + currentRotY;
    mainSphere.rotation.x = currentRotX * 0.5;
    wireSphere.rotation.y = t * 0.1 - currentRotY * 0.5;
    wireSphere.rotation.x = currentRotX * 0.3;

    ring1.rotation.z = t * 0.3;
    ring2.rotation.y = -t * 0.2;

    satellites.forEach(sat => {
      sat.userData.angle += sat.userData.speed;
      const a = sat.userData.angle;
      const r = sat.userData.r;
      sat.position.x = Math.cos(a) * r;
      sat.position.z = Math.sin(a) * r;
      sat.position.y = Math.sin(a * 2) * sat.userData.yOffset;
    });

    pCloud.rotation.y = t * 0.05;
    pCloud.rotation.x = t * 0.03;

    pointLight1.position.x = Math.sin(t * 0.5) * 3;
    pointLight1.position.y = Math.cos(t * 0.3) * 3;
    pointLight2.position.x = Math.cos(t * 0.4) * -3;

    renderer.render(scene, camera);
  }
  animateHero();

  window.addEventListener('resize', () => {
    const nw = container.clientWidth || 540;
    const nh = container.clientHeight || 540;
    renderer.setSize(nw, nh);
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
  });
}

// ========== PROJECT CARD 3D PREVIEWS ==========
function initProjectCanvases() {
  document.querySelectorAll('.proj-canvas').forEach(canvas => {
    const shape = canvas.dataset.shape;
    const hexColor = canvas.dataset.color;
    const color = new THREE.Color(hexColor);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    const w = canvas.parentElement.clientWidth || canvas.parentElement.offsetWidth || 400;
    const h = canvas.parentElement.clientHeight || canvas.parentElement.offsetHeight || 200;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
    camera.position.z = 3;

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const pl = new THREE.PointLight(color, 4, 20);
    pl.position.set(2, 2, 2);
    scene.add(pl);

    let geo;
    switch (shape) {
      case 'sphere': geo = new THREE.SphereGeometry(0.8, 32, 32); break;
      case 'torus': geo = new THREE.TorusGeometry(0.6, 0.25, 16, 100); break;
      case 'box': geo = new THREE.BoxGeometry(1.1, 1.1, 1.1); break;
      case 'octahedron': geo = new THREE.OctahedronGeometry(0.9, 0); break;
      default: geo = new THREE.SphereGeometry(0.8, 32, 32);
    }

    const mat = new THREE.MeshPhongMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: 0.2,
      shininess: 80,
      transparent: true,
      opacity: 0.85
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const wireMat = new THREE.MeshBasicMaterial({ color: color, wireframe: true, transparent: true, opacity: 0.25 });
    const wireMesh = new THREE.Mesh(geo.clone(), wireMat);
    wireMesh.scale.setScalar(1.05);
    scene.add(wireMesh);

    // Particle ring
    const pCount = 150;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const theta = (i / pCount) * Math.PI * 2;
      const r = 1.3 + Math.random() * 0.3;
      pPos[i * 3] = Math.cos(theta) * r;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      pPos[i * 3 + 2] = Math.sin(theta) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color: color, size: 0.04, transparent: true, opacity: 0.5 });
    scene.add(new THREE.Points(pGeo, pMat));

    let hover = false;
    canvas.parentElement.addEventListener('mouseenter', () => hover = true);
    canvas.parentElement.addEventListener('mouseleave', () => hover = false);

    function animate() {
      requestAnimationFrame(animate);
      const speed = hover ? 0.03 : 0.01;
      mesh.rotation.y += speed;
      mesh.rotation.x += speed * 0.4;
      wireMesh.rotation.y -= speed * 0.7;
      wireMesh.rotation.x -= speed * 0.3;
      renderer.render(scene, camera);
    }
    animate();
  });
}

// ========== SKILLS 3D VISUALIZATION ==========
function initSkillsCanvas() {
  const canvas = document.getElementById('skills-canvas');
  if (!canvas) return;

  const container = canvas.parentElement;
  const w = container.clientWidth || container.offsetWidth || 700;
  const h = container.clientHeight || container.offsetHeight || 350;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 500);
  camera.position.set(0, 0, 10);

  scene.add(new THREE.AmbientLight(0xffffff, 0.3));
  const pl1 = new THREE.PointLight(0x7c3aed, 3, 30);
  pl1.position.set(5, 5, 5);
  scene.add(pl1);
  const pl2 = new THREE.PointLight(0x06b6d4, 2, 30);
  pl2.position.set(-5, -3, 5);
  scene.add(pl2);

  const skills = [
    { label: 'React', color: '#61dafb' },
    { label: 'Three.js', color: '#ffffff' },
    { label: 'Node.js', color: '#68a063' },
    { label: 'Python', color: '#ffd43b' },
    { label: 'MongoDB', color: '#47a248' },
    { label: 'AWS', color: '#ff9900' },
    { label: 'TypeScript', color: '#3178c6' },
    { label: 'Docker', color: '#2496ed' },
    { label: 'WebGL', color: '#7c3aed' },
    { label: 'GraphQL', color: '#e10098' },
    { label: 'Next.js', color: '#ffffff' },
    { label: 'TensorFlow', color: '#ff6f00' },
  ];

  const skillMeshes = [];
  const geoTypes = [
    new THREE.SphereGeometry(0.35, 16, 16),
    new THREE.BoxGeometry(0.55, 0.55, 0.55),
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.TetrahedronGeometry(0.48, 0),
  ];

  skills.forEach((skill, i) => {
    const angle = (i / skills.length) * Math.PI * 2;
    const r = 3.5;
    const geo = geoTypes[i % geoTypes.length];
    const mat = new THREE.MeshPhongMaterial({
      color: skill.color,
      emissive: skill.color,
      emissiveIntensity: 0.3,
      shininess: 80,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      Math.cos(angle) * r,
      (Math.random() - 0.5) * 2.5,
      Math.sin(angle) * r * 0.5
    );
    mesh.userData = { label: skill.label, angle, speed: 0.003 + Math.random() * 0.003, r };
    scene.add(mesh);
    skillMeshes.push(mesh);

    // Orbit glow
    const glowMat = new THREE.MeshBasicMaterial({ color: skill.color, transparent: true, opacity: 0.08 });
    const glowMesh = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 8), glowMat);
    mesh.add(glowMesh);
  });

  // Center connecting ring
  const ringGeo = new THREE.TorusGeometry(3.5, 0.012, 8, 100);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.15 });
  const centerRing = new THREE.Mesh(ringGeo, ringMat);
  centerRing.rotation.x = Math.PI / 2;
  scene.add(centerRing);

  const label = document.getElementById('skills-label');
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(skillMeshes);
    if (intersects.length > 0) {
      label.textContent = intersects[0].object.userData.label;
      canvas.style.cursor = 'none';
    } else {
      label.textContent = '↓ Interactive Skills Globe ↓';
    }
  });

  let autoRotate = true;
  canvas.addEventListener('mouseenter', () => autoRotate = false);
  canvas.addEventListener('mouseleave', () => autoRotate = true);

  let t = 0;
  function animateSkills() {
    requestAnimationFrame(animateSkills);
    t += 0.008;

    if (autoRotate) {
      skillMeshes.forEach(mesh => {
        mesh.userData.angle += mesh.userData.speed;
        mesh.position.x = Math.cos(mesh.userData.angle) * mesh.userData.r;
        mesh.position.z = Math.sin(mesh.userData.angle) * mesh.userData.r * 0.5;
        mesh.rotation.x += 0.01;
        mesh.rotation.y += 0.008;
      });
    }

    centerRing.rotation.z += 0.005;
    pl1.position.x = Math.sin(t * 0.5) * 5;
    pl2.position.y = Math.cos(t * 0.4) * -4;
    renderer.render(scene, camera);
  }
  label.textContent = '↓ Interactive Skills Globe ↓';
  animateSkills();

  window.addEventListener('resize', () => {
    const nw = canvas.parentElement.clientWidth || canvas.parentElement.offsetWidth || 700;
    const nh = canvas.parentElement.clientHeight || canvas.parentElement.offsetHeight || 350;
    renderer.setSize(nw, nh);
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
  });
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  const animEls = document.querySelectorAll(
    '.skill-category, .project-card, .contact-item, .about-highlights .highlight-item, .section-header'
  );
  animEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
    observer.observe(el);
  });

  // 3D tilt on project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotX = ((y - centerY) / centerY) * -6;
      const rotY = ((x - centerX) / centerX) * 6;
      card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ========== CONTACT FORM ==========
function saveMessageToAdmin(msg) {
  try {
    const msgs = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    msgs.push(msg);
    localStorage.setItem('portfolio_messages', JSON.stringify(msgs));
  } catch (e) { /* silent */ }
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSending = submitBtn.querySelector('.btn-sending');
    btnText.style.display = 'none';
    btnSending.style.display = 'inline';
    submitBtn.disabled = true;

    // Capture form data
    const formData = new FormData(form);
    const message = {
      id: 'msg-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      subject: formData.get('subject') || '',
      message: formData.get('message') || '',
      time: new Date().toISOString(),
      read: false
    };

    setTimeout(() => {
      saveMessageToAdmin(message);  // Save to Admin Core inbox
      form.reset();
      btnText.style.display = 'inline';
      btnSending.style.display = 'none';
      submitBtn.disabled = false;
      showToast("Message sent! I'll get back to you soon.", 'success', 5000);
    }, 1800);
  });

  // Hire Me button scroll
  document.getElementById('hire-btn')?.addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });

  // Resume download toast
  document.querySelectorAll('[href="resume.pdf"]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Resume download started!', 'info', 3000);
    });
  });
}
