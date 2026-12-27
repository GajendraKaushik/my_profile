import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Play } from 'lucide-react';
import { DUMMY_PROJECTS } from '../../constants.js';
import { useViewer, VIEWER_TYPES } from '../../context/ViewerContext.jsx';
import { getTechVisual } from '../../data/techVisuals.js';
import ConstellationBackground from '../Shared/ConstellationBackground.jsx';

function SectionLabel({ children, color }) {
  return (
    <div className="text-xs font-mono tracking-[0.22em] uppercase" style={{ color }}>
      {children}
    </div>
  );
}

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function ProjectVideo({ video, title, accent }) {
  const videoRef = useRef(null);
  const [reducedMotion] = useState(prefersReducedMotion);
  const [userStarted, setUserStarted] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || reducedMotion || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.play().catch(() => {});
        } else {
          element.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const showPlayButton = reducedMotion && !userStarted;

  const handlePlay = () => {
    setUserStarted(true);
    videoRef.current?.play().catch(() => {});
  };

  return (
    <div
      className="relative mb-6 aspect-video w-full overflow-hidden rounded-xl border"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        preload="none"
        controls={userStarted}
        aria-label={`${title} preview video`}
      />
      {showPlayButton && (
        <button
          type="button"
          onClick={handlePlay}
          className="absolute inset-0 flex items-center justify-center"
          aria-label={`Play ${title} preview`}
        >
          <span
            className="flex h-14 w-14 items-center justify-center rounded-full border backdrop-blur-sm"
            style={{
              color: accent,
              borderColor: 'rgba(255,255,255,0.18)',
              background: 'rgba(8,12,20,0.6)',
            }}
          >
            <Play size={22} />
          </span>
        </button>
      )}
    </div>
  );
}

// Same data in both modes; only the layout, order, labels and link emphasis change.
const SECTION_ORDER = {
  recruiter: [
    { key: 'impact', label: 'Impact' },
    { key: 'problem', label: 'Challenge' },
    { key: 'solution', label: 'What I delivered' },
  ],
};

// Developer story lines. Falls back to the shared fields until dedicated copy exists.
// "broke" only renders when a project has it, so nothing is invented.
const DEVELOPER_NOTES = [
  { key: 'tried', label: 'What I tried', get: (p) => p.tried ?? p.problem },
  { key: 'broke', label: 'What broke', get: (p) => p.broke },
  { key: 'learned', label: 'What I learned', get: (p) => p.learned ?? p.impact },
];

const DEVELOPER_NOTE_COLORS = {
  tried: null, // uses the mode accent
  broke: '#f87171',
  learned: '#34d399',
};

const SECTION_TITLES = {
  recruiter: { label: 'Projects', heading: 'Things I built' },
  developer: { heading: 'git log --reverse -- projects/' },
};

const SECTION_COPY = {
  recruiter: 'what I built • the impact it had • how it was delivered',
};

function TechChips({ project, accent, chipClass }) {
  return (
    <>
      {project.stack.map((tech) => {
        const techVisual = getTechVisual(tech);
        const IconComponent = techVisual.icon;
        const assetPath = techVisual.assetPath;

        return (
          <div
            key={tech}
            className={`inline-flex items-center gap-2 rounded-xl border font-semibold ${chipClass}`}
            style={{
              color: 'var(--fg-2)',
              borderColor: 'rgba(255,255,255,0.10)',
              background: 'rgba(255,255,255,0.03)',
            }}
            title={techVisual.label}
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-md"
              style={{
                color: accent,
                background: `${accent}10`,
              }}
            >
              {assetPath ? (
                <img
                  src={assetPath}
                  alt={techVisual.label}
                  className="h-4 w-4 object-contain"
                  draggable="false"
                />
              ) : IconComponent ? (
                <IconComponent size={14} />
              ) : (
                <span className="text-[10px] font-mono">{techVisual.shortLabel}</span>
              )}
            </span>
            <span className="font-mono">{techVisual.label}</span>
          </div>
        );
      })}
    </>
  );
}

function ProjectLinks({ project, accent, isRecruiter }) {
  const hasDemo = project.demoUrl && project.demoUrl !== '#';

  const codeLink = (
    <a
      key="code"
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 transition-colors"
      style={{ color: accent }}
    >
      View Code <Github size={16} />
    </a>
  );

  const demoLink = hasDemo ? (
    <a
      key="demo"
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 transition-colors"
      style={{ color: isRecruiter ? accent : 'var(--fg-3)' }}
    >
      Live Demo <ExternalLink size={16} />
    </a>
  ) : null;

  return <>{isRecruiter ? [demoLink, codeLink] : [codeLink, demoLink]}</>;
}

