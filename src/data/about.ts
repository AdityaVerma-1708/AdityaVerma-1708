import type {
  AccomplishmentItem,
  CertificationItem,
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
    summary: 'BMSIT&M Bengaluru, schooling & interests',
    color: '#7CA398',
  },
  {
    id: 'experience',
    headerCode: 'H3',
    label: 'Experience',
    shortLabel: 'Nokia',
    summary: '5G / 4G LTE Layer 2 transport & AI-RAN',
    color: '#2DD4BF',
  },
  {
    id: 'projects',
    headerCode: 'H4',
    label: 'Projects',
    shortLabel: 'Projects',
    summary: 'CoverLetter-Generator, Chat App & Chrome Ext',
    color: '#F59E56',
  },
  {
    id: 'skills',
    headerCode: 'H5',
    label: 'Skills',
    shortLabel: 'Skills',
    summary: 'C++, C, Python, Linux, K8s, Telecom & AI',
    color: '#60A5FA',
  },
  {
    id: 'learning',
    headerCode: 'H6',
    label: 'Credentials',
    shortLabel: 'Certs & DSA',
    summary: '300+ LeetCode, certifications & AI-RAN study',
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
  designation: 'Associate Software Engineer',
  company: 'Nokia Solutions and Networks',
  identity: 'The Connected Engineer',
  tagline: 'Exploring the intersection of software, connectivity and intelligence.',
  heroLabel: 'Associate Software Engineer · Nokia · The Connected Engineer',
  heroHeading: 'Building software. Connecting networks. Exploring intelligence.',
  heroDescription:
    'Associate Software Engineer at Nokia Solutions and Networks working on 5G & 4G LTE Layer 2 transport software, AI-RAN initiatives, Linux/Kubernetes infrastructure, and Gemini-powered AI applications.',
  heroTags: ['5G / 4G LTE', 'C++ / C / Python', 'Layer 2 & AI-RAN', 'Kubernetes & Linux', 'Gemini API'],
  resumePdfUrl: './assets/aistudio/Aditya_Resume_0699ffe6.pdf',
  resumeDownloadName: 'Aditya_Verma_Resume.pdf',
  education: {
    degree: 'B.Tech in Information Science and Engineering',
    institution: 'B.M.S. Institute of Technology and Management, Bengaluru',
    period: '2021 — 2025',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOP)',
      'Operating Systems',
      'Database Management Systems (DBMS)',
      'Computer Networks',
    ],
  },
  contact: {
    email: 'adityav1708@gmail.com',
    emailUrl: 'mailto:adityav1708@gmail.com',
    emailNote: 'Direct email for engineering roles, projects & collaborations',
    phone: '+91 9027481986',
    phoneUrl: 'tel:+919027481986',
    linkedinLabel: 'linkedin.com/in/aditya-verma-262a88235',
    linkedinUrl: 'https://www.linkedin.com/in/aditya-verma-262a88235/',
    githubLabel: 'github.com/AdityaVerma-1708',
    githubUrl: 'https://github.com/AdityaVerma-1708',
    leetcodeLabel: 'leetcode.com/u/Aditya_leet170802',
    leetcodeUrl: 'https://leetcode.com/u/Aditya_leet170802/',
    instagramLabel: 'instagram.com/rajaaditya170802',
    instagramUrl: 'https://www.instagram.com/rajaaditya170802/',
    location: 'Bengaluru, Karnataka, India',
  },
};

export const PORTRAIT_PHOTOS: PortraitPhotoItem[] = [
  {
    id: 'portrait-main',
    index: '01',
    label: 'Portrait · Coastal Outlook',
    caption: 'Aditya Verma — Associate Software Engineer',
    location: 'Coastal Lighthouse Deck',
    accentColor: '#2DD4BF',
    src: './assets/aistudio/WhatsApp_Image_2026-12-13_at_16.32.22_0141ad2a.jpeg',
    alt: 'Aditya Verma on a coastal lighthouse deck overlooking the ocean',
    objectPosition: '58% 35%',
  },
  {
    id: 'portrait-stage',
    index: '02',
    label: 'Community & Hosting',
    caption: 'On Stage · Bengaluru Celebrations',
    location: 'Bengaluru, Karnataka',
    accentColor: '#60A5FA',
    src: './assets/aistudio/WhatsApp_Image_2026-12-13_at_16.33.32_dd59b31a.jpeg',
    alt: 'Aditya Verma speaking on stage with a microphone at a Bengaluru celebration',
    objectPosition: '38% 22%',
  },
  {
    id: 'portrait-ride',
    index: '03',
    label: 'Beyond Engineering',
    caption: 'Hilltop Rides & City Horizons',
    location: 'Bengaluru Outskirts',
    accentColor: '#F59E56',
    src: './assets/aistudio/WhatsApp_Image_2026-12-13_at_16.30.24_9ac31396.jpeg',
    alt: 'Aditya Verma holding a helmet on a hilltop overlooking the city and lake',
    objectPosition: '50% 34%',
  },
];

