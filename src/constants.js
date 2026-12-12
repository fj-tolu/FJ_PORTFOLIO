export const CV_URL =
  'https://docs.google.com/document/d/1_QbAwpLr-eMue1oE0xLalB3VjiaD9zt9/edit?usp=sharing&ouid=110684900547059973390&rtpof=true&sd=true';

export const ABOUT_IMAGE = '/assets/image/Fj.webp';

export const CONTACT_EMAIL = 'thefavourjacobs@gmail.com';
export const CV_EMAIL = 'jacobstoluwanimi@gmail.com';
export const WHATSAPP_URL = 'https://wa.me/+2349121606821';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/the-favourjacobs';
export const INSTAGRAM_URL = 'https://www.instagram.com/thefavourjacobs';

export const ABOUT_PROFILE = {
  fullName: 'Jacobs Favour Olamilekan',
  displayName: 'Favour Jacobs',
  headline: "HELLO, I'M FAVOUR.",
  role: 'Graphic Designer',
  location: 'Ilorin, Nigeria',
  availability: 'Open to remote projects',
  summary:
    'Graphic designer dedicated to building clean, bold visual identities, social media content, and flyers that make brands look trustworthy and easy to remember. Using Photoshop as my primary tool, I blend sleek corporate aesthetics, monocolor palettes, dark themes, and subtle glass morphism into straightforward visuals without unnecessary clutter.',
  stats: [
    { value: '2022–Now', label: 'Experience' },
    { value: '70+', label: 'Visuals Designed' },
    { value: '+40%', label: 'Client Retention' },
  ],
  services: [
    {
      num: '01',
      title: 'Social media design',
      detail: 'Posts, flyers, announcements and promos for every platform.',
    },
    {
      num: '02',
      title: 'Carousel design',
      detail: 'Swipeable multi-slide content, including seamless slides that flow into each other.',
    },
    {
      num: '03',
      title: 'Event & programme flyers',
      detail: 'Conferences, services, campaigns and school-calendar moments.',
    },
    {
      num: '04',
      title: 'Brand-consistent content sets',
      detail: 'Templates and series so every post looks like it belongs to the same brand.',
    },
    {
      num: '05',
      title: 'Sales & promo graphics',
      detail: 'Price lists, packages and offers organised so they are easy to scan.',
    },
  ],
  experience: [
    {
      role: 'Freelancer (Contract-Based)',
      period: '2022 — Present',
      highlights: [
        'Designed over 70 visuals for various clients, focused on visual clarity and usability.',
        'Boosted client retention by 40% through consistent, on-time delivery.',
        'Streamlined daily workflows and step-by-step handoff processes to reduce revision cycles.',
      ],
    },
    {
      role: 'Design Associate (Internship) — Agrogrid',
      period: 'April 2025 — October 2025',
      highlights: [
        "Maintained design consistency across digital channels to strengthen Agrogrid's visual identity.",
        'Created promotional flyers, social media visuals, carousels, and motion graphics that increased impressions, sales, and conversions.',
      ],
    },
  ],
  designSkills: [
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Typography',
    'Color Theory',
    'Brand Identity',
    'Responsive Design Principles',
  ],
  additionalSkills: [
    'UX Research',
    'Project Management',
    'Team Collaboration',
    'Front-end Development',
    'JavaScript (React.js)',
  ],
  education: {
    degree: 'BSc. Information Technology',
    institution: 'University of Ilorin, Nigeria',
    expected: 'Expected Graduation: 2027',
  },
  languages: ['English', 'Yoruba'],
  interests: ['Photography', 'UI/UX Research', 'Chess', 'Music'],
};

/**
 * Helper to reference compressed WebP assets and their responsive 640w/540w thumbnail variants.
 */
const makeAsset = (folder, type, baseName) => {
  const encodedBase = encodeURIComponent(baseName);
  return {
    src: `/assets/image/${folder}/${type}/${encodedBase}.webp`,
    thumbSrc: `/assets/image/${folder}/${type}/${encodedBase}-sm.webp`,
  };
};

