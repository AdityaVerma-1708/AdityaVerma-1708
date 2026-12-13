import type { ProjectItem } from '../types/portfolio';
import coverLetterImg from '../assets/images/project_cover_letter_ai_1796563001968.jpg';
import geminiAppsImg from '../assets/images/project_gemini_apps_1796563001931.jpg';
import networkSystemsImg from '../assets/images/project_network_systems_1796563003335.jpg';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cover-letter-generator',
    title: 'AI-Powered Cover Letter Generator',
    category: 'ai',
    categoryLabel: 'AI Application',
    statusNote: 'Built with Google Gemini API',
    summary:
      'An AI-powered application that generates tailored, role-specific cover letters using the Google Gemini API by aligning a candidate profile with target job descriptions.',
    architectureNote:
      'Designed around structured prompt pipelines and clean user inputs so candidates can iterate quickly on tone, relevance, and clarity without repetitive boilerplate.',
    technologies: ['Google Gemini API', 'Python / Web Stack', 'AI Integration', 'Prompt Engineering'],
    image: coverLetterImg,
    imageAlt: 'Architectural visualization of luminous violet optical planes representing structured AI document generation',
    accentColor: '#E8924C',
    featured: true,
    githubPlaceholder: 'GitHub Repository — [Add Repository URL]',
    demoPlaceholder: 'Live Demo — [Add Deployment URL]',
    highlights: [
      'Integrates the Google Gemini API to synthesize tailored cover letters from structured candidate and role context.',
      'Focuses on clear, readable output formatting and rapid editing iteration.',
      '[Editable Placeholder: Add specific tech stack details, framework choices, or deployment notes.]',
    ],
  },
  {
    id: 'gemini-api-apps',
    title: 'Google Gemini API Applications',
    category: 'ai',
    categoryLabel: 'Applied AI',
    statusNote: 'Exploration & Prototypes',
    summary:
      'A collection of interactive AI-powered software prototypes exploring practical integrations of the Google Gemini API for everyday developer and productivity workflows.',
    architectureNote:
      'Built to experiment with reliable API orchestration, context handling, and clean interface design around generative AI capabilities.',
    technologies: ['Google Gemini API', 'Python', 'API Integration', 'Software Design'],
    image: geminiAppsImg,
    imageAlt: 'Isometric dark titanium modules and luminous crystal channels representing Gemini API software workflows',
    accentColor: '#5B9BF6',
    githubPlaceholder: 'GitHub Collection — [Add Repository URL]',
    demoPlaceholder: 'Live Preview — [Add Demo URL if available]',
    highlights: [
      'Explores practical software patterns for integrating large language models through the Google Gemini API.',
      'Emphasizes responsive interfaces and structured, dependable outputs.',
      '[Editable Placeholder: List specific Gemini-powered mini-applications or tools you want to highlight.]',
    ],
  },
  {
    id: 'systems-network-placeholder',
    title: 'Systems & Networking Project',
    category: 'systems',
    categoryLabel: 'Systems Placeholder',
    statusNote: 'Editable Project Slot',
    summary:
      'A dedicated showcase slot for a C++, Linux, or networking software project — ready to be populated with repository details, architectural notes, and documentation.',
    architectureNote:
      'Reserved for demonstrating systems-level engineering, protocol tooling, containerized deployment, or algorithmic problem solving.',
    technologies: ['C++', 'Linux', 'Docker', 'Networking Concepts'],
    image: networkSystemsImg,
    imageAlt: 'Isometric slate hexagonal routing nodes and cyan optical rings representing a systems networking project',
    accentColor: '#20BFA9',
    isPlaceholder: true,
    githubPlaceholder: 'GitHub Repository — [Add Repository URL]',
    highlights: [
      '[Editable Placeholder: Describe the problem statement and engineering motivation.]',
      '[Editable Placeholder: Detail the C++, Python, or Linux architecture and key design trade-offs.]',
      '[Editable Placeholder: Link to public repository or technical write-up when available.]',
    ],
  },
  {
    id: 'additional-software-placeholder',
    title: 'Additional Software Project',
    category: 'systems',
    categoryLabel: 'Software Placeholder',
    statusNote: 'Editable Project Slot',
    summary:
      'An extensible portfolio slot designed for upcoming software engineering, cloud-native, or AI-RAN exploration work without cluttering the layout.',
    architectureNote:
      'Update this entry directly inside the project data module with project title, summary, stack, and verified GitHub or live demo links.',
    technologies: ['Python', 'Kubernetes', 'CI/CD', 'Software Engineering'],
    imageAlt: 'Architectural diagram schematic for an additional software engineering project',
    accentColor: '#7CA398',
    isPlaceholder: true,
    githubPlaceholder: 'GitHub Repository — [Add Repository URL]',
    highlights: [
      '[Editable Placeholder: Add project overview and core technical components.]',
      '[Editable Placeholder: Add containerization, automation, or testing details.]',
    ],
  },
];
