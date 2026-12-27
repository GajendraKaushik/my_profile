import { motion } from 'framer-motion';
import { RECRUITER_SKILL_GROUPS, DEVELOPER_SKILLS } from '../../constants.js';
import { useViewer, VIEWER_TYPES } from '../../context/ViewerContext.jsx';
import SkillWidget from './SkillWidget.jsx';
import ConstellationBackground from '../Shared/ConstellationBackground.jsx';
import { getTechVisual } from '../../data/techVisuals.js';

const SkillSection = () => {
  const { accent, viewerType } = useViewer();
  const isRecruiter = viewerType === VIEWER_TYPES.recruiter;



  return (
    <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: 'var(--bg)' }}>
      <ConstellationBackground accent={accent} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8 z-10">
        <motion.div
          key={viewerType}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
          }}
          className="mb-12 md:mb-16"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, x: -14 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.35 } },
            }}
            className="inline-block mb-3 rounded-md border px-3 py-1 text-xs font-mono tracking-[0.16em] uppercase"
            style={{
              background: `${accent}14`,
              borderColor: `${accent}25`,
              color: accent,
            }}
          >
            {isRecruiter ? 'Skills' : '// skills'}
          </motion.span>

          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
            }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight"
            style={{ color: 'var(--fg)' }}
          >
            {isRecruiter ? 'What I bring to your team' : 'What I actually know'}
          </motion.h2>

          {!isRecruiter ? (
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
              }}
              className="mt-2 text-sm font-mono"
              style={{ color: 'var(--fg-3)' }}
            >
              with honest annotations
            </motion.p>
          ) : null}
        </motion.div>

        {isRecruiter ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RECRUITER_SKILL_GROUPS.map((group, groupIndex) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border overflow-hidden"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))',
                  borderColor: 'rgba(255,255,255,0.10)',
                }}
              >
                <div
                  className="px-5 py-4 border-b"
                  style={{
                    borderColor: 'rgba(255,255,255,0.08)',
                    background: `linear-gradient(135deg, ${accent}10, transparent)`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-5 rounded-sm" style={{ background: accent }} />
                    <div
                      className="text-xs font-mono tracking-[0.22em] uppercase"
                      style={{ color: 'var(--fg)' }}
                    >
                      {group.label}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                  {group.skills.map((skill, index) => {
                    const techVisual = getTechVisual(skill.iconKey);
                    const isRight = index % 2 === 1;
                    const isBottom = index >= 2;
                    return (
                      <div
                        key={skill.name}
                        className={[
                          'p-4',
                          isRight ? 'border-l' : '',
                          isBottom ? 'border-t' : '',
                        ].join(' ')}
                        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-lg"
                            style={{ background: `${accent}10` }}
                          >
                            {techVisual.assetPath ? (
                              <img
                                src={techVisual.assetPath}
                                alt={skill.name}
                                className="h-6 w-6 object-contain"
                                draggable="false"
                              />
                            ) : techVisual.icon ? (
                              <techVisual.icon size={24} style={{ color: 'var(--fg)' }} />
                            ) : (
                              <span className="text-[10px] font-mono" style={{ color: accent }}>
                                {techVisual.shortLabel}
                              </span>
                            )}
                          </div>
                          <div className="text-sm" style={{ color: 'var(--fg-2)' }}>{skill.name}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEVELOPER_SKILLS.map((skill, index) => (
              (() => {
                const techVisual = getTechVisual(skill.iconKey);
                return (
              <SkillWidget
                key={skill.name}
                name={skill.name}
                Icon={techVisual.icon}
                assetPath={techVisual.assetPath}
                shortLabel={techVisual.shortLabel}
                note={skill.note}
                index={index}
                accent={accent}
                variant="tile"
                className="rounded-2xl px-6 py-5"
              />
                );
              })()
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default SkillSection;
