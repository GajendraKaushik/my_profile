import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ExternalLink, MapPin } from 'lucide-react';
import { EXPERIENCE_ENTRIES } from '../constants.js';
import { useViewer, VIEWER_TYPES } from '../context/ViewerContext.jsx';

function SectionHeading({ accent, isRecruiter }) {
  if (isRecruiter) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-12 md:mb-14"
      >
        <span
          className="inline-flex rounded-md px-3 py-1 text-xs uppercase tracking-[0.18em]"
          style={{
            background: `${accent}14`,
            color: accent,
          }}
        >
          Experience
        </span>
        <h2
          className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          style={{ color: 'var(--fg)' }}
        >
          Where I&apos;ve shipped
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7" style={{ color: 'var(--fg-2)' }}>
          Work that shaped how I think about ownership, delivery, and maintainable engineering.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="mb-12 md:mb-14"
    >
      <div className="flex items-center gap-3">
        <span style={{ color: accent }}>$</span>
        <span className="text-sm" style={{ color: 'var(--fg-3)' }}>
          git log --reverse -- career/
        </span>
      </div>
      <div
        className="mt-4 h-px w-full"
        style={{
          background: `linear-gradient(90deg, ${accent}40 0%, transparent 60%)`,
        }}
      />
    </motion.div>
  );
}

function RecruiterExperienceCard({ experience, accent, index }) {
  const recruiterHighlights = experience.recruiterHighlights ?? [];
  const recruiterSummary =
    experience.recruiterSummary ??
    'Built experience across delivery, ownership, and production-focused engineering work.';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      whileHover={{ y: -3 }}
      className="relative md:pl-16"
    >
      <div
        className="absolute left-0 top-6 hidden h-10 w-10 items-center justify-center rounded-full md:flex"
        style={{
          background: experience.current ? `${accent}18` : 'rgba(255,255,255,0.04)',
          border: `2px solid ${experience.current ? accent : 'rgba(255,255,255,0.12)'}`,
          boxShadow: experience.current ? `0 0 16px ${accent}35` : 'none',
        }}
      >
        {experience.current ? (
          <span
            className="block h-2 w-2 rounded-full"
            style={{
              background: accent,
            }}
          />
        ) : null}
      </div>

      <div
        className="rounded-2xl border px-5 py-6 md:px-7 md:py-7"
        style={{
          background: 'var(--bg-card)',
          borderColor: experience.current ? `${accent}30` : 'rgba(255,255,255,0.08)',
        }}
      >
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            {experience.current ? (
              <span
                className="inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.14em]"
                style={{
                  background: `${accent}18`,
                  color: accent,
                }}
              >
                Present
              </span>
            ) : null}

            <h3 className="mt-3 text-xl font-semibold" style={{ color: 'var(--fg)' }}>
              <a
                href={experience.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors"
                style={{ color: 'inherit' }}
              >
                {experience.company}
                <ExternalLink size={16} />
              </a>
            </h3>

            <div className="mt-3 flex flex-wrap gap-4 text-sm" style={{ color: 'var(--fg-2)' }}>
              <span className="inline-flex items-center gap-2">
                <Building2 size={16} style={{ color: accent }} />
                {experience.role}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} style={{ color: accent }} />
                {experience.location}
              </span>
            </div>
          </div>

          <div className="text-sm font-medium" style={{ color: 'var(--fg-3)' }}>
            {experience.period}
          </div>
        </div>

        <p className="max-w-3xl text-base leading-7" style={{ color: 'var(--fg-2)' }}>
          {recruiterSummary}
        </p>

        {recruiterHighlights.length > 0 ? (
          <ul className="mt-5 space-y-3">
            {recruiterHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm leading-7"
                style={{ color: 'var(--fg-2)' }}
              >
                <span
                  className="mt-2 block h-1.5 w-1.5 rounded-full"
                  style={{ background: accent }}
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          {experience.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border px-3 py-1 text-xs font-medium"
              style={{
                color: accent,
                borderColor: `${accent}30`,
                background: `${accent}10`,
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function DeveloperExperienceCard({ experience, accent, index }) {
  const developerTitle = experience.developerTitle ?? `feat: worked at ${experience.company}`;
  const developerNotes = experience.developerNotes ?? [
    '// core engineering work happened here.',
    '// stack, collaboration, and delivery habits all grew in this role.',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="rounded-2xl border p-5 md:p-6"
      style={{
        background: 'rgba(255,255,255,0.03)',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-sm" style={{ color: accent }}>
            commit {experience.period}
          </div>
          <h3 className="mt-2 text-lg font-semibold" style={{ color: 'var(--fg)' }}>
            {developerTitle}
          </h3>
        </div>

        <a
          href={experience.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm transition-colors"
          style={{ color: 'var(--fg-3)' }}
        >
          {experience.company}
          <ExternalLink size={15} />
        </a>
      </div>

      <div className="mt-4 rounded-xl border px-4 py-4" style={{ borderColor: `${accent}20` }}>
        <div className="mb-3 flex flex-wrap gap-4 text-sm" style={{ color: 'var(--fg-3)' }}>
          <span>{experience.role}</span>
          <span>{experience.location}</span>
          <span>{experience.employmentType}</span>
        </div>

        <div className="space-y-1 text-sm leading-7" style={{ color: 'var(--fg-2)' }}>
          {developerNotes.map((line, lineIndex) => (
            <p key={`${experience.company}-${lineIndex}`}>{line || '\u00A0'}</p>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {experience.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border px-3 py-1 text-xs font-medium"
            style={{
              color: 'var(--fg-2)',
              borderColor: 'rgba(255,255,255,0.10)',
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { accent, viewerType } = useViewer();
  const isRecruiter = viewerType === VIEWER_TYPES.recruiter;

  return (
    <section className="relative overflow-hidden py-20 md:py-24" style={{ background: 'var(--bg)' }}>
      <div
        className="absolute inset-0"
        style={{
          background: isRecruiter
            ? 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(242,192,120,0.05) 0%, transparent 70%)'
            : 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(34,211,238,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-8">
        <SectionHeading accent={accent} isRecruiter={isRecruiter} />

        {isRecruiter ? (
          <div className="relative space-y-8">
            <div
              className="absolute bottom-0 left-5 top-0 hidden w-px md:block"
              style={{
                background: `linear-gradient(180deg, ${accent}60 0%, ${accent}10 100%)`,
              }}
            />
            {EXPERIENCE_ENTRIES.map((experience, index) => (
              <RecruiterExperienceCard
                key={experience.company}
                experience={experience}
                accent={accent}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {EXPERIENCE_ENTRIES.map((experience, index) => (
              <DeveloperExperienceCard
                key={experience.company}
                experience={experience}
                accent={accent}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
