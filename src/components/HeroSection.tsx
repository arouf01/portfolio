import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Download,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  Play,
  RotateCcw,
  UserPlus,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cvUrl, profile, scrollToSection, social } from "@/data/site";
import { cn } from "@/lib/utils";
import { FlowNode, Wire } from "./flow/FlowNode";
import { useFlowRun } from "./flow/useFlowRun";

/* x / y are the node centres, in % of the canvas. */
const nodes = [
  { icon: Globe, kind: "Trigger", label: "Website form", x: 10, y: 50, stage: 0 },
  { icon: Zap, kind: "Deluge", label: "Clean the data", x: 36.5, y: 50, stage: 1 },
  { icon: UserPlus, kind: "Zoho CRM", label: "Create lead", x: 63, y: 50, stage: 2 },
  { icon: FileText, kind: "Zoho Books", label: "Draft estimate", x: 89.5, y: 22, stage: 3 },
  { icon: Bell, kind: "Notify", label: "Alert the team", x: 89.5, y: 78, stage: 3 },
];

const HALF = 9.5; // half a node's width, in %
const edges = [
  [0, 1],
  [1, 2],
  [2, 3],
  [2, 4],
];

const log = [
  "New form submission received",
  "Fields validated and formatted",
  "Lead created in Zoho CRM",
  "Estimate drafted and team notified",
  "Run completed with no manual work",
];

const stats = [
  ["5+", "years experience"],
  ["480+", "projects completed"],
  ["372+", "clients satisfied"],
  ["24/7", "support available"],
];

function edgePath(from: number, to: number) {
  const a = nodes[from];
  const b = nodes[to];
  const x1 = a.x + HALF;
  const x2 = b.x - HALF;
  const mid = (x1 + x2) / 2;
  return `M ${x1} ${a.y} C ${mid} ${a.y}, ${mid} ${b.y}, ${x2} ${b.y}`;
}

function Demo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const { step, finished, stateOf, restart } = useFlowRun(4, 1300, inView);

  // Replay a few seconds after finishing, so the canvas stays alive.
  useEffect(() => {
    if (!finished) return;
    const id = setTimeout(restart, 6000);
    return () => clearTimeout(id);
  }, [finished, restart]);

  return (
    <div ref={ref} className="overflow-hidden rounded-3xl border border-border bg-card shadow-card-hover">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
        <p className="flex min-w-0 items-center gap-2 font-mono text-xs">
          <Play className="h-3.5 w-3.5 shrink-0 fill-primary text-primary" />
          <span className="truncate">lead-to-estimate.flow</span>
          <span className="hidden text-muted-foreground sm:inline">· example workflow</span>
        </p>
        <button
          type="button"
          onClick={restart}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary hover:text-primary"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Run again
        </button>
      </div>

      <div className="dot-grid">
        {/* Wide screens: a branching canvas */}
        <div className="relative mx-4 hidden h-72 md:block">
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            {edges.map(([from, to]) => {
              const live = step >= nodes[to].stage;
              return (
                <path
                  key={`${from}-${to}`}
                  d={edgePath(from, to)}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={2}
                  className={cn(
                    "transition-colors duration-500",
                    live ? "flow-edge stroke-primary" : "stroke-border",
                  )}
                />
              );
            })}
          </svg>
          {nodes.map((n) => (
            <div
              key={n.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${HALF * 2}%` }}
            >
              <FlowNode icon={n.icon} kind={n.kind} label={n.label} state={stateOf(n.stage)} />
            </div>
          ))}
        </div>

        {/* Narrow screens: the same run, stacked */}
        <div className="mx-auto max-w-xs px-4 py-6 md:hidden">
          {nodes.slice(0, 4).map((n, i) => (
            <div key={n.label}>
              {i > 0 && <Wire active={step >= n.stage} />}
              <FlowNode icon={n.icon} kind={n.kind} label={n.label} state={stateOf(n.stage)} />
            </div>
          ))}
        </div>
      </div>

      <p className="flex items-center gap-2 border-t border-border px-4 py-3 font-mono text-xs text-muted-foreground sm:px-6">
        <span className={cn("h-2 w-2 shrink-0 rounded-full", finished ? "bg-success" : "animate-pulse bg-primary")} />
        {log[Math.min(step, log.length - 1)]}
      </p>

      <dl className="grid grid-cols-2 gap-px border-t border-border bg-border md:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="flex items-baseline gap-2 bg-card px-4 py-4 sm:px-6">
            <dd className="font-display text-2xl font-bold text-primary">{value}</dd>
            <dt className="text-xs leading-tight text-muted-foreground">{label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const HeroSection = () => (
  <section id="home" className="hero-glow pb-12 pt-36 md:pb-16 md:pt-48">
    <div className="wrap text-center">
      <motion.h1
        {...rise(0.12)}
        className="mx-auto max-w-4xl text-[2.7rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
      >
        I connect your tools so the work <span className="gradient-text">runs itself.</span>
      </motion.h1>

      <motion.p
        {...rise(0.2)}
        className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
      >
        I'm {profile.name}, a Senior Zoho Developer in {profile.location}. I build Zoho CRM
        automations, Zoho Creator custom apps and API integrations. I also design WordPress
        websites with Elementor and Breakdance, and build web applications, for businesses
        worldwide.
      </motion.p>

      <motion.div {...rise(0.28)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button
          variant="gradient"
          size="lg"
          className="rounded-full font-semibold"
          onClick={() => scrollToSection("#contact")}
        >
          Start a project
          <ArrowRight />
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="rounded-full bg-card font-semibold hover:border-primary hover:bg-card hover:text-primary"
          onClick={() => scrollToSection("#projects")}
        >
          See my work
          <ArrowDown />
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="rounded-full bg-card font-semibold hover:border-primary hover:bg-card hover:text-primary"
        >
          <a href={cvUrl} target="_blank" rel="noopener noreferrer">
            Download CV
            <Download />
          </a>
        </Button>
        <span className="flex gap-1">
          {[
            { icon: Github, href: social.github, label: "GitHub" },
            { icon: Linkedin, href: social.linkedin, label: "LinkedIn" },
            { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              <Icon size={19} />
            </a>
          ))}
        </span>
      </motion.div>

      <motion.div {...rise(0.4)} className="mt-14 text-left">
        <Demo />
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
