export type NavSectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'learning'
  | 'contact';

export type NetworkLayerId =
  | 'application'
  | 'connectivity'
  | 'systems'
  | 'foundations';

export interface PacketSegmentSpec {
  id: NavSectionId;
  headerCode: string;
  label: string;
  shortLabel: string;
  summary: string;
  color: string;
}

export interface SchoolingItem {
  id: string;
  level: string;
  title: string;
  institution: string;
  period: string;
  note: string;
  isPlaceholder?: boolean;
}

export interface PersonalInterestItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  accentColor: string;
  isPlaceholder?: boolean;
}

export interface PortraitPhotoItem {
  id: string;
  index: string;
  label: string;
  caption: string;
  location: string;
  accentColor: string;
  src?: string;
  alt: string;
  objectPosition?: string;
}

export interface NetworkNodeSpec {
  id: string;
  position: [number, number, number];
  isHub?: boolean;
  label: string;
  scale?: number;
}

export interface NetworkLayerSpec {
  id: NetworkLayerId;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  color: string;
  glowColor: string;
  elevation: number;
  targetSection: Exclude<NavSectionId, 'home' | 'contact' | 'learning'>;
  actionLabel: string;
  technologies: string[];
  nodes: NetworkNodeSpec[];
  internalEdges: [number, number][];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface VerticalLinkSpec {
  fromLayer: NetworkLayerId;
  fromNodeIndex: number;
  toLayer: NetworkLayerId;
  toNodeIndex: number;
  color: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  summary: string;
  focusAreas: string[];
  highlights: {
    text: string;
    isPlaceholder?: boolean;
  }[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'ai' | 'systems' | 'web';
  categoryLabel: string;
  statusNote: string;
  summary: string;
  architectureNote: string;
  technologies: string[];
  image?: string;
  imageAlt: string;
  accentColor: string;
  featured?: boolean;
  isPlaceholder?: boolean;
  githubUrl?: string;
  githubLabel: string;
  demoUrl?: string;
  demoLabel?: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  linkedLayer: NetworkLayerId;
  accentColor: string;
  context: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  accent: string;
}

export interface LearningTopic {
  id: string;
  index: string;
  title: string;
  domain: string;
  summary: string;
  focusPoints: string[];
  accentColor: string;
}

export interface AccomplishmentItem {
  id: string;
  metric: string;
  title: string;
  detail: string;
  url?: string;
  accentColor: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  summary: string;
  url: string;
  accentColor: string;
}
