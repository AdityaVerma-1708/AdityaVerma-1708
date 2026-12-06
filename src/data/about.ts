import type {
  JourneyMilestone,
  LearningTopic,
  PacketSegmentSpec,
  PersonalInterestItem,
  SchoolingItem,
} from '../types/portfolio';

export const PACKET_SEGMENTS: PacketSegmentSpec[] = [
  {
    id: 'home',
    headerCode: 'H1',
    label: 'Introduction',
    shortLabel: 'Intro',
    summary: 'Identity & overview payload initialized',
    color: '#14B8A6',
  },
  {
    id: 'about',
    headerCode: 'H2',
    label: 'Education & Story',
    shortLabel: 'Education',
    summary: 'Schooling, B.Tech & personal interests',
    color: '#7D8DA3',
  },
  {
    id: 'experience',
    headerCode: 'H3',
    label: 'Experience',
    shortLabel: 'Nokia',
    summary: '5G / 4G LTE & Layer 2 transport work',
    color: '#14B8A6',
  },
  {
    id: 'projects',
    headerCode: 'H4',
    label: 'Projects',
    shortLabel: 'Projects',
    summary: 'Gemini API & software applications',
    color: '#F59E0B',
  },
  {
    id: 'skills',
    headerCode: 'H5',
    label: 'Skills',
    shortLabel: 'Skills',
    summary: 'C++, Python, Telecom, Infra & AI',
    color: '#3B82F6',
  },
  {
    id: 'learning',
    headerCode: 'H6',
    label: 'Exploration',
    shortLabel: 'Learning',
    summary: 'Ongoing learning & future curiosity',
    color: '#0D9488',
  },
  {
    id: 'contact',
    headerCode: 'TX',
    label: 'Connect',
    shortLabel: 'Connect',
    summary: 'Deliver packet & open social channels',
    color: '#F59E0B',
  },
];

export const PROFILE_INFO = {
  name: 'Aditya Verma',
  monogram: 'AV.',
  designation: 'Software Engineer',
  company: 'Nokia',
  identity: 'The Connected Engineer',
  tagline: 'Exploring the intersection of software, connectivity and intelligence.',
  heroLabel: 'Software Engineer · Nokia',
  heroHeading: 'Building software. Connecting networks. Exploring intelligence.',
  heroDescription:
    'Software Engineer working at the intersection of telecommunications, software engineering and artificial intelligence.',
  heroTags: ['5G / 4G LTE', 'C++', 'AI-RAN', 'Linux', 'AI Integration'],
  education: {
    degree: 'B.Tech in Information Science and Engineering',
    institution: '[University / College Name Placeholder]',
    period: '[Graduation Year Placeholder]',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Object-Oriented Programming',
      'Computer Networks',
    ],
  },
  contact: {
    email: 'aditya.verma@example.com',
    emailNote: 'Editable placeholder — replace with your personal email address',
    linkedinLabel: 'linkedin.com/in/[your-handle]',
    githubLabel: 'github.com/[your-username]',
    instagramLabel: 'instagram.com/[your-handle]',
    location: '[City / Location Placeholder]',
  },
};

export const SCHOOLING_TIMELINE: SchoolingItem[] = [
  {
    id: 'btech-degree',
    level: 'Highest Education',
    title: 'B.Tech in Information Science and Engineering',
    institution: '[College / University Name Placeholder]',
    period: '[Start Year — Graduation Year]',
    note: 'Core specialization in software systems, algorithms, operating systems, DBMS, and object-oriented design.',
  },
  {
    id: 'senior-secondary',
    level: 'Senior Secondary (Class XII)',
    title: 'Higher Secondary School — Science & Mathematics',
    institution: '[Senior Secondary School Name Placeholder]',
    period: '[Completion Year Placeholder]',
    note: '[Editable Placeholder: Add board, stream details, or notable school highlights when ready.]',
    isPlaceholder: true,
  },
  {
    id: 'high-school',
    level: 'Secondary School (Class X)',
    title: 'Secondary School Foundation',
    institution: '[High School Name Placeholder]',
    period: '[Completion Year Placeholder]',
    note: '[Editable Placeholder: Add early academic foundations, clubs, or formative interests.]',
    isPlaceholder: true,
  },
];

export const PERSONAL_INTERESTS: PersonalInterestItem[] = [
  {
    id: 'interest-tech',
    index: '01',
    title: 'Emerging Tech & Building Side Projects',
    category: 'Curiosity',
    description:
      'Experimenting with new AI APIs, developer workflows, and creative web interfaces outside day-to-day systems work.',
    accentColor: '#F59E0B',
  },
  {
    id: 'interest-personal-1',
    index: '02',
    title: '[Personal Interest Placeholder — e.g. Music, Fitness or Sports]',
    category: 'Beyond Engineering',
    description:
      '[Editable Placeholder: Share a hobby, sport, or routine that keeps you energized outside of engineering.]',
    accentColor: '#14B8A6',
    isPlaceholder: true,
  },
  {
    id: 'interest-personal-2',
    index: '03',
    title: '[Creative Outlet Placeholder — e.g. Travel, Photography or Reading]',
    category: 'Life & Perspective',
    description:
      '[Editable Placeholder: Add personal stories, places, books, or creative interests you want visitors to know you by.]',
    accentColor: '#3B82F6',
    isPlaceholder: true,
  },
];

