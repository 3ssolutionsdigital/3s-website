/* Blog presentation: topics, cover pictures and the layout of article text.
   The articles themselves live in posts.json and are not changed here.
   A new article needs an entry in `extra`; without one it still shows, with a drawing as its cover. */
import posts from './posts.json';

export const topics = [
  { id: 'systems', name: 'Solar systems' },
  { id: 'equipment', name: 'Equipment and care' },
  { id: 'money', name: 'Money and value' },
  { id: 'energy', name: 'Clean energy' },
];

/* `band` is the wide moving picture inside the article. `pull` is a sentence copied word for word from the article, repeated on that picture. */
const extra = {
  'best-off-grid-solar-systems-suppliers-and-installers-in-india': { topic: 'systems', image: 'product-kits', band: 'array-wide' },
  'best-on-grid-solar-system-suppliers-installers-in-hyderabad': { topic: 'systems', image: 'hero-industrial', band: 'solution-commercial' },
  'best-growatt-inverters-supplier-in-india': { topic: 'equipment', image: 'product-inverters', band: 'hero-industrial' },
  'best-hybrid-solar-systems-suppliers-and-installers-in-hyderabad': { topic: 'systems', image: 'product-panels', band: 'solution-residential' },
  'rooftop-solar-as-a-hedge-against-energy-inflation-and-power-uncertainty': { topic: 'money', image: 'solution-commercial', band: 'hero-industrial', pull: 'Once installed, electricity generation costs remain largely fixed, insulating users from inflationary pressures.' },
  'rooftop-solar-and-indias-net-zero-vision-role-of-decentralized-energy': { topic: 'energy', image: 'array-wide', band: 'solution-residential', pull: 'Rooftop solar systems generate electricity exactly where it is consumed, improving overall energy efficiency.' },
  'rooftop-solar-maintenance-and-performance-optimization-maximizing-long-term-returns': { topic: 'equipment', image: 'product-accessories', band: 'array-wide', pull: 'Dust, dirt, bird droppings, and pollution can accumulate on solar panels over time, reducing sunlight absorption and lowering energy output.' },
  'how-rooftop-solar-increases-property-value-and-long-term-asset-worth': { topic: 'money', image: 'solution-residential', band: 'hero-home', pull: 'A solar-powered home offers financial security against future electricity tariff hikes.' },
  'gst-and-tax-benefits-for-rooftop-solar-in-india-what-consumers-and-businesses-should-know': { topic: 'money', image: 'solution-industrial', band: 'solution-commercial', pull: 'Proper documentation, invoicing, and compliance are essential to fully realize these benefits.' },
  'rooftop-solar-with-battery-storage-ensuring-energy-independence-and-power-reliability': { topic: 'systems', image: 'hero-home', band: 'array-wide', pull: 'Oversized batteries increase costs unnecessarily, while undersized systems may not deliver desired performance.' },
};

export const articles = posts.map((p) => {
  const e = extra[p.slug] ?? {};
  return { ...p, ...e, topicName: topics.find((t) => t.id === e.topic)?.name ?? 'Solar insights', image: e.image && `/images/${e.image}.jpg` };
});

