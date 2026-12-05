import type { ExpertiseDomain } from '@/types/portfolio';

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'full-stack',
    index: '01',
    title: 'Full-Stack Development',
    subtitle: 'Modern Web Interfaces & Relational Backends',
    tone: 'cyan',
    description:
      'End-to-end delivery from responsive React and Next.js interfaces to typed REST APIs in Node.js/Express and Python/FastAPI backed by MySQL and PostgreSQL schemas.',
    capabilities: [
      'Component-driven UI engineering with React, Next.js App Router, HTML5/CSS3, and JavaScript/TypeScript',
      'REST API & ORM architecture with FastAPI + SQLAlchemy, Node.js + Express.js, and Prisma + pg adapter',
      'Authentication & role-based access control using JWT + bcrypt hashing and Clerk auth integration',
      'Structured Excel/CSV data pipelines, barcode generation/decoding, and automated reporting',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'FastAPI', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'generative-ai',
    index: '02',
    title: 'Generative AI Development',
    subtitle: 'Gemini SDK Integrations & Structured Intelligence',
    tone: 'violet',
    description:
      'Embedding Google GenAI and Gemini capabilities directly into production web applications for document analysis, structured content generation, and personalized user feedback.',
    capabilities: [
      'Application integration via @google/genai and @google/generative-ai SDKs',
      'AI-assisted Markdown resume evaluation, ATS scoring diagnostics, and tailored cover letter drafting',
      'Dynamic quiz/assessment generation paired with targeted improvement recommendations',
      'Schema-validated AI outputs enforced with Zod before database persistence',
    ],
    stack: ['Python', 'Google GenAI SDK', '@google/genai', 'Zod', 'Prisma', 'Next.js'],
  },
  {
    id: 'agentic-ai',
    index: '03',
    title: 'Agentic AI Development',
    subtitle: 'Event-Driven Workflows & Automated Orchestration',
    tone: 'magenta',
    description:
      'Designing background workflows and multi-step orchestration pipelines where autonomous jobs refresh domain insights, trigger evaluations, and connect external AI tooling.',
    capabilities: [
      'Asynchronous event-driven workflow orchestration powered by Inngest',
      'Automated periodic industry insights generation (salary ranges, demand trends, and skill signals)',
      'Tool-augmented AI flows pairing LLM reasoning with structured PostgreSQL persistence',
      'Modular separation between user-facing UI responsiveness and background AI execution',
    ],
    stack: ['Agentic Workflows', 'Inngest', 'Google GenAI', 'PostgreSQL', 'FastAPI', 'TypeScript'],
  },
];
