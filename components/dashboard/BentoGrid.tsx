"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

export function BentoGrid({ children }: { children: React.ReactNode }) {
  return (
    <motion.section
      className="p-4 md:p-6 lg:p-8 grid gap-3 md:gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      aria-label="Dashboard overview"
    >
      {children}
    </motion.section>
  );
}
