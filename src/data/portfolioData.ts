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

export interface ExperienceSlide {
  image: string;
  imageAlt: string;
  captionTitle: string;
  captionSub: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
}

export interface ExperienceItem {
  badge: string;
  division: string;
  role: string;
  org: string;
  desc: string;
  image: string;
  imageAlt: string;
  captionTitle: string;
  captionSub: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  slides?: ExperienceSlide[];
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
    ]
  },
  {
    id: 'Graphic design',
    title: 'Design is my passion',
    category: 'Graphic Design & Branding',
    filter: 'design',
    year: '2026',
    image: '/assets/images/work-graphic-branding.webp',
    shortDesc:
      'Los Galacticos 1 | Real Madrid',
    fullDesc:
      'Graphic Design Project.',
    tags: ['Graphic Design', 'Vectors', 'Figma',],
    links: []
  },
  {
    id: 'aston-jember-internship',
    title: 'Hospitality Campaigns & Video Reels',
    category: 'Photography & Video Editing',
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
    id: 'SCA LAUNDRY MOBILE',
    title: 'my fisrt mobile apps project',
    category: 'UI/UX Design & Mobile Motion',
    filter: 'product',
    year: '2026',
    image: '/assets/images/work-uiux-systems.webp',
    shortDesc:
      'Mobile laundry application UI/UX exploring clean service discovery, multi-step order flows, and responsive screen transitions.',
    fullDesc:
      'Designed and built a focused mobile laundry application interface centered on clear service hierarchy, streamlined booking flows, payment clarity, and smooth screen transitions.',
    tags: ['UI/UX Design', 'Flutter', 'Mobile Interface', 'Motion Transitions'],
    links: []
  },
  {
    id: 'Software skills',
    title: 'just my additional skills',
    category: 'Editing',
    filter: 'design',
    year: '2026',
    image: '/assets/images/hero-studio.webp',
    shortDesc:
      'Software skills',
    fullDesc:
      'I could say that I have a pretty good grasp of video and photo editing software.',
    tags: ['After Effects, Photoshop, Premier Pro'],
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
    image: '/assets/images/experience-hospitality.webp',
    imageAlt: 'Team photo at Aston Jember Hotel & Conference Center during Sales & Marketing internship',
    captionTitle: 'Hospitality & Editorial Visual Production',
    captionSub: 'Aston Jember · Sales & Marketing',
    imageFit: 'cover',
    imagePosition: 'center center',
    featured: true
  },
  {
    badge: 'Active Role',
    division: 'Organization & Mentorship',
    role: 'Staff of Design and Decoration',
    org: 'PRIME UB — Petroleum Research & Innovation to Magnify Engineers',
    desc: 'PRIME UB (Petroleum Research & Innovation to Magnify Engineers) is the flagship annual national event organized by the Society of Petroleum Engineers Universitas Brawijaya Student Chapter (SPE UB SC). It brings together diploma (D3/D4) and undergraduate (S1) students across Indonesia to solve real-world challenges in the oil, gas, and energy sectors.',
    image: '/assets/images/experience-active-role.webp',
    imageAlt: 'PRIME 2027 Instagram feed and visual identity design portfolio preview',
    captionTitle: 'Event Branding & Social Visual Systems',
    captionSub: 'PRIME 2027 · Creative Design',
    imageFit: 'contain',
    imagePosition: 'center center'
  },
  {
    badge: 'Ongoing',
    division: 'Higher Education',
    role: 'Undergraduate Studies — Engineering & Digital Technology',
    org: 'Universitas Brawijaya, Malang',
    desc: 'Building a strong technical foundation in systems, digital logic, signals, and software engineering while applying creative direction to collaborative project-based learning (PBL) products.',
    image: '/assets/images/experience-ongoing-1.webp',
    imageAlt: 'Campus friends fisheye group photo in graffiti room',
    captionTitle: 'Community & Creative Crew',
    captionSub: 'Malang · Moment 01 / 06',
    imageFit: 'cover',
    imagePosition: 'center center',
    slides: [
      {
        image: '/assets/images/experience-ongoing-1.webp',
        imageAlt: 'Group fisheye portrait in colorful graffiti studio',
        captionTitle: 'Community & Creative Crew',
        captionSub: 'Malang · Moment 01 / 06',
        imageFit: 'cover',
        imagePosition: 'center center'
      },
      {
        image: '/assets/images/experience-ongoing-2.webp',
        imageAlt: 'Five Universitas Brawijaya students wearing alma mater blazers outdoors',
        captionTitle: 'Universitas Brawijaya Cohort',
        captionSub: 'Field & Campus · Moment 02 / 06',
        imageFit: 'cover',
        imagePosition: 'center center'
      },
      {
        image: '/assets/images/experience-ongoing-3.webp',
        imageAlt: 'Campus friends in Eid al-Adha attire at Universitas Brawijaya',
        captionTitle: 'Campus Eid Gathering',
        captionSub: 'Universitas Brawijaya · Moment 03 / 06',
        imageFit: 'cover',
        imagePosition: 'center center'
      },
      {
        image: '/assets/images/experience-ongoing-4.webp',
        imageAlt: 'Outdoor gathering with university friends',
        captionTitle: 'Weekend Gathering & Friends',
        captionSub: 'Malang · Moment 04 / 06',
        imageFit: 'cover',
        imagePosition: 'center center'
      },
      {
        image: '/assets/images/experience-ongoing-5.webp',
        imageAlt: 'Six campus friends relaxing together under shady campus trees',
        captionTitle: 'Between Lectures & Projects',
        captionSub: 'Universitas Brawijaya · Moment 05 / 06',
        imageFit: 'cover',
        imagePosition: 'center center'
      },
      {
        image: '/assets/images/experience-ongoing-6.webp',
        imageAlt: 'Studio group portrait of Universitas Brawijaya students in blazers',
        captionTitle: 'Studio Cohort Portrait',
        captionSub: 'Universitas Brawijaya · Moment 06 / 06',
        imageFit: 'cover',
        imagePosition: 'center 18%'
      }
    ]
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
