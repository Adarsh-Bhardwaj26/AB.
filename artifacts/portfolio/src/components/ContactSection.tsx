import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, MapPin } from 'lucide-react';

const SOCIAL = [
  {
    label:    'LinkedIn',
    href:     'https://www.linkedin.com/in/adarsh-bhardwaj26/',
    icon:     Linkedin,
    username: 'adarsh-bhardwaj26',
  },
  {
    label:    'GitHub',
    href:     'https://github.com/Adarsh-Bhardwaj26',
    icon:     Github,
    username: 'Adarsh-Bhardwaj26',
  },
];

export function ContactSection({ isTorchOn }: { isTorchOn: boolean }) {
  return (
    <section id="contact" className="relative min-h-[90vh] flex flex-col items-center justify-center z-10 py-28 px-6">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20%' }}
        className="max-w-2xl w-full text-center"
      >
        <p className="font-mono text-xs tracking-[0.25em] text-primary/60 uppercase mb-3">Get In Touch</p>
        <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6 text-foreground">
          Let's Build <span className="text-primary italic">Together</span>
        </h2>

        <p className="text-muted-foreground text-base md:text-lg mb-12 font-light leading-relaxed">
          Whether you have a project idea, a collaboration in mind, or just want to say hi — my inbox is always open.
        </p>

        {/* Email CTA */}
        <a
          href="mailto:adarshbhardwajlnc@gmail.com"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 hover:scale-105 active:scale-95 transition-all duration-300 font-medium tracking-wide shadow-[0_0_20px_rgba(60,120,255,0.12)] hover:shadow-[0_0_35px_rgba(60,120,255,0.3)] group"
        >
          <Mail size={18} />
          <span className="text-sm md:text-base">adarshbhardwajlnc@gmail.com</span>
          <Send size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
        </a>

        {/* Location */}
        <div className="flex items-center justify-center gap-1.5 mt-5 text-muted-foreground/60 text-sm">
          <MapPin size={13} />
          <span className="font-mono text-xs">India</span>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mt-14">
          {SOCIAL.map(({ label, href, icon: Icon, username }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-3 rounded-full bg-card/30 border border-border/40 text-muted-foreground hover:text-primary hover:border-primary/45 hover:bg-card/50 hover:-translate-y-1 transition-all duration-300 group"
              aria-label={label}
            >
              <Icon size={18} className="flex-shrink-0" />
              <span className="text-xs font-mono hidden sm:block text-muted-foreground group-hover:text-primary/80 transition-colors">
                {username}
              </span>
            </a>
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className={`absolute bottom-8 text-center text-xs text-muted-foreground/40 font-mono transition-opacity duration-1000 ${
          isTorchOn ? 'opacity-100' : 'opacity-0'
        }`}
      >
        © {new Date().getFullYear()} Adarsh Bhardwaj. Crafted with passion.
      </motion.div>

    </section>
  );
}
