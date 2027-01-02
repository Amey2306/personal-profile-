import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
} from 'lucide-react';
import { PROFILE } from '../constants';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${name || 'visitor'}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  return (
    <section
      id="contact"
      className="pt-16 sm:pt-20 pb-0 bg-canvas scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="surface-card-elevated p-6 sm:p-10 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left: Direct Channels */}
            <div>
              <p className="section-label mb-3">
                <span className="w-6 h-px bg-cobalt" aria-hidden="true" />
                05 · Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em] leading-[1.08] mb-4">
                Let&apos;s build something measurable.
              </h2>
              <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-md mb-8">
                Available for performance marketing leadership, MarTech and CRM automation, BI dashboards, and Google Antigravity workflow consulting.
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between sm:justify-start gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 min-h-[44px] text-sm sm:text-base font-medium text-ink hover:text-cobalt transition-colors focus-cobalt rounded-md min-w-0"
                  >
                    <Mail size={17} className="text-cobalt shrink-0" aria-hidden="true" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full bg-canvas border border-line text-xs font-medium text-secondary hover:text-ink hover:border-line-strong transition-colors cursor-pointer shrink-0 focus-cobalt"
                  >
                    {copied ? (
                      <>
                        <Check size={13} className="text-cobalt" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-h-[44px] text-sm sm:text-base font-medium text-ink hover:text-cobalt transition-colors focus-cobalt rounded-md"
                >
                  <MessageCircle size={17} className="text-cobalt shrink-0" aria-hidden="true" />
                  <span>WhatsApp · {PROFILE.phone}</span>
                </a>

                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  className="flex items-center gap-3 min-h-[44px] text-sm sm:text-base font-medium text-ink hover:text-cobalt transition-colors focus-cobalt rounded-md"
                >
                  <Phone size={17} className="text-cobalt shrink-0" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-h-[44px] text-sm sm:text-base font-medium text-ink hover:text-cobalt transition-colors focus-cobalt rounded-md"
                >
                  <Linkedin size={17} className="text-cobalt shrink-0" aria-hidden="true" />
                  <span>{PROFILE.linkedinLabel}</span>
                </a>

                <div className="flex items-center gap-3 min-h-[40px] text-sm text-muted">
                  <MapPin size={17} className="text-cobalt shrink-0" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            {/* Right: Light Email Draft Composer */}
            <div className="rounded-2xl bg-canvas p-6 sm:p-7">
              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <CheckCircle2 size={36} className="text-cobalt mx-auto" aria-hidden="true" />
                  <h3 className="text-xl font-display font-bold text-ink">
                    Email draft ready
                  </h3>
                  <p className="text-sm text-secondary max-w-sm mx-auto leading-relaxed">
                    Thanks, {name}. Launch your email app below to send your message directly to {PROFILE.email}.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-cobalt text-white text-sm font-medium hover:bg-cobalt-hover transition-colors focus-cobalt"
                    >
                      Open Email App
                      <Send size={15} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="min-h-[44px] px-5 rounded-full bg-surface border border-line-strong text-sm font-medium text-ink hover:border-ink transition-colors cursor-pointer focus-cobalt"
                    >
                      Start Over
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Priya Mehta"
                        className="w-full min-h-[44px] rounded-xl bg-surface border border-line px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Work email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full min-h-[44px] rounded-xl bg-surface border border-line px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/15"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      How can I help?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your launch timeline, dashboard goals, or role details..."
                      className="w-full rounded-xl bg-surface border border-line px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/15 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full min-h-[46px] rounded-full bg-cobalt text-white text-sm font-medium hover:bg-cobalt-hover transition-colors flex items-center justify-center gap-2 cursor-pointer focus-cobalt"
                  >
                    Prepare Email Draft
                    <Send size={15} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Unified Light Footer */}
        <footer className="mt-12 pt-6 pb-24 border-t border-line flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </span>
          <span className="font-mono">
            Performance Marketing · Data Analytics · AI Workflows
          </span>
        </footer>
      </div>
    </section>
  );
};