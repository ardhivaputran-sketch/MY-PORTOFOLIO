export type WorkFilter = 'all' | 'product' | 'design' | 'motion';

export interface WorkLink {
  label: string;
  url: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category: string;
  filter: Exclude<WorkFilter, 'all'>;
  year: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  links: WorkLink[];
}

export interface DisciplineItem {
  num: string;
  title: string;
  desc: string;
  tag: string;
  image: string;
  caption: string;
}

export interface ExperienceItem {
  badge: string;
  division: string;
  role: string;
  org: string;
  desc: string;
  featured?: boolean;
}

export interface GalleryItem {
  src: string;
  alt: string;
  shortCaption: string;
  fullCaption: string;
  tileClass: string;
  parallax: string;
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    num: '01',
    title: 'UI/UX Design',
    desc: 'User flows, wireframing, multi-screen mobile and web admin architectures, and component systems.',
    tag: 'Systems',
    image: '/assets/images/work-uiux-systems.webp',
    caption: 'Interface Architecture & Design Systems'
  },
  {
    num: '02',
    title: 'Graphic Design',
    desc: 'Event branding, promotional posters, social media report frames, sticker packs, and hospitality collateral.',
    tag: 'Identity',
    image: '/assets/images/work-graphic-branding.webp',
    caption: 'Editorial Print, Event Identity & Collateral'
  },
  {
    num: '03',
    title: 'Motion Graphics',
    desc: 'Kinetic typography, animated UI transitions, custom loading sequences, and high-framerate showcase reels.',
    tag: 'Motion',
    image: '/assets/images/work-motion-video.webp',
    caption: 'Kinetic Type & Smooth Product Motion'
  },
  {
    num: '04',
    title: 'Video Editing',
    desc: 'Promotional hotel & event reels, 1080p 60 FPS product walkthroughs, sound pacing, and visual polish.',
    tag: 'Cinema',
    image: '/assets/images/experience-hospitality.webp',
    caption: 'Commercial Storytelling & Color Pacing'
  },
  {
    num: '05',
    title: 'Frontend Development',
    desc: 'Semantic HTML5, modern CSS3 layout systems, TypeScript/React interfaces, and responsive engineering.',
    tag: 'Code',
    image: '/assets/images/work-smart-laundry.webp',
    caption: 'Clean React, TypeScript & Responsive Web Apps'
  },
  {
    num: '06',
    title: 'Creative Digital Production',
    desc: 'Combining HTML/SVG graphics, Canva workflows, and multimedia assets into cohesive campaign deliverables.',
    tag: 'Production',
    image: '/assets/images/hero-studio.webp',
    caption: 'End-to-End Digital Art Direction'
  }
];

