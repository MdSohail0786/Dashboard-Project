"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const tileVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 24 },
  },
};

interface BentoTileProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function BentoTile({ children, className, glowColor }: BentoTileProps) {
  return (
    <motion.article
      variants={tileVariants}
      whileHover={{
        scale: 1.015,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className={cn(
        "relative rounded-2xl bg-surface border border-[hsl(var(--border-subtle))] overflow-hidden grain",
        "transition-[border-color,box-shadow]",
        "hover:border-[hsl(var(--border))]",
        glowColor
          ? `hover:shadow-[0_0_24px_hsl(${glowColor}/0.15)]`
          : "hover:shadow-[0_0_24px_hsl(var(--accent)/0.08)]",
        className
      )}
    >
      {children}
    </motion.article>
  );
}
