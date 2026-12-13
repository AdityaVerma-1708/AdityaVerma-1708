import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    linkedLayer: 'systems',
    accentColor: '#60A5FA',
    context: 'Primary languages used across telecom software, DSA problem solving, and application projects.',
    items: [
      { name: 'C++', detail: 'Telecom Layer 2 systems, 300+ LeetCode solutions & 5★ HackerRank' },
      { name: 'C', detail: 'Low-level systems & embedded/telecom software foundations' },
      { name: 'Python', detail: 'Automation, Streamlit web apps & Google Gemini API workflows' },
      { name: 'Java & JavaScript', detail: 'Socket programming desktop apps & Chrome extension development' },
    ],
  },
  {
    id: 'computer-science',
    title: 'Core Computer Science',
    linkedLayer: 'foundations',
    accentColor: '#7CA398',
    context: 'Engineering fundamentals from B.M.S. Institute of Technology and Management (2021–2025).',
    items: [
      { name: 'Data Structures & Algorithms', detail: 'Certified (95% proficiency) · 300+ LeetCode · 2★ CodeChef' },
      { name: 'Object-Oriented Programming (OOP)', detail: 'Modular abstractions & maintainable architectures' },
      { name: 'Operating Systems', detail: 'Processes, concurrency, scheduling & memory fundamentals' },
      { name: 'Database Management Systems (DBMS)', detail: 'SQL & Relational Databases certified (96% score)' },
    ],
  },
  {
    id: 'telecommunications',
    title: 'Networking & Wireless Technologies',
    linkedLayer: 'connectivity',
    accentColor: '#2DD4BF',
    context: 'Production wireless telecommunications engineering at Nokia Solutions and Networks.',
    items: [
      { name: '5G & 4G LTE', detail: 'Feature development, stability & performance optimization' },
      { name: 'Layer 2 Transport Component', detail: 'Core development & maintenance for Nokia radio transport' },
      { name: 'Wireless Protocols & Mobile Networking', detail: 'Cellular architecture & end-to-end transport behavior' },
      { name: 'Computer Networks', detail: 'TCP/IP, socket programming & network diagnostics' },
    ],
  },
  {
    id: 'systems-infra',
    title: 'DevOps & Systems',
    linkedLayer: 'systems',
    accentColor: '#60A5FA',
    context: 'Production container administration, CI/CD release automation, and Linux debugging.',
    items: [
      { name: 'Linux (ctags, cscope)', detail: 'Primary development environment & large-codebase debugging' },
      { name: 'Kubernetes Administration', detail: 'Container orchestration & workload management' },
      { name: 'Docker & Helm', detail: 'Container packaging & Helm-based release workflows' },
      { name: 'Jenkins, Git & Coverity', detail: 'CRT pipelines, automated tagging & vulnerability remediation' },
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence & Applied Tools',
    linkedLayer: 'application',
    accentColor: '#F59E56',
    context: 'Bridging generative AI applications with emerging AI-RAN wireless initiatives.',
    items: [
      { name: 'AI-RAN Initiatives', detail: 'Integrating AI capabilities into Radio Access Networks at Nokia' },
      { name: 'Google Gemini API', detail: 'Powering CoverLetter-Generator (9.57s tailored generation)' },
      { name: 'Document & Web AI Tooling', detail: 'Streamlit, PyPDF2, FPDF & python-docx automation pipelines' },
    ],
  },
];
