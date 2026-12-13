import type {
  JourneyMilestone,
  LearningTopic,
  PacketSegmentSpec,
  PersonalInterestItem,
  PortraitPhotoItem,
  SchoolingItem,
} from '../types/portfolio';

export const PACKET_SEGMENTS: PacketSegmentSpec[] = [
  {
    id: 'home',
    headerCode: 'H1',
    label: 'Introduction',
    shortLabel: 'Intro',
    summary: 'Identity & overview payload initialized',
    color: '#2DD4BF',
  },
  {
    id: 'about',
    headerCode: 'H2',
    label: 'Education & Story',
    shortLabel: 'Education',
    summary: 'Schooling, B.Tech & personal interests',
    color: '#7CA398',
  },
  {
    id: 'experience',
    headerCode: 'H3',
    label: 'Experience',
    shortLabel: 'Nokia',
    summary: '5G / 4G LTE & Layer 2 transport work',
    color: '#2DD4BF',
  },
  {
    id: 'projects',
    headerCode: 'H4',
    label: 'Projects',
    shortLabel: 'Projects',
    summary: 'Gemini API & software applications',
    color: '#F59E56',
  },
  {
    id: 'skills',
    headerCode: 'H5',
    label: 'Skills',
    shortLabel: 'Skills',
    summary: 'C++, Python, Telecom, Infra & AI',
    color: '#60A5FA',
  },
  {
    id: 'learning',
    headerCode: 'H6',
    label: 'Exploration',
    shortLabel: 'Learning',
    summary: 'Ongoing learning & future curiosity',
    color: '#14B8A6',
  },
  {
    id: 'contact',
    headerCode: 'TX',
    label: 'Connect',
    shortLabel: 'Connect',
    summary: 'Deliver packet & open social channels',
    color: '#F59E56',
  },
];

export const PROFILE_INFO = {
  name: 'Aditya Verma',
  monogram: 'AV.',
  designation: 'Software Engineer',
  company: 'Nokia',
  identity: 'The Connected Engineer',
  tagline: 'Exploring the intersection of software, connectivity and intelligence.',
  heroLabel: 'Software Engineer · Nokia · The Connected Engineer',
  heroHeading: 'Building software. Connecting networks. Exploring intelligence.',
  heroDescription:
    'Working at the intersection of telecommunications software, systems engineering, and applied artificial intelligence.',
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
    email: 'adityav1708@gmail.com',
    emailUrl: 'mailto:adityav1708@gmail.com',
    emailNote: 'Direct email for engineering roles, projects & collaborations',
    linkedinLabel: 'linkedin.com/in/aditya-verma-262a88235',
    linkedinUrl: 'https://www.linkedin.com/in/aditya-verma-262a88235/',
    githubLabel: 'github.com/AdityaVerma-1708',
    githubUrl: 'https://github.com/AdityaVerma-1708',
    instagramLabel: 'instagram.com/rajaaditya170802',
    instagramUrl: 'https://www.instagram.com/rajaaditya170802/',
    location: '[City / Location Placeholder]',
  },
};

export const PORTRAIT_PHOTOS: PortraitPhotoItem[] = [
  {
    id: 'portrait-main',
    index: '01',
    label: 'Primary Portrait',
    caption: 'Aditya Verma — Software Engineer at Nokia',
    location: '[Add your primary headshot / portrait photo]',
    accentColor: '#2DD4BF',
    alt: 'Portrait of Aditya Verma',
  },
  {
    id: 'portrait-work',
    index: '02',
    label: 'Engineering & Systems',
    caption: 'Telecom software, 5G / LTE & building tools',
    location: '[Optional: workspace, conference, or team moment]',
    accentColor: '#60A5FA',
    alt: 'Aditya Verma at work or engineering setup',
  },
  {
    id: 'portrait-campus',
    index: '03',
    label: 'Origins & Campus',
    caption: 'B.Tech in Information Science & Engineering',
    location: '[Optional: graduation, college, or milestone photo]',
    accentColor: '#7CA398',
    alt: 'Aditya Verma campus or academic milestone',
  },
  {
    id: 'portrait-life',
    index: '04',
    label: 'Beyond Engineering',
    caption: 'Travel, hobbies & everyday perspective',
    location: '[Optional: travel, sport, or candid lifestyle photo]',
    accentColor: '#F59E56',
    alt: 'Aditya Verma candid lifestyle moment',
  },
];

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
    accentColor: '#F59E56',
  },
  {
    id: 'interest-personal-1',
    index: '02',
    title: '[Personal Interest Placeholder — e.g. Music, Fitness or Sports]',
    category: 'Beyond Engineering',
    description:
      '[Editable Placeholder: Share a hobby, sport, or routine that keeps you energized outside of engineering.]',
    accentColor: '#2DD4BF',
    isPlaceholder: true,
  },
  {
    id: 'interest-personal-2',
    index: '03',
    title: '[Creative Outlet Placeholder — e.g. Travel, Photography or Reading]',
    category: 'Life & Perspective',
    description:
      '[Editable Placeholder: Add personal stories, places, books, or creative interests you want visitors to know you by.]',
    accentColor: '#60A5FA',
    isPlaceholder: true,
  },
];

export const CORE_PILLARS = [
  {
    index: '01',
    title: 'Software Engineering',
    accent: '#60A5FA',
    description:
      'Writing maintainable systems software in C++ and Python, working within Linux environments, containerized deployments, and automated CI/CD delivery pipelines.',
  },
  {
    index: '02',
    title: 'Telecommunications & Networking',
    accent: '#2DD4BF',
    description:
      'Contributing to 5G and 4G LTE telecommunications software at Nokia, with primary involvement in transport component development at Layer 2 and exposure to AI-RAN features.',
  },
  {
    index: '03',
    title: 'Artificial Intelligence',
    accent: '#F59E56',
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
    accent: '#2DD4BF',
  },
  {
    id: 'nokia-intern',
    period: '[Internship Dates]',
    title: 'Software Development Engineering Intern',
    organization: 'Nokia',
    description:
      'Transitioned academic computer science foundations into production telecom engineering workflows, Linux tooling, and CI/CD development practices.',
    accent: '#60A5FA',
  },
  {
    id: 'ai-exploration',
    period: 'Ongoing',
    title: 'Applied AI & Gemini API Exploration',
    organization: 'Independent Software Projects',
    description:
      'Designing and building practical AI-powered applications using the Google Gemini API, including an AI-powered Cover Letter Generator.',
    accent: '#F59E56',
  },
  {
    id: 'btech',
    period: '[Graduation Year Placeholder]',
    title: 'B.Tech in Information Science and Engineering',
    organization: '[University / College Placeholder]',
    description:
      'Built strong fundamentals in data structures, algorithms, operating systems, DBMS, and object-oriented software engineering.',
    accent: '#7CA398',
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
    accentColor: '#2DD4BF',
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
    accentColor: '#F59E56',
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
    accentColor: '#60A5FA',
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
    accentColor: '#7CA398',
  },
];
