import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Star } from 'lucide-react';

export function EducationSection({ isTorchOn }: { isTorchOn: boolean }) {
  return (
    <section id="education" className="relative min-h-screen flex items-center justify-center z-10 py-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl w-full">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-primary/60 uppercase mb-3">Background</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Education &amp; Credentials</h2>
        </motion.div>

        {/* Main degree card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.7 }}
          className={`mb-10 p-8 rounded-xl border border-primary/20 bg-card/20 backdrop-blur-sm relative overflow-hidden transition-shadow duration-1000 ${
            isTorchOn ? 'shadow-[0_0_40px_rgba(60,120,255,0.07)]' : ''
          }`}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="w-14 h-14 rounded-full bg-background border border-primary/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(60,120,255,0.2)]">
              <GraduationCap className="text-primary" size={26} />
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <h3 className="text-2xl font-bold text-foreground">B.Tech Computer Science</h3>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono">
                  <Star size={10} className="fill-primary" />
                  CGPA 8.66
                </span>
              </div>
              <p className="text-primary font-medium mb-1">VIT Bhopal University</p>
              <p className="text-sm text-muted-foreground font-mono">2024 — Expected 2028</p>
            </div>
          </div>

          {/* Core subjects */}
          <div className="mt-8 pt-6 border-t border-border/20">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={15} className="text-primary/70" />
              <span className="text-sm font-medium text-foreground">Core Coursework</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Data Structures', 'Web Programming', 'OOP', 'DBMS', 'Python', 'Java', 'Computer Networks', 'Operating Systems'].map(course => (
                <span key={course} className="text-xs font-mono px-3 py-1 rounded-full bg-background/60 border border-border/40 text-muted-foreground">
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="flex items-center gap-2 mb-5">
            <Award size={16} className="text-primary/70" />
            <span className="text-sm font-semibold text-foreground tracking-wide">Certifications</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Responsive Web Design', issuer: 'freeCodeCamp', score: '98% Score', color: 'from-blue-500/10 to-transparent' },
              { title: 'Cloud Computing',        issuer: 'NPTEL',        score: 'Certified',  color: 'from-indigo-500/10 to-transparent' },
            ].map(cert => (
              <div
                key={cert.title}
                className={`p-5 rounded-lg border border-border/30 bg-gradient-to-br ${cert.color} hover:border-primary/30 transition-colors`}
              >
                <p className="font-semibold text-foreground text-sm">{cert.title}</p>
                <p className="text-xs text-primary/80 mt-1">{cert.issuer}</p>
                <p className="text-xs text-muted-foreground mt-2 font-mono">{cert.score}</p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
