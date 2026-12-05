import type { EngineeringNode } from '@/types/portfolio';

export const ENGINEERING_NODES: EngineeringNode[] = [
  {
    id: 'architecture',
    step: 'NODE_01',
    title: 'Modular System Architecture',
    summary:
      'Clear separation between presentation components, typed domain schemas, and backend/database layers.',
    evidence: 'Applied across Next.js App Router (AI-Career-Coach) and FastAPI modular routers (UG-1).',
    tone: 'cyan',
    practices: ['Domain-driven data models', 'Reusable UI primitives', 'Explicit API contracts'],
  },
  {
    id: 'data-modeling',
    step: 'NODE_02',
    title: 'Relational Data & Validation',
    summary:
      'Strong relational schemas paired with runtime validation so user inputs and AI responses stay predictable.',
    evidence: 'PostgreSQL + Prisma + Zod in AI-Career-Coach; MySQL 8.0+ + SQLAlchemy in UG-1.',
    tone: 'amber',
    practices: ['Prisma & SQLAlchemy schemas', 'Zod payload validation', 'Structured CSV/Excel ETL'],
  },
  {
    id: 'security-rbac',
    step: 'NODE_03',
    title: 'Authentication & Role Access',
    summary:
      'Protecting endpoints and institutional workflows through verified identity providers and hashed credentials.',
    evidence: 'JWT + bcrypt RBAC (Admin/Staff/Faculty) in UG-1; Clerk session protection in AI-Career-Coach.',
    tone: 'violet',
    practices: ['Role-based access control', 'bcrypt credential hashing', 'Scoped route protection'],
  },
  {
    id: 'ai-orchestration',
    step: 'NODE_04',
    title: 'Async AI & Workflow Pipelines',
    summary:
      'Offloading heavy generative analysis and industry trend updates to background jobs so user interaction remains snappy.',
    evidence: 'Inngest background workflows + Google Gemini SDKs powering ATS feedback & market insights.',
    tone: 'magenta',
    practices: ['Event-driven background jobs', 'Structured LLM outputs', 'Non-blocking UI updates'],
  },
];
