// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// Reveal on scroll
const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

// Footer year
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

// Screenshot lightbox
const shots = [...document.querySelectorAll('.gallery button')];
const lb = document.querySelector('.lightbox');
if (lb && shots.length) {
  const img = lb.querySelector('img');
  let i = 0;
  const show = n => { i = (n + shots.length) % shots.length; const s = shots[i].querySelector('img'); img.src = s.src; img.alt = s.alt; };
  const close = () => lb.classList.remove('open');
  shots.forEach((b, n) => b.addEventListener('click', () => { show(n); lb.classList.add('open'); }));
  lb.querySelector('.prev').addEventListener('click', e => { e.stopPropagation(); show(i - 1); });
  lb.querySelector('.next').addEventListener('click', e => { e.stopPropagation(); show(i + 1); });
  lb.querySelector('.close').addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
}
