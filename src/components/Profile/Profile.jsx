import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileDown } from 'lucide-react';
import { LuCode, LuGithub, LuLinkedin, LuMail } from 'react-icons/lu';
import { HERO_PROFILE, HERO_SOCIAL_LINKS, HERO_VIEWER_CONTENT } from '../../data/heroContent.js';
import { useViewer, VIEWER_TYPES } from '../../context/ViewerContext.jsx';
import './Profile.css';

const socialIconMap = {
  code: LuCode,
  github: LuGithub,
  linkedin: LuLinkedin,
  mail: LuMail,
};

function ActionButton({ action, accent, isPrimary, children }) {
  return (
    <motion.a
      href={action.href}
      target={action.external ? '_blank' : undefined}
      rel={action.external ? 'noopener noreferrer' : undefined}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="group inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-colors"
      style={
        isPrimary
          ? {
              background: accent,
              color: '#000',
              boxShadow: `0 4px 14px ${accent}35`,
            }
          : {
              color: 'var(--fg)',
              border: '1px solid var(--border)',
              background: 'transparent',
            }
      }
    >
      {action.label}
      {children}
    </motion.a>
  );
}

function SocialLinks({ accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="flex flex-wrap gap-4"
    >
      {HERO_SOCIAL_LINKS.map((link) => {
        const IconComponent = socialIconMap[link.iconKey];

        return (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            className="profile-hero__social-link flex h-11 w-11 items-center justify-center rounded-full border transition-colors"
            style={{
              color: 'var(--fg-2)',
              borderColor: `${accent}25`,
              background: 'rgba(255,255,255,0.03)',
            }}
            title={link.label}
          >
            <IconComponent size={20} />
          </motion.a>
        );
      })}
    </motion.div>
  );
}

function ProfileImage({ accent }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16 }}
        className="profile-hero__mobile-image relative mx-auto w-full max-w-[18rem] overflow-hidden rounded-[1.75rem] border p-2 md:hidden"
        style={{
          borderColor: `${accent}30`,
          boxShadow: `0 18px 40px ${accent}18`,
        }}
      >
        <img
          src={HERO_PROFILE.profileImageUrl}
          alt={HERO_PROFILE.fullName}
          className="h-full w-full rounded-[1.3rem] object-cover"
          draggable="false"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative hidden md:flex md:items-center md:justify-center"
      >
        <div
          className="absolute h-72 w-72 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`,
          }}
        />
        <div
          className="profile-hero__image-shell relative h-80 w-80 overflow-hidden rounded-[2rem] border p-2"
          style={{
            borderColor: `${accent}30`,
            boxShadow: `0 20px 60px ${accent}18`,
          }}
        >
          <img
            src={HERO_PROFILE.profileImageUrl}
            alt={HERO_PROFILE.fullName}
            className="h-full w-full rounded-[1.5rem] object-cover"
            draggable="false"
          />
        </div>
      </motion.div>
    </>
  );
}

export default function Profile() {
  const { accent, viewerType } = useViewer();
  const isRecruiter = viewerType === VIEWER_TYPES.recruiter;
  const heroContent = isRecruiter
    ? HERO_VIEWER_CONTENT.recruiter
    : HERO_VIEWER_CONTENT.developer;

  return (
    <section
      id="about"
      className="profile-hero relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      <div className="absolute inset-0" style={{ background: 'var(--bg)' }} />
      <div
        className="profile-hero__overlay absolute inset-0"
        style={{
          background: isRecruiter
            ? 'radial-gradient(ellipse at center, rgba(242,192,120,0.08) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at center, rgba(34,211,238,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto grid min-h-[100dvh] max-w-6xl grid-cols-1 items-center gap-14 px-6 py-24 md:grid-cols-[1.2fr_0.8fr] md:px-8">
        <motion.div
          key={viewerType}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-8"
        >
          <div className="space-y-5">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.35 }}
              className="inline-flex rounded-full px-4 py-2 text-sm font-medium"
              style={{
                background: `${accent}18`,
                color: accent,
              }}
            >
              {heroContent.badge}
            </motion.span>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.35 }}
              className="text-sm font-medium uppercase tracking-[0.24em]"
              style={{ color: 'var(--fg-3)' }}
            >
              {HERO_PROFILE.title}
            </motion.p>

            <div className="space-y-3">
              <h1
                className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
                style={{ color: 'var(--fg)' }}
              >
                <span className="block">{heroContent.headline}</span>
                <span style={{ color: accent }}>{heroContent.headlineAccent}</span>
              </h1>

              <p
                className="profile-hero__summary max-w-3xl text-sm sm:text-base"
                style={{
                  color: accent,
                }}
              >
                {heroContent.summaryLine}
              </p>

              <p
                className="max-w-3xl text-base leading-8 sm:text-lg"
                style={{ color: 'var(--fg-2)' }}
              >
                {heroContent.about}
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <ActionButton action={heroContent.primaryAction} accent={accent} isPrimary>
              <ArrowRight
                size={18}
                className="ml-1 transition-transform duration-200 group-hover:translate-x-1"
              />
            </ActionButton>
            <ActionButton action={heroContent.secondaryAction} accent={accent} isPrimary={false}>
              <FileDown size={18} />
            </ActionButton>
          </motion.div>

          <SocialLinks accent={accent} />
        </motion.div>

        <ProfileImage accent={accent} />
      </div>
    </section>
  );
}
