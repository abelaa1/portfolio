'use strict';

document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- nav: highlight the section in view ---------- */
const navLinks = document.querySelectorAll('[data-nav-link]');
const setActive = id => navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
const sectionIds = ['experience', 'projects', 'contact'];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
}, { rootMargin: '-45% 0px -50% 0px' });
sectionIds.forEach(id => { const el = document.getElementById(id); if (el) sectionObserver.observe(el); });
if (document.body.dataset.page !== 'resume') {
  window.addEventListener('scroll', () => { if (window.scrollY < 120) setActive('top'); }, { passive: true });
}

/* ---------- typing effect ---------- */
const typed = document.querySelector('[data-typed]');
if (typed && !reduceMotion) {
  const words = JSON.parse(typed.dataset.words);
  let w = 0, i = 0, deleting = false;
  const tick = () => {
    const word = words[w];
    typed.textContent = word.slice(0, i);
    if (!deleting && i === word.length) { deleting = true; return setTimeout(tick, 1800); }
    if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; }
    i += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 35 : 70);
  };
  setTimeout(tick, 600);
}

/* ---------- counter ---------- */
const animateCount = el => {
  const target = Number(el.dataset.count);
  if (reduceMotion) { el.textContent = target; return; }
  const start = performance.now(), duration = 1400;
  const step = now => {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  el.textContent = 0;
  requestAnimationFrame(step);
};

/* ---------- reveal on scroll ---------- */
const tiles = [...document.querySelectorAll('.reveal')];
const revealObserver = new IntersectionObserver(entries => {
  let batch = 0;
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const delay = reduceMotion ? 0 : batch++ * 0.07;
    el.style.setProperty('--delay', `${delay}s`);
    el.classList.add('visible');
    el.querySelectorAll('[data-count]').forEach(animateCount);
    revealObserver.unobserve(el);
    // hand the tile back to its normal hover transitions once it has settled
    setTimeout(() => {
      el.classList.remove('reveal', 'visible');
      el.style.removeProperty('--delay');
    }, reduceMotion ? 0 : (delay + 0.9) * 1000);
  });
}, { threshold: 0.12 });
tiles.forEach(el => revealObserver.observe(el));

/* ---------- project tiles: spotlight + tilt ---------- */
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    if (reduceMotion || card.classList.contains('reveal')) return;
    const rx = ((y / r.height) - 0.5) * -6;
    const ry = ((x / r.width) - 0.5) * 6;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
    card.style.removeProperty('--mx');
    card.style.removeProperty('--my');
  });
});

/* ---------- crimson network background ---------- */
(() => {
  const canvas = document.getElementById('network-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const mouse = { x: -9999, y: -9999 };
  let nodes = [], w = 0, h = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.floor((w * h) / 16000), 110);
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  };

  const LINK = 140;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0) { n.x += dx / d * 0.8; n.y += dy / d * 0.8; }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          const alpha = (1 - d / LINK) * 0.45;
          const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          g.addColorStop(0, `rgba(204,0,0,${alpha})`);
          g.addColorStop(1, `rgba(153,0,0,${alpha})`);
          ctx.strokeStyle = g; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = 'rgba(214,214,214,0.6)';
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  };

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  resize();
  draw();
})();

/* ---------- footer year ---------- */
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
