export const skillDoorsData = [
  {
    number: '01',
    slug: 'frontend-engineering',
    title: 'Frontend Engineering',
    subtitle: 'Responsive interfaces & interactive web experiences',
    description:
      'Crafting responsive, accessible user interfaces with React, modern CSS, and smooth interactive motion.',
    order: 1,
  },
  {
    number: '02',
    slug: 'full-stack-web-apps',
    title: 'Full-Stack Web Apps',
    subtitle: 'End-to-end applications from UI to API & database',
    description:
      'Building complete web applications connecting React and Vite frontends with Node.js, Express, and persistent data layers.',
    order: 2,
  },
  {
    number: '03',
    slug: 'backend-and-apis',
    title: 'Backend & APIs',
    subtitle: 'RESTful services, authentication & database architecture',
    description:
      'Designing structured REST APIs, request validation, security middleware, and relational PostgreSQL schemas with Prisma ORM.',
    order: 3,
  },
];

export const projectsData = [
  {
    doorSlug: 'full-stack-web-apps',
    title: 'Chatbot Nexora AI',
    summary:
      'A ChatGPT-style conversational AI assistant that runs completely locally using Ollama—no paid AI API key required.',
    description:
      "Built a local-first AI chat application powered by React, Vite, Express, and Ollama. Enables private, zero-cost LLM conversations running directly on the user's machine.",
    techStack: ['React', 'Vite', 'Node.js', 'Express.js', 'Ollama', 'JavaScript'],
    githubUrl: 'https://github.com/Ayushkushwaha0207/MiniProject_2026',
    liveUrl: null,
    imageUrl: null,
    isPlaceholder: false,
    featured: true,
  },
  {
    doorSlug: 'frontend-engineering',
    title: 'Frontend Project — Coming Soon',
    summary:
      'Currently building a new interactive UI showcase. Check back soon or explore my GitHub for active repos.',
    description:
      'Currently building a new interactive UI showcase with React, Tailwind CSS, and Framer Motion. Check back soon or explore my GitHub for active repos.',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/Ayushkushwaha0207',
    liveUrl: null,
    imageUrl: null,
    isPlaceholder: true,
    featured: false,
  },
  {
    doorSlug: 'backend-and-apis',
    title: 'Backend & API Project — Coming Soon',
    summary:
      'Currently architecting a scalable REST API & database service. Check back soon or explore my GitHub.',
    description:
      'Currently architecting a scalable REST API & database service with Node.js, Express.js, PostgreSQL, and Prisma. Check back soon or explore my GitHub.',
    techStack: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma'],
    githubUrl: 'https://github.com/Ayushkushwaha0207',
    liveUrl: null,
    imageUrl: null,
    isPlaceholder: true,
    featured: false,
  },
];

export const timelineEntriesData = [
  {
    dateRange: '2026',
    yearStart: 2026,
    yearEnd: '2026',
    role: 'Hackathon Builder — 2 Hackathons',
    organization: 'Catalyst Hack & HackFront India',
    location: 'IIIT Delhi & Web Dev Community',
    highlights: [
      'Catalyst Hack — Built and pitched a working solution in the hackathon organized by Catalyst Web Dev Community.',
      'HackFront India — Competed in the hackathon organized by Where You Elevate, held on-site at IIIT Delhi.',
    ],
    order: 1,
  },
  {
    dateRange: 'Sep 2025 — Present',
    yearStart: 2025,
    yearEnd: 'Present',
    role: 'B.Tech, Computer Science',
    organization: 'GL Bajaj Institute of Technology and Management',
    location: 'Greater Noida, UP',
    highlights: [
      'First-Year Academic Score: 8.3 CGPA, building a strong foundation in computer science and full-stack web development.',
      'Active builder outside the classroom through hackathons (Catalyst Hack & HackFront India at IIIT Delhi) and real-world full-stack projects.',
      "Driven by a continuous learning mindset: 'Today I am a learner, tomorrow I'll be a leader.'",
    ],
    order: 2,
  },
];
