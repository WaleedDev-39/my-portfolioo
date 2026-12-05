import type { TechCategory } from '@/types/portfolio';

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'languages',
    index: '01',
    label: 'Languages',
    tone: 'cyan',
    items: [
      { name: 'TypeScript', note: 'Primary typed JS' },
      { name: 'JavaScript', note: 'ESNext / DOM' },
      { name: 'Python', note: '3.10+ / Backend & AI' },
      { name: 'SQL', note: 'MySQL & PostgreSQL' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    label: 'Frontend & UI',
    tone: 'cyan',
    items: [
      { name: 'React.js', note: 'React 18/19' },
      { name: 'Next.js', note: 'App Router / v16' },
      { name: 'Tailwind CSS', note: 'Profile & AI project stack' },
      { name: 'SCSS / CSS Modules', note: 'Design tokens' },
      { name: 'Vanilla HTML/CSS/JS' },
    ],
  },
  {
    id: 'backend',
    index: '03',
    label: 'Backend & Frameworks',
    tone: 'violet',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'FastAPI', note: 'Python REST APIs' },
      { name: 'SQLAlchemy', note: 'Python ORM' },
    ],
  },
  {
    id: 'databases',
    index: '04',
    label: 'Databases & ORMs',
    tone: 'amber',
    items: [
      { name: 'MySQL', note: '8.0+' },
      { name: 'PostgreSQL', note: 'pg driver' },
      { name: 'Prisma', note: '@prisma/client & adapter-pg' },
    ],
  },
  {
    id: 'ai',
    index: '05',
    label: 'Generative & Agentic AI',
    tone: 'magenta',
    items: [
      { name: 'Google GenAI SDK', note: '@google/genai' },
      { name: 'Google Generative AI', note: '@google/generative-ai' },
      { name: 'Generative AI', note: 'Python & JS pipelines' },
      { name: 'Agentic AI', note: 'Workflow orchestration' },
    ],
  },
  {
    id: 'security-tools',
    index: '06',
    label: 'Auth, Workflows & Data',
    tone: 'violet',
    items: [
      { name: 'JWT & bcrypt', note: 'RBAC security' },
      { name: 'Clerk', note: 'Managed auth' },
      { name: 'Inngest', note: 'Background workflows' },
      { name: 'Zod', note: 'Schema validation' },
      { name: 'pandas & openpyxl', note: 'Excel/CSV reporting' },
      { name: 'python-barcode & pyzbar', note: 'Optical IDs' },
    ],
  },
];
