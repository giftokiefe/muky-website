/* ── Helpers ── */
const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const toast = msg => {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4000);
};

/* ── Progress bar + nav solid + back-to-top ── */
const prog = $('#prog');
const nav  = $('#nav');
const btt  = $('#btt');

window.addEventListener('scroll', () => {
  const y   = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (y / max * 100) + '%';
  nav.classList.toggle('solid', y > 70);
  btt.classList.toggle('show',  y > 400);
});

/* ── Hamburger / mobile menu ── */
const ham = $('#ham');
const mob = $('#mobMenu');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mob.classList.toggle('open');
  document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
});

$$('.ml').forEach(a => a.addEventListener('click', () => {
  ham.classList.remove('open');
  mob.classList.remove('open');
  document.body.style.overflow = '';
}));

/* ── Counter animation ── */
function runCounter(el, target, dur = 1400) {
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const p      = Math.min((ts - start) / dur, 1);
    const eased  = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(eased * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target + '+';
  };
  requestAnimationFrame(step);
}

let counted = false;
const statsBar = $('.hero-stats');
if (statsBar) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !counted) {
      counted = true;
      $$('[data-count]').forEach(el => runCounter(el, +el.dataset.count));
    }
  }, { threshold: 0.6 }).observe(statsBar);
}

/* ── Scroll reveal ── */
const revealDelays = [0, 80, 160, 240, 320, 400, 480, 560, 640];
$$('.svc-card').forEach((c, i) => c.style.transitionDelay = (revealDelays[i] || 0) + 'ms');
$$('.co-card').forEach((c, i)  => c.style.transitionDelay = (i % 3) * 100 + 'ms');

const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

$$('.rv, .rv-l, .rv-r').forEach(el => revObs.observe(el));

/* ── Expertise tabs ── */
$$('.tb').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.tb').forEach(b => b.classList.remove('on'));
    $$('.tab-pane').forEach(p => p.classList.remove('on'));
    btn.classList.add('on');
    $('#tp-' + btn.dataset.tab).classList.add('on');
  });
});

/* ── Active nav link highlight ── */
const navLinks = $$('.nav-links a:not(.btn-gold)');

$$('section[id]').forEach(sec => {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + sec.id));
    }
  }, { threshold: 0.45 }).observe(sec);
});

/* ── Contact form ── */
$('#ctForm').addEventListener('submit', e => {
  e.preventDefault();
  toast("Message sent! We'll get back to you shortly.");
  e.target.reset();
});