export const SCHOOLING_TIMELINE: SchoolingItem[] = [
  {
    id: 'btech-degree',
    level: 'Highest Education',
    title: 'B.Tech in Information Science and Engineering',
    institution: 'B.M.S. Institute of Technology and Management · Bengaluru, Karnataka, India',
    period: '2021 — 2025',
    note: 'Built core software engineering foundations across DSA, OOP, Operating Systems, DBMS, and Computer Networks, while competing in hackathons such as Devsprints (BMSCE IEEE CS).',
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
    title: 'Competitive Programming & Building Side Projects',
    category: 'Problem Solving',
    description:
      'Solved 300+ problems on LeetCode with C++, achieved 5★ in C++ on HackerRank and 2★ on CodeChef, and enjoy building practical Gemini API apps and browser tools.',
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
      'Engineering reliable software in C++, C, Python, and Java with strong DSA fundamentals, Coverity code quality rigor, Linux debugging (ctags, cscope), Kubernetes, Docker, Helm, and Jenkins CI/CD.',
  },
  {
    index: '02',
    title: 'Telecommunications & Networking',
    accent: '#2DD4BF',
    description:
      'Contributing to Nokia Solutions and Networks 5G and 4G LTE Transport Component (Layer 2) development, feature delivery, and AI-RAN initiatives in Bengaluru.',
  },
  {
    index: '03',
    title: 'Artificial Intelligence',
    accent: '#F59E56',
    description:
      'Applying generative AI through projects like CoverLetter-Generator (Google Gemini API + Streamlit, generating tailored PDF/Word cover letters in 9.57s) alongside AI-RAN network exploration.',
  },
];

export const JOURNEY_TIMELINE: JourneyMilestone[] = [
  {
    id: 'nokia-fulltime',
    period: '08/2025 — Present',
    title: 'Associate Software Engineer',
    organization: 'Nokia Solutions and Networks · Bengaluru',
    description:
      'Developing and maintaining Nokia’s 5G & 4G LTE Transport Component (Layer 2), implementing network features, collaborating across teams, and engaging in AI-RAN initiatives.',
    accent: '#2DD4BF',
  },
  {
    id: 'nokia-intern',
    period: '08/2024 — 05/2025',
    title: 'Software Engineer Intern',
    organization: 'Nokia Solutions and Networks · Bengaluru',
    description:
      'Managed CRT pipelines and automated tagging with Jenkins, Helm, and Git; resolved Coverity vulnerabilities; worked on Kubernetes container management and Linux debugging (ctags, cscope).',
    accent: '#60A5FA',
  },
  {
    id: 'ai-projects',
    period: '2024 — Present',
    title: 'Applied AI & Software Projects',
    organization: 'Independent Builds · GitHub',
    description:
      'Built CoverLetter-Generator using Google Gemini API & Streamlit (9.57s generation, 90% faster), Wow-Chrome Extension in JS, and a Java Socket real-time Chat Application.',
    accent: '#F59E56',
  },
  {
    id: 'btech',
    period: '2021 — 2025',
    title: 'Information Science and Engineering',
    organization: 'B.M.S. Institute of Technology and Management',
    description:
      'Graduated in Bengaluru with strong foundations in DSA, OOP, Operating Systems, DBMS, and Computer Networks, plus 300+ LeetCode problems solved.',
    accent: '#7CA398',
  },
];

