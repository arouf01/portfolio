import { Check, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type NodeState = "idle" | "running" | "done";

/** A workflow step: icon, label and a small run-state badge. */
export function FlowNode({
  icon: Icon,
  kind,
  label,
  state = "idle",
  className,
}: {
  icon: LucideIcon;
  kind: string;
  label: string;
  state?: NodeState;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center gap-3 rounded-2xl border-2 bg-card p-3 shadow-card transition-all duration-500",
        state === "idle" && "border-border",
        state === "running" && "scale-[1.04] border-primary shadow-glow",
        state === "done" && "border-primary/40",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-500",
          state === "idle" ? "bg-muted text-muted-foreground" : "gradient-bg text-primary-foreground",
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 text-left">
        <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {kind}
        </span>
        <span className="block text-sm font-semibold leading-tight">{label}</span>
      </span>
      {state === "done" && (
        <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-success text-white">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
      )}
    </div>
  );
}

/** Short vertical wire between stacked nodes. */
export function Wire({ active, className }: { active?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "mx-auto block h-7 w-0.5 transition-colors duration-500",
        active ? "bg-primary" : "bg-border",
        className,
      )}
    />
  );
}
