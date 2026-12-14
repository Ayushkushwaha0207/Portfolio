const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export const FALLBACK_PORTFOLIO = {
  doors: [
    {
      id: 'fallback-door-1',
      number: '01',
      slug: 'frontend-engineering',
      title: 'Frontend Engineering',
      subtitle: 'Responsive interfaces & interactive web experiences',
      description:
        'Crafting responsive, accessible user interfaces with React, modern CSS, and smooth interactive motion.',
      order: 1,
      projects: [
        {
          id: 'fallback-project-2',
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
          doorId: 'fallback-door-1',
        },
      ],
    },
    {
      id: 'fallback-door-2',
      number: '02',
      slug: 'full-stack-web-apps',
      title: 'Full-Stack Web Apps',
      subtitle: 'End-to-end applications from UI to API & database',
      description:
        'Building complete web applications connecting React and Vite frontends with Node.js, Express, and persistent data layers.',
      order: 2,
      projects: [
        {
          id: 'fallback-project-1',
          title: 'Chatbot Nexora AI',
          summary:
            'A ChatGPT-style conversational AI assistant that runs completely locally using Ollama—no paid AI API key required.',
          description:
            "Built a local-first AI chat application powered by React, Vite, Express, and Ollama. Enables private, zero-cost LLM conversations running directly on the user's machine.",
          techStack: [
            'React',
            'Vite',
            'Node.js',
            'Express.js',
            'Ollama',
            'JavaScript',
          ],
          githubUrl: 'https://github.com/Ayushkushwaha0207/MiniProject_2026',
          liveUrl: null,
          imageUrl: null,
          isPlaceholder: false,
          featured: true,
          doorId: 'fallback-door-2',
        },
      ],
    },
    {
      id: 'fallback-door-3',
      number: '03',
      slug: 'backend-and-apis',
      title: 'Backend & APIs',
      subtitle: 'RESTful services, authentication & database architecture',
      description:
        'Designing structured REST APIs, request validation, security middleware, and relational PostgreSQL schemas with Prisma ORM.',
      order: 3,
      projects: [
        {
          id: 'fallback-project-3',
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
          doorId: 'fallback-door-3',
        },
      ],
    },
  ],
  timeline: [
    {
      id: 'fallback-timeline-1',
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
      id: 'fallback-timeline-2',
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
  ],
};

export async function fetchPortfolio() {
  try {
    const response = await fetch(`${API_BASE}/api/portfolio`, {
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    const data = await response.json();
    const doors = Array.isArray(data?.doors) ? data.doors : [];
    const timeline = Array.isArray(data?.timeline) ? data.timeline : [];

    if (doors.length === 0 && timeline.length === 0) {
      return { ...FALLBACK_PORTFOLIO, source: 'fallback' };
    }

    return { doors, timeline, source: 'api' };
  } catch (error) {
    console.warn(
      '[API] Portfolio endpoint unreachable, using built-in fallback dataset:',
      error instanceof Error ? error.message : error
    );
    return { ...FALLBACK_PORTFOLIO, source: 'fallback' };
  }
}

export async function fetchProjects(doorSlug = '') {
  const query = doorSlug ? `?door=${encodeURIComponent(doorSlug)}` : '';
  try {
    const response = await fetch(`${API_BASE}/api/projects${query}`, {
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    const data = await response.json();
    return {
      projects: Array.isArray(data?.projects) ? data.projects : [],
      source: 'api',
    };
  } catch (error) {
    console.warn(
      '[API] Projects endpoint unreachable, using built-in fallback dataset:',
      error instanceof Error ? error.message : error
    );
    const allProjects = FALLBACK_PORTFOLIO.doors.flatMap((door) =>
      (door.projects || []).map((project) => ({
        ...project,
        door: {
          id: door.id,
          slug: door.slug,
          number: door.number,
          title: door.title,
        },
      }))
    );

    const projects = doorSlug
      ? allProjects.filter((project) => project.door.slug === doorSlug)
      : allProjects;

    return { projects, source: 'fallback' };
  }
}

export async function submitContactForm(payload) {
  let response;
  try {
    response = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    const error = new Error(
      'Unable to reach the contact API server right now. Please email directly below.'
    );
    error.isServerOffline = true;
    throw error;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const isProxyOrServerUnavailable =
      response.status >= 502 || (response.status >= 500 && !data?.error);

    if (isProxyOrServerUnavailable) {
      const error = new Error(
        'The contact API server is currently offline. Please email directly below.'
      );
      error.status = response.status;
      error.isServerOffline = true;
      throw error;
    }

    const detailValues =
      data?.details && typeof data.details === 'object'
        ? Object.values(data.details)
        : [];
    const message =
      detailValues.length > 0
        ? detailValues.join(' ')
        : data?.error || `Request failed with status ${response.status}`;

    const error = new Error(message);
    error.details = data?.details || null;
    error.status = response.status;
    throw error;
  }

  return data;
}
