/* Shared page behaviour: navigation, scroll reveals, header state, the enquiry form and conversion events. */

/* Conversion events: sent to GA4 when PUBLIC_GA_ID is set, and to Plausible if it is loaded. */
const track = (e, d = {}) => {
  if (typeof window.gtag == 'function') window.gtag('event', e, d);
  else (window.dataLayer = window.dataLayer || []).push({ event: e, ...d });
  if (typeof window.plausible == 'function') window.plausible(e, { props: d });
};
const page = location.pathname.replace(/\/$/, '') || '/';
document.querySelectorAll('a[href^="tel:"]').forEach(a => a.addEventListener('click', () => track('call_click', { number: a.getAttribute('href').slice(4), page })));
document.querySelectorAll('a[href*="wa.me"]').forEach(a => a.addEventListener('click', () => track('whatsapp_click', { page })));

/* Anything marked data-track fires one named conversion event, with optional JSON detail. */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-track]');
  if (!el) return;
  let extra = {};
  if (el.dataset.trackData) { try { extra = JSON.parse(el.dataset.trackData) } catch {} }
  track(el.dataset.track, { page, ...extra });
});

addEventListener('load', () => setTimeout(() => document.body.classList.add('ok'), 500));

const m = document.getElementById('mn');
const b = document.getElementById('mb');
b.onclick = () => { const o = m.classList.toggle('o'); b.setAttribute('aria-expanded', o) };
m.onclick = e => { if (e.target.tagName == 'A') { m.classList.remove('o'); b.setAttribute('aria-expanded', false) } };

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
}), { threshold: .12 });
document.querySelectorAll('.rv').forEach(x => io.observe(x));

const hd = document.querySelector('header');
const home = document.getElementById('hero');
addEventListener('scroll', () => {
  const y = scrollY;
  hd.classList.toggle('sc', y > 40);
  if (y < 200 && home) document.querySelectorAll('nav ul a').forEach(a => a.classList.remove('on'));
}, { passive: true });

const so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    const h = e.target.id == 'panels' ? 'products' : e.target.id;
    document.querySelectorAll('nav ul a').forEach(a => a.classList.toggle('on', a.getAttribute('href').endsWith('#' + h)))
  }
}), { rootMargin: '-45% 0px -50% 0px' });
['products', 'panels', 'solar-systems', 'solar-installation', 'solutions', 'manufacturing', 'brands', 'about', 'contact'].forEach(id => {
  const x = document.getElementById(id);
  x && so.observe(x)
});

document.querySelectorAll('.prod,.pill,.sol,.brands,.ms,.fe,.call').forEach(g => {
  g.classList.add('st');
  [...g.children].forEach((x, i) => x.style.setProperty('--i', i));
  io.observe(g)
});

const fm = document.getElementById('f');
if (fm) fm.onsubmit = e => {
  e.preventDefault();
  const f = e.target, v = n => f[n].value.trim(), er = document.getElementById('e');
  if (!v('t') || !v('n') || !v('m') || !/^[0-9+ ]{10,15}$/.test(v('p'))) {
    er.textContent = 'Please complete every field with a valid phone number.';
    return
  }
  er.textContent = '';
  track('enquiry_submit', { type: v('t'), page });
  open('https://wa.me/919581177119?text=' + encodeURIComponent(`Enquiry (${v('t')})\nName: ${v('n')}\nPhone: ${v('p')}\n${v('m')}`), '_blank', 'noopener')
};

/* On phones and tablets, step the floating chat button aside while the calculator's own buttons are on screen. */
const act = document.getElementById('r-act');
if (act) new IntersectionObserver(([e]) => document.querySelectorAll('.wa').forEach(w => w.classList.toggle('off', e.isIntersecting && innerWidth < 900))).observe(act);
