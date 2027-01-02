import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  X,
  ChevronDown,
  Mail,
  Linkedin,
  HelpCircle,
} from 'lucide-react';
import { PROFILE, QUICK_FAQS } from '../constants';

export const QuickConnect: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(QUICK_FAQS[0].id);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:right-6 z-[60] flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="quick-connect-panel"
            role="dialog"
            aria-label="Quick FAQs and direct contact options"
            aria-modal="false"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-[min(calc(100vw-2rem),360px)] max-h-[calc(100dvh-10.5rem-env(safe-area-inset-bottom))] flex flex-col rounded-2xl bg-surface border border-line shadow-elevated overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 px-5 py-4 border-b border-line flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-display font-bold text-ink">Quick Connect</p>
                <p className="text-xs text-muted">Common questions &amp; direct links</p>
              </div>
              <button
                type="button"
                aria-label="Close Quick Connect panel"
                onClick={() => setOpen(false)}
                className="w-11 h-11 -mr-2 rounded-full flex items-center justify-center text-secondary hover:text-ink hover:bg-subtle transition-colors cursor-pointer focus-cobalt"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* 4 Concise FAQs */}
            <div className="px-5 py-3 divide-y divide-line min-h-0 flex-1 overflow-y-auto">
              {QUICK_FAQS.map((faq) => {
                const expanded = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-1">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setOpenFaqId(expanded ? null : faq.id)}
                      className="w-full min-h-[44px] py-2 flex items-center justify-between gap-3 text-left text-sm font-medium text-ink hover:text-cobalt transition-colors cursor-pointer focus-cobalt rounded-md"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`text-secondary shrink-0 transition-transform duration-200 ${
                          expanded ? 'rotate-180 text-cobalt' : ''
                        }`}
                      />
                    </button>
                    {expanded && (
                      <p className="pb-3 text-sm text-secondary leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Direct CTA Footer */}
            <div className="shrink-0 p-4 bg-canvas border-t border-line space-y-2.5">
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 rounded-full bg-cobalt text-white text-sm font-medium hover:bg-cobalt-hover transition-colors flex items-center justify-center gap-2 focus-cobalt"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Message on WhatsApp
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="min-h-[44px] px-3 rounded-full bg-surface border border-line text-xs font-semibold text-ink hover:border-line-strong transition-colors flex items-center justify-center gap-1.5 focus-cobalt"
                >
                  <Mail size={14} className="text-cobalt" aria-hidden="true" />
                  Email
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 rounded-full bg-surface border border-line text-xs font-semibold text-ink hover:border-line-strong transition-colors flex items-center justify-center gap-1.5 focus-cobalt"
                >
                  <Linkedin size={14} className="text-cobalt" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={toggleBtnRef}
        type="button"
        aria-expanded={open}
        aria-controls="quick-connect-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[48px] px-4 sm:px-5 rounded-full bg-ink text-white text-xs sm:text-sm font-medium shadow-elevated hover:bg-cobalt transition-colors cursor-pointer focus-cobalt"
      >
        {open ? (
          <>
            <X size={17} aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <HelpCircle size={17} aria-hidden="true" />
            <span>Quick Help</span>
          </>
        )}
      </button>
    </div>
  );
};