// Developer layout: git-log commit card. Story lines sit on the card, labelled by meaning.
function DeveloperProjectCard({ project, accent, index }) {
  const commitTitle = project.developerTitle ?? `feat: ${project.title}`;
  const notes = DEVELOPER_NOTES.map((note) => ({ ...note, text: note.get(project) })).filter((n) => n.text);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="flex h-full flex-col rounded-xl border p-5 md:p-6"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}
    >
      <div className="text-sm font-mono" style={{ color: accent }}>
        commit {index === 0 ? 'Latest' : 'Earlier'}
      </div>
      <h3 className="mt-2 text-lg font-semibold font-mono" style={{ color: 'var(--fg)' }}>
        {commitTitle}
      </h3>

      <div className="mt-5 space-y-4">
        {notes.map(({ key, label, text }) => (
          <div key={key}>
            <span
              className="block font-mono text-[11px] uppercase tracking-[0.12em]"
              style={{ color: DEVELOPER_NOTE_COLORS[key] ?? accent }}
            >
              {label}
            </span>
            <p className="mt-1 text-sm leading-7" style={{ color: 'var(--fg-2)' }}>
              {text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {project.stack.map((tech) => {
          const techVisual = getTechVisual(tech);
          const IconComponent = techVisual.icon;
          return (
            <span key={tech} title={techVisual.label} className="flex h-5 w-5 items-center justify-center" style={{ color: 'var(--fg-2)' }}>
              {techVisual.assetPath ? (
                <img src={techVisual.assetPath} alt={techVisual.label} className="h-5 w-5 object-contain" draggable="false" />
              ) : IconComponent ? (
                <IconComponent size={18} />
              ) : (
                <span className="text-[10px] font-mono">{techVisual.shortLabel}</span>
              )}
            </span>
          );
        })}
      </div>

      <div className="mt-auto flex flex-wrap gap-6 pt-5 text-sm font-mono">
        <ProjectLinks project={project} accent={accent} isRecruiter={false} />
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, accent, isRecruiter, index }) {
  if (!isRecruiter) {
    return <DeveloperProjectCard project={project} accent={accent} index={index} />;
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border p-6 sm:p-7 backdrop-blur-sm"
      style={{
        borderColor: 'var(--border)',
        background: 'var(--bg-card)',
      }}
    >
      {project.video && <ProjectVideo video={project.video} title={project.title} accent={accent} />}

      <h3
        className="text-xl sm:text-2xl font-semibold font-mono tracking-tight"
        style={{ color: 'var(--fg)' }}
      >
        {project.title}
      </h3>

      <div className="mt-6 space-y-5">
        {SECTION_ORDER.recruiter.map(({ key, label }) => (
          <div key={key} className="space-y-2">
            <SectionLabel color={accent}>{label}</SectionLabel>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--fg-2)' }}>
              {project[key]}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <TechChips project={project} accent={accent} chipClass="px-2.5 py-1.5 text-[11px]" />
      </div>

      <div className="mt-6 flex flex-wrap gap-6 text-sm font-mono">
        <ProjectLinks project={project} accent={accent} isRecruiter />
      </div>
    </motion.div>
  );
}

export default function ProjectSection() {
  const { accent, viewerType } = useViewer();
  const isRecruiter = viewerType === VIEWER_TYPES.recruiter;
  const copy = isRecruiter ? SECTION_TITLES.recruiter : SECTION_TITLES.developer;
  const subtitle = SECTION_COPY.recruiter;

  return (
    <section className="py-14 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'var(--bg)' }} />
      <ConstellationBackground accent={accent} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {isRecruiter ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="mb-10 md:mb-14"
          >
            <span
              className="inline-block mb-3 rounded-md border px-3 py-1 text-xs font-mono tracking-[0.16em] uppercase"
              style={{ background: `${accent}14`, borderColor: `${accent}25`, color: accent }}
            >
              {copy.label}
            </span>

            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight"
              style={{ color: 'var(--fg)' }}
            >
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm md:text-base" style={{ color: 'var(--fg-3)' }}>
              {subtitle}
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-10 md:mb-14"
          >
            <div className="flex items-center gap-3">
              <span style={{ color: accent }}>$</span>
              <span className="text-sm" style={{ color: 'var(--fg-3)' }}>
                {copy.heading}
              </span>
            </div>
            <div
              className="mt-4 h-px w-full"
              style={{ background: `linear-gradient(90deg, ${accent}40 0%, transparent 60%)` }}
            />
          </motion.div>
        )}

        <div className={isRecruiter ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'grid grid-cols-1 md:grid-cols-2 gap-5'}>
          {DUMMY_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              accent={accent}
              isRecruiter={isRecruiter}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
