// Case studies for /projects/.
// IMPORTANT: entries below are sample records showing the shape of the content.
// Replace sizes, dates, figures and quotes with real project records before publishing,
// then set `placeholder: false` on each case study.

export const projects = [
  {
    slug: 'kukatpally-residential-5kw',
    placeholder: true,
    art: 'home',
    title: '5 kW on-grid rooftop, Kukatpally',
    city: 'Hyderabad',
    area: 'Kukatpally',
    state: 'Telangana',
    segment: 'Residential',
    type: 'On-Grid',
    kwp: 5,
    year: '2025',
    summary:
      'A 5 kW grid-tied system on an independent house, sized to the family’s daytime load and the sanctioned 6 kW connection.',
    problem:
      'The terrace had two water tanks and a parapet that threw a hard shadow across the south-west corner through the afternoon.',
    approach: [
      'Measured the shadow path across the day before fixing the array layout, then split the array into two strings so one shaded string would not pull down the other.',
      'Elevated the frame to clear the parapet and keep the panels out of the tank shadow at every hour that matters.',
      'Built the structure in our own works in galvanized steel, with the clamps and fasteners packed by string.',
    ],
    specs: [
      { k: 'System size', v: '5 kWp' },
      { k: 'Modules', v: 'Vikram Solar, 9 × 560 Wp' },
      { k: 'Inverter', v: 'Growatt 5 kW grid-tied' },
      { k: 'Structure', v: 'Galvanized steel, elevated over parapet' },
      { k: 'Mounting', v: 'RCC slab, grouted anchors' },
      { k: 'Commissioned', v: '2025' },
    ],
    result: [
      { k: 'Monthly generation', v: 'About 600–650 kWh' },
      { k: 'Bill offset', v: 'Close to 90% of the pre-solar bill' },
      { k: 'Net meter', v: 'Bi-directional, installed by TGSPDCL' },
    ],
    quote: {
      text: 'The shadow problem was the reason we kept delaying. They measured it instead of guessing, and the generation has matched what they said it would be.',
      who: 'Homeowner, Kukatpally',
    },
  },
  {
    slug: 'guntur-cold-storage-60kw',
    placeholder: true,
    art: 'battery',
    title: '60 kW rooftop for a cold storage, Guntur',
    city: 'Guntur',
    area: 'Guntur',
    state: 'Andhra Pradesh',
    segment: 'Commercial',
    type: 'On-Grid',
    kwp: 60,
    year: '2025',
    summary:
      'A 60 kW array across two shed roofs, matching a cold storage load that runs through the day and peaks in the afternoon.',
    problem:
      'Two adjoining sheds with different sheet profiles, one of them fragile enough that standard rail clamps were not acceptable.',
    approach: [
      'Used non-penetrating rail clamps on the trapezoidal sheet and a separate layout for the fragile roof, with load spread over purlins.',
      'Sized the array to the daytime compressor load rather than the annual consumption, so most generation is self-consumed instead of exported at a low credit.',
      'Phased installation so the facility never lost cooling capacity during the changeover.',
    ],
    specs: [
      { k: 'System size', v: '60 kWp' },
      { k: 'Modules', v: 'Mono PERC, 108 × 555 Wp' },
      { k: 'Inverters', v: '2 × Growatt 30 kW' },
      { k: 'Structure', v: 'Aluminium rails on metal sheet' },
      { k: 'Monitoring', v: 'Growatt online portal' },
      { k: 'Commissioned', v: '2025' },
    ],
    result: [
      { k: 'Monthly generation', v: 'About 7,200–7,800 kWh' },
      { k: 'Load coverage', v: 'Roughly 40% of daytime compressor demand' },
      { k: 'Downtime', v: 'None during the installation window' },
    ],
    quote: {
      text: 'We could not stop the plant to install panels. They worked shed by shed and we never lost a chamber.',
      who: 'Plant manager, Guntur',
    },
  },
  {
    slug: 'warangal-school-offgrid',
    placeholder: true,
    art: 'grid',
    title: 'Off-grid system for a rural school, Warangal district',
    city: 'Warangal',
    area: 'Warangal district',
    state: 'Telangana',
    segment: 'Institutional',
    type: 'Off-Grid',
    kwp: 8,
    year: '2024',
    summary:
      'An 8 kW off-grid system with battery storage for a school that saw long daily outages and had no reliable supply during exam season.',
    problem:
      'Frequent outages in the afternoon, when fans, lights and computer room were all in use, and no realistic budget for a diesel generator plus fuel.',
    approach: [
      'Audited every appliance and its hours, including the computer room load that only runs part of the day.',
      'Sized the array for the lowest-sun month and the battery bank for a full teaching day plus evening study hours.',
      'Put essential loads on a separate distribution board so backup capacity went to lights, fans and the computer room first.',
    ],
    specs: [
      { k: 'System size', v: '8 kWp' },
      { k: 'Battery', v: 'Lead-acid bank, 48 V' },
      { k: 'Controller', v: 'MPPT charge controller' },
      { k: 'Inverter', v: 'Off-grid inverter with changeover' },
      { k: 'Structure', v: 'Elevated steel frame, RCC roof' },
      { k: 'Commissioned', v: '2024' },
    ],
    result: [
      { k: 'Backup duration', v: 'A full teaching day plus evening study' },
      { k: 'Diesel use', v: 'Removed from daily operation' },
      { k: 'Maintenance', v: 'Quarterly battery and cleaning checks' },
    ],
    quote: {
      text: 'The computer room used to shut down in the afternoon. It does not any more.',
      who: 'School administrator, Warangal district',
    },
  },
  {
    slug: 'vijayawada-showroom-25kw',
    placeholder: true,
    art: 'money',
    title: '25 kW rooftop for a showroom, Vijayawada',
    city: 'Vijayawada',
    area: 'Patamata',
    state: 'Andhra Pradesh',
    segment: 'Commercial',
    type: 'Hybrid',
    kwp: 25,
    year: '2025',
    summary:
      'A 25 kW hybrid system on a retail showroom, with battery backup for billing counters and display lighting during outages.',
    problem:
      'Outages at peak trading hours stopped billing, and the showroom’s evening load carried most of the monthly bill.',
    approach: [
      'Split essential circuits — billing, a section of display lighting and the security system — onto the backup side.',
      'Sized the array to the daytime air-conditioning load, and the battery to carry the essential circuits through a typical outage.',
      'Configured the hybrid inverter to charge from solar first, then grid at off-peak rates only when needed.',
    ],
    specs: [
      { k: 'System size', v: '25 kWp' },
      { k: 'Inverter', v: 'Growatt hybrid, 3-phase' },
      { k: 'Battery', v: 'Lithium, sized for essential loads' },
      { k: 'Structure', v: 'Elevated frame, RCC roof' },
      { k: 'Changeover', v: 'Selected circuits on backup' },
      { k: 'Commissioned', v: '2025' },
    ],
    result: [
      { k: 'Monthly generation', v: 'About 3,000–3,300 kWh' },
      { k: 'Outage impact', v: 'Billing and displays keep running' },
      { k: 'Evening load', v: 'Partly shifted to stored solar' },
    ],
    quote: {
      text: 'The system paid for the backup, not the other way round. We sized the battery for the counters and left the rest on the grid.',
      who: 'Showroom owner, Vijayawada',
    },
  },
];
