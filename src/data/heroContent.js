import {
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
    href: '#',
    label: 'Coding Profile',
  },
];

export const HERO_VIEWER_CONTENT = {
  recruiter: {
    badge: FULL_NAME,
    headline: 'I build reliable products with a strong engineering foundation.',
    headlineAccent: 'For teams that care about scale.',
    summaryLine: 'Software Engineer focused on practical systems, dependable delivery, and product-minded execution.',
    about:
      'I enjoy building software that balances clean user experience with strong backend design. I care about maintainable systems, thoughtful implementation, and shipping work that teams can trust.',
    primaryAction: {
      label: 'Let’s talk about your team',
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
    headline: 'I like building clear systems and learning through real implementation.',
    headlineAccent: 'Code, tradeoffs, and iteration.',
    summaryLine: 'React on the front end, backend systems underneath, and a steady focus on clean, readable engineering.',
    about:
      'I enjoy understanding how things are built end to end. My preference is simple architecture, readable code, and shipping features in a way that stays maintainable as the product grows.',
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
