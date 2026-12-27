import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { PROFILE } from '../constants';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Approach', href: '#approach' },
  { name: 'Dashboards', href: '#dashboards' },
  { name: 'AI & Antigravity', href: '#ailab' },
  { name: 'Skills', href: '#skills' },
  { name: 'Journey', href: '#experience' },
  { name: 'Projects', href: '#projects' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop =
        element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: offsetTop - 72,
        behavior: 'smooth',
      });
      window.history.pushState(null, '', href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-canvas/90 backdrop-blur-md border-b border-line py-3.5 shadow-[0_4px_20px_-12px_rgba(24,23,21,0.08)]'
          : 'bg-canvas/70 backdrop-blur-sm py-5 border-b border-transparent'
      }`}
    >
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-amber-warm origin-left z-[60]"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center gap-6">
        <a
          href="#about"
          onClick={(e) => handleNavClick(e, '#about')}
          className="flex items-center gap-3 group shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-ink text-canvas flex items-center justify-center font-serif italic text-lg font-semibold group-hover:bg-amber-deep transition-colors">
            A
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-ink">
              {PROFILE.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-subtle mt-0.5">
              MarTech &amp; AI
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xs font-medium text-muted hover:text-ink transition-colors relative group whitespace-nowrap"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-amber-deep transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-canvas text-xs font-semibold hover:bg-amber-deep transition-colors shrink-0"
          >
            Connect <ArrowRight size={13} />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden w-10 h-10 rounded-full border border-line bg-surface flex items-center justify-center text-ink hover:border-ink/30 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-canvas border-b border-line px-6 py-6 shadow-lg"
          >
            <nav className="flex flex-col space-y-4" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-base font-medium text-ink hover:text-amber-deep transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex items-center justify-center gap-2 mt-2 px-5 py-3 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-amber-deep transition-colors"
              >
                Connect <ArrowRight size={14} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};