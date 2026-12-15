import { motion } from "motion/react";
import type { ReactNode } from "react";

const up = (i: number) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, delay: 0.25 + i * 0.28 },
});

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-white/10 bg-slate-900 text-xs text-slate-200 shadow-xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-slate-950/60 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-rose-400/70" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <span className="ml-2 text-[11px] text-slate-400">{title}</span>
      </div>
      <div className="h-56 overflow-hidden p-4">{children}</div>
      <figcaption className="border-t border-white/10 px-3 py-1.5 text-[11px] text-slate-500">Sample interface with made-up data</figcaption>
    </figure>
  );
}

const Chatbot = () => (
  <Frame title="Support assistant">
    <div className="space-y-2.5">
      <motion.p {...up(0)} className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-white">Where is my order #2041?</motion.p>
      <motion.p {...up(1)} className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-slate-800 px-3 py-2">It left the warehouse this morning and should arrive Thursday.</motion.p>
      <motion.p {...up(2)} className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-white">Can I change the address?</motion.p>
      <motion.p {...up(3)} className="w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-slate-800 px-3 py-2">I will pass you to a teammate who can do that.</motion.p>
    </div>
  </Frame>
);

const Crm = () => {
  const cols = [
    { name: "New", cards: [["Northwind", 78], ["Fabrikam", 64]] },
    { name: "Talking", cards: [["Contoso", 91]] },
    { name: "Proposal", cards: [["Adventure Works", 86], ["Tailspin", 59]] },
  ] as const;
  return (
    <Frame title="Pipeline">
      <div className="grid h-full grid-cols-3 gap-3">
        {cols.map((c, ci) => (
          <div key={c.name} className="space-y-2">
            <p className="text-slate-400">{c.name}</p>
            {c.cards.map(([name, score], i) => (
              <motion.div key={name} {...up(ci + i)} className="rounded-lg border border-white/10 bg-slate-800 p-2">
                <p className="truncate font-medium">{name}</p>
                <p className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                  Lead score
                  <span className={score > 80 ? "text-emerald-400" : "text-amber-300"}>{score}</span>
                </p>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
};

const Docs = () => (
  <Frame title="Invoice reader">
    <div className="grid h-full grid-cols-2 gap-4">
      <div className="h-full space-y-2 overflow-hidden rounded-lg bg-white/95 p-3">
        {[70, 90, 55, 80, 40, 65].map((w, i) => (
          <motion.div key={i} className="h-2 rounded bg-slate-300" style={{ width: `${w}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} />
        ))}
      </div>
      <dl className="space-y-2">
        {[["Supplier", "Example Supplies Ltd"], ["Invoice no.", "INV-20417"], ["Total", "$1,280.00"], ["Matches PO", "Yes"]].map(([k, v], i) => (
          <motion.div key={k} {...up(i)} className="rounded-lg border border-white/10 bg-slate-800 px-2.5 py-1">
            <dt className="text-[11px] text-slate-400">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </motion.div>
        ))}
      </dl>
    </div>
  </Frame>
);

const Hr = () => (
  <Frame title="Shortlist">
    <ul className="space-y-3">
      {[["Candidate 1042", "Data analyst", 92], ["Candidate 0987", "Data analyst", 85], ["Candidate 1103", "Data analyst", 78]].map(([n, r, s], i) => (
        <motion.li key={n as string} {...up(i)} className="rounded-lg border border-white/10 bg-slate-800 p-2.5">
          <div className="flex justify-between">
            <span className="font-medium">{n}</span>
            <span className="text-slate-400">{r} · {s}% match</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded bg-slate-700">
            <motion.div className="h-full rounded bg-primary" initial={{ width: 0 }} whileInView={{ width: `${s}%` }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3 + i * 0.15 }} />
          </div>
        </motion.li>
      ))}
    </ul>
  </Frame>
);

const Dashboard = () => (
  <Frame title="Sales overview">
    <div className="grid grid-cols-3 gap-2">
      {[["Orders", "1,284"], ["Returns", "3.1%"], ["Avg. basket", "$48"]].map(([k, v], i) => (
        <motion.div key={k} {...up(i)} className="rounded-lg border border-white/10 bg-slate-800 p-2">
          <p className="text-[11px] text-slate-400">{k}</p>
          <p className="text-base font-semibold">{v}</p>
        </motion.div>
      ))}
    </div>
    <div className="mt-4 flex h-24 items-end gap-2">
      {[35, 52, 44, 68, 60, 82, 74, 95].map((h, i) => (
        <motion.div key={i} className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-primary" initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 + i * 0.07, ease: [0.22, 0.8, 0.3, 1] }} />
      ))}
    </div>
  </Frame>
);

const mocks = { chatbot: Chatbot, crm: Crm, docs: Docs, hr: Hr, dashboard: Dashboard };

export function ProductMock({ kind }: { kind: keyof typeof mocks }) {
  const Mock = mocks[kind];
  return <Mock />;
}
