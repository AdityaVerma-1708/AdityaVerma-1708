import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'nokia-se',
    role: 'Software Engineer',
    company: 'Nokia',
    employmentType: 'Full-Time',
    period: '[Start Date — Present]',
    location: '[Location Placeholder]',
    summary:
      'Working on telecommunications software development for 5G and 4G LTE wireless networks, primarily contributing to transport component engineering at Layer 2 with exposure to emerging AI-RAN features.',
    focusAreas: [
      '5G & 4G LTE Telecommunications Software',
      'Transport Component Development (Layer 2)',
      'AI-RAN Feature Exposure',
    ],
    highlights: [
      {
        text: 'Contributing to transport component software development, particularly within Layer 2 of 5G and 4G LTE telecommunications systems.',
      },
      {
        text: 'Gaining hands-on exposure to AI-RAN (Artificial Intelligence Radio Access Network) features and how intelligent capabilities intersect with wireless network software.',
      },
      {
        text: 'Developing and maintaining software in C++ and Python within Linux-based engineering environments supported by Docker, Kubernetes, and Jenkins CI/CD workflows.',
      },
      {
        text: '[Editable Placeholder: Add a specific feature, module, or engineering contribution from your work on Layer 2 transport components.]',
        isPlaceholder: true,
      },
    ],
    technologies: [
      '5G',
      '4G LTE',
      'Layer 2 Transport',
      'AI-RAN',
      'C++',
      'Python',
      'Linux',
      'Kubernetes',
      'Docker',
      'Jenkins',
      'CI/CD',
    ],
  },
  {
    id: 'nokia-intern',
    role: 'Software Development Engineering Intern',
    company: 'Nokia',
    employmentType: 'Internship',
    period: '[Internship Start — End Date]',
    location: '[Location Placeholder]',
    summary:
      'Completed a software development engineering internship at Nokia, gaining foundational industry experience in telecommunications software engineering, collaborative codebases, and modern build/test workflows.',
    focusAreas: [
      'Telecom Software Workflows',
      'Systems & Linux Tooling',
      'CI/CD Engineering Practices',
    ],
    highlights: [
      {
        text: 'Worked within Nokia engineering teams to understand large-scale 4G LTE and 5G software architectures and development lifecycles.',
      },
      {
        text: 'Built hands-on familiarity with C++, Python, Linux development environments, and automated CI/CD pipelines.',
      },
      {
        text: '[Editable Placeholder: Add your internship project scope, technical deliverables, or key learnings.]',
        isPlaceholder: true,
      },
    ],
    technologies: ['4G LTE / 5G', 'C++', 'Python', 'Linux', 'Docker', 'Jenkins', 'CI/CD'],
  },
];
