import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import {
  ArrowUpRight,
  Boxes,
  ClipboardList,
  Clock,
  FileText,
  PhoneCall,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { social } from "@/data/site";
import { cn } from "@/lib/utils";
import { FlowNode, Wire } from "./flow/FlowNode";
import { useFlowRun } from "./flow/useFlowRun";
import { Reveal, Step } from "./Section";

type Project = {
  kind: string;
  title: string;
  description: string;
  icon: LucideIcon;
  flow: [string, string, string];
  /** Related article on a1flows.com (a general guide, not a write-up of this build). */
  article?: { title: string; slug: string };
};

/* Client builds, as described in the client reviews in data/testimonials.ts. */
const projects: Project[] = [
  {
    kind: "Zoho Creator",
    title: "RFQ Management System",
    article: { title: "Simplify RFQ management with Zoho Creator", slug: "simplify-rfq-management-zoho-creator" },
    description: "A request-for-quotation management system built in Zoho Creator.",
    icon: ClipboardList,
    flow: ["Request", "Review", "Quote"],
  },
  {
    kind: "Zoho Creator",
    title: "Attendance Management App",
    article: { title: "How to build a custom app in Zoho Creator", slug: "custom-app-development-with-zoho-creator" },
    description:
      "Worker check-in, check-out and reporting that makes tracking attendance much more efficient.",
    icon: Clock,
    flow: ["Check-in", "Check-out", "Report"],
  },
  {
    kind: "Zoho Creator",
    title: "Custom Order Creation App",
    article: { title: "How to build a custom app in Zoho Creator", slug: "custom-app-development-with-zoho-creator" },
    description:
      "A fast, user-friendly order app matched to the client's workflow, cutting down manual work.",
    icon: ShoppingBag,
    flow: ["Order entry", "Processing", "Completed"],
  },
  {
    kind: "Zoho Creator",
    title: "Site Materials Management",
    article: { title: "How to build a custom app in Zoho Creator", slug: "custom-app-development-with-zoho-creator" },
    description: "Inventory and material usage tracking across multiple projects.",
    icon: Boxes,
    flow: ["Stock", "Usage", "Project view"],
  },
  {
    kind: "Zoho CRM",
    title: "PDF Preview inside CRM",
    description:
      "A custom preview so the team can review documents before downloading or sending them.",
    icon: FileText,
    flow: ["CRM record", "Preview", "Send"],
  },
  {
    kind: "Zoho CRM · API",
    title: "Nexphone + Zoho CRM",
    article: { title: "Zoho integration options: native, Flow, Deluge or API", slug: "zoho-integration-options" },
    description: "Caller information is fetched automatically and leads are created for the sales team.",
    icon: PhoneCall,
    flow: ["Incoming call", "Caller lookup", "New lead"],
  },
];

/** The selected project's flow, replayed each time the selection changes. */
function ProjectCanvas({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { step, stateOf } = useFlowRun(3, 800, inView);

  return (
    <div ref={ref} className="flex h-full flex-col">
      <div className="dot-grid flex flex-1 flex-col items-center justify-center px-5 py-8">
        {project.flow.map((label, i) => (
          <div key={label} className="w-full max-w-[17rem]">
            {i > 0 && <Wire active={step >= i} />}
            <FlowNode
              icon={project.icon}
              kind={i === 0 ? "Trigger" : i === 1 ? "Action" : "Result"}
              label={label}
              state={stateOf(i)}
            />
          </div>
        ))}
      </div>
      <div className="border-t border-border p-6">
        <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
          {project.kind}
        </span>
        <h3 className="mt-1 text-xl font-bold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        {project.article && (
          <a
            href={`${social.website}/${project.article.slug}/`}
            target="_blank"
            rel="noopener"
            className="mt-4 inline-flex items-start gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Related guide: {project.article.title}
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0" />
          </a>
        )}
      </div>
    </div>
  );
}

const ProjectsSection = () => {
  const [selected, setSelected] = useState(0);

  return (
    <Step
      id="projects"
      number={5}
      name="Work"
      title="Flows I've shipped"
      lead="Zoho Creator apps and Zoho CRM integrations built for clients. Select one to watch how it runs."
    >
      <Reveal className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-card md:grid-cols-[1fr_1.1fr]">
        <ul className="order-2 border-t border-border md:order-1 md:border-r md:border-t-0">
          {projects.map((p, i) => {
            const active = i === selected;
            return (
              <li key={p.title} className="border-b border-border last:border-b-0">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(i)}
                  className={cn(
                    "flex h-full w-full items-center gap-4 px-5 py-4 text-left transition-colors",
                    active ? "bg-primary/10" : "hover:bg-muted",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                      active ? "gradient-bg text-primary-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    <p.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{p.title}</span>
                    <span className="block text-xs text-muted-foreground">{p.kind}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="order-1 min-h-[31rem] md:order-2" aria-live="polite">
          {projects.map((p, i) => (
            <div key={p.title} hidden={i !== selected} className="h-full">
              {/* re-keyed so the run replays each time it is selected */}
              <ProjectCanvas key={String(i === selected)} project={p} />
            </div>
          ))}
        </div>
      </Reveal>
    </Step>
  );
};

export default ProjectsSection;
