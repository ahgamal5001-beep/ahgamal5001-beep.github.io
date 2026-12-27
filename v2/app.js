const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
const saveData = !!(conn && (conn.saveData || /^(slow-)?2g$/.test(conn.effectiveType || '')));
const webgl = hasWebGL();

/* ---- hero word fit: keeps the giant type inside the viewport at any width ---- */
const word = document.querySelector('.word');
function fitWord() {
  if (!word) return;
  const box = word.parentElement.clientWidth;
  if (!box) return;
  const cs = getComputedStyle(word);
  const ctx = fitWord._c || (fitWord._c = document.createElement('canvas').getContext('2d'));
  const probe = 100;
  ctx.font = cs.fontWeight + ' ' + probe + 'px ' + cs.fontFamily;
  const cols = word.querySelectorAll('.col');
  let t0 = 0, t1 = 0;
  cols.forEach((col) => {
    const spans = col.querySelectorAll('.col__stack > span');
    const w0 = ctx.measureText(spans[0].textContent).width;
    const w1 = ctx.measureText(spans[1].textContent).width;
    col.style.setProperty('--w0', (w0 / probe).toFixed(4) + 'em');
    col.style.setProperty('--w1', (w1 / probe).toFixed(4) + 'em');
    t0 += w0; t1 += w1;
  });
  const widest = Math.max(t0, t1) / probe;
  const cap = window.innerWidth < 560 ? 96 : 190;
  const size = Math.min((box * 0.99) / widest, cap);
  word.style.fontSize = size.toFixed(2) + 'px';
}
fitWord();
let fitTimer = 0;
window.addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitWord, 120); }, { passive: true });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWord);

/* ---- letter-by-letter roll between DEVELOPER and PORTFOLIO ---- */
const rollWord = document.querySelector('.word');
if (rollWord) {
  let alt = false;
  let timer = 0;
  const flip = () => {
    alt = !alt;
    rollWord.classList.toggle('is-alt', alt);
  };
  if (!reduceMotion) {
    const kick = () => {
      clearInterval(timer);
      timer = setInterval(() => {
        if (document.hidden) return;
        if (!rollWord.dataset.visible) return;
        flip();
      }, 4200);
    };
    setTimeout(flip, 1400);
    kick();
    const io = new IntersectionObserver((es) => {
      for (const e of es) rollWord.dataset.visible = e.isIntersecting ? '1' : '';
    }, { threshold: 0.1 });
    io.observe(rollWord);
  }
}

/* ---- reveal on scroll ---- */
const revealables = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
}

/* ---- scroll progress + hero parallax ---- */
const bar = document.querySelector('.progress__fill');
const hero = document.querySelector('.hero');
let glHandle = null;
let ticking = false;
let docMax = 1;
function measure() { docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); }
measure();
window.addEventListener('load', measure);
let mTimer = 0;
window.addEventListener('resize', () => { clearTimeout(mTimer); mTimer = setTimeout(measure, 200); }, { passive: true });
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = docMax;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.transform = 'scaleX(' + p + ')';
    if (hero && glHandle) {
      const heroH = hero.offsetHeight || 1;
      const hp = Math.min(1, Math.max(0, window.scrollY / heroH));
      glHandle.setProgress(hp);
    }
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---- 3D hero ---- */
if (webgl && !saveData) {
  import('./gl.js').then((mod) => {
    const canvas = document.getElementById('gl');
    if (!canvas) return;
    glHandle = mod.initHeroScene(canvas, {
      reduceMotion,
      lowPower: window.innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4
    });
    if (glHandle) {
      root.classList.add('gl-on');
      onScroll();
    } else {
      root.classList.add('gl-off');
    }
  }).catch(() => { root.classList.add('gl-off'); });
} else {
  root.classList.add('gl-off');
}

/* ---- 3D tilt on work cards (pointer devices only) ---- */
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (fine && !reduceMotion) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    let raf = 0;
    let tx = 0, ty = 0;
    const apply = () => {
      raf = 0;
      card.style.setProperty('--rx', ty.toFixed(2) + 'deg');
      card.style.setProperty('--ry', tx.toFixed(2) + 'deg');
    };
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tx = px * 9;
      ty = -py * 9;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  });
}

/* ---- nav current section ---- */
const links = Array.from(document.querySelectorAll('.nav__links a'));
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window && sections.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));
}

/* ---- mobile section menu ---- */
const nav = document.querySelector('.nav');
const menuBtn = document.querySelector('[data-menu-btn]');
const navLinks = document.getElementById('nav-links');
if (nav && menuBtn && navLinks) {
  const isOpen = () => nav.classList.contains('is-open');
  const setOpen = (open, moveFocus) => {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close section menu' : 'Open section menu');
    if (!moveFocus) return;
    if (open) {
      const first = navLinks.querySelector('a');
      if (first) {
        void navLinks.offsetHeight;
        first.focus({ preventScroll: true });
        if (document.activeElement !== first) {
          setTimeout(() => first.focus({ preventScroll: true }), 60);
        }
      }
    } else {
      menuBtn.focus({ preventScroll: true });
    }
  };
  menuBtn.addEventListener('click', () => setOpen(!isOpen(), true));
  navLinks.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    setOpen(false, false);
    const href = a.getAttribute('href') || '';
    const target = href.charAt(0) === '#' ? document.querySelector(href) : null;
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) setOpen(false, true);
  });
  document.addEventListener('pointerdown', (e) => {
    if (isOpen() && !e.target.closest('.nav')) setOpen(false, false);
  }, true);
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (!isOpen()) { lastY = window.scrollY; return; }
    if (Math.abs(window.scrollY - lastY) > 24) setOpen(false, false);
  }, { passive: true });
  const wide = window.matchMedia('(min-width: 641px)');
  const onWide = (e) => { if (e.matches) setOpen(false, false); };
  if (wide.addEventListener) wide.addEventListener('change', onWide);
  else if (wide.addListener) wide.addListener(onWide);
}

/* ---- copy email ---- */
const copyBtn = document.querySelector('[data-copy-email]');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-copy-email');
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.dataset.copied = '1';
      setTimeout(() => { delete copyBtn.dataset.copied; }, 1600);
    } catch (e) {
      window.location.href = 'mailto:' + email;
    }
  });
}
