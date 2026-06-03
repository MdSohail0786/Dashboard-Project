"use client";

import { BentoTile } from "@/components/ui/BentoTile";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { Course } from "@/types";

// Map index to a tasteful accent color
const ACCENT_COLORS = [
  { text: "hsl(var(--accent))", bg: "hsl(var(--accent)/0.12)", glow: "var(--accent)" },
  { text: "hsl(var(--mint))", bg: "hsl(var(--mint)/0.12)", glow: "var(--mint)" },
  { text: "hsl(var(--violet))", bg: "hsl(var(--violet)/0.12)", glow: "var(--violet)" },
  { text: "hsl(var(--ember))", bg: "hsl(var(--ember)/0.12)", glow: "var(--ember)" },
];

interface CourseCardProps {
  course: Course;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  const colors = ACCENT_COLORS[index % ACCENT_COLORS.length];

  return (
    <BentoTile className="p-5 flex flex-col gap-4 min-h-[10rem]" glowColor={colors.glow}>
      {/* Subtle gradient mesh behind card content */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: `radial-gradient(ellipse 60% 60% at 90% 10%, ${colors.text.replace("hsl(", "hsl(").replace(")", "/ 0.3)")} 0%, transparent 70%)`,
        }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: colors.bg }}
        >
          <DynamicIcon
            name={course.icon_name}
            size={17}
            style={{ color: colors.text }}
            strokeWidth={1.8}
          />
        </div>
        <span
          className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
          style={{ color: colors.text, background: colors.bg }}
        >
          {course.progress}%
        </span>
      </div>

      <div className="relative flex-1 flex flex-col justify-end gap-2">
        <p className="text-[13.5px] font-medium text-[hsl(var(--text))] leading-snug">
          {course.title}
        </p>

        <ProgressBar value={course.progress} color={colors.text} />

        <p className="text-[11px] text-[hsl(var(--text-muted))]">
          {course.progress < 30 ? "Just started" : course.progress < 70 ? "In progress" : "Almost done"}
        </p>
      </div>
    </BentoTile>
  );
}
