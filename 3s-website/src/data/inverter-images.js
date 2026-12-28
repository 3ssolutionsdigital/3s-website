/* Pictures of the Growatt inverters on the homepage, from the product pages on en.growatt.com (28 December 2026).
   Growatt shows one picture for each series, so models of one series share a picture. Files go in public/products/inverters.
   `models` is for one exact model, `series` covers every model that shares the same casing.
   A model with no picture shows a plain drawing.
   Still missing: MAC TL3-X LV (50, 60, 70 kW) and MAX TL3-X HV (185, 216, 250, 253 kW). Growatt no longer has pages for them. */
export const series = {
  'MIC TL-X2 (Pro)': 'mic-tl-x2.webp',
  'MIN TL-X2 (Pro)': 'min-tl-x2.webp',
  'MIN TL-X': 'min-7-10k.webp',
  'MIN TL-X2': 'min-7-10k.webp',
  'MIN TL-XH2': 'min-tl-xh2.webp',
  'SPF ES': 'spf-es.webp',
  'MOD TL3-X2 (Pro)': 'mod-tl3-x2.webp',
  'MOD TL3-X3': 'mod-tl3-x3.webp',
  'MID TL3-X2': 'mid-30-50k.webp',
  'MID TL3-XH': 'mid-tl3-xh.webp',
  'MAX TL3-X LV': 'max-lv.webp',
  'MAX K X': 'max-k-x.webp',
};
export const models = {
  'MID 20000TL3-X2': 'mid-15-30k.webp',
  'MID 25000TL3-X2': 'mid-15-30k.webp',
};
export const inverterImage = (model, line) => { const f = models[model] ?? series[line]; return f ? `/products/inverters/${f}` : '' };
