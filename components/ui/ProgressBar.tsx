"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface ProgressBarProps {
  value: number; // 0–100
  color?: string;
}

export function ProgressBar({ value, color = "hsl(var(--accent))" }: ProgressBarProps) {
  const progress = useMotionValue(0);
  const width = useTransform(progress, [0, 100], ["0%", "100%"]);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const controls = animate(progress, value, {
      duration: 1.1,
      delay: 0.3,
      ease: [0.25, 1, 0.5, 1],
    });

    return controls.stop;
  }, [progress, value]);

  return (
    <div className="h-1 w-full bg-[hsl(var(--surface-raised))] rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ width, background: color }}
      />
    </div>
  );
}
