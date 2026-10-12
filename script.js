/* ===========================
   PORTFOLIO SCRIPT
   Sivasanthiya M
   =========================== */

// ── Loader ──────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1800);
});

// ── Profile image ────────────────────────────────
try {
  if (typeof profileImg !== 'undefined') {
    document.getElementById('heroImg').src = profileImg;
  }
} catch(e) {}

// ── Theme Toggle ─────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
let theme = localStorage.getItem('theme') || 'dark';
body.setAttribute('data-theme', theme);

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
});

// ── Hamburger Nav ─────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translateY(7px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ── Active nav on scroll ──────────────────────────
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 80;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) link.classList.add('active');
      else link.classList.remove('active');
    }
  });
}, { passive: true });

// ── Back to Top ───────────────────────────────────
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Typing Animation ──────────────────────────────
const typingEl = document.getElementById('typingText');
const roles = ['Full Stack Developer', 'Software Developer', 'Problem Solver', 'Tech Enthusiast'];
let ri = 0, ci = 0, deleting = false;

function type() {
  const word = roles[ri];
  if (!deleting) {
    typingEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
    setTimeout(type, 90);
  } else {
    typingEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(type, 400); return; }
    setTimeout(type, 50);
  }
}
setTimeout(type, 600);

// ── Scroll Reveal ─────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// ── Skill Bars ────────────────────────────────────
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      barObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skills-category').forEach(cat => barObs.observe(cat));

// ── Counters ──────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(update);
}
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.counter').forEach(animateCounter);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.about-stats, .coding-card').forEach(el => counterObs.observe(el));

// ── Certificate & Achievement Data ───────────
const certs = [
  { img: 'cert_geeksforgeeks', name: 'Java Programming', org: 'GeeksforGeeks', desc: 'FREE Java Course | Java Online Course [Updated 2025]' },
  { img: 'cert_genai', name: 'Generative AI Course', org: "Jenny's Lectures", desc: 'Generative AI for Beginners: Build AI Chatbot — June 2026' },
  { img: 'cert_azure', name: 'Azure Fundamentals', org: 'Simplilearn × Microsoft', desc: 'Declaration of Completion — Microsoft Azure Fundamentals' },
  { img: 'cert_cpp', name: 'Introduction to C++', org: 'Simplilearn', desc: 'Certificate of Completion — C++ Programming' },
  { img: 'cert_infosys_js', name: 'Programming with JavaScript', org: 'Infosys Springboard', desc: 'Course Completion Certificate — JavaScript, August 2025' },
  { img: 'cert_html_fund', name: 'HTML Fundamentals', org: 'Coddy (Jack Biofryd)', desc: 'Certificate of Completion — HTML Fundamentals, January 2025' },
  { img: 'cert_css_intro', name: 'Introduction to CSS', org: 'Coddy Team', desc: 'Certificate of Completion — Introduction to CSS, January 2025' },
];

const achievements = [
  { img: 'cert_aincat', name: 'AINCAT 2026', org: 'Naukri Campus', desc: "Participated in India's Biggest Career Aptitude Test — June 2026" },
  { img: 'cert_srec_utsava_web', name: 'Web Remastering Challenge — SREC UTSAVA\'26', org: 'Sri Ramakrishna Engineering College', desc: 'National Level Techno-Cultural Fest — January 2026' },
  { img: 'cert_srec_utsava_ipl', name: 'IPL Auction — SREC UTSAVA\'26', org: 'Sri Ramakrishna Engineering College', desc: 'National Level Techno-Cultural Fest — January 2026' },
  { img: 'cert_srec_utsava_code', name: 'Code Relay Race — SREC UTSAVA\'26', org: 'Sri Ramakrishna Engineering College', desc: 'National Level Techno-Cultural Fest — January 2026' },
  { img: 'cert_vishwanova', name: 'VishwaNova National Level Weboreel AI Hackathon', org: 'MIT World Peace University, Pune', desc: 'Certificate of Participation — Unstop × MIT-WPU' },
  { img: 'cert_graph_theory', name: 'Graph Theory Programming Camp', org: 'AlgoUniversity', desc: 'Conquered 13 advanced graph problems under Codeforces Master mentorship' },
  { img: 'cert_dp_camp', name: 'Dynamic Programming Camp', org: 'AlgoUniversity', desc: 'Conquered Matrix Exponentiation & SQRT Decomposition under Codeforces Master mentorship' },
];

