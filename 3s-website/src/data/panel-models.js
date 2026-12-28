/* Solar panel models on the homepage, listed beside the panel picture. Newest cell type first.
   Names, sizes, power, efficiency and pictures come from the makers' own websites and datasheets, read on 28 December 2026.
   Add only models confirmed by the manufacturer or by 3S. Leave a detail out if it is not confirmed.
   name: model or series · type: cell technology · size: module size · power: rated power · eff: highest module efficiency
   image: picture in public/products/panels */
export const panelBrands = [
  /* vikramsolar.com/downloads, datasheets of October 2026. Enersurge is left out: its datasheet says "upcoming". */
  { name: 'Vikram Solar', short: 'Vikram', models: [
    { name: 'Hypersol G12R', type: 'N-type, bifacial, 132 half-cut cells', size: '2382 × 1134 × 30 mm', power: '620–650 Wp', eff: '24.06%', image: 'vikram-hypersol-g12r.webp' },
    { name: 'Hypersol G12R Anti-Dust', type: 'N-type, bifacial, 132 half-cut cells', size: '2382 × 1134 × 30 mm', power: '620–650 Wp', eff: '24.06%', image: 'vikram-hypersol-anti-dust.webp' },
    { name: 'Hypersol G12', type: 'N-type, bifacial, 132 half-cut cells', size: '2384 × 1303 × 33 mm', power: '705–730 Wp', eff: '23.5%', image: 'vikram-hypersol-g12.webp' },
    { name: 'Hypersol M10R', type: 'N-type, bifacial, 144 half-cut cells', size: '2278 × 1134 × 30 mm', power: '580–605 Wp', eff: '23.42%', image: 'vikram-hypersol-m10r.webp' },
    { name: 'Paradea M10R 156 DCR', type: 'Mono PERC, bifacial, 156 half-cut cells', size: '2465 × 1134 × 30 mm', power: '580–605 Wp', eff: '21.64%', image: 'vikram-paradea-156.webp' },
    { name: 'Paradea M10R 144 DCR', type: 'Mono PERC, bifacial, 144 half-cut cells', size: '2278 × 1134 × 30 mm', power: '540–565 Wp', eff: '21.87%', image: 'vikram-paradea-144.webp' },
  ] },
  /* solarpv.renew.com, datasheets of July 2026 */
  { name: 'ReNew', short: 'ReNew', models: [
    { name: 'G12R TOPCon 132', type: 'N-type TOPCon, bifacial, 132 half-cut cells', size: '2382 × 1134 × 30 mm', power: '605–640 Wp', eff: '23.69%', image: 'renew-g12r-topcon.webp' },
    { name: 'M10R TOPCon 144', type: 'N-type TOPCon, bifacial, 144 half-cut cells', size: '2278 × 1134 × 30 mm', power: '580–610 Wp', eff: '23.61%', image: 'renew-m10r-topcon.webp' },
    { name: 'M10R Mono PERC 144', type: 'Mono PERC, bifacial, 144 half-cut cells', size: '2278 × 1134 × 30 mm', power: '530–560 Wp', eff: '21.68%', image: 'renew-m10r-perc.webp' },
  ] },
  /* adanisolar.com product pages. Rated power is left out because the site gives different figures on different pages. */
  { name: 'Adani Solar', short: 'Adani', models: [
    { name: 'TOPCon Shine', type: 'N-type TOPCon, M10, 144 half-cut cells', eff: '22.3%', image: 'adani-topcon-shine.webp' },
    { name: 'MonoPERC Shine', type: 'Mono PERC, M10, 144 half-cut cells', eff: '21.22%', image: 'adani-monoperc-shine.webp' },
    { name: 'MonoPERC Pride', type: 'Mono PERC, G12, 132 half-cut cells', eff: '20.87%', image: 'adani-monoperc-pride.webp' },
  ] },
  /* tatapowersolar.com, module datasheets. Tata uses the same picture for the B and TB versions. */
  { name: 'Tata Power Solar', short: 'Tata', models: [
    { name: 'TP600LG10B', type: 'Mono PERC, bifacial, glass to glass, 156 half-cut cells', size: '2456 × 1134 × 35 mm', power: '570–600 Wp', image: 'tata-tp600.webp' },
    { name: 'TP600LG10TB', type: 'Mono PERC, bifacial, transparent backsheet, 156 half-cut cells', size: '2456 × 1134 × 35 mm', power: '570–600 Wp', image: 'tata-tp600.webp' },
    { name: 'TP540HG10B', type: 'Mono PERC, bifacial, glass to glass, 144 half-cut cells', size: '2278 × 1134 × 35 mm', power: '530–550 Wp', image: 'tata-tp540.webp' },
    { name: 'TP540HG10TB', type: 'Mono PERC, bifacial, transparent backsheet, 144 half-cut cells', size: '2278 × 1134 × 35 mm', power: '530–550 Wp', image: 'tata-tp540.webp' },
  ] },
  { name: 'Other manufacturers', short: 'Other', models: [] },
];
