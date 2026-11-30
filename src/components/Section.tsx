import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Fade-and-rise once the element scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * One step of the page-long workflow: a node that sits on the spine, followed
 * by a left-aligned heading and the section content.
 */
export function Step({
  id,
  number,
  name,
  title,
  lead,
  children,
}: {
  id: string;
  number: number;
  name: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="step relative">
      <div className="wrap relative lg:pl-24">
        {/* Node on the spine */}
        <motion.span
          aria-hidden
          initial={{ scale: 0.6, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -35% 0px" }}
          className="absolute left-6 top-0 hidden h-12 w-12 items-center justify-center rounded-2xl gradient-bg font-mono text-sm font-bold text-primary-foreground shadow-glow ring-8 ring-background lg:flex"
        >
          {String(number).padStart(2, "0")}
        </motion.span>

        <Reveal className="mb-10 md:mb-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
            <span className="lg:hidden">{String(number).padStart(2, "0")} · </span>
            {name}
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-5xl md:leading-[1.08]">
              {title}
            </h2>
            {lead && (
              <p className={cn("max-w-sm leading-relaxed text-muted-foreground lg:pb-1")}>{lead}</p>
            )}
          </div>
        </Reveal>

        {children}
      </div>
    </section>
  );
}
