import { motion } from "motion/react";

/** The banner at the top of every inner page: a slow-moving glow, a grid, and the title rising in. */
export function PageHeader({ title, text }: { title: string; text?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-[hsl(222_47%_7%)] py-24 text-center text-white">
      <motion.div
        aria-hidden="true"
        className="absolute -left-1/4 top-[-40%] -z-10 h-[120%] w-3/4 rounded-full bg-primary/25 blur-3xl"
        animate={{ x: ["0%", "35%", "0%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-1/4 bottom-[-50%] -z-10 h-[110%] w-2/3 rounded-full bg-[hsl(224_76%_48%/0.3)] blur-3xl"
        animate={{ x: ["0%", "-30%", "0%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(60%_80%_at_50%_50%,#000,transparent)]" />
      <div className="container mx-auto px-4">
        <motion.h1
          className="mb-5 text-5xl font-bold tracking-tight md:text-6xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 0.8, 0.3, 1] }}
        >
          {title}
        </motion.h1>
        {text && (
          <motion.p
            className="mx-auto max-w-3xl text-xl text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 0.8, 0.3, 1] }}
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}
