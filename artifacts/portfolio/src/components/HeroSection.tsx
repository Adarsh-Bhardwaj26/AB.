import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, FileText } from 'lucide-react';

export function HeroSection({ isTorchOn }: { isTorchOn: boolean }) {
  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center z-10 px-6 pt-16">
      {/* AB. logo mark */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0 }}
        className="mb-8 flex items-center justify-center"
      >
        <span
          className={`font-serif font-bold text-3xl tracking-widest select-none transition-all duration-1000 ${
            isTorchOn ? 'drop-shadow-[0_0_16px_rgba(60,120,255,0.5)]' : ''
          }`}
        >
          <span className="text-foreground">AB</span>
          <span className="text-primary">.</span>
        </span>
      </motion.div>

      {/* Overline */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="font-mono text-xs tracking-[0.3em] text-primary/70 uppercase mb-6"
      >
        Full Stack Developer &amp; ML Enthusiast
      </motion.p>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className={`font-serif text-5xl md:text-7xl lg:text-[6.5rem] font-bold tracking-wider text-center mb-4 text-foreground leading-none transition-all duration-1000 ${
          isTorchOn ? 'drop-shadow-[0_0_30px_rgba(60,120,255,0.45)]' : ''
        }`}
      >
        ADARSH<br />
        <span className="text-primary/90">BHARDWAJ</span>
      </motion.h1>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-8"
      />

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="text-muted-foreground text-base md:text-lg font-light tracking-wide text-center max-w-md mb-12"
      >
        Building scalable systems and intelligent experiences — from backend APIs to ML-powered applications.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 items-center"
      >
        <button
          onClick={scrollToProjects}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-[#010818] font-semibold text-sm tracking-wide hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(60,120,255,0.35)]"
        >
          View Projects
          <ArrowRight size={16} />
        </button>

        <a
          href="mailto:adarshbhardwajlnc@gmail.com"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-primary/40 text-primary text-sm font-medium tracking-wide hover:bg-primary/10 hover:border-primary/70 hover:scale-105 active:scale-95 transition-all duration-300"
        >
          Get in Touch
        </a>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className={`absolute bottom-10 flex flex-col items-center gap-2 transition-all duration-700 ${
          isTorchOn ? 'opacity-60' : 'opacity-0 pointer-events-none'
        }`}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <span className="text-[10px] font-mono tracking-[0.3em] text-muted-foreground uppercase">Descend</span>
        <ChevronDown className="w-4 h-4 text-primary/60" />
      </motion.div>
    </section>
  );
}
