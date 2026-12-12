import profileImage from "@/assets/profile-placeholder.jpeg";
import { profile } from "@/data/site";
import { Reveal, Step } from "./Section";

/* Shown like the settings panel of a workflow node. */
const properties = [
  ["role", "Senior Zoho Developer"],
  ["experience", "5+ years"],
  ["workflows", "480+"],
  ["wordpress_sites", "30+"],
  ["stack", "React, Next.js, Node.js, NestJS"],
  ["wordpress", "Elementor, Breakdance, custom PHP"],
  ["location", `${profile.location} (remote)`],
  ["engagement", "Project-based, consulting"],
];

const AboutSection = () => (
  <Step id="about" name="About" title="The person behind the automations">
    <div className="grid gap-8 md:grid-cols-[minmax(0,340px)_1fr] md:gap-12">
      <Reveal>
        <figure className="relative mx-auto max-w-sm overflow-hidden rounded-3xl">
          <img
            src={profileImage}
            alt="Abdur Rouf, Senior Zoho Developer"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-top"
          />
          <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/55 px-4 py-3 text-white backdrop-blur">
            <span className="text-sm font-semibold">{profile.name}</span>
            <span className="flex items-center gap-2 font-mono text-[11px]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-success" /> open to work
            </span>
          </figcaption>
        </figure>
      </Reveal>

      <Reveal delay={0.1} className="min-w-0">
        <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            I specialize in the <strong className="text-foreground">Zoho ecosystem</strong>,
            JavaScript development and WordPress web design with Elementor and Breakdance. I help
            businesses streamline their operations with custom CRM solutions, automation workflows
            and clean web experiences.
          </p>
          <p>
            Whether you need a custom Zoho One setup, a dynamic React application or a polished
            WordPress site with custom CSS, HTML, JavaScript and PHP, I focus on solutions that{" "}
            <strong className="text-foreground">drive results</strong>.
          </p>
        </div>

        <dl className="mt-8 overflow-hidden rounded-2xl border border-border bg-card font-mono text-[13px]">
          {properties.map(([key, value]) => (
            <div
              key={key}
              className="grid grid-cols-[minmax(0,9.5rem)_1fr] gap-3 border-b border-border px-4 py-3 last:border-b-0"
            >
              <dt className="truncate text-primary">{key}</dt>
              <dd className="text-foreground/80">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </Step>
);

export default AboutSection;
