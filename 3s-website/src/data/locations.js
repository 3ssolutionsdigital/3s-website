// Area landing pages: /solar-installation/<slug>/
// One entry per city we actively serve. DISCOM names, plant sizes and scheme rules
// should be re-checked each financial year before publishing.

export const locations = [
  {
    slug: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    region: 'Telangana',
    discom: 'TGSPDCL',
    discomFull: 'Telangana Southern Power Distribution Company (TGSPDCL)',
    title: 'Solar Installation in Hyderabad | Rooftop Solar & Net Metering | 3S Solutions',
    description:
      'Rooftop solar installation in Hyderabad: site evaluation, system design, net metering paperwork and installation by 3S Solutions, Kukatpally. Free evaluation across the city.',
    h1: 'Solar installation in Hyderabad.',
    lead:
      'Rooftop systems designed, supplied and installed across Hyderabad — from 3 kW on a Kukatpally terrace to multi-hundred-kW arrays on an Uppal warehouse. We handle the DISCOM file as well as the roof.',
    intro:
      'Hyderabad gets strong year-round sun and a tariff that makes rooftop solar pay back in roughly six to eight years on most homes. The two things that decide whether a project goes smoothly are roof structure and the net metering file — both of which we take on ourselves.',
    areas: [
      'Kukatpally', 'Miyapur', 'Gachibowli', 'Kondapur', 'Madhapur',
      'Banjara Hills', 'Jubilee Hills', 'LB Nagar', 'Uppal', 'Dilsukhnagar',
    ],
    reasons: [
      { t: 'Local crew, local stock', d: 'Our office and fabrication works are in Kukatpally, so structures, rails and clamps come from our own yard rather than a distant dealer.' },
      { t: 'DISCOM experience', d: 'We prepare the feasibility application, the net-metering file and the inspection co-ordination with TGSPDCL as part of the project.' },
      { t: 'Every roof type', d: 'Independent houses, apartment common areas, RCC commercial blocks, metal sheds and elevated structures over walkways.' },
    ],
    facts: [
      { k: 'Distribution utility', v: 'TGSPDCL (formerly TSSPDCL) within Greater Hyderabad' },
      { k: 'Typical generation', v: 'About 4.2–4.6 kWh per kW per day, averaged across the year' },
      { k: 'Residential subsidy', v: 'PM Surya Ghar: Muft Bijli Yojana, up to Rs 78,000 for eligible residential systems' },
      { k: 'Net metering', v: 'Available for eligible connections; sanctioned-load limits and export rules apply' },
      { k: 'Our base', v: '3rd Floor, Plot No. 196, Road No. 20, Vivekananda Nagar, Kukatpally, Hyderabad 500072' },
    ],
    faqs: [
      { q: 'How much roof do I need for a 5 kW system in Hyderabad?', a: 'Plan for roughly 500 sq ft of shadow-free area for a 5 kW array, assuming standard 540–580 Wp modules. Shading, parapets and water tanks usually decide the final layout, so we measure on site.' },
      { q: 'Do you handle net metering with TGSPDCL?', a: 'Yes. We prepare and submit the feasibility and net-metering applications, coordinate the inspection and hand over the approved file with your system documents.' },
      { q: 'How long does an installation take?', a: 'A residential rooftop is usually installed in two to four working days once material is on site. The DISCOM approval and net meter typically take longer than the physical installation.' },
    ],
    nearby: ['secunderabad', 'warangal'],
  },
  {
    slug: 'secunderabad',
    city: 'Secunderabad',
    state: 'Telangana',
    region: 'Telangana',
    discom: 'TGSPDCL',
    discomFull: 'Telangana Southern Power Distribution Company (TGSPDCL)',
    title: 'Solar Installation in Secunderabad | Rooftop Solar Company | 3S Solutions',
    description:
      'Rooftop solar installation in Secunderabad and the northern suburbs: independent houses, apartment common areas and commercial rooftops, with net metering handled by 3S Solutions.',
    h1: 'Solar installation in Secunderabad.',
    lead:
      'Older independent houses, gated communities and commercial blocks across Secunderabad, Trimulgherry, Bowenpally and Kompally — surveyed, designed and installed by our Hyderabad team.',
    intro:
      'Secunderabad roofs are a mix of old RCC slabs, asbestos and metal sheds, and newer apartment terraces. Each needs a different mounting approach, and on older buildings the structure and waterproofing detail matters more than the panel brand.',
    areas: [
      'Trimulgherry', 'Marredpally', 'Bowenpally', 'Alwal', 'Sainikpuri',
      'Kompally', 'Yapral', 'Malkajgiri', 'Begumpet', 'Tarnaka',
    ],
    reasons: [
      { t: 'Careful with older roofs', d: 'Anchoring, load spread and waterproofing are detailed for the slab you have, not a generic template.' },
      { t: 'Apartment experience', d: 'Common-area systems and shared-meter installations, with the paperwork and approvals a housing society needs.' },
      { t: 'Same-city service', d: 'Service calls, cleaning schedules and warranty visits are handled by our own team, not a distant contractor.' },
    ],
    facts: [
      { k: 'Distribution utility', v: 'TGSPDCL (formerly TSSPDCL)' },
      { k: 'Typical generation', v: 'About 4.2–4.6 kWh per kW per day' },
      { k: 'Residential subsidy', v: 'PM Surya Ghar, up to Rs 78,000 for eligible residential systems' },
      { k: 'Common roof types', v: 'RCC slab, asbestos sheet, metal sheet, elevated structures' },
      { k: 'Coverage', v: 'Secunderabad, Alwal, Kompally, Malkajgiri and surrounding suburbs' },
    ],
    faqs: [
      { q: 'Can you install on an old RCC roof?', a: 'Usually yes. We check the slab condition and load path first, then specify anchors and a frame that spreads the load. If the slab needs repair, we say so before quoting.' },
      { q: 'Can a housing society install solar for common areas?', a: 'Yes. Common-area and shared-meter systems are common in apartment societies. The approval route depends on how the meter and common area are registered, and we help work that out.' },
      { q: 'Do you cover Kompally and Alwal?', a: 'Yes, both are inside our regular service area, along with Trimulgherry, Sainikpuri, Yapral and Malkajgiri.' },
    ],
    nearby: ['hyderabad', 'warangal'],
  },
  {
    slug: 'warangal',
    city: 'Warangal',
    state: 'Telangana',
    region: 'Telangana',
    discom: 'TGNPDCL',
    discomFull: 'Telangana Northern Power Distribution Company (TGNPDCL)',
    title: 'Solar Installation in Warangal | Rooftop Solar & Structure Supply | 3S Solutions',
    description:
      'Solar installation in Warangal and Hanamkonda for homes, schools, hospitals and small industry, plus mounting structure supply from our Hyderabad works.',
    h1: 'Solar installation in Warangal.',
    lead:
      'Homes, schools, hospitals and small industrial units across Warangal and Hanamkonda, with structures fabricated at our own works and shipped to site.',
    intro:
      'Warangal has a large stock of independent houses and institutional buildings with generous, unshaded roofs — good conditions for rooftop solar. Freight and site coordination are the two things that decide project cost outside Hyderabad, so we plan both before quoting.',
    areas: [
      'Warangal city', 'Hanamkonda', 'Kazipet', 'Subedari', 'Nakkalagutta',
      'Enumamula', 'Madikonda', 'Hasanparthy', 'Narsampet', 'Parkal',
    ],
    reasons: [
      { t: 'Structures made in-house', d: 'Frames, rails and clamps are fabricated at our Hyderabad works and packed by project, so nothing waits on a local supplier.' },
      { t: 'Institutional projects', d: 'Schools, colleges, hospitals and hostels, where load profile and safety matter more than headline kWp.' },
      { t: 'Planned logistics', d: 'One dispatch, one installation window, and a named site contact — no piecemeal deliveries to the roof.' },
    ],
    facts: [
      { k: 'Distribution utility', v: 'TGNPDCL (Telangana Northern Power Distribution Company)' },
      { k: 'Typical generation', v: 'About 4.3–4.7 kWh per kW per day' },
      { k: 'Residential subsidy', v: 'PM Surya Ghar, up to Rs 78,000 for eligible residential systems' },
      { k: 'Common projects', v: 'Homes, schools, hostels, hospitals, rice mills and small manufacturing units' },
      { k: 'Coverage', v: 'Warangal, Hanamkonda, Kazipet and nearby mandals' },
    ],
    faqs: [
      { q: 'Do you install outside Hyderabad?', a: 'Yes. Warangal and Hanamkonda are inside our regular Telangana footprint, and we also supply structures and products to EPCs and dealers across the state.' },
      { q: 'Is there an extra charge for outstation projects?', a: 'Travel, lodging and freight are quoted separately and shown in the estimate, so you can see what is material and what is mobilisation.' },
      { q: 'Can you supply only the mounting structure?', a: 'Yes. Send the panel size, roof type and quantity and we will quote the structure, clamps and fasteners with drawings for approval.' },
    ],
    nearby: ['hyderabad', 'secunderabad'],
  },
  {
    slug: 'vijayawada',
    city: 'Vijayawada',
    state: 'Andhra Pradesh',
    region: 'Andhra Pradesh',
    discom: 'APSPDCL',
    discomFull: 'Andhra Pradesh Southern Power Distribution Company (APSPDCL)',
    title: 'Solar Installation in Vijayawada | Rooftop Solar Company | 3S Solutions',
    description:
      'Rooftop solar in Vijayawada for homes, commercial buildings and industry, with APSPDCL net metering support and structures manufactured by 3S Solutions.',
    h1: 'Solar installation in Vijayawada.',
    lead:
      'Rooftop and ground-mount systems across Vijayawada, Gollapudi, Patamata and Poranki — designed for Andhra Pradesh tariffs and APSPDCL procedures.',
    intro:
      'Vijayawada’s commercial tariff and long cooling season make a well-sized rooftop system a straightforward cost saving. We size for the daytime load first, then check what the sanctioned load and APSPDCL rules allow you to export.',
    areas: [
      'Benz Circle', 'Gunadala', 'Patamata', 'Moghalrajpuram', 'Gollapudi',
      'Poranki', 'Tadigadapa', 'Penamaluru', 'Kanuru', 'Ibrahimpatnam',
    ],
    reasons: [
      { t: 'Andhra Pradesh paperwork', d: 'We work with APSPDCL on feasibility, net metering and inspection, and keep you informed of each stage.' },
      { t: 'Commercial focus', d: 'Showrooms, hotels, hospitals and warehouses where daytime load absorbs most of what the array generates.' },
      { t: 'Supply and install', d: 'Modules, Growatt inverters, cables and our own structures from a single source, with one point of accountability.' },
    ],
    facts: [
      { k: 'Distribution utility', v: 'APSPDCL (Andhra Pradesh Southern Power Distribution Company)' },
      { k: 'Typical generation', v: 'About 4.1–4.5 kWh per kW per day' },
      { k: 'Residential subsidy', v: 'PM Surya Ghar, up to Rs 78,000 for eligible residential systems' },
      { k: 'Net metering', v: 'Subject to APSPDCL sanctioned-load limits and current scheme rules' },
      { k: 'Coverage', v: 'Vijayawada, Gollapudi, Poranki, Tadigadapa and nearby mandals' },
    ],
    faqs: [
      { q: 'Does net metering work the same in Andhra Pradesh as Telangana?', a: 'The principle is the same but the forms, limits and timelines differ. We follow the current APSPDCL procedure and tell you what your connection is eligible for before you commit.' },
      { q: 'Can you install on a hotel or function hall?', a: 'Yes. Hotels, function halls and hospitals are a good fit because the load runs through the day and into the evening, which keeps self-consumption high.' },
      { q: 'How far do you travel from Hyderabad?', a: 'Vijayawada and Guntur are both regular project areas. Travel and freight are itemised in the estimate rather than buried in the price.' },
    ],
    nearby: ['guntur', 'visakhapatnam'],
  },
  {
    slug: 'guntur',
    city: 'Guntur',
    state: 'Andhra Pradesh',
    region: 'Andhra Pradesh',
    discom: 'APSPDCL',
    discomFull: 'Andhra Pradesh Southern Power Distribution Company (APSPDCL)',
    title: 'Solar Installation in Guntur | Rooftop Solar & Solar Pumps | 3S Solutions',
    description:
      'Solar installation in Guntur for homes, cold storage, rice mills and agricultural pumps, with APSPDCL net metering support from 3S Solutions.',
    h1: 'Solar installation in Guntur.',
    lead:
      'Rooftop systems for homes and commercial buildings, plus off-grid and pump-set systems for farms and cold storage around Guntur and Mangalagiri.',
    intro:
      'Guntur’s mix of urban rooftops and agricultural load means two very different kinds of project: grid-tied rooftop systems in town, and off-grid or pump systems where the connection is weak. We design and install both.',
    areas: [
      'Brodipet', 'Arundelpet', 'Lakshmipuram', 'Nallapadu', 'Pedakakani',
      'Mangalagiri', 'Tenali', 'Chilakaluripet', 'Ponnur', 'Sattenapalle',
    ],
    reasons: [
      { t: 'Agricultural experience', d: 'Off-grid and pump systems sized on daily water requirement and the lowest-sun weeks, not on a nameplate figure.' },
      { t: 'Cold storage and mills', d: 'Loads that run long hours suit solar well; we design for the actual duty cycle rather than annual kWh alone.' },
      { t: 'Structures built for the site', d: 'Ground-mount frames for open plots and elevated structures where the roof is not the right place.' },
    ],
    facts: [
      { k: 'Distribution utility', v: 'APSPDCL' },
      { k: 'Typical generation', v: 'About 4.1–4.5 kWh per kW per day' },
      { k: 'Residential subsidy', v: 'PM Surya Ghar, up to Rs 78,000 for eligible residential systems' },
      { k: 'Off-grid suitability', v: 'Farmhouses, pump sets, cold storage and sites with weak or no supply' },
      { k: 'Coverage', v: 'Guntur, Mangalagiri, Tenali, Ponnur and nearby mandals' },
    ],
    faqs: [
      { q: 'Do you install solar pump sets?', a: 'We supply and install solar pumping systems sized on your daily water requirement, head and the lowest-sun month at the site. Share the pump rating and hours of use to start.' },
      { q: 'Is off-grid cheaper than a new connection?', a: 'For a site far from a line, off-grid is often significantly cheaper than paying for grid extension. For sites already connected, a grid-tied system is usually the better economics.' },
      { q: 'Do you supply to local installers?', a: 'Yes. Dealers and installers around Guntur can buy modules, inverters, cables and our structures in bulk, with project-wise packing.' },
    ],
    nearby: ['vijayawada', 'visakhapatnam'],
  },
  {
    slug: 'visakhapatnam',
    city: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    region: 'Andhra Pradesh',
    discom: 'APEPDCL',
    discomFull: 'Andhra Pradesh Eastern Power Distribution Company (APEPDCL)',
    title: 'Solar Installation in Visakhapatnam | Coastal Rooftop Solar | 3S Solutions',
    description:
      'Coastal rooftop solar in Visakhapatnam: corrosion-conscious structures, cyclone-zone anchoring and APEPDCL net metering, installed by 3S Solutions.',
    h1: 'Solar installation in Visakhapatnam.',
    lead:
      'Coastal rooftop systems in Vizag, from MVP Colony apartments to Gajuwaka industrial sheds — with structures and fasteners specified for salt air and cyclone-season wind loads.',
    intro:
      'Coastal installations fail on the mounting, not the modules. Salt air attacks untreated steel and fasteners, and the wind zone demands heavier anchoring than an inland site. We specify galvanizing, stainless fasteners and load paths accordingly.',
    areas: [
      'MVP Colony', 'Seethammadhara', 'Madhurawada', 'Gajuwaka', 'Dwaraka Nagar',
      'Anandapuram', 'Rushikonda', 'Komadi', 'Pendurthi', 'Bheemunipatnam',
    ],
    reasons: [
      { t: 'Coastal specification', d: 'Hot-dip galvanized steel, treated cut edges and stainless fasteners, because coastal corrosion is the main cause of early failure.' },
      { t: 'Wind-load conscious', d: 'Anchoring and frame sections sized for the coastal wind zone rather than lifted from a standard drawing.' },
      { t: 'APEPDCL process', d: 'Feasibility, net-metering file and inspection coordinated with the eastern discom.' },
    ],
    facts: [
      { k: 'Distribution utility', v: 'APEPDCL (Andhra Pradesh Eastern Power Distribution Company)' },
      { k: 'Typical generation', v: 'About 4.1–4.5 kWh per kW per day' },
      { k: 'Residential subsidy', v: 'PM Surya Ghar, up to Rs 78,000 for eligible residential systems' },
      { k: 'Coastal detailing', v: 'Galvanized structures, stainless fasteners, corrosion-checked earthing' },
      { k: 'Coverage', v: 'Visakhapatnam city, Gajuwaka, Madhurawada, Pendurthi and Bheemunipatnam' },
    ],
    faqs: [
      { q: 'Will a coastal roof corrode the mounting structure?', a: 'Not if it is specified properly. We use hot-dip galvanized steel with treated cut edges and stainless fasteners, and we check the structure at service visits rather than assuming it is fine.' },
      { q: 'How are systems anchored for cyclone-season winds?', a: 'Frame sections, anchor spacing and base plates are sized for the site’s wind zone, with the roof type taken into account. Drawings are shared for approval before fabrication.' },
      { q: 'Do you service systems installed by someone else?', a: 'Generally yes, after an inspection. Send photographs of the structure, inverter and earthing and we will tell you what is safe to keep.' },
    ],
    nearby: ['vijayawada', 'guntur'],
  },
];
