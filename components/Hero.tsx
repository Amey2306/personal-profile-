import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { PROFILE, HERO_HIGHLIGHTS } from '../constants';
import { PortraitOrbit } from './PortraitOrbit';

export const Hero: React.FC = () => {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 76,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="top"
      className="relative pt-22 pb-12 sm:pt-26 sm:pb-16 lg:pt-28 lg:pb-20 border-b border-line overflow-x-clip"
      style={{
        backgroundImage:
          'radial-gradient(circle at 78% 36%, color-mix(in srgb, var(--color-cobalt) 7%, transparent), transparent 48%), linear-gradient(180deg, var(--color-canvas) 0%, var(--color-canvas) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.02fr_1fr] gap-10 lg:gap-10 items-center">
          {/* Left: Editorial Intro + Value Proposition + Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <p className="section-label justify-center lg:justify-start mb-3.5">
              <span className="hidden lg:inline-block w-6 h-px bg-cobalt" aria-hidden="true" />
              {PROFILE.role}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-bold text-ink tracking-[-0.035em] leading-[1.03] mb-4">
              {PROFILE.name}
            </h1>

            <p className="text-base sm:text-[17px] text-secondary leading-relaxed max-w-xl mb-6">
              {PROFILE.summary}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-7">
              <a
                href="#projects"
                onClick={(e) => scrollTo(e, '#projects')}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-cobalt text-white text-sm font-medium hover:bg-cobalt-hover transition-colors focus-cobalt"
              >
                View Projects
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, '#contact')}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-surface border border-line-strong text-ink text-sm font-medium hover:border-ink transition-colors focus-cobalt"
              >
                <Mail size={15} className="text-cobalt" aria-hidden="true" />
                Get in Touch
              </a>
            </div>

            <div className="w-full max-w-xl pt-7 border-t border-line grid grid-cols-2 sm:grid-cols-4 gap-5 text-left">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <p className="text-2xl font-display font-bold text-ink tabular-nums tracking-tight">
                    {item.value}
                  </p>
                  <p className="text-xs font-semibold text-ink mt-1 leading-snug">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted mt-0.5 leading-snug">
                    {item.sublabel}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted mt-6 text-center lg:text-left leading-relaxed max-w-sm lg:max-w-none">
              <MapPin
                size={13}
                className="inline-block align-[-2px] mr-1.5 text-cobalt"
                aria-hidden="true"
              />
              {PROFILE.location} · {PROFILE.availability}
            </p>
          </motion.div>

          {/* Right: Circular Portrait & Orbiting Skills */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex items-center justify-center"
          >
            <PortraitOrbit />
          </motion.div>
        </div>
      </div>
    </section>
  );
};