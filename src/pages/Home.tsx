import { Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Zap, BarChart3, Brain, Target, Shield, Users, ArrowRight, MessagesSquare, FileSearch, Workflow, Headset } from "lucide-react";
import { HeroScene } from "@/components/HeroScene";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";

const solutions = [
  { icon: Bot, title: "AI Chatbots", description: "Round-the-clock answers for customers, handing over to your team when a person is needed." },
  { icon: Zap, title: "Business Automation", description: "Hand repetitive steps, from data entry to approvals, to workflows that run on their own." },
  { icon: BarChart3, title: "Data Analytics", description: "Dashboards that turn scattered spreadsheets into numbers your team can act on." },
  { icon: Brain, title: "Custom AI Models", description: "Models trained on your own data for problems off-the-shelf tools do not solve." },
];

const steps = [
  { icon: MessagesSquare, title: "Discover", text: "We listen to how your team works today and where time is lost." },
  { icon: FileSearch, title: "Design", text: "We agree on a small first project, its scope and how success will be judged." },
  { icon: Workflow, title: "Build", text: "We build and test it with your data, showing progress every week." },
  { icon: Headset, title: "Support", text: "We train your team, watch how it performs and keep improving it." },
];

const benefits = [
  { icon: Target, title: "Built around your work", description: "We start from one real task and automate that well before widening." },
  { icon: Shield, title: "Secure by design", description: "Access is limited to what each tool needs, and your data stays yours." },
  { icon: Users, title: "A team you can reach", description: "One point of contact from the first call to long after launch." },
];

const industries = ["Healthcare", "Finance", "Retail", "Manufacturing", "Education", "Real Estate", "Logistics", "Hospitality"];

// Example situations, not client results.
const scenarios = [
  { tag: "Support desk", title: "Answer the repeat questions first", text: "A chatbot handles order status, opening hours and returns, and passes anything unusual to a person with the conversation attached." },
  { tag: "Back office", title: "Stop retyping the same invoice", text: "Incoming invoices are read, checked against purchase orders and queued for approval, so people review exceptions rather than every line." },
  { tag: "Sales", title: "Know which leads to call today", text: "Enquiries are sorted by the details they give, and the ones that match your best customers are flagged for a same-day reply." },
];

const word = {
  hidden: { opacity: 0, y: "0.6em", rotateX: -40 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8, ease: [0.22, 0.8, 0.3, 1] as const } },
};