// ── Render Cards ──────────────────────────────
function buildCards(data, containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  const allImgs = [];

  data.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'cert-card reveal';

    let thumbHtml = '';
    try {
      const imgSrc = window[item.img];
      if (imgSrc) {
        thumbHtml = `<img class="cert-thumb" src="${imgSrc}" alt="${item.name}" loading="lazy" />`;
        allImgs.push({ src: imgSrc, caption: `${item.name} — ${item.org}` });
      } else {
        thumbHtml = `<div class="cert-thumb-placeholder">📜</div>`;
        allImgs.push({ src: null, caption: `${item.name} — ${item.org}` });
      }
    } catch(e) {
      thumbHtml = `<div class="cert-thumb-placeholder">📜</div>`;
      allImgs.push({ src: null, caption: `${item.name} — ${item.org}` });
    }

    card.innerHTML = `
      ${thumbHtml}
      <div class="cert-body">
        <div class="cert-org">${item.org}</div>
        <div class="cert-name">${item.name}</div>
        <div class="cert-desc">${item.desc}</div>
        <button class="cert-view-btn" data-idx="${idx}" data-container="${containerId}">View Certificate ↗</button>
      </div>
    `;
    grid.appendChild(card);
  });

  // observe new reveal elements
  grid.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  // button or card click opens lightbox
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.cert-card');
    if (!card) return;
    const btn = card.querySelector('.cert-view-btn');
    if (!btn) return;
    const i = parseInt(btn.dataset.idx, 10);
    openLightbox(allImgs, i);
  });
}

buildCards(certs, 'certGrid');
buildCards(achievements, 'achieveGrid');

// ── Lightbox ──────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
let lbImages = [], lbIndex = 0;

function openLightbox(imgs, idx) {
  lbImages = imgs;
  lbIndex = idx;
  showLbImage();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showLbImage() {
  const item = lbImages[lbIndex];
  if (item && item.src) {
    lightboxImg.src = item.src;
    lightboxImg.style.display = 'block';
  } else {
    lightboxImg.src = '';
    lightboxImg.style.display = 'none';
  }
  lightboxCaption.textContent = item ? item.caption : '';
}

document.getElementById('lightboxClose').addEventListener('click', closeLb);
document.getElementById('lightboxPrev').addEventListener('click', (e) => {
  e.stopPropagation();
  lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length;
  showLbImage();
});
document.getElementById('lightboxNext').addEventListener('click', (e) => {
  e.stopPropagation();
  lbIndex = (lbIndex + 1) % lbImages.length;
  showLbImage();
});
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length; showLbImage(); }
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbImages.length; showLbImage(); }
});

function closeLb() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

// ── GitHub API ────────────────────────────────
async function loadGitHub() {
  try {
    const res = await fetch('https://api.github.com/users/Siva-Santhiya6');
    if (!res.ok) return;
    const data = await res.json();
    document.getElementById('ghRepos').textContent = data.public_repos || '—';
    document.getElementById('ghFollowers').textContent = data.followers || '—';
    document.getElementById('ghFollowing').textContent = data.following || '—';
  } catch(e) {
    // silently fail
  }
}
loadGitHub();

// ── Contact Form Validation ────────────────────
const form = document.getElementById('contactForm');
const fields = ['name', 'email', 'subject', 'message'];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  fields.forEach(id => {
    const input = document.getElementById(id);
    const error = document.getElementById(id + 'Error');
    input.classList.remove('error');
    error.textContent = '';

    const val = input.value.trim();
    if (!val) {
      error.textContent = `${id.charAt(0).toUpperCase() + id.slice(1)} is required.`;
      input.classList.add('error');
      valid = false;
    } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      error.textContent = 'Please enter a valid email address.';
      input.classList.add('error');
      valid = false;
    }
  });

  if (valid) {
    form.reset();
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 5000);
  }
});

// Remove error on input
fields.forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener('input', () => {
    input.classList.remove('error');
    document.getElementById(id + 'Error').textContent = '';
  });
});

// ── Smooth scroll for all anchor links ────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
