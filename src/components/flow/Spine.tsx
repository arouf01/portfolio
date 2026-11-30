import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** The wire that runs behind every step and fills as the visitor scrolls. */
const Spine = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.8"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="wrap relative h-full">
          <span className="absolute bottom-24 left-[47px] top-0 w-0.5 bg-border" />
          <motion.span
            style={{ scaleY: fill }}
            className="absolute bottom-24 left-[47px] top-0 w-0.5 origin-top bg-primary"
          />
        </div>
      </div>
      {children}
    </div>
  );
};

export default Spine;
