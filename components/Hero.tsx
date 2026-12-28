import React from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  MapPin,
  Phone,
  ArrowRight,
  BarChart3,
  Sparkles,
  Download,
  MousePointerClick,
} from 'lucide-react';
import { PROFILE, HERO_HIGHLIGHTS } from '../constants';
import { HeroScene3D } from './HeroScene3D';
import { TiltCard3D } from './TiltCard3D';
import { KineticMarquee } from './KineticMarquee';

export const Hero: React.FC = () => {
  return (
    <>
      <section
        id="about"
        className="soft-daylight-wash relative pt-24 pb-12 lg:pt-28 lg:pb-16 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-10 items-center lg:min-h-[calc(100svh-140px)]">
            {/* Left Column: Kinetic Editorial Typography & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20"
            >
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/90 shadow-xs mb-5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-700">
                  {PROFILE.role}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl sm:text-6xl xl:text-[5.6rem] font-bold text-slate-900 tracking-[-0.035em] leading-[0.95] mb-5"
              >
                {PROFILE.firstName}{' '}
                <span className="serif italic font-medium text-blue-700">
                  {PROFILE.lastName}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.55 }}
                className="text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-emerald-700 font-semibold mb-4"
              >
                {PROFILE.headlineTagline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.55 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-7"
              >
                {PROFILE.summary}
              </motion.p>

              {/* Magnetic-feel Primary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.5 }}
                className="flex flex-wrap items-center gap-3.5 mb-7"
              >
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href="#dashboards"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-slate-900 text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-blue-700 transition-colors shadow-[0_14px_30px_-10px_rgba(15,23,42,0.45)]"
                >
                  <BarChart3 size={15} />
                  Explore 3D Growth Suite
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href="#ailab"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/90 backdrop-blur-md text-slate-900 border border-slate-200 text-xs font-semibold uppercase tracking-[0.14em] hover:border-blue-500/40 hover:text-blue-700 transition-colors shadow-xs"
                >
                  <Sparkles size={15} className="text-amber-600" />
                  AI &amp; Antigravity
                  <ArrowRight size={14} />
                </motion.a>
                {PROFILE.resumeUrl && (
                  <a
                    href={PROFILE.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    <Download size={14} />
                    CV
                  </a>
                )}
              </motion.div>

              {/* Contact Grid */}
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 pt-5 border-t border-slate-200/80 max-w-xl">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-blue-700 transition-colors"
                >
                  <Mail size={15} className="text-blue-600 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors"
                >
                  <Linkedin size={15} className="text-emerald-600 shrink-0" />
                  <span className="truncate">{PROFILE.linkedinLabel}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-blue-700 transition-colors"
                >
                  <Phone size={15} className="text-amber-600 shrink-0" />
                  <span>{PROFILE.phone}</span>
                </a>
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <MapPin size={15} className="text-emerald-600 shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Live Interactive Three.js 3D Sculpture + Floating Glass KPIs */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[380px] sm:h-[460px] lg:h-[540px] flex items-center justify-center"
            >
              {/* Soft spotlight halo behind sculpture */}
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-gradient-to-tr from-blue-500/15 via-emerald-400/15 to-amber-300/20 blur-3xl pointer-events-none"
              />

              {/* Live WebGL 3D Scene */}
              <div className="absolute inset-0">
                <HeroScene3D />
              </div>

              {/* Floating Glass 3D Stat Cards around the sculpture */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-3 left-1 sm:top-6 sm:left-0 z-20"
              >
                <TiltCard3D intensity={14} className="group frosted-3d-pill rounded-2xl px-4 py-3">
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                    Budget Managed
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-mono text-blue-700 leading-tight">
                    {HERO_HIGHLIGHTS[0].value}
                  </p>
                </TiltCard3D>
              </motion.div>

              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute top-8 right-1 sm:top-14 sm:right-0 z-20"
              >
                <TiltCard3D intensity={14} className="group frosted-3d-pill rounded-2xl px-4 py-3">
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                    Active Projects
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-mono text-emerald-700 leading-tight">
                    {HERO_HIGHLIGHTS[1].value}
                  </p>
                </TiltCard3D>
              </motion.div>

              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute bottom-6 left-2 sm:bottom-12 sm:left-2 z-20"
              >
                <TiltCard3D intensity={14} className="group frosted-3d-pill rounded-2xl px-4 py-3">
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                    Cost of Mktg
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-mono text-amber-600 leading-tight">
                    {HERO_HIGHLIGHTS[2].value}
                  </p>
                </TiltCard3D>
              </motion.div>

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="absolute bottom-2 right-1 sm:bottom-8 sm:right-2 z-20"
              >
                <TiltCard3D intensity={14} className="group frosted-3d-pill rounded-2xl px-4 py-3">
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                    Chennai Lift
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-mono text-slate-900 leading-tight">
                    {HERO_HIGHLIGHTS[3].value}
                  </p>
                </TiltCard3D>
              </motion.div>

              {/* Subtle Interactive Hint */}
              <div className="hidden sm:inline-flex absolute -bottom-1 left-1/2 -translate-x-1/2 items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-slate-200/80 text-[10px] font-medium text-slate-500">
                <MousePointerClick size={11} className="text-blue-600" />
                <span>Move cursor or scroll to orbit 3D sculpture</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <KineticMarquee />
    </>
  );
};