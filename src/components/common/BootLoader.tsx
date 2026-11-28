import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface BootLoaderProps {
  visible: boolean;
}

export function BootLoader({ visible }: BootLoaderProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-primary"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-4"
          >
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <motion.rect
                x="3"
                y="3"
                width="58"
                height="58"
                rx="14"
                stroke="url(#loaderGrad)"
                strokeWidth="2"
                initial={{ pathLength: 0 } as any}
                animate={{ pathLength: 1 } as any}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              />
              <motion.path
                d="M19 43V21L32 37L45 21V43"
                stroke="url(#loaderGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 } as any}
                animate={{ pathLength: 1 } as any}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeInOut' }}
              />
              <defs>
                <linearGradient id="loaderGrad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#38BDF8" />
                  <stop offset="1" stopColor="#818CF8" />
                </linearGradient>
              </defs>
            </svg>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase"
            >
              nischal.bist
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
