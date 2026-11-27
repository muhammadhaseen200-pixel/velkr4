export interface PrincipleItem {
  number: string;
  title: string;
  statement: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  timeline: string;
  architectureNote: string;
  visualType: 'design' | 'development' | 'ecommerce' | 'experiences';
}

export interface ProcessStage {
  number: string;
  title: string;
  headline: string;
  description: string;
  outputs: string[];
  cadence: string;
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'CLARITY',
    statement: 'Every detail has a purpose.',
    detail:
      'We strip away visual noise and bloated navigation so visitors immediately understand what your business stands for and why it matters.',
  },
  {
    number: '02',
    title: 'CRAFT',
    statement: 'Quality in every interaction.',
    detail:
      'From micro-typography and spacing proportions to sub-200ms state transitions, every surface is tuned with precision.',
  },
  {
    number: '03',
    title: 'IMPACT',
    statement: 'Design that makes people remember.',
    detail:
      'Independent businesses deserve category-defining presence—distinctive digital architecture that separates you from template competitors.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-design',
    index: '01',
    title: 'WEBSITE DESIGN',
    summary: 'Premium, responsive websites with original visual identities.',
    description:
      'We craft bespoke digital flagships from first principles—combining editorial typography, intentional spatial hierarchy, and cohesive art direction tailored to your brand.',
    deliverables: [
      'Original visual language & design system',
      'Editorial typography & responsive grid architecture',
      'Interactive prototypes & motion specifications',
      'High-contrast accessibility & legibility calibration',
    ],
    timeline: '3–5 Weeks',
    architectureNote: 'Bespoke design systems & fluid viewport tokens',
    visualType: 'design',
  },
  {
    id: 'website-development',
    index: '02',
    title: 'WEBSITE DEVELOPMENT',
    summary: 'Fast, functional and modern digital experiences.',
    description:
      'Production-grade front-end and full-stack engineering built for speed, reliability, and effortless maintenance across every modern device and browser.',
    deliverables: [
      'Clean TypeScript & modern React architecture',
      'Performance budgets & sub-second initial paint',
      'Technical SEO, structured metadata & clean routing',
      'CMS integration & scalable component libraries',
    ],
    timeline: '4–6 Weeks',
    architectureNote: 'Modular React, TypeScript & edge-ready delivery',
    visualType: 'development',
  },
  {
    id: 'ecommerce',
    index: '03',
    title: 'E-COMMERCE',
    summary: 'Beautiful online stores designed around products and customers.',
    description:
      'Conversion-focused digital storefronts that treat every product like an exhibition piece while keeping discovery, variant selection, and checkout frictionless.',
    deliverables: [
      'Tactile product galleries & variant configurators',
      'Frictionless cart & streamlined checkout flows',
      'Inventory, payment & fulfillment integrations',
      'Mobile-first merchandising & editorial lookbooks',
    ],
    timeline: '5–8 Weeks',
    architectureNote: 'Headless storefront architecture & secure checkout',
    visualType: 'ecommerce',
  },
  {
    id: 'digital-experiences',
    index: '04',
    title: 'DIGITAL EXPERIENCES',
    summary: 'Interactive websites, animations and engaging interfaces.',
    description:
      'Atmospheric web experiences powered by real-time 3D graphics, choreographed scroll kinematics, and tactile micro-interactions that invite exploration.',
    deliverables: [
      'Real-time WebGL / Three.js 3D brand environments',
      'GPU-composited scroll & pointer choreography',
      'Interactive product showcases & brand narratives',
      'Hardware-adaptive rendering & reduced-motion fallbacks',
    ],
    timeline: '4–7 Weeks',
    architectureNote: 'WebGL PBR lighting, Motion & 60fps compositing',
    visualType: 'experiences',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'DISCOVER',
    headline: 'Understanding the business and its goals.',
    description:
      'We examine your market position, customer behavior, and commercial bottlenecks before opening a single design canvas—establishing clear success criteria and messaging hierarchy.',
    outputs: [
      'Stakeholder briefing & positioning audit',
      'Audience & conversion journey mapping',
      'Information architecture & content blueprint',
    ],
    cadence: 'Week 01',
  },
  {
    number: '02',
    title: 'DESIGN',
    headline: 'Creating the visual direction and experience.',
    description:
      'We build an original visual language—typography, spatial rhythm, lighting, and interaction choreography—validated through interactive prototypes across desktop and mobile viewports.',
    outputs: [
      'Art direction & bespoke design tokens',
      'High-fidelity desktop & mobile layouts',
      'Motion timing & interactive state prototypes',
    ],
    cadence: 'Weeks 02–03',
  },
  {
    number: '03',
    title: 'DEVELOP',
    headline: 'Building and testing the website.',
    description:
      'Clean, modular TypeScript and modern web standards come together with hardware-accelerated motion, strict accessibility compliance, and cross-browser verification.',
    outputs: [
      'Semantic, accessible React & TypeScript build',
      'Core Web Vitals & asset optimization',
      'Cross-device QA & interaction stress testing',
    ],
    cadence: 'Weeks 04–05',
  },
  {
    number: '04',
    title: 'DELIVER',
    headline: 'Launching and handing over the finished project.',
    description:
      'We orchestrate production deployment, domain & metadata verification, and clear team documentation so your business steps into launch day with total confidence.',
    outputs: [
      'Zero-downtime production launch & DNS checks',
      'SEO, OpenGraph & analytics verification',
      'Clean codebase handover & editing walkthrough',
    ],
    cadence: 'Week 06',
  },
];

export const WHY_VELKR_ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Custom-designed experiences',
    description:
      'Zero recycled themes or off-the-shelf templates. Every layout, typographic scale, and visual motif is engineered specifically for your brand.',
  },
  {
    number: '02',
    title: 'Mobile-first development',
    description:
      'Built from handheld ergonomics upward—ensuring crisp legibility, generous touch targets, and effortless navigation on every screen size.',
  },
  {
    number: '03',
    title: 'Modern interactive elements',
    description:
      'Purposeful 3D graphics, smooth GPU-composited transitions, and tactile hover states that elevate engagement without slowing users down.',
  },
  {
    number: '04',
    title: 'Clean and responsive layouts',
    description:
      'Disciplined spacing math, balanced grids, and structured visual hierarchy that adapt seamlessly from 375px phones to 4K studio displays.',
  },
  {
    number: '05',
    title: 'Performance-focused development',
    description:
      'Lean bundles, responsive imagery, and minimal layout shift engineered for fast load times and high search engine readiness.',
  },
  {
    number: '06',
    title: 'Seamless cross-browser compatibility and scalable architecture',
    description:
      'Modular TypeScript foundations verified across Safari, Chrome, Firefox, and Edge—ready to grow as your products, content, and traffic expand.',
  },
];
