import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE, HERO_HIGHLIGHTS } from '../constants';
import { HeroScene3D } from './HeroScene3D';
import { KineticMarquee } from './KineticMarquee';

export const Hero: React.FC = () => {
  return (
    <>
      <section
        id="top"
        className="hero-ambient relative pt-24 pb-12 lg:pt-28 lg:pb-16 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-8 lg:gap-12 items-center lg:min-h-[calc(100svh-160px)]">
            {/* Left: Crisp Architectural Typography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="section-label mb-5">
                <span className="w-6 h-px bg-cobalt" />
                {PROFILE.role}
              </p>

              <h1 className="text-5xl sm:text-6xl lg:text-[4.75rem] font-bold text-ink tracking-[-0.04em] leading-[0.96] mb-5">
                {PROFILE.firstName}{' '}
                <span className="font-light text-muted">{PROFILE.lastName}</span>
              </h1>

              <p className="text-base sm:text-[17px] text-secondary leading-relaxed max-w-lg mb-8">
                Scaling real-estate revenue across <strong className="text-ink font-semibold">10+ active launches</strong>{' '}
                with performance marketing, BI dashboards, and Google Antigravity AI workflows.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-white text-xs font-medium tracking-wide hover:bg-cobalt transition-colors"
                >
                  View Selected Work
                  <ArrowRight size={14} />
                </a>
                <a
                  href="#analytics"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-line text-ink text-xs font-medium tracking-wide hover:border-ink/30 transition-colors"
                >
                  Dashboards &amp; AI
                  <ArrowUpRight size={14} className="text-cobalt" />
                </a>
              </div>

              {/* Clean single-row inline metrics — zero floating clutter */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 border-t border-line max-w-lg">
                {HERO_HIGHLIGHTS.map((item) => (
                  <div key={item.label}>
                    <p className="text-xl font-bold font-mono text-ink tracking-tight">
                      {item.value}
                    </p>
                    <p className="text-[11px] text-muted mt-0.5 leading-snug">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Unobstructed Museum-Lit 3D Sculpture */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[320px] sm:h-[420px] lg:h-[500px] w-full flex items-center justify-center"
            >
              <HeroScene3D />
            </motion.div>
          </div>
        </div>
      </section>

      <KineticMarquee />
    </>
  );
};