const Home = () => {
  const stepsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start 75%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const lineY = useTransform(line, [0, 1], ["0%", "100%"]);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const copyY = useTransform(heroScroll, [0, 1], [0, 60]);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section ref={heroRef} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[hsl(222_47%_7%)] pb-16 pt-28 text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_40%,hsl(217_91%_60%/0.22),transparent_70%),radial-gradient(40%_40%_at_10%_90%,hsl(224_76%_48%/0.25),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />

        <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div style={{ y: copyY }}>
            <motion.p
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-gray-200"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="h-2 w-2 rounded-full bg-primary-glow" />
              AI for teams that want time back
            </motion.p>

            <motion.h1
              className="text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl xl:text-7xl [perspective:800px]"
              initial="hidden"
              animate="show"
              transition={{ staggerChildren: 0.07, delayChildren: 0.2 }}
            >
              {"Transform your business with".split(" ").map((w, i) => (
                <motion.span key={i} variants={word} className="mr-[0.25em] inline-block">
                  {w}
                </motion.span>
              ))}
              <br />
              {"powerful AI solutions".split(" ").map((w, i) => (
                <motion.span key={i} variants={word} className="mr-[0.25em] inline-block bg-gradient-to-r from-primary-glow to-primary bg-clip-text text-transparent">
                  {w}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              className="mt-6 max-w-xl text-lg text-gray-300 md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
            >
              We help companies automate workflows, save time, reduce costs and grow faster using practical AI.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-col gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
            >
              <Button asChild size="lg" className="px-8 text-lg">
                <Link to="/contact">Get a free demo</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 px-8 text-lg text-white backdrop-blur-sm hover:bg-white/20 hover:text-white">
                <Link to="/services">Explore services</Link>
              </Button>
            </motion.div>
          </motion.div>

          <HeroScene />
        </div>
      </section>

      {/* Solutions */}
      <section className="bg-gradient-subtle py-24">
        <div className="container mx-auto px-4">
          <Reveal className="mb-14 text-center">
            <h2 className="mb-4 text-4xl font-bold">What we build</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">Four kinds of project, each starting from a problem you already have.</p>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s) => (
              <StaggerItem key={s.title} className="[perspective:900px]">
                <Tilt max={9} className="h-full">
                  <Card className="group h-full border-2 border-transparent bg-card/60 backdrop-blur-sm transition-colors hover:border-primary/30">
                    <CardHeader>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary shadow-lg [transform:translateZ(30px)]">
                        <s.icon className="text-white" size={24} />
                      </div>
                      <CardTitle className="text-xl [transform:translateZ(20px)]">{s.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{s.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Tilt>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/services">
                View all services <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* How a project runs: the line fills as you scroll */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Reveal className="mb-14 text-center">
            <h2 className="mb-4 text-4xl font-bold">How a project runs</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">Four stages, with something to look at at the end of each.</p>
          </Reveal>

          <div ref={stepsRef} className="relative mx-auto max-w-3xl">
            <div aria-hidden="true" className="absolute bottom-3 left-6 top-3 w-px bg-border" />
            <motion.div aria-hidden="true" className="absolute left-6 top-3 w-px origin-top bg-primary" style={{ height: lineY }} />
            <ol className="space-y-12">
              {steps.map((s, i) => (
                <li key={s.title} className="relative pl-20">
                  <Reveal y={20}>
                    <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-background text-primary shadow-elegant">
                      <s.icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold">
                      {i + 1}. {s.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-secondary/30 py-24">
        <div className="container mx-auto px-4">
          <Reveal className="mb-14 text-center">
            <h2 className="mb-4 text-4xl font-bold">Why work with AwsQuality</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">Plain scope, regular demos and a team that answers.</p>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {benefits.map((b) => (
              <StaggerItem key={b.title} className="text-center">
                <motion.div whileHover={{ scale: 1.08, rotate: -4 }} transition={{ type: "spring", stiffness: 300, damping: 14 }} className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary shadow-lg">
                  <b.icon className="text-white" size={30} />
                </motion.div>
                <h3 className="mb-2 text-xl font-semibold">{b.title}</h3>
                <p className="text-muted-foreground">{b.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Industries: a slow marquee */}
      <section className="overflow-hidden py-24">
        <Reveal className="container mx-auto mb-12 px-4 text-center">
          <h2 className="mb-4 text-4xl font-bold">Industries we build for</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">The same methods apply wherever teams repeat the same work.</p>
        </Reveal>
        <div className="[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <motion.ul className="flex w-max gap-4" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }}>
            {[...industries, ...industries].map((name, i) => (
              <li key={i} aria-hidden={i >= industries.length} className="rounded-xl border-2 border-border bg-card/80 px-7 py-3 font-medium backdrop-blur-sm">
                {name}
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Scenarios, clearly marked as examples */}
      <section className="bg-gradient-subtle py-24">
        <div className="container mx-auto px-4">
          <Reveal className="mb-14 text-center">
            <h2 className="mb-4 text-4xl font-bold">What it can look like</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">Example situations to show the idea. They are illustrations, not client results.</p>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {scenarios.map((s) => (
              <StaggerItem key={s.title}>
                <Card className="h-full border-2 bg-card/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant">
                  <CardContent className="pt-6">
                    <span className="rounded-full border border-primary/30 px-3 py-1 text-xs font-medium text-primary">{s.tag}</span>
                    <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 text-muted-foreground">{s.text}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-primary py-24 text-white">
        <Reveal className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-4xl font-bold">Start with one problem</h2>
          <p className="mb-8 text-xl opacity-90">Book a free call and tell us where your team loses the most time.</p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-100">
              <Link to="/contact">Book a free consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white">
              <Link to="/pricing">View pricing</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Home;
