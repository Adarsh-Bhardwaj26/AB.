import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const GITHUB = 'https://github.com/Adarsh-Bhardwaj26';

const projects = [
  {
    title:       'Land Price Prediction Model',
    description: 'A machine learning pipeline that preprocesses data, scales features, and predicts real estate valuations with high accuracy using regression models.',
    tech:        ['Python', 'Pandas', 'Scikit-Learn', 'Regression'],
    github:      `${GITHUB}/Adarsh-Bhardwaj26`,
    link:        `${GITHUB}/Adarsh-Bhardwaj26`,
    accent:      'from-blue-500/20 via-transparent',
  },
  {
    title:       'Full-Stack E-Commerce',
    description: 'A complete web application featuring secure JWT authentication, full CRUD operations, cart management, and a highly responsive React UI backed by Express and MongoDB.',
    tech:        ['Node.js', 'Express', 'MongoDB', 'React', 'JWT'],
    github:      `${GITHUB}/Adarsh-Bhardwaj26`,
    link:        `${GITHUB}/Adarsh-Bhardwaj26`,
    accent:      'from-indigo-500/20 via-transparent',
  },
  {
    title:       'Data Visualizer Dashboard',
    description: 'Real-time analytics dashboard rendering complex datasets into interactive, easy-to-understand visual narratives using D3.js and REST API integration.',
    tech:        ['React', 'D3.js', 'Tailwind', 'REST APIs'],
    github:      `${GITHUB}/Adarsh-Bhardwaj26`,
    link:        `${GITHUB}/Adarsh-Bhardwaj26`,
    accent:      'from-cyan-500/15 via-transparent',
  },
];

export function ProjectsSection({ isTorchOn }: { isTorchOn: boolean }) {
  return (
    <section id="projects" className="relative min-h-screen flex items-center justify-center z-10 py-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl w-full">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-primary/60 uppercase mb-3">Work</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Selected Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative flex flex-col p-7 rounded-xl border border-border/40 bg-card/20 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-primary/45 hover:bg-card/35 hover:shadow-[0_0_35px_rgba(60,120,255,0.12)] hover:-translate-y-2"
            >
              {/* Accent gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              {/* Top glow line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/0 group-hover:via-primary/70 to-transparent transition-all duration-500" />

              {/* Header */}
              <div className="flex justify-between items-start mb-5 relative">
                <div className="w-10 h-10 rounded-lg bg-background/80 border border-border/50 flex items-center justify-center text-primary font-serif font-bold text-base group-hover:scale-110 group-hover:border-primary/40 transition-all duration-400">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="flex gap-2 text-muted-foreground">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded hover:text-primary hover:bg-primary/10 transition-all"
                    aria-label="GitHub"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded hover:text-primary hover:bg-primary/10 transition-all"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={17} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-base font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 relative">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1 relative">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5 relative">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-background/60 border border-border/40 text-primary/65 group-hover:border-primary/30 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
          >
            <Github size={15} />
            View all repositories on GitHub
            <ExternalLink size={12} className="opacity-60" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
