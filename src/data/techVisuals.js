import {
  SiAmazon,
  SiAngular,
  SiGraphql,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTerraform,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { FaDatabase } from 'react-icons/fa';

export const techVisuals = {
  LLM: {
    assetPath: '/assets/llm.svg',
    label: 'LLM',
    shortLabel: 'LLM',
  },
  Claude: {
    assetPath: '/assets/claude.png',
    label: 'Claude',
    shortLabel: 'Cl',
  },
  RAG: {
    assetPath: '/assets/rag.svg',
    label: 'RAG',
    shortLabel: 'RAG',
  },
  AI: {
    label: 'AI',
    shortLabel: 'AI',
  },
  Angular: {
    assetPath: '/assets/angular.png',
    label: 'Angular',
    shortLabel: 'Ng',
  },
  angular: {
    assetPath: '/assets/angular.png',
    label: 'Angular',
    shortLabel: 'Ng',
  },
  API: {
    label: 'API',
    shortLabel: 'API',
  },
  'CI/CD': {
    label: 'CI/CD',
    shortLabel: 'CI',
  },
  Database: {
    icon: FaDatabase,
    label: 'Database',
    shortLabel: 'DB',
  },
  'Express.js': {
    assetPath: '/assets/express.png',
    label: 'Express.js',
    shortLabel: 'Ex',
  },
  expressjs: {
    assetPath: '/assets/express.png',
    label: 'Express.js',
    shortLabel: 'Ex',
  },
  GraphQL: {
    icon: SiGraphql,
    label: 'GraphQL',
    shortLabel: 'GQ',
  },
  graphql: {
    icon: SiGraphql,
    label: 'GraphQL',
    shortLabel: 'GQ',
  },
  JavaScript: {
    assetPath: '/assets/javascript.png',
    label: 'JavaScript',
    shortLabel: 'JS',
  },
  'Node.js': {
    assetPath: '/assets/node.png',
    label: 'Node.js',
    shortLabel: 'Node',
  },
  Nodejs: {
    assetPath: '/assets/node.png',
    label: 'Node.js',
    shortLabel: 'Node',
  },
  PostgreSQL: {
    assetPath: '/assets/postgres.png',
    label: 'PostgreSQL',
    shortLabel: 'PG',
  },
  Python: {
    assetPath: '/assets/python.png',
    label: 'Python',
    shortLabel: 'Py',
  },
  React: {
    assetPath: '/assets/react.png',
    label: 'React',
    shortLabel: 'Rx',
  },
  Reactjs: {
    assetPath: '/assets/react.png',
    label: 'React.js',
    shortLabel: 'Rx',
  },
  Terraform: {
    icon: SiTerraform,
    label: 'Terraform',
    shortLabel: 'Tf',
  },
  terraform: {
    icon: SiTerraform,
    label: 'Terraform',
    shortLabel: 'Tf',
  },
  TypeScript: {
    assetPath: '/assets/typescript.png',
    label: 'TypeScript',
    shortLabel: 'TS',
  },
  AWS: {
    assetPath: '/assets/aws.png',
    label: 'AWS',
    shortLabel: 'AWS',
  },
  aws: {
    assetPath: '/assets/aws.png',
    label: 'AWS',
    shortLabel: 'AWS',
  },
  MongoDB: {
    assetPath: '/assets/mongo.png',
    label: 'MongoDB',
    shortLabel: 'MG',
  },
  mongodb: {
    assetPath: '/assets/mongo.png',
    label: 'MongoDB',
    shortLabel: 'MG',
  },
  Git: {
    assetPath: '/assets/git.png',
    label: 'Git',
    shortLabel: 'Git',
  },
  git: {
    assetPath: '/assets/git.png',
    label: 'Git',
    shortLabel: 'Git',
  },
  Java: {
    assetPath: '/assets/java.png',
    label: 'Java',
    shortLabel: 'Jv',
  },
  java: {
    assetPath: '/assets/java.png',
    label: 'Java',
    shortLabel: 'Jv',
  },
  'Next.js': {
    assetPath: '/assets/nextjs.png',
    label: 'Next.js',
    shortLabel: 'Nx',
  },
  Supabase: {
    icon: SiSupabase,
    label: 'Supabase',
    shortLabel: 'Sb',
  },
  Vite: {
    icon: SiVite,
    label: 'Vite',
    shortLabel: 'Vt',
  },
  'Spring Boot': {
    assetPath: '/assets/spring.png',
    label: 'Spring Boot',
    shortLabel: 'SB',
  },
  springboot: {
    assetPath: '/assets/spring.png',
    label: 'Spring Boot',
    shortLabel: 'SB',
  },
  Tailwind: {
    assetPath: '/assets/Tailwind.png',
    label: 'Tailwind',
    shortLabel: 'Tw',
  },
  tailwind: {
    assetPath: '/assets/Tailwind.png',
    label: 'Tailwind',
    shortLabel: 'Tw',
  },
  typescript: {
    assetPath: '/assets/typescript.png',
    label: 'TypeScript',
    shortLabel: 'TS',
  },
  react: {
    assetPath: '/assets/react.png',
    label: 'React',
    shortLabel: 'Rx',
  },
  python: {
    assetPath: '/assets/python.png',
    label: 'Python',
    shortLabel: 'Py',
  },
  postgresql: {
    assetPath: '/assets/postgres.png',
    label: 'PostgreSQL',
    shortLabel: 'PG',
  },
  nodejs: {
    assetPath: '/assets/node.png',
    label: 'Node.js',
    shortLabel: 'Node',
  },
  docker: {
    assetPath: '/assets/docker.png',
    label: 'Docker',
    shortLabel: 'Dk',
  },
  django: {
    assetPath: '/assets/python.png',
    label: 'Django',
    shortLabel: 'Dj',
  },
};

export function getTechVisual(techName) {
  return techVisuals[techName] ?? {
    label: techName,
    shortLabel: techName.slice(0, 2).toUpperCase(),
  };
}
