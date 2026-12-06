import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    linkedLayer: 'systems',
    accentColor: '#60A5FA',
    context: 'Core languages used across systems software, automation, and AI application development.',
    items: [
      { name: 'C++', detail: 'Systems & telecommunications software implementation' },
      { name: 'Python', detail: 'Scripting, tooling, automation & AI API workflows' },
    ],
  },
  {
    id: 'computer-science',
    title: 'Computer Science',
    linkedLayer: 'foundations',
    accentColor: '#7C90AB',
    context: 'Academic and practical foundations from a B.Tech in Information Science and Engineering.',
    items: [
      { name: 'Data Structures & Algorithms', detail: 'Problem decomposition & algorithmic efficiency' },
      { name: 'Object-Oriented Programming', detail: 'Modular abstractions & maintainable architectures' },
      { name: 'Operating Systems', detail: 'Processes, memory management & concurrency concepts' },
      { name: 'DBMS', detail: 'Relational modeling, indexing & data integrity' },
    ],
  },
  {
    id: 'telecommunications',
    title: 'Telecommunications',
    linkedLayer: 'connectivity',
    accentColor: '#22D3EE',
    context: 'Industry experience building wireless network transport software at Nokia.',
    items: [
      { name: '5G', detail: 'Next-generation cellular network software development' },
      { name: '4G LTE', detail: 'Production LTE telecom software & transport workflows' },
      { name: 'Wireless Protocols', detail: 'Layer 2 transport components & protocol behavior' },
      { name: 'Mobile Networking', detail: 'End-to-end network architecture & AI-RAN exposure' },
    ],
  },
  {
    id: 'systems-infra',
    title: 'Systems & Infrastructure',
    linkedLayer: 'systems',
    accentColor: '#60A5FA',
    context: 'Runtime environments, containerization, and continuous integration workflows.',
    items: [
      { name: 'Linux', detail: 'Primary systems development & runtime environment' },
      { name: 'Kubernetes', detail: 'Container orchestration & cloud-native deployment' },
      { name: 'Docker', detail: 'Reproducible builds & containerized environments' },
      { name: 'Jenkins', detail: 'Automated build, verification & delivery jobs' },
      { name: 'CI/CD', detail: 'Continuous integration & reliable release pipelines' },
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    linkedLayer: 'application',
    accentColor: '#A78BFA',
    context: 'Applied generative AI exploration and user-facing software integration.',
    items: [
      { name: 'AI Integration', detail: 'Embedding LLM capabilities into software workflows' },
      { name: 'Google Gemini API', detail: 'Hands-on application development with Gemini models' },
      { name: 'AI-Powered Applications', detail: 'Building practical tools such as Cover Letter Generator' },
    ],
  },
];
