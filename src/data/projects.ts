import type { ProjectEntry } from '@/types/portfolio';

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'ug-1-form-management-system',
    index: '01',
    title: 'UG-1 Form Management System',
    subtitle: 'University Workflow Automation & Barcode Enrollment Platform',
    domain: 'UAF Context · Academic Operations',
    tone: 'cyan',
    contextBadge: 'FASTAPI + MYSQL 8.0+ // RBAC',
    overview:
      'A web-based enrollment management system built for University of Agriculture Faisalabad (UAF) UG-1 form processing—combining barcode student identification, fee status tracking, and bulk Excel reporting.',
    problem:
      'Manual paper UG-1 enrollment verification creates bottlenecks across administrative, staff, and faculty touchpoints when tracking student fee clearance and exporting consolidated records.',
    contribution:
      'Architected and implemented the FastAPI + SQLAlchemy + MySQL backend, JWT/bcrypt role-based access layer, automated barcode generation/decoding pipeline, bulk spreadsheet ingestion, and vanilla HTML/CSS/JS frontend.',
    architecture: [
      'FastAPI REST service layer with SQLAlchemy ORM connected to MySQL 8.0+ relational tables',
      'Role-Based Access Control (Admin / Staff / Faculty) secured with JWT tokens and bcrypt password hashing',
      'Automated barcode generation (python-barcode) and optical decoding pipeline (pyzbar)',
      'Bulk Excel/CSV student record import and formatted workbook export via pandas and openpyxl',
    ],
    features: [
      'Barcode-based student identification & instant form lookup',
      'Fee status tracking and role-gated administrative updates',
      'Bulk Excel/CSV import and automated report generation',
      'Multi-role JWT authentication (Admin, Staff, Faculty)',
    ],
    stack: [
      { category: 'Backend', items: ['Python 3.10+', 'FastAPI', 'SQLAlchemy'] },
      { category: 'Database', items: ['MySQL 8.0+'] },
      { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript'] },
      { category: 'Security & Auth', items: ['JWT', 'bcrypt'] },
      { category: 'Barcode & Data', items: ['python-barcode', 'pyzbar', 'pandas', 'openpyxl'] },
    ],
    links: {
      github: 'https://github.com/WaleedDev-39',
      liveDemo: null,
    },
    visualPreview: {
      motif: 'ug1-barcode',
      caption: 'Barcode identification pipeline & MySQL enrollment ledger',
      codeSnippet: `POST /api/v1/ug1/scan
-> pyzbar.decode(frame)
-> verify_rbac(role=["Admin","Staff","Faculty"])
-> export_xlsx(openpyxl, pandas)`,
    },
  },
  {
    slug: 'ai-career-coach',
    index: '02',
    title: 'AI-Career-Coach',
    subtitle: 'Full-Stack Generative AI Career & Assessment Suite',
    domain: 'Generative AI · Career Intelligence',
    tone: 'violet',
    contextBadge: 'NEXT.JS 16 + PRISMA + GEMINI',
    overview:
      'An AI-powered career companion built with Next.js, PostgreSQL, Clerk, and Google Gemini libraries—supporting Markdown resume management with ATS scoring, cover letter generation, interactive quizzes, and industry insights.',
    problem:
      'Job seekers often lack structured, data-backed feedback on how their resume aligns with ATS criteria, targeted cover letters, and up-to-date industry salary and skill trends.',
    contribution:
      'Engineered the full-stack Next.js + React architecture, Prisma PostgreSQL schema (with @prisma/adapter-pg), Clerk authentication, Google GenAI integration, Zod validation, and Inngest background workflows.',
    architecture: [
      'Next.js 16 & React 18 full-stack application with Clerk user authentication',
      'PostgreSQL database modeled via Prisma ORM (@prisma/client + @prisma/adapter-pg + pg driver)',
      'Generative AI pipelines powered by @google/genai and @google/generative-ai SDKs',
      'Background industry-insight workflows orchestrated via Inngest and validated with Zod',
    ],
    features: [
      'Markdown resume storage with ATS score and structured AI feedback',
      'Context-aware cover letter generation and persistence',
      'Interactive technical assessments/quizzes with improvement tips',
      'Automated industry insights covering salary ranges and role trends',
    ],
    stack: [
      { category: 'Web & UI', items: ['Next.js 16', 'React 18', 'Tailwind CSS'] },
      { category: 'Database & ORM', items: ['PostgreSQL', 'Prisma', '@prisma/adapter-pg', 'pg'] },
      { category: 'Generative AI', items: ['@google/genai', '@google/generative-ai'] },
      { category: 'Auth, Workflow & Validation', items: ['Clerk', 'Inngest', 'Zod'] },
    ],
    links: {
      github: 'https://github.com/WaleedDev-39',
      liveDemo: null,
    },
    visualPreview: {
      motif: 'ai-career-coach',
      caption: 'Prisma relational schema + Gemini ATS evaluation & Inngest jobs',
      codeSnippet: `model Resume {
  content   String   // Markdown
  atsScore  Float?
  feedback  String?
}
// Gemini -> Zod -> PostgreSQL`,
    },
  },
  {
    slug: 'piaic-engineering-foundations',
    index: '03',
    title: 'PIAIC Web & TypeScript Foundations',
    subtitle: 'Public Coursework & Modern App Router Exercises',
    domain: 'Public GitHub · TypeScript & Next.js',
    tone: 'amber',
    contextBadge: 'PIAIC-Q1 / PIAIC-Q2 REPOS',
    overview:
      'Public learning and foundational engineering repositories (`PIAIC-typescript-Q1` and `PIAIC-next.js-Q2`) demonstrating structured progression through strict TypeScript and Next.js application architecture.',
    problem:
      'Building reliable production systems requires disciplined mastery of static typing, modular component boundaries, and Next.js routing fundamentals before scaling to AI and full-stack workloads.',
    contribution:
      'Completed and published structured TypeScript Q1 problem sets and Next.js Q2 application scaffolds on GitHub.',
    architecture: [
      'Strict TypeScript exercises in PIAIC-typescript-Q1 covering types, interfaces, and logic',
      'Next.js folder structure & TypeScript routing conventions in PIAIC-next.js-Q2',
    ],
    features: [
      'Typed TypeScript problem-solving modules (Quarter 1)',
      'Next.js + TypeScript structured project architecture (Quarter 2)',
    ],
    stack: [
      { category: 'Languages & Frameworks', items: ['TypeScript', 'Next.js', 'React'] },
      { category: 'Repositories', items: ['PIAIC-typescript-Q1', 'PIAIC-next.js-Q2'] },
    ],
    links: {
      github: 'https://github.com/WaleedDev-39',
      liveDemo: null,
    },
    visualPreview: {
      motif: 'piaic-foundations',
      caption: 'TypeScript Q1 & Next.js Q2 foundational modules',
      codeSnippet: `repos/
├── PIAIC-typescript-Q1/
└── PIAIC-next.js-Q2/
    └── src/app/page.tsx`,
    },
  },
];
