import React, { useState } from 'react';
import { Mail, Phone, Linkedin, MapPin, Send, CheckCircle2 } from 'lucide-react';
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
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  return (
    <section id="contact" className="py-20 sm:py-24 bg-ink text-white scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[11px] font-mono font-medium uppercase tracking-[0.18em] text-blue-400 mb-4">
              <span className="w-6 h-px bg-blue-400" />
              04 · Contact
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.05] mb-4">
              Let&apos;s build something <span className="font-light text-white/50">measurable.</span>
            </h2>
            <p className="text-sm text-white/65 leading-relaxed max-w-md mb-8">
              Open to performance marketing leadership, MarTech/CRM automation, BI dashboards, and AI workflow consulting.
            </p>

            <div className="space-y-3 text-sm">
              <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
                <Mail size={15} className="text-blue-400 shrink-0" />
                {PROFILE.email}
              </a>
              <a href={`tel:${PROFILE.phoneHref}`} className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
                <Phone size={15} className="text-blue-400 shrink-0" />
                {PROFILE.phone}
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
                <Linkedin size={15} className="text-blue-400 shrink-0" />
                {PROFILE.linkedinLabel}
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <MapPin size={15} className="text-blue-400 shrink-0" />
                {PROFILE.location}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 size={32} className="text-blue-400 mx-auto" />
                <h3 className="text-lg font-semibold">Draft ready to send</h3>
                <p className="text-xs text-white/60 max-w-xs mx-auto">
                  Thanks, {name}. Open your email client below to send directly to {PROFILE.email}.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cobalt text-white text-xs font-medium hover:bg-cobalt-hover transition-colors"
                  >
                    Open Email <Send size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 rounded-full border border-white/20 text-xs text-white/75 hover:text-white cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-white/[0.05] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-blue-400"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-white/[0.05] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-blue-400"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can I help?"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-blue-400 resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-cobalt text-white text-xs font-medium tracking-wide hover:bg-cobalt-hover transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  Prepare Email Draft <Send size={13} />
                </button>
              </form>
            )}
          </div>
        </div>

        <footer className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-white/45 font-mono">
          <span>&copy; {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Digital Marketing · Analytics · Antigravity AI</span>
        </footer>
      </div>
    </section>
  );
};