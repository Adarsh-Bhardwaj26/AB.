import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Brain, Layers } from 'lucide-react';

const highlights = [
  { icon: Code2,  label: 'Full-Stack',       sub: 'React · Node.js · Express' },
  { icon: Brain,  label: 'Machine Learning', sub: 'Python · Scikit-Learn · Pandas' },
  { icon: Layers, label: 'Architecture',     sub: 'REST · MongoDB · PostgreSQL' },
];

export function AboutSection({ isTorchOn }: { isTorchOn: boolean }) {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center z-10 py-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-xs tracking-[0.25em] text-primary/60 uppercase mb-3">Who I Am</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-foreground">About Me</h2>

          <div className="space-y-5 text-base md:text-lg text-muted-foreground font-light leading-relaxed">
            <p>
              I am a passionate <span className="text-foreground font-medium">Full-Stack Developer</span> dedicated to building scalable, high-performance applications. My journey in tech is driven by an insatiable curiosity for how things work under the hood.
            </p>
            <p>
              With deep expertise in <span className="text-foreground font-medium">Node.js and modern web technologies</span>, I craft robust backend architectures and pair them with intuitive, cinematic frontend experiences.
            </p>
            <p>
              Beyond the web, my profound interest lies in <span className="text-primary font-medium">Machine Learning</span> — bridging the gap between intelligent models and production-ready systems, creating applications that are not just functional, but genuinely smart.
            </p>
          </div>

          {/* Stat highlights */}
          <div className="flex flex-wrap gap-6 mt-10">
            {highlights.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="mt-0.5 w-8 h-8 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={15} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground leading-tight">{label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Code block panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`relative h-[480px] w-full rounded-xl border border-border/30 bg-card/20 backdrop-blur-sm overflow-hidden transition-shadow duration-1000 ${
            isTorchOn ? 'shadow-[0_0_50px_rgba(60,120,255,0.07)]' : ''
          }`}
        >
          {/* Fake window bar */}
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/20 bg-black/20">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
            <span className="ml-3 text-xs font-mono text-muted-foreground/50">adarsh.ts</span>
          </div>

          <div className="p-6 font-mono text-xs md:text-sm text-muted-foreground/45 flex flex-col gap-1.5 overflow-hidden">
            <div><span className="text-blue-400/60">class</span> <span className="text-primary/70">Developer</span> <span className="text-blue-400/60">extends</span> <span className="text-green-400/60">Human</span> {'{'}</div>
            <div className="pl-5"><span className="text-blue-400/60">constructor</span>() {'{'}</div>
            <div className="pl-10"><span className="text-blue-400/60">super</span>();</div>
            <div className="pl-10 text-muted-foreground/40"><span className="text-yellow-400/50">this</span>.skills = [<span className="text-green-400/50">'React'</span>, <span className="text-green-400/50">'Node'</span>, <span className="text-green-400/50">'ML'</span>];</div>
            <div className="pl-10 text-muted-foreground/40"><span className="text-yellow-400/50">this</span>.passion = <span className="text-green-400/50">'infinite'</span>;</div>
            <div className="pl-5">{'}'}</div>
            <br />
            <div className="pl-5"><span className="text-blue-400/60">async</span> <span className="text-primary/60">buildFuture</span>(idea: <span className="text-yellow-400/50">Idea</span>) {'{'}</div>
            <div className="pl-10"><span className="text-blue-400/60">const</span> plan = <span className="text-blue-400/60">await</span> <span className="text-yellow-400/50">this</span>.design(idea);</div>
            <div className="pl-10"><span className="text-blue-400/60">const</span> code = <span className="text-yellow-400/50">this</span>.implement(plan);</div>
            <div className="pl-10 text-primary/55"><span className="text-blue-400/60">return new</span> <span className="text-green-400/60">Reality</span>(code);</div>
            <div className="pl-5">{'}'}</div>
            <div>{'}'}</div>
            <br />
            <div><span className="text-blue-400/60">const</span> adarsh = <span className="text-blue-400/60">new</span> <span className="text-primary/70">Developer</span>();</div>
            <div><span className="text-muted-foreground/30">// Currently: building great things ✦</span></div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-transparent to-primary/5 pointer-events-none" />
        </motion.div>

      </div>
    </section>
  );
}
