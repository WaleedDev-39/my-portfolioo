export type AccentTone = 'cyan' | 'violet' | 'magenta' | 'amber';

export interface ProfileData {
  identity: {
    fullName: string;
    displayName: string;
    shortTag: string;
    primaryRole: string;
    headline: string;
    location: {
      city: string;
      country: string;
      timezone: string;
    };
    availabilityNote: string;
  };
  links: {
    github: string;
    githubHandle: string;
    linkedin: string;
    linkedinHandle: string;
    email: string;
  };
  images: {
    heroCutout: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    aboutPortrait: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    formalPortrait: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
  };
  hero: {
    eyebrow: string;
    intro: string;
    codeFragments: string[];
    telemetry: Array<{
      label: string;
      value: string;
      tone: AccentTone;
    }>;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    philosophy: {
      label: string;
      statement: string;
    };
    metadata: Array<{
      key: string;
      value: string;
      status?: 'verified' | 'self-reported' | 'pending';
    }>;
  };
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export interface ExpertiseDomain {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tone: AccentTone;
  description: string;
  capabilities: string[];
  stack: string[];
}

export interface ProjectEntry {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  tone: AccentTone;
  contextBadge: string;
  overview: string;
  problem: string;
  contribution: string;
  architecture: string[];
  features: string[];
  stack: {
    category: string;
    items: string[];
  }[];
  links: {
    github: string;
    liveDemo: string | null;
  };
  visualPreview: {
    motif: 'ug1-barcode' | 'ai-career-coach' | 'piaic-foundations';
    caption: string;
    codeSnippet: string;
  };
}

export interface TechCategory {
  id: string;
  index: string;
  label: string;
  tone: AccentTone;
  items: Array<{
    name: string;
    note?: string;
  }>;
}

export interface EngineeringNode {
  id: string;
  step: string;
  title: string;
  summary: string;
  evidence: string;
  tone: AccentTone;
  practices: string[];
}

export interface TimelineItem {
  id: string;
  category: 'Education' | 'Project Milestone' | 'Experience';
  status: 'Verified' | 'Self-Reported' | 'Pending LinkedIn Sync';
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  tags: string[];
  tone: AccentTone;
}