export const CORE_PILLARS = [
  {
    index: '01',
    title: 'Software Engineering',
    accent: '#3B82F6',
    description:
      'Writing maintainable systems software in C++ and Python, working within Linux environments, containerized deployments, and automated CI/CD delivery pipelines.',
  },
  {
    index: '02',
    title: 'Telecommunications & Networking',
    accent: '#14B8A6',
    description:
      'Contributing to 5G and 4G LTE telecommunications software at Nokia, with primary involvement in transport component development at Layer 2 and exposure to AI-RAN features.',
  },
  {
    index: '03',
    title: 'Artificial Intelligence',
    accent: '#F59E0B',
    description:
      'Exploring practical AI integration by building applied tools powered by the Google Gemini API and following how intelligence integrates into modern network architectures.',
  },
];

export const JOURNEY_TIMELINE: JourneyMilestone[] = [
  {
    id: 'nokia-fulltime',
    period: '[Start Date] — Present',
    title: 'Software Engineer',
    organization: 'Nokia',
    description:
      'Developing telecommunications software across 5G and 4G LTE platforms, primarily focused on Layer 2 transport components with exposure to AI-RAN features.',
    accent: '#14B8A6',
  },
  {
    id: 'nokia-intern',
    period: '[Internship Dates]',
    title: 'Software Development Engineering Intern',
    organization: 'Nokia',
    description:
      'Transitioned academic computer science foundations into production telecom engineering workflows, Linux tooling, and CI/CD development practices.',
    accent: '#3B82F6',
  },
  {
    id: 'ai-exploration',
    period: 'Ongoing',
    title: 'Applied AI & Gemini API Exploration',
    organization: 'Independent Software Projects',
    description:
      'Designing and building practical AI-powered applications using the Google Gemini API, including an AI-powered Cover Letter Generator.',
    accent: '#F59E0B',
  },
  {
    id: 'btech',
    period: '[Graduation Year Placeholder]',
    title: 'B.Tech in Information Science and Engineering',
    organization: '[University / College Placeholder]',
    description:
      'Built strong fundamentals in data structures, algorithms, operating systems, DBMS, and object-oriented software engineering.',
    accent: '#7D8DA3',
  },
];

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: 'ai-ran',
    index: '01',
    title: 'AI-RAN & Intelligent Wireless Networks',
    domain: 'Telecom + AI',
    summary:
      'Studying how machine learning and intelligent control loops are being integrated into Radio Access Networks to optimize wireless transport and network adaptability.',
    focusPoints: [
      'AI-enabled radio resource orchestration concepts',
      'Data-driven transport efficiency in 5G-Advanced',
      'Interplay between deterministic telecom software and ML inference',
    ],
    accentColor: '#14B8A6',
  },
  {
    id: 'applied-ai',
    index: '02',
    title: 'Applied Generative AI & Gemini Ecosystems',
    domain: 'Artificial Intelligence',
    summary:
      'Experimenting with structured outputs, prompt reliability, and developer tooling built around the Google Gemini API to turn language models into dependable everyday software.',
    focusPoints: [
      'Structured generation workflows with the Gemini API',
      'Context-aware assistant interfaces & document tools',
      'Evaluating latency, reliability, and clean API integration',
    ],
    accentColor: '#F59E0B',
  },
  {
    id: 'cloud-native-systems',
    index: '03',
    title: 'Cloud-Native Systems & Container Orchestration',
    domain: 'Systems & Infrastructure',
    summary:
      'Deepening practical fluency with Kubernetes, Docker, Linux internals, and Jenkins CI/CD workflows that power resilient modern telecom and backend deployments.',
    focusPoints: [
      'Containerized workloads and orchestration reliability',
      'Linux networking, diagnostics, and systems performance',
      'Automated testing and continuous integration pipelines',
    ],
    accentColor: '#3B82F6',
  },
  {
    id: 'modern-cpp',
    index: '04',
    title: 'Modern C++ & Systems Architecture',
    domain: 'Software Engineering',
    summary:
      'Refining design patterns for clean, high-performance C++ and Python codebases where predictability, memory discipline, and clarity matter.',
    focusPoints: [
      'Modern C++ idioms and modular component boundaries',
      'Concurrency fundamentals and deterministic transport logic',
      'Bridging low-level systems with higher-level automation in Python',
    ],
    accentColor: '#64748B',
  },
];
