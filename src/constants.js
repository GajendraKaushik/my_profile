export const FULL_NAME = 'Gajendra Kaushik';
export const TITLE = 'Software Engineer';

export const EMAIL = 'gajendrakaushik128@gmail.com';
export const GITHUB_USERNAME = 'GajendraKaushik';
export const LINKEDIN_HANDLE = 'gaj3';

export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
export const LINKEDIN_URL = `https://www.linkedin.com/in/${LINKEDIN_HANDLE}/`;
export const MAILTO = `mailto:${EMAIL}`;
export const CODING_PROFILE_URL = 'https://takeuforward.org/profile/Gajendra_Kaushik';

export const PROFILE_PIC_URL =
  'https://github.com/GajendraKaushik/certificates_and_achievements/raw/main/Images/black.jpeg';

export const RESUME_PDF_URL = '#';

export const DUMMY_PROJECTS = [
  {
    title: 'Sports Store',
    problem:
      'I wanted to build a full-stack sports store where users can browse products, manage carts, and complete a complete purchase flow.',
    solution:
      'Built the application from scratch using a modular React, Node.js, Express, and MongoDB architecture with reusable frontend and backend layers.',
    impact:
      'Helped me learn system design, modular development, and how to structure a real product end to end instead of building isolated features.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    title: 'Video to Script',
    problem:
      'I wanted to design a backend workflow that can take a video source, extract transcript content, and turn it into a usable script through a production-minded pipeline.',
    solution:
      'Planned the system in layered phases with Express services, persistence, transcript processing, provider abstractions, and later AI-driven translation and script generation.',
    impact:
      'Strengthened my understanding of backend architecture, phased system design, clean interfaces, and how to grow a complex workflow without overbuilding too early.',
    stack: ['Node.js', 'Express', 'MongoDB', 'API', 'AI'],
    githubUrl: '#',
    demoUrl: '#',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Tailwind', 'Vite', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs', 'Auth (JWT)'],
  },
  {
    title: 'Cloud & Tools',
    skills: ['AWS', 'Git', 'CI/CD', 'PostgreSQL', 'Terraform'],
  },
];

export const RECRUITER_SKILL_GROUPS = [
  {
    label: 'Backend Systems',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'expressjs' },
      { name: 'GraphQL', iconKey: 'graphql' },
    ],
  },
  {
    label: 'Frontend Delivery',
    skills: [
      { name: 'React', iconKey: 'react' },
      { name: 'Angular', iconKey: 'angular' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'Tailwind', iconKey: 'tailwind' },
    ],
  },
  {
    label: 'Infra & Tools',
    skills: [
      { name: 'AWS', iconKey: 'aws' },
      { name: 'Docker', iconKey: 'docker' },
      { name: 'Terraform', iconKey: 'terraform' },
      { name: 'MongoDB', iconKey: 'mongodb' },
    ],
  },
];

export const DEVELOPER_SKILLS = [
  { name: 'Django', iconKey: 'django', note: 'Where I live. 2 years deep.' },
  { name: 'Python', iconKey: 'python', note: 'First language I actually liked.' },
  { name: 'Spring Boot', iconKey: 'springboot', note: 'Enterprise APIs. Hibernate made me cry once.' },
  { name: 'React', iconKey: 'react', note: 'I understand hooks now. Took a while.' },
  { name: 'Angular', iconKey: 'angular', note: 'RxJS and I have a complicated relationship.' },
  { name: 'TypeScript', iconKey: 'typescript', note: 'Once you go typed, you never go back.' },
  { name: 'PostgreSQL', iconKey: 'postgresql', note: 'Indexes are magic. Write the query plan.' },
  { name: 'AWS', iconKey: 'aws', note: 'S3, EC2. Still afraid of billing alerts.' },
  { name: 'Docker', iconKey: 'docker', note: '"Works on my machine" — now ships everywhere.' },
  { name: 'MongoDB', iconKey: 'mongodb', note: 'Schema-less, until you wish you had one.' },
  { name: 'Git', iconKey: 'git', note: 'git blame → git shame → git fix.' },
  { name: 'Node.js', iconKey: 'nodejs', note: 'Async all the way down.' },
];

export const EXPERIENCE_ENTRIES = [
  {
    role: 'Software Engineer',
    company: 'Humanetics India',
    url: 'https://www.humaneticsgroup.com/',
    location: 'Bengaluru, India',
    employmentType: 'Full-time',
    period: 'Current',
    current: true,
    skills: ['Angular','Reactjs', 'Nodejs', 'TypeScript', 'CI/CD', 'AWS', 'PostgreSQL', 'Terraform', 'AI', 'Python'],
  },
  {
    role: 'Graduate Engineer',
    company: 'Cisco Systems',
    url: 'https://www.cisco.com/',
    location: 'Bengaluru, India',
    employmentType: 'Full-time',
    period: 'Previous',
    current: false,
    skills: ['Python', 'JavaScript', 'CI/CD', 'AWS', 'Terraform', 'Git', 'AI'],
  },
];
