export const BRAND = {
  name: 'janelas',
  subtitle: 'windows & doors',
  address: '4585 Pinewood Avenue, Los Angeles',
  email: 'info@example.com',
  phone: '+1 (800) 548-9210',
  copyright: '© 2026 Janelas. All Rights Reserved.',
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home', hasDropdown: true },
  { label: 'Pages', href: '#about', hasDropdown: true },
  { label: 'Services', href: '#services', hasDropdown: true },
  { label: 'Contact Us', href: '#contact', hasDropdown: false },
];

export const ABOUT_FEATURES = [
  {
    id: 'materials',
    title: 'High Quality Materials',
    desc: 'Thermally broken frames and tempered Low-E glazing built for lasting durability.',
  },
  {
    id: 'energy',
    title: 'Energy Efficient System',
    desc: 'Multi-chamber airtight profiles that keep indoor comfort steady in every season.',
  },
  {
    id: 'custom',
    title: 'Modern & Custom Design',
    desc: 'Bespoke dimensions, hardware finishes, and sightlines tailored to your elevation.',
  },
  {
    id: 'install',
    title: 'Professional Installation',
    desc: 'Factory-certified installation crews with full perimeter sealing and alignment.',
  },
];

export const SERVICES_CARDS = [
  {
    id: 'windows-services',
    title: 'WINDOWS SERVICES',
    description:
      'Custom casement, double hung, awning, and architectural fixed window installations engineered for clarity and insulation.',
    image: '/images/hero-windows.jpg',
    imageAlt: 'Sunlit modern living room with floor-to-ceiling windows',
  },
  {
    id: 'doors-services',
    title: 'DOORS SERVICES',
    description:
      'Entry, sliding, French, and architectural panel door systems crafted for security, smooth operation, and curb appeal.',
    image: '/images/custom-doors.jpg',
    imageAlt: 'Custom architectural entry doors with fluted glass sidelights',
  },
  {
    id: 'powder-coating',
    title: 'POWDER COATING',
    description:
      'In-house AAMA 2604/2605 electrostatic powder coating for aluminum window frames, doors, mullions, and architectural hardware.',
    image: '/images/craft-joinery.jpg',
    imageAlt: 'Precision powder-coated aluminum window frame corner profile',
  },
  {
    id: 'planning-projects',
    title: 'PLANNING & PROJECTS',
    description:
      'End-to-end architectural consultation, laser rough-opening measurement, and turnkey commercial or residential glazing.',
    image: '/images/patio-glazing.jpg',
    imageAlt: 'Modern architectural pavilion with slim dark-frame patio doors',
  },
];

export const POWDER_COATING_FEATURES = [
  {
    id: 'weather',
    title: 'AAMA 2604 & 2605 Weather Shield',
    desc: 'UV-stable fluoropolymer and polyester finishes tested against coastal salt spray and fading.',
  },
  {
    id: 'uniform',
    title: 'Zero-VOC Electrostatic Finish',
    desc: 'Even, run-free coverage baked at 400°F across extruded aluminum profiles and hinges.',
  },
  {
    id: 'durability',
    title: 'Scratch & Corrosion Resistance',
    desc: 'Thermally cured barrier built to resist chipping, humidity, and daily architectural wear.',
  },
  {
    id: 'custom-ral',
    title: 'Custom RAL Color Matching',
    desc: 'Precision in-house color matching across frames, transoms, and matching door hardware.',
  },
];

export const POWDER_COATING_FINISHES = [
  {
    id: 'matte-black',
    name: 'Matte Architectural Black',
    code: 'RAL 9005 · Matte',
    grade: 'AAMA 2605',
    hex: '#1E232B',
    lightText: true,
  },
  {
    id: 'anodized-bronze',
    name: 'Anodized Bronze',
    code: 'DURANAR · Satin',
    grade: 'AAMA 2605',
    hex: '#594738',
    lightText: true,
  },
  {
    id: 'champagne-gold',
    name: 'Champagne Satin Gold',
    code: 'JANELAS · Metallic',
    grade: 'AAMA 2604',
    hex: '#D9C6A5',
    lightText: false,
  },
  {
    id: 'slate-navy',
    name: 'Architectural Slate Navy',
    code: 'RAL 5008 · Satin',
    grade: 'AAMA 2605',
    hex: '#434E6E',
    lightText: true,
  },
  {
    id: 'charcoal-metallic',
    name: 'Charcoal Iron Metallic',
    code: 'RAL 7016 · Fine Texture',
    grade: 'AAMA 2605',
    hex: '#363D4B',
    lightText: true,
  },
  {
    id: 'warm-alabaster',
    name: 'Warm Alabaster White',
    code: 'RAL 9010 · Satin',
    grade: 'AAMA 2604',
    hex: '#EFECE6',
    lightText: false,
  },
];

