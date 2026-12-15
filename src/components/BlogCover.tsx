import { motion } from "motion/react";

const palette: Record<string, [string, string]> = {
  "AI Trends": ["#2563eb", "#1e3a8a"],
  Automation: ["#7c3aed", "#312e81"],
  "Small Business": ["#0d9488", "#134e4a"],
  Analytics: ["#ea580c", "#7c2d12"],
};

/** A drawn cover for each article: nodes joined by lines that draw themselves in. */
export function BlogCover({ category, className = "" }: { category: string; className?: string }) {
  const [a, b] = palette[category] ?? palette["AI Trends"];
  const seed = [...category].reduce((n, c) => n + c.charCodeAt(0), 0);
  const pts = Array.from({ length: 7 }, (_, i) => [30 + ((seed * (i + 3) * 37) % 340), 24 + ((seed * (i + 5) * 53) % 152)] as const);
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {pts.slice(1).map(([x, y], i) => (
          <motion.line key={i} x1={pts[i][0]} y1={pts[i][1]} x2={x} y2={y} stroke="white" strokeOpacity="0.35" strokeWidth="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: i * 0.12 }} />
        ))}
        {pts.map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 7 : 4} fill="white" fillOpacity={i % 3 === 0 ? 0.9 : 0.55} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.3 + i * 0.08 }} style={{ transformOrigin: `${x}px ${y}px` }} />
        ))}
      </svg>
      <span className="absolute bottom-3 left-4 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">{category}</span>
    </div>
  );
}
