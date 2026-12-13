import type { ProjectItem } from '../types/portfolio';
import coverLetterImg from '../assets/images/project_cover_letter_ai_1796563001968.jpg';
import geminiAppsImg from '../assets/images/project_gemini_apps_1796563001931.jpg';
import networkSystemsImg from '../assets/images/project_network_systems_1796563003335.jpg';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cover-letter-generator',
    title: 'CoverLetter-Generator',
    category: 'ai',
    categoryLabel: 'AI Application',
    statusNote: '9.57s Generation · 90% Faster',
    summary:
      'A web application that generates personalized cover letters as downloadable PDF and Word files using the Google Gemini API, PyPDF2 resume extraction, and a Streamlit frontend.',
    architectureNote:
      'Extracts structured resume text via PyPDF2, sends contextual candidate and role prompts to the Google Gemini API, and renders formatted outputs via FPDF and python-docx in 9.57 seconds—90% faster than manual drafting.',
    technologies: [
      'Google Gemini API',
      'Python',
      'Streamlit',
      'PyPDF2',
      'FPDF',
      'python-docx',
    ],
    image: coverLetterImg,
    imageAlt:
      'Architectural visualization of luminous optical planes representing AI document generation',
    accentColor: '#E8924C',
    featured: true,
    githubUrl: 'https://github.com/AdityaVerma-1708/CoverLetterGenerator',
    githubLabel: 'github.com/AdityaVerma-1708/CoverLetterGenerator',
    highlights: [
      'Extracts candidate experience directly from uploaded PDF resumes using PyPDF2.',
      'Uses the Google Gemini API to generate tailored cover letter content aligned to user inputs.',
      'Exports ready-to-send PDF (FPDF) and Word (python-docx) documents through a clean Streamlit interface.',
      'Achieved 9.57-second end-to-end processing—90% faster than traditional manual cover letter writing.',
    ],
  },
  {
    id: 'chat-application',
    title: 'Real-Time Chat Application',
    category: 'systems',
    categoryLabel: 'Networked Systems',
    statusNote: 'Java Socket Programming',
    summary:
      'A real-time client-server chat application built from scratch using Java Socket Programming with an interactive desktop UI designed in Java Swing and AWT.',
    architectureNote:
      'Implements direct TCP socket communication between client and server endpoints, paired with event-driven message rendering inside a custom Swing/AWT interface.',
    technologies: ['Java', 'Socket Programming', 'TCP/IP', 'Swing', 'AWT'],
    image: networkSystemsImg,
    imageAlt:
      'Isometric slate hexagonal routing nodes representing a real-time socket networking project',
    accentColor: '#20BFA9',
    githubUrl: 'https://github.com/AdityaVerma-1708/Java-miniproject',
    githubLabel: 'github.com/AdityaVerma-1708/Java-miniproject',
    highlights: [
      'Built real-time bidirectional messaging using Java Socket Programming.',
      'Designed an interactive desktop chat interface using Java Swing and AWT components.',
      'Demonstrates practical computer networking, client-server lifecycle, and stream handling fundamentals.',
    ],
  },
  {
    id: 'wow-chrome-extension',
    title: 'Wow — Chrome Extension',
    category: 'web',
    categoryLabel: 'Browser Extension',
    statusNote: 'JavaScript · REST API',
    summary:
      'A lightweight Google Chrome extension that fetches and displays curated random facts and thoughts on every click using a live external API.',
    architectureNote:
      'Fetches JSON data asynchronously in vanilla JavaScript, extracts fact payloads cleanly, and presents them inside a minimal, responsive HTML/CSS popup display area.',
    technologies: ['JavaScript', 'Chrome Extension API', 'REST API', 'HTML', 'CSS'],
    image: geminiAppsImg,
    imageAlt:
      'Isometric titanium modules and luminous channels representing a lightweight browser extension',
    accentColor: '#5B9BF6',
    githubUrl: 'https://github.com/AdityaVerma-1708/Wow-ChromeExtension',
    githubLabel: 'github.com/AdityaVerma-1708/Wow-ChromeExtension',
    highlights: [
      'Integrates an external API to fetch fresh random facts and thoughts on demand.',
      'Parses and dynamically updates popup content using clean vanilla JavaScript.',
      'Styled with a minimal, distraction-free HTML and CSS text display card.',
    ],
  },
];
