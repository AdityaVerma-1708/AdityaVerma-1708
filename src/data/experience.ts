import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'nokia-ase',
    role: 'Associate Software Engineer',
    company: 'Nokia Solutions and Networks',
    employmentType: 'Full-Time',
    period: '08/2025 — Present',
    location: 'Bengaluru, Karnataka, India',
    summary:
      'Contributing to the development and maintenance of Nokia’s 5G and 4G LTE Transport Component (Layer 2), implementing network features, and engaging in AI-RAN initiatives.',
    focusAreas: [
      '5G & 4G LTE Transport Component (Layer 2)',
      'Feature Development & Service Reliability',
      'AI-RAN (AI Radio Access Network) Initiatives',
    ],
    highlights: [
      {
        text: '5G & 4G LTE Development: Contributed to the development and maintenance of Nokia’s Transport Component (Layer 2), enhancing system performance, stability, and network efficiency.',
      },
      {
        text: 'Feature Development: Implemented and enhanced features for 5G and 4G LTE networks, improving user experience and service reliability.',
      },
      {
        text: 'AI-RAN Exposure: Engaged in AI-RAN (Artificial Intelligence Radio Access Network) initiatives, integrating AI capabilities into radio access networks to improve functionality.',
      },
      {
        text: 'Testing & Collaboration: Collaborating with cross-functional teams to analyze requirements, investigate technical issues, debug software, and ensure reliable feature delivery.',
      },
    ],
    technologies: [
      '5G',
      '4G LTE',
      'Layer 2 Transport',
      'AI-RAN',
      'C++',
      'C',
      'Python',
      'Linux',
      'Kubernetes',
      'Docker',
    ],
  },
  {
    id: 'nokia-intern',
    role: 'Software Engineer Intern',
    company: 'Nokia Solutions and Networks',
    employmentType: 'Internship',
    period: '08/2024 — 05/2025',
    location: 'Bengaluru, Karnataka, India',
    summary:
      'Managed CI/CD CRT pipelines and release automation, resolved Coverity security vulnerabilities, and worked hands-on with Kubernetes container management and Linux debugging tools.',
    focusAreas: [
      'CI/CD & CRT Pipeline Automation',
      'Security & Coverity Code Quality',
      'Kubernetes Administration & Linux Debugging',
    ],
    highlights: [
      {
        text: 'CI/CD & Automation: Managed CRT pipelines, automated tagging, and improved version control workflows using Jenkins, Helm, and Git.',
      },
      {
        text: 'Security & Code Quality: Resolved Coverity vulnerabilities to ensure secure, hardened, and stable production deployments.',
      },
      {
        text: 'Kubernetes & Linux: Worked on Kubernetes administration, container management, and low-level Linux codebase debugging with ctags and cscope.',
      },
    ],
    technologies: [
      'Jenkins',
      'Helm',
      'Git',
      'Coverity',
      'Kubernetes',
      'Docker',
      'Linux (ctags, cscope)',
      'CI/CD',
    ],
  },
];
