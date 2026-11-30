import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { NodeState } from "./FlowNode";

/**
 * Steps through `total` stages one at a time and stops when all are done.
 * `stateOf(stage)` maps a stage to its node state. Reduced motion shows the
 * finished run immediately.
 */
export function useFlowRun(total: number, interval = 1100, active = true) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active || reduce || step >= total) return;
    const id = setTimeout(() => setStep((s) => s + 1), interval);
    return () => clearTimeout(id);
  }, [active, reduce, step, total, interval]);

  const current = reduce ? total : step;
  const restart = useCallback(() => setStep(0), []);
  const stateOf = (stage: number): NodeState =>
    !active && !reduce ? "idle" : current > stage ? "done" : current === stage ? "running" : "idle";

  return { step: current, finished: current >= total, stateOf, restart };
}
