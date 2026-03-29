/* ─── LUCY DESIGNS — main.js ─── */

// ─── NAV SCROLL
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ─── MOBILE MENU
const burger = document.querySelector('.nav-burger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── REVEAL ON SCROLL
const revealEls = document.querySelectorAll('.section > *, .work-card, .testi-card, .pricing-card, .service-item, .stat-item');
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── ANIMATE STAT NUMBERS
const statNums = document.querySelectorAll('.stat-num[data-target]');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const start = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(animate);
      else el.textContent = target;
    };
    requestAnimationFrame(animate);
    statsObserver.unobserve(el);
  });
}, { threshold: 0.5 });
statNums.forEach(el => statsObserver.observe(el));

// ─── ANIMATE STEP BARS
const stepFills = document.querySelectorAll('.step-fill');
const stepsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.width = entry.target.style.width; // trigger reflow
    const target = entry.target.getAttribute('style').match(/width:(\d+%)/)?.[1];
    if (target) {
      entry.target.style.width = '0';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          entry.target.style.width = target;
        });
      });
    }
    stepsObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });
stepFills.forEach(el => stepsObserver.observe(el));

// ─── PRICING TOGGLE
const toggleBtn = document.getElementById('toggle-btn');
const toggleMonthly = document.getElementById('toggle-monthly');
const toggleAnnual = document.getElementById('toggle-annual');
const monthlyPrices = document.querySelectorAll('.monthly-price');
const annualPrices = document.querySelectorAll('.annual-price');

let isAnnual = false;
toggleBtn.addEventListener('click', () => {
  isAnnual = !isAnnual;
  toggleBtn.classList.toggle('on', isAnnual);
  toggleMonthly.classList.toggle('active', !isAnnual);
  toggleAnnual.classList.toggle('active', isAnnual);
  monthlyPrices.forEach(el => el.style.display = isAnnual ? 'none' : 'inline');
  annualPrices.forEach(el => el.style.display = isAnnual ? 'inline' : 'none');
});

// ─── CONTACT FORM
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type=submit]');
  btn.textContent = 'Message Sent! ✓';
  btn.style.background = '#00ff88';
  btn.style.color = '#000';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
    btn.style.color = '';
    btn.disabled = false;
    form.reset();
  }, 4000);
});

// ─── CURSOR GLOW (desktop only)
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(200,255,0,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%); transition: opacity 0.3s;
    top: 0; left: 0;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}