const plain = (s) => s.replace(/<[^>]+>/g, '').trim();
const bullet = /^\s*•\s*/;
const mark = /^\s*🔹\s*/;
const id = (s) => plain(s).toLowerCase().replace(/&amp;/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const band = (post, text = '') => `<div class="band" aria-hidden="true">${post.band ? `<img data-in src="/images/${post.band}.jpg" alt="" loading="lazy" width="1600" height="900">` : ''}${text ? `<p>${text}</p>` : ''}</div>`;

/* Turns the flat paragraphs of an article into headings, lists and cards. Wording stays the same. */
export function layoutArticle(post) {
  let t = [...post.body.matchAll(/<(p|h3)>([\s\S]*?)<\/\1>/g)].map(([, tag, html]) => ({ tag, html: html.trim() })).filter((x) => plain(x.html));

  if (t[0]?.tag === 'h3' && plain(t[0].html) === post.title) t.shift();

  /* search phrases at the end of some articles become small tags */
  let tags = [];
  const k = t.findIndex((x) => /^keywor(d?s)\b/i.test(plain(x.html)));
  if (k > 0) {
    tags = t.slice(k).flatMap((x) => plain(x.html).replace(/^keywor(d?s)\s*:?/i, '').replace(bullet, '').split(',')).map((s) => s.trim()).filter(Boolean);
    t = t.slice(0, k);
  }

  /* short lines without a full stop were meant as headings */
  for (const x of t) {
    const s = plain(x.html);
    if (x.tag === 'p' && s.length < 80 && !bullet.test(s) && !mark.test(s) && !/[.:!,]$/.test(s)) x.tag = 'h3';
  }

  /* several headings in a row with no text between them were meant as a list */
  for (let i = 0; i < t.length; i++) {
    if (t[i].tag !== 'h3') continue;
    let j = i;
    while (t[j]?.tag === 'h3') j++;
    const from = i > 0 && /:$/.test(plain(t[i - 1].html)) ? i : i + 1;
    if (j - i > 2) for (let n = from; n < j - 1; n++) t[n].tag = 'li';
    i = j;
  }
  for (const x of t) if (bullet.test(x.html)) { x.tag = 'li'; x.html = x.html.replace(bullet, '') }

  const out = [], toc = [];
  let parts = false, first = true, pulled = !post.pull, i = 0;
  const isSub = (x) => x && ((x.tag === 'h3' && (/^\d+\.\s/.test(plain(x.html)) || (parts && plain(x.html).split(/\s+/).length < 3 && !/^conclusion$/i.test(plain(x.html))))) || (x.tag === 'p' && mark.test(x.html)));
  while (i < t.length) {
    const x = t[i];
    if (isSub(x)) {
      let cards = '';
      while (isSub(t[i])) {
        const h = t[i++].html.replace(mark, ''), num = h.match(/^(\d+)\.\s*/);
        let body = '';
        while (t[i]?.tag === 'p' && !isSub(t[i])) body += `<p>${t[i++].html}</p>`;
        cards += `<div>${num ? `<span class="n">${num[1]}</span>` : ''}<h3>${h.replace(/^\d+\.\s*/, '')}</h3>${body}</div>`;
      }
      out.push(`<div class="pcards">${cards}</div>`);
    } else if (x.tag === 'li') {
      let li = '';
      while (t[i]?.tag === 'li') li += `<li>${t[i++].html.replace(/^([^–]{3,45}) – /, '<strong>$1</strong> – ')}</li>`;
      out.push(`<ul>${li}</ul>`);
    } else if (x.tag === 'h3') {
      const s = plain(x.html), end = /^conclusion$/i.test(s);
      parts = /^components\b/i.test(s);
      toc.push({ id: id(s), text: s });
      i++;
      if (end) {
        let body = '';
        while (t[i]?.tag === 'p') body += `<p>${t[i++].html}</p>`;
        out.push(`<div class="pend"><h2 id="${id(s)}">${x.html}</h2>${body}</div>`);
      } else out.push(`<h2 id="${id(s)}">${x.html}</h2>`);
    } else {
      i++;
      const s = plain(x.html);
      if (/^in conclusion\b/i.test(s)) out.push(`<div class="pend"><p>${x.html}</p></div>`);
      else out.push(`<p${first ? ' class="lead"' : /:$/.test(s) && s.length < 24 ? ' class="lbl"' : ''}>${x.html}</p>`);
      if (!pulled && s.includes(post.pull)) { out.push(band(post, post.pull)); pulled = true }
    }
    first = false;
  }
  /* articles with sections get the picture before their middle section */
  if (!post.pull && post.band) {
    const at = out.map((h, n) => (h.startsWith('<h2') ? n : -1)).filter((n) => n > 0);
    if (at.length > 2) out.splice(at[Math.ceil(at.length / 2)], 0, band(post));
  }
  return { html: out.join('\n'), toc: toc.length > 2 ? toc : [], tags };
}
