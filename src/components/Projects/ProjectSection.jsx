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

// Same data in both modes; only the order, labels and link emphasis change.
const SECTION_ORDER = {
  recruiter: [
    { key: 'impact', label: 'Impact' },
    { key: 'problem', label: 'Challenge' },
    { key: 'solution', label: 'What I delivered' },
  ],
  developer: [
    { key: 'problem', label: 'Problem' },
    { key: 'solution', label: 'Solution' },
    { key: 'impact', label: 'Impact' },
  ],
};

const SECTION_TITLES = {
  recruiter: { label: 'Projects', heading: 'Things I built' },
  developer: { label: '// projects', heading: 'What I actually built' },
};

const SECTION_COPY = {
  recruiter: 'what I built • the impact it had • how it was delivered',
  developer: 'personal projects • real decisions • code on GitHub',
};

function ProjectCard({ project, accent, isRecruiter }) {
  const sections = SECTION_ORDER[isRecruiter ? 'recruiter' : 'developer'];
  const chipClass = isRecruiter
    ? 'px-2.5 py-1.5 text-[11px]'
    : 'px-3 py-2 text-xs';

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

  const demoLink = project.demoUrl && project.demoUrl !== '#' ? (
    <a
      key="demo"
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 transition-colors"
      style={{ color: accent }}
    >
      Live Demo <ExternalLink size={16} />
    </a>
  ) : null;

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
        {sections.map(({ key, label }) => (
          <div key={key} className="space-y-2">
            <SectionLabel color={accent}>{label}</SectionLabel>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--fg-2)' }}>
              {project[key]}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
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
      </div>

      <div className="mt-6 flex flex-wrap gap-6 text-sm font-mono">
        {isRecruiter ? [demoLink, codeLink] : [codeLink, demoLink]}
      </div>
    </motion.div>
  );
}

export default function ProjectSection() {
  const { accent, viewerType } = useViewer();
  const isRecruiter = viewerType === VIEWER_TYPES.recruiter;
  const copy = isRecruiter ? SECTION_TITLES.recruiter : SECTION_TITLES.developer;
  const subtitle = SECTION_COPY[isRecruiter ? 'recruiter' : 'developer'];

  return (
    <section className="py-14 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'var(--bg)' }} />
      <ConstellationBackground accent={accent} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DUMMY_PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} accent={accent} isRecruiter={isRecruiter} />
          ))}
        </div>
      </div>
    </section>
  );
}
