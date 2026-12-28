import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, BarChart3, Workflow, Database, Layers } from 'lucide-react';

const OUTER_NODES = [
  { label: 'Antigravity', icon: Sparkles, style: 'bg-cobalt text-white border-cobalt', angle: 0 },
  { label: 'Power BI', icon: BarChart3, style: 'bg-white text-ink border-line', angle: 120 },
  { label: 'N8N Flow', icon: Workflow, style: 'bg-ink text-white border-ink', angle: 240 },
];

const INNER_NODES = [
  { label: 'Gemini AI', icon: Cpu, style: 'bg-white text-ink border-line', angle: 60 },
  { label: 'Tableau', icon: Database, style: 'bg-cobalt-soft text-cobalt border-cobalt/20', angle: 180 },
  { label: 'Salesforce', icon: Layers, style: 'bg-white text-secondary border-line', angle: 300 },
];

export const AntigravityOrbit3D: React.FC = () => {
  return (
    <div
      className="relative w-full h-[260px] sm:h-[300px] flex items-center justify-center overflow-hidden"
      style={{ perspective: 950 }}
      aria-hidden="true"
    >
      <div className="absolute w-56 h-56 rounded-full bg-cobalt/8 blur-3xl" />

      <div
        className="absolute w-[250px] h-[250px] sm:w-[290px] sm:h-[290px] rounded-full border border-ink/15"
        style={{ transform: 'rotateX(66deg) rotateZ(-8deg)' }}
      />
      <div
        className="absolute w-[172px] h-[172px] sm:w-[200px] sm:h-[200px] rounded-full border border-cobalt/25"
        style={{ transform: 'rotateX(66deg) rotateZ(10deg)' }}
      />

      {OUTER_NODES.map((node) => (
        <motion.div
          key={node.label}
          className="absolute z-20"
          animate={{
            x: [0, 90, 180, 270, 360].map(
              (d) => Math.cos(((node.angle + d) * Math.PI) / 180) * 124
            ),
            y: [0, 90, 180, 270, 360].map(
              (d) => Math.sin(((node.angle + d) * Math.PI) / 180) * 50
            ),
            scale: [1, 1.04, 0.94, 0.97, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium shadow-sm whitespace-nowrap border ${node.style}`}
          >
            <node.icon size={11} />
            <span>{node.label}</span>
          </div>
        </motion.div>
      ))}

      {INNER_NODES.map((node) => (
        <motion.div
          key={node.label}
          className="absolute z-10"
          animate={{
            x: [360, 270, 180, 90, 0].map(
              (d) => Math.cos(((node.angle + d) * Math.PI) / 180) * 86
            ),
            y: [360, 270, 180, 90, 0].map(
              (d) => Math.sin(((node.angle + d) * Math.PI) / 180) * 35
            ),
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        >
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium shadow-xs whitespace-nowrap border ${node.style}`}
          >
            <node.icon size={10} />
            <span>{node.label}</span>
          </div>
        </motion.div>
      ))}

      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-18 h-18 rounded-2xl bg-ink text-white shadow-[0_18px_38px_-12px_rgba(15,17,21,0.45)] flex flex-col items-center justify-center z-10 border border-white/10"
      >
        <Sparkles size={18} className="text-blue-400 mb-0.5" />
        <span className="text-[9px] font-mono uppercase tracking-[0.14em] text-white/85">
          Core
        </span>
      </motion.div>
    </div>
  );
};
