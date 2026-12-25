// Brands in the homepage's Distribution section, with what 3S supplies from each.
// Logo files are in public/brands. While `logo` is empty, the name is shown in plain text.
export const brands = [
  { name: 'Growatt', logo: '/brands/growatt.png', role: 'Inverters', area: 'PAN India distributor' },
  { name: 'Vikram Solar', logo: '/brands/vikram-solar.png', role: 'Modules', area: 'Andhra Pradesh & Telangana' },
  { name: 'Polycab', logo: '/brands/polycab.png', role: 'Supply and materials' },
  { name: 'Tata Power Solar', logo: '/brands/tata-power-solar.png' },
  { name: 'Havells', logo: '/brands/havells.png', role: 'Solar cables', area: 'Andhra Pradesh & Telangana' },
  { name: 'Adani Solar', logo: '/brands/adani-solar.png' },
  { name: 'ReNew', logo: '/brands/renew.svg', role: 'Supply and materials' },
  { name: 'JSW', logo: '/brands/jsw.png', role: 'Supply and materials' },
];

// 'scroll' shows one endless scrolling row. 'boxes' shows still boxes instead, for the brands with a description.
export const brandLayout = 'scroll';
