import type { TimelineItem } from '@/types/portfolio';

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'uaf-education',
    category: 'Education',
    status: 'Verified',
    period: 'Graduation Completed · Date Editable',
    title: 'University Studies — Degree / Program [Editable]',
    organization: 'University of Agriculture Faisalabad (UAF)',
    location: 'Faisalabad, Pakistan',
    description:
      'Verified UAF affiliation through the UG-1 Form Management System context; graduation completed (self-reported). Exact degree title and dates can be updated directly in src/data/experience.ts once synced.',
    tags: ['UAF', 'Software Engineering Context', 'Verified Institution'],
    tone: 'cyan',
  },
  {
    id: 'ug1-milestone',
    category: 'Project Milestone',
    status: 'Verified',
    period: 'GitHub Repository · UAF Context',
    title: 'UG-1 Form Management System',
    organization: 'FastAPI · MySQL 8.0+ · Barcode Pipeline',
    location: 'Faisalabad, Pakistan',
    description:
      'Designed and built an institutional enrollment form system featuring barcode-based student identification (python-barcode, pyzbar), fee status tracking, JWT/bcrypt RBAC, and automated Excel reporting.',
    tags: ['Python', 'FastAPI', 'SQLAlchemy', 'MySQL', 'JWT', 'openpyxl'],
    tone: 'amber',
  },
  {
    id: 'ai-career-coach-milestone',
    category: 'Project Milestone',
    status: 'Verified',
    period: 'GitHub Repository · Full-Stack AI',
    title: 'AI-Career-Coach Platform',
    organization: 'Next.js 16 · PostgreSQL · Prisma · Gemini',
    location: 'Full-Stack & Generative AI',
    description:
      'Built an end-to-end AI career tool integrating Clerk auth, PostgreSQL with Prisma (@prisma/adapter-pg), Google GenAI SDKs, Zod validation, and Inngest background workflows for ATS scoring and career insights.',
    tags: ['Next.js 16', 'React 18', 'PostgreSQL', 'Prisma', 'Clerk', '@google/genai', 'Inngest'],
    tone: 'violet',
  },
  {
    id: 'piaic-milestone',
    category: 'Project Milestone',
    status: 'Verified',
    period: 'Public GitHub Coursework',
    title: 'PIAIC TypeScript & Next.js Quarters',
    organization: 'PIAIC-typescript-Q1 & PIAIC-next.js-Q2',
    location: 'Public Repositories',
    description:
      'Published structured TypeScript fundamentals (Q1) and Next.js App Router exercises (Q2) on GitHub as foundational building blocks for full-stack TypeScript development.',
    tags: ['TypeScript', 'Next.js', 'GitHub'],
    tone: 'cyan',
  },
  {
    id: 'experience-placeholder',
    category: 'Experience',
    status: 'Pending LinkedIn Sync',
    period: 'Ready for Verification',
    title: 'Work Experience & Roles [Add Verified History]',
    organization: 'LinkedIn Profile Sync Pending (HTTP 429 during audit)',
    location: 'linkedin.com/in/m-waleed-ahmad',
    description:
      'External LinkedIn details were unavailable during profile audit and are intentionally left unfabricated. Update this slot in src/data/experience.ts with verified companies, roles, dates, and outcomes.',
    tags: ['Editable Slot', 'No Fabricated Claims'],
    tone: 'magenta',
  },
];
