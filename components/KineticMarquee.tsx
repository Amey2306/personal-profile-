import React from 'react';

const ITEMS = [
  'Godrej Reserve',
  'Godrej Horizon',
  'Godrej City',
  'Godrej MMR Plotted',
  'Mahindra Citadel',
  'Mahindra Alcove',
  'Google Antigravity',
  'Power BI & Tableau',
  'N8N Automation',
  'Gemini AI Studio',
];

export const KineticMarquee: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative w-full overflow-hidden bg-white border-y border-line py-3.5 select-none"
      aria-label="Key projects and capabilities"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

      <div className="marquee-track flex items-center gap-10 whitespace-nowrap">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-10 text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-secondary"
          >
            <span>{label}</span>
            <span className="w-1 h-1 rounded-full bg-cobalt/50" />
          </div>
        ))}
      </div>
    </div>
  );
};
