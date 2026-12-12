import { Code, Layers, Palette, Plug, Workflow } from "lucide-react";
import { Reveal, Step } from "./Section";

const branches = [
  {
    icon: Layers,
    title: "Zoho Platform",
    skills: [
      "Zoho One",
      "Zoho CRM",
      "Zoho Creator",
      "Zoho Flow",
      "Zoho Books",
      "Zoho Inventory",
      "Zoho Desk",
      "Zoho Analytics",
      "Zoho Recruit",
      "Zoho Projects",
      "Zoho Forms",
      "Zoho Sites",
      "Zoho Commerce",
    ],
  },
  {
    icon: Code,
    title: "Programming",
    skills: ["Deluge", "JavaScript", "TypeScript", "PHP", "React", "Next.js", "Node.js", "NestJS"],
  },
  {
    icon: Plug,
    title: "Integrations",
    skills: ["REST APIs", "Webhooks", "Data Sync", "Third-party Apps"],
  },
  {
    icon: Palette,
    title: "Web & Content",
    skills: [
      "WordPress",
      "Elementor",
      "Breakdance",
      "Custom CSS, HTML & JS",
      "Theme Development",
      "Plugin Creation",
      "SEO",
      "Performance",
      "Tailwind CSS",
    ],
  },
  {
    icon: Workflow,
    title: "Consulting",
    skills: ["Workflow Design", "Process Automation", "CRM Setup", "System Design", "Training"],
  },
];

const SkillsSection = () => (
  <Step
    id="skills"
   
    name="Connected apps"
    title="Tools I plug together"
    lead="Built around the Zoho ecosystem, from Deluge scripts to full websites."
  >
    <ul className="space-y-4">
      {branches.map((b, i) => (
        <li key={b.title}>
          <Reveal delay={i * 0.05} className="group flex flex-col md:flex-row md:items-center">
            <div className="flex shrink-0 items-center gap-3 rounded-2xl border-2 border-border bg-card p-3 transition-colors group-hover:border-primary md:w-56">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <b.icon className="h-5 w-5" />
              </span>
              <h3 className="text-sm font-semibold">{b.title}</h3>
            </div>
            {/* wire from the category to its tools */}
            <span
              aria-hidden
              className="ml-8 h-4 w-0.5 bg-border transition-colors group-hover:bg-primary md:ml-0 md:h-0.5 md:w-10"
            />
            <ul className="flex flex-1 flex-wrap gap-2 rounded-2xl border border-dashed border-border p-3 transition-colors group-hover:border-primary/50">
              {b.skills.map((s) => (
                <li key={s} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ul>
  </Step>
);

export default SkillsSection;
