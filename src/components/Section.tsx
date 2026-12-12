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

/** One section of the page: a left-aligned heading followed by the content. */
export function Step({
  id,
  name,
  title,
  lead,
  children,
}: {
  id: string;
  name: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="step relative">
      <div className="wrap relative">
        <Reveal className="mb-10 md:mb-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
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
