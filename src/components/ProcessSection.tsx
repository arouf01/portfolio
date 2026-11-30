import { useState } from "react";
import { CheckCircle2, ClipboardList, Hammer, MessagesSquare, Rocket } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { Reveal, Step } from "./Section";

const stages = [
  {
    icon: MessagesSquare,
    title: "Discovery",
    text: "We talk through your business, the current process and what is slowing you down.",
    points: ["Understand your workflow first", "Agree on the goal of the project"],
    output: "A clear list of requirements",
  },
  {
    icon: ClipboardList,
    title: "Plan & scope",
    text: "I outline the solution, then we agree on scope, timeline and budget.",
    points: ["Clear scope before work starts", "Timeline you can plan around"],
    output: "A solution outline and estimate",
  },
  {
    icon: Hammer,
    title: "Build & test",
    text: "I build in stages, share progress and test the workflows against real scenarios.",
    points: ["Regular progress updates", "Tested with realistic data"],
    output: "A working system you have seen",
  },
  {
    icon: Rocket,
    title: "Launch & support",
    text: "We go live, I walk your team through the system and help with follow-up changes.",
    points: ["Walkthrough on handover", "Help after launch"],
    output: "A live system your team can use",
  },
];

const ProcessSection = () => {
  const [active, setActive] = useState(0);

  return (
    <Step
      id="process"
      number={2}
      name="Process"
      title="How a project runs"
      lead="Four steps, so you always know what happens next. Select one to see the details."
    >
      <Reveal>
        <Tabs value={String(active)} onValueChange={(v) => setActive(Number(v))}>
          <TabsList className="grid h-auto grid-cols-2 gap-3 bg-transparent p-0 md:grid-cols-4">
            {stages.map((s, i) => (
              <TabsTrigger
                key={s.title}
                value={String(i)}
                className={cn(
                  "relative flex h-full flex-col items-start gap-3 whitespace-normal rounded-2xl border-2 border-border bg-card p-4 text-left",
                  "data-[state=active]:border-primary data-[state=active]:bg-card data-[state=active]:shadow-glow",
                )}
              >
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                    i <= active ? "gradient-bg text-primary-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-foreground">{s.title}</span>
                {i < stages.length - 1 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -right-[14px] top-9 z-10 hidden h-0.5 w-3 md:block",
                      i < active ? "bg-primary" : "bg-border",
                    )}
                  />
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          {stages.map((s, i) => (
            <TabsContent
              key={s.title}
              value={String(i)}
              forceMount
              className="mt-4 grid gap-6 rounded-3xl border border-border bg-card p-6 md:grid-cols-[1.4fr_1fr] md:p-8 data-[state=inactive]:hidden"
            >
              <div>
                <p className="text-lg leading-relaxed">{s.text}</p>
                <ul className="mt-5 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="dot-grid flex flex-col justify-center rounded-2xl border border-dashed border-primary/30 p-6">
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
                  Output of step {i + 1}
                </span>
                <span className="mt-2 font-display text-xl font-bold">{s.output}</span>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </Step>
  );
};

export default ProcessSection;
