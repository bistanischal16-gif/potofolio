import { motion, useReducedMotion } from 'framer-motion';

export function AmbientBackground() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="bg-grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 24, -12, 0],
                y: [0, -18, 12, 0],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-accent-primary/[0.06] blur-[120px]"
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -20, 16, 0],
                y: [0, 20, -16, 0],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 right-1/5 h-[360px] w-[360px] rounded-full bg-accent-secondary/[0.06] blur-[120px]"
      />
    </div>
  );
}
