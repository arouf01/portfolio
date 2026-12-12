import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code,
  Layers,
  Lightbulb,
  Puzzle,
  Zap,
} from "lucide-react";
import { social } from "@/data/site";
import { Reveal, Step } from "./Section";

/* Each service reads as a rule: when you have this need, this is what I do. */
const services = [
  {
    icon: Zap,
    when: "Standard Zoho apps don't fit your process",
    title: "Zoho Creator Custom Apps",
    page: "zoho-creator-development",
    description: "Custom business applications with Deluge scripting, custom modules and workflows.",
    tags: ["Zoho Creator", "Zoho Flow", "Custom Apps"],
  },
  {
    icon: Puzzle,
    when: "Your tools don't talk to each other",
    title: "Zoho API Integrations",
    page: "zoho-api-integration",
    description: "Connect Zoho CRM and other Zoho apps with your systems through APIs and webhooks.",
    tags: ["API Integration", "Webhooks", "Data Sync"],
  },
  {
    icon: Briefcase,
    when: "Your team repeats the same manual tasks",
    title: "Zoho CRM Workflow Automation",
    page: "zoho-automation-services",
    description: "Business process automation with Zoho CRM workflows, Deluge functions and Zoho Flow.",
    tags: ["Workflow Design", "CRM Setup", "Optimization"],
  },
  {
    icon: Code,
    when: "You need a web app of your own",
    title: "Custom Web Applications",
    page: "custom-development",
    description: "Modern web applications using React and Next.js, with Node.js and NestJS on the backend.",
    tags: ["React", "Next.js", "Node.js", "NestJS"],
  },
  {
    icon: Layers,
    when: "Your website needs to look and work better",
    title: "WordPress Web Design & Development",
    description:
      "WordPress websites built with Elementor and Breakdance, extended with custom CSS, HTML, JavaScript and PHP, plus custom themes, plugins and SEO.",
    tags: ["Elementor", "Breakdance", "Custom PHP", "SEO"],
  },
  {
    icon: Lightbulb,
    when: "You are unsure which direction to take",
    title: "Zoho Consulting & Setup",
    page: "zoho-one-consulting",
    description: "Zoho One and CRM setup guidance, system design and team training.",
    tags: ["System Design", "Best Practices", "Training"],
  },
];

const industries = ["E-Commerce", "Enterprise", "Startups", "Healthcare", "Finance", "Analytics"];

const ServicesSection = () => (
  <Step
    id="services"
   
    name="Services"
    title="When this happens, I do that"
    lead="Pick the situation that sounds like yours, or mix and match."
  >
    <ul className="overflow-hidden rounded-3xl border border-border bg-card">
      {services.map((s) => (
        <li key={s.title} className="border-b border-border last:border-b-0">
          <Reveal className="group grid gap-4 p-5 transition-colors hover:bg-primary/[0.05] md:grid-cols-[1fr_auto_1.35fr] md:items-center md:gap-8 md:p-7">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                When
              </span>
              <p className="mt-1 font-display text-lg font-medium leading-snug">{s.when}</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowRight className="h-5 w-5 rotate-90 md:rotate-0" />
            </span>
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-bold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
                <p className="mt-2 font-mono text-[11px] text-primary">{s.tags.join("  ·  ")}</p>
                {s.page && (
                  <a
                    href={`${social.website}/services/${s.page}/`}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${s.title}: details on A1 Flows`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Details on A1 Flows
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>

    <Reveal className="mt-6">
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Industries I work with:</span>{" "}
        {industries.join(", ")}.
      </p>
    </Reveal>
  </Step>
);

export default ServicesSection;
