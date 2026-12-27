import React, { useState } from 'react';
import { Mail, MapPin, Phone, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../constants';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${name || 'visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  )}`;

  return (
    <section id="contact" className="py-24 bg-canvas relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <div>
            <div className="eyebrow mb-4">
              <span className="w-8 h-[1.5px] bg-amber-deep" />
              <span>Contact</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-5">
              Let&apos;s <span className="serif italic font-medium text-amber-deep">Connect</span>
            </h2>
            <p className="text-base text-muted leading-relaxed mb-10 max-w-lg">
              Looking to scale digital campaigns, automate CRM &amp; reporting
              workflows with AI/Antigravity, or build executive analytics
              dashboards? Let&apos;s talk.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="editorial-card editorial-card-hover p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-2xl bg-amber-soft text-amber-deep flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
                    Email
                  </div>
                  <div className="text-base font-semibold text-ink group-hover:text-amber-deep transition-colors truncate">
                    {PROFILE.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${PROFILE.phoneHref}`}
                className="editorial-card editorial-card-hover p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-2xl bg-teal-soft text-teal-deep flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
                    Phone
                  </div>
                  <div className="text-base font-semibold text-ink group-hover:text-teal-deep transition-colors">
                    {PROFILE.phone}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card editorial-card-hover p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-2xl bg-stone text-ink flex items-center justify-center shrink-0">
                  <Linkedin size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
                    LinkedIn
                  </div>
                  <div className="text-base font-semibold text-ink group-hover:text-amber-deep transition-colors truncate">
                    {PROFILE.linkedinLabel}
                  </div>
                </div>
              </a>

              <div className="editorial-card p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-teal-soft text-teal-deep flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
                    Location
                  </div>
                  <div className="text-base font-semibold text-ink">
                    {PROFILE.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="editorial-card p-8 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-teal-soft text-teal-deep flex items-center justify-center mx-auto">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-2xl font-bold text-ink">
                  Draft ready to send
                </h3>
                <p className="text-sm text-muted max-w-sm mx-auto leading-relaxed">
                  Thanks, {name}. Click below to open your email client pre-filled
                  with your message to {PROFILE.email}.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-canvas text-xs font-semibold uppercase tracking-[0.14em] hover:bg-amber-deep transition-colors"
                  >
                    Open Email Client <Send size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-5 py-3 rounded-full border border-line text-xs font-semibold text-muted hover:text-ink transition-colors cursor-pointer"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-ink mb-1">
                    Send a message
                  </h3>
                  <p className="text-xs text-subtle">
                    Prepares a direct email to {PROFILE.email}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-canvas border border-line px-4 py-3 text-sm text-ink placeholder:text-subtle/70 focus:outline-none focus:border-amber-deep transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-canvas border border-line px-4 py-3 text-sm text-ink placeholder:text-subtle/70 focus:outline-none focus:border-amber-deep transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the campaign, dashboard, or AI workflow you have in mind..."
                    className="w-full rounded-xl bg-canvas border border-line px-4 py-3 text-sm text-ink placeholder:text-subtle/70 focus:outline-none focus:border-amber-deep transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-ink text-canvas text-xs font-semibold uppercase tracking-[0.16em] hover:bg-amber-deep transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  Prepare Message <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        <footer className="mt-20 pt-8 border-t border-line flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-subtle">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React,
            Vite &amp; Google Antigravity.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors font-medium"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-ink transition-colors font-medium"
            >
              Email
            </a>
            <a
              href="#about"
              className="hover:text-ink transition-colors font-medium"
            >
              Back to Top
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};