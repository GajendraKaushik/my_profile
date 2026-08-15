import {
  CODING_PROFILE_URL,
  FULL_NAME,
  GITHUB_URL,
  LINKEDIN_URL,
  MAILTO,
  PROFILE_PIC_URL,
  RESUME_PDF_URL,
  TITLE,
} from '../constants.js';

export const HERO_PROFILE = {
  fullName: FULL_NAME,
  title: TITLE,
  profileImageUrl: PROFILE_PIC_URL,
  resumeUrl: RESUME_PDF_URL,
};

export const HERO_SOCIAL_LINKS = [
  {
    iconKey: 'github',
    href: GITHUB_URL,
    label: 'GitHub',
  },
  {
    iconKey: 'linkedin',
    href: LINKEDIN_URL,
    label: 'LinkedIn',
  },
  {
    iconKey: 'mail',
    href: MAILTO,
    label: 'Email',
  },
  {
    iconKey: 'code',
    href: CODING_PROFILE_URL,
    label: 'Coding Profile',
  },
];

export const HERO_VIEWER_CONTENT = {
  recruiter: {
    badge: FULL_NAME,
    headline: 'I build products users enjoy',
    headlineAccent: 'and engineers trust.',
    summaryLine: '3 years • Angular • React • Node.js • GraphQL • AWS • Building software that scales with teams.',
    about:
      'Software Engineer specializing in Angular, React, Node.js, GraphQL, and AWS. I enjoy building scalable web applications with reusable systems, maintainable code, and seamless user experiences that teams can confidently build on.',
    primaryAction: {
      label: 'Let’s talk how can i help your team',
      href: MAILTO,
      external: false,
    },
    secondaryAction: {
      label: 'View resume',
      href: RESUME_PDF_URL,
      external: true,
    },
  },
  developer: {
    badge: FULL_NAME,
    headline: 'Understand the product.',
    headlineAccent: 'Everything else follows.',
    summaryLine: 'Break complex problems into simple systems.',
    about: 'I enjoy understanding the product before writing code. Once the problem is clear, I break it down into smaller, manageable systems and focus on solving one problem at a time. I believe this leads to simpler architecture, cleaner code, and software that is easier to maintain as it grows.',
    primaryAction: {
      label: 'See my GitHub work',
      href: GITHUB_URL,
      external: true,
    },
    secondaryAction: {
      label: 'View resume',
      href: RESUME_PDF_URL,
      external: true,
    },
  },
};
