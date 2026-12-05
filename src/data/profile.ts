import type { ProfileData } from '@/types/portfolio';

export const PROFILE: ProfileData = {
  identity: {
    fullName: 'Mohammad Waleed Ahmad',
    displayName: 'Waleed Ahmad',
    shortTag: 'WALEED.DEV // SYS_01',
    primaryRole: 'Full-Stack Developer',
    headline:
      'Full-Stack Developer | React/Next.js | Node/Express | MySQL/PostgreSQL | FastAPI | Generative & Agentic AI',
    location: {
      city: 'Faisalabad',
      country: 'Pakistan',
      timezone: 'UTC+05:00',
    },
    availabilityNote: 'Faisalabad, PK • UTC+05:00',
  },
  links: {
    github: 'https://github.com/WaleedDev-39',
    githubHandle: 'WaleedDev-39',
    linkedin: 'https://www.linkedin.com/in/m-waleed-ahmad',
    linkedinHandle: 'in/m-waleed-ahmad',
    email: 'm.waleed.a.03@gmail.com',
  },
  // Replace images cleanly in public/images/profile/ without touching components
  images: {
    heroCutout: {
      src: '/images/profile/hero-portrait-cutout.png',
      alt: 'Mohammad Waleed Ahmad — transparent cutout portrait',
      width: 720,
      height: 705,
    },
    aboutPortrait: {
      src: '/images/profile/about-portrait.jpg',
      alt: 'Mohammad Waleed Ahmad in casual textured button-down shirt',
      width: 1200,
      height: 1600,
    },
    formalPortrait: {
      src: '/images/profile/formal-portrait.jpg',
      alt: 'Mohammad Waleed Ahmad in formal dark three-piece suit',
      width: 1015,
      height: 1280,
    },
  },
  hero: {
    eyebrow: '00 // DIGITAL ARCHITECTURE × APPLIED AI',
    intro:
      'Full-Stack Developer focused on modern web engineering—architecting end-to-end applications across React, Next.js, Node.js, FastAPI, relational databases, and Generative & Agentic AI systems.',
    codeFragments: [
      'stack: ["React", "Next.js", "Node", "FastAPI"]',
      'db: ["MySQL 8.0+", "PostgreSQL", "Prisma"]',
      'ai: ["@google/genai", "Agentic Workflows"]',
    ],
    telemetry: [
      { label: 'PRIMARY_FOCUS', value: 'Full-Stack × GenAI', tone: 'cyan' },
      { label: 'BASE_NODE', value: 'Faisalabad · UTC+5', tone: 'violet' },
      { label: 'EDUCATION', value: 'UAF Alumni (Complete)', tone: 'amber' },
    ],
  },
  about: {
    eyebrow: '02 // IDENTITY & BACKGROUND',
    heading: 'Engineering reliable web platforms with an AI-native edge.',
    paragraphs: [
      'I am Mohammad Waleed Ahmad (publicly Waleed Ahmad), a Full-Stack Developer based in Faisalabad, Pakistan, building modern web software that bridges structured relational backends with interactive frontends.',
      'My core engineering stack spans React.js, Next.js, Tailwind CSS, Node.js, Express.js, Python, FastAPI, MySQL, and PostgreSQL/Prisma—paired with practical Generative AI and Agentic AI integrations using Google GenAI SDKs.',
      'From building university enrollment automation with barcode pipelines and role-based access control at the University of Agriculture Faisalabad (UAF) to crafting AI-assisted career platforms powered by Next.js, PostgreSQL, and Gemini models, I focus on clean architecture and tangible utility.',
    ],
    philosophy: {
      label: 'ENGINEERING_PRINCIPLE',
      statement:
        'Ground every AI capability in deterministic data models, typed validation, and clear user ergonomics.',
    },
    metadata: [
      { key: 'FULL_NAME', value: 'Mohammad Waleed Ahmad', status: 'self-reported' },
      { key: 'GITHUB_HANDLE', value: '@WaleedDev-39', status: 'verified' },
      { key: 'INSTITUTION', value: 'University of Agriculture Faisalabad (UAF)', status: 'verified' },
      { key: 'GRADUATION', value: 'Completed (Date editable in profile)', status: 'self-reported' },
      { key: 'TIMEZONE', value: 'UTC +05:00 (PKT)', status: 'verified' },
    ],
  },
};