const makeNumberedAssets = (folder, type, count) =>
  Array.from({ length: count }, (_, i) => makeAsset(folder, type, String(i + 1)));

export const PROJECTS = [
  {
    id: 'agrogrid-branding',
    title: 'Agrogrid Tech',
    company: 'Agrogrid',
    slug: 'agrogrid',
    year: '2025',
    category: 'social',
    featured: true,
    description: 'Agricultural technology solutions and digital branding.',
    thumbnail: makeAsset('agrogrid', 'thumbnail', '1'),
    flyers: makeNumberedAssets('agrogrid', 'thumbnail', 8),
    carousel: makeNumberedAssets('agrogrid', 'carousel', 10),
    carouselSets: [
      {
        title: 'Agrogrid Campaign Slides',
        slides: makeNumberedAssets('agrogrid', 'carousel', 10),
      },
      {
        title: 'How to Split Series',
        slides: Array.from({ length: 8 }, (_, i) =>
          makeAsset('agrogrid', 'carousel', `How-to-split_0${i + 1}`)
        ),
      },
    ],
  },
  {
    id: 'car-dealer-social',
    title: 'Car Dealer',
    company: 'Car-dealer',
    slug: 'car-dealer',
    year: '2025',
    category: 'social',
    featured: true,
    description: 'Automotive dealership promotions and social media content.',
    thumbnail: makeAsset('car-dealer', 'thumbnail', '1'),
    flyers: makeNumberedAssets('car-dealer', 'thumbnail', 2),
  },
  {
    id: 'itsa-social',
    title: 'ITSA Association',
    company: 'ITSA',
    slug: 'itsa',
    year: '2025',
    category: 'social',
    featured: true,
    description: 'Information Technology Student Association community engagement.',
    thumbnail: makeAsset('itsa', 'thumbnail', '1'),
    flyers: makeNumberedAssets('itsa', 'thumbnail', 4),
  },
  {
    id: 'mk-realty-listings',
    title: 'MK Realty',
    company: 'MK-realty',
    slug: 'mk-realty',
    year: '2025',
    category: 'social',
    featured: false,
    description: 'Premium property listings and real estate marketing.',
    thumbnail: makeAsset('mk-realty', 'thumbnail', '1'),
    flyers: makeNumberedAssets('mk-realty', 'thumbnail', 2),
  },
  {
    id: 'sales-flyers',
    title: 'Brand Sales',
    company: 'Sales',
    slug: 'sales',
    year: '2025',
    category: 'social',
    featured: true,
    description: 'Diverse sales flyers and promotional materials for various brands.',
    thumbnail: makeAsset('sales', 'thumbnail', '1'),
    flyers: makeNumberedAssets('sales', 'thumbnail', 8),
  },
  {
    id: 'school-educational',
    title: 'School Designs',
    company: 'School',
    slug: 'school',
    year: '2025',
    category: 'social',
    featured: true,
    description: 'Educational flyers and school-related branding materials.',
    thumbnail: makeAsset('school', 'thumbnail', '1'),
    flyers: makeNumberedAssets('school', 'thumbnail', 8),
  },
  {
    id: 'church-designs',
    title: 'Church Outreach',
    company: 'Church',
    slug: 'church',
    year: '2025',
    category: 'social',
    featured: true,
    description: 'Visual designs and promotional materials for church-related tasks.',
    thumbnail: makeAsset('church', 'thumbnail', '1'),
    flyers: [
      ...makeNumberedAssets('church', 'thumbnail', 8),
      makeAsset('church', 'thumbnail', 'worship_room_live'),
      makeAsset('church', 'thumbnail', '10hrs_prayer_charge'),
      makeAsset('church', 'thumbnail', 'october_independence_day'),
      makeAsset('church', 'thumbnail', 'iyc_heavens_light'),
      makeAsset('church', 'thumbnail', 'seek_ye_first_worship_room'),
      makeAsset('church', 'thumbnail', 'Eventbrite_banner'),
      makeAsset('church', 'thumbnail', 'July'),
      makeAsset('church', 'thumbnail', 'KW3y'),
      makeAsset('church', 'thumbnail', 'OLD_SCHOOL'),
      makeAsset('church', 'thumbnail', 'Praise&Prophecies'),
      makeAsset('church', 'thumbnail', 'AUDIO_THINGS_YOU_OWE_YOUR_FAMILY'),
    ],
    carousel: makeNumberedAssets('church', 'carousel', 10),
    carouselSets: [
      {
        title: 'Outreach Carousel Series',
        slides: makeNumberedAssets('church', 'carousel', 10),
      },
    ],
  },
  {
    id: 'nessa-unilorin',
    title: 'NESSA Unilorin',
    company: 'National Environmental Sciences Students’ Association',
    slug: 'nessa',
    year: '2026',
    category: 'social',
    featured: true,
    description:
      'Social media campaign designs for the National Environmental Sciences Students’ Association (NESSA), University of Ilorin (2026/2027 Sustainable Impact Administration), covering Fresher’s Week ’26 events, monthly greetings, and community engagement.',
    thumbnail: makeAsset('nessa', 'thumbnail', 'whatsapp_community'),
    flyers: [
      makeAsset('nessa', 'thumbnail', 'whatsapp_community'),
      makeAsset('nessa', 'thumbnail', 'picnic_vibes_tribes'),
      makeAsset('nessa', 'thumbnail', 'october_new_month'),
      makeAsset('nessa', 'thumbnail', 'independence_day'),
      makeAsset('nessa', 'thumbnail', 'site_tour'),
      makeAsset('nessa', 'thumbnail', 'quiz_and_debate'),
      makeAsset('nessa', 'thumbnail', 'freshers_vs_staylites'),
      makeAsset('nessa', 'thumbnail', 'keynote_speaker'),
      makeAsset('nessa', 'thumbnail', 'welcome_december'),
      makeAsset('nessa', 'thumbnail', 'freshers_orientation'),
    ],
  },
  {
    id: 'nextaflow-branding',
    title: 'Nextaflow',
    company: 'Nextaflow · nextaflow.net',
    slug: 'nextaflow',
    year: '2026',
    category: 'branding',
    featured: true,
    aspect: 'video',
    tagline: 'Launch Faster. Automate More. Grow Smarter.',
    description:
      'Complete 2026 visual identity system and 25-page brand guidelines for Nextaflow, a business operating system built for service-based organizations.',
    aboutProject:
      'Nextaflow provides ready-to-deploy business operating systems combining websites, lead management, automated workflows, scheduling, and AI-powered customer engagement. Built around a dual-curve "N" mark symbolizing leads flowing in and growth flowing out, the identity pairs Flow Lime (#A3E635), System Indigo (#6366F1), Ink (#262A36), and Cloud (#F1F2F8) with Sora and Inter typography, duotone photography direction, and branded stationery and merchandise.',
    tags: ['Brand Guidelines', 'Logo System', 'Color & Typography', 'Stationery & Merch'],
    palette: [
      { name: 'Flow Lime', hex: '#A3E635' },
      { name: 'System Indigo', hex: '#6366F1' },
      { name: 'Ink', hex: '#262A36' },
      { name: 'Cloud', hex: '#F1F2F8' },
    ],
    typography: {
      primary: 'Sora',
      secondary: 'Inter',
    },
    thumbnail: makeAsset('nextaflow', 'thumbnail', '1'),
    previewAssets: [
      makeAsset('nextaflow', 'thumbnail', '8'),
      makeAsset('nextaflow', 'thumbnail', '13'),
      makeAsset('nextaflow', 'thumbnail', '24'),
    ],
    flyers: makeNumberedAssets('nextaflow', 'thumbnail', 25),
  },
  {
    id: 'mediqueue-branding',
    title: 'Mediqueue',
    company: 'Mediqueue · Smart Appointment System',
    slug: 'mediqueue',
    year: '2024',
    category: 'branding',
    featured: true,
    aspect: 'sheet',
    tagline: 'Medical · Futuristic · Human',
    description:
      'Brand identity kit for Mediqueue, a smart medical appointment platform balancing clinical trust with human warmth.',
    aboutProject:
      'Mediqueue combines a medical cross with a human touch to communicate care, connection, and seamless healthcare technology. The brand kit defines the primary logo suite and modular dynamic brand marks, paired with Medi Red (#FF3B30), Vital Coral (#FF7A59), Pulse Blue (#2563FF), and Healing Mint (#00E6A8), Satoshi typography, mobile booking UI previews, packaging, clinic interior direction, and real-world applications.',
    tags: ['Brand Kit', 'Healthcare UI', 'Packaging', 'Environmental'],
    palette: [
      { name: 'Medi Red', hex: '#FF3B30' },
      { name: 'Vital Coral', hex: '#FF7A59' },
      { name: 'Pulse Blue', hex: '#2563FF' },
      { name: 'Healing Mint', hex: '#00E6A8' },
      { name: 'Deep Ink', hex: '#0B0B0F' },
    ],
    typography: {
      primary: 'Satoshi',
      secondary: 'Geometric Sans',
    },
    thumbnail: makeAsset('mediqueue', 'thumbnail', 'brand_kit'),
    flyers: [makeAsset('mediqueue', 'thumbnail', 'brand_kit')],
  },
  {
    id: 'zyn-direction-branding',
    title: 'Zyn Direction',
    company: 'Zyn Direction',
    slug: 'zyn-direction',
    year: '2025',
    category: 'branding',
    featured: true,
    aspect: 'sheet',
    tagline: "We don't follow direction. We Zyn it.",
    description:
      'Full brand kit and identity guidelines for Zyn Direction, a next-gen creative production brand building visual storytelling tools and experiences.',
    aboutProject:
      'Built at the intersection of innovation and imagination, Zyn Direction uses an interlocking geometric mark symbolizing motion, alignment, and forward momentum. The system pairs Deep Purple (#2A1065), Electric Violet (#6C2DFF), and Neon Purple (#BB55FF) with electric cyan and lime accents, Aeonik and Söhne typography, surreal 3D visual language, stationery, social templates, packaging, and device mockups.',
    tags: ['Brand Guidelines', 'Logo Construction', 'Packaging', 'Digital & Print'],
    palette: [
      { name: 'Electric Violet', hex: '#6C2DFF' },
      { name: 'Neon Purple', hex: '#BB55FF' },
      { name: 'Deep Purple', hex: '#2A1065' },
      { name: 'Cyan Pulse', hex: '#00F0FF' },
      { name: 'Rich Black', hex: '#0B0B0F' },
    ],
    typography: {
      primary: 'Aeonik',
      secondary: 'Söhne',
    },
    thumbnail: makeAsset('zyn-direction', 'thumbnail', 'brand_kit'),
    flyers: [
      makeAsset('zyn-direction', 'thumbnail', 'brand_kit'),
      makeAsset('zyn-direction', 'thumbnail', 'brand_guidelines'),
    ],
  },
  {
    id: 'northbridge-capitals',
    title: 'Northbridge Capitals',
    company: 'Northbridge Capitals',
    slug: 'northbridge',
    year: '2024',
    category: 'branding',
    featured: true,
    aspect: 'sheet',
    tagline: 'Future finance. Human progress.',
    description:
      'Comprehensive fintech brand identity and guidelines for Northbridge Capitals, a modern digital investment and financial infrastructure platform.',
    aboutProject:
      'Designed to make investing clear, trustworthy, and approachable without jargon, Northbridge Capitals pairs a dynamic angular "N" monogram with Electric Lime (#CCFF00), Cyber Blue (#0066FF), Vivid Purple (#7B61FF), and Midnight Navy (#0B0F1A). The system spans a 70/20/10 layout ratio, Inter and Satoshi typography rules, dashboard & mobile app UI, social grids, ad banners, and Visa card/physical packaging.',
    tags: ['Fintech Identity', 'Brand Guidelines', 'Product UI', 'Physical Cards'],
    palette: [
      { name: 'Electric Lime', hex: '#CCFF00' },
      { name: 'Cyber Blue', hex: '#0066FF' },
      { name: 'Vivid Purple', hex: '#7B61FF' },
      { name: 'Hot Coral', hex: '#FF5A5F' },
      { name: 'Midnight Navy', hex: '#0B0F1A' },
    ],
    typography: {
      primary: 'Satoshi',
      secondary: 'Inter',
    },
    thumbnail: makeAsset('northbridge', 'thumbnail', 'brand_kit'),
    flyers: [
      makeAsset('northbridge', 'thumbnail', 'brand_kit'),
      makeAsset('northbridge', 'thumbnail', 'brand_guidelines'),
    ],
  },
  {
    id: 'build-e-studio',
    title: 'Build e',
    company: 'Build e · Venture Studio',
    slug: 'build-e',
    year: '2024',
    category: 'branding',
    featured: true,
    aspect: 'sheet',
    tagline: 'Structure. Precision. Momentum.',
    description:
      'Architectural monochrome brand kit for Build e (builde.studio), a technical partner and venture studio building category-defining digital products.',
    aboutProject:
      'Inspired by architecture, systems, and data, Build e uses a precision geometric "e" mark and an ultra-clean monochrome palette spanning Void (#060607), Carbon (#0D0F12), Slate (#16181D), Steel (#2A2F36), and Light (#F5F6F7). Paired with Satoshi typography, custom line iconography, AI Agent Orchestrator mobile UI, analytics product dashboards, and matte-black studio merchandise.',
    tags: ['Brand Kit', 'Monochrome System', 'Iconography', 'Product UI'],
    palette: [
      { name: 'Void', hex: '#060607' },
      { name: 'Carbon', hex: '#0D0F12' },
      { name: 'Slate', hex: '#16181D' },
      { name: 'Steel', hex: '#2A2F36' },
      { name: 'Light', hex: '#F5F6F7' },
    ],
    typography: {
      primary: 'Satoshi',
      secondary: 'System Mono',
    },
    thumbnail: makeAsset('build-e', 'thumbnail', 'brand_kit'),
    flyers: [makeAsset('build-e', 'thumbnail', 'brand_kit')],
  },
  {
    id: 'nexus-labs-identity',
    title: 'Nexus Labs',
    company: 'Nexus Labs',
    slug: 'nexus-labs',
    year: '2025',
    category: 'branding',
    featured: false,
    description: 'Modern brand identity exploration featuring clean dark-mode visual systems.',
    thumbnail: makeAsset('nexus-labs', 'thumbnail', '1'),
    flyers: [makeAsset('nexus-labs', 'thumbnail', '1')],
  },
];

export const getProjectById = (id) => PROJECTS.find((p) => p.id === id);
export const getSocialProjects = () => PROJECTS.filter((p) => p.category === 'social');
export const getFeaturedSocialProjects = () =>
  ['agrogrid-branding', 'church-designs', 'sales-flyers', 'nessa-unilorin']
    .map((id) => getProjectById(id))
    .filter(Boolean);
export const getBrandingProjects = () => PROJECTS.filter((p) => p.category === 'branding');
export const getFeaturedBrandingProjects = () =>
  ['nextaflow-branding', 'zyn-direction-branding', 'northbridge-capitals']
    .map((id) => getProjectById(id))
    .filter(Boolean);
export const getCarouselProjects = () =>
  PROJECTS.filter((p) => (p.carousel && p.carousel.length > 0) || (p.carouselSets && p.carouselSets.length > 0));

export const HERO_DESIGN_THUMBS = PROJECTS.flatMap((project) =>
  (project.flyers || []).slice(0, 4).map((asset) => asset.thumbSrc)
);
