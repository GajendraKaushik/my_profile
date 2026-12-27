export const FULL_NAME = 'Gajendra Kaushik';
export const TITLE = 'Software Engineer';

export const EMAIL = 'gajendrakaushik128@gmail.com';
export const GITHUB_USERNAME = 'GajendraKaushik';
export const LINKEDIN_HANDLE = 'gaj3';

export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
export const LINKEDIN_URL = `https://www.linkedin.com/in/${LINKEDIN_HANDLE}/`;
export const MAILTO = `mailto:${EMAIL}`;
export const CODING_PROFILE_URL = 'https://takeuforward.org/profile/Gajendra_Kaushik';

export const PROFILE_PIC_URL = '/assets/profile.jpg';

export const RESUME_PDF_URL = '#';

export const DUMMY_PROJECTS = [
  {
    title: 'Ask Your Files',
    problem:
      'Long documents take too long to read, and the requirements that matter get buried. Reading a large file end to end to find the few points you need is slow, and it is easy to miss something important.',
    solution:
      'A RAG pipeline. Documents are split into chunks, embedded, and stored, so the app can find the parts that answer a question. Only those relevant, trimmed sections go to the LLM, and every answer quotes the source passage it came from.',
    impact:
      'Answers come back faster for large documents. Sending only the relevant context also cut the memory load on the LLM, which had been causing production crashes during deployment.',
    tried:
      'Build something that cuts the time to read a huge document and quickly pull out the requirements.',
    broke:
      'Deployment kept breaking from memory overload, because the context fed to the LLM was too large.',
    learned:
      'How to integrate AI into an app, build a RAG pipeline, and understand how its flow works.',
    stack: ['Next.js', 'TypeScript', 'Express.js', 'Supabase', 'PostgreSQL', 'AI'],
    githubUrl: 'https://github.com/GajendraKaushik/ask_your_file',
    demoUrl: 'https://ask-your-files.vercel.app',
    video: {
      src: '/videos/ask-your-files.mp4',
      poster: '/videos/ask-your-files-poster.jpg',
    },
  },
  {
    title: 'Expense Tracker',
    problem:
      'I wanted a personal expense tracker that stays correct under real client behaviour, where retries, refreshes and flaky networks can easily create duplicate expenses.',
    solution:
      'Built a React and Vite frontend with an Express API. Every create request carries an idempotency key, amounts are stored in paise to avoid floating-point drift, and the list supports category filters, sorting and a running total.',
    impact:
      'Helped me design for failure cases first, and showed me how a clean service and repository split keeps the logic testable and ready to move to a real database.',
    broke:
      'Nothing major has gone wrong yet. Fingers crossed it stays that way.',
    stack: ['React', 'Vite', 'Node.js', 'Express.js'],
    githubUrl: 'https://github.com/GajendraKaushik/FenmoProject',
    demoUrl: 'https://fenmo-project-frontend.vercel.app/',
    video: {
      src: '/videos/expense-tracker.mp4',
      poster: '/videos/expense-tracker-poster.jpg',
    },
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
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'RAG', iconKey: 'RAG' },
    ],
  },
  {
    label: 'Frontend Delivery',
    skills: [
      { name: 'React', iconKey: 'react' },
      { name: 'Angular', iconKey: 'angular' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'Git', iconKey: 'git' },
    ],
  },
  {
    label: 'Infra & AI',
    skills: [
      { name: 'AWS', iconKey: 'aws' },
      { name: 'Docker', iconKey: 'docker' },
      { name: 'LLM', iconKey: 'LLM' },
      { name: 'Claude', iconKey: 'Claude' },
    ],
  },
];

export const DEVELOPER_SKILLS = [
  { name: 'Python', iconKey: 'python', note: 'First language I actually liked.' },
  { name: 'React', iconKey: 'react', note: 'I understand hooks now. Took a while.' },
  { name: 'Angular', iconKey: 'angular', note: 'RxJS and I have a complicated relationship.' },
  { name: 'TypeScript', iconKey: 'typescript', note: 'Once you go typed, you never go back.' },
  { name: 'AWS', iconKey: 'aws', note: 'S3, EC2. Still afraid of billing alerts.' },
  { name: 'Docker', iconKey: 'docker', note: 'Build. Package. Ship.' },
  { name: 'MongoDB', iconKey: 'mongodb', note: 'Schema-less, until you wish you had one.' },
  { name: 'Git', iconKey: 'git', note: 'git blame → git shame → git fix.' },
  { name: 'Node.js', iconKey: 'nodejs', note: 'Async all the way down.' },
  { name: 'LLM', iconKey: 'LLM', note: 'Used with Gemini in Ask Your Files.' },
  { name: 'RAG', iconKey: 'RAG', note: 'Chunking, embeddings and reranking with pgvector.' },
  { name: 'Claude', iconKey: 'Claude', note: 'Plan. Automate. Ship fast.' },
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
    recruiterSummary:
      'Full-stack engineer building customer-facing apps across frontend, backend, cloud and DevOps, with a focus on API performance, CI/CD and maintainable architecture.',
    recruiterHighlights: [
      'Cut API data-retrieval latency by 20% with GraphQL and REST APIs in Node.js.',
      'Built serverless workflows with AWS Lambda, AppSync and Step Functions, using DynamoDB and S3.',
      'Improved response times by 25% with backend cursor pagination on high-traffic workflows.',
      'Built reusable Angular and React components in TypeScript, cutting feature rollout time by 15%.',
      'Built an advanced search and filtering library that reduced user effort by 30%.',
      'Built GitLab CI/CD pipelines and automated AWS provisioning with Terraform, cutting deployment time by 15%.',
      'Set up Cypress E2E and unit-test coverage for critical workflows.',
      'Designed a hub-and-spoke repository architecture, cutting codebase exploration time by 40%.',
      'Integrated LLMs and AI agents into debugging, test generation and code review workflows.',
    ],
    developerTitle: 'feat: worked at Humanetics India',
    developerNotes: [
      '// cut API latency 20% with GraphQL + REST on Node.js.',
      '// serverless flows on Lambda, AppSync and Step Functions.',
      '// GitLab CI/CD + Terraform: deploys 15% faster.',
      '// hub-and-spoke repos: 40% less time lost in the codebase.',
    ],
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
    recruiterSummary:
      'Early-career Python backend work and monitoring for networking systems.',
    recruiterHighlights: [
      'Developed and debugged Python backend components for networking systems, improving reliability for enterprise users.',
      'Built Grafana dashboards for real-time system visibility, speeding up issue detection and troubleshooting.',
    ],
    developerTitle: 'feat: worked at Cisco Systems',
    developerNotes: [
      '// Python backend components for networking systems.',
      '// Grafana dashboards for real-time system visibility.',
      '// first hands-on experience of the SDLC.',
      '// learned to map requirements to AWS use cases.',
      '// first time hands-on with CI/CD pipelines and DevOps tools.',
    ],
    skills: ['Python', 'JavaScript', 'CI/CD', 'AWS', 'Terraform', 'Git', 'AI'],
  },
];
