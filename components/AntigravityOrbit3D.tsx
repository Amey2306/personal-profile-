import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, BarChart3, Workflow, Database, Layers } from 'lucide-react';

const OUTER_NODES = [
  { label: 'Antigravity', icon: Sparkles, color: 'bg-blue-600 text-white', angle: 0 },
  { label: 'Power BI', icon: BarChart3, color: 'bg-emerald-600 text-white', angle: 120 },
  { label: 'N8N Flow', icon: Workflow, color: 'bg-amber-500 text-white', angle: 240 },
];

const INNER_NODES = [
  { label: 'Gemini AI', icon: Cpu, color: 'bg-slate-900 text-white', angle: 60 },
  { label: 'Tableau', icon: Database, color: 'bg-sky-600 text-white', angle: 180 },
  { label: 'Salesforce', icon: Layers, color: 'bg-teal-600 text-white', angle: 300 },
];

export const AntigravityOrbit3D: React.FC = () => {
  return (
    <div
      className="relative w-full h-[300px] sm:h-[340px] flex items-center justify-center overflow-hidden"
      style={{ perspective: 950 }}
      aria-hidden="true"
    >
      {/* Ambient daylight aura */}
      <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-blue-400/25 via-emerald-300/25 to-amber-300/20 blur-3xl" />

      {/* Decorative tilted elliptical orbit rings */}
      <div
        className="absolute w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] rounded-full border-2 border-blue-500/30 shadow-[0_0_28px_rgba(37,99,235,0.16)]"
        style={{ transform: 'rotateX(64deg) rotateZ(-8deg)' }}
      />
      <div
        className="absolute w-[186px] h-[186px] sm:w-[220px] sm:h-[220px] rounded-full border border-emerald-500/40 shadow-[0_0_22px_rgba(5,150,105,0.16)]"
        style={{ transform: 'rotateX(64deg) rotateZ(12deg)' }}
      />

      {/* Outer orbital nodes moving in true 3D ellipse while staying upright */}
      {OUTER_NODES.map((node, i) => (
        <motion.div
          key={node.label}
          className="absolute z-20"
          animate={{
            x: [
              Math.cos(((node.angle + 0) * Math.PI) / 180) * 135,
              Math.cos(((node.angle + 90) * Math.PI) / 180) * 135,
              Math.cos(((node.angle + 180) * Math.PI) / 180) * 135,
              Math.cos(((node.angle + 270) * Math.PI) / 180) * 135,
              Math.cos(((node.angle + 360) * Math.PI) / 180) * 135,
            ],
            y: [
              Math.sin(((node.angle + 0) * Math.PI) / 180) * 58,
              Math.sin(((node.angle + 90) * Math.PI) / 180) * 58,
              Math.sin(((node.angle + 180) * Math.PI) / 180) * 58,
              Math.sin(((node.angle + 270) * Math.PI) / 180) * 58,
              Math.sin(((node.angle + 360) * Math.PI) / 180) * 58,
            ],
            scale: [1, 1.06, 0.92, 0.96, 1],
            opacity: [1, 1, 0.85, 0.95, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 0.01,
          }}
        >
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-[0_10px_25px_-8px_rgba(15,23,42,0.35)] whitespace-nowrap border border-white/50 ${node.color}`}
          >
            <node.icon size={12} />
            <span>{node.label}</span>
          </div>
        </motion.div>
      ))}

      {/* Inner orbital nodes counter-rotating upright */}
      {INNER_NODES.map((node) => (
        <motion.div
          key={node.label}
          className="absolute z-10"
          animate={{
            x: [
              Math.cos(((node.angle + 360) * Math.PI) / 180) * 95,
              Math.cos(((node.angle + 270) * Math.PI) / 180) * 95,
              Math.cos(((node.angle + 180) * Math.PI) / 180) * 95,
              Math.cos(((node.angle + 90) * Math.PI) / 180) * 95,
              Math.cos(((node.angle + 0) * Math.PI) / 180) * 95,
            ],
            y: [
              Math.sin(((node.angle + 360) * Math.PI) / 180) * 42,
              Math.sin(((node.angle + 270) * Math.PI) / 180) * 42,
              Math.sin(((node.angle + 180) * Math.PI) / 180) * 42,
              Math.sin(((node.angle + 90) * Math.PI) / 180) * 42,
              Math.sin(((node.angle + 0) * Math.PI) / 180) * 42,
            ],
            scale: [0.95, 1.05, 0.9, 1.02, 0.95],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-md whitespace-nowrap border border-white/50 ${node.color}`}
          >
            <node.icon size={11} />
            <span>{node.label}</span>
          </div>
        </motion.div>
      ))}

      {/* Central floating glowing AI Core */}
      <motion.div
        animate={{ y: [-6, 6, -6], rotateY: [0, 12, 0, -12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-700 text-white shadow-[0_20px_48px_-10px_rgba(29,78,216,0.55)] border border-white/30 flex flex-col items-center justify-center z-10"
      >
        <Sparkles size={22} className="text-amber-300 mb-0.5" />
        <span className="text-[9px] font-mono uppercase tracking-widest text-white/95 font-semibold">
          AI Core
        </span>
      </motion.div>
    </div>
  );
};
