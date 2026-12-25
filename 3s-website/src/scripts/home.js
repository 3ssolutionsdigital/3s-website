/* Homepage motion: opening deck, carousels, parallax and scroll-driven details.
   Everything is readable without it, and it stays still for people who ask for reduced motion. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = (q, r = document) => [...r.querySelectorAll(q)];

/* sideways swipe helper */
const swipe = (el, go) => {
  let x = null, y = 0;
  el.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    x = null;
  }, { passive: true });
};

/* 1. opening deck: the front card is dealt away and goes to the back */
{
  const d = document.getElementById('deck'), w = d.parentElement, it = [...d.children], pause = w.querySelector('.pause');
  let i = 0, t, held = calm, busy = false;
  const place = () => it.forEach((x, k) => {
    const p = (k - i + it.length) % it.length;
    x.dataset.p = p;
    x.tabIndex = p ? -1 : 0;
    p ? x.setAttribute('aria-hidden', 'true') : x.removeAttribute('aria-hidden');
  });
  const wait = () => { clearTimeout(t); if (!held) t = setTimeout(() => go(1), 5200) };
  const go = (dir) => {
    if (busy) return;
    const n = (i + dir + it.length) % it.length;
    if (calm) { i = n; place(); return }
    busy = true;
    if (dir > 0) {
      const x = it[i];
      x.classList.add('out');
      setTimeout(() => { x.classList.remove('out'); i = n; place(); busy = false; wait() }, 420);
    } else {
      const x = it[n];
      x.classList.add('in');
      x.getBoundingClientRect();
      i = n;
      requestAnimationFrame(() => { x.classList.remove('in'); place(); busy = false; wait() });
    }
  };
  const hold = (v) => {
    held = v;
    w.classList.toggle('held', v);
    pause.setAttribute('aria-pressed', v);
    pause.setAttribute('aria-label', v ? 'Play cards' : 'Pause cards');
    wait();
  };
  it.forEach((x, k) => x.addEventListener('click', (e) => { if (k !== i) { e.preventDefault(); go(1) } }));
  $$('.ar', w).forEach((b) => (b.onclick = () => go(+b.dataset.d)));
  pause.onclick = () => hold(!held);
  d.addEventListener('mouseenter', () => clearTimeout(t));
  d.addEventListener('mouseleave', wait);
  d.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && !held) hold(true) });
  document.addEventListener('visibilitychange', () => (document.hidden ? clearTimeout(t) : wait()));
  swipe(d, go);
  place();
  hold(held);
}

/* 2. solutions: three cards turning around the middle one */
{
  const c = document.getElementById('cf'), it = [...c.children];
  let i = 0;
  const show = (n) => {
    i = (n + it.length) % it.length;
    it.forEach((x, k) => {
      const p = (k - i + it.length) % it.length;
      x.dataset.p = p;
      x.tabIndex = p ? -1 : 0;
    });
  };
  it.forEach((x, k) => x.addEventListener('click', (e) => { if (k !== i) { e.preventDefault(); show(k) } }));
  $$('.cf-ctl .ar').forEach((b) => (b.onclick = () => show(i + +b.dataset.d)));
  swipe(c, (d) => show(i + d));
  c.classList.add('live');
  show(0);
}

/* 3. sliding rows: products, projects, reviews */
$$('[data-car]').forEach((c) => {
  const t = c.querySelector('.car-t'), [a, b] = $$('.ar', c);
  const step = () => t.children[1].offsetLeft - t.children[0].offsetLeft;
  const mark = () => {
    a.disabled = t.scrollLeft < 8;
    b.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8;
    c.classList.toggle('fits', t.scrollWidth <= t.clientWidth + 4);
  };
  const go = (d) => t.scrollBy({ left: d * step(), behavior: calm ? 'auto' : 'smooth' });
  a.onclick = () => go(-1);
  b.onclick = () => go(1);
  t.addEventListener('keydown', (e) => {
    if (e.target !== t || !/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault();
    go(e.key === 'ArrowLeft' ? -1 : 1);
  });
  t.addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
});

/* 4. parallax and the drawn line through the steps */
if (!calm) {
  const hero = document.getElementById('hero'), steps = document.querySelector('.hm-steps ol');
  const par = $$('[data-par]').map((el) => ({ el, box: el.parentElement, bg: el.dataset.par === 'bg', k: +el.dataset.par }));
  let due = false;
  const draw = () => {
    due = false;
    const vh = innerHeight, y = scrollY;
    if (y < hero.offsetHeight) {
      hero.style.setProperty('--ty', `${y * 0.3}px`);
      hero.style.setProperty('--dy', `${y * (innerWidth > 900 ? 0.12 : 0)}px`);
    }
    for (const p of par) {
      const r = p.box.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const d = r.top + r.height / 2 - vh / 2;
      /* backgrounds are 36% taller than their frame, so they can travel 18% each way */
      const v = p.bg ? Math.max(-1, Math.min(1, d / ((vh + r.height) / 2))) * -0.17 * r.height : d * p.k;
      p.el.style.transform = `translate3d(0,${v.toFixed(1)}px,0)`;
    }
    const s = steps.getBoundingClientRect(), n = Math.max(0, Math.min(1, (vh * 0.86 - s.top) / (vh * 0.5)));
    steps.style.setProperty('--p', n);
    [...steps.children].forEach((x, k) => x.classList.toggle('lit', n >= k / 5.2));
  };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(draw) } };
  document.documentElement.classList.add('moves');
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  addEventListener('load', ask);
  draw();

  /* 5. cards and headings rise in as they arrive */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.paper>h2,.hm-facts>div,.hm-sys .cols>div,.hm-brands>div,.cards6>div,.why>div,.hm-duo h2,main>section:not(.hm-hero) .w>h2,.hm-contact form').forEach((x) => {
    x.classList.add('up');
    x.style.setProperty('--i', [...x.parentElement.children].indexOf(x) % 4);
    io.observe(x);
  });
}
