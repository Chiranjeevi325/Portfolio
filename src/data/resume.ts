/**
 * Everything the site says about you lives in this file.
 * When your resume changes, update it here and every section follows.
 */

export const profile = {
  name: 'Pothina Chiranjeevi',
  role: 'Frontend Developer',
  intro: 'I build responsive, user-facing web interfaces in HTML5, CSS3 and JavaScript.',
  about: [
    'I’m a frontend-focused developer with internship experience integrating user interfaces with REST APIs and backend services in Node.js and Express.js.',
    'My focus is on reusable, maintainable components, cross-browser responsiveness, performance optimization, and debugging front-end issues in code-reviewed team workflows.',
  ],
  availability: 'I’m available for full-time positions and freelance work.',
  location: 'Visakhapatnam, Andhra Pradesh',
  timeZone: 'Asia/Kolkata',
  email: 'chiranjeevipothina325@gmail.com',
  phone: '+91 8341587182',
  github: 'https://github.com/Chiranjeevi325',
  linkedin: 'https://www.linkedin.com/in/pothina-chiranjeevi-8a0729304',
  /** The PDF in the public folder. Replace that file to update it. */
  resume: './Pothina_Chiranjeevi_Resume.pdf',
};

/**
 * Each skill with the work it was used in and what for. The names on the left
 * must match a company in `experience` or a project in `projects`.
 */
export const skills: { group: string; items: { name: string; uses: Record<string, string> }[] }[] = [
  {
    group: 'Frontend',
    items: [
      { name: 'HTML5', uses: { Samvitai: 'Responsive, user-facing web interfaces' } },
      { name: 'CSS3', uses: { Samvitai: 'Responsive, user-facing web interfaces' } },
      {
        name: 'Responsive Web Design',
        uses: { Samvitai: 'Interfaces that hold up across browsers and screen sizes' },
      },
    ],
  },
  {
    group: 'Languages',
    items: [
      {
        name: 'JavaScript',
        uses: { Samvitai: 'Interactive dashboard modules, integrated with backend services' },
      },
      { name: 'Python', uses: { NoTutor: 'Part of the secure video platform' } },
      {
        name: 'SQL',
        uses: {
          Profirm360: 'Complex queries, optimized for speed',
          'Library Management System': 'Schema for books, members, and borrowing records',
        },
      },
    ],
  },
  {
    group: 'Backend',
    items: [
      {
        name: 'Node.js',
        uses: {
          Profirm360: 'Database-driven dashboard features',
          NoTutor: 'Three-layer content protection for video',
          'Library Management System': 'RESTful CRUD APIs',
        },
      },
      {
        name: 'Express.js',
        uses: {
          Profirm360: 'APIs with improved response times',
          'Library Management System': 'RESTful CRUD APIs',
        },
      },
      {
        name: 'REST APIs',
        uses: {
          Samvitai: 'Frontend integrated with backend services',
          'Library Management System': 'CRUD for books, members, and borrowing',
        },
      },
      {
        name: 'JWT Authentication',
        uses: { 'Library Management System': 'Token-based sign-in' },
      },
    ],
  },
  {
    group: 'Practices',
    items: [
      { name: 'Manual Testing', uses: { Samvitai: 'Owned feature testing end to end' } },
      {
        name: 'Debugging',
        uses: { Samvitai: 'Systematic debugging that improved reliability' },
      },
      {
        name: 'API Performance Optimization',
        uses: {
          Samvitai: 'Reduced response latency',
          Profirm360: 'Improved API response times',
        },
      },
    ],
  },
  {
    group: 'Database',
    items: [
      {
        name: 'MySQL',
        uses: {
          Profirm360: 'Complex queries, optimized for speed',
          'Library Management System': 'Normalized schema',
        },
      },
      {
        name: 'Database Design',
        uses: {
          'Library Management System': 'Normalized schema for books, members, and borrowing records',
        },
      },
      { name: 'Query Optimization', uses: { Profirm360: 'Optimized complex SQL queries' } },
    ],
  },
];

/** The colour of a company or project in every section. The colours are in index.css. */
type Tone = 'blue' | 'coral' | 'sun' | 'sky';

/** `project` links a highlight to the project with that id. */
export const experience: {
  title: string;
  company: string;
  period: string;
  tone: Tone;
  highlights: { title: string; text: string; project?: string }[];
}[] = [
  {
    title: 'Full Stack Developer',
    company: 'Samvitai',
    period: 'Jan 2026 – Present',
    tone: 'sky',
    highlights: [
      {
        title: 'Dashboards for Profirm360',
        project: 'profirm360',
        text: 'Built and maintained interactive dashboard modules and database-driven features on the Profirm360 business platform, integrating the frontend with backend services across multiple modules.',
      },
      {
        title: 'Testing and debugging',
        text: 'Owned testing and debugging of features end to end: manual testing, systematic debugging, and API optimization that improved reliability and reduced response latency.',
      },
      {
        title: 'Secure video for NoTutor',
        project: 'notutor',
        text: 'Engineered a secure video streaming pipeline for the NoTutor e-learning platform: Signed URL time-limited access, Domain Locking to block unauthorized embedding, and Dynamic Watermarking to deter screen-recording piracy.',
      },
    ],
  },
];

export const projects: {
  id: string;
  name: string;
  /** Used where the full name doesn't fit. */
  short?: string;
  kind: string;
  tone: Tone;
  summary: string;
  stack: string[];
}[] = [
  {
    id: 'profirm360',
    name: 'Profirm360',
    tone: 'blue',
    kind: 'Business management platform',
    summary:
      'Developed dashboard modules and database-driven features for a business management SaaS platform. Optimized complex SQL queries and improved API response times for a faster user experience.',
    stack: ['Node.js', 'Express.js', 'MySQL'],
  },
  {
    id: 'notutor',
    name: 'NoTutor',
    tone: 'coral',
    kind: 'Secure video streaming platform',
    summary:
      'Architected a three-layer content protection system to stop unauthorized access and piracy: Signed URLs that expire, domain-locked video embeds, and viewer-specific dynamic watermarks.',
    stack: ['Node.js', 'Python', 'Signed URLs', 'Domain Lock', 'Watermarking'],
  },
  {
    id: 'library',
    name: 'Library Management System',
    short: 'Library',
    tone: 'sun',
    kind: 'Full stack web application',
    summary:
      'Built a complete library management application with JWT-based authentication, RESTful CRUD APIs, and a normalized MySQL schema for books, members, and borrowing records.',
    stack: ['Node.js', 'Express.js', 'MySQL', 'JWT'],
  },
];

export interface EducationEntry {
  degree: string;
  school: string;
  start: number;
  end: number;
  result?: string;
}

/** Newest first, as on the resume. */
export const education: EducationEntry[] = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    school: 'Anil Neerukonda Institute of Technology and Sciences (ANITS), Visakhapatnam',
    start: 2022,
    end: 2026,
    result: 'CGPA 7.23',
  },
  {
    degree: 'Intermediate, MPC (Mathematics, Physics, Chemistry)',
    school: 'Narayana Junior College',
    start: 2020,
    end: 2022,
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    school: 'Dr KKR’s Gowtham School',
    start: 2019,
    end: 2020,
  },
];
