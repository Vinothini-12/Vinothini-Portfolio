// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Vinothini S',
  firstName: 'Vinothini',
  role: 'Associate Software Developer',
  location: 'Chennai, India',
  email: 'vinonivetha430@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vinothini-saravanan-353a6b23b/',
  github: 'https://github.com/Vinothini-12',
  resume: '/Vinothini_resume.pdf',
  availability: 'Open to full-time roles',
  headline: 'Associate Software Developer',
  summary:
    'Associate Software Developer with 1.8+ years building a multi-tenant SaaS property management platform. I work across React interfaces, REST and GraphQL APIs, authentication and PostgreSQL, and ship with Docker, Kubernetes and Jenkins.',
};

// About me. First draft based on the résumé — edit to make it yours.
export const about = [
  {
    title: 'What I enjoy building',
    text: 'The parts of a product that have to be right: sign-in and permissions, booking and data rules, and APIs other screens depend on. I like turning a tricky business rule into simple, tested code.',
  },
  {
    title: 'What I’m learning now',
    text: 'Going deeper into PostgreSQL and TypeScript, and using AI tools like Claude and Cursor to work faster while keeping quality high.',
  },
  {
    title: 'What I’m looking for',
    text: 'A full-stack or frontend developer role on a product team, where I can own features end to end — from the UI to the database — and keep growing.',
  },
];

export const stats = {
  years: '1.8+',
  tests: 134,
};

export const job = {
  title: 'Associate Software Developer',
  company: 'Appilite Inc.',
  client: 'PropertyAutomate',
  period: 'Jan 2025 – Present',
  location: 'Chennai',
  summary: 'End-to-end features for a multi-tenant SaaS property management platform.',
  points: [
    {
      title: 'Full-stack features',
      text: 'Built and maintained features across ReactJS, NodeJS and PostgreSQL, with tenant-specific data management.',
    },
    {
      title: 'Reusable UI',
      text: 'Turned designs into responsive Material UI components: forms, tables, dialogs and interactive screens, with state in Context API.',
    },
    {
      title: 'APIs',
      text: 'Designed and integrated REST and GraphQL APIs with ExpressJS and Fastify for web and mobile workflows.',
    },
    {
      title: 'Auth & security',
      text: 'Improved centralized authentication with JWT, bcrypt, Microsoft SSO and role-based access control, including token refresh and protected routes.',
    },
    {
      title: 'Data layer',
      text: 'Implemented business logic and service integrations with PostgreSQL, KnexJS and ObjectionJS.',
    },
    {
      title: 'Shipping',
      text: 'Worked on release workflows with Docker, Kubernetes and Jenkins CI/CD alongside QA and product teams.',
    },
  ],
};

export const stack = [
  { group: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'Python'] },
  { group: 'Frontend', items: ['React', 'Material UI', 'Tailwind CSS', 'Context API', 'Vite'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Fastify', 'REST', 'GraphQL', 'WebSocket'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Knex.js', 'Objection.js'] },
  { group: 'Auth & security', items: ['JWT', 'bcrypt', 'Microsoft SSO', 'RBAC'] },
  { group: 'DevOps', items: ['Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Git'] },
];

export const academic = [
  { name: 'Cognitive ReHab', year: '2023', text: 'A gamified app supporting people recovering from cognitive impairments.' },
  { name: 'IoT Health Monitor', year: '2022–23', text: 'Streams a patient’s vitals to an app, with an emergency alert button.' },
];

export const education = {
  degree: 'B.Tech, Information Technology',
  school: 'KCG College of Technology',
  period: '2020 – 2024',
  cgpa: '7.9',
  extra: 'INNOCON inter-college competition, 2023',
};
