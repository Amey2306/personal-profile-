import React, { useState } from 'react';
import { PROFILE, ORBIT_SKILLS } from '../constants';
import type { SkillPillarId } from '../types';

const PILLAR_DOT_CLASS: Record<SkillPillarId, string> = {
  performance: 'bg-cobalt',
  analytics: 'bg-ink',
  ai: 'bg-cobalt-hover',
  martech: 'bg-secondary',
};

interface PortraitCenterProps {
  sizeClass: string;
  monogramClass: string;
}

const PortraitCenter: React.FC<PortraitCenterProps> = ({ sizeClass, monogramClass }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(PROFILE.photoUrl && !imgFailed);

  return (
    <div
      className={`relative ${sizeClass} rounded-full bg-surface border border-line p-2 shadow-elevated`}
    >
      <div className="relative w-full h-full rounded-full overflow-hidden bg-subtle flex items-center justify-center">
        {showPhoto ? (
          <img
            src={PROFILE.photoUrl}
            alt={`Portrait of ${PROFILE.name}`}
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div
            className="relative w-full h-full flex flex-col items-center justify-center select-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 30% 25%, var(--color-surface) 0%, var(--color-cobalt-soft) 52%, var(--color-line) 100%)',
            }}
          >
            <span
              className={`${monogramClass} font-display font-bold tracking-[-0.04em] text-ink leading-none`}
            >
              {PROFILE.initials}
            </span>
            <span className="mt-2 text-xs font-mono uppercase tracking-[0.14em] text-muted">
              Mumbai
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const PortraitOrbit: React.FC = () => {
  const handlePillClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.querySelector('#expertise');
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Desktop & Tablet (>= md): True-circular CSS orbit with upright counter-rotated pills */}
      <div
        role="group"
        className="hidden md:flex items-center justify-center orbit-stage mx-auto"
        aria-label="Core skills orbiting around Amey Shinde"
      >
        {/* Inner architectural hairline ring */}
        <div
          aria-hidden="true"
          className="orbit-ring w-[262px] h-[262px] lg:w-[276px] lg:h-[276px] border border-line"
        />
        {/* Outer orbit track hairline ring */}
        <div
          aria-hidden="true"
          className="orbit-ring w-[352px] h-[352px] lg:w-[384px] lg:h-[384px] border border-dashed border-line-strong"
        />

        {/* Center circular portrait / monogram */}
        <div className="relative z-10">
          <PortraitCenter
            sizeClass="w-[188px] h-[188px] lg:w-[202px] lg:h-[202px]"
            monogramClass="text-5xl lg:text-6xl"
          />
        </div>

        {/* True circular rotating ring — counter-rotated so every pill stays horizontal */}
        <div className="orbit-rotor z-20">
          {ORBIT_SKILLS.map((skill) => (
            <div
              key={skill.id}
              className="orbit-anchor"
              style={{ ['--orbit-angle' as string]: `${skill.angle}deg` }}
            >
              <div className="orbit-unspin">
                <div className="orbit-counter">
                  <a
                    href="#expertise"
                    onClick={handlePillClick}
                    title={`${skill.label} — ${skill.pillarLabel}`}
                    className="orbit-pill inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-line text-xs font-medium text-ink shadow-card hover:border-cobalt hover:text-cobalt transition-colors focus-cobalt"
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${PILLAR_DOT_CLASS[skill.pillar]}`}
                    />
                    <span>{skill.label}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle caption below orbit */}
      <p className="hidden md:block text-xs text-muted mt-1 text-center">
        Hover or focus any skill pill to pause · Click to explore full stack
      </p>

      {/* Phone (< md): Clean centered portrait + non-overlapping 2-column skill ring */}
      <div className="md:hidden flex flex-col items-center w-full">
        <div className="relative flex items-center justify-center p-4 mb-5">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-dashed border-line-strong"
          />
          <PortraitCenter sizeClass="w-[168px] h-[168px]" monogramClass="text-5xl" />
        </div>

        <ul
          className="grid grid-cols-2 gap-2.5 w-full max-w-[340px]"
          aria-label="Core skill highlights"
        >
          {ORBIT_SKILLS.map((skill) => (
            <li key={skill.id}>
              <a
                href="#expertise"
                onClick={handlePillClick}
                className="flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-full bg-surface border border-line text-xs font-medium text-ink shadow-card hover:border-cobalt transition-colors focus-cobalt"
              >
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${PILLAR_DOT_CLASS[skill.pillar]}`}
                />
                <span className="truncate">{skill.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
