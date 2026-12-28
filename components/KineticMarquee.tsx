import React from 'react';
import { Sparkles } from 'lucide-react';

const ITEMS = [
  'Godrej Reserve',
  'Godrej Horizon',
  'Godrej City',
  'Godrej MMR Plotted',
  'Mahindra Citadel',
  'Mahindra Alcove',
  'Google Antigravity',
  'Power BI & Tableau',
  'N8N & Make.com',
  'Gemini AI Studio',
];

export const KineticMarquee: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative w-full overflow-hidden bg-[#0B1220] text-white py-4 border-y border-white/10 select-none"
      aria-label="Key projects and technologies"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0B1220] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0B1220] to-transparent z-10" />

      <div className="marquee-track flex items-center gap-10 whitespace-nowrap">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-slate-200/90 hover:text-emerald-300 transition-colors"
          >
            <Sparkles size={13} className="text-amber-400 shrink-0" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
