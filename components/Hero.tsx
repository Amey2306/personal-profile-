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
} from 'lucide-react';
import { PROFILE, HERO_HIGHLIGHTS } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section
      id="about"
      className="soft-daylight-wash relative pt-28 pb-16 lg:pt-32 lg:pb-20 border-b border-line overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          {/* Left Column: Identity & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="eyebrow mb-4">
              <span className="w-8 h-[1.5px] bg-amber-deep" />
              <span>{PROFILE.role}</span>
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-[5.25rem] font-bold text-ink tracking-[-0.03em] leading-[0.98] mb-5">
              {PROFILE.firstName}{' '}
              <span className="serif italic font-medium text-amber-deep">
                {PROFILE.lastName}
              </span>
            </h1>

            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-teal-deep font-medium mb-5">
              {PROFILE.headlineTagline}
            </p>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl mb-8">
              {PROFILE.summary}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#dashboards"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-ink text-canvas text-xs font-semibold uppercase tracking-[0.14em] hover:bg-amber-deep transition-colors shadow-sm"
              >
                <BarChart3 size={15} />
                Explore Dashboards
              </a>
              <a
                href="#ailab"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-surface text-ink border border-line text-xs font-semibold uppercase tracking-[0.14em] hover:border-ink/40 hover:bg-stone transition-colors"
              >
                <Sparkles size={15} className="text-amber-deep" />
                AI &amp; Antigravity
                <ArrowRight size={14} />
              </a>
              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs font-semibold text-muted hover:text-ink transition-colors"
                >
                  <Download size={14} />
                  Download CV
                </a>
              )}
            </div>

            {/* Direct Contact Grid */}
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 pt-6 border-t border-line max-w-xl">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 text-sm text-muted hover:text-ink transition-colors"
              >
                <Mail size={15} className="text-amber-deep shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-muted hover:text-ink transition-colors"
              >
                <Linkedin size={15} className="text-teal-deep shrink-0" />
                <span className="truncate">{PROFILE.linkedinLabel}</span>
              </a>
              <a
                href={`tel:${PROFILE.phoneHref}`}
                className="flex items-center gap-2.5 text-sm text-muted hover:text-ink transition-colors"
              >
                <Phone size={15} className="text-amber-deep shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-2.5 text-sm text-muted">
                <MapPin size={15} className="text-teal-deep shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Visual & Verified Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <div className="editorial-card p-3 overflow-hidden">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-stone">
                <img
                  src={PROFILE.photoUrl || '/images/ai-studio.jpg'}
                  alt={
                    PROFILE.photoUrl
                      ? PROFILE.name
                      : 'Sculptural representation of AI workflows and analytics'
                  }
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent p-5 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-canvas/85">
                      Current Role
                    </p>
                    <p className="text-sm font-semibold text-canvas">
                      Madison India · Godrej Properties (MMR)
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-canvas/90 text-ink text-[10px] font-semibold uppercase tracking-[0.14em] shrink-0">
                    Mumbai
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              {HERO_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="editorial-card px-5 py-4 flex flex-col justify-between"
                >
                  <span
                    className={`text-2xl sm:text-3xl font-bold tracking-tight font-mono ${
                      item.accent === 'teal' ? 'text-teal-deep' : 'text-amber-deep'
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className="text-[11px] font-medium text-muted mt-1 leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};