/* Blog: topic filter and search on the list, reading progress and contents on an article, drifting clouds. */
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

const tools = $('tools');
if (tools) {
  const cards = [...$('grid').children], top = document.querySelector('.bl-top'), twin = document.querySelector('.twin');
  const buttons = [...tools.querySelectorAll('button')], find = $('find');
  let topic = '';
  const show = () => {
    const words = find.value.toLowerCase().trim().split(/\s+/).filter(Boolean), all = !topic && !words.length;
    let n = 0;
    for (const c of cards) {
      const ok = all ? c !== twin : (!topic || c.dataset.topic === topic) && words.every((w) => c.dataset.find.includes(w));
      c.classList.toggle('no', !ok);
      n += ok;
    }
    top.hidden = !all;
    $('none').hidden = n > 0;
    $('count').textContent = all ? '' : `${n} ${n === 1 ? 'article' : 'articles'}`;
    $('grid').classList.toggle('mix', !all);
    buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === topic));
    dispatchEvent(new Event('scroll'));
  };
  const pick = (t) => { topic = buttons.some((b) => b.dataset.t === t) ? t : ''; show() };
  tools.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    pick(b.dataset.t);
    history.replaceState(null, '', topic ? `#${topic}` : location.pathname);
  });
  find.addEventListener('input', show);
  $('clear').addEventListener('click', () => { find.value = ''; pick(''); history.replaceState(null, '', location.pathname); find.focus() });
  addEventListener('hashchange', () => pick(location.hash.slice(1)));
  tools.hidden = false;
  pick(location.hash.slice(1));
}

const art = $('article'), bar = $('bar'), clouds = calm ? [] : [...document.querySelectorAll('.bl-clouds i')];
/* parallax: clouds and headline drift, pictures slide inside their frames, the middle column of cards floats */
const words = calm ? null : document.querySelector('.bl-sky > .w'), sky = document.querySelector('.bl-sky');
const pics = calm ? [] : [...document.querySelectorAll('[data-in]')].map((el) => ({ el, box: el.parentElement }));
const grids = calm ? [] : [...document.querySelectorAll('.bl-grid')];
if (!calm) document.documentElement.classList.add('bl-move');
const links = [...document.querySelectorAll('.bl-toc a')], heads = links.map((a) => $(a.hash.slice(1)));
let due = false;
const draw = () => {
  due = false;
  const vh = innerHeight, skyH = sky.offsetHeight;
  if (words && scrollY < skyH) {
    clouds.forEach((c) => { c.style.transform = `translateY(${scrollY * c.dataset.k}px)` });
    words.style.transform = `translateY(${scrollY * (tools ? 0.12 : 0.26)}px)`;
  }
  for (const p of pics) {
    const r = p.box.getBoundingClientRect();
    if (!r.height || r.bottom < -80 || r.top > vh + 80) continue;
    /* pictures are 30% taller than their frame, so they can travel 15% each way */
    const d = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2)));
    p.el.style.transform = `translateY(${(-d * 0.145 * r.height).toFixed(1)}px)`;
  }
  for (const g of grids) {
    const r = g.getBoundingClientRect();
    if (r.bottom < -80 || r.top > vh + 80) continue;
    const d = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
    g.style.setProperty('--mid', `${((0.5 - d) * 90).toFixed(1)}px`);
  }
  if (!art) return;
  const r = art.getBoundingClientRect();
  bar.style.transform = `scaleX(${Math.min(1, Math.max(0, (innerHeight * 0.4 - r.top) / r.height))})`;
  let now = 0;
  heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 170) now = i });
  links.forEach((a, i) => a.toggleAttribute('aria-current', i === now));
};
addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(draw) } }, { passive: true });
addEventListener('resize', draw);
draw();

const toc = document.querySelector('.bl-toc');
if (toc && innerWidth < 1000) toc.open = false;

const btn = $('copy-link');
if (btn) btn.addEventListener('click', async () => {
  const url = btn.dataset.url;
  try { await navigator.clipboard.writeText(url) } catch {
    const ta = document.createElement('textarea');
    ta.value = url;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  const label = btn.textContent;
  btn.textContent = 'Link copied';
  if (typeof window.gtag == 'function') window.gtag('event', 'share_copy_link', { page: location.pathname });
  setTimeout(() => { btn.textContent = label }, 1800);
});
