import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../constants';

const NAV_LINKS = [
  { name: 'Work', href: '#projects' },
  { name: 'Analytics & AI', href: '#analytics' },
  { name: 'Career', href: '#career' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 68, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-line py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="absolute top-0 inset-x-0 h-[2px] bg-cobalt origin-left z-50"
      />

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(e) => handleNav(e, '#top')}
          className="flex items-center gap-2.5 shrink-0"
        >
          <span className="w-7 h-7 rounded-lg bg-ink text-white flex items-center justify-center text-xs font-bold tracking-tight">
            A
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-xs font-medium text-secondary hover:text-ink transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-white text-xs font-medium hover:bg-cobalt transition-colors"
          >
            Contact <ArrowUpRight size={13} />
          </a>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 rounded-full border border-line bg-white flex items-center justify-center text-ink"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-white border-b border-line px-6 py-5 shadow-md"
          >
            <nav className="flex flex-col space-y-3" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="text-sm font-medium text-ink py-1"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="inline-flex items-center justify-center gap-1.5 mt-2 px-4 py-2.5 rounded-full bg-ink text-white text-xs font-medium"
              >
                Contact <ArrowUpRight size={13} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};