import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python',      level: 90 },
      { name: 'JavaScript',  level: 85 },
      { name: 'Java',        level: 80 },
      { name: 'C++',         level: 75 },
      { name: 'PHP',         level: 70 },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React',          level: 88 },
      { name: 'HTML / CSS',     level: 95 },
      { name: 'Tailwind CSS',   level: 90 },
      { name: 'Framer Motion',  level: 75 },
    ],
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'Node.js',    level: 85 },
      { name: 'Express',    level: 85 },
      { name: 'MongoDB',    level: 80 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'MySQL',      level: 80 },
    ],
  },
  {
    title: 'Tools & ML',
    skills: [
      { name: 'Git / GitHub',   level: 90 },
      { name: 'Docker',         level: 70 },
      { name: 'Vercel',         level: 85 },
      { name: 'Scikit-Learn',   level: 80 },
      { name: 'Pandas / NumPy', level: 85 },
    ],
  },
];

export function SkillsSection({ isTorchOn }: { isTorchOn: boolean }) {
  return (
    <section id="skills" className="relative min-h-screen flex items-center justify-center z-10 py-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl w-full">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          className="mb-16 text-right"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-primary/60 uppercase mb-3">Capabilities</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Technical Arsenal</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
            >
              <h3 className="text-sm font-bold text-foreground mb-5 font-serif uppercase tracking-widest border-b border-border/30 pb-2">
                {category.title}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, j) => (
                  <div key={j}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-muted-foreground font-medium">{skill.name}</span>
                      <span className="text-primary/65 font-mono text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-card/60 rounded-full overflow-hidden border border-border/20">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, margin: '-10%' }}
                        transition={{ duration: 1.4, delay: 0.15 + j * 0.08, ease: 'easeOut' }}
                        className={`h-full rounded-full transition-all duration-1000 ${
                          isTorchOn
                            ? 'bg-gradient-to-r from-primary/60 to-primary shadow-[0_0_8px_rgba(60,120,255,0.45)]'
                            : 'bg-primary/25'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
