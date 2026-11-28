import { motion, useReducedMotion } from 'framer-motion';
import React from 'react';
import { AmbientBackground } from '@/components/common/AmbientBackground';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative flex min-h-screen flex-col">
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />
      <motion.main
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
