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
      'I wanted to ask questions about my own documents and trust the answers, instead of a chatbot that guesses and cannot show where an answer came from.',
    solution:
      'Built a RAG app where users upload PDF, DOCX, TXT or Markdown files. Documents are chunked and embedded locally, stored in Postgres with pgvector, retrieved with reranking and answered by Gemini, with every answer quoting and linking its source passage.',
    impact:
      'Taught me how a retrieval pipeline works end to end, how to keep each user\'s data private with row-level security, and how to say "the documents don\'t cover this" instead of guessing.',
    stack: ['Next.js', 'TypeScript', 'Express.js', 'Supabase', 'PostgreSQL', 'AI'],
    githubUrl: 'https://github.com/GajendraKaushik/ask_your_file',
    demoUrl: '#',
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
