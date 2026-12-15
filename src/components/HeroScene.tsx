import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Bot, BarChart3, Zap } from "lucide-react";
import { useEffect, useRef } from "react";
import orb from "@/assets/hero-orb.jpg";

const chips = [
  { icon: Bot, label: "AI chatbots", className: "left-2 top-[12%] md:-left-6", depth: 90, delay: 0 },
  { icon: Zap, label: "Automation", className: "right-2 top-[46%] md:-right-2", depth: 120, delay: 0.8 },
  { icon: BarChart3, label: "Analytics", className: "left-[8%] bottom-[8%]", depth: 70, delay: 1.6 },
];

/** The hero picture, set in a 3D scene: the pointer turns it, the chips float at different depths. */
export function HeroScene() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 70, damping: 16 });
  const sy = useSpring(y, { stiffness: 70, damping: 16 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const glowX = useTransform(sx, [-0.5, 0.5], [-30, 30]);

  // Until the pointer moves (or on touch screens) the scene sways gently on its own.
  useEffect(() => {
    if (reduce) return;
    let moved = false;
    const sway = animate(x, [-0.18, 0.18], { duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" });
    const stop = () => {
      if (!moved) {
        moved = true;
        sway.stop();
      }
    };
    window.addEventListener("pointermove", stop, { once: true });
    return () => {
      sway.stop();
      window.removeEventListener("pointermove", stop);
    };
  }, [reduce, x]);

  return (
    <div
      ref={box}
      className="relative mx-auto w-full max-w-[560px] [perspective:1100px]"
      onPointerMove={(e) => {
        const r = box.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => y.set(0)}
    >
      <motion.div
        className="relative aspect-[590/628]"
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 0.8, 0.3, 1] }}
      >
        {/* glow behind the picture */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full bg-primary/40 blur-3xl"
          style={{ x: glowX, translateZ: -80 }}
        />

        {/* the picture, faded into the dark page at its edges */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/50"
          style={{
            WebkitMaskImage: "radial-gradient(120% 100% at 62% 48%, #000 55%, transparent 92%)",
            maskImage: "radial-gradient(120% 100% at 62% 48%, #000 55%, transparent 92%)",
          }}
        >
          <img src={orb} alt="A hand holding a glowing AI core ringed by cloud, web, security and chat icons" className="h-full w-full object-cover" width={590} height={628} fetchPriority="high" />
        </div>

        {/* a ring that turns in front of the picture */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="pointer-events-none absolute left-1/2 top-[38%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2"
          style={{ translateZ: 40 }}
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="100" cy="100" r="96" fill="none" stroke="hsl(217 91% 70% / .45)" strokeWidth="0.8" strokeDasharray="2 7" />
        </motion.svg>

        {chips.map(({ icon: Icon, label, className, depth, delay }) => (
          <motion.div
            key={label}
            className={`absolute ${className}`}
            style={{ translateZ: depth }}
            animate={reduce ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
          >
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/70 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-black/30 backdrop-blur-md">
              <Icon size={16} className="text-primary-glow" aria-hidden="true" />
              {label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
