import { ProfileData, ProjectItem, SkillItem, WebsiteSettings } from '@/types';

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Nischal Bist',
  professionalTitle: 'IT Student & Aspiring Full-Stack Developer',
  typingTitles: [
    'IT Student & Aspiring Full-Stack Developer',
    'Web Development Enthusiast',
    'UI/UX & Software Engineering Learner',
  ],
  location: 'Nepal',
  introduction:
    "Hi, I'm Nischal Bist. I build modern digital experiences and explore the world of software development. I'm passionate about technology, creative problem-solving and turning ideas into functional applications.",
  biography:
    'I am an IT student based in Nepal with a strong focus on web development, software engineering fundamentals, and thoughtful UI/UX design. I enjoy learning how modern web applications work end-to-end—from structured markup and responsive interfaces to clean application logic and database integration.',
  developmentJourney:
    'My journey started with core programming and foundational web languages like C, Python, HTML, CSS, and JavaScript. Today, I am deepening my understanding of full-stack development, component-driven architectures with React and TypeScript, and modern developer tooling.',
  currentlyExploring: 'Full-stack development and modern web technologies.',
  interests: [
    'Web Development',
    'Programming',
    'Software Engineering',
    'UI/UX Design',
    'Technology',
  ],
  profileImageUrl: '',
  cvUrl: '',
  githubUrl: 'https://github.com/',
  linkedinUrl: 'https://www.linkedin.com/',
  email: 'contact@nischalbist.dev',
  timeline: [
    {
      id: 'edu-it-degree',
      type: 'education',
      title: 'Information Technology Studies (Placeholder — Edit in Admin)',
      organization: 'Institution Name (Editable in Profile Settings)',
      period: 'Present',
      description:
        'Studying core computer science and information technology subjects including programming, web technologies, and software engineering fundamentals.',
      isPlaceholder: true,
    },
    {
      id: 'exp-fullstack-learning',
      type: 'experience',
      title: 'Independent Web & Software Projects (Placeholder — Edit in Admin)',
      organization: 'Self-Directed Learning & Practice',
      period: 'Ongoing',
      description:
        'Exploring full-stack development and modern web technologies through practical personal projects such as Explore Nepal and DoConnect.',
      isPlaceholder: true,
    },
  ],
};

export const DEFAULT_SKILLS: SkillItem[] = [
  { id: 'skill-html', name: 'HTML', category: 'Frontend', iconName: 'Code2', order: 1 },
  { id: 'skill-css', name: 'CSS', category: 'Frontend', iconName: 'Palette', order: 2 },
  { id: 'skill-js', name: 'JavaScript', category: 'Frontend', iconName: 'Braces', order: 3 },
  { id: 'skill-react', name: 'React', category: 'Frontend', iconName: 'Atom', order: 4 },
  { id: 'skill-python', name: 'Python', category: 'Programming', iconName: 'Terminal', order: 5 },
  { id: 'skill-c', name: 'C', category: 'Programming', iconName: 'Cpu', order: 6 },
  { id: 'skill-git', name: 'Git', category: 'Tools', iconName: 'GitBranch', order: 7 },
  { id: 'skill-github', name: 'GitHub', category: 'Tools', iconName: 'Github', order: 8 },
  { id: 'skill-vscode', name: 'VS Code', category: 'Tools', iconName: 'FileCode2', order: 9 },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'explore-nepal',
    title: 'Explore Nepal',
    slug: 'explore-nepal',
    category: 'Web Development',
    shortDescription:
      'A web platform focused on exploring Nepal—featuring curated destinations, activities, hotels, and essential travel information.',
    fullDescription: `## Overview

**Explore Nepal** is a travel and destination discovery website designed to showcase Nepal's diverse destinations, outdoor activities, accommodation options, and practical travel information in a clear, structured interface.

## Core Focus Areas
- **Destinations:** Highlighting cultural heritage sites, mountain regions, and popular cities across Nepal.
- **Activities:** Organizing trekking, cultural tours, and adventure experiences for visitors.
- **Hotels & Stays:** Structured listings to help travelers browse local stays and hospitality options.
- **Travel Information:** Accessible practical guidance and overview details for planning a visit.

## Implementation Notes
Built using core web technologies (**HTML**, **CSS**, and **JavaScript**) with an emphasis on responsive layout, clean navigation, and readable content presentation. Project details, screenshots, repository links, and live demo URLs can be updated anytime from the Admin Dashboard.`,
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Destination discovery pages and regional highlights',
      'Activities and adventure category browsing',
      'Hotel and accommodation information sections',
      'Responsive layout built with HTML, CSS, and JavaScript',
    ],
    coverImageUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    featured: true,
    status: 'published',
    order: 1,
  },
  {
    id: 'doconnect',
    title: 'DoConnect',
    slug: 'doconnect',
    category: 'Web Application Concept',
    shortDescription:
      'An online doctor consultation application concept focused on making digital healthcare guidance more accessible and straightforward.',
    fullDescription: `## Overview

**DoConnect** is an online doctor consultation application concept centered on accessible digital healthcare. It explores how patients and healthcare professionals can connect smoothly through a clean, intuitive web experience.

## Concept Goals
- **Accessible Digital Healthcare:** Reduce friction for patients seeking timely online consultations.
- **Clear User Flows:** Simple appointment discovery, doctor profile browsing, and consultation scheduling concepts.
- **Modern Interface:** Calm, legible UI designed to build trust and minimize visual clutter.

## Editable Project Details
As DoConnect evolves, its architecture, technology stack, screenshots, GitHub repository, and live preview URL can be updated directly through the Admin Dashboard.`,
    technologies: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design'],
    features: [
      'Patient-first consultation booking concept',
      'Accessible layout designed for clarity and ease of use',
      'Structured doctor specialization and consultation flow',
      'Fully editable metadata and technology tags via Admin',
    ],
    coverImageUrl: '',
    githubUrl: '',
    liveDemoUrl: '',
    featured: true,
    status: 'published',
    order: 2,
  },
];

export const DEFAULT_SETTINGS: WebsiteSettings = {
  siteTitle: 'Nischal Bist',
  siteTagline: 'IT Student & Aspiring Full-Stack Developer',
  defaultSeoDescription:
    'Personal developer portfolio of Nischal Bist — IT Student & Aspiring Full-Stack Developer from Nepal.',
  footerText: 'Designed & built by Nischal Bist.',
  availabilityStatus: 'Exploring full-stack development & open to learning opportunities',
  githubUrl: 'https://github.com/',
  linkedinUrl: 'https://www.linkedin.com/',
  contactEmail: 'contact@nischalbist.dev',
  showLightModeToggle: true,
  showBlogSection: true,
  showTimelineSection: true,
};
