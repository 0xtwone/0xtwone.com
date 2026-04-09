// TWONE — main.js
// Typewriter, scroll reveal, nav

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Typewriter ---------- */
  const tw = document.getElementById('typewriter');
  if (tw) {
    const text = 'TWONE';
    let i = 0;
    function type() {
      if (i <= text.length) {
        tw.textContent = text.slice(0, i);
        i++;
        setTimeout(type, 160);
      }
    }
    setTimeout(type, 400);
  }

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.section-head, .about-bio, .panel, .exp-card, .research-quote, .research-card, .proj-card, .pub, .tl-row, .foot-panel, .sub-head'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach(el => io.observe(el));

  /* ---------- Nav toggle (mobile) ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => menu.classList.remove('open'));
    });
  }

  /* ---------- Active nav highlight ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navLinks.forEach(l => {
          l.style.color = l.getAttribute('href') === '#' + id
            ? 'var(--eva-green)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => navIO.observe(s));
});