export const WORKS: WorkItem[] = [
  {
    id: 'sca-smart-laundry',
    title: 'SCA Smart Laundry — Mobile App & Web Admin',
    category: 'Product · UI/UX · Demo Video',
    filter: 'product',
    year: '2026',
    image: '/assets/images/work-smart-laundry.webp',
    shortDesc:
      'End-to-end UAS PBL digital laundry ecosystem uniting a Flutter customer mobile app, Express.js + MySQL REST API, Next.js TypeScript admin dashboard, and a 1080p 60 FPS product demo video.',
    fullDesc:
      'Built as a multi-repository Project-Based Learning (PBL) system. The Flutter customer app covers onboarding, authentication, service catalog, 4-step ordering, Midtrans payment integration, live GPS tracking, order history, promos, and the CleanBOT AI assistant. Paired with an Express.js + MySQL 8 backend, a Next.js TypeScript + Zod admin dashboard (Dashboard, Orders, Payments, Promos, Services & Notifications), and a 53-second 1080p 60 FPS product demo video.',
    tags: ['Flutter', 'Next.js TypeScript', 'Express.js + MySQL', 'UI/UX', '1080p 60 FPS Video'],
    links: [
      { label: 'Mobile App Repo', url: 'https://github.com/Smart-Laundry-Wep-App/FRONTEND-MOBILE' },
      { label: 'Web Admin Repo', url: 'https://github.com/Smart-Laundry-Wep-App/FRONTEND-WEBSITE' },
      { label: 'Backend API Repo', url: 'https://github.com/Smart-Laundry-Wep-App/BACKEND-MOBILE' }
    ]
  },
  {
    id: 'iot-goes-to-school',
    title: 'IoT Goes to School — SMAN 1 Lawang',
    category: 'Graphic Design & Event Branding',
    filter: 'design',
    year: '2026',
    image: '/assets/images/work-graphic-branding.webp',
    shortDesc:
      'Event identity, banners, sticker packs, and live social media report frames crafted by combining standalone HTML/SVG graphics with Canva production.',
    fullDesc:
      'Developed a unified visual kit for the IoT UB outreach program at SMAN 1 Lawang. Combined precision vector layouts built in HTML/SVG with Canva workflows to produce event banners, collectible sticker packs, and social media live-report templates aligned with IoT UB typography and visual standards.',
    tags: ['Graphic Design', 'HTML/SVG Vectors', 'Canva', 'Event Identity'],
    links: []
  },
  {
    id: 'aston-jember-multimedia',
    title: 'Hospitality Campaigns & Video Reels',
    category: 'Motion Graphics & Video Editing',
    filter: 'motion',
    year: 'Internship',
    image: '/assets/images/work-motion-video.webp',
    shortDesc:
      'Promotional graphic design collateral and edited marketing video content produced for the Sales & Marketing division at Aston Jember Hotel & Conference Center.',
    fullDesc:
      'Created during a six-month multimedia internship inside the Sales & Marketing division at Aston Jember Hotel & Conference Center. Focused on designing hospitality promotional graphics and editing engaging video reels tailored for commercial campaigns and digital channels.',
    tags: ['Video Editing', 'Motion Graphics', 'Graphic Design', 'Hospitality Marketing'],
    links: []
  },
  {
    id: 'smoke-detector-app',
    title: 'Smoke Detector Android Interface',
    category: 'UI/UX Design & Mobile Motion',
    filter: 'product',
    year: '2026',
    image: '/assets/images/work-uiux-systems.webp',
    shortDesc:
      'Android mobile application interface and custom animated loading-screen transitions built in Kodular for real-time smoke detection monitoring.',
    fullDesc:
      'Designed and assembled a focused Android monitoring interface in Kodular featuring clean sensor status hierarchy, alert clarity, and custom loading-screen transitions engineered for smooth perceived responsiveness.',
    tags: ['UI/UX Design', 'Kodular', 'Mobile Transitions', 'IoT Interface'],
    links: []
  },
  {
    id: 'dermasense-prototype',
    title: 'Dermasense IoT Prototype & Documentation',
    category: 'IoT Systems & Technical Design',
    filter: 'design',
    year: '2026',
    image: '/assets/images/hero-studio.webp',
    shortDesc:
      'Hardware prototype and structured Bahasa Indonesia scientific documentation developed for IoT UB Open Recruitment.',
    fullDesc:
      'Collaborated on building the Dermasense hardware prototype for IoT UB Open Recruitment and co-authored its accompanying scientific article, focusing on problem framing, technical clarity, and structured presentation.',
    tags: ['IoT UB', 'Hardware Prototyping', 'Technical Writing'],
    links: []
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    badge: '6-Month Internship',
    division: 'Sales & Marketing Division',
    role: 'Multimedia Intern — Graphic Design & Video Editing',
    org: 'Aston Jember Hotel & Conference Center',
    desc: 'Completed a six-month multimedia internship inside the Sales & Marketing division, producing promotional graphic design assets, hospitality campaign visuals, and edited marketing videos aligned with brand standards.',
    featured: true
  },
  {
    badge: 'Active Role',
    division: 'Organization & Mentorship',
    role: 'Member, Designer & Freshman Project Mentor',
    org: 'IoT UB — Internet of Things Universitas Brawijaya',
    desc: 'Contribute across hardware prototyping (Dermasense), event branding and live social frames (IoT Goes to School at SMAN 1 Lawang), and mentoring incoming freshmen on structuring academic and engineering project documentation.'
  },
  {
    badge: 'Ongoing',
    division: 'Higher Education',
    role: 'Undergraduate Studies — Engineering & Digital Technology',
    org: 'Universitas Brawijaya, Malang',
    desc: 'Building a strong technical foundation in systems, digital logic, signals, and software engineering while applying creative direction to collaborative project-based learning (PBL) products.'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: '/assets/images/hero-studio.webp',
    alt: 'Studio cinema lens and lime prism study',
    shortCaption: '01 · Studio Optics',
    fullCaption: '01 · Studio Optics & Electric Lime Prism Study',
    tileClass: 'gt-1',
    parallax: '-0.04'
  },
  {
    src: '/assets/images/work-smart-laundry.webp',
    alt: 'Smart Laundry mobile and web interface mockup composition',
    shortCaption: '02 · Smart Laundry Ecosystem',
    fullCaption: '02 · SCA Smart Laundry — Multi-Platform Interface Study',
    tileClass: 'gt-2',
    parallax: '0.05'
  },
  {
    src: '/assets/images/work-graphic-branding.webp',
    alt: 'Layered uncoated editorial posters with lime foil accents',
    shortCaption: '03 · Print & Event Identity',
    fullCaption: '03 · Print, Poster & Event Visual Direction',
    tileClass: 'gt-3',
    parallax: '-0.03'
  },
  {
    src: '/assets/images/work-motion-video.webp',
    alt: 'Cinema lens macro with electric lime light streak',
    shortCaption: '04 · Motion & Cinema',
    fullCaption: '04 · Motion Graphics & Cinema Lighting Study',
    tileClass: 'gt-4',
    parallax: '0.06'
  },
  {
    src: '/assets/images/work-uiux-systems.webp',
    alt: 'Design studio overhead flat-lay with grid blocks and paper',
    shortCaption: '05 · Grid & UI Systems',
    fullCaption: '05 · Grid Architecture & Tactile UI Systems',
    tileClass: 'gt-5',
    parallax: '-0.04'
  },
  {
    src: '/assets/images/experience-hospitality.webp',
    alt: 'Contemporary hotel atrium sunlight study',
    shortCaption: '06 · Hospitality Space',
    fullCaption: '06 · Contemporary Hospitality Architecture Study',
    tileClass: 'gt-6',
    parallax: '0.04'
  }
];
