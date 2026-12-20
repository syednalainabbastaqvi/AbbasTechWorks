export type ProjectCategory = 'all' | 'web' | 'embedded' | 'pcb';

export interface SkillItem {
  name: string;
  scope: string;
  focus: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export type JourneyKind = 'experience' | 'education';

export interface JourneyEntry {
  id: string;
  kind: JourneyKind;
  role: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
}

export interface ContactProfile {
  email: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappUrl: string;
  whatsappLabel: string;
  whatsappDefaultMessage: string;
  whatsappQueryUrl: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  instagramUrl: string;
  instagramLabel: string;
  facebookUrl: string;
  facebookLabel: string;
}