export const ACCOMPLISHMENTS: AccomplishmentItem[] = [
  {
    id: 'leetcode',
    metric: '300+',
    title: 'LeetCode Problems Solved',
    detail: 'Logical thinking · Data Structures & Algorithms · C++',
    url: 'https://leetcode.com/u/Aditya_leet170802/',
    accentColor: '#F59E56',
  },
  {
    id: 'hackerrank',
    metric: '5★',
    title: 'HackerRank C++',
    detail: 'Gold-level C++ problem solving & algorithmic fluency',
    accentColor: '#2DD4BF',
  },
  {
    id: 'codechef',
    metric: '2★',
    title: 'CodeChef Competitive Programming',
    detail: 'Timed algorithmic contests & optimization practice',
    accentColor: '#60A5FA',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-sql',
    title: 'SQL and Relational Databases',
    issuer: 'Cognitive Class · 96% Final Assessment',
    summary:
      'Mastered over 40 essential SQL queries and relational database management techniques.',
    url: 'https://courses.cognitiveclass.ai/certificates/50b32573196e4bdb939e63a1a5d2d47b',
    accentColor: '#2DD4BF',
  },
  {
    id: 'cert-dsa',
    title: 'DSA Essentials using C++',
    issuer: 'Certified · 95% Proficiency',
    summary:
      'Verified proficiency in core data structures, recursion, graphs, dynamic programming, and C++ STL.',
    url: 'https://drive.google.com/file/d/1LUZH1vY16KFy4uuHs-PHI3kiHjTWzfSx/view',
    accentColor: '#60A5FA',
  },
  {
    id: 'cert-hackerrank',
    title: 'HackerRank Problem Solving (Basic)',
    issuer: 'HackerRank Verified Certificate',
    summary:
      'Validates structured algorithmic problem solving and logical implementation under constraints.',
    url: 'https://drive.google.com/file/d/12vs5BrWI67qVK1rbiqczyHiAO6Kh9nZp/view',
    accentColor: '#F59E56',
  },
  {
    id: 'cert-devsprints',
    title: 'Devsprints — Web Development CTF Hackathon',
    issuer: 'BMSCE IEEE Computer Society · 24-Hour National Level',
    summary:
      'Competed in a 24-hour national-level web development and Capture The Flag engineering hackathon.',
    url: 'https://drive.google.com/file/d/1BigkpAFoeFXatEGNo3FQ0nwX2hPdAWIA/view',
    accentColor: '#7CA398',
  },
];

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: 'ai-ran',
    index: '01',
    title: 'AI-RAN & Intelligent Wireless Networks',
    domain: 'Telecom + AI',
    summary:
      'Deepening hands-on exposure to AI-RAN initiatives—studying how intelligent capabilities integrate into Radio Access Networks to improve wireless performance and adaptability.',
    focusPoints: [
      'Integrating AI capabilities into radio access network workflows',
      'Transport component efficiency & reliability in 5G and 4G LTE',
      'Bridging deterministic Layer 2 telecom software with ML inference',
    ],
    accentColor: '#2DD4BF',
  },
  {
    id: 'applied-ai',
    index: '02',
    title: 'Applied Generative AI & Gemini Ecosystems',
    domain: 'Artificial Intelligence',
    summary:
      'Building fast, practical AI software with the Google Gemini API, structured document generation, and responsive Python/web interfaces.',
    focusPoints: [
      'Low-latency personalized generation pipelines with Gemini API',
      'Document extraction & generation (PyPDF2, FPDF, python-docx)',
      'Clean UX patterns for everyday developer & career tools',
    ],
    accentColor: '#F59E56',
  },
  {
    id: 'cloud-native-systems',
    index: '03',
    title: 'Cloud-Native Systems & CI/CD Automation',
    domain: 'DevOps & Infrastructure',
    summary:
      'Expanding operational fluency across Kubernetes administration, Docker, Helm charts, Jenkins CRT pipelines, and Coverity code security.',
    focusPoints: [
      'Kubernetes container orchestration & deployment reliability',
      'Automated CRT pipelines, tagging, and Helm release management',
      'Linux systems debugging with ctags, cscope, and static analysis',
    ],
    accentColor: '#60A5FA',
  },
  {
    id: 'modern-cpp',
    index: '04',
    title: 'Modern C++, C & Systems Architecture',
    domain: 'Software Engineering',
    summary:
      'Sharpening low-level C/C++ architecture, network socket programming, and algorithmic thinking backed by 300+ LeetCode solutions.',
    focusPoints: [
      'High-reliability C++ & C patterns for Layer 2 telecom systems',
      'Static analysis hygiene and resolving Coverity vulnerabilities',
      'Clean modular design across C++, Python, and Java codebases',
    ],
    accentColor: '#7CA398',
  },
];
