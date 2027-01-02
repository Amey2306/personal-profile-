import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../constants';

const NAV_LINKS = [
  { name: 'Projects', href: '#projects' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Analytics & AI', href: '#analytics' },
  { name: 'Experience', href: '#experience' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/92 backdrop-blur-md border-b border-line py-3 shadow-card'
          : 'bg-canvas/85 backdrop-blur-sm py-4'
      }`}
    >
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px] bg-cobalt origin-left z-50"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => handleNav(e, '#top')}
          className="inline-flex items-center gap-2.5 min-h-[44px] shrink-0 rounded-full pr-2 py-1 focus-cobalt"
        >
          <span className="w-8 h-8 rounded-lg bg-ink text-white flex items-center justify-center text-xs font-display font-bold tracking-tight">
            {PROFILE.initials}
          </span>
          <span className="text-sm font-display font-semibold tracking-tight text-ink">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-sm font-medium text-secondary hover:text-ink transition-colors rounded-md py-1 px-1 focus-cobalt"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-cobalt text-white text-sm font-medium hover:bg-cobalt-hover transition-colors focus-cobalt"
          >
            Let&apos;s Talk
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            ref={mobileToggleRef}
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 rounded-full border border-line bg-surface flex items-center justify-center text-ink hover:border-line-strong transition-colors focus-cobalt cursor-pointer"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-surface border-b border-line px-5 sm:px-6 pt-3 pb-5 shadow-elevated mt-3"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-ink hover:bg-subtle transition-colors focus-cobalt"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="mt-2 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-cobalt text-white text-sm font-medium hover:bg-cobalt-hover transition-colors focus-cobalt"
              >
                Let&apos;s Talk
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};