export const WINDOW_TYPES = [
  { id: 'casement', label: 'CASEMENT' },
  { id: 'fixed', label: 'FIXED' },
  { id: 'awning', label: 'AWNING' },
  { id: 'double-hung', label: 'DOUBLE HUNG' },
];

export const GALLERY_TABS = [
  'ALL',
  'CASEMENT',
  'BAY WINDOWS',
  'BOW WINDOWS',
  'FIXED',
  'DOUBLE HUNG',
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Bright Travertine Door & Sidelight Suite',
    category: 'CASEMENT',
    image: '/images/custom-doors.jpg',
    tall: false,
  },
  {
    id: 'g2',
    title: 'Panoramic Daylight Living Room',
    category: 'BAY WINDOWS',
    image: '/images/hero-windows.jpg',
    tall: false,
  },
  {
    id: 'g3',
    title: 'Thermally Broken Corner Profile',
    category: 'FIXED',
    image: '/images/craft-joinery.jpg',
    tall: false,
  },
  {
    id: 'g4',
    title: 'Evening Pavilion Glass Terrace',
    category: 'BOW WINDOWS',
    image: '/images/patio-glazing.jpg',
    tall: false,
  },
  {
    id: 'g5',
    title: 'Floor-to-Ceiling Architectural Frame',
    category: 'DOUBLE HUNG',
    image: '/images/hero-windows.jpg',
    tall: true,
  },
];

export const DOOR_TYPES = [
  { id: 'sliding', label: 'SLIDING DOORS' },
  { id: 'entry', label: 'ENTRY' },
  { id: 'french', label: 'FRENCH' },
  { id: 'panel', label: 'PANEL' },
];

export const ACHIEVEMENTS = [
  { id: 'exp', value: '12', label: 'Years of Experience' },
  { id: 'cust', value: '74k', label: 'Customers' },
  { id: 'doors', value: '16k', label: 'Doors & Windows' },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Robert Warren',
    role: 'Homeowner',
    initials: 'RW',
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Every window sits flush and the rooms stay remarkably quiet.',
  },
  {
    id: 't2',
    name: 'Jane Cooper',
    role: 'Architect',
    initials: 'JC',
    quote:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo. Their crew delivered exact sightlines and airtight French patio door alignment.',
  },
];

export const BLOG_POSTS = [
  {
    id: 'b1',
    meta: 'TIPS · 14 NOV',
    title: 'Choosing Energy-Efficient Casement Frames for Bright Living Rooms',
    excerpt:
      'Compare thermally broken aluminum and multi-chamber uPVC frames to lower heating bills while maximizing natural daylight.',
    image: '/images/hero-windows.jpg',
  },
  {
    id: 'b2',
    meta: 'DESIGN · 08 NOV',
    title: 'French Patio Doors vs. Lift-and-Slide Walls for Open Floor Plans',
    excerpt:
      'How threshold depth, swing clearance, and natural ventilation patterns guide the right patio door selection.',
    image: '/images/patio-glazing.jpg',
  },
  {
    id: 'b3',
    meta: 'CARE · 02 NOV',
    title: 'Seasonal Hardware & Perimeter Gasket Maintenance Checklist',
    excerpt:
      'Simple 15-minute hinge calibration and EPDM seal cleaning steps that extend multi-point window hardware life.',
    image: '/images/craft-joinery.jpg',
  },
];

export const PARTNER_LOGOS = [
  { id: 'p1', name: 'WINDOW CRAFT' },
  { id: 'p2', name: 'GLASS HOUSE' },
  { id: 'p3', name: 'STUDIO ARCH' },
  { id: 'p4', name: 'TIMBER & STEEL' },
  { id: 'p5', name: 'FRAME WORKS' },
